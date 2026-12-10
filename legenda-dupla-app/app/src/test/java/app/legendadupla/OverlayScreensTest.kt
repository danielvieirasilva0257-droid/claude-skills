package app.legendadupla

import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.view.View
import android.view.WindowManager
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.Robolectric
import org.robolectric.RobolectricTestRunner
import org.robolectric.Shadows
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode
import org.robolectric.shadows.ShadowLooper
import java.io.File

/** Starts the floating translator service in the simulator and photographs its windows over a chat-like background. */
@RunWith(RobolectricTestRunner::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
@Config(sdk = [34], qualifiers = "w400dp-h860dp-xxhdpi")
class OverlayScreensTest {
    private fun call(o: Any, name: String, vararg args: Any?) {
        val m = o.javaClass.declaredMethods.first { it.name == name && it.parameterCount == args.size }
        m.isAccessible = true; m.invoke(o, *args)
    }

    private fun shot(svc: ScreenTranslateService, name: String) {
        val wm = svc.getSystemService(android.content.Context.WINDOW_SERVICE) as WindowManager
        val views: List<View> = (org.robolectric.shadow.api.Shadow.extract<Any>(wm) as org.robolectric.shadows.ShadowWindowManagerImpl).views
        val dm = svc.resources.displayMetrics
        val bmp = Bitmap.createBitmap(dm.widthPixels, dm.heightPixels, Bitmap.Config.ARGB_8888)
        val c = Canvas(bmp)
        // fake chat behind the overlays
        c.drawColor(0xFF0B141A.toInt())
        val p = android.graphics.Paint(android.graphics.Paint.ANTI_ALIAS_FLAG).apply { textSize = 44f; color = Color.WHITE }
        val bub = android.graphics.Paint(android.graphics.Paint.ANTI_ALIAS_FLAG).apply { color = 0xFF202C33.toInt() }
        c.drawRoundRect(40f, 300f, 900f, 480f, 24f, 24f, bub); c.drawText("Hey! Are you coming to the party", 70f, 380f, p); c.drawText("tonight?", 70f, 440f, p)
        bub.color = 0xFF005C4B.toInt(); c.drawRoundRect(420f, 560f, 1150f, 680f, 24f, 24f, bub); c.drawText("Sim, chego às 22h", 450f, 635f, p)
        bub.color = 0xFF202C33.toInt(); c.drawRoundRect(30f, 2400f, 1170f, 2520f, 60f, 60f, bub)
        p.color = 0xFF9A9EA8.toInt(); c.drawText("eu não sei se vou conseguir ir hoje", 80f, 2475f, p)
        for (v in views) {
            val lp = v.layoutParams as WindowManager.LayoutParams
            val w = if (lp.width > 0) lp.width else if (lp.width == WindowManager.LayoutParams.MATCH_PARENT) dm.widthPixels else dm.widthPixels
            v.measure(View.MeasureSpec.makeMeasureSpec(w, View.MeasureSpec.EXACTLY),
                if (lp.height > 0) View.MeasureSpec.makeMeasureSpec(lp.height, View.MeasureSpec.EXACTLY)
                else if (lp.height == WindowManager.LayoutParams.MATCH_PARENT) View.MeasureSpec.makeMeasureSpec(dm.heightPixels, View.MeasureSpec.EXACTLY)
                else View.MeasureSpec.makeMeasureSpec(dm.heightPixels, View.MeasureSpec.AT_MOST))
            if (lp.width == WindowManager.LayoutParams.WRAP_CONTENT) v.measure(View.MeasureSpec.makeMeasureSpec(dm.widthPixels, View.MeasureSpec.AT_MOST), View.MeasureSpec.makeMeasureSpec(dm.heightPixels, View.MeasureSpec.AT_MOST))
            v.layout(0, 0, v.measuredWidth, v.measuredHeight)
            c.save(); c.translate(lp.x.toFloat(), lp.y.toFloat()); v.draw(c); c.restore()
        }
        File("build/screens").mkdirs()
        File("build/screens/$name.png").outputStream().use { bmp.compress(Bitmap.CompressFormat.PNG, 100, it) }
    }

    @Test fun floatingTranslatorWindows() {
        com.google.mlkit.common.sdkinternal.MlKitContext.initializeIfNeeded(androidx.test.core.app.ApplicationProvider.getApplicationContext())
        val svc = Robolectric.buildService(ScreenTranslateService::class.java).create().get()
        call(svc, "onServiceConnected")
        ShadowLooper.idleMainLooper()
        shot(svc, "flutuante-1-icone")
        call(svc, "startPick"); ShadowLooper.idleMainLooper()
        shot(svc, "flutuante-2-tocar")
        call(svc, "showPopup", "eu não sei se vou conseguir ir hoje", null, 2400); ShadowLooper.idleMainLooper()
        shot(svc, "flutuante-3-cartao")
        call(svc, "removeAll"); call(svc, "toggleMenu"); ShadowLooper.idleMainLooper()
        shot(svc, "flutuante-4-menu")
        call(svc, "removeAll"); call(svc, "chooseArea"); ShadowLooper.idleMainLooper()
        shot(svc, "flutuante-5-area")
    }
}
