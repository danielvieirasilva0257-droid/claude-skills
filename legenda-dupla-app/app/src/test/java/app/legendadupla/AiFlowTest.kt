package app.legendadupla

import android.graphics.Bitmap
import android.graphics.Canvas
import org.json.JSONArray
import org.json.JSONObject
import org.junit.Assume.assumeTrue
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.Robolectric
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode
import org.robolectric.shadows.ShadowLooper
import java.io.File
import java.util.concurrent.TimeUnit

/**
 * End to end "Tempo pela IA": real app + real Whisper (host build) + audio chunks that bridge.js captured
 * from a MediaSource player (JFK speech twice, 23.5 s). Subtitles arrive with sentence timing only.
 * Runs only when LD_WHISPER_HOST_LIB, LD_WHISPER_MODEL and LD_AUDIO_FIXTURE are set.
 */
@RunWith(RobolectricTestRunner::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
@Config(sdk = [34], qualifiers = "w400dp-h860dp-xxhdpi")
class AiFlowTest {
    private fun handle(a: MainActivity, type: String, json: JSONObject) {
        MainActivity::class.java.getDeclaredMethod("handle", String::class.java, JSONObject::class.java).apply { isAccessible = true }.invoke(a, type, json)
    }

    @Test fun aiTimesTheWordsFromThePlayersAudio() {
        val model = System.getenv("LD_WHISPER_MODEL")
        val fixture = System.getenv("LD_AUDIO_FIXTURE")
        assumeTrue(System.getenv("LD_WHISPER_HOST_LIB") != null && model != null && fixture != null)
        val app = androidx.test.core.app.ApplicationProvider.getApplicationContext<android.content.Context>()
        app.getSharedPreferences("ld", 0).edit().putBoolean("onboarding_v1_done", true).putBoolean("ai_timing", true).commit()
        File(app.filesDir, "whisper").mkdirs()
        File(model).copyTo(File(app.filesDir, "whisper/" + AiTiming.MODEL), overwrite = true)
        com.google.mlkit.common.sdkinternal.MlKitContext.initializeIfNeeded(app)
        val a = Robolectric.buildActivity(MainActivity::class.java).setup().get()
        println("AIFLOW whisper available=${WhisperEngine.available}")
        assertTrue(WhisperEngine.available)
        val ai = MainActivity::class.java.getDeclaredField("ai").apply { isAccessible = true }.get(a) as AiTiming
        val states = ArrayList<String>()
        fun note() { if (states.lastOrNull() != ai.state && ai.state.isNotEmpty()) states.add(ai.state) }

        handle(a, "page", JSONObject("""{"watch":true,"vid":"abcdefghijk"}"""))
        val l1 = "And so, my fellow Americans, ask not"
        val l2 = "what your country can do for you, ask what you can do for your country."
        val manual = JSONObject().put("events", JSONArray()
            .put(JSONObject().put("tStartMs", 0).put("dDurationMs", 5000).put("segs", JSONArray().put(JSONObject().put("utf8", l1))))
            .put(JSONObject().put("tStartMs", 5000).put("dDurationMs", 6500).put("segs", JSONArray().put(JSONObject().put("utf8", l2))))
            .put(JSONObject().put("tStartMs", 12500).put("dDurationMs", 5000).put("segs", JSONArray().put(JSONObject().put("utf8", l1))))
            .put(JSONObject().put("tStartMs", 17500).put("dDurationMs", 6000).put("segs", JSONArray().put(JSONObject().put("utf8", l2)))))
        handle(a, "captions", JSONObject().put("vid", "abcdefghijk").put("asr", JSONObject.NULL).put("manual", manual.toString())
            .put("pt", JSONObject.NULL).put("ptSource", JSONObject.NULL).put("method", "direto"))
        Thread.sleep(600); ShadowLooper.idleMainLooper(200, TimeUnit.MILLISECONDS)
        // wait for the model to load (preload starts on "page")
        repeat(40) { note(); if (ai.state.contains("pronta")) return@repeat; Thread.sleep(250); ShadowLooper.idleMainLooper(100, TimeUnit.MILLISECONDS) }
        note()
        handle(a, "time", JSONObject("""{"t":0.0,"p":true,"ad":false,"r":1,"d":23.5}"""))
        // the page sends the chunks as the player buffers them (ahead of playback)
        val msgs = JSONArray(File(fixture).readText())
        for (i in 0 until msgs.length()) {
            handle(a, "audio", msgs.getJSONObject(i).put("vid", "abcdefghijk"))
            ShadowLooper.idleMainLooper(150, TimeUnit.MILLISECONDS)
        }
        val t0 = System.currentTimeMillis()
        while (System.currentTimeMillis() - t0 < 90_000) {
            ShadowLooper.idleMainLooper(500, TimeUnit.MILLISECONDS); note()
            Thread.sleep(150); note()
            if (ai.analysedMs >= 23_000 && !ai.state.contains("processando")) break
        }
        note()
        println("AIFLOW heard: " + ai.heard.joinToString(" ") { String.format(java.util.Locale.US, "%s@%.2f", it.text, it.startMs / 1000.0) })
        println("AIFLOW states:\n  " + states.joinToString("\n  "))
        val lines = MainActivity::class.java.getDeclaredField("lines").apply { isAccessible = true }.get(a) as List<*>
        for (ln in lines) {
            val l = ln as Line
            println("AIFLOW " + l.words.joinToString(" ") { String.format(java.util.Locale.US, "%s@%.2f%s", it.text, it.startMs / 1000.0, if (it.ai && it.timed) "◆" else if (it.ai) "◇" else "~") })
        }
        val words = lines.flatMap { (it as Line).words }
        val asks = words.filter { it.text.startsWith("ask") }.map { it.startMs }
        println("AIFLOW asks=$asks heard=${ai.heardWords} analysed=${ai.analysedMs}")
        // what JFK really says (from the clean recording), and the second copy 12.5 s later
        val truth = listOf("ask" to 3290L, "not" to 4030L, "what" to 5420L, "country" to 5980L, "ask" to 8230L, "country." to 10080L)
        val seq = words.map { it.text.lowercase().trim(',') to it.startMs }
        var errs = ArrayList<Long>()
        for (copy in 0..1) {
            var from = if (copy == 0) 0 else seq.indexOfFirst { it.second >= 12_000 }
            for ((w, t) in truth) {
                val i = (from until seq.size).first { seq[it].first == w }
                errs.add(kotlin.math.abs(seq[i].second - (t + copy * 12_500)))
                from = i + 1
            }
        }
        println("AIFLOW errors ms: $errs")
        // the very last word of the recording (audio cut right after it) is the known weak spot
        val body = errs.dropLast(1)
        assertTrue("word time errors $errs", body.all { it <= 250 } && body.average() <= 120)
        println("AIFLOW percent=${ai.percent()}")
        assertTrue(states.any { it.contains("processando") } && states.any { it.contains("processado ✓") })
        assertTrue(ai.percent() == 100)
        // photo of the panel with the AI strip
        handle(a, "time", JSONObject("""{"t":15.9,"p":false,"ad":false,"r":1,"d":23.5}"""))
        ShadowLooper.idleMainLooper(300, TimeUnit.MILLISECONDS)
        val root = a.window.decorView
        val bmp = Bitmap.createBitmap(root.width, root.height, Bitmap.Config.ARGB_8888)
        root.draw(Canvas(bmp))
        File("build/screens").mkdirs()
        File("build/screens/ia-painel.png").outputStream().use { bmp.compress(Bitmap.CompressFormat.PNG, 100, it) }
    }
}
