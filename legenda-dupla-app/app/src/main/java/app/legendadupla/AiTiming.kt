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
        // Whisper times words best on short stretches that start and end in a pause:
        // cut at the quietest 200 ms between 4 and 12 s after the start.
        private const val CUT_MIN_MS = 4_000L
        private const val CUT_MAX_MS = 12_000L
    }

    private val main = Handler(Looper.getMainLooper())
    private val worker = Executors.newSingleThreadExecutor()
    val modelFile = File(ctx.filesDir, "whisper/$MODEL")
    /** Downloaded model present (size checked loosely: the file on the site may be updated). */
    fun modelReady() = modelFile.length() > 40_000_000L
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

    /** What the AI is doing now, for the screen ("IA: processando a fala…"). */
    var state = ""; private set
    var onState: ((String) -> Unit)? = null
    @Volatile private var loaded = false
    private var processedUpTo = -1L
    private var watchingSince = 0L
    private fun say(st: String) { if (st != state) { state = st; onState?.invoke(st) } }

    /** Length of the video (ms), from the player; 0 = unknown. */
    var durationMs = 0L

    /** How much of the whole video the AI has already processed, 0..100 (-1 = length unknown). */
    fun percent(): Int {
        if (durationMs <= 0) return -1
        val iv = processed.sortedBy { it[0] }
        var covered = 0L
        var curA = -1L
        var curB = -1L
        for (p in iv) {
            if (p[0] > curB) { if (curB > curA) covered += curB - curA; curA = p[0]; curB = p[1] } else if (p[1] > curB) curB = p[1]
        }
        if (curB > curA) covered += curB - curA
        return (covered * 100 / durationMs).toInt().coerceIn(0, 100)
    }

    private fun pctText(): String { val p = percent(); return if (p < 0) "" else "$p% do vídeo" }

    /** Load the model into memory right away (so the user sees it is working) instead of at the first audio. */
    fun preload() {
        if (!WhisperEngine.available || !modelReady() || loaded) return
        say("IA: carregando o modelo…")
        worker.execute {
            if (nativeCtx == 0L) nativeCtx = try { WhisperEngine.nativeInit(modelFile.path) } catch (e: Throwable) { 0L }
            loaded = nativeCtx != 0L
            main.post { say(if (loaded) "IA: pronta, ouvindo o áudio do vídeo…" else "IA: o modelo não abriu (baixe de novo nas configurações)") }
        }
    }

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
                            val total = if (conn.contentLengthLong > 0) conn.contentLengthLong else MODEL_BYTES
                            val pct = (got * 100 / total).toInt().coerceIn(0, 100)
                            if (pct != lastPct) { lastPct = pct; main.post { onProgress(pct) } }
                        }
                    }
                }
                val expected = conn.contentLengthLong
                if (part.length() < 40_000_000L || (expected > 0 && part.length() != expected)) throw IllegalStateException("arquivo incompleto (${part.length()} bytes)")
                if (!part.renameTo(modelFile)) throw IllegalStateException("não consegui salvar o modelo")
            } catch (e: Exception) { err = e.message ?: e.toString() }
            downloading = false
            main.post { onDone(err == null, err) }
        }.start()
    }

    // ---------------- audio in ----------------

    fun reset(newVid: String?) {
        vid = newVid
        processedUpTo = -1L
        durationMs = 0L
        watchingSince = SystemClock.uptimeMillis()
        if (loaded) say("IA: pronta, ouvindo o áudio do vídeo…")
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
        if (vid == null || !WhisperEngine.available || !modelReady()) return
        if (receivedMs == 0L && SystemClock.uptimeMillis() - watchingSince > 20_000 && loaded)
            say("IA: o YouTube não entregou o áudio deste vídeo (sem como ouvir)")
        if (busy || !needed()) return
        val stale = SystemClock.uptimeMillis() - lastAudioAt > 4000
        // candidates: unprocessed parts of the stretches we have, from the playhead on first
        val cands = spans().flatMap { s -> unprocessedIn(s[0], s[1]).map { u -> Triple(u[0], u[1], s[1]) } }
            .filter { it.second > playheadMs - 3000 }
            .sortedBy { if (it.first >= playheadMs - 3000) it.first - playheadMs else Long.MAX_VALUE / 2 }
        val c = cands.firstOrNull() ?: return
        val a = maxOf(c.first, playheadMs - 3000)
        val end = c.second
        // The words are already lit at once by the sound fit (SoundAligner). Whisper only REFINES, and it
        // times words well only on whole stretches cut at a pause: tiny 2 s chunks gave errors up to 1.4 s.
        val b = when {
            end - a > CUT_MAX_MS -> quietestCut(a + CUT_MIN_MS, a + CUT_MAX_MS) ?: (a + CUT_MAX_MS)
            stale || end < c.third -> end      // no more audio coming soon, or the rest was done already
            else -> return                     // wait for more audio so we can cut at a pause
        }
        if (b - a < 400) { processed.add(longArrayOf(a, b)); return }
        run(a, b)
    }

    /** Middle of the quietest 200 ms between [from] and [to] (ms), using the stored audio. */
    private fun quietestCut(from: Long, to: Long): Long? {
        val pcm = extract(from, to) ?: return null
        val hop = SR / 100 // 10 ms
        val nf = pcm.size / hop
        if (nf < 25) return null
        val e = DoubleArray(nf) { f -> var acc = 0.0; for (k in 0 until hop) { val v = pcm[f * hop + k]; acc += v * v }; acc }
        var best = -1
        var bestV = Double.MAX_VALUE
        var win = 0.0
        for (f in 0 until nf) {
            win += e[f]; if (f >= 20) win -= e[f - 20]
            if (f >= 19 && win < bestV) { bestV = win; best = f - 10 }
        }
        return if (best < 0) null else from + best * 10L
    }

    private fun run(a: Long, b: Long) {
        val runVid = vid ?: return
        // the stretch is cut at pauses, so no extra context is needed (it would only move the times)
        val from = a
        val pcm = extract(a, b) ?: run { processed.add(longArrayOf(a, b)); return }
        val prompt: String? = null
        busy = true
        say(if (percent() >= 0) "IA: processando a fala… ${pctText()} pronto" else String.format(java.util.Locale.US, "IA: processando a fala (%d–%d s)…", a / 1000, b / 1000))
        val t0 = SystemClock.uptimeMillis()
        worker.execute {
            var words: List<WhisperEngine.Heard> = emptyList()
            var err: String? = null
            try {
                if (nativeCtx == 0L) nativeCtx = WhisperEngine.nativeInit(modelFile.path)
                if (nativeCtx == 0L) throw IllegalStateException("modelo não abriu")
                loaded = true
                val threads = Runtime.getRuntime().availableProcessors().coerceIn(2, 4)
                words = WhisperEngine.parse(WhisperEngine.nativeWords(nativeCtx, pcm, threads, prompt), from)
            } catch (e: Throwable) { err = e.message ?: e.toString() }
            val took = SystemClock.uptimeMillis() - t0
            main.post {
                busy = false
                if (runVid != vid) return@post
                processed.add(longArrayOf(a, b))
                analysedMs += b - a
                if (err != null) { log("IA: erro no Whisper: $err"); say("IA: erro ($err)"); return@post }
                processedUpTo = maxOf(processedUpTo, b)
                val keep = words.filter { it.startMs in (a - 200) until b }
                heard.addAll(keep); heard.sortBy { it.startMs }
                heardWords += keep.size
                lastRunInfo = String.format(java.util.Locale.US, "%.1f s de áudio em %.1f s", (b - a) / 1000.0, took / 1000.0)
                log("IA: ${keep.size} palavras ouvidas entre ${a / 1000}s e ${b / 1000}s ($lastRunInfo)")
                say(if (percent() >= 0) "IA: ${pctText()} processado ✓ ($heardWords palavras)"
                    else String.format(java.util.Locale.US, "IA: fala processada ✓ até %d s (%d palavras)", processedUpTo / 1000, heardWords))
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

    /** Is [a, b) fully inside the audio we have? */
    fun covers(a: Long, b: Long): Boolean = spans().any { it[0] <= a && it[1] >= b }

    /** Audio around [a, b) (with up to [margin] ms more on each side, inside what we have) and its start time. */
    fun audioAround(a: Long, b: Long, margin: Long): Pair<Long, FloatArray>? {
        val s = spans().firstOrNull { it[0] <= a && it[1] >= b } ?: return null
        val from = maxOf(s[0], a - margin)
        val to = minOf(s[1], b + margin)
        return extract(from, to)?.let { from to it }
    }

    /** Share of the whole video whose audio has arrived, 0..100 (-1 = length unknown). */
    fun receivedPercent(): Int {
        if (durationMs <= 0) return -1
        return (spans().sumOf { it[1] - it[0] } * 100 / durationMs).toInt().coerceIn(0, 100)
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
