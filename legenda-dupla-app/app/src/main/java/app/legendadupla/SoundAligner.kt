package app.legendadupla

/**
 * "Tempo pelo som": no AI. Fits the words of a subtitle line onto the loudness of the audio.
 * Every syllable is a small loudness peak (syllable nucleus, as in de Jong & Wempe 2009);
 * pauses are quiet. We know the words and how many syllables each has, so word i starts at the
 * dip before the peak where its first syllable falls. Runs in about a millisecond per line.
 */
object SoundAligner {
    const val SR = 16000
    private const val HOP = SR / 100 // 10 ms frames

    class Env(val startMs: Long, val db: FloatArray, val floor: Float, val speech: Float) {
        val voiceThr get() = floor + 0.30f * (speech - floor)
        fun ms(frame: Int) = startMs + frame * 10L
        fun frame(ms: Long) = ((ms - startMs) / 10).toInt()
    }

    /** Loudness curve (dB, 10 ms frames, smoothed over 50 ms) of [pcm] that starts at [startMs]. */
    fun envelope(pcm: FloatArray, startMs: Long): Env? {
        val nf = pcm.size / HOP
        if (nf < 30) return null
        val raw = FloatArray(nf)
        for (f in 0 until nf) {
            var acc = 0.0
            for (k in 0 until HOP) { val v = pcm[f * HOP + k]; acc += v * v }
            raw[f] = (10 * Math.log10(acc / HOP + 1e-10)).toFloat()
        }
        val db = FloatArray(nf)
        for (f in 0 until nf) {
            var s = 0f; var n = 0
            for (k in maxOf(0, f - 2)..minOf(nf - 1, f + 2)) { s += raw[k]; n++ }
            db[f] = s / n
        }
        // "quiet" = real background noise: digital silence (cuts, intros, -80 dB and below) would make
        // every breath look like voice, so it does not count
        val audible = db.filter { it > -80f }.sorted()
        val sorted = if (audible.size >= nf / 5) audible else db.sortedArray().toList()
        val floor = sorted[sorted.size / 10]
        val speech = sorted[sorted.size * 95 / 100]
        if (speech - floor < 10f) return null // no clear voice/silence contrast (music, noise)
        return Env(startMs, db, floor, speech)
    }

    /** Syllable peaks (frames) inside voiced parts of [a, b). */
    private fun nuclei(e: Env, a: Int, b: Int): List<Int> {
        val out = ArrayList<Int>()
        val thr = e.voiceThr
        val prom = 0.12f * (e.speech - e.floor)
        var f = maxOf(1, a)
        while (f < minOf(b, e.db.size - 1)) {
            val v = e.db[f]
            if (v > thr && v >= e.db[f - 1] && v > e.db[f + 1]) {
                // a real peak: loudness drops by [prom] on both sides before rising above it again
                var l = f; var lmin = v
                while (l > 0 && f - l < 25) { l--; lmin = minOf(lmin, e.db[l]); if (e.db[l] > v) break }
                var r = f; var rmin = v
                while (r < e.db.size - 1 && r - f < 25) { r++; rmin = minOf(rmin, e.db[r]); if (e.db[r] > v) break }
                if (v - lmin >= prom && v - rmin >= prom && (out.isEmpty() || f - out.last() >= 8)) out.add(f)
            }
            f++
        }
        return out
    }

    /** Where the sound before nucleus [k] starts: start of the voiced run if a pause comes first, else the dip between peaks. */
    private fun onsetBefore(e: Env, peaks: List<Int>, k: Int, lo: Int): Int {
        val p = peaks[k]
        val thr = e.voiceThr
        var f = p
        val stop = if (k > 0) peaks[k - 1] else lo
        while (f > stop && e.db[f - 1] > thr) f--
        if (f > stop || k == 0) return f // a pause before this syllable, or it is the first one: start of the voice
        // no pause: the deepest dip between the two peaks
        var best = p; var bestV = Float.MAX_VALUE
        for (g in peaks[k - 1] + 1 until p) if (e.db[g] < bestV) { bestV = e.db[g]; best = g }
        return best
    }

    /**
     * Gives the words of [line] start times from the audio. [e] must cover the line (with a margin).
     * Returns false when the audio there is not clear speech (then the times are left alone).
     */
    fun align(line: Line, e: Env): Boolean {
        val ws = line.words
        if (ws.isEmpty()) return false
        var lo = maxOf(0, e.frame(line.startMs - 400))
        // if the window opens in the middle of a voice that started earlier, that voice is the end of the
        // previous line ("...ask not"): skip it, so it is not taken as this line's first word
        val thr0 = e.voiceThr
        if (lo > 0 && e.db[lo] > thr0 && e.db[lo - 1] > thr0) {
            var f = lo
            val limit = minOf(e.db.size - 1, e.frame(line.startMs + 600))
            while (f < limit && e.db[f] > thr0) f++
            if (f < limit) lo = f
        }
        val hi = minOf(e.db.size, e.frame(line.endMs + 300))
        if (hi - lo < 20) return false
        val peaks = nuclei(e, lo, hi)
        if (peaks.isEmpty()) return false
        val syl = ws.map { Captions.syllables(Align.strip(it.text).ifEmpty { it.text }) }
        val total = syl.sum().toDouble()
        // too few peaks for the words means unclear audio: don't guess
        if (peaks.size < ws.size * 0.5) return false
        var cum = 0
        val starts = LongArray(ws.size)
        for (i in ws.indices) {
            val k = minOf(peaks.size - 1, Math.floor(cum * peaks.size / total + 1e-6).toInt())
            starts[i] = e.ms(onsetBefore(e, peaks, k, lo))
            cum += syl[i]
        }
        for (i in 1 until starts.size) if (starts[i] < starts[i - 1]) starts[i] = starts[i - 1]
        for (i in ws.indices) { ws[i].startMs = starts[i]; ws[i].sound = true }
        return true
    }
}
