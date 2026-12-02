package app.legendadupla

import android.content.Context
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import java.util.TreeMap
import java.util.concurrent.Executors

/**
 * "Tempo pela IA": Whisper (whisper.cpp, free, on the phone) listens to the audio the YouTube player
 * already downloaded ahead and tells when each word is spoken. The words heard are then matched to
 * the subtitle text (Captions.alignToAsr), so words light up with the speech even when YouTube
 * gives only sentence timing.
 */
class AiTiming(private val ctx: Context, private val log: (String) -> Unit) {
    companion object {
        const val MODEL = "ggml-base.en-q5_1.bin"
        const val MODEL_URL = "https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-base.en-q5_1.bin"
        const val MODEL_BYTES = 59_721_011L
        const val SR = 16000
        private const val WINDOW_MS = 25_000L
        private const val MIN_MS = 6_000L
    }

    private val main = Handler(Looper.getMainLooper())
    private val worker = Executors.newSingleThreadExecutor()
    val modelFile = File(ctx.filesDir, "whisper/$MODEL")
    fun modelReady() = modelFile.length() == MODEL_BYTES
    @Volatile var downloading = false
        private set

    // audio of the current video: start ms -> 16 kHz samples
    private var vid: String? = null
    private val pieces = TreeMap<Long, ShortArray>()
    private val processed = ArrayList<LongArray>()   // [a, b) already transcribed
    private var lastAudioAt = 0L
    private var busy = false
    private var nativeCtx = 0L

    // numbers for the ⓘ screen
    var receivedMs = 0L; private set
    var analysedMs = 0L; private set
    var heardWords = 0; private set
    var lastRunInfo = ""; private set

    /** All words heard so far in this video, by time. */
    val heard = ArrayList<WhisperEngine.Heard>()

    var onWords: ((String, Long, Long) -> Unit)? = null      // vid, a, b (new words are in [heard])
    var promptFor: ((Long, Long) -> String)? = null           // subtitle text around [a, b] to help Whisper
    var needed: () -> Boolean = { true }

    // ---------------- model download ----------------

    fun download(onProgress: (Int) -> Unit, onDone: (Boolean, String?) -> Unit) {
        if (modelReady()) { onDone(true, null); return }
        if (downloading) return
        downloading = true
        Thread {
            var err: String? = null
            try {
                modelFile.parentFile?.mkdirs()
                val part = File(modelFile.path + ".part")
                var url = URL(MODEL_URL)
                var conn: HttpURLConnection
                var hops = 0
                while (true) {
                    conn = url.openConnection() as HttpURLConnection
                    conn.instanceFollowRedirects = false
                    conn.connectTimeout = 20_000; conn.readTimeout = 30_000
                    val code = conn.responseCode
                    if (code in 300..399 && hops++ < 5) { url = URL(url, conn.getHeaderField("Location")); conn.disconnect(); continue }
                    if (code != 200) throw IllegalStateException("HTTP $code")
                    break
                }
                var got = 0L
                var lastPct = -1
                conn.inputStream.use { input ->
                    part.outputStream().use { out ->
                        val buf = ByteArray(1 shl 16)
                        while (true) {
                            val n = input.read(buf); if (n < 0) break
                            out.write(buf, 0, n); got += n
                            val pct = (got * 100 / MODEL_BYTES).toInt()
                            if (pct != lastPct) { lastPct = pct; main.post { onProgress(pct) } }
                        }
                    }
                }
                if (part.length() != MODEL_BYTES) throw IllegalStateException("arquivo incompleto (${part.length()} bytes)")
                if (!part.renameTo(modelFile)) throw IllegalStateException("não consegui salvar o modelo")
            } catch (e: Exception) { err = e.message ?: e.toString() }
            downloading = false
            main.post { onDone(err == null, err) }
        }.start()
    }

    // ---------------- audio in ----------------

    fun reset(newVid: String?) {
        vid = newVid
        pieces.clear(); processed.clear(); heard.clear()
        receivedMs = 0; analysedMs = 0; heardWords = 0; lastRunInfo = ""
    }

    fun addAudio(forVid: String, startSec: Double, pcm: ShortArray) {
        if (forVid != vid) reset(forVid)
        if (pcm.isEmpty()) return
        val start = (startSec * 1000).toLong()
        pieces[start] = pcm
        receivedMs += pcm.size * 1000L / SR
        lastAudioAt = SystemClock.uptimeMillis()
    }

    private fun endOf(start: Long, p: ShortArray) = start + p.size * 1000L / SR

    /** Contiguous stretches of audio we have: list of [a, b). */
    private fun spans(): List<LongArray> {
        val out = ArrayList<LongArray>()
        for ((s, p) in pieces) {
            val e = endOf(s, p)
            val last = out.lastOrNull()
            if (last != null && s <= last[1] + 80) { if (e > last[1]) last[1] = e } else out.add(longArrayOf(s, e))
        }
        return out
    }

