package app.legendadupla

import android.annotation.SuppressLint
import android.app.Activity
import android.content.SharedPreferences
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.ViewConfiguration
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.Switch
import android.widget.TextView

/**
 * Floating ball INSIDE the app: always at hand, draggable. Tap -> a menu with the app's settings and,
 * at the end, the on/off switch for the floating ball OUTSIDE the app (over WhatsApp, Instagram…).
 * Its ring is yellow when the outside ball is on, grey when off.
 */
class AppBubble(
    private val a: Activity,
    private val host: FrameLayout,
    private val prefs: SharedPreferences,
    private val items: () -> List<Pair<String, () -> Unit>>,   // menu entries (label, action)
    private val outsideOn: () -> Boolean,
    private val setOutside: (Boolean) -> Unit,
) {
    private val d = a.resources.displayMetrics.density
    private fun dp(v: Int) = (v * d).toInt()
    private val accent = 0xFFFFC857.toInt()
    private val size = dp(52)
    private val ball = FrameLayout(a)
    private val ring = GradientDrawable().apply { shape = GradientDrawable.OVAL; setColor(0xFF15171C.toInt()) }
    private var scrim: View? = null

    init {
        ball.background = ring
        ball.elevation = dp(8).toFloat()
        ball.contentDescription = "Menu do Legenda Dupla"
        ball.addView(LogoView(a, accent), FrameLayout.LayoutParams(dp(38), dp(38), Gravity.CENTER))
        host.addView(ball, FrameLayout.LayoutParams(size, size))
        host.post { place(prefs.getInt("app_ball_x", host.width - size - dp(12)), prefs.getInt("app_ball_y", host.height - size - dp(150))) }
        setupTouch()
        refresh()
    }

    fun refresh() { ring.setStroke(dp(2), if (outsideOn()) accent else 0xFF5A5E66.toInt()) }

    private var shown = true
    fun setVisible(v: Boolean) { shown = v; ball.visibility = if (v) View.VISIBLE else View.GONE; if (!v) closeMenu() }

    private fun place(x: Int, y: Int) {
        val lp = ball.layoutParams as FrameLayout.LayoutParams
        lp.leftMargin = x.coerceIn(0, maxOf(0, host.width - size)); lp.topMargin = y.coerceIn(dp(8), maxOf(dp(8), host.height - size - dp(8)))
        ball.layoutParams = lp
    }

    @SuppressLint("ClickableViewAccessibility")
    private fun setupTouch() {
        val slop = ViewConfiguration.get(a).scaledTouchSlop
        var dx = 0f; var dy = 0f; var sx = 0; var sy = 0; var drag = false
        ball.setOnTouchListener { _, e ->
            val lp = ball.layoutParams as FrameLayout.LayoutParams
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> { dx = e.rawX; dy = e.rawY; sx = lp.leftMargin; sy = lp.topMargin; drag = false }
                MotionEvent.ACTION_MOVE -> {
                    if (!drag && (kotlin.math.abs(e.rawX - dx) > slop || kotlin.math.abs(e.rawY - dy) > slop)) drag = true
                    if (drag) place(sx + (e.rawX - dx).toInt(), sy + (e.rawY - dy).toInt())
                }
                MotionEvent.ACTION_UP -> {
                    if (drag) {
                        val x = if (lp.leftMargin + size / 2 < host.width / 2) dp(8) else host.width - size - dp(8) // stick to a side
                        place(x, lp.topMargin)
                        prefs.edit().putInt("app_ball_x", x).putInt("app_ball_y", lp.topMargin).apply()
                    } else if (scrim != null) closeMenu() else openMenu()
                }
            }
            true
        }
    }

    private fun openMenu() {
        closeMenu()
        val s = FrameLayout(a).apply { setBackgroundColor(0x88000000.toInt()); setOnClickListener { closeMenu() } }
        val card = LinearLayout(a).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(16), dp(14), dp(16), dp(14))
            background = GradientDrawable().apply { setColor(0xFA15171C.toInt()); cornerRadius = dp(20).toFloat(); setStroke(dp(1), 0x40FFC857) }
            isClickable = true
        }
        card.addView(TextView(a).apply {
            text = "Legenda Dupla"; textSize = 18f; setTypeface(typeface, Typeface.BOLD); setTextColor(Color.WHITE); setPadding(0, 0, 0, dp(10))
        })
        for ((label, action) in items()) {
            card.addView(TextView(a).apply {
                text = label; textSize = 15f; setTextColor(Color.WHITE); gravity = Gravity.CENTER_VERTICAL
                setPadding(dp(14), 0, dp(14), 0)
                background = GradientDrawable().apply { setColor(0x14FFFFFF); cornerRadius = dp(12).toFloat() }
                setOnClickListener { closeMenu(); action() }
            }, LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, dp(48)).apply { bottomMargin = dp(6) })
        }
        // the on/off switch for the ball outside the app, at the end
        val row = LinearLayout(a).apply {
            orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(14), dp(6), dp(8), dp(6))
            background = GradientDrawable().apply { setColor(0x22FFC857); cornerRadius = dp(12).toFloat(); setStroke(dp(1), 0x66FFC857) }
        }
        val texts = LinearLayout(a).apply { orientation = LinearLayout.VERTICAL }
        texts.addView(TextView(a).apply { text = "Bolinha flutuante fora do app"; textSize = 15f; setTypeface(typeface, Typeface.BOLD); setTextColor(Color.WHITE) })
        val sub = TextView(a).apply { textSize = 12f; setTextColor(0xFFB9BDC7.toInt()) }
        texts.addView(sub)
        row.addView(texts, LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f))
        val sw = Switch(a).apply { isChecked = outsideOn() }
        sub.text = if (sw.isChecked) "Ligada: saia do app e use no WhatsApp, Instagram…" else "Desligada"
        sw.setOnCheckedChangeListener { _, on -> closeMenu(); setOutside(on) }
        row.addView(sw)
        card.addView(row, LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT).apply { topMargin = dp(6) })
        card.addView(TextView(a).apply {
            text = "Para trocar o que você escreveu pelo inglês em qualquer app: selecione o texto → ⋮ → \"Traduzir (Legenda Dupla)\"."
            textSize = 12f; setTextColor(0xFF8A8F99.toInt()); setPadding(dp(2), dp(10), dp(2), 0)
        })
        val scroll = ScrollView(a).apply { addView(card) }
        s.addView(scroll, FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.WRAP_CONTENT, Gravity.CENTER).apply {
            leftMargin = dp(20); rightMargin = dp(20); topMargin = dp(40); bottomMargin = dp(40)
        })
        host.addView(s, FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT))
        ball.visibility = View.INVISIBLE // the menu is on top; tapping outside it closes it and brings the ball back
        scrim = s
    }

    fun closeMenu() { scrim?.let { host.removeView(it) }; scrim = null; if (shown) ball.visibility = View.VISIBLE }
}
