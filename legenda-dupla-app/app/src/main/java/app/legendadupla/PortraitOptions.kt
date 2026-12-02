package app.legendadupla

import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.text.SpannableString
import android.text.Spanned
import android.view.Gravity
import android.view.View
import android.view.animation.DecelerateInterpolator
import android.widget.HorizontalScrollView
import android.widget.LinearLayout
import android.widget.TextView

/**
 * Portrait subtitle options inside the panel bar. "A ‹" slides them in from the right
 * (over the status text); "A ›" slides them back. Size, words lighting on/off, how they light
 * (box / outline / letters), highlight color, and "Mais…" for the full style screen.
 */
class PortraitOptions(
    private val btnA: TextView,
    private val status: View,
    private val opts: HorizontalScrollView,
    private val row: LinearLayout,
    private val style: () -> SubStyle,
    private val getFollow: () -> Boolean,
    private val setFollow: (Boolean) -> Unit,
    private val scaleText: (Float) -> Unit,
    private val onStyleChanged: () -> Unit,
    private val openMore: () -> Unit,
) {
    private val ctx = row.context
    private val d = ctx.resources.displayMetrics.density
    private fun dp(v: Int) = (v * d).toInt()
    private val refreshers = ArrayList<() -> Unit>()
    var open = false
        private set

    init {
        build()
        btnA.setOnClickListener { if (open) close() else openUp() }
    }

    private fun openUp() {
        open = true
        btnA.text = "A ›"
        refresh()
        opts.visibility = View.VISIBLE
        opts.scrollTo(0, 0)
        opts.post {
            opts.translationX = opts.width.toFloat()
            opts.animate().translationX(0f).setDuration(260).setInterpolator(DecelerateInterpolator(1.6f)).start()
            status.animate().alpha(0f).setDuration(160).start()
        }
    }

    fun close() {
        if (!open) return
        open = false
        btnA.text = "A ‹"
        opts.animate().translationX(opts.width.toFloat()).setDuration(220).setInterpolator(DecelerateInterpolator())
            .withEndAction { opts.visibility = View.GONE }.start()
        status.animate().alpha(1f).setDuration(200).start()
    }

    private fun chip(text: CharSequence, onClick: () -> Unit) = TextView(ctx).apply {
        this.text = text
        textSize = 14f
        gravity = Gravity.CENTER
        setTextColor(Color.WHITE)
        setPadding(dp(10), 0, dp(10), 0)
        setOnClickListener { onClick(); refresh() }
        row.addView(this, LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, dp(32)).apply { marginEnd = dp(6) })
    }

    private fun divider() = row.addView(View(ctx).apply { setBackgroundColor(0x33FFFFFF) }, LinearLayout.LayoutParams(dp(1), dp(20)).apply { marginEnd = dp(8); marginStart = dp(2) })

    private fun bg(on: Boolean) = GradientDrawable().apply {
        cornerRadius = dp(9).toFloat()
        if (on) { setColor(0x33FFFFFF); setStroke(dp(1), style().hl) } else setColor(0x14FFFFFF)
    }

    private fun build() {
        row.setPadding(dp(4), 0, dp(8), 0)
        // size
        chip("A−") { scaleText(-0.1f) }.background = bg(false)
        chip("A+") { scaleText(0.1f) }.background = bg(false)
        divider()
        // words lighting on/off
        val follow = chip("") { setFollow(!getFollow()) }
        refreshers.add {
            follow.text = if (getFollow()) "Acender ✓" else "Acender ✗"
            follow.background = bg(getFollow())
        }
        divider()
        // how the word lights: a live "Aa" sample of each style
        for (mode in listOf(SubStyle.MODE_FILL, SubStyle.MODE_OUTLINE, SubStyle.MODE_TEXT)) {
            val c = chip("") { style().mode = mode; style().save(ctx.getSharedPreferences("ld", 0)); onStyleChanged() }
            c.setTypeface(c.typeface, Typeface.BOLD)
            c.textSize = 15f
            c.contentDescription = when (mode) { SubStyle.MODE_FILL -> "Caixa cheia"; SubStyle.MODE_OUTLINE -> "Só o contorno"; else -> "Só a letra" }
            refreshers.add {
                val sp = SpannableString("Aa")
                sp.setSpan(HighlightSpan(style().hl, mode), 0, 2, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE)
                c.text = sp
                c.background = bg(style().mode == mode)
            }
        }
        divider()
        // highlight color
        for ((name, color) in SubStyle.HIGHLIGHTS) {
            val v = View(ctx)
            v.contentDescription = name
            v.setOnClickListener { style().hl = color; style().save(ctx.getSharedPreferences("ld", 0)); onStyleChanged(); refresh() }
            row.addView(v, LinearLayout.LayoutParams(dp(24), dp(24)).apply { marginEnd = dp(8) })
            refreshers.add {
                val on = style().hl == color
                v.background = GradientDrawable().apply { shape = GradientDrawable.OVAL; setColor(color); setStroke(if (on) dp(2) else dp(1), if (on) Color.WHITE else 0x40FFFFFF) }
            }
        }
        divider()
        chip("Mais…") { close(); openMore() }.background = bg(false)
    }

    fun refresh() = refreshers.forEach { it() }
}