    private fun unprocessedIn(a0: Long, b0: Long): List<LongArray> {
        var parts = listOf(longArrayOf(a0, b0))
        for (d in processed) {
            parts = parts.flatMap { p ->
                if (d[1] <= p[0] || d[0] >= p[1]) listOf(p)
                else listOfNotNull(if (d[0] > p[0]) longArrayOf(p[0], d[0]) else null, if (d[1] < p[1]) longArrayOf(d[1], p[1]) else null)
            }
        }
        return parts.filter { it[1] - it[0] >= 400 }
    }

    /** Call often (e.g. every second) with the playback position: starts the next Whisper run if useful. */
    fun tick(playheadMs: Long) {
        if (busy || vid == null || !needed()) return
        if (!WhisperEngine.available || !modelReady()) return
        val stale = SystemClock.uptimeMillis() - lastAudioAt > 4000
        // candidates: unprocessed parts of the stretches we have, from the playhead on first
        val cands = spans().flatMap { s -> unprocessedIn(s[0], s[1]).map { u -> Triple(u[0], u[1], s[1]) } }
            .filter { it.second > playheadMs - 3000 }
            .sortedBy { if (it.first >= playheadMs - 3000) it.first - playheadMs else Long.MAX_VALUE / 2 }
        val c = cands.firstOrNull() ?: return
        val a = maxOf(c.first, playheadMs - 3000)
        val avail = c.second - a
        val spanEnd = c.third
        if (avail < MIN_MS && !stale && spanEnd == c.second && c.second - a < WINDOW_MS) return // wait for more audio
        val b = minOf(c.second, a + WINDOW_MS)
        run(a, b, spanEnd)
    }

    private fun run(a: Long, b: Long, spanEnd: Long) {
        val runVid = vid ?: return
        // a little context on each side; only words that START inside [a, b) are kept
        val from = maxOf(a - 500, spans().firstOrNull { it[0] <= a && it[1] >= b }?.get(0) ?: a)
        val to = minOf(b + 800, spanEnd)
        val pcm = extract(from, to) ?: return
        val prompt = promptFor?.invoke(a, b)
        busy = true
        val t0 = SystemClock.uptimeMillis()
        worker.execute {
            var words: List<WhisperEngine.Heard> = emptyList()
            var err: String? = null
            try {
                if (nativeCtx == 0L) nativeCtx = WhisperEngine.nativeInit(modelFile.path)
                if (nativeCtx == 0L) throw IllegalStateException("modelo não abriu")
                val threads = Runtime.getRuntime().availableProcessors().coerceIn(2, 4)
                words = WhisperEngine.parse(WhisperEngine.nativeWords(nativeCtx, pcm, threads, prompt), from)
            } catch (e: Throwable) { err = e.message ?: e.toString() }
            val took = SystemClock.uptimeMillis() - t0
            main.post {
                busy = false
                if (runVid != vid) return@post
                processed.add(longArrayOf(a, b))
                analysedMs += b - a
                if (err != null) { log("IA: erro no Whisper: $err"); return@post }
                val keep = words.filter { it.startMs in a until b }
                heard.addAll(keep); heard.sortBy { it.startMs }
                heardWords += keep.size
                lastRunInfo = String.format(java.util.Locale.US, "%.1f s de áudio em %.1f s", (b - a) / 1000.0, took / 1000.0)
                log("IA: ${keep.size} palavras ouvidas entre ${a / 1000}s e ${b / 1000}s ($lastRunInfo)")
                onWords?.invoke(runVid, a, b)
            }
        }
    }

    private fun extract(from: Long, to: Long): FloatArray? {
        val n = ((to - from) * SR / 1000).toInt()
        if (n < SR / 2) return null
        val out = FloatArray(n)
        for ((s, p) in pieces.subMap(pieces.floorKey(from) ?: from, true, to, false)) {
            val off = ((s - from) * SR / 1000).toInt()
            for (i in p.indices) {
                val j = off + i
                if (j in 0 until n) out[j] = p[i] / 32768f
            }
        }
        return out
    }

    /** Free memory: audio well behind the playhead is not needed any more. */
    fun trim(playheadMs: Long) {
        val it = pieces.entries.iterator()
        while (it.hasNext()) { val e = it.next(); if (endOf(e.key, e.value) < playheadMs - 120_000) it.remove() }
    }

    fun close() {
        worker.execute { if (nativeCtx != 0L) { WhisperEngine.nativeFree(nativeCtx); nativeCtx = 0L } }
        worker.shutdown()
    }
}
