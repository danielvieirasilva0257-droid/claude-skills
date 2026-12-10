package app.legendadupla

import android.annotation.SuppressLint
import android.app.Activity
import android.app.AlertDialog
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Intent
import android.content.pm.ActivityInfo
import android.graphics.Bitmap
import android.net.Uri
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.util.Log
import android.view.MotionEvent
import android.view.View
import android.view.ViewGroup
import android.webkit.CookieManager
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import android.widget.Toast
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.LinearSmoothScroller
import androidx.recyclerview.widget.RecyclerView
import androidx.webkit.WebViewCompat
import androidx.webkit.WebViewFeature
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

class MainActivity : Activity() {

    private lateinit var root: FrameLayout
    private lateinit var main: FrameLayout
    private lateinit var web: WebView
    private lateinit var panel: LinearLayout
    private lateinit var header: View
    private lateinit var status: TextView
    private lateinit var list: RecyclerView
    private lateinit var adBanner: TextView
    private lateinit var full: TouchWatchFrame
    private lateinit var fs: FullscreenCaptions
    private lateinit var style: SubStyle
    private lateinit var coach: CoachLayer
    private lateinit var pOpts: PortraitOptions
    private lateinit var appBall: AppBubble
    private lateinit var ai: AiTiming
    private var aiLines = 0
    private var lastAiTick = 0L
    private var ptFromYoutube: String? = null
    private var onboarding: Onboarding? = null
    private var ccTarget: android.graphics.PointF? = null
    private var coachDismissedVid: String? = null
    /** a CC toggle is needed, but we wait for the ad to end before pointing at it */
    private var coachPending = false
    private lateinit var adapter: SubtitleAdapter
    private val translator by lazy { OfflineTranslator() }
    private val ui = Handler(Looper.getMainLooper())
    private val prefs by lazy { getSharedPreferences("ld", MODE_PRIVATE) }

    private val logLines = ArrayDeque<String>()
    private var bridgeJs = ""

    // page / caption state
    private var watchVid: String? = null
    private var expanded = true
    private var lines: List<Line> = emptyList()
    private var captionState = "Nenhum vídeo aberto ainda."
    private var timingState = "—"
    private var tracksState = "—"
    private var ptState = "—"

    // playback clock (interpolated between the page's timeupdate events)
    private var lastT = 0.0
    private var lastAt = 0L
    private var playing = false
    private var rate = 1.0
    private var inAd = false
    private var timingKind = "palavra"
    /** Delay of the word highlight (ms). Positive = lights up later. Does not affect taps. */
    private var syncMs = 100
    private var userScrollAt = 0L

    // layout split
    private var naturalWebPx = 0
    private var userWebPx = 0

    private var customView: View? = null
    private var customCallback: WebChromeClient.CustomViewCallback? = null

