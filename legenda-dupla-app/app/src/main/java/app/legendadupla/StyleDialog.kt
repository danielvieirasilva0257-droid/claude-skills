package app.legendadupla

import android.app.Activity
import android.app.AlertDialog
import android.content.SharedPreferences
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.widget.HorizontalScrollView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import java.util.Locale

/**
 * "Cores e estilo" screen: highlight color and shape (filled box / outline only / colored letters),
 * English and Portuguese text colors, black background in fullscreen, word highlight on/off,
 * highlight sync, and "see the tutorial again". A live preview sits on top.
 */
class StyleDialog(
    private val a: Activity,
    private val prefs: SharedPreferences,
    private val style: SubStyle,
    private val getFollow: () -> Boolean,
    private val setFollow: (Boolean) -> Unit,
    private val getTiming: () -> String,
    private val setTiming: (String) -> Unit,
    private val aiStatus: () -> String,
    private val overlayStatus: () -> String,
    private val overlayAction: () -> Unit,
    private val getAdblock: () -> Boolean,
    private val setAdblock: (Boolean) -> Unit,
    private val getTrMode: () -> String,
    private val setTrMode: (String) -> Unit,
    private val getSync: () -> Int,
    private val setSync: (Int) -> Unit,
    private val onChanged: () -> Unit,
    private val onTutorial: () -> Unit,
) {
    private val d = a.resources.displayMetrics.density
    private fun dp(v: Int) = (v * d).toInt()

    private val sample: Line = Line(0, 4000, "The secret is to practice every day".split(" ").mapIndexed { i, w -> Word(w, i * 500L, true) }).apply {
        pt = "O segredo é praticar todo dia"
        ptMap = intArrayOf(0, 1, 2, -1, 3, 4, 5)
        ptMapGlossed = true
    }
    private var demoWord = 1
    private lateinit var prevEn: TextView
    private lateinit var prevPt: TextView
    private lateinit var prevBox: LinearLayout
    private val refreshers = ArrayList<() -> Unit>()

    fun show() {
        val root = LinearLayout(a).apply { orientation = LinearLayout.VERTICAL; setPadding(dp(20), dp(8), dp(20), dp(8)) }

        // live preview (looks like the fullscreen subtitles over a video frame)
        val frame = LinearLayout(a).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER
            setPadding(dp(12), dp(28), dp(12), dp(14))
            background = GradientDrawable(GradientDrawable.Orientation.TL_BR, intArrayOf(0xFF3A4A5C.toInt(), 0xFF1E2630.toInt(), 0xFF4B3A2E.toInt())).apply { cornerRadius = dp(12).toFloat() }
        }
        prevBox = LinearLayout(a).apply { orientation = LinearLayout.VERTICAL; gravity = Gravity.CENTER_HORIZONTAL; setPadding(dp(12), dp(6), dp(12), dp(6)) }
        prevPt = TextView(a).apply { textSize = 15f; gravity = Gravity.CENTER }
        prevEn = TextView(a).apply { textSize = 18f; gravity = Gravity.CENTER; setPadding(0, dp(3), 0, 0) }
        prevBox.addView(prevPt); prevBox.addView(prevEn)
        frame.addView(prevBox)
        root.addView(frame)
        val tapHint = small("Toque numa palavra da prévia para mover o destaque.")
        root.addView(tapHint)
        prevEn.setOnClickListener { demoWord = (demoWord + 1) % sample.words.size; preview() }

        section(root, "Cor do destaque")
        root.addView(swatches(SubStyle.HIGHLIGHTS, { style.hl }) { style.hl = it })

        section(root, "Estilo do destaque")
        root.addView(chips(listOf("Caixa cheia" to SubStyle.MODE_FILL, "Só o contorno" to SubStyle.MODE_OUTLINE, "Só a letra" to SubStyle.MODE_TEXT), { style.mode }) { style.mode = it })

        section(root, "Cor do inglês")
        root.addView(swatches(SubStyle.TEXTS, { style.en }) { style.en = it })

        section(root, "Cor do português")
        root.addView(swatches(SubStyle.TEXTS, { style.pt }) { style.pt = it })

        section(root, "Fundo preto atrás da legenda (tela cheia)")
        root.addView(chips(listOf("Com fundo" to 1, "Sem fundo" to 0), { if (style.fsBg) 1 else 0 }) { style.fsBg = it == 1 })

        section(root, "Palavras acendendo")
        root.addView(chips(listOf("Ligado" to 1, "Desligado" to 0), { if (getFollow()) 1 else 0 }) { setFollow(it == 1) })

        section(root, "Tradução em português")
        root.addView(chips(listOf("Do celular, frase por frase" to "celular", "Do YouTube" to "youtube"), getTrMode) { setTrMode(it) })
        root.addView(small("Do celular: cada frase em inglês é traduzida sozinha, então a palavra equivalente em português aparece na mesma linha e acende mais vezes. Do YouTube: tradução do Google com mais contexto, mas às vezes as frases não batem com as do inglês."))

        section(root, "Sincronia do destaque")
        val syncRow = LinearLayout(a).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL }
        val syncLbl = TextView(a).apply { textSize = 15f; gravity = Gravity.CENTER; setTextColor(Color.WHITE) }
        val minus = chip("−0,1 s").apply { setOnClickListener { setSync(getSync() - 100); refreshAll() } }
        val plus = chip("+0,1 s").apply { setOnClickListener { setSync(getSync() + 100); refreshAll() } }
        syncRow.addView(minus, LinearLayout.LayoutParams(0, dp(42), 1f).apply { marginEnd = dp(6) })
        syncRow.addView(syncLbl, LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1.2f))
        syncRow.addView(plus, LinearLayout.LayoutParams(0, dp(42), 1f).apply { marginStart = dp(6) })
        refreshers.add { val v = getSync(); syncLbl.text = (if (v >= 0) "+" else "−") + String.format(Locale("pt", "BR"), "%.1f s", kotlin.math.abs(v) / 1000.0) }
        root.addView(syncRow)
        root.addView(small("Se a palavra acende antes da fala, toque em +. Se acende depois, em −."))

        section(root, "Tempo das palavras (quando cada palavra acende)")
        root.addView(chips(listOf("Desligado" to "off", "Pelo som" to "som", "Som + IA" to "ia"), getTiming) { setTiming(it) })
        val aiInfo = small("")
        refreshers.add {
            aiInfo.text = "Pelo som: o app olha o volume do áudio que o player já carregou (onde a voz sobe e desce) e encaixa cada palavra na hora em que é falada. Instantâneo, sem IA e sem baixar nada.\n" +
                "Som + IA: além disso, a IA Whisper ouve o áudio e refina. " + aiStatus() + "\nA página recarrega ao mudar."
        }
        root.addView(aiInfo)

        section(root, "Tradutor flutuante (WhatsApp, Instagram e outros apps)")
        val ovInfo = small("")
        val ovBtn = chip("")
        refreshers.add {
            val st = overlayStatus()
            ovInfo.text = st + "\nToque no ícone e depois numa mensagem para traduzir. Segure o ícone para a legenda ao vivo, que traduz as legendas que aparecem na tela de outros apps.\n" +
                "Para trocar o que você escreveu pelo inglês (WhatsApp, Instagram, qualquer app): selecione o texto → ⋮ → \"Traduzir (Legenda Dupla)\" → \"Trocar pelo inglês\". Isso funciona mesmo sem o ícone."
            ovBtn.text = if (st.startsWith("Ligado")) "Desligar o tradutor flutuante" else "Ligar o tradutor flutuante"
        }
        ovBtn.setOnClickListener { overlayAction(); refreshAll() }
        root.addView(ovBtn, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(44)))
        root.addView(ovInfo)

        section(root, "Bloquear anúncios do YouTube")
        root.addView(chips(listOf("Desligado" to 0, "Ligado" to 1), { if (getAdblock()) 1 else 0 }) { setAdblock(it == 1) })
        root.addView(small("Tira os anúncios dos dados que o player recebe (mesmo método do uBlock Origin) e pula sozinho os que passarem. A página recarrega ao mudar. O YouTube pode mudar e algum anúncio voltar a aparecer."))

        val tut = chip("Ver o tutorial de novo").apply { setTextColor(style.hl) }
        root.addView(tut, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(44)).apply { topMargin = dp(18) })

        refreshAll()
        val dlg = AlertDialog.Builder(a)
            .setTitle("Configurações")
            .setView(ScrollView(a).apply { addView(root) })
            .setNeutralButton("Padrão") { _, _ ->
                prefs.edit().remove("st_hl").remove("st_mode").remove("st_en").remove("st_pt").remove("fs_bg").apply()
                val def = SubStyle.load(prefs)
                style.hl = def.hl; style.mode = def.mode; style.en = def.en; style.pt = def.pt; style.fsBg = def.fsBg
                setSync(100)
                onChanged()
            }
            .setPositiveButton("Pronto", null)
            .create()
        tut.setOnClickListener { dlg.dismiss(); onTutorial() }
        dlg.show()
    }

    private fun refreshAll() {
        refreshers.forEach { it() }
        preview()
        style.save(prefs)
        onChanged()
    }

    private fun preview() {
        val w = if (getFollow()) demoWord else -1
        prevEn.text = WordText.en(sample, w, style).text
        prevEn.setTextColor(style.en)
        prevPt.text = WordText.pt(sample, w, style)
        prevPt.setTextColor(style.pt)
        prevBox.background = if (style.fsBg) GradientDrawable().apply { setColor(0xB3000000.toInt()); cornerRadius = dp(10).toFloat() } else null
        val sh = if (style.fsBg) 0f else 6f
        prevEn.setShadowLayer(sh, 0f, 1.5f, 0xE6000000.toInt())
        prevPt.setShadowLayer(sh, 0f, 1.5f, 0xE6000000.toInt())
    }

    private fun section(root: LinearLayout, title: String) {
        root.addView(TextView(a).apply {
            text = title
            textSize = 13f
            setTypeface(typeface, Typeface.BOLD)
            setTextColor(0xFFB9BDC7.toInt())
            setPadding(0, dp(16), 0, dp(6))
        })
    }

    private fun small(t: String) = TextView(a).apply { text = t; textSize = 12f; setTextColor(0xFF8A8F99.toInt()); setPadding(0, dp(6), 0, 0) }

    private fun chip(t: String) = TextView(a).apply {
        text = t
        textSize = 14f
        gravity = Gravity.CENTER
        setTextColor(Color.WHITE)
        background = GradientDrawable().apply { setColor(0x1FFFFFFF); cornerRadius = dp(10).toFloat() }
    }

    private fun <T> chips(options: List<Pair<String, T>>, get: () -> T, set: (T) -> Unit): View {
        val row = LinearLayout(a).apply { orientation = LinearLayout.HORIZONTAL }
        val views = options.map { (label, v) ->
            chip(label).also { c ->
                c.setOnClickListener { set(v); refreshAll() }
                row.addView(c, LinearLayout.LayoutParams(0, dp(42), 1f).apply { marginEnd = dp(6) })
            } to v
        }
        refreshers.add {
            for ((c, v) in views) {
                val on = v == get()
                c.background = GradientDrawable().apply {
                    setColor(if (on) style.hl else 0x1FFFFFFF)
                    cornerRadius = dp(10).toFloat()
                }
                c.setTextColor(if (on) SubStyle.onColor(style.hl) else Color.WHITE)
            }
        }
        return row
    }

    private fun swatches(colors: List<Pair<String, Int>>, get: () -> Int, set: (Int) -> Unit): View {
        val row = LinearLayout(a).apply { orientation = LinearLayout.HORIZONTAL; setPadding(0, dp(2), 0, dp(2)) }
        val views = colors.map { (name, c) ->
            View(a).also { v ->
                v.contentDescription = name
                v.setOnClickListener { set(c); refreshAll() }
                row.addView(v, LinearLayout.LayoutParams(dp(38), dp(38)).apply { marginEnd = dp(10) })
            } to c
        }
        refreshers.add {
            for ((v, c) in views) {
                val on = c == get()
                v.background = GradientDrawable().apply {
                    shape = GradientDrawable.OVAL
                    setColor(c)
                    setStroke(if (on) dp(3) else dp(1), if (on) Color.WHITE else 0x40FFFFFF)
                }
                v.scaleX = if (on) 1.08f else 1f
                v.scaleY = v.scaleX
            }
        }
        return HorizontalScrollView(a).apply { isHorizontalScrollBarEnabled = false; addView(row) }
    }
}
