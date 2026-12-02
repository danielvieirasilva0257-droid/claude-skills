package app.legendadupla

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class CaptionsTest {
    // Shape of YouTube auto (ASR) json3: per-word tOffsetMs, plus "aAppend" newline events.
    private val asr = """
    {"wireMagic":"pb3","events":[
      {"tStartMs":0,"dDurationMs":9000,"id":1,"wpWinPosId":1,"wsWinStyleId":1},
      {"tStartMs":1000,"dDurationMs":3000,"wWinId":1,"segs":[{"utf8":"the","acAsrConf":0},{"utf8":" secret","tOffsetMs":400},{"utf8":" is","tOffsetMs":900},{"utf8":" practice","tOffsetMs":1200}]},
      {"tStartMs":3900,"dDurationMs":100,"wWinId":1,"aAppend":1,"segs":[{"utf8":"\n"}]},
      {"tStartMs":4000,"dDurationMs":3000,"wWinId":1,"segs":[{"utf8":"every","acAsrConf":0},{"utf8":" day","tOffsetMs":500}]}
    ]}""".trimIndent()

    private val manual = """
    {"events":[
      {"tStartMs":950,"dDurationMs":3000,"segs":[{"utf8":"The secret is\npractice,"}]},
      {"tStartMs":3950,"dDurationMs":2500,"segs":[{"utf8":"every day."}]}
    ]}""".trimIndent()

    private val pt = """
    {"events":[
      {"tStartMs":1000,"dDurationMs":2900,"segs":[{"utf8":"O segredo é praticar,"}]},
      {"tStartMs":4000,"dDurationMs":2400,"segs":[{"utf8":"todo dia."}]}
    ]}""".trimIndent()

    @Test fun asrGivesExactWordTimes() {
        val r = Captions.build(asr, null, pt)
        assertEquals("palavra", r.timingKind)
        assertEquals(2, r.lines.size)
        assertEquals(listOf(1000L, 1400L, 1900L, 2200L), r.lines[0].words.map { it.startMs })
        assertEquals("the secret is practice", r.lines[0].text)
        assertEquals("O segredo é praticar,", r.lines[0].pt)
        assertEquals("todo dia.", r.lines[1].pt)
        assertEquals(4500L, r.lines[1].words[1].startMs)
    }

    @Test fun manualIsAlignedToAsrTimes() {
        val r = Captions.build(asr, manual, pt)
        assertEquals("alinhada", r.timingKind)
        assertEquals("The secret is practice,", r.lines[0].text)
        assertEquals(listOf(1000L, 1400L, 1900L, 2200L), r.lines[0].words.map { it.startMs })
        assertEquals(listOf(4000L, 4500L), r.lines[1].words.map { it.startMs })
        assertEquals(r.totalWords, r.timedWords)
    }

    @Test fun manualOnlyIsEstimatedButMonotonic() {
        val r = Captions.build(null, manual, null)
        assertEquals("frase", r.timingKind)
        val t = r.lines[0].words.map { it.startMs }
        assertEquals(950L, t[0])
        assertTrue(t.zipWithNext().all { (a, b) -> a <= b })
        assertTrue(t.last() < 950 + 3000)
        // natural pace: "The se-cret is prac-tice," = 6 syllables ≈ 1.3 s, not spread over the 3 s line
        assertTrue("last word at ${t.last()}", t.last() - 950 < 1300)
    }

    @Test fun lookup() {
        val r = Captions.build(asr, null, null)
        assertEquals(-1, Captions.lineAt(r.lines, 500))
        assertEquals(0, Captions.lineAt(r.lines, 1500))
        assertEquals(1, Captions.wordAt(r.lines[0], 1500))
        assertEquals(1, Captions.lineAt(r.lines, 99999))
    }

    /** Speaker pauses 2 s in the middle; "uh" is not in the manual text and "really" is misheard. */
    @Test fun unmatchedWordsFollowRealSpeechAcrossAPause() {
        val asrP = """{"events":[
          {"tStartMs":1000,"dDurationMs":6000,"segs":[{"utf8":"this"},{"utf8":" is","tOffsetMs":300},{"utf8":" uh","tOffsetMs":600},{"utf8":" rarely","tOffsetMs":3000},{"utf8":" cool","tOffsetMs":3400}]}
        ]}"""
        val manP = """{"events":[{"tStartMs":500,"dDurationMs":6500,"segs":[{"utf8":"This is really cool"}]}]}"""
        val r = Captions.build(asrP, manP, null)
        val t = r.lines[0].words.map { it.startMs }
        assertEquals(1000L, t[0])           // not the caption's early 500 ms
        assertEquals(1300L, t[1])
        assertEquals("really = misheard 'rarely', after the pause", 4000L, t[2])
        assertEquals(4400L, t[3])
    }
}
