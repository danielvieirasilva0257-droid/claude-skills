package app.legendadupla

import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.drawable.GradientDrawable
import android.view.ContextThemeWrapper
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextView
import androidx.test.core.app.ApplicationProvider
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode
import org.robolectric.shadows.ShadowLooper
import java.io.File

/** Not a pass/fail test: renders the new screens as PNG files into app/build/screens for a visual check. */
@RunWith(RobolectricTestRunner::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
@Config(sdk = [34], qualifiers = "w400dp-h860dp-xxhdpi")
class ScreensTest {
    private val ctx = ContextThemeWrapper(ApplicationProvider.getApplicationContext(), R.style.Theme_LegendaDupla)
    private val out = File("build/screens").apply { mkdirs() }

    private fun snap(v: View, name: String, wDp: Int = 400, hDp: Int = 860, advanceMs: Long = 1500) {
        val dm = ctx.resources.displayMetrics
        val w = (wDp * dm.density).toInt(); val h = (hDp * dm.density).toInt()
        val host = FrameLayout(ctx)
        host.addView(v, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT))
        host.measure(View.MeasureSpec.makeMeasureSpec(w, View.MeasureSpec.EXACTLY), View.MeasureSpec.makeMeasureSpec(h, View.MeasureSpec.EXACTLY))
        host.layout(0, 0, w, h)
        host.dispatchAttachedToWindowCompat()
        ShadowLooper.idleMainLooper(advanceMs, java.util.concurrent.TimeUnit.MILLISECONDS)
        host.measure(View.MeasureSpec.makeMeasureSpec(w, View.MeasureSpec.EXACTLY), View.MeasureSpec.makeMeasureSpec(h, View.MeasureSpec.EXACTLY))
        host.layout(0, 0, w, h)
        // the simulator jumps looping animations to their very end (arrow faded out): freeze mid-loop
        val tf = ArrowView::class.java.getDeclaredField("t").apply { isAccessible = true }
        fun freeze(x: View) { if (x is ArrowView) tf.set(x, 0.7f); if (x is ViewGroup) for (i in 0 until x.childCount) freeze(x.getChildAt(i)) }
        freeze(host)
        val bmp = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        host.draw(Canvas(bmp))
        File(out, "$name.png").outputStream().use { bmp.compress(Bitmap.CompressFormat.PNG, 100, it) }
    }

    // attach so animators/handlers start like on a phone
    private fun View.dispatchAttachedToWindowCompat() {
        val m = View::class.java.getDeclaredMethod("onAttachedToWindow"); m.isAccessible = true
        fun walk(x: View) { m.invoke(x); if (x is ViewGroup) for (i in 0 until x.childCount) walk(x.getChildAt(i)) }
        walk(this)
    }

    private fun style() = SubStyle(0xFFFFC857.toInt(), SubStyle.MODE_FILL, 0xFFF4F4F2.toInt(), 0xFFE8C27A.toInt(), true)

    @Test fun onboardingPages() {
        for (p in 0..2) {
            val o = Onboarding(ctx, { style() }) {}
            if (p > 0) {
                val m = Onboarding::class.java.getDeclaredMethod("show", Int::class.java); m.isAccessible = true; m.invoke(o, p)
            }
            snap(o, "tutorial-$p", advanceMs = 2400)
        }
    }

    @Test fun coachArrow() {
        val bg = FrameLayout(ctx).apply { setBackgroundColor(0xFF0E0F12.toInt()) }
        val dm = ctx.resources.displayMetrics
        val player = View(ctx).apply { background = GradientDrawable(GradientDrawable.Orientation.TL_BR, intArrayOf(0xFF33414F.toInt(), 0xFF151A20.toInt())) }
        bg.addView(player, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, (400 * 9 / 16 * dm.density).toInt()).apply { topMargin = (56 * dm.density).toInt() })
        val coach = CoachLayer(ctx)
        bg.addView(coach, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT))
        coach.show(330 * dm.density, 80 * dm.density, ((56 + 225 + 14) * dm.density).toInt())
        snap(bg, "seta-cc", advanceMs = 2000)
    }

    @Test fun arrowAlone() {
        val a = ArrowView(ctx)
        val dm = ctx.resources.displayMetrics
        a.start = android.graphics.PointF(100 * dm.density, 400 * dm.density)
        a.end = android.graphics.PointF(330 * dm.density, 120 * dm.density)
        a.ringCenter = android.graphics.PointF(330 * dm.density, 80 * dm.density)
        val f = FrameLayout(ctx).apply { setBackgroundColor(0xFF0E0F12.toInt()); addView(a, FrameLayout.LayoutParams(-1, -1)) }
        snap(f, "seta-sozinha", hDp = 500, advanceMs = 1800)
        val tf = ArrowView::class.java.getDeclaredField("t"); tf.isAccessible = true
        println("ARROW size=${a.width}x${a.height} t=${tf.get(a)} animOn=${android.animation.ValueAnimator.areAnimatorsEnabled()}")
        val bmp = Bitmap.createBitmap(a.width, a.height, Bitmap.Config.ARGB_8888)
        val c = Canvas(bmp)
        val od = ArrowView::class.java.getDeclaredMethod("onDraw", Canvas::class.java); od.isAccessible = true
        tf.set(a, 0.7f); od.invoke(a, c)
        var n = 0; for (y in 0 until bmp.height step 4) for (x in 0 until bmp.width step 4) if (Color.alpha(bmp.getPixel(x, y)) > 0) n++
        println("ARROW direct onDraw t=0.7 painted samples=$n")
    }

    @Test fun highlightStyles() {
        val line = Line(0, 4000, "The secret is to practice every day".split(" ").mapIndexed { i, w -> Word(w, i * 500L, true) }).apply {
            pt = "O segredo é praticar todo dia"; ptMap = intArrayOf(0, 1, 2, -1, 3, 4, 5); ptMapGlossed = true
        }
        val col = LinearLayout(ctx).apply { orientation = LinearLayout.VERTICAL; setBackgroundColor(0xFF2B3440.toInt()); setPadding(30, 60, 30, 30) }
        val combos = listOf(
            SubStyle(0xFFFFC857.toInt(), SubStyle.MODE_FILL, 0xFFF4F4F2.toInt(), 0xFFE8C27A.toInt(), true),
            SubStyle(0xFF5CC8FF.toInt(), SubStyle.MODE_OUTLINE, 0xFFF4F4F2.toInt(), 0xFFA8E4FF.toInt(), true),
            SubStyle(0xFFFF7EB6.toInt(), SubStyle.MODE_TEXT, 0xFFF4F4F2.toInt(), 0xFFFFC2DC.toInt(), false),
            SubStyle(0xFF9BE15D.toInt(), SubStyle.MODE_FILL, 0xFFFFE9B0.toInt(), 0xFFB8F5D8.toInt(), false),
        )
        for (st in combos) {
            val box = LinearLayout(ctx).apply {
                orientation = LinearLayout.VERTICAL; gravity = Gravity.CENTER_HORIZONTAL; setPadding(30, 14, 30, 14)
                if (st.fsBg) background = GradientDrawable().apply { setColor(0xB3000000.toInt()); cornerRadius = 24f }
            }
            val pt = TextView(ctx).apply { textSize = 17f; setTextColor(st.pt); text = WordText.pt(line, 1, st); gravity = Gravity.CENTER }
            val en = TextView(ctx).apply { textSize = 21f; setTextColor(st.en); text = WordText.en(line, 1, st).text; gravity = Gravity.CENTER }
            if (!st.fsBg) { pt.setShadowLayer(6f, 0f, 1.5f, 0xE6000000.toInt()); en.setShadowLayer(6f, 0f, 1.5f, 0xE6000000.toInt()) }
            box.addView(pt); box.addView(en)
            col.addView(box, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply { bottomMargin = 40 })
        }
        snap(col, "estilos-destaque", hDp = 560)
    }
}
