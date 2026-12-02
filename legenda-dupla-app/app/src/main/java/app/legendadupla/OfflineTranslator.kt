package app.legendadupla

import android.os.Handler
import android.os.Looper
import com.google.mlkit.common.model.DownloadConditions
import com.google.mlkit.nl.translate.TranslateLanguage
import com.google.mlkit.nl.translate.Translation
import com.google.mlkit.nl.translate.Translator
import com.google.mlkit.nl.translate.TranslatorOptions

/**
 * Free, unlimited, on-device translation (Google ML Kit; two ~30 MB models, downloaded once).
 * Line by line, starting at the line on screen:
 *  1. translate the whole line EN->PT when YouTube gave no Portuguese for it;
 *  2. translate each English word alone (EN->PT) and each Portuguese word alone (PT->EN), cached,
 *     so [Align] can VERIFY which Portuguese word really means the spoken English word.
 */
class OfflineTranslator {
    private fun client(src: String, dst: String): Translator = Translation.getClient(
        TranslatorOptions.Builder().setSourceLanguage(src).setTargetLanguage(dst).build()
    )
    private val enPt = client(TranslateLanguage.ENGLISH, TranslateLanguage.PORTUGUESE)
    private val ptEn = client(TranslateLanguage.PORTUGUESE, TranslateLanguage.ENGLISH)
    private var generation = 0
    private var ready = false
    private val gloss = HashMap<String, String>()   // stripped EN word -> PT
    private val rev = HashMap<String, String>()     // stripped PT word -> EN
    private val main = Handler(Looper.getMainLooper())

    fun glossOf(stripped: String): String? = gloss[stripped]
    fun revOf(stripped: String): String? = rev[stripped]

    fun cancel() { generation++ }

    fun process(lines: List<Line>, fromIdx: Int, needLineTranslation: Boolean, phoneAll: Boolean = false, onStatus: (String) -> Unit, onLine: (Int) -> Unit, onFail: () -> Unit = {}) {
        val gen = ++generation
        val start = {
            val order = lines.indices.sortedBy { if (it >= fromIdx) it - fromIdx else lines.size + it }
            step(lines, order, 0, gen, onLine, phoneAll)
        }
        if (ready) { start(); return }
        onStatus("Baixando o tradutor do celular (1ª vez, ~60 MB)…")
        val cond = DownloadConditions.Builder().build()
        enPt.downloadModelIfNeeded(cond)
            .continueWithTask { t -> if (t.isSuccessful) ptEn.downloadModelIfNeeded(cond) else t }
            .addOnSuccessListener {
                ready = true
                if (gen != generation) return@addOnSuccessListener
                onStatus(if (needLineTranslation) "Tradução: no próprio celular" else "Tradutor do celular pronto")
                start()
            }
            .addOnFailureListener { onStatus("Tradutor do celular indisponível: ${it.message}"); if (gen == generation) onFail() }
    }

    private fun step(lines: List<Line>, order: List<Int>, k: Int, gen: Int, onLine: (Int) -> Unit, phoneAll: Boolean) {
        if (gen != generation || k >= order.size) return
        val idx = order[k]
        val line = lines[idx]
        val next = { step(lines, order, k + 1, gen, onLine, phoneAll) }
        if (line.pt == null || (phoneAll && !line.ptFromPhone)) {
            enPt.translate(line.text)
                .addOnSuccessListener { if (gen == generation) { line.pt = it; line.ptFromPhone = true; onLine(idx) } }
                .addOnCompleteListener { if (gen == generation) glossLine(line, idx, gen, onLine, next) }
            return
        }
        glossLine(line, idx, gen, onLine, next)
    }

    private fun glossLine(line: Line, idx: Int, gen: Int, onLine: (Int) -> Unit, next: () -> Unit) {
        val enMissing = line.words.map { Align.strip(it.text) }.filter { it.isNotEmpty() && !gloss.containsKey(it) }.distinct()
        val pt = line.pt ?: ""
        val ptMissing = Align.tokenRanges(pt).map { Align.strip(pt.substring(it)) }.filter { it.isNotEmpty() && !rev.containsKey(it) }.distinct()
        fun finish() {
            if (gen != generation) return
            if (line.pt != null && !line.ptMapGlossed) { line.ensureMap(::glossOf, ::revOf, true); onLine(idx) }
            main.post(next) // async: avoids deep recursion over thousands of cached lines
        }
        var left = enMissing.size + ptMissing.size
        if (left == 0) { finish(); return }
        val done = { if (--left == 0) finish() }
        for (w in enMissing) enPt.translate(w).addOnSuccessListener { gloss[w] = it }.addOnFailureListener { gloss[w] = "" }.addOnCompleteListener { done() }
        for (w in ptMissing) ptEn.translate(w).addOnSuccessListener { rev[w] = it }.addOnFailureListener { rev[w] = "" }.addOnCompleteListener { done() }
    }

    fun close() { enPt.close(); ptEn.close() }
}
