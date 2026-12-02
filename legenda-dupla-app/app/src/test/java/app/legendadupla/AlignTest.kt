package app.legendadupla

import org.junit.Assert.assertEquals
import org.junit.Test

class AlignTest {
    // what the on-device translator returns for single words
    private val gloss = mapOf("the" to "o", "secret" to "segredo", "is" to "é", "practice" to "prática", "every" to "todo", "day" to "dia",
        "a" to "um", "red" to "vermelho", "car" to "carro", "find" to "encontrar", "method" to "método", "you" to "você", "enjoy" to "aproveitar")
    private val rev = mapOf("o" to "the", "segredo" to "secret", "e" to "is", "praticar" to "practice", "todo" to "all", "dia" to "day",
        "um" to "one", "carro" to "car", "vermelho" to "red", "encontrar" to "find", "metodo" to "method", "que" to "what",
        "voce" to "you", "goste" to "like", "isso" to "this", "muito" to "very", "importante" to "important", "agora" to "now")

    private fun map(en: String, pt: String) = Align.align(en.split(" "), pt, { gloss[it] }, { rev[it] }).toList()

    @Test fun verifiedBothWays() {
        // O=0 segredo=1 é=2 praticar=3 todo=4 dia.=5
        assertEquals(listOf(0, 1, 2, 3, 4, 5), map("The secret is practice every day.", "O segredo é praticar todo dia."))
    }

    @Test fun reorderedWordsFollowTheMeaning() {
        // "a" -> "um" forward, but "um" -> "one" backward: function word, not confirmed both ways -> no link
        assertEquals(listOf(-1, 2, 1), map("a red car", "um carro vermelho"))
    }

    @Test fun unverifiedWordsStayUnlit() {
        // encontrar=0 um=1 método=2 que=3 você=4 goste=5
        // "a": "um" forward but "one" backward -> function word not confirmed -> -1
        // "enjoy": "aproveitar" is not in the sentence and nothing maps back to "enjoy" -> -1
        assertEquals(listOf(0, -1, 2, 4, -1), map("find a method you enjoy", "encontrar um método que você goste"))
    }

    @Test fun backwardCheckConfirmsWhatForwardMissed() {
        val m = Align.align("find a method you enjoy".split(" "), "encontrar um método que você goste",
            { gloss[it] }, { if (it == "goste") "enjoy" else rev[it] })
        assertEquals(5, m[4])
    }

    @Test fun nothingVerifiedMeansNothingLightsUp() {
        val m = Align.align(listOf("one", "two", "three"), "um dois três", { null }, { null })
        assertEquals(listOf(-1, -1, -1), m.toList())
    }

    @Test fun cognateWithoutDictionary() {
        val m = Align.align(listOf("this", "is", "important"), "isso é muito importante agora", { null }, { null })
        assertEquals(3, m[2])
        assertEquals(-1, m[0]) // function word, no dictionary -> not lit
    }
}
