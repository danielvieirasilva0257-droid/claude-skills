package app.legendadupla

import com.google.mlkit.common.model.DownloadConditions
import com.google.mlkit.nl.translate.TranslateLanguage
import com.google.mlkit.nl.translate.Translation
import com.google.mlkit.nl.translate.Translator
import com.google.mlkit.nl.translate.TranslatorOptions

/**
 * Free, unlimited, on-device English -> Portuguese translation (Google ML Kit, ~30 MB model, once).
 * Two jobs, line by line starting at the line on screen:
 *  1. translate the whole line when YouTube gave no Portuguese for it;
 *  2. translate each English word alone (cached) so the matching Portuguese word can light up.
 */
class OfflineTranslator {
    private val translator: Translator = Translation.getClient(
        TranslatorOptions.Builder()
            .setSourceLanguage(TranslateLanguage.ENGLISH)
            .setTargetLanguage(TranslateLanguage.PORTUGUESE)
            .build()
    )
    private var generation = 0
    private var ready = false
    private val gloss = HashMap<String, String>()
    private val main = android.os.Handler(android.os.Looper.getMainLooper())

    fun glossOf(stripped: String): String? = gloss[stripped]

    fun cancel() { generation++ }

    fun process(lines: List<Line>, fromIdx: Int, needLineTranslation: Boolean, onStatus: (String) -> Unit, onLine: (Int) -> Unit) {
        val gen = ++generation
        val start = {
            val order = lines.indices.sortedBy { if (it >= fromIdx) it - fromIdx else lines.size + it }
            step(lines, order, 0, gen, onLine)
        }
        if (ready) { start(); return }
        if (needLineTranslation) onStatus("Baixando o tradutor do celular (1ª vez, ~30 MB)…")
        translator.downloadModelIfNeeded(DownloadConditions.Builder().build())
            .addOnSuccessListener {
                ready = true
                if (gen != generation) return@addOnSuccessListener
                if (needLineTranslation) onStatus("Tradução: no próprio celular")
                start()
            }
            .addOnFailureListener { onStatus("Tradutor do celular indisponível: ${it.message}") }
    }

    private fun step(lines: List<Line>, order: List<Int>, k: Int, gen: Int, onLine: (Int) -> Unit) {
        if (gen != generation || k >= order.size) return
        val idx = order[k]
        val line = lines[idx]
        val next = { step(lines, order, k + 1, gen, onLine) }
        if (line.pt == null) {
            translator.translate(line.text)
                .addOnSuccessListener { if (gen == generation) { line.pt = it; onLine(idx) } }
                .addOnCompleteListener { if (gen == generation) glossLine(line, idx, gen, onLine, next) }
            return
        }
        glossLine(line, idx, gen, onLine, next)
    }

    private fun glossLine(line: Line, idx: Int, gen: Int, onLine: (Int) -> Unit, next: () -> Unit) {
        val missing = line.words.map { Align.strip(it.text) }.filter { it.isNotEmpty() && !gloss.containsKey(it) }.distinct()
        fun finish() {
            if (gen != generation) return
            if (line.pt != null && !line.ptMapGlossed) { line.ensureMap(::glossOf, true); onLine(idx) }
            main.post(next) // async: avoids deep recursion over thousands of cached lines
        }
        if (missing.isEmpty()) { finish(); return }
        var left = missing.size
        for (w in missing) {
            translator.translate(w)
                .addOnSuccessListener { gloss[w] = it }
                .addOnFailureListener { gloss[w] = "" }
                .addOnCompleteListener { if (--left == 0) finish() }
        }
    }

    fun close() = translator.close()
}
