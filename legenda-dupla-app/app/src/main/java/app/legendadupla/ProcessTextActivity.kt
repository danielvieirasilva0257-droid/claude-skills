package app.legendadupla

import android.app.Activity
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Intent
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.os.Bundle
import android.view.Gravity
import android.view.View
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextView
import android.widget.Toast

/**
 * "Traduzir (Legenda Dupla)" in Android's text-selection menu, in ANY app (no special permission).
 * Select a received message -> see the translation. Select what you typed in Portuguese ->
 * "Trocar pelo inglês" puts the English in place of the selected text (Android's PROCESS_TEXT).
 */
class ProcessTextActivity : Activity() {
    private lateinit var tr: PhoneTranslator

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val text = intent.getCharSequenceExtra(Intent.EXTRA_PROCESS_TEXT)?.toString()?.trim().orEmpty()
        val readOnly = intent.getBooleanExtra(Intent.EXTRA_PROCESS_TEXT_READONLY, false)
        if (text.isBlank()) { finish(); return }
        tr = PhoneTranslator()
        val d = resources.displayMetrics.density
        fun dp(v: Int) = (v * d).toInt()
        val accent = 0xFFFFC857.toInt()

        val root = FrameLayout(this).apply { setBackgroundColor(0x66000000); setOnClickListener { finish() } }
        val card = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(18), dp(14), dp(18), dp(12))
            background = GradientDrawable().apply { setColor(0xFA15171C.toInt()); cornerRadius = dp(20).toFloat(); setStroke(dp(1), 0x40FFC857) }
            isClickable = true
        }
        val head = TextView(this).apply { textSize = 12f; setTextColor(0xFF9A9EA8.toInt()); this.text = "Detectando a língua…" }
        val orig = TextView(this).apply { this.text = text; textSize = 13f; setTextColor(0xFFB9BDC7.toInt()); maxLines = 4; setPadding(0, dp(4), 0, dp(8)) }
        val out = TextView(this).apply { this.text = "Traduzindo…"; textSize = 19f; setTextColor(Color.WHITE); setTextIsSelectable(true) }
        val row = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; setPadding(0, dp(14), 0, 0) }
        card.addView(head); card.addView(orig); card.addView(out); card.addView(row)
        root.addView(card, FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.WRAP_CONTENT, Gravity.CENTER).apply { leftMargin = dp(16); rightMargin = dp(16) })
        setContentView(root)

        var result: String? = null
        var from = "en"; var to = "pt"
        fun name(l: String) = when (l) { "pt" -> "Português"; "en" -> "Inglês"; "es" -> "Espanhol"; else -> l.uppercase() }
        fun btn(t: String, primary: Boolean = false, f: () -> Unit) = TextView(this).apply {
            this.text = t; textSize = 14f; gravity = Gravity.CENTER; setTypeface(typeface, Typeface.BOLD)
            setTextColor(if (primary) 0xFF15171C.toInt() else Color.WHITE); setPadding(dp(12), 0, dp(12), 0)
            background = GradientDrawable().apply { cornerRadius = dp(10).toFloat(); setColor(if (primary) accent else 0x1FFFFFFF) }
            setOnClickListener { f() }
        }
        lateinit var rebuild: () -> Unit
        rebuild = {
            row.removeAllViews()
            fun add(v: View) = row.addView(v, LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, dp(42)).apply { marginEnd = dp(6) })
            if (!readOnly && result != null) add(btn(if (to == "en") "Trocar pelo inglês" else "Trocar pela tradução", true) {
                setResult(RESULT_OK, Intent().putExtra(Intent.EXTRA_PROCESS_TEXT, result)); finish()
            })
            add(btn("Copiar") { result?.let { (getSystemService(CLIPBOARD_SERVICE) as ClipboardManager).setPrimaryClip(ClipData.newPlainText("tradução", it)); Toast.makeText(this, "Copiado.", Toast.LENGTH_SHORT).show() } })
            add(btn(if (to == "en") "Para português" else "Para inglês") {
                val nt = if (to == "en") "pt" else "en"
                val nf = if (from == nt) to else from
                out.text = "Traduzindo…"
                tr.translate(text, nf, nt) { r, e -> runOnUiThread { from = nf; to = nt; result = r; out.text = r ?: "Erro: $e"; head.text = "${name(from)} → ${name(to)}"; rebuild() } }
            })
            add(btn("✕") { finish() })
        }
        rebuild()
        tr.auto(text) { r, f, t, e -> runOnUiThread { from = f; to = t; result = r; out.text = r ?: "Erro: $e"; head.text = "${name(f)} → ${name(t)}"; rebuild() } }
    }

    override fun onDestroy() { if (::tr.isInitialized) tr.close(); super.onDestroy() }
}
