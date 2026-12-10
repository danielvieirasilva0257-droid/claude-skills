package app.legendadupla

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.Service
import android.content.pm.ServiceInfo
import android.hardware.display.DisplayManager
import android.hardware.display.VirtualDisplay
import android.media.ImageReader
import android.media.projection.MediaProjection
import android.media.projection.MediaProjectionManager
import android.os.IBinder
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
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.ViewConfiguration
import android.view.WindowManager
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextView
import android.widget.Toast
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.text.TextRecognition
import com.google.mlkit.vision.text.latin.TextRecognizerOptions

/**
 * Floating translator over other apps, WITHOUT the accessibility service (Play Protect blocks sideloaded
 * apps that ask for accessibility). Uses only:
 *  - "Display over other apps" for the floating icon, the card and the subtitle strip;
 *  - screen capture (MediaProjection, the screen-recorder permission) + on-phone OCR to read the text
 *    the user taps and the subtitles inside the chosen area.
 * Replacing what the user typed is done by ProcessTextActivity (select text -> "Traduzir (Legenda Dupla)").
 * Everything runs on the phone.
 */
class OverlayService : Service() {
    companion object {
        @Volatile var instance: OverlayService? = null
            private set
        const val EXTRA_CODE = "capture_code"
        const val EXTRA_DATA = "capture_data"
        private const val CHANNEL = "overlay"
    }

    private var projection: MediaProjection? = null
    private var reader: ImageReader? = null
    private var display: VirtualDisplay? = null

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

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onCreate() {
        super.onCreate()
        instance = this
        wm = getSystemService(WINDOW_SERVICE) as WindowManager
        tr = PhoneTranslator()
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        val nm = getSystemService(NotificationManager::class.java)
        if (Build.VERSION.SDK_INT >= 26) nm.createNotificationChannel(NotificationChannel(CHANNEL, "Tradutor flutuante", NotificationManager.IMPORTANCE_LOW))
        val stop = android.app.PendingIntent.getService(this, 1, Intent(this, OverlayService::class.java).setAction("stop"), android.app.PendingIntent.FLAG_IMMUTABLE)
        val n = Notification.Builder(this, CHANNEL)
            .setSmallIcon(R.mipmap.ic_launcher)
            .setContentTitle("Tradutor flutuante ligado")
            .setContentText("Toque no ícone e num texto para traduzir. Toque aqui para desligar.")
            .setContentIntent(stop)
            .setOngoing(true)
            .build()
        if (Build.VERSION.SDK_INT >= 29) startForeground(7, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PROJECTION) else startForeground(7, n)
        if (intent?.action == "stop") { stopSelf(); return START_NOT_STICKY }
        val code = intent?.getIntExtra(EXTRA_CODE, 0) ?: 0
        val data: Intent? = if (Build.VERSION.SDK_INT >= 33) intent?.getParcelableExtra(EXTRA_DATA, Intent::class.java) else @Suppress("DEPRECATION") intent?.getParcelableExtra(EXTRA_DATA)
        if (projection == null && data != null) startCapture(code, data)
        if (projection == null) { Toast.makeText(this, "Sem permissão de captura da tela.", Toast.LENGTH_LONG).show(); stopSelf(); return START_NOT_STICKY }
        showBubble()
        return START_NOT_STICKY
    }

    /** Screen capture into an ImageReader: we grab the latest frame only when we need to read text. */
    private fun startCapture(code: Int, data: Intent) {
        val mpm = getSystemService(MediaProjectionManager::class.java)
        val p = try { mpm.getMediaProjection(code, data) } catch (e: Exception) { null } ?: return
        p.registerCallback(object : MediaProjection.Callback() { override fun onStop() { ui.post { stopSelf() } } }, ui)
        val dm = android.util.DisplayMetrics()
        @Suppress("DEPRECATION") (getSystemService(DisplayManager::class.java).getDisplay(android.view.Display.DEFAULT_DISPLAY)).getRealMetrics(dm)
        val r = ImageReader.newInstance(dm.widthPixels, dm.heightPixels, PixelFormat.RGBA_8888, 2)
        display = p.createVirtualDisplay("legenda-dupla-ocr", dm.widthPixels, dm.heightPixels, dm.densityDpi,
            DisplayManager.VIRTUAL_DISPLAY_FLAG_AUTO_MIRROR, r.surface, null, null)
        projection = p; reader = r
    }

    override fun onDestroy() {
        stopLive(); removeAll(); bubble?.let { safeRemove(it) }; bubble = null
        try { display?.release() } catch (e: Exception) {}
        try { reader?.close() } catch (e: Exception) {}
        try { projection?.stop() } catch (e: Exception) {}
        display = null; reader = null; projection = null
        instance = null
        if (::tr.isInitialized) tr.close()
        super.onDestroy()
    }

    // ---------------- windows helpers ----------------

