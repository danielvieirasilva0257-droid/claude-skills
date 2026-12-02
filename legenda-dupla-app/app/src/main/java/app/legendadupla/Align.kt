package app.legendadupla

import java.text.Normalizer

/**
 * Links each English word of a line to the Portuguese word that most likely says the same thing.
 * Uses a per-word gloss (EN word -> PT translation from the on-device translator) and, when no
 * gloss matches, falls back to the same relative position in the sentence.
 */
object Align {
    private val marks = Regex("\\p{Mn}+")

    fun strip(s: String): String =
        Normalizer.normalize(s.lowercase(), Normalizer.Form.NFD).replace(marks, "").filter { it.isLetterOrDigit() }

    /** Character ranges of the whitespace-separated tokens of [text]. */
    fun tokenRanges(text: String): List<IntRange> {
        val out = ArrayList<IntRange>()
        var i = 0
        while (i < text.length) {
            while (i < text.length && text[i].isWhitespace()) i++
            val s = i
            while (i < text.length && !text[i].isWhitespace()) i++
            if (i > s) out.add(s until i)
        }
        return out
    }

    private fun commonPrefix(a: String, b: String): Int {
        val n = minOf(a.length, b.length)
        var k = 0
        while (k < n && a[k] == b[k]) k++
        return k
    }

    /** "prática" ~ "praticar", "brazil" ~ "brasil" is not caught, "important" ~ "importante" is. */
    fun similar(a: String, b: String): Boolean {
        if (a.isEmpty() || b.isEmpty()) return false
        if (a == b) return true
        val m = minOf(a.length, b.length)
        return m >= 4 && commonPrefix(a, b) >= minOf(5, m)
    }

    /**
     * @return for each English word, the index of a Portuguese token in [pt] (or -1 when [pt] is empty).
     * [gloss] maps the stripped English word to its Portuguese translation (may be missing).
     */
    fun align(enWords: List<String>, pt: String, gloss: (String) -> String?): IntArray {
        val ptToks = tokenRanges(pt).map { strip(pt.substring(it)) }
        val nEn = enWords.size
        val nPt = ptToks.size
        val out = IntArray(nEn) { -1 }
        if (nPt == 0 || nEn == 0) return out
        val window = maxOf(3.0, nPt * 0.5)
        for (i in 0 until nEn) {
            val expected = (i + 0.5) * nPt / nEn - 0.5
            val en = strip(enWords[i])
            val targets = ArrayList<String>()
            gloss(en)?.let { g -> Align.tokenRanges(g).forEach { r -> strip(g.substring(r)).takeIf { it.isNotEmpty() }?.let(targets::add) } }
            if (en.length >= 4) targets.add(en) // cognates and names: "important"/"importante", "YouTube"
            var best = -1
            var bestD = Double.MAX_VALUE
            for (j in 0 until nPt) {
                if (targets.none { similar(it, ptToks[j]) }) continue
                val d = kotlin.math.abs(j - expected)
                if (d <= window && d < bestD) { bestD = d; best = j }
            }
            out[i] = if (best >= 0) best else Math.round(expected).toInt().coerceIn(0, nPt - 1)
        }
        return out
    }
}
