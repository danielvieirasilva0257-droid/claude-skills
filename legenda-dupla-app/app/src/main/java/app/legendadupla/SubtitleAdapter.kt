package app.legendadupla

import android.graphics.Color
import android.graphics.Typeface
import android.text.SpannableStringBuilder
import android.text.Spanned
import android.text.TextPaint
import android.text.method.LinkMovementMethod
import android.text.style.BackgroundColorSpan
import android.text.style.ClickableSpan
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
        init { en.movementMethod = LinkMovementMethod.getInstance(); en.highlightColor = Color.TRANSPARENT }
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): VH =
        VH(LayoutInflater.from(parent.context).inflate(R.layout.item_line, parent, false))

    override fun getItemCount() = lines.size

    override fun onBindViewHolder(h: VH, position: Int) {
        val line = lines[position]
        val active = position == currentLine
        val ctx = h.itemView.context
        val accent = ctx.getColor(R.color.accent)
        val enColor = ctx.getColor(if (active) R.color.text_strong else R.color.text_dim)

        val sb = SpannableStringBuilder()
        line.words.forEachIndexed { i, w ->
            if (i > 0) sb.append(' ')
            val s = sb.length
            sb.append(w.text)
            val e = sb.length
            sb.setSpan(object : ClickableSpan() {
                override fun onClick(widget: View) = onWord(w)
                override fun updateDrawState(ds: TextPaint) { ds.isUnderlineText = false; ds.color = enColor }
            }, s, e, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
            if (active && i == currentWord) {
                sb.setSpan(ForegroundColorSpan(ctx.getColor(R.color.on_accent)), s, e, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
                sb.setSpan(BackgroundColorSpan(accent), s, e, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
                sb.setSpan(StyleSpan(Typeface.BOLD), s, e, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
            }
        }
        h.en.text = sb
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