    private fun lp(w: Int, h: Int, touchable: Boolean = true) = WindowManager.LayoutParams(
        w, h, if (Build.VERSION.SDK_INT >= 26) WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY else @Suppress("DEPRECATION") WindowManager.LayoutParams.TYPE_PHONE,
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

    /** Hidden while the Legenda Dupla app itself is open (it has its own in-app ball). */
    fun setBubbleHidden(hidden: Boolean) {
        bubble?.visibility = if (hidden) View.GONE else View.VISIBLE
        if (hidden) { removeAll() }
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
        row("Desligar o tradutor flutuante") { closeMenu(); stopSelf() }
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
                text = "Toque no texto que você quer traduzir"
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
                ui.postDelayed({ ocrAt(x, y) }, 250) // let our dim layer disappear from the captured screen first
            }
            true
        }
        pickView = v
        wm.addView(v, lp(WindowManager.LayoutParams.MATCH_PARENT, WindowManager.LayoutParams.MATCH_PARENT))
    }

    private fun cancelPick() { pickView?.let(::safeRemove); pickView = null }

    private fun ocrAt(x: Int, y: Int) {
        screenshot { bmp ->
            if (bmp == null) { Toast.makeText(this, "Não consegui ler a tela.", Toast.LENGTH_SHORT).show(); return@screenshot }
            ocr.process(InputImage.fromBitmap(bmp, 0)).addOnSuccessListener { res ->
                val block = res.textBlocks.firstOrNull { it.boundingBox?.contains(x, y) == true }
                    ?: res.textBlocks.minByOrNull { b -> b.boundingBox?.let { kotlin.math.abs(it.centerY() - y) + kotlin.math.abs(it.centerX() - x) } ?: Int.MAX_VALUE }
                val text = block?.text?.replace('\n', ' ')?.trim().orEmpty()
                if (text.isBlank()) Toast.makeText(this, "Não achei texto aqui.", Toast.LENGTH_SHORT).show() else showPopup(text, y)
            }.addOnFailureListener { Toast.makeText(this, "Não consegui ler a tela.", Toast.LENGTH_SHORT).show() }
        }
    }

    /** Latest captured frame as a bitmap (our own windows may be in it; we keep them out of the way). */
    private fun screenshot(cb: (Bitmap?) -> Unit) {
        val r = reader ?: run { cb(null); return }
        val img = try { r.acquireLatestImage() } catch (e: Exception) { null } ?: run { cb(null); return }
        try {
            val plane = img.planes[0]
            val rowPad = (plane.rowStride - plane.pixelStride * img.width) / plane.pixelStride
            val tmp = Bitmap.createBitmap(img.width + rowPad, img.height, Bitmap.Config.ARGB_8888)
            tmp.copyPixelsFromBuffer(plane.buffer)
            val bmp = if (rowPad > 0) Bitmap.createBitmap(tmp, 0, 0, img.width, img.height) else tmp
            cb(bmp)
        } catch (e: Exception) { cb(null) } finally { img.close() }
    }

    // ---------------- translation card ----------------

    @SuppressLint("ClickableViewAccessibility")
    private fun showPopup(text: String, nearY: Int) {
        removeAll()
        val c = card()
        val head = TextView(this).apply { textSize = 12f; setTextColor(0xFF9A9EA8.toInt()); this.text = "Detectando a língua…" }
        val orig = TextView(this).apply { this.text = text; textSize = 13f; setTextColor(0xFFB9BDC7.toInt()); maxLines = 3; ellipsize = android.text.TextUtils.TruncateAt.END; setPadding(0, dp(4), 0, dp(6)) }
        val out = TextView(this).apply { this.text = "Traduzindo…"; textSize = 18f; setTextColor(Color.WHITE); setLineSpacing(dp(2).toFloat(), 1f); setTextIsSelectable(false) }
        val row = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; setPadding(0, dp(12), 0, 0) }
        c.addView(head); c.addView(orig); c.addView(out); c.addView(row)
        c.addView(TextView(this).apply {
            this.text = "Para trocar o que você escreveu pelo inglês: selecione o texto → ⋮ → \"Traduzir (Legenda Dupla)\"."
            textSize = 11.5f; setTextColor(0xFF8A8F99.toInt()); setPadding(0, dp(8), 0, 0)
        })
        var result: String? = null
        var from = "en"; var to = "pt"
        fun langName(l: String) = when (l) { "pt" -> "Português"; "en" -> "Inglês"; "es" -> "Espanhol"; else -> l.uppercase() }
        fun rebuildButtons() {
            row.removeAllViews()
            fun add(v: View) = row.addView(v, LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, dp(40)).apply { marginEnd = dp(6) })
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

    /** Text inside the subtitle area, read by OCR from the captured screen. */
    private fun readArea(cb: (String) -> Unit) {
        val a = area()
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
