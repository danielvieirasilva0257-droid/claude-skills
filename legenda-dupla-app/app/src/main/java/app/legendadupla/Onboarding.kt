package app.legendadupla

import android.animation.ValueAnimator
import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.LinearGradient
import android.graphics.Paint
import android.graphics.Path
import android.graphics.PointF
import android.graphics.RectF
import android.graphics.Shader
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.os.Handler
import android.os.Looper
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView

/**
 * First-run tutorial (also shown once after the update that introduced it):
 *  0. "Você já usou o Legenda Dupla?"  → "Já usei" closes it.
 *  1. What the app is for + an animated example (video with both subtitles lighting up).
 *  2. How to get a video's subtitles: turn YouTube's CC on and off (drawing with the arrow).
 */
class Onboarding(private val ctx: Context, private val style: () -> SubStyle, private val onDone: () -> Unit) : FrameLayout(ctx) {
    private val d = ctx.resources.displayMetrics.density
    private fun dp(v: Int) = (v * d).toInt()
    private var page = 0
    private val body = FrameLayout(ctx)
    private val dots = LinearLayout(ctx)

    init {
        setBackgroundColor(0xFF0E0F12.toInt())
        isClickable = true // blocks the app behind while open
        val col = LinearLayout(ctx).apply { orientation = LinearLayout.VERTICAL }
        col.addView(TextView(ctx).apply {
            text = "LEGENDA DUPLA"
            letterSpacing = 0.18f
            textSize = 12f
            setTypeface(typeface, Typeface.BOLD)
            setTextColor(0xFF8A8F99.toInt())
            setPadding(dp(28), dp(28), dp(28), 0)
        })
        col.addView(body, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f))
        dots.orientation = LinearLayout.HORIZONTAL
        dots.gravity = Gravity.CENTER
        col.addView(dots, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(28)).apply { bottomMargin = dp(16) })
        addView(col, LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
        show(0)
    }

    private fun show(p: Int) {
        page = p
        body.removeAllViews()
        val content = when (p) {
            0 -> pageWelcome()
            1 -> pageWhat()
            else -> pageCC()
        }
        body.addView(ScrollView(ctx).apply { isFillViewport = true; addView(content) })
        dots.removeAllViews()
        if (p > 0) for (i in 1..2) dots.addView(View(ctx).apply {
            background = GradientDrawable().apply { shape = GradientDrawable.OVAL; setColor(if (i == p) style().hl else 0x40FFFFFF) }
        }, LinearLayout.LayoutParams(dp(8), dp(8)).apply { marginStart = dp(4); marginEnd = dp(4) })
    }

    private fun column() = LinearLayout(ctx).apply {
        orientation = LinearLayout.VERTICAL
        setPadding(dp(28), dp(20), dp(28), dp(12))
    }

    private fun title(t: String) = TextView(ctx).apply {
        text = t; textSize = 26f; setTypeface(Typeface.create("sans-serif-medium", Typeface.NORMAL)); setTextColor(Color.WHITE)
        setLineSpacing(2 * d, 1f)
    }

    private fun text(t: String) = TextView(ctx).apply {
        text = t; textSize = 16f; setTextColor(0xFFC9CCD3.toInt()); setLineSpacing(5 * d, 1f); setPadding(0, dp(12), 0, 0)
    }

    private fun button(t: String, primary: Boolean, onClick: () -> Unit) = TextView(ctx).apply {
        text = t; textSize = 16f; gravity = Gravity.CENTER
        setTypeface(typeface, Typeface.BOLD)
        val hl = style().hl
        setTextColor(if (primary) SubStyle.onColor(hl) else Color.WHITE)
        background = GradientDrawable().apply {
            cornerRadius = dp(14).toFloat()
            if (primary) setColor(hl) else { setColor(0x14FFFFFF); setStroke(dp(1), 0x40FFFFFF) }
        }
        setOnClickListener { onClick() }
    }

    private fun spacer() = View(ctx)

    private fun pageWelcome(): View = column().apply {
        addView(spacer(), LinearLayout.LayoutParams(1, 0, 1f))
        addView(LogoView(ctx, style().hl), LinearLayout.LayoutParams(dp(84), dp(84)))
        addView(title("Bem-vindo!").apply { setPadding(0, dp(22), 0, 0) })
        addView(text("Você já usou o Legenda Dupla?"))
        addView(spacer(), LinearLayout.LayoutParams(1, 0, 1f))
        addView(button("Não, é a primeira vez", true) { show(1) }, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(54)))
        addView(button("Já usei", false) { onDone() }, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(54)).apply { topMargin = dp(10) })
    }

    private fun pageWhat(): View = column().apply {
        addView(title("Aprenda uma língua com os vídeos que você já assiste"))
        addView(text("O vídeo toca com duas legendas ao mesmo tempo: a original em inglês e a tradução em português. " +
            "A palavra falada acende nas duas, no ritmo da fala.\n" +
            "Toque em qualquer palavra em inglês e o vídeo volta para o momento exato em que ela é dita.\n" +
            "Em breve: outras línguas."))
        addView(DemoVideo(ctx, style()), LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(210)).apply { topMargin = dp(20) })
        addView(spacer(), LinearLayout.LayoutParams(1, 0, 1f))
        addView(button("Próximo", true) { show(2) }, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(54)).apply { topMargin = dp(20) })
    }

    private fun pageCC(): View = column().apply {
        addView(title("Para cada vídeo novo: ligue e desligue o CC"))
        addView(text("Às vezes o YouTube só entrega a legenda quando ela é ligada no player. Quando isso acontecer, uma seta vai aparecer no vídeo:\n" +
            "1. Toque no vídeo para ver os botões.\n" +
            "2. Toque no CC para ligar a legenda.\n" +
            "3. Toque no CC de novo para desligar.\n" +
            "Pronto: a legenda dupla aparece embaixo do vídeo."))
        addView(CcDemo(ctx, style().hl), LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(222)).apply { topMargin = dp(18) })
        addView(spacer(), LinearLayout.LayoutParams(1, 0, 1f))
        addView(button("Começar", true) { onDone() }, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(54)).apply { topMargin = dp(20) })
    }
}

