package app.legendadupla

import com.google.mlkit.common.model.DownloadConditions
import com.google.mlkit.nl.languageid.LanguageIdentification
import com.google.mlkit.nl.translate.TranslateLanguage
import com.google.mlkit.nl.translate.Translation
import com.google.mlkit.nl.translate.Translator
import com.google.mlkit.nl.translate.TranslatorOptions

/**
 * On-phone translation for the floating translator: finds the language of a text and translates it.
 * Portuguese goes to English (what the user writes); anything else goes to Portuguese (what they read).
 */
class PhoneTranslator {
    private val langId = LanguageIdentification.getClient()
    private val clients = HashMap<String, Translator>()
    private val cache = object : LinkedHashMap<String, String>(64, 0.75f, true) {
        override fun removeEldestEntry(e: MutableMap.MutableEntry<String, String>?) = size > 300
    }

    /** "pt", "en", other ISO code, or "und" when unsure. */
    fun detect(text: String, cb: (String) -> Unit) {
        langId.identifyLanguage(text)
            .addOnSuccessListener { cb(if (it == "und") guess(text) else it) }
            .addOnFailureListener { cb(guess(text)) }
    }

    /** Very short texts confuse the detector: a few Portuguese-only letters and words decide. */
    fun guess(text: String): String {
        val t = text.lowercase()
        val ptMarks = listOf("ã", "õ", "ç", "ê", "é", "á", "ó", " você", " não", " que ", " eu ", " é ", " tá", " pra ", " obrigad")
        return if (ptMarks.any { t.contains(it) } || t.startsWith("oi") || t.startsWith("eu ")) "pt" else "en"
    }

    /** Target for a text in [lang]: Portuguese -> English, everything else -> Portuguese. */
    fun targetFor(lang: String) = if (lang == "pt") "en" else "pt"

    fun translate(text: String, from: String, to: String, cb: (String?, String?) -> Unit) {
        val key = "$from>$to|$text"
        cache[key]?.let { cb(it, null); return }
        val src = TranslateLanguage.fromLanguageTag(from) ?: TranslateLanguage.ENGLISH
        val dst = TranslateLanguage.fromLanguageTag(to) ?: TranslateLanguage.PORTUGUESE
        if (src == dst) { cb(text, null); return }
        val c = clients.getOrPut("$src>$dst") {
            Translation.getClient(TranslatorOptions.Builder().setSourceLanguage(src).setTargetLanguage(dst).build())
        }
        c.downloadModelIfNeeded(DownloadConditions.Builder().build())
            .addOnSuccessListener {
                c.translate(text)
                    .addOnSuccessListener { r -> cache[key] = r; cb(r, null) }
                    .addOnFailureListener { e -> cb(null, e.message) }
            }
            .addOnFailureListener { e -> cb(null, "tradutor indisponível (${e.message})") }
    }

    /** Detect, then translate to the natural target. cb(translation, from, to, error). */
    fun auto(text: String, cb: (String?, String, String, String?) -> Unit) {
        detect(text) { lang -> val to = targetFor(lang); translate(text, lang, to) { r, e -> cb(r, lang, to, e) } }
    }

    fun close() { langId.close(); clients.values.forEach { it.close() } }
}
