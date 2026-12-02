package app.legendadupla

import android.animation.ValueAnimator
import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.Path
import android.graphics.PathMeasure
import android.graphics.PointF
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.view.Gravity
import android.view.View
import android.view.animation.LinearInterpolator
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextView
import kotlin.math.atan2
import kotlin.math.cos
import kotlin.math.sin

/**
 * Hand-drawn style arrow: a swooping brush stroke that draws itself towards [end],
 * ends in an arrowhead, and a ring pulses around the target. Purely visual (no touches).
 */
class ArrowView(ctx: Context) : View(ctx) {
    private val d = ctx.resources.displayMetrics.density
    var color: Int = 0xFFFFC857.toInt()
    var start = PointF()
    var end = PointF()
    /** how much the curve bows sideways (dp); negative bows the other way */
    var bow = 90f
    /** where the pulsing ring goes (the target itself); defaults to [end] */
    var ringCenter: PointF? = null

    private val stroke = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.STROKE; strokeCap = Paint.Cap.ROUND; strokeJoin = Paint.Join.ROUND }
    private val sketch = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.STROKE; strokeCap = Paint.Cap.ROUND }
    private val ring = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.STROKE }
    private var t = 0f
    private val anim = ValueAnimator.ofFloat(0f, 1f).apply {
        duration = 2600
        repeatCount = ValueAnimator.INFINITE
        interpolator = LinearInterpolator()
        addUpdateListener { t = it.animatedValue as Float; invalidate() }
    }

    init { isClickable = false; isFocusable = false }

    override fun onAttachedToWindow() {
        super.onAttachedToWindow()
        // phones with "remove animations" jump animators to the end (fully faded): show it static instead
        if (ValueAnimator.areAnimatorsEnabled()) anim.start() else { t = 0.7f; invalidate() }
    }
    override fun onDetachedFromWindow() { anim.cancel(); super.onDetachedFromWindow() }

    private fun curve(): Path {
        val p = Path()
        p.moveTo(start.x, start.y)
        val mx = (start.x + end.x) / 2
        val my = (start.y + end.y) / 2
        // perpendicular offset for a natural swoosh
        val dx = end.x - start.x
        val dy = end.y - start.y
        val len = maxOf(1f, kotlin.math.hypot(dx, dy))
        val nx = -dy / len * bow * d
        val ny = dx / len * bow * d
        p.cubicTo(start.x + nx * 0.2f, start.y + dy * 0.15f + ny * 0.2f, mx + nx, my + ny, end.x, end.y)
        return p
    }

    override fun onDraw(c: Canvas) {
        val path = curve()
        val pm = PathMeasure(path, false)
        val total = pm.length
        val drawT = (t / 0.55f).coerceAtMost(1f)          // draws in the first 55% of the loop
        val fade = if (t > 0.85f) 1f - (t - 0.85f) / 0.15f else 1f
        val seg = Path()
        pm.getSegment(0f, total * drawT, seg, true)

        sketch.color = Color.argb((70 * fade).toInt(), 255, 255, 255)
        sketch.strokeWidth = 1.6f * d
        c.save(); c.translate(1.5f * d, 2f * d); c.drawPath(seg, sketch); c.restore()   // second, offset pencil line

        stroke.color = color
        stroke.alpha = (255 * fade).toInt()
        stroke.strokeWidth = 4.2f * d
        c.drawPath(seg, stroke)

        if (drawT >= 1f) {
            val pos = FloatArray(2)
            val tan = FloatArray(2)
            pm.getPosTan(total, pos, tan)
            val ang = atan2(tan[1], tan[0])
            val head = 16f * d
            val spread = Math.toRadians(28.0)
            for (s in listOf(spread, -spread)) {
                val a2 = ang + Math.PI + s
                c.drawLine(pos[0], pos[1], pos[0] + (head * cos(a2)).toFloat(), pos[1] + (head * sin(a2)).toFloat(), stroke)
            }
        }
        // pulsing ring around the target
        val ringT = (t * 2f) % 1f
        ring.color = color
        ring.alpha = ((1f - ringT) * 220 * fade).toInt()
        ring.strokeWidth = 3f * d
        val rc = ringCenter ?: end
        c.drawCircle(rc.x, rc.y, (18f + 16f * ringT) * d, ring)
    }
}