    @SuppressLint("SetJavaScriptEnabled", "ClickableViewAccessibility")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)
        root = findViewById(R.id.root)
        main = findViewById(R.id.main)
        web = findViewById(R.id.web)
        panel = findViewById(R.id.panel)
        header = findViewById(R.id.header)
        status = findViewById(R.id.status)
        list = findViewById(R.id.list)
        adBanner = findViewById(R.id.ad_banner)
        full = findViewById(R.id.full)

        WindowCompat.setDecorFitsSystemWindows(window, false)
        ViewCompat.setOnApplyWindowInsetsListener(root) { v, insets ->
            val b = insets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout())
            if (customView == null) v.setPadding(b.left, b.top, b.right, b.bottom) else v.setPadding(0, 0, 0, 0)
            insets
        }

        style = SubStyle.load(prefs)
        adapter = SubtitleAdapter(style) { w -> seekTo(w) }
        adapter.textScale = prefs.getFloat("scale", 1f)
        adapter.follow = prefs.getBoolean("follow", true)
        syncMs = prefs.getInt("sync_ms", 100)
        fs = FullscreenCaptions(full, prefs, style = { style }, onWord = { w -> seekTo(w) }, onFollowChanged = { f -> adapter.follow = f; if (::pOpts.isInitialized) pOpts.refresh() },
            getSync = { syncMs }, setSync = { v -> setSync(v) }, openStyle = { showSettings() })
        ai = AiTiming(this) { m -> log(m) }
        ai.needed = { timingMode() == "ia" } // Whisper only in "Som + IA"; the sound fit runs in both modes
        ai.onState = { st -> showAiState(st) }
        ai.promptFor = { a, b -> lines.filter { it.endMs > a && it.startMs < b }.joinToString(" ") { it.text }.take(220) }
        ai.onWords = { v, a, b -> if (v == watchVid) applyAiWords(a, b) }
        coach = CoachLayer(this)
        coach.onDismiss = { coachDismissedVid = watchVid }
        main.addView(coach, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT))
        list.layoutManager = LinearLayoutManager(this)
        list.adapter = adapter
        list.itemAnimator = null
        list.setHasFixedSize(true)
        list.addOnScrollListener(object : RecyclerView.OnScrollListener() {
            override fun onScrollStateChanged(rv: RecyclerView, s: Int) {
                if (s == RecyclerView.SCROLL_STATE_DRAGGING) userScrollAt = SystemClock.uptimeMillis()
            }
        })

        pOpts = PortraitOptions(findViewById(R.id.btn_a), status, findViewById(R.id.opts), findViewById(R.id.opts_row),
            style = { style }, getFollow = { adapter.follow }, setFollow = { f -> setFollow(f) },
            scaleText = { d -> scaleText(d) }, onStyleChanged = { adapter.styleChanged(); fs.refresh() }, openMore = { showSettings() })
        findViewById<View>(R.id.btn_diag).setOnClickListener { showDiagnostics() }
        findViewById<View>(R.id.btn_toggle).setOnClickListener { expanded = !expanded; applyLayout() }
        userWebPx = prefs.getInt("webPx", 0)
        setupDrag()

        bridgeJs = assets.open("bridge.js").bufferedReader().use { it.readText() }
        setupWebView()

        val shared = youtubeUrlFrom(intent)
        web.loadUrl(shared ?: "https://m.youtube.com/")
        applyLayout()
        ui.post(clock)
        appBall = AppBubble(this, root, prefs, items = { appMenuItems() },
            outsideOn = { OverlayService.instance != null },
            setOutside = { on ->
                if (on && OverlayService.instance == null) overlayAction()
                else if (!on && OverlayService.instance != null) { stopService(Intent(this, OverlayService::class.java)); ui.postDelayed({ appBall.refresh() }, 300) }
            })
        if (!prefs.getBoolean("onboarding_v1_done", false)) showOnboarding()
    }

    // ---------------- WebView ----------------

    @SuppressLint("SetJavaScriptEnabled", "JavascriptInterface")
    private fun setupWebView() {
        val s = web.settings
        s.javaScriptEnabled = true
        s.domStorageEnabled = true
        s.loadWithOverviewMode = true
        s.useWideViewPort = true
        CookieManager.getInstance().setAcceptCookie(true)
        CookieManager.getInstance().setAcceptThirdPartyCookies(web, true)

        web.addJavascriptInterface(Bridge(), "LDAndroid")
        if (WebViewFeature.isFeatureSupported(WebViewFeature.DOCUMENT_START_SCRIPT)) {
            WebViewCompat.addDocumentStartJavaScript(web, bridgeJs, setOf("https://m.youtube.com", "https://www.youtube.com"))
            log("Injeção no início da página: sim")
        } else log("Injeção no início da página: não suportada (uso o modo tardio)")

        web.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView, req: WebResourceRequest): Boolean {
                val u = req.url
                val scheme = u.scheme ?: return true
                if (scheme != "http" && scheme != "https") return true // intent://, vnd.youtube: … stay here
                val host = u.host ?: return false
                if (isInternalHost(host)) return false
                return try { startActivity(Intent(Intent.ACTION_VIEW, u)); true } catch (e: Exception) { false }
            }

            override fun onPageStarted(view: WebView, url: String?, favicon: Bitmap?) {
                if (!WebViewFeature.isFeatureSupported(WebViewFeature.DOCUMENT_START_SCRIPT) && isYoutube(url)) view.evaluateJavascript(bridgeJs, null)
            }

            override fun onPageFinished(view: WebView, url: String?) {
                if (isYoutube(url)) view.evaluateJavascript(bridgeJs, null) // no-op if already there
                CookieManager.getInstance().flush()
            }
        }
        web.webChromeClient = object : WebChromeClient() {
            override fun onShowCustomView(view: View, callback: CustomViewCallback) = enterFullscreen(view, callback)
            override fun onHideCustomView() = exitFullscreen()
        }
    }

    private fun isYoutube(url: String?): Boolean {
        val h = try { Uri.parse(url ?: return false).host ?: return false } catch (e: Exception) { return false }
        return h == "m.youtube.com" || h == "www.youtube.com" || h == "youtube.com"
    }

    private fun isInternalHost(h: String): Boolean =
        h.endsWith("youtube.com") || h == "youtu.be" || h.endsWith("google.com") || h.endsWith("google.com.br") ||
            h.endsWith("gstatic.com") || h.endsWith("googleusercontent.com") || h.endsWith("ytimg.com")

    inner class Bridge {
        /** Read by the page script at start: remove ads? (Settings > Bloquear anúncios, off by default) */
        @JavascriptInterface
        fun adblockOn(): Boolean = prefs.getBoolean("adblock", false)

        /** "Tempo pela IA" on and ready: the page script then copies the player's audio for Whisper. */
        @JavascriptInterface
        fun aiOn(): Boolean = captureOn()

        @JavascriptInterface
        fun post(type: String, json: String) {
            runOnUiThread {
                if (!isYoutube(web.url)) return@runOnUiThread
                try { handle(type, JSONObject(json)) } catch (e: Exception) { log("erro ao ler '$type': ${e.message}") }
            }
        }
    }

    private fun handle(type: String, d: JSONObject) {
        when (type) {
            "log" -> log(d.optString("m"))
            "toast" -> Toast.makeText(this, d.optString("m"), Toast.LENGTH_SHORT).show()
            "page" -> {
                val vid = if (d.optBoolean("watch")) d.optString("vid") else null
                if (vid != watchVid) {
                    watchVid = vid
                    lines = emptyList(); adapter.lines = lines
                    translator.cancel()
                    naturalWebPx = 0
                    inAd = false; adBanner.visibility = View.GONE
                    lastT = 0.0; playing = false
                    captionState = if (vid == null) "Fora de um vídeo." else "Procurando legendas…"
                    timingState = "—"; tracksState = "—"; ptState = "—"
                    if (vid != null) log("Vídeo aberto: $vid")
                    coach.hide(); ccTarget = null; coachPending = false
                    ai.reset(vid); aiLines = 0; soundLines = 0
                    if (vid != null && aiActive()) ai.preload()
                    setStatus(captionState)
                    applyLayout()
                }
            }
            "status" -> if (d.optString("vid") == watchVid) setStatus(d.optString("m"))
            "tracks" -> if (d.optString("vid") == watchVid) {
                val arr = d.optJSONArray("tracks")
                val parts = ArrayList<String>()
                if (arr != null) for (i in 0 until arr.length()) {
                    val t = arr.getJSONObject(i)
                    parts.add("${t.optString("lang")}(${t.optString("kind")})")
                }
                tracksState = if (parts.isEmpty()) "nenhuma" else parts.joinToString(", ")
                log("Faixas de legenda: $tracksState")
            }
            "fail" -> if (d.optString("vid") == watchVid) {
                captionState = "✗ " + d.optString("m"); log(captionState); setStatus(d.optString("m"))
                if (d.optBoolean("ad", false) && !inAd) { inAd = true; adBanner.visibility = View.VISIBLE }
                if (d.optString("code") == "needCC") { coachPending = true; showCoach() }
            }
            "cc" -> {
                val density = resources.displayMetrics.density
                ccTarget = android.graphics.PointF(d.optDouble("x").toFloat() * density, d.optDouble("y").toFloat() * density)
                if (coach.showing) showCoach()
            }
            "audio" -> {
                val v = d.optString("vid")
                if (v == watchVid) {
                    val bytes = android.util.Base64.decode(d.optString("pcm"), android.util.Base64.DEFAULT)
                    val sh = ShortArray(bytes.size / 2)
                    java.nio.ByteBuffer.wrap(bytes).order(java.nio.ByteOrder.LITTLE_ENDIAN).asShortBuffer().get(sh)
                    ai.addAudio(v, d.optDouble("start"), sh)
                    soundAlignNew()           // instant: lines whose audio is now complete
                    if (aiActive()) ai.tick(playheadMs()) // and Whisper starts on it right away
                }
            }
            "ctl" -> fs.setYtControls(if (d.isNull("v")) null else d.optBoolean("v"))
            "captions" -> if (d.optString("vid") == watchVid) { coachPending = false; coach.hide(); onCaptions(d) }
            "time" -> {
                val ad = d.optBoolean("ad", false)
                if (ad != inAd) {
                    inAd = ad
                    adBanner.visibility = if (ad && watchVid != null) View.VISIBLE else View.GONE
                    if (ad) coach.hide() else if (coachPending) showCoach() // the CC arrow only after the ad
                }
                if (ad) return // the time belongs to the ad: keep the subtitles where the video stopped
                lastT = d.optDouble("t", 0.0)
                val dur = (d.optDouble("d", 0.0) * 1000).toLong()
                if (dur > 0 && dur != ai.durationMs) ai.durationMs = dur
                lastAt = SystemClock.uptimeMillis()
                playing = !d.optBoolean("p", true)
                rate = d.optDouble("r", 1.0)
            }
            "rect" -> {
                val density = resources.displayMetrics.density
                val px = (d.optInt("bottom") * density).toInt() + (2 * density).toInt()
                if (kotlin.math.abs(px - naturalWebPx) > 2 * density) { naturalWebPx = px; applyLayout() }
            }
        }
    }

    private fun onCaptions(d: JSONObject) {
        val vid = d.optString("vid")
        val asr = d.optString("asr").takeIf { d.has("asr") && !d.isNull("asr") }
        val man = d.optString("manual").takeIf { d.has("manual") && !d.isNull("manual") }
        val pt = d.optString("pt").takeIf { d.has("pt") && !d.isNull("pt") }
        val ptSource = if (d.isNull("ptSource")) null else d.optString("ptSource")
        val method = d.optString("method")
        Thread {
            val res = try { Captions.build(asr, man, pt) } catch (e: Exception) { null }
            runOnUiThread {
                if (vid != watchVid) return@runOnUiThread
                if (res == null || res.lines.isEmpty()) {
                    captionState = "✗ Legenda veio vazia ou em formato desconhecido."
                    setStatus("Não consegui ler a legenda deste vídeo."); log(captionState); return@runOnUiThread
                }
                lines = res.lines
                timingKind = res.timingKind
                ui.post { soundAlignNew(); if (ai.heard.isNotEmpty()) applyAiWords(0, Long.MAX_VALUE / 4) }
                adapter.lines = lines
                captionState = "✓ Capturada (método: $method; inglês auto: ${if (asr != null) "sim" else "não"}, inglês manual: ${if (man != null) "sim" else "não"})"
                timingState = when (res.timingKind) {
                    "palavra" -> "✓ Tempo exato por palavra (${res.timedWords} de ${res.totalWords} palavras)"
                    "alinhada" -> "✓ Legenda humana alinhada ao tempo exato (${res.timedWords} de ${res.totalWords} palavras exatas, resto estimado)"
                    else -> "~ Só tempo por frase (o YouTube não tem legenda automática deste vídeo): palavras acendem no ritmo estimado da fala"
                }
                log("Legenda: ${res.lines.size} linhas. $timingState")
                lines.forEach { it.ptYt = it.pt }
                ptFromYoutube = ptSource
                applyTranslationMode()
            }
        }.start()
    }

    /** "youtube": Portuguese from YouTube; "celular": each English line translated on the phone (exact match line by line). */
    private fun translationMode() = prefs.getString("tr_mode", "celular") ?: "celular"

    private fun applyTranslationMode() {
        val vid = watchVid ?: return
        if (lines.isEmpty()) return
        translator.cancel()
        val ytOk = ptFromYoutube != null && lines.count { it.ptYt == null } < lines.size / 3
        val phone = translationMode() == "celular" || !ytOk
        // YouTube's Portuguese stays on screen until the phone has translated that line
        lines.forEach { it.pt = it.ptYt; it.ptFromPhone = false }
        ptState = when {
            phone && translationMode() == "celular" -> "do celular, frase por frase (ML Kit)"
            phone -> "do celular (o YouTube não mandou português)"
            ptFromYoutube == "youtube-humana" -> "do YouTube (tradução humana)"
            else -> "do YouTube (tradução automática)"
        }
        adapter.styleChanged(); fs.refresh()
        setStatus(headline())
        val from = maxOf(0, Captions.lineAt(lines, (lastT * 1000).toLong()))
        translator.process(lines, from, phone, phoneAll = phone,
            onStatus = { m -> log(m); if (vid == watchVid && phone) setStatus(headline() + " · " + m) },
            onLine = { i -> if (vid == watchVid) { adapter.translationChanged(i); fs.lineChanged(i) } },
            onFail = {
                // no on-device translator (e.g. no Google Play services): fall back to YouTube's Portuguese
                if (vid == watchVid && ytOk && phone) { ptState = "do YouTube (tradutor do celular indisponível)"; adapter.styleChanged(); fs.refresh() }
            })
    }

    /** "off", "som" (loudness fit, instant, no AI) or "ia" (loudness fit + Whisper). */
    private fun timingMode(): String =
        prefs.getString("timing_mode", null) ?: if (prefs.getBoolean("ai_timing", false)) "ia" else "som"

    private fun captureOn() = timingMode() != "off"
    private fun aiActive() = timingMode() == "ia" && WhisperEngine.available && ai.modelReady()

    private fun playheadMs(): Long =
        ((lastT + if (playing && !inAd) (SystemClock.uptimeMillis() - lastAt) / 1000.0 * rate else 0.0) * 1000).toLong()

    private var soundLines = 0

    /** Fit the words of every line whose audio has fully arrived onto the loudness of that audio. */
    private fun soundAlignNew() {
        if (lines.isEmpty() || !captureOn()) return
        var changed = false
        for (l in lines) {
            if (l.soundTried || l.words.any { it.ai }) continue
            val a = maxOf(0L, l.startMs - 400)
            val b = minOf(l.endMs + 300, if (ai.durationMs > 0) ai.durationMs else Long.MAX_VALUE)
            if (!ai.covers(a, b)) continue
            l.soundTried = true
            // a wider stretch around the line gives steadier "quiet" and "loud" levels
            val (start, pcm) = ai.audioAround(a, b, 6000) ?: continue
            try {
                val env = SoundAligner.envelope(pcm, start) ?: continue
                if (SoundAligner.align(l, env)) { soundLines++; changed = true }
            } catch (e: Exception) { log("Som: erro ao encaixar uma linha: ${e.message}") } // never crash the app
        }
        if (changed) {
            adapter.styleChanged(); fs.refresh()
            if (!aiActive()) showSoundState()
        }
    }

    private fun showSoundState() {
        val bar = findViewById<TextView>(R.id.ai_bar)
        if (timingMode() != "som" || watchVid == null) return
        val pct = ai.receivedPercent()
        bar.text = "♪ Pelo som: $soundLines de ${lines.size} linhas encaixadas" + (if (pct >= 0) " · $pct% do vídeo lido" else "")
        bar.visibility = View.VISIBLE
        val pb = findViewById<android.widget.ProgressBar>(R.id.ai_progress)
        pb.visibility = if (pct >= 0) View.VISIBLE else View.GONE
        if (pct >= 0) pb.progress = pct
        fs.setAiState("IA: " + bar.text.toString().removePrefix("♪ "))
    }

    /** AI state on screen: a strip under the panel bar (portrait) and a small pill (fullscreen). */
    private fun showAiState(st: String) {
        val bar = findViewById<TextView>(R.id.ai_bar)
        if (!aiActive() && !ai.downloading) {
            bar.visibility = View.GONE; findViewById<View>(R.id.ai_progress).visibility = View.GONE; fs.setAiState(null); return
        }
        bar.text = "◆ " + st.removePrefix("IA: ").replaceFirstChar { it.uppercase() }
        bar.visibility = View.VISIBLE
        val pb = findViewById<android.widget.ProgressBar>(R.id.ai_progress)
        val pct = ai.percent()
        pb.visibility = if (pct >= 0) View.VISIBLE else View.GONE
        if (pct >= 0) pb.progress = pct
        fs.setAiState(st)
    }

    private fun showAiStateDownloading(pct: Int) {
        val bar = findViewById<TextView>(R.id.ai_bar)
        bar.text = "◆ Baixando a IA… $pct%"
        bar.visibility = View.VISIBLE
        findViewById<android.widget.ProgressBar>(R.id.ai_progress).apply { visibility = View.VISIBLE; progress = pct }
    }

    private fun aiStatusText(): String = when {
        !WhisperEngine.available -> "\"Som + IA\" indisponível neste celular (a IA precisa de 64 bits); \"Pelo som\" funciona."
        ai.downloading -> "Baixando o modelo da IA…"
        ai.modelReady() -> "Modelo da IA pronto no celular (60 MB)."
        else -> "\"Som + IA\" baixa o modelo grátis da IA (60 MB, uma vez só; use Wi-Fi). \"Pelo som\" não baixa nada."
    }

    private fun setTimingMode(mode: String) {
        val on = mode == "ia"
        if (on && !WhisperEngine.available) { Toast.makeText(this, "Este celular é de 32 bits: a IA não roda nele. Use \"Pelo som\".", Toast.LENGTH_LONG).show(); return }
        prefs.edit().putString("timing_mode", mode).putBoolean("ai_timing", on).apply()
        log("Tempo das palavras: $mode")
        if (mode != "ia") { findViewById<View>(R.id.ai_bar).visibility = View.GONE; findViewById<View>(R.id.ai_progress).visibility = View.GONE; fs.setAiState(null) }
        if (on && !ai.modelReady()) {
            setStatus("IA: baixando o modelo (60 MB)…")
            ai.download(
                onProgress = { pct -> setStatus("IA: baixando o modelo… $pct%"); showAiStateDownloading(pct) },
                onDone = { ok, err ->
                    if (ok) { Toast.makeText(this, "IA pronta. Recarregando o vídeo…", Toast.LENGTH_SHORT).show(); log("IA: modelo baixado"); web.reload() }
                    else { setStatus("IA: falhou o download do modelo ($err)"); log("IA: download falhou: $err") }
                })
        } else web.reload()
    }

    // ---------------- floating translator over other apps ----------------

    /** Everything the in-app floating ball menu offers (the outside-ball switch is added at the end by AppBubble). */
    private fun appMenuItems(): List<Pair<String, () -> Unit>> {
        val modeName = when (timingMode()) { "off" -> "desligado"; "som" -> "pelo som"; else -> "som + IA" }
        val ads = prefs.getBoolean("adblock", false)
        return listOf(
            "⚙  Configurações (cores, estilo, tradução…)" to { showSettings() },
            "♪  Tempo das palavras: $modeName" to {
                val modes = arrayOf("off", "som", "ia")
                AlertDialog.Builder(this).setTitle("Tempo das palavras")
                    .setSingleChoiceItems(arrayOf("Desligado", "Pelo som (instantâneo, sem IA)", "Som + IA (Whisper)"), modes.indexOf(timingMode())) { dlg, i -> dlg.dismiss(); setTimingMode(modes[i]) }
                    .show()
            },
            "A+  Letra maior" to { scaleText(0.1f) },
            "A−  Letra menor" to { scaleText(-0.1f) },
            (if (ads) "🚫  Bloquear anúncios: ligado" else "🚫  Bloquear anúncios: desligado") to {
                prefs.edit().putBoolean("adblock", !ads).apply(); web.reload()
                Toast.makeText(this, if (!ads) "Bloqueio de anúncios ligado." else "Bloqueio de anúncios desligado.", Toast.LENGTH_SHORT).show()
            },
            "ⓘ  Diagnóstico" to { showDiagnostics() },
            "?  Ver o tutorial" to { showOnboarding() },
            "⌂  Início do YouTube" to { web.loadUrl("https://m.youtube.com/") },
        )
    }

    private val reqCapture = 41
    private var wantOverlay = false

    private fun overlayStatusText(): String = when {
        OverlayService.instance != null -> "Ligado: o ícone está na tela."
        !android.provider.Settings.canDrawOverlays(this) -> "Desligado. Precisa da permissão \"Sobrepor a outros apps\" (uma vez)."
        else -> "Desligado."
    }

    /** Turn on: "display over other apps" (once) -> screen capture consent -> floating icon. Turn off when on. */
    private fun overlayAction() {
        if (OverlayService.instance != null) { stopService(Intent(this, OverlayService::class.java)); return }
        if (!android.provider.Settings.canDrawOverlays(this)) {
            AlertDialog.Builder(this)
                .setTitle("Ligar o tradutor flutuante")
                .setMessage("1. Na próxima tela, ligue \"Permitir sobreposição a outros apps\" para o Legenda Dupla e volte.\n" +
                    "2. O Android vai perguntar se pode capturar a tela: toque em \"Iniciar\". É para ler o texto que você tocar e as legendas, tudo no celular.\n" +
                    "3. O ícone aparece por cima dos outros apps.")
                .setPositiveButton("Continuar") { _, _ ->
                    wantOverlay = true
                    startActivity(Intent(android.provider.Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:$packageName")))
                }
                .setNegativeButton("Agora não", null)
                .show()
            return
        }
        requestCapture()
    }

    /**
     * Android 13+ "restricted settings": apps installed outside the Play Store can't get "display over other
     * apps" until the user allows restricted settings for the app (Settings > Apps > the app > ⋮).
     */
    private fun showRestrictedHelp() {
        AlertDialog.Builder(this)
            .setTitle("O Android bloqueou a permissão?")
            .setMessage("Se apareceu \"Acesso negado ao app\" (configuração restrita), libere assim:\n\n" +
                "1. Toque em \"Abrir informações do app\" aqui embaixo.\n" +
                "2. Na tela do Legenda Dupla, toque nos 3 pontinhos ⋮ no canto de cima.\n" +
                "3. Toque em \"Permitir configurações restritas\" e confirme com sua senha ou digital.\n" +
                "4. Volte aqui e ligue de novo a bolinha flutuante: agora \"Sobrepor a outros apps\" vai deixar ligar.\n\n" +
                "Isso acontece porque o app não veio da Play Store. Você só precisa fazer uma vez.")
            .setPositiveButton("Abrir informações do app") { _, _ ->
                startActivity(Intent(android.provider.Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:$packageName")))
            }
            .setNegativeButton("Fechar", null)
            .show()
    }

    private fun requestCapture() {
        val mpm = getSystemService(android.media.projection.MediaProjectionManager::class.java)
        @Suppress("DEPRECATION") startActivityForResult(mpm.createScreenCaptureIntent(), reqCapture)
    }

    @Deprecated("Deprecated in Java")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        if (requestCode == reqCapture) {
            if (resultCode == RESULT_OK && data != null) {
                val i = Intent(this, OverlayService::class.java).putExtra(OverlayService.EXTRA_CODE, resultCode).putExtra(OverlayService.EXTRA_DATA, data)
                if (android.os.Build.VERSION.SDK_INT >= 26) startForegroundService(i) else startService(i)
                Toast.makeText(this, "Bolinha flutuante ligada. Saia do app para usar.", Toast.LENGTH_LONG).show()
                // inside the app the in-app ball is used; the outside one shows when you leave
                ui.postDelayed({ OverlayService.instance?.setBubbleHidden(true); appBall.refresh() }, 600)
            } else Toast.makeText(this, "Sem a captura da tela o tradutor flutuante não consegue ler o texto.", Toast.LENGTH_LONG).show()
            return
        }
        @Suppress("DEPRECATION") super.onActivityResult(requestCode, resultCode, data)
    }

    override fun onResume() {
        super.onResume()
        OverlayService.instance?.setBubbleHidden(true)
        if (::appBall.isInitialized) appBall.refresh()
        if (wantOverlay && android.provider.Settings.canDrawOverlays(this)) { wantOverlay = false; requestCapture() }
        else if (wantOverlay) { wantOverlay = false; showRestrictedHelp() } // came back without the permission
    }

    private fun setFollow(f: Boolean) {
        adapter.follow = f; fs.setFollow(f); prefs.edit().putBoolean("follow", f).apply()
        if (::pOpts.isInitialized) pOpts.refresh()
    }

    private fun headline(): String {
        val t = when {
            timingState.startsWith("✓ Tempo exato") -> "toque numa palavra para voltar a ela"
            timingState.startsWith("✓") -> "toque numa palavra (tempo exato)"
            else -> "toque numa palavra (tempo aproximado)"
        }
        return "Inglês + português · $t"
    }

    private fun seekTo(w: Word) {
        if (inAd) { Toast.makeText(this, "Espere o anúncio terminar.", Toast.LENGTH_SHORT).show(); return }
        val sec = maxOf(0L, w.startMs - 80) / 1000.0
        web.evaluateJavascript("window.__ld && window.__ld.seek($sec)", null)
        lastT = sec; lastAt = SystemClock.uptimeMillis(); playing = true
        userScrollAt = 0
    }

    // ---------------- highlight clock ----------------

    private val clock = object : Runnable {
        override fun run() {
            val inFull = fs.active
            if (lines.isNotEmpty() && watchVid != null && (expanded || inFull)) {
                val now = SystemClock.uptimeMillis()
                val t = lastT + if (playing && !inAd) (now - lastAt) / 1000.0 * rate else 0.0
                val ms = (t * 1000).toLong() - syncMs
                val li = Captions.lineAt(lines, ms)
                val wi = if (li >= 0) Captions.wordAt(lines[li], ms) else -1
                if (inFull) fs.tick(lines, li, wi, ms, inAd)
                else if (adapter.setPosition(li, wi) && li >= 0 && now - userScrollAt > 4000) scrollToLine(li)
            }
            val nowA = SystemClock.uptimeMillis()
            if (nowA - lastAiTick > 1000 && watchVid != null) {
                lastAiTick = nowA
                val ph = ((lastT + if (playing && !inAd) (nowA - lastAt) / 1000.0 * rate else 0.0) * 1000).toLong()
                ai.tick(ph); ai.trim(ph)
            }
            ui.postDelayed(this, 80)
        }
    }

    /** Whisper heard words in [a, b): give the subtitle words there the real spoken times. */
    private fun applyAiWords(a: Long, b: Long) {
        if (lines.isEmpty()) return
        val affected = lines.filter { it.endMs > a - 2000 && it.startMs < b + 2000 }
        if (affected.isEmpty()) return
        val lo = affected.first().startMs - 2000
        val hi = affected.last().endMs + 2000
        val heardWords = ai.heard.filter { it.startMs in lo..hi }.map { Word(it.text, it.startMs, true) }
        if (heardWords.isEmpty()) return
        // reset the estimate flags, then match subtitle words to what Whisper heard
        affected.forEach { l -> l.words.forEach { w -> w.timed = false; w.borrowed = false } }
        Captions.alignToAsr(affected, heardWords)
        affected.forEach { l -> l.words.forEach { w -> w.ai = w.timed || w.borrowed; if (w.ai) w.sound = false } }
        aiLines = lines.count { l -> l.words.any { it.ai } }
        adapter.styleChanged(); fs.refresh()
    }

    private fun scrollToLine(i: Int) {
        val lm = list.layoutManager as LinearLayoutManager
        val scroller = object : LinearSmoothScroller(this) {
            override fun calculateDtToFit(viewStart: Int, viewEnd: Int, boxStart: Int, boxEnd: Int, pref: Int): Int =
                (boxStart + (boxEnd - boxStart) / 5) - viewStart
        }
        scroller.targetPosition = i
        lm.startSmoothScroll(scroller)
    }

    // ---------------- layout ----------------

    /** Only moves the panel; the WebView is never resized (resizing made YouTube pause). */
    private fun applyLayout() {
        if (watchVid == null) { panel.visibility = View.GONE; return }
        panel.visibility = View.VISIBLE
        list.visibility = if (expanded) View.VISIBLE else View.GONE
        findViewById<TextView>(R.id.btn_toggle).text = if (expanded) "▾" else "▴"
        val plp = panel.layoutParams as FrameLayout.LayoutParams
        if (expanded) {
            val density = resources.displayMetrics.density
            val fallback = (56 * density + resources.displayMetrics.widthPixels * 9f / 16f).toInt()
            val playerBottom = if (naturalWebPx > 0) naturalWebPx else fallback
            // the panel may be dragged lower, never above the player's bottom edge
            val top = maxOf(playerBottom, userWebPx).coerceAtMost(maxOf(playerBottom, main.height - (120 * density).toInt()))
            plp.height = ViewGroup.LayoutParams.MATCH_PARENT
            plp.topMargin = top
        } else {
            plp.height = ViewGroup.LayoutParams.WRAP_CONTENT
            plp.topMargin = 0
        }
        panel.layoutParams = plp
    }

    @SuppressLint("ClickableViewAccessibility")
    private fun setupDrag() {
        var startY = 0f
        var startH = 0
        var dragging = false
        header.setOnTouchListener { _, e ->
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> { startY = e.rawY; startH = (panel.layoutParams as FrameLayout.LayoutParams).topMargin; dragging = false; true }
                MotionEvent.ACTION_MOVE -> {
                    val dy = e.rawY - startY
                    if (!dragging && kotlin.math.abs(dy) > 12 * resources.displayMetrics.density && expanded) dragging = true
                    if (dragging) { userWebPx = (startH + dy).toInt(); applyLayout() }
                    true
                }
                MotionEvent.ACTION_UP -> {
                    if (dragging) prefs.edit().putInt("webPx", userWebPx).apply()
                    else if (e.eventTime - e.downTime < 300) { expanded = !expanded; applyLayout() }
                    true
                }
                else -> false
            }
        }
    }

    private fun scaleText(delta: Float) {
        val s = (adapter.textScale + delta).coerceIn(0.8f, 1.6f)
        adapter.textScale = s
        prefs.edit().putFloat("scale", s).apply()
    }

    private fun setStatus(m: String) { status.text = m }

    private fun setSync(v: Int) {
        syncMs = v.coerceIn(-500, 1500)
        prefs.edit().putInt("sync_ms", syncMs).apply()
    }

    private fun syncLabel() = "Sincronia do destaque: " + (if (syncMs >= 0) "+" else "−") +
        String.format(Locale("pt", "BR"), "%.1f s", kotlin.math.abs(syncMs) / 1000.0)

    /** Colors and style of the subtitles (also opened from the fullscreen "A" panel). */
    private fun showSettings() {
        StyleDialog(this, prefs, style,
            getFollow = { adapter.follow },
            setFollow = { f -> setFollow(f) },
            getTiming = { timingMode() },
            setTiming = { m -> setTimingMode(m) },
            aiStatus = { aiStatusText() },
            overlayStatus = { overlayStatusText() },
            overlayAction = { overlayAction() },
            getAdblock = { prefs.getBoolean("adblock", false) },
            setAdblock = { on -> prefs.edit().putBoolean("adblock", on).apply(); log("Bloqueio de anúncios: " + (if (on) "ligado" else "desligado")); web.reload() },
            getTrMode = { translationMode() }, setTrMode = { m -> prefs.edit().putString("tr_mode", m).apply(); applyTranslationMode() },
            getSync = { syncMs }, setSync = { v -> setSync(v) },
            onChanged = { adapter.styleChanged(); fs.refresh(); pOpts.refresh() },
            onTutorial = { if (customView != null) exitFullscreen(); showOnboarding() }).show()
    }

    // ---------------- tutorial + CC coach mark ----------------

    private fun showOnboarding() {
        if (onboarding != null) return
        val o = Onboarding(this, { style }) {
            prefs.edit().putBoolean("onboarding_v1_done", true).apply()
            onboarding?.let { root.removeView(it) }
            onboarding = null
        }
        onboarding = o
        root.addView(o, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT))
    }

    /** Arrow to YouTube's CC button + steps, when we need the user to toggle CC once. */
    private fun showCoach() {
        if (watchVid == null || customView != null || coachDismissedVid == watchVid || inAd || !coachPending) return
        val density = resources.displayMetrics.density
        val playerBottom = if (naturalWebPx > 0) naturalWebPx else (56 * density + main.width * 9f / 16f).toInt()
        val t = ccTarget ?: android.graphics.PointF(main.width - 100 * density, playerBottom - main.width * 9f / 16f + 26 * density)
        coach.show(t.x, t.y, playerBottom + (14 * density).toInt())
        coach.bringToFront()
    }

    // ---------------- fullscreen (YouTube's own fullscreen button) ----------------

    private fun enterFullscreen(view: View, cb: WebChromeClient.CustomViewCallback) {
        if (customView != null) { cb.onCustomViewHidden(); return }
        customView = view; customCallback = cb
        full.addView(view, 0, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT))
        fs.enter()
        appBall.setVisible(false)
        full.visibility = View.VISIBLE
        main.visibility = View.GONE
        root.setPadding(0, 0, 0, 0)
        WindowInsetsControllerCompat(window, root).apply {
            hide(WindowInsetsCompat.Type.systemBars())
            systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        }
        requestedOrientation = ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
    }

    private fun exitFullscreen() {
        val v = customView ?: return
        fs.exit()
        appBall.setVisible(true)
        full.removeView(v)
        adapter.setPosition(-1, -1)
        full.visibility = View.GONE
        main.visibility = View.VISIBLE
        customView = null
        customCallback?.onCustomViewHidden(); customCallback = null
        WindowInsetsControllerCompat(window, root).show(WindowInsetsCompat.Type.systemBars())
        requestedOrientation = ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED
        ViewCompat.requestApplyInsets(root)
    }

    // ---------------- diagnostics (the 3 risk tests) ----------------

    private fun loggedIn(): Boolean {
        val c = CookieManager.getInstance().getCookie("https://www.youtube.com") ?: ""
        return c.contains("SAPISID=") || c.contains("__Secure-3PAPISID=") || c.contains("LOGIN_INFO=")
    }

    private fun diagnosticsText(): String = buildString {
        appendLine("TESTES DE RISCO")
        appendLine("1) Login na conta do Google: " + if (loggedIn()) "✓ conectado" else "✗ não conectado (toque no ícone de conta do YouTube e entre)")
        appendLine("2) Legenda do vídeo: $captionState")
        appendLine("3) Tempo por palavra: $timingState")
        appendLine()
        appendLine("Vídeo: ${watchVid ?: "—"}")
        appendLine("Faixas: $tracksState")
        appendLine("Tradução: $ptState")
        appendLine(syncLabel())
        appendLine("Bloqueio de anúncios: " + if (prefs.getBoolean("adblock", false)) "ligado" else "desligado")
        appendLine("Tempo das palavras: " + when (timingMode()) { "off" -> "desligado"; "som" -> "pelo som"; else -> "som + IA" } +
            " · $soundLines de ${lines.size} linhas encaixadas pelo som · áudio lido ${ai.receivedMs / 1000} s")
        appendLine("Tempo pela IA (Whisper): " + when {
            !WhisperEngine.available -> "indisponível neste celular (precisa de 64 bits)"
            timingMode() != "ia" -> "desligado"
            !ai.modelReady() -> if (ai.downloading) "baixando o modelo…" else "modelo não baixado"
            else -> ai.state + (if (ai.percent() >= 0) " · ${ai.percent()}% do vídeo processado" else "") + String.format(Locale("pt", "BR"), " · áudio recebido %.0f s · analisado %.0f s · %d palavras ouvidas · %d linhas ajustadas · última: %s",
                ai.receivedMs / 1000.0, ai.analysedMs / 1000.0, ai.heardWords, aiLines, ai.lastRunInfo.ifEmpty { "—" })
        })
        val checked = lines.filter { it.ptMapGlossed }
        if (checked.isNotEmpty()) {
            val en = checked.sumOf { it.words.size }
            val ok = checked.sumOf { it.confirmedCount() }
            appendLine("Equivalência PT verificada: $ok de $en palavras (${ok * 100 / maxOf(1, en)}%) em ${checked.size} de ${lines.size} linhas analisadas")
        } else appendLine("Equivalência PT verificada: ainda analisando (o tradutor do celular precisa estar baixado)")
        appendLine("App ${BuildConfigInfo.version(this@MainActivity)} · Android ${android.os.Build.VERSION.RELEASE} · ${android.os.Build.MODEL}")
        appendLine("WebView: ${WebViewCompat.getCurrentWebViewPackage(this@MainActivity)?.versionName ?: "?"}")
        appendLine()
        // timing snapshot: copy this exactly when a word lights at the wrong moment
        val nowT = lastT + if (playing && !inAd) (SystemClock.uptimeMillis() - lastAt) / 1000.0 * rate else 0.0
        val nowMs = (nowT * 1000).toLong()
        appendLine("TEMPO AGORA (copie no momento em que a palavra acender errado)")
        appendLine("Vídeo: https://youtu.be/${watchVid ?: "-"}?t=${nowMs / 1000}")
        appendLine(String.format(Locale.US, "Tempo do vídeo: %.2f s · destaque usa %.2f s (sincronia %+d ms) · %s", nowT, (nowMs - syncMs) / 1000.0, syncMs, if (playing) "tocando" else "parado"))
        val li = Captions.lineAt(lines, nowMs - syncMs)
        for (k in maxOf(0, li - 1)..minOf(lines.size - 1, li + 1)) {
            if (k < 0) continue
            val l = lines[k]
            appendLine((if (k == li) "▶ " else "  ") + String.format(Locale.US, "linha %.2f–%.2f s: ", l.startMs / 1000.0, l.endMs / 1000.0) +
                l.words.joinToString(" ") { w -> String.format(Locale.US, "%s(%.2f%s)", w.text, w.startMs / 1000.0, if (w.ai && w.timed) "◆" else if (w.ai) "◇" else if (w.sound) "♪" else if (w.timed) "✓" else if (w.borrowed) "≈" else "~") })
        }
        appendLine("✓ = tempo exato da legenda automática · ♪ = encaixado pelo som (sem IA) · ◆ = ouvido pela IA · ◇ = emprestado da IA · ≈ = emprestado da palavra falada vizinha · ~ = estimado")
        appendLine()
        appendLine("REGISTRO")
        logLines.forEach { appendLine(it) }
    }

    private fun showDiagnostics() {
        val text = diagnosticsText()
        val pad = (16 * resources.displayMetrics.density).toInt()
        val tv = TextView(this).apply { setText(text); setTextIsSelectable(true); setPadding(pad, pad, pad, pad); textSize = 13f }
        AlertDialog.Builder(this)
            .setTitle("Diagnóstico")
            .setView(ScrollView(this).apply { addView(tv) })
            .setPositiveButton("Copiar") { _, _ ->
                (getSystemService(CLIPBOARD_SERVICE) as ClipboardManager).setPrimaryClip(ClipData.newPlainText("diagnostico", text))
                Toast.makeText(this, "Copiado. Cole na conversa com o Claude.", Toast.LENGTH_LONG).show()
            }
            .setNeutralButton("Tentar de novo") { _, _ -> web.evaluateJavascript("window.__ld && window.__ld.retry()", null) }
            .setNegativeButton("Fechar", null)
            .show()
    }

    private fun log(m: String) {
        val line = SimpleDateFormat("HH:mm:ss", Locale.US).format(Date()) + "  " + m
        logLines.addLast(line)
        while (logLines.size > 200) logLines.removeFirst()
        Log.d("LegendaDupla", m)
    }

    // ---------------- intents, back, lifecycle ----------------

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        youtubeUrlFrom(intent)?.let { web.loadUrl(it) }
    }

    private fun youtubeUrlFrom(i: Intent?): String? {
        if (i == null) return null
        val text = when (i.action) {
            Intent.ACTION_SEND -> i.getStringExtra(Intent.EXTRA_TEXT)
            Intent.ACTION_VIEW -> i.dataString
            else -> null
        } ?: return null
        val m = Regex("(?:youtu\\.be/|[?&]v=|/shorts/|/live/)([A-Za-z0-9_-]{11})").find(text) ?: return null
        return "https://m.youtube.com/watch?v=" + m.groupValues[1]
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        when {
            customView != null -> exitFullscreen()
            web.canGoBack() -> web.goBack()
            else -> @Suppress("DEPRECATION") super.onBackPressed()
        }
    }

    override fun onPause() {
        super.onPause()
        CookieManager.getInstance().flush()
        OverlayService.instance?.setBubbleHidden(false) // leaving the app: the outside ball appears
    }

    override fun onDestroy() {
        ui.removeCallbacksAndMessages(null)
        translator.close()
        ai.close()
        web.destroy()
        super.onDestroy()
    }
}

object BuildConfigInfo {
    fun version(a: Activity): String = try {
        a.packageManager.getPackageInfo(a.packageName, 0).versionName ?: "?"
    } catch (e: Exception) { "?" }
}