/** The app mark: two subtitle bars (English over Portuguese). */
class LogoView(ctx: Context, private val accent: Int) : View(ctx) {
    private val p = Paint(Paint.ANTI_ALIAS_FLAG)
    override fun onDraw(c: Canvas) {
        val w = width.toFloat(); val h = height.toFloat()
        p.color = 0xFF15171C.toInt(); c.drawRoundRect(RectF(0f, 0f, w, h), w * 0.26f, w * 0.26f, p)
        p.color = 0xFFF4F4F2.toInt(); c.drawRoundRect(RectF(w * 0.22f, h * 0.36f, w * 0.78f, h * 0.48f), h * 0.06f, h * 0.06f, p)
        p.color = accent; c.drawRoundRect(RectF(w * 0.30f, h * 0.55f, w * 0.70f, h * 0.67f), h * 0.06f, h * 0.06f, p)
    }
}

/** Animated example: a stylised video with the dual subtitles lighting up word by word. */
class DemoVideo(ctx: Context, private val style: SubStyle) : FrameLayout(ctx) {
    private val d = ctx.resources.displayMetrics.density
    private val line = Line(0, 4000, "The secret is to practice every day".split(" ").mapIndexed { i, w -> Word(w, i * 500L, true) }).apply {
        pt = "O segredo é praticar todo dia"
        ptMap = intArrayOf(0, 1, 2, -1, 3, 4, 5)
        ptMapGlossed = true
    }
    private val en = TextView(ctx)
    private val pt = TextView(ctx)
    private val ui = Handler(Looper.getMainLooper())
    private var word = -1
    private val scene = object : View(ctx) {
        val p = Paint(Paint.ANTI_ALIAS_FLAG)
        var phase = 0f
        override fun onDraw(c: Canvas) {
            val w = width.toFloat(); val h = height.toFloat()
            p.shader = LinearGradient(0f, 0f, w, h, intArrayOf(0xFF2B3A4A.toInt(), 0xFF1A2129.toInt(), 0xFF3F3127.toInt()), null, Shader.TileMode.CLAMP)
            c.drawRoundRect(RectF(0f, 0f, w, h), 14 * d, 14 * d, p)
            p.shader = null
            // a speaker (simple silhouette) and sound waves while a word is lit
            p.color = 0xFF5B6B7C.toInt()
            c.drawCircle(w * 0.5f, h * 0.30f, h * 0.10f, p)
            c.drawRoundRect(RectF(w * 0.40f, h * 0.41f, w * 0.60f, h * 0.62f), h * 0.08f, h * 0.08f, p)
            if (word >= 0) {
                p.style = Paint.Style.STROKE; p.strokeWidth = 2.5f * d; p.strokeCap = Paint.Cap.ROUND
                p.color = style.hl
                for (k in 1..2) {
                    val r = h * (0.08f + 0.06f * k + 0.02f * phase)
                    p.alpha = 200 / k
                    c.drawArc(RectF(w * 0.5f + h * 0.04f - r, h * 0.30f - r, w * 0.5f + h * 0.04f + r, h * 0.30f + r), -40f, 80f, false, p)
                }
                p.style = Paint.Style.FILL; p.alpha = 255
            }
            // progress bar
            p.color = 0x40FFFFFF; c.drawRect(14 * d, h - 6 * d, w - 14 * d, h - 4 * d, p)
            p.color = 0xFFFF4E45.toInt(); c.drawRect(14 * d, h - 6 * d, 14 * d + (w - 28 * d) * (0.2f + 0.1f * (word + 1) / 8f), h - 4 * d, p)
        }
    }
    private val waves = ValueAnimator.ofFloat(0f, 1f).apply {
        duration = 500; repeatCount = ValueAnimator.INFINITE; repeatMode = ValueAnimator.REVERSE
        addUpdateListener { scene.phase = it.animatedValue as Float; scene.invalidate() }
    }
    private val step = object : Runnable {
        override fun run() {
            word = if (word + 1 >= line.words.size) -1 else word + 1
            draw()
            ui.postDelayed(this, if (word == -1) 1200 else 560)
        }
    }

