package app.legendadupla

import android.graphics.Typeface
import android.text.SpannableStringBuilder
import android.text.Spanned
import android.text.style.BackgroundColorSpan
import android.text.style.ForegroundColorSpan
import android.text.style.StyleSpan
import android.widget.TextView

/** Builds the highlighted English / Portuguese text of a line and finds which word a tap hit. */
object WordText {

    class En(val text: CharSequence, val ranges: List<IntRange>)

    private fun mark(sb: SpannableStringBuilder, r: IntRange, fg: Int, bg: Int) {
        val s = r.first
        val e = r.last + 1
        sb.setSpan(ForegroundColorSpan(fg), s, e, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
        sb.setSpan(BackgroundColorSpan(bg), s, e, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
        sb.setSpan(StyleSpan(Typeface.BOLD), s, e, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
    }

    /** [word] = index of the spoken English word, or -1 for no highlight. */
    fun en(line: Line, word: Int, fg: Int, bg: Int): En {
        val sb = SpannableStringBuilder()
        val ranges = ArrayList<IntRange>(line.words.size)
        line.words.forEachIndexed { i, w ->
            if (i > 0) sb.append(' ')
            val s = sb.length
            sb.append(w.text)
            ranges.add(s until sb.length)
        }
        if (word in ranges.indices) mark(sb, ranges[word], fg, bg)
        return En(sb, ranges)
    }

    /** Portuguese line with the token linked to English word [word] lit (if known). */
    fun pt(line: Line, word: Int, fg: Int, bg: Int): CharSequence {
        val p = line.pt ?: return "…"
        val map = line.ptMap
        if (word < 0 || map == null || word >= map.size || map[word] < 0) return p
        val toks = Align.tokenRanges(p)
        val t = map[word]
        if (t !in toks.indices) return p
        val sb = SpannableStringBuilder(p)
        mark(sb, toks[t], fg, bg)
        return sb
    }

    /**
     * Invisible tap boxes: every point of the English text maps to the nearest word on the
     * visual line under the finger (boxes meet halfway between words). Returns the word index or -1.
     */
    fun hit(tv: TextView, ranges: List<IntRange>, rawX: Float, rawY: Float): Int {
        val layout = tv.layout ?: return -1
        val loc = IntArray(2)
        tv.getLocationOnScreen(loc)
        val x = rawX - loc[0] - tv.totalPaddingLeft
        val y = (rawY - loc[1] - tv.totalPaddingTop).coerceIn(0f, (layout.height - 1).toFloat())
        val ln = layout.getLineForVertical(y.toInt())
        var best = -1
        var bestD = Float.MAX_VALUE
        for ((i, r) in ranges.withIndex()) {
            if (layout.getLineForOffset(r.first) != ln) continue
            val l = layout.getPrimaryHorizontal(r.first)
            val rt = if (r.last + 1 >= layout.getLineEnd(ln)) layout.getLineRight(ln) else layout.getPrimaryHorizontal(r.last + 1)
            val d = when { x < l -> l - x; x > rt -> x - rt; else -> 0f }
            if (d < bestD) { bestD = d; best = i }
        }
        return best
    }
}
