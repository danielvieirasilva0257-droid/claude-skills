package app.legendadupla

import org.junit.Assert.assertEquals
import org.junit.Test

class AlignTest {
    private val gloss = mapOf("secret" to "segredo", "is" to "é", "practice" to "prática", "every" to "todo", "day" to "dia", "the" to "o")

    @Test fun glossMatchesEvenWithAccentsAndInflection() {
        val en = listOf("The", "secret", "is", "practice", "every", "day.")
        val pt = "O segredo é praticar todo dia."
        val map = Align.align(en, pt) { gloss[it] }
        // O=0 segredo=1 é=2 praticar=3 todo=4 dia.=5
        assertEquals(listOf(0, 1, 2, 3, 4, 5), map.toList())
    }

    @Test fun reorderedWordsFollowTheMeaningNotThePosition() {
        val en = listOf("a", "red", "car")
        val pt = "um carro vermelho"
        val map = Align.align(en, pt) { mapOf("red" to "vermelho", "car" to "carro", "a" to "um")[it] }
        assertEquals(listOf(0, 2, 1), map.toList())
    }

    @Test fun noGlossFallsBackToPosition() {
        val map = Align.align(listOf("one", "two", "three", "four"), "um dois três quatro") { null }
        assertEquals(listOf(0, 1, 2, 3), map.toList())
    }

    @Test fun cognateWithoutGloss() {
        val map = Align.align(listOf("this", "is", "important"), "isso é muito importante agora") { null }
        assertEquals(3, map[2])
    }
}
