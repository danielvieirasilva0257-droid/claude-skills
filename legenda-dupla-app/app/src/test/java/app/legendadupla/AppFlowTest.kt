package app.legendadupla

import android.graphics.Bitmap
import android.graphics.Canvas
import android.view.View
import org.json.JSONObject
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.Robolectric
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode
import org.robolectric.shadows.ShadowLooper
import java.io.File
import java.util.concurrent.TimeUnit

/** Runs the real MainActivity, feeds it captions like the page would, plays, and photographs the panel. */
@RunWith(RobolectricTestRunner::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
@Config(sdk = [34], qualifiers = "w400dp-h860dp-xxhdpi")
class AppFlowTest {
    private val asr = """{"events":[
      {"tStartMs":1000,"dDurationMs":3000,"segs":[{"utf8":"the"},{"utf8":" secret","tOffsetMs":400},{"utf8":" is","tOffsetMs":900},{"utf8":" practice","tOffsetMs":1200}]},
      {"tStartMs":4000,"dDurationMs":3000,"segs":[{"utf8":"every"},{"utf8":" day","tOffsetMs":500}]}]}"""
    private val pt = """{"events":[{"tStartMs":1000,"dDurationMs":2900,"segs":[{"utf8":"o segredo é praticar"}]},{"tStartMs":4000,"dDurationMs":2400,"segs":[{"utf8":"todo dia"}]}]}"""

    private fun handle(a: MainActivity, type: String, json: JSONObject) {
        val m = MainActivity::class.java.getDeclaredMethod("handle", String::class.java, JSONObject::class.java)
        m.isAccessible = true
        m.invoke(a, type, json)
    }

    @Test fun highlightFollowsPlayback() {
        com.google.mlkit.common.sdkinternal.MlKitContext.initializeIfNeeded(androidx.test.core.app.ApplicationProvider.getApplicationContext())
        androidx.test.core.app.ApplicationProvider.getApplicationContext<android.content.Context>()
            .getSharedPreferences("ld", 0).edit().putBoolean("onboarding_v1_done", true).commit()
        val ctl = Robolectric.buildActivity(MainActivity::class.java).setup()
        val a = ctl.get()
        val web = a.findViewById<android.webkit.WebView>(R.id.web)
        org.robolectric.Shadows.shadowOf(web).pushEntryToHistory("https://m.youtube.com/watch?v=abcdefghijk")
        web.loadUrl("https://m.youtube.com/watch?v=abcdefghijk")
        handle(a, "page", JSONObject("""{"watch":true,"vid":"abcdefghijk"}"""))
        handle(a, "captions", JSONObject().put("vid", "abcdefghijk").put("asr", asr).put("manual", JSONObject.NULL)
            .put("pt", pt).put("ptSource", "youtube-automatica").put("method", "direto"))
        // parsing runs on a thread, then posts back
        Thread.sleep(800); ShadowLooper.idleMainLooper(300, TimeUnit.MILLISECONDS)
        handle(a, "time", JSONObject("""{"t":1.55,"p":false,"ad":false,"r":1}"""))
        ShadowLooper.idleMainLooper(300, TimeUnit.MILLISECONDS)
        val f = MainActivity::class.java.getDeclaredField("adapter"); f.isAccessible = true
        val ad = f.get(a) as SubtitleAdapter
        val cw = SubtitleAdapter::class.java.getDeclaredField("currentWord").apply { isAccessible = true }
        println("FLOW lines=${ad.itemCount} currentLine=${ad.currentLine} currentWord=${cw.get(ad)} follow=${ad.follow}")
        val dt = MainActivity::class.java.getDeclaredMethod("diagnosticsText").apply { isAccessible = true }
        println("DIAG>>>\n" + (dt.invoke(a) as String).substringBefore("REGISTRO") + "<<<DIAG")
        // open the "A" options in the panel bar
        a.findViewById<View>(R.id.btn_a).performClick()
        ShadowLooper.idleMainLooper(600, TimeUnit.MILLISECONDS)
        val root = a.window.decorView
        val bmp = Bitmap.createBitmap(root.width, root.height, Bitmap.Config.ARGB_8888)
        root.draw(Canvas(bmp))
        File("build/screens").mkdirs()
        File("build/screens/app-painel.png").outputStream().use { bmp.compress(Bitmap.CompressFormat.PNG, 100, it) }

        // the in-app floating ball: tap it and photograph its menu
        val abField = MainActivity::class.java.getDeclaredField("appBall").apply { isAccessible = true }
        val ab = abField.get(a)
        val ball = ab.javaClass.getDeclaredField("ball").apply { isAccessible = true }.get(ab) as View
        val t0 = android.os.SystemClock.uptimeMillis()
        ball.dispatchTouchEvent(android.view.MotionEvent.obtain(t0, t0, android.view.MotionEvent.ACTION_DOWN, 10f, 10f, 0))
        ball.dispatchTouchEvent(android.view.MotionEvent.obtain(t0, t0 + 50, android.view.MotionEvent.ACTION_UP, 10f, 10f, 0))
        ShadowLooper.idleMainLooper(300, TimeUnit.MILLISECONDS)
        val bmp2 = Bitmap.createBitmap(root.width, root.height, Bitmap.Config.ARGB_8888)
        root.draw(Canvas(bmp2))
        File("build/screens/app-bolinha-menu.png").outputStream().use { bmp2.compress(Bitmap.CompressFormat.PNG, 100, it) }
    }
}