/**
 * Overlay shown on a video whose subtitles we could not get by ourselves:
 * an arrow pointing at YouTube's CC button and a short card with the steps.
 * It lets every touch through (only "Entendi" is a button), so the user can tap CC.
 */
class CoachLayer(ctx: Context) : FrameLayout(ctx) {
    private val d = ctx.resources.displayMetrics.density
    private val arrow = ArrowView(ctx)
    private val card = LinearLayout(ctx)
    private var target: PointF? = null
    private var cardTop = 0
    var onDismiss: (() -> Unit)? = null

    init {
        isClickable = false
        visibility = GONE
        addView(arrow, LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
        card.orientation = LinearLayout.VERTICAL
        card.setPadding((18 * d).toInt(), (14 * d).toInt(), (18 * d).toInt(), (10 * d).toInt())
        card.background = GradientDrawable().apply {
            setColor(0xF215171C.toInt()); cornerRadius = 16 * d; setStroke((1.5f * d).toInt(), 0xFFFFC857.toInt())
        }
        card.addView(TextView(ctx).apply {
            text = "Ligue e desligue o CC"
            textSize = 17f
            setTypeface(typeface, Typeface.BOLD)
            setTextColor(0xFFFFC857.toInt())
        })
        card.addView(TextView(ctx).apply {
            text = "Para pegarmos a legenda deste vídeo:\n" +
                "1. Toque no vídeo para ver os botões.\n" +
                "2. Toque no CC (seta) para ligar a legenda.\n" +
                "3. Toque no CC de novo para desligar.\n" +
                "Pronto: a legenda dupla aparece aqui."
            textSize = 14.5f
            setLineSpacing(3 * d, 1f)
            setTextColor(0xFFF4F4F2.toInt())
            setPadding(0, (6 * d).toInt(), 0, (4 * d).toInt())
        })
        card.addView(TextView(ctx).apply {
            text = "Entendi"
            textSize = 15f
            gravity = Gravity.END
            setTypeface(typeface, Typeface.BOLD)
            setTextColor(0xFFFFC857.toInt())
            setPadding((8 * d).toInt(), (8 * d).toInt(), (4 * d).toInt(), (4 * d).toInt())
            isClickable = true
            setOnClickListener { hide(); onDismiss?.invoke() }
        }, LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT))
        addView(card, LayoutParams((300 * d).toInt(), LayoutParams.WRAP_CONTENT))
    }

    /** [tx],[ty] = CC button (px in this layer); [top] = where the card starts (below the player). */
    fun show(tx: Float, ty: Float, top: Int) {
        target = PointF(tx, ty)
        cardTop = top
        visibility = VISIBLE
        requestLayout()
    }

    fun hide() { visibility = GONE }

    val showing get() = visibility == VISIBLE

    override fun onMeasure(widthMeasureSpec: Int, heightMeasureSpec: Int) {
        val cw = (MeasureSpec.getSize(widthMeasureSpec) * 0.88f).toInt()
        (card.layoutParams as LayoutParams).width = cw
        super.onMeasure(widthMeasureSpec, heightMeasureSpec)
    }

    override fun onLayout(changed: Boolean, l: Int, t: Int, r: Int, b: Int) {
        val w = r - l
        super.onLayout(changed, l, t, r, b)
        val cx = (w - card.measuredWidth) / 2
        val top = cardTop.coerceIn(0, maxOf(0, (b - t) - card.measuredHeight - (8 * d).toInt()))
        card.layout(cx, top, cx + card.measuredWidth, top + card.measuredHeight)
        val tg = target ?: return
        arrow.color = 0xFFFFC857.toInt()
        arrow.start = PointF(cx + card.measuredWidth * 0.30f, top - 6 * d)
        arrow.end = PointF(tg.x, tg.y + 38 * d)
        arrow.ringCenter = tg
        arrow.bow = if (tg.x > cx + card.measuredWidth * 0.30f) 70f else -70f
        arrow.invalidate()
    }
}
