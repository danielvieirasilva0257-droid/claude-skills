package app.legendadupla

import android.accessibilityservice.AccessibilityService
import android.annotation.SuppressLint
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.PixelFormat
import android.graphics.Rect
import android.graphics.RectF
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.view.Display
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.ViewConfiguration
import android.view.WindowManager
import android.view.accessibility.AccessibilityEvent
import android.view.accessibility.AccessibilityNodeInfo
import android.view.accessibility.AccessibilityWindowInfo
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextView
import android.widget.Toast
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.text.TextRecognition
import com.google.mlkit.vision.text.latin.TextRecognizerOptions

/**
 * Floating translator over other apps (accessibility service, so it needs no extra overlay permission):
 *  - tap the floating icon, then a text (a WhatsApp message, an Instagram caption): see the translation;
 *  - tap your own text field: the Portuguese you typed is translated to English and pasted back;
 *  - live subtitles: the text inside a chosen screen area (read from the screen, or by OCR when it is
 *    drawn into the video) is translated in a strip below it, continuously.
 * Everything runs on the phone.
 */
class ScreenTranslateService : AccessibilityService() {
    companion object {
        @Volatile var instance: ScreenTranslateService? = null
            private set
    }

    private lateinit var wm: WindowManager
    private val ui = Handler(Looper.getMainLooper())
    private lateinit var tr: PhoneTranslator
    private val prefs by lazy { getSharedPreferences("ld", MODE_PRIVATE) }
    private val ocr by lazy { TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS) }
    private val accent = 0xFFFFC857.toInt()

    private var bubble: View? = null
    private var bubbleLp: WindowManager.LayoutParams? = null
    private var pickView: View? = null
    private var popup: View? = null
    private var menu: View? = null
    private var areaView: View? = null
    private var strip: TextView? = null
    var live = false
        private set
    private var lastLive = ""
    private var lastLiveShownAt = 0L
    private var liveBusy = false

    private fun dp(v: Int) = (v * resources.displayMetrics.density).toInt()

    override fun onServiceConnected() {
        instance = this
        wm = getSystemService(WINDOW_SERVICE) as WindowManager
        tr = PhoneTranslator()
        if (prefs.getBoolean("bubble_on", true)) showBubble()
    }

    override fun onAccessibilityEvent(event: AccessibilityEvent?) {} // we read the screen on demand
    override fun onInterrupt() {}

    override fun onDestroy() {
        stopLive(); removeAll(); bubble?.let { safeRemove(it) }; bubble = null
        instance = null
        if (::tr.isInitialized) tr.close()
        super.onDestroy()
    }

    // ---------------- windows helpers ----------------

    private fun lp(w: Int, h: Int, touchable: Boolean = true) = WindowManager.LayoutParams(
        w, h, WindowManager.LayoutParams.TYPE_ACCESSIBILITY_OVERLAY,
        WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE or WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN or
            (if (touchable) 0 else WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE) or WindowManager.LayoutParams.FLAG_WATCH_OUTSIDE_TOUCH,
        PixelFormat.TRANSLUCENT
    ).apply { gravity = Gravity.TOP or Gravity.START }

    private fun safeRemove(v: View) { try { wm.removeView(v) } catch (e: Exception) {} }
    private fun removeAll() { listOf(pickView, popup, menu, areaView).forEach { it?.let(::safeRemove) }; pickView = null; popup = null; menu = null; areaView = null }
    private val screenW get() = resources.displayMetrics.widthPixels
    private val screenH get() = resources.displayMetrics.heightPixels

    private fun card(): LinearLayout = LinearLayout(this).apply {
        orientation = LinearLayout.VERTICAL
        setPadding(dp(16), dp(12), dp(16), dp(10))
        background = GradientDrawable().apply { setColor(0xF515171C.toInt()); cornerRadius = dp(18).toFloat(); setStroke(dp(1), 0x40FFC857) }
        elevation = dp(8).toFloat()
    }

    private fun button(text: String, primary: Boolean = false, onClick: () -> Unit) = TextView(this).apply {
        this.text = text
        textSize = 14f
        gravity = Gravity.CENTER
        setTypeface(typeface, Typeface.BOLD)
        setTextColor(if (primary) 0xFF15171C.toInt() else Color.WHITE)
        setPadding(dp(12), 0, dp(12), 0)
        background = GradientDrawable().apply { cornerRadius = dp(10).toFloat(); setColor(if (primary) accent else 0x1FFFFFFF) }
        setOnClickListener { onClick() }
    }

    // ---------------- floating icon ----------------

    @SuppressLint("ClickableViewAccessibility")
    fun showBubble() {
        if (bubble != null) return
        prefs.edit().putBoolean("bubble_on", true).apply()
        val size = dp(54)
        val v = FrameLayout(this).apply {
            background = GradientDrawable().apply { shape = GradientDrawable.OVAL; setColor(0xFF15171C.toInt()); setStroke(dp(2), accent) }
            elevation = dp(6).toFloat()
            addView(LogoView(context, accent), FrameLayout.LayoutParams(dp(40), dp(40), Gravity.CENTER))
            contentDescription = "Tradutor flutuante"
        }
        val p = lp(size, size).apply {
            x = prefs.getInt("bubble_x", screenW - size - dp(8))
            y = prefs.getInt("bubble_y", screenH / 3)
        }
        val slop = ViewConfiguration.get(this).scaledTouchSlop
        var downX = 0f; var downY = 0f; var startX = 0; var startY = 0; var dragging = false; var longDone = false
        val longPress = Runnable { if (!dragging) { longDone = true; toggleMenu() } }
        v.setOnTouchListener { _, e ->
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> {
                    downX = e.rawX; downY = e.rawY; startX = p.x; startY = p.y; dragging = false; longDone = false
                    ui.postDelayed(longPress, 550)
                }
                MotionEvent.ACTION_MOVE -> {
                    if (!dragging && (kotlin.math.abs(e.rawX - downX) > slop || kotlin.math.abs(e.rawY - downY) > slop)) { dragging = true; ui.removeCallbacks(longPress) }
                    if (dragging) { p.x = startX + (e.rawX - downX).toInt(); p.y = startY + (e.rawY - downY).toInt(); wm.updateViewLayout(v, p) }
                }
                MotionEvent.ACTION_UP -> {
                    ui.removeCallbacks(longPress)
                    if (dragging) {
                        p.x = if (p.x + size / 2 < screenW / 2) dp(4) else screenW - size - dp(4) // snap to the nearest side
                        p.y = p.y.coerceIn(dp(24), screenH - size - dp(24))
                        wm.updateViewLayout(v, p)
                        prefs.edit().putInt("bubble_x", p.x).putInt("bubble_y", p.y).apply()
                    } else if (!longDone) {
                        if (pickView != null) cancelPick() else startPick()
                    }
                }
                MotionEvent.ACTION_OUTSIDE -> {}
            }
            true
        }
        bubble = v; bubbleLp = p
        wm.addView(v, p)
    }

    fun hideBubble() {
        bubble?.let(::safeRemove); bubble = null
        removeAll()
        prefs.edit().putBoolean("bubble_on", false).apply()
    }

    // ---------------- long-press menu ----------------

    private fun toggleMenu() {
        menu?.let { safeRemove(it); menu = null; return }
        removeAll()
        val c = card()
        c.addView(TextView(this).apply { text = "Tradutor flutuante"; textSize = 13f; setTextColor(0xFF9A9EA8.toInt()); setPadding(0, 0, 0, dp(8)) })
        fun row(t: String, f: () -> Unit) = c.addView(button(t) { f() }, LinearLayout.LayoutParams(dp(240), dp(42)).apply { bottomMargin = dp(6) })
        row(if (live) "Legenda ao vivo: desligar" else "Legenda ao vivo: ligar") { closeMenu(); if (live) stopLive() else startLive() }
        row("Escolher a área da legenda") { closeMenu(); chooseArea() }
        row("Abrir o Legenda Dupla") { closeMenu(); startActivity(Intent(this, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) }
        row("Esconder o ícone") { closeMenu(); hideBubble(); Toast.makeText(this, "Para mostrar de novo: Legenda Dupla → Configurações.", Toast.LENGTH_LONG).show() }
        val b = bubbleLp ?: return
        val p = lp(WindowManager.LayoutParams.WRAP_CONTENT, WindowManager.LayoutParams.WRAP_CONTENT).apply {
            x = if (b.x < screenW / 2) b.x + dp(60) else maxOf(dp(8), b.x - dp(276))
            y = b.y.coerceAtMost(screenH - dp(260))
        }
        c.setOnTouchListener { _, e -> if (e.actionMasked == MotionEvent.ACTION_OUTSIDE) closeMenu(); false }
        menu = c
        wm.addView(c, p)
    }

    private fun closeMenu() { menu?.let(::safeRemove); menu = null }

    // ---------------- tap a text ----------------

    @SuppressLint("ClickableViewAccessibility")
    private fun startPick() {
        removeAll()
        val v = FrameLayout(this).apply {
            setBackgroundColor(0x26000000)
            addView(TextView(context).apply {
                text = "Toque no texto que você quer traduzir\n(ou no seu campo de texto para traduzir o que escreveu)"
                textSize = 14f
                gravity = Gravity.CENTER
                setTextColor(Color.WHITE)
                setPadding(dp(16), dp(10), dp(16), dp(10))
                background = GradientDrawable().apply { setColor(0xE015171C.toInt()); cornerRadius = dp(14).toFloat() }
            }, FrameLayout.LayoutParams(FrameLayout.LayoutParams.WRAP_CONTENT, FrameLayout.LayoutParams.WRAP_CONTENT, Gravity.TOP or Gravity.CENTER_HORIZONTAL).apply { topMargin = dp(56) })
        }
        v.setOnTouchListener { _, e ->
            if (e.actionMasked == MotionEvent.ACTION_UP) {
                val x = e.rawX.toInt(); val y = e.rawY.toInt()
                cancelPick()
                ui.postDelayed({ pickAt(x, y) }, 80) // let our dim layer disappear first (screenshot fallback)
            }
            true
        }
        pickView = v
        wm.addView(v, lp(WindowManager.LayoutParams.MATCH_PARENT, WindowManager.LayoutParams.MATCH_PARENT))
    }

    private fun cancelPick() { pickView?.let(::safeRemove); pickView = null }

    private fun roots(): List<TextNode> {
        val out = ArrayList<TextNode>()
        try {
            for (w in windows) {
                if (w.type == AccessibilityWindowInfo.TYPE_ACCESSIBILITY_OVERLAY) continue
                ScreenText.snapshot(w.root)?.let(out::add)
            }
        } catch (e: Exception) {}
        if (out.isEmpty()) ScreenText.snapshot(rootInActiveWindow)?.let(out::add)
        return out
    }

    private fun pickAt(x: Int, y: Int) {
        val n = ScreenText.pick(roots(), x, y)
        if (n != null) {
            val showingHint = n.editable && Build.VERSION.SDK_INT >= 26 && (n.ref?.isShowingHintText == true)
            val text = if (showingHint) "" else n.text
            if (n.editable && text.isBlank()) { Toast.makeText(this, "Escreva algo no campo primeiro.", Toast.LENGTH_SHORT).show(); return }
            if (text.isNotBlank()) { showPopup(text, if (n.editable) n.ref else null, y); return }
        }
        // no text in the screen tree here (drawn into an image or video): read it from a screenshot
        ocrAt(x, y)
    }

    private fun ocrAt(x: Int, y: Int) {
        if (Build.VERSION.SDK_INT < 30) { Toast.makeText(this, "Não achei texto aqui.", Toast.LENGTH_SHORT).show(); return }
        screenshot { bmp ->
            if (bmp == null) { Toast.makeText(this, "Não consegui ler a tela.", Toast.LENGTH_SHORT).show(); return@screenshot }
            ocr.process(InputImage.fromBitmap(bmp, 0)).addOnSuccessListener { res ->
                val block = res.textBlocks.firstOrNull { it.boundingBox?.contains(x, y) == true }
                    ?: res.textBlocks.minByOrNull { b -> b.boundingBox?.let { kotlin.math.abs(it.centerY() - y) + kotlin.math.abs(it.centerX() - x) } ?: Int.MAX_VALUE }
                val text = block?.text?.replace('\n', ' ')?.trim().orEmpty()
                if (text.isBlank()) Toast.makeText(this, "Não achei texto aqui.", Toast.LENGTH_SHORT).show() else showPopup(text, null, y)
            }.addOnFailureListener { Toast.makeText(this, "Não consegui ler a tela.", Toast.LENGTH_SHORT).show() }
        }
    }

    private fun screenshot(cb: (Bitmap?) -> Unit) {
        if (Build.VERSION.SDK_INT < 30) { cb(null); return }
        try {
            takeScreenshot(Display.DEFAULT_DISPLAY, mainExecutor, object : TakeScreenshotCallback {
                override fun onSuccess(r: ScreenshotResult) {
                    val hw = Bitmap.wrapHardwareBuffer(r.hardwareBuffer, r.colorSpace)
                    val sw = hw?.copy(Bitmap.Config.ARGB_8888, false)
                    hw?.recycle(); r.hardwareBuffer.close()
                    cb(sw)
                }
                override fun onFailure(errorCode: Int) { cb(null) }
            })
        } catch (e: Exception) { cb(null) }
    }

    // ---------------- translation card ----------------

    @SuppressLint("ClickableViewAccessibility")
    private fun showPopup(text: String, field: AccessibilityNodeInfo?, nearY: Int) {
        removeAll()
        val c = card()
        val head = TextView(this).apply { textSize = 12f; setTextColor(0xFF9A9EA8.toInt()); this.text = "Detectando a língua…" }
        val orig = TextView(this).apply { this.text = text; textSize = 13f; setTextColor(0xFFB9BDC7.toInt()); maxLines = 3; ellipsize = android.text.TextUtils.TruncateAt.END; setPadding(0, dp(4), 0, dp(6)) }
        val out = TextView(this).apply { this.text = "Traduzindo…"; textSize = 18f; setTextColor(Color.WHITE); setLineSpacing(dp(2).toFloat(), 1f); setTextIsSelectable(false) }
        val row = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; setPadding(0, dp(12), 0, 0) }
        c.addView(head); c.addView(orig); c.addView(out); c.addView(row)
        var result: String? = null
        var from = "en"; var to = "pt"
        fun langName(l: String) = when (l) { "pt" -> "Português"; "en" -> "Inglês"; "es" -> "Espanhol"; else -> l.uppercase() }
        fun rebuildButtons() {
            row.removeAllViews()
            fun add(v: View) = row.addView(v, LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, dp(40)).apply { marginEnd = dp(6) })
            if (field != null && result != null) add(button(if (to == "en") "Colar em inglês no campo" else "Colar no campo", primary = true) {
                field.refresh()
                val ok = field.performAction(AccessibilityNodeInfo.ACTION_SET_TEXT, Bundle().apply { putCharSequence(AccessibilityNodeInfo.ACTION_ARGUMENT_SET_TEXT_CHARSEQUENCE, result) })
                Toast.makeText(this, if (ok) "Colado no campo." else "Este app não deixou colar. Copiei: é só colar.", Toast.LENGTH_SHORT).show()
                if (!ok) copy(result!!)
                removeAll()
            })
            add(button("Copiar") { result?.let { copy(it); Toast.makeText(this, "Copiado.", Toast.LENGTH_SHORT).show() } })
            add(button(if (to == "en") "Para português" else "Para inglês") {
                val nt = if (to == "en") "pt" else "en"
                val nf = if (from == nt) to else from
                out.text = "Traduzindo…"
                tr.translate(text, nf, nt) { r, e -> ui.post { from = nf; to = nt; result = r; out.text = r ?: "Erro: $e"; head.text = "${langName(from)} → ${langName(to)}"; rebuildButtons() } }
            })
            add(button("✕") { removeAll() })
        }
        rebuildButtons()
        tr.auto(text) { r, f, t, e ->
            ui.post { from = f; to = t; result = r; out.text = r ?: "Erro: $e"; head.text = "${langName(f)} → ${langName(t)}"; rebuildButtons() }
        }
        val p = lp(screenW - dp(24), WindowManager.LayoutParams.WRAP_CONTENT).apply {
            x = dp(12)
            y = if (nearY > screenH / 2) maxOf(dp(40), nearY - dp(260)) else nearY + dp(24)
        }
        c.setOnTouchListener { _, e -> if (e.actionMasked == MotionEvent.ACTION_OUTSIDE) removeAll(); false }
        popup = c
        wm.addView(c, p)
    }

    private fun copy(t: String) {
        (getSystemService(CLIPBOARD_SERVICE) as ClipboardManager).setPrimaryClip(ClipData.newPlainText("tradução", t))
    }

    // ---------------- live subtitles ----------------

    private fun area(): Rect {
        val s = prefs.getString("live_area", null)
        if (s != null) {
            val p = s.split(",").mapNotNull { it.toIntOrNull() }
            if (p.size == 4) return Rect(p[0], p[1], p[2], p[3])
        }
        return Rect(0, (screenH * 0.58).toInt(), screenW, (screenH * 0.86).toInt()) // lower part of the screen
    }

    @SuppressLint("ClickableViewAccessibility")
    private fun chooseArea() {
        removeAll()
        val r = RectF()
        val paint = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.STROKE; strokeWidth = dp(3).toFloat(); color = accent }
        val fill = Paint().apply { color = 0x33FFC857 }
        val v = object : FrameLayout(this) {
            init { setWillNotDraw(false); setBackgroundColor(0x66000000) }
            override fun onDraw(c: Canvas) { super.onDraw(c); if (!r.isEmpty) { c.drawRoundRect(r, dp(8).toFloat(), dp(8).toFloat(), fill); c.drawRoundRect(r, dp(8).toFloat(), dp(8).toFloat(), paint) } }
        }
        v.addView(TextView(this).apply {
            text = "Arraste o dedo por cima da área onde a legenda aparece"
            textSize = 15f; gravity = Gravity.CENTER; setTextColor(Color.WHITE)
            setPadding(dp(16), dp(10), dp(16), dp(10))
            background = GradientDrawable().apply { setColor(0xE015171C.toInt()); cornerRadius = dp(14).toFloat() }
        }, FrameLayout.LayoutParams(FrameLayout.LayoutParams.WRAP_CONTENT, FrameLayout.LayoutParams.WRAP_CONTENT, Gravity.TOP or Gravity.CENTER_HORIZONTAL).apply { topMargin = dp(56) })
        var sx = 0f; var sy = 0f
        v.setOnTouchListener { _, e ->
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> { sx = e.rawX; sy = e.rawY; r.set(sx, sy, sx, sy) }
                MotionEvent.ACTION_MOVE -> { r.set(minOf(sx, e.rawX), minOf(sy, e.rawY), maxOf(sx, e.rawX), maxOf(sy, e.rawY)); v.invalidate() }
                MotionEvent.ACTION_UP -> {
                    safeRemove(v); areaView = null
                    if (r.width() > dp(60) && r.height() > dp(24)) {
                        prefs.edit().putString("live_area", "${r.left.toInt()},${r.top.toInt()},${r.right.toInt()},${r.bottom.toInt()}").apply()
                        Toast.makeText(this, "Área salva. Legenda ao vivo ligada.", Toast.LENGTH_SHORT).show()
                        startLive()
                    }
                }
            }
            true
        }
        areaView = v
        wm.addView(v, lp(WindowManager.LayoutParams.MATCH_PARENT, WindowManager.LayoutParams.MATCH_PARENT))
    }

    fun startLive() {
        if (live) return
        live = true
        lastLive = ""
        val a = area()
        val t = TextView(this).apply {
            textSize = 17f; gravity = Gravity.CENTER; setTextColor(accent)
            setShadowLayer(4f, 0f, 1f, Color.BLACK)
            setPadding(dp(12), dp(6), dp(12), dp(6))
            background = GradientDrawable().apply { setColor(0xCC000000.toInt()); cornerRadius = dp(10).toFloat() }
            visibility = View.GONE
        }
        // the translated strip goes right below the subtitle area (above it if there is no room), never on it
        val below = a.bottom + dp(4)
        val p = lp(screenW - dp(24), WindowManager.LayoutParams.WRAP_CONTENT, touchable = false).apply {
            x = dp(12)
            y = if (below + dp(90) < screenH) below else maxOf(0, a.top - dp(90))
        }
        strip = t
        wm.addView(t, p)
        ui.post(liveTick)
    }

    fun stopLive() {
        live = false
        ui.removeCallbacks(liveTick)
        strip?.let(::safeRemove); strip = null
    }

    private val liveTick = object : Runnable {
        override fun run() {
            if (!live) return
            if (!liveBusy) readArea { text -> handleLive(text) }
            ui.postDelayed(this, 900)
        }
    }

    private fun handleLive(text: String) {
        val s = strip ?: return
        if (text.isBlank()) {
            if (SystemClock.uptimeMillis() - lastLiveShownAt > 2500) s.visibility = View.GONE
            return
        }
        if (ScreenText.sameText(text, lastLive)) return
        lastLive = text
        tr.auto(text) { r, _, _, _ ->
            ui.post {
                if (!live || text != lastLive || r == null) return@post
                s.text = r; s.visibility = View.VISIBLE; lastLiveShownAt = SystemClock.uptimeMillis()
            }
        }
    }

    /** Text inside the subtitle area: from the screen tree first, else by OCR of a screenshot (Android 11+). */
    private fun readArea(cb: (String) -> Unit) {
        val a = area()
        val fromTree = ScreenText.textIn(roots(), a)
        if (fromTree.isNotBlank() || Build.VERSION.SDK_INT < 30) { cb(fromTree); return }
        liveBusy = true
        screenshot { bmp ->
            if (bmp == null) { liveBusy = false; cb(""); return@screenshot }
            val r = Rect(a).apply { intersect(0, 0, bmp.width, bmp.height) }
            if (r.width() < 10 || r.height() < 10) { liveBusy = false; cb(""); return@screenshot }
            val crop = Bitmap.createBitmap(bmp, r.left, r.top, r.width(), r.height())
            ocr.process(InputImage.fromBitmap(crop, 0))
                .addOnSuccessListener { res -> liveBusy = false; cb(res.textBlocks.joinToString("\n") { it.text.replace('\n', ' ') }.trim()) }
                .addOnFailureListener { liveBusy = false; cb("") }
        }
    }
}
