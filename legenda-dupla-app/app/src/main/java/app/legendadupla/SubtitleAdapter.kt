package app.legendadupla

import android.graphics.Color
import android.graphics.Typeface
import android.text.SpannableStringBuilder
import android.text.Spanned
import android.annotation.SuppressLint
import android.view.MotionEvent
import android.view.ViewConfiguration
import android.text.style.BackgroundColorSpan
import android.text.style.ForegroundColorSpan
import android.text.style.StyleSpan
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView

class SubtitleAdapter(private val onWord: (Word) -> Unit) : RecyclerView.Adapter<SubtitleAdapter.VH>() {

    var lines: List<Line> = emptyList()
        set(v) { field = v; currentLine = -1; currentWord = -1; notifyDataSetChanged() }
    var currentLine = -1
        private set
    private var currentWord = -1
    var textScale = 1f
        set(v) { field = v; notifyDataSetChanged() }

    class VH(v: View) : RecyclerView.ViewHolder(v) {
        val bar: View = v.findViewById(R.id.bar)
        val en: TextView = v.findViewById(R.id.en)
        val pt: TextView = v.findViewById(R.id.pt)
        /** char range of each word inside [en], same order as line.words */
        var ranges: List<IntRange> = emptyList()
        var line: Line? = null
    }

    @SuppressLint("ClickableViewAccessibility")
    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): VH {
        val h = VH(LayoutInflater.from(parent.context).inflate(R.layout.item_line, parent, false))
        val slop = ViewConfiguration.get(parent.context).scaledTouchSlop
        var downX = 0f
        var downY = 0f
        // Invisible tap boxes: the whole English part of the row is clickable and every
        // point maps to the closest word, so short words ("a", "I", "to") are easy to hit.
        h.itemView.setOnTouchListener { _, e ->
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> { downX = e.rawX; downY = e.rawY; true }
                MotionEvent.ACTION_UP -> {
                    val moved = kotlin.math.abs(e.rawX - downX) > slop || kotlin.math.abs(e.rawY - downY) > slop
                    if (!moved && e.eventTime - e.downTime < 500) wordUnder(h, e.rawX, e.rawY)?.let(onWord)
                    true
                }
                else -> true
            }
        }
        return h
    }

    private fun wordUnder(h: VH, rawX: Float, rawY: Float): Word? {
        val line = h.line ?: return null
        val tv = h.en
        val layout = tv.layout ?: return null
        val loc = IntArray(2)
        tv.getLocationOnScreen(loc)
        val ptLoc = IntArray(2)
        h.pt.getLocationOnScreen(ptLoc)
        // taps on the Portuguese line count only in its upper half (still close to the English)
        if (rawY > ptLoc[1] + h.pt.height / 2f) return null
        val x = rawX - loc[0] - tv.totalPaddingLeft
        val y = (rawY - loc[1] - tv.totalPaddingTop).coerceIn(0f, (layout.height - 1).toFloat())
        val ln = layout.getLineForVertical(y.toInt())
        var best = -1
        var bestD = Float.MAX_VALUE
        for ((i, r) in h.ranges.withIndex()) {
            if (layout.getLineForOffset(r.first) != ln) continue
            val l = layout.getPrimaryHorizontal(r.first)
            val rt = if (r.last + 1 >= layout.getLineEnd(ln)) layout.getLineRight(ln) else layout.getPrimaryHorizontal(r.last + 1)
            val d = when { x < l -> l - x; x > rt -> x - rt; else -> 0f }
            if (d < bestD) { bestD = d; best = i }
        }
        return if (best >= 0) line.words[best] else null
    }

    override fun getItemCount() = lines.size

    override fun onBindViewHolder(h: VH, position: Int) {
        val line = lines[position]
        val active = position == currentLine
        val ctx = h.itemView.context
        val accent = ctx.getColor(R.color.accent)
        val enColor = ctx.getColor(if (active) R.color.text_strong else R.color.text_dim)

        val sb = SpannableStringBuilder()
        val ranges = ArrayList<IntRange>(line.words.size)
        line.words.forEachIndexed { i, w ->
            if (i > 0) sb.append(' ')
            val s = sb.length
            sb.append(w.text)
            val e = sb.length
            ranges.add(s until e)
            if (active && i == currentWord) {
                sb.setSpan(ForegroundColorSpan(ctx.getColor(R.color.on_accent)), s, e, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
                sb.setSpan(BackgroundColorSpan(accent), s, e, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
                sb.setSpan(StyleSpan(Typeface.BOLD), s, e, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
            }
        }
        h.en.text = sb
        h.en.setTextColor(enColor)
        h.ranges = ranges
        h.line = line
        h.en.textSize = 19f * textScale
        h.pt.textSize = 15f * textScale
        h.pt.text = line.pt ?: "…"
        h.pt.setTextColor(ctx.getColor(if (active) R.color.pt_strong else R.color.pt_dim))
        h.bar.visibility = if (active) View.VISIBLE else View.INVISIBLE
        h.itemView.setBackgroundColor(if (active) ctx.getColor(R.color.row_active) else Color.TRANSPARENT)
    }

    /** Returns true when the active line changed (so the list may scroll). */
    fun setPosition(lineIdx: Int, wordIdx: Int): Boolean {
        if (lineIdx == currentLine && wordIdx == currentWord) return false
        val old = currentLine
        val lineChanged = lineIdx != currentLine
        currentLine = lineIdx
        currentWord = wordIdx
        if (old >= 0 && old != lineIdx) notifyItemChanged(old)
        if (lineIdx >= 0) notifyItemChanged(lineIdx)
        return lineChanged
    }

    fun translationChanged(idx: Int) = notifyItemChanged(idx)
}
