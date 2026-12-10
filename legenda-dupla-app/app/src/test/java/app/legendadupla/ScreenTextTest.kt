package app.legendadupla

import android.graphics.Rect
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config

/** A chat screen like WhatsApp: two messages, a reel caption area, and the text box at the bottom. */
@RunWith(RobolectricTestRunner::class)
@Config(sdk = [34])
class ScreenTextTest {
    private fun n(t: String, l: Int, top: Int, r: Int, b: Int, edit: Boolean = false, kids: List<TextNode> = emptyList()) = TextNode(t, Rect(l, top, r, b), edit, kids)

    private val chat = n("", 0, 0, 1080, 2400, kids = listOf(
        n("Maria", 0, 0, 1080, 160),                                            // toolbar
        n("", 0, 200, 1080, 1700, kids = listOf(                                // message list
            n("", 40, 300, 800, 520, kids = listOf(n("Hey! Are you coming to the party tonight?", 70, 320, 780, 480), n("21:04", 700, 480, 780, 515))),
            n("", 300, 600, 1040, 760, kids = listOf(n("Sim, chego às 22h", 330, 620, 1010, 720))),
        )),
        n("", 0, 1750, 1080, 2000, kids = listOf(n("so you guys are going too right", 100, 1800, 980, 1880))), // reel caption area
        n("eu não sei se vou conseguir ir hoje", 40, 2200, 900, 2330, edit = true), // text box with what the user typed
    ))

    @Test fun tappingAMessagePicksThatMessage() {
        assertEquals("Hey! Are you coming to the party tonight?", ScreenText.pick(listOf(chat), 400, 400)!!.text)
        assertEquals("Sim, chego às 22h", ScreenText.pick(listOf(chat), 700, 680)!!.text)
    }

    @Test fun tappingTheTextBoxPicksTheField() {
        val f = ScreenText.pick(listOf(chat), 300, 2260)!!
        assertTrue(f.editable)
        assertEquals("eu não sei se vou conseguir ir hoje", f.text)
    }

    @Test fun emptySpaceHasNothing() {
        assertEquals(null, ScreenText.pick(listOf(chat), 1060, 1720))
    }

    @Test fun subtitleAreaReadsOnlyWhatIsInside() {
        assertEquals("so you guys are going too right", ScreenText.textIn(listOf(chat), Rect(0, 1740, 1080, 2010)))
        assertEquals("", ScreenText.textIn(listOf(chat), Rect(0, 2100, 1080, 2150)))
    }

    @Test fun sameSubtitleIgnoresSmallDifferences() {
        assertTrue(ScreenText.sameText("So you guys are going, too right?", "so you guys are going too right"))
    }

    @Test fun directionPortugueseToEnglishElseToPortuguese() {
        com.google.mlkit.common.sdkinternal.MlKitContext.initializeIfNeeded(androidx.test.core.app.ApplicationProvider.getApplicationContext())
        val g = PhoneTranslator()
        assertEquals("pt", g.guess("eu não sei se vou conseguir ir hoje"))
        assertEquals("pt", g.guess("oi, tudo bem?"))
        assertEquals("en", g.guess("Hey! Are you coming to the party tonight?"))
        assertEquals("en", g.targetFor("pt"))
        assertEquals("pt", g.targetFor("en"))
        assertEquals("pt", g.targetFor("es"))
    }
}
