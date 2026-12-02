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

    /** Small words with no clean 1:1 equivalent: they need BOTH checks to agree. */
    val FUNCTION_WORDS = setOf(
        "the", "a", "an", "of", "to", "is", "are", "am", "it", "its", "that", "this", "these", "those",
        "and", "or", "in", "on", "at", "for", "with", "be", "been", "was", "were", "do", "does", "did",
        "have", "has", "had", "i", "you", "he", "she", "we", "they", "so", "but", "just", "not", "as",
        "by", "from", "there", "what", "which", "who", "if", "then", "can", "will", "would", "my", "your",
    )

    private fun tokensOf(s: String?): List<String> =
        if (s == null) emptyList() else tokenRanges(s).map { strip(s.substring(it)) }.filter { it.isNotEmpty() }

    /**
     * Verified word links. For each English word, the index of the Portuguese token that really
     * means the same, or -1 when nothing could be confirmed (then nothing lights up in Portuguese).
     *
     * A link is confirmed when:
     *  - forward: the English word translated alone ([gloss]) matches the Portuguese token, or
     *  - backward: the Portuguese token translated alone back to English ([rev]) matches the English word.
     * Content words need one check; function words ("the", "of", "is"…) need both.
     * Among confirmed tokens, the one closest to the expected place in the sentence wins.
     */
    fun align(enWords: List<String>, pt: String, gloss: (String) -> String?, rev: (String) -> String? = { null }): IntArray {
        val ptToks = tokenRanges(pt).map { strip(pt.substring(it)) }
        val nEn = enWords.size
        val nPt = ptToks.size
        val out = IntArray(nEn) { -1 }
        if (nPt == 0 || nEn == 0) return out
        val window = maxOf(3.0, nPt * 0.6)
        val back = ptToks.map { tokensOf(if (it.isEmpty()) null else rev(it)) }
        for (i in 0 until nEn) {
            val en = strip(enWords[i])
            if (en.isEmpty()) continue
            val fwd = ArrayList(tokensOf(gloss(en)))
            val function = en in FUNCTION_WORDS
            if (!function && en.length >= 4) fwd.add(en) // cognates and names: "important"/"importante"
            val expected = (i + 0.5) * nPt / nEn - 0.5
            var best = -1
            var bestD = Double.MAX_VALUE
            for (j in 0 until nPt) {
                val p = ptToks[j]
                if (p.isEmpty()) continue
                val f = fwd.any { similar(it, p) }
                val r = back[j].any { similar(it, en) }
                val ok = if (function) f && r else f || r
                if (!ok) continue
                val d = kotlin.math.abs(j - expected)
                if (d <= window && d < bestD) { bestD = d; best = j }
            }
            out[i] = best
        }
        return out
    }
}
