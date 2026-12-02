package app.legendadupla

import android.annotation.SuppressLint
import android.graphics.Color
import android.view.LayoutInflater
import android.view.MotionEvent
import android.view.View
import android.view.ViewConfiguration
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
    /** Light up the spoken word (English) and its Portuguese match. */
    var follow = true
        set(v) { field = v; if (currentLine >= 0) notifyItemChanged(currentLine) }

    class VH(v: View) : RecyclerView.ViewHolder(v) {
        val bar: View = v.findViewById(R.id.bar)
        val en: TextView = v.findViewById(R.id.en)
        val pt: TextView = v.findViewById(R.id.pt)
        var ranges: List<IntRange> = emptyList()
        var line: Line? = null
    }

    @SuppressLint("ClickableViewAccessibility")
    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): VH {
        val h = VH(LayoutInflater.from(parent.context).inflate(R.layout.item_line, parent, false))
        val slop = ViewConfiguration.get(parent.context).scaledTouchSlop
        var downX = 0f
        var downY = 0f
        // The whole English part of the row is clickable (invisible boxes around each word).
        h.itemView.setOnTouchListener { _, e ->
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> { downX = e.rawX; downY = e.rawY; true }
                MotionEvent.ACTION_UP -> {
                    val moved = kotlin.math.abs(e.rawX - downX) > slop || kotlin.math.abs(e.rawY - downY) > slop
                    if (!moved && e.eventTime - e.downTime < 500) {
                        val ptLoc = IntArray(2)
                        h.pt.getLocationOnScreen(ptLoc)
                        val line = h.line
                        // taps on the Portuguese line count only in its upper half (close to the English)
                        if (line != null && e.rawY <= ptLoc[1] + h.pt.height / 2f) {
                            val i = WordText.hit(h.en, h.ranges, e.rawX, e.rawY)
                            if (i >= 0) onWord(line.words[i])
                        }
                    }
                    true
                }
                else -> true
            }
        }
        return h
    }

    override fun getItemCount() = lines.size

    override fun onBindViewHolder(h: VH, position: Int) {
        val line = lines[position]
        val active = position == currentLine
        val ctx = h.itemView.context
        val word = if (active && follow) currentWord else -1
        val en = WordText.en(line, word, ctx.getColor(R.color.on_accent), ctx.getColor(R.color.accent))
        h.en.text = en.text
        h.ranges = en.ranges
        h.line = line
        h.en.setTextColor(ctx.getColor(if (active) R.color.text_strong else R.color.text_dim))
        h.en.textSize = 19f * textScale
        h.pt.textSize = 15f * textScale
        h.pt.text = WordText.pt(line, word, ctx.getColor(R.color.on_accent), ctx.getColor(R.color.pt_strong))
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