    init {
        addView(scene, LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
        val box = LinearLayout(ctx).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER_HORIZONTAL
            setPadding((10 * d).toInt(), (4 * d).toInt(), (10 * d).toInt(), (5 * d).toInt())
            if (style.fsBg) background = GradientDrawable().apply { setColor(0xB3000000.toInt()); cornerRadius = 8 * d }
        }
        pt.textSize = 13f; pt.gravity = Gravity.CENTER; pt.setTextColor(style.pt)
        en.textSize = 15.5f; en.gravity = Gravity.CENTER; en.setTextColor(style.en)
        if (!style.fsBg) { pt.setShadowLayer(5f, 0f, 1f, Color.BLACK); en.setShadowLayer(5f, 0f, 1f, Color.BLACK) }
        box.addView(pt); box.addView(en)
        addView(box, LayoutParams(LayoutParams.WRAP_CONTENT, LayoutParams.WRAP_CONTENT, Gravity.BOTTOM or Gravity.CENTER_HORIZONTAL).apply { bottomMargin = (16 * d).toInt() })
        draw()
    }

    private fun draw() {
        en.text = WordText.en(line, word, style).text
        pt.text = WordText.pt(line, word, style)
        scene.invalidate()
    }

    override fun onAttachedToWindow() { super.onAttachedToWindow(); ui.postDelayed(step, 700); waves.start() }
    override fun onDetachedFromWindow() { ui.removeCallbacks(step); waves.cancel(); super.onDetachedFromWindow() }
}

