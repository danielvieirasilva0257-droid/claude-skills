package app.legendadupla

import android.content.SharedPreferences
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.RectF
import android.text.TextPaint
import android.text.style.ReplacementSpan

/** The viewer's subtitle look: colors, highlight style, fullscreen background. Saved in prefs. */
class SubStyle(
    var hl: Int,
    var mode: Int,       // MODE_FILL, MODE_OUTLINE, MODE_TEXT
    var en: Int,
    var pt: Int,
    var fsBg: Boolean,
) {
    companion object {
        const val MODE_FILL = 0
        const val MODE_OUTLINE = 1
        const val MODE_TEXT = 2

        val HIGHLIGHTS = listOf(
            "Amarelo" to 0xFFFFC857.toInt(), "Laranja" to 0xFFFF9F43.toInt(), "Rosa" to 0xFFFF7EB6.toInt(),
            "Lilás" to 0xFFB794F6.toInt(), "Azul" to 0xFF5CC8FF.toInt(), "Verde-água" to 0xFF3DDBB4.toInt(),
            "Verde" to 0xFF9BE15D.toInt(), "Branco" to 0xFFFFFFFF.toInt(),
        )
        val TEXTS = listOf(
            "Branco" to 0xFFF4F4F2.toInt(), "Creme" to 0xFFFFE9B0.toInt(), "Dourado" to 0xFFE8C27A.toInt(),
            "Amarelo" to 0xFFFFE066.toInt(), "Céu" to 0xFFA8E4FF.toInt(), "Menta" to 0xFFB8F5D8.toInt(),
            "Rosa" to 0xFFFFC2DC.toInt(), "Cinza" to 0xFFC9CCD3.toInt(),
        )

        fun load(p: SharedPreferences) = SubStyle(
            hl = p.getInt("st_hl", 0xFFFFC857.toInt()),
            mode = p.getInt("st_mode", MODE_FILL),
            en = p.getInt("st_en", 0xFFF4F4F2.toInt()),
            pt = p.getInt("st_pt", 0xFFE8C27A.toInt()),
            fsBg = p.getBoolean("fs_bg", true),
        )

        /** Dark or white text, whichever reads better on [bg]. */
        fun onColor(bg: Int): Int {
            val l = (0.299 * Color.red(bg) + 0.587 * Color.green(bg) + 0.114 * Color.blue(bg)) / 255
            return if (l > 0.6) 0xFF15171C.toInt() else Color.WHITE
        }

        /** Same hue, dimmer: used for lines that are not playing (portrait list). */
        fun dim(c: Int, f: Float = 0.62f) = Color.argb((255 * f).toInt(), Color.red(c), Color.green(c), Color.blue(c))
    }

    fun save(p: SharedPreferences) {
        p.edit().putInt("st_hl", hl).putInt("st_mode", mode).putInt("st_en", en).putInt("st_pt", pt)
            .putBoolean("fs_bg", fsBg).apply()
    }

    fun span() = HighlightSpan(hl, mode)
}

/**
 * Draws the highlighted word ourselves: a clean rounded box (filled or outline) with no shadow,
 * so the TextView's shadow can no longer blur it into a "gradient". Width = the word's width,
 * so moving the highlight never makes the text jump.
 */
class HighlightSpan(private val color: Int, private val mode: Int) : ReplacementSpan() {

    override fun getSize(paint: Paint, text: CharSequence, start: Int, end: Int, fm: Paint.FontMetricsInt?): Int {
        if (fm != null) paint.getFontMetricsInt(fm)
        return Math.ceil(paint.measureText(text, start, end).toDouble()).toInt()
    }

    override fun draw(canvas: Canvas, text: CharSequence, start: Int, end: Int, x: Float, top: Int, y: Int, bottom: Int, paint: Paint) {
        val w = paint.measureText(text, start, end)
        val size = paint.textSize
        val padH = size * 0.16f
        val padV = size * 0.08f
        val box = RectF(x - padH, y + paint.ascent() - padV, x + w + padH, y + paint.descent() + padV)
        val r = size * 0.24f
        val tp = TextPaint(paint)
        tp.clearShadowLayer()
        when (mode) {
            SubStyle.MODE_FILL -> {
                canvas.drawRoundRect(box, r, r, Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.FILL; this.color = this@HighlightSpan.color })
                tp.color = SubStyle.onColor(color)
            }
            SubStyle.MODE_OUTLINE -> {
                val sw = maxOf(2f, size * 0.07f)
                box.inset(sw / 2, sw / 2)
                canvas.drawRoundRect(box, r, r, Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.STROKE; strokeWidth = sw; this.color = this@HighlightSpan.color })
                tp.color = color
            }
            else -> tp.color = color
        }
        tp.isFakeBoldText = true
        canvas.drawText(text, start, end, x, y.toFloat(), tp)
    }
}
