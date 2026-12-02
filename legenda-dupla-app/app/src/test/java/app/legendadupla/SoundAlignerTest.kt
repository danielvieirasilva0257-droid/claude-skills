package app.legendadupla

import org.junit.Assert.assertTrue
import org.junit.Test

/** JFK speech twice (23.5 s), audio as captured from the player (WebM/Opus chunks, 16 kHz). Public domain speech. */
class SoundAlignerTest {
    private fun pcm(): FloatArray {
        val b = javaClass.classLoader!!.getResourceAsStream("jfk2-captured.wav")!!.readBytes()
        val n = (b.size - 44) / 2
        return FloatArray(n) { i -> ((b[44 + 2 * i].toInt() and 0xff) or (b[45 + 2 * i].toInt() shl 8)).toShort() / 32768f }
    }

    // when JFK really says these words (clean recording), first copy; the second copy is 12.5 s later
    private val truth = listOf("ask" to 3290L, "not" to 4030L, "what" to 5420L, "your" to 5650L, "country" to 5980L, "can" to 6260L,
        "do" to 6600L, "for" to 6800L, "you" to 7010L, "ask" to 8230L, "what" to 8640L, "you" to 8910L, "country" to 10080L)

    @Test fun wordsFollowTheLoudnessOfTheSpeech() {
        val manual = """{"events":[
          {"tStartMs":0,"dDurationMs":5000,"segs":[{"utf8":"And so, my fellow Americans, ask not"}]},
          {"tStartMs":5000,"dDurationMs":6500,"segs":[{"utf8":"what your country can do for you, ask what you can do for your country."}]},
          {"tStartMs":12500,"dDurationMs":5000,"segs":[{"utf8":"And so, my fellow Americans, ask not"}]},
          {"tStartMs":17500,"dDurationMs":6000,"segs":[{"utf8":"what your country can do for you, ask what you can do for your country."}]}]}"""
        val lines = Captions.build(null, manual, null).lines
        fun errors(): List<Long> {
            val seq = lines.flatMap { it.words }.map { it.text.lowercase().trim(',', '.') to it.startMs }
            val errs = ArrayList<Long>()
            for (copy in 0..1) {
                var from = if (copy == 0) 0 else seq.indexOfFirst { it.second >= 12_000 }
                for ((w, t) in truth) {
                    val i = (from until seq.size).first { seq[it].first == w }
                    errs.add(kotlin.math.abs(seq[i].second - (t + copy * 12_500)))
                    from = i + 1
                }
            }
            return errs
        }
        val before = errors()
        val env = SoundAligner.envelope(pcm(), 0)!!
        val t0 = System.nanoTime()
        val ok = lines.map { SoundAligner.align(it, env) }
        val tookMs = (System.nanoTime() - t0) / 1e6
        val after = errors()
        println("SOUND aligned=$ok in ${"%.2f".format(tookMs)} ms")
        println("SOUND before (estimate) errors ms: $before  avg=${before.average().toInt()}")
        println("SOUND after  (loudness) errors ms: $after  avg=${after.average().toInt()}")
        for (l in lines) println("SOUND " + l.words.joinToString(" ") { "%s@%.2f".format(java.util.Locale.US, it.text, it.startMs / 1000.0) })
        assertTrue(ok.all { it })
        assertTrue("sound alignment must beat the estimate", after.average() < before.average())
    }
}