/** Drawing of the YouTube player top bar with the CC button, and the arrow pointing at it. */
class CcDemo(ctx: Context, private val accent: Int) : FrameLayout(ctx) {
    private companion object { const val TOP = 22f }
    private val d = ctx.resources.displayMetrics.density
    private val arrow = ArrowView(ctx)
    private var on = false
    private val ui = Handler(Looper.getMainLooper())
    private val player = object : View(ctx) {
        val p = Paint(Paint.ANTI_ALIAS_FLAG)
        val cc = RectF()
        override fun onDraw(c: Canvas) {
            c.translate(0f, TOP * d) // room above the player for the pulsing ring
            val w = width.toFloat()
            val h = minOf(w * 9 / 16f, height - TOP * d)
            p.shader = LinearGradient(0f, 0f, w, h, 0xFF26323E.toInt(), 0xFF14181E.toInt(), Shader.TileMode.CLAMP)
            c.drawRoundRect(RectF(0f, 0f, w, h), 12 * d, 12 * d, p)
            p.shader = null
            // dim layer = controls visible
            p.color = 0x55000000; c.drawRoundRect(RectF(0f, 0f, w, h), 12 * d, 12 * d, p)
            // play button
            p.color = Color.WHITE
            val cx = w / 2; val cy = h / 2
            val tri = Path().apply { moveTo(cx - 10 * d, cy - 13 * d); lineTo(cx + 14 * d, cy); lineTo(cx - 10 * d, cy + 13 * d); close() }
            c.drawPath(tri, p)
            // top-right icons: CC and gear
            cc.set(w - 86 * d, 12 * d, w - 56 * d, 32 * d)
            p.style = Paint.Style.STROKE; p.strokeWidth = 2 * d
            p.color = if (on) accent else Color.WHITE
            c.drawRoundRect(cc, 3 * d, 3 * d, p)
            p.style = Paint.Style.FILL; p.textSize = 10 * d; p.typeface = Typeface.DEFAULT_BOLD; p.textAlign = Paint.Align.CENTER
            c.drawText("CC", cc.centerX(), cc.centerY() + 3.5f * d, p)
            p.color = Color.WHITE; p.style = Paint.Style.STROKE
            c.drawCircle(w - 32 * d, 22 * d, 7 * d, p)
            p.style = Paint.Style.FILL
            // red progress bar
            p.color = 0x40FFFFFF; c.drawRect(0f, h - 4 * d, w, h - 2 * d, p)
            p.color = 0xFFFF4E45.toInt(); c.drawRect(0f, h - 4 * d, w * 0.35f, h - 2 * d, p)
        }
    }
    private val toggle = object : Runnable {
        override fun run() { on = !on; player.invalidate(); ui.postDelayed(this, 1300) }
    }

    init {
        addView(player, LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
        addView(arrow, LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
        arrow.color = accent
    }

    override fun onLayout(changed: Boolean, l: Int, t: Int, r: Int, b: Int) {
        super.onLayout(changed, l, t, r, b)
        val w = (r - l).toFloat()
        val h = minOf(w * 9 / 16f, (b - t) - TOP * d) + TOP * d
        val target = PointF(w - 71 * d, (22 + TOP) * d)
        arrow.ringCenter = target
        arrow.end = PointF(target.x - 4 * d, target.y + 30 * d)
        arrow.start = PointF(w * 0.30f, minOf((b - t).toFloat() - 8 * d, h + 18 * d))
        arrow.bow = 60f
    }

    override fun onAttachedToWindow() { super.onAttachedToWindow(); ui.postDelayed(toggle, 1300) }
    override fun onDetachedFromWindow() { ui.removeCallbacks(toggle); super.onDetachedFromWindow() }
}
