package app.legendadupla

import com.google.mlkit.common.model.DownloadConditions
import com.google.mlkit.nl.translate.TranslateLanguage
import com.google.mlkit.nl.translate.Translation
import com.google.mlkit.nl.translate.Translator
import com.google.mlkit.nl.translate.TranslatorOptions

/**
 * Free, unlimited, on-device English -> Portuguese translation (Google ML Kit).
 * Used only when YouTube gives no Portuguese track. Downloads a ~30 MB model once.
 */
class OfflineTranslator {
    private val translator: Translator = Translation.getClient(
        TranslatorOptions.Builder()
            .setSourceLanguage(TranslateLanguage.ENGLISH)
            .setTargetLanguage(TranslateLanguage.PORTUGUESE)
            .build()
    )
    private var generation = 0

    fun cancel() { generation++ }

    /** Translates lines starting near [fromIdx] so what is on screen fills first. */
    fun translateAll(lines: List<Line>, fromIdx: Int, onStatus: (String) -> Unit, onLine: (Int) -> Unit) {
        val gen = ++generation
        onStatus("Baixando o tradutor do celular (1ª vez, ~30 MB)…")
        translator.downloadModelIfNeeded(DownloadConditions.Builder().build())
            .addOnSuccessListener {
                if (gen != generation) return@addOnSuccessListener
                onStatus("Tradução: no próprio celular")
                val order = lines.indices.sortedBy { if (it >= fromIdx) it - fromIdx else lines.size + it }
                step(lines, order, 0, gen, onLine)
            }
            .addOnFailureListener { onStatus("Tradução indisponível: ${it.message}") }
    }

    private fun step(lines: List<Line>, order: List<Int>, k: Int, gen: Int, onLine: (Int) -> Unit) {
        if (gen != generation || k >= order.size) return
        val idx = order[k]
        if (lines[idx].pt != null) { step(lines, order, k + 1, gen, onLine); return }
        translator.translate(lines[idx].text)
            .addOnSuccessListener { if (gen == generation) { lines[idx].pt = it; onLine(idx) } }
            .addOnCompleteListener { step(lines, order, k + 1, gen, onLine) }
    }

    fun close() = translator.close()
}
