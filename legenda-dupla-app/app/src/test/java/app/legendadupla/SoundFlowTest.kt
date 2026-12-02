package app.legendadupla

import org.json.JSONArray
import org.json.JSONObject
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.Robolectric
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config
import org.robolectric.shadows.ShadowLooper
import java.util.concurrent.TimeUnit

/** "Pelo som" in the real app: audio arrives in 2 s chunks (like the player buffer); lines are fitted at once. */
@RunWith(RobolectricTestRunner::class)
@Config(sdk = [34])
class SoundFlowTest {
    private fun handle(a: MainActivity, type: String, json: JSONObject) {
        MainActivity::class.java.getDeclaredMethod("handle", String::class.java, JSONObject::class.java).apply { isAccessible = true }.invoke(a, type, json)
    }

    @Test fun linesAreFittedAsSoonAsTheirAudioArrives() {
        val app = androidx.test.core.app.ApplicationProvider.getApplicationContext<android.content.Context>()
        app.getSharedPreferences("ld", 0).edit().putBoolean("onboarding_v1_done", true).putString("timing_mode", "som").commit()
        com.google.mlkit.common.sdkinternal.MlKitContext.initializeIfNeeded(app)
        val a = Robolectric.buildActivity(MainActivity::class.java).setup().get()
        handle(a, "page", JSONObject("""{"watch":true,"vid":"abcdefghijk"}"""))
        val l1 = "And so, my fellow Americans, ask not"
        val l2 = "what your country can do for you, ask what you can do for your country."
        fun ev(t: Int, d: Int, x: String) = JSONObject().put("tStartMs", t).put("dDurationMs", d).put("segs", JSONArray().put(JSONObject().put("utf8", x)))
        val manual = JSONObject().put("events", JSONArray().put(ev(0, 5000, l1)).put(ev(5000, 6500, l2)).put(ev(12500, 5000, l1)).put(ev(17500, 6000, l2)))
        handle(a, "captions", JSONObject().put("vid", "abcdefghijk").put("asr", JSONObject.NULL).put("manual", manual.toString())
            .put("pt", JSONObject.NULL).put("ptSource", JSONObject.NULL).put("method", "direto"))
        Thread.sleep(600); ShadowLooper.idleMainLooper(200, TimeUnit.MILLISECONDS)
        handle(a, "time", JSONObject("""{"t":0.0,"p":false,"ad":false,"r":1,"d":23.5}"""))
        val lines = MainActivity::class.java.getDeclaredField("lines").apply { isAccessible = true }.get(a) as List<*>
        fun line(i: Int) = lines[i] as Line

        // the captured audio, cut in 2 s chunks like the player appends it
        val b = javaClass.classLoader!!.getResourceAsStream("jfk2-captured.wav")!!.readBytes()
        val pcm = b.copyOfRange(44, b.size)
        val chunk = 2 * 16000 * 2
        var firstLineFittedAfterSec = -1.0
        var off = 0
        while (off < pcm.size) {
            val end = minOf(pcm.size, off + chunk)
            val b64 = android.util.Base64.encodeToString(pcm.copyOfRange(off, end), android.util.Base64.NO_WRAP)
            handle(a, "audio", JSONObject().put("vid", "abcdefghijk").put("start", off / 32000.0).put("sr", 16000).put("pcm", b64))
            if (firstLineFittedAfterSec < 0 && line(0).words.any { it.sound }) firstLineFittedAfterSec = end / 32000.0
            off = end
        }
        val words = lines.flatMap { (it as Line).words }
        for (ln in lines) println("SFLOW " + (ln as Line).words.joinToString(" ") { String.format(java.util.Locale.US, "%s@%.2f%s", it.text, it.startMs / 1000.0, if (it.sound) "♪" else "~") })
        println("SFLOW line 1 (0–5 s) fitted when audio reached ${firstLineFittedAfterSec}s")
        val truth = listOf("ask" to 3290L, "not" to 4030L, "what" to 5420L, "country" to 5980L, "ask" to 8230L, "country." to 10080L)
        val seq = words.map { it.text.lowercase().trim(',') to it.startMs }
        val errs = ArrayList<Long>()
        for (copy in 0..1) {
            var from = if (copy == 0) 0 else seq.indexOfFirst { it.second >= 12_000 }
            for ((w, t) in truth) { val i = (from until seq.size).first { seq[it].first == w }; errs.add(kotlin.math.abs(seq[i].second - (t + copy * 12_500))); from = i + 1 }
        }
        println("SFLOW errors ms: $errs avg=${errs.average().toInt()}")
        assertTrue(words.all { it.sound })
        assertTrue("line 1 must be fitted as soon as its audio is in (~6 s), not later", firstLineFittedAfterSec in 0.0..6.1)
        assertTrue("errors $errs", errs.all { it <= 300 } && errs.average() <= 150)
    }
}
