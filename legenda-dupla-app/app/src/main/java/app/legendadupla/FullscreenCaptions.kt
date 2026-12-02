package app.legendadupla

import android.annotation.SuppressLint
import android.content.SharedPreferences
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.view.MotionEvent
import android.view.View
import android.view.ViewConfiguration
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextView

/**
 * Dual subtitles at the bottom of YouTube's own fullscreen (landscape).
 * Tapping the screen shows YouTube's controls and our small "A" button (top-LEFT, away from
 * YouTube's buttons) for 3 s; "A" opens the subtitle controls.
 * While YouTube's seek bar is visible the subtitles move up; when it hides they go back down.
 */
class FullscreenCaptions(
    private val full: TouchWatchFrame,
    private val prefs: SharedPreferences,
    private val style: () -> SubStyle,
    private val onWord: (Word) -> Unit,
    private val onFollowChanged: (Boolean) -> Unit,
    private val getSync: () -> Int,
    private val setSync: (Int) -> Unit,
    private val openStyle: () -> Unit,
) {
    private val ctx = full.context
    private val density = ctx.resources.displayMetrics.density
    private val caps: LinearLayout = full.findViewById(R.id.fs_caps)
    private val top: TextView = full.findViewById(R.id.fs_top)
    private val bottom: TextView = full.findViewById(R.id.fs_bottom)
    private val btnA: TextView = full.findViewById(R.id.fs_a)
    private val controls: View = full.findViewById(R.id.fs_controls)
    private val followBtn: TextView = full.findViewById(R.id.fs_follow)
    private val orderBtn: TextView = full.findViewById(R.id.fs_order)
    private val showBtn: TextView = full.findViewById(R.id.fs_show)
    private val bgBtn: TextView = full.findViewById(R.id.fs_bg)
    private val syncLabel: TextView = full.findViewById(R.id.fs_sync_label)
    private val ui = Handler(Looper.getMainLooper())
    private val aiPill: TextView = full.findViewById(R.id.fs_ai)
    private val hideAiPill = Runnable { aiPill.animate().alpha(0f).setDuration(400).start() }

    /** Small "◆ IA …" pill in fullscreen; stays while working, fades 3 s after "processada". */
    fun setAiState(st: String?) {
        ui.removeCallbacks(hideAiPill)
        if (st.isNullOrEmpty()) { aiPill.visibility = View.GONE; return }
        aiPill.text = "◆ " + st.removePrefix("IA: ")
        aiPill.visibility = View.VISIBLE
        aiPill.alpha = 1f
        if (st.contains("✓") || st.contains("pronta")) ui.postDelayed(hideAiPill, 3000)
    }

    var active = false
        private set
    private var scale = prefs.getFloat("fs_scale", 1f)
    private var offsetDp = prefs.getInt("fs_offset", 20)
    private var ptOnTop = prefs.getBoolean("fs_pt_top", true)
    private var show = prefs.getBoolean("fs_show", true)
    var follow = prefs.getBoolean("follow", true)
        private set

    private var line: Line? = null
    private var lineIdx = -1
    private var wordIdx = -1
    private var version = 0
    private var drawn = ""
    private var ranges: List<IntRange> = emptyList()

    // YouTube controls: the page tells us (JS "ctl") when it can; otherwise we mirror YouTube's
    // own rule: a tap shows them for ~3 s, a tap while shown hides them.
    private var ytShownByPage: Boolean? = null
    private var pageSignalTrusted = false // only after the page reported "shown" once (proves the signal works)
    private var ytShownUntil = 0L
    private var raised = false

    private val enView get() = if (ptOnTop) bottom else top
    private val ptView get() = if (ptOnTop) top else bottom

    private val hideA = Runnable { if (controls.visibility != View.VISIBLE) btnA.visibility = View.GONE }
    private val settle = Runnable { place() }

    init {
        full.onAnyTouch = { e -> if (active) onScreenTouch(e) }
        btnA.setOnClickListener { controls.visibility = if (controls.visibility == View.VISIBLE) View.GONE else View.VISIBLE; keepA() }
        full.findViewById<View>(R.id.fs_up).setOnClickListener { offsetDp = (offsetDp + 12).coerceAtMost(220); save(); place(); keepA() }
        full.findViewById<View>(R.id.fs_down).setOnClickListener { offsetDp = (offsetDp - 12).coerceAtLeast(0); save(); place(); keepA() }
        full.findViewById<View>(R.id.fs_smaller).setOnClickListener { scale = (scale - 0.1f).coerceAtLeast(0.7f); save(); refresh(); keepA() }
        full.findViewById<View>(R.id.fs_bigger).setOnClickListener { scale = (scale + 0.1f).coerceAtMost(1.8f); save(); refresh(); keepA() }
        full.findViewById<View>(R.id.fs_sync_minus).setOnClickListener { setSync(getSync() - 100); labels(); keepA() }
        full.findViewById<View>(R.id.fs_sync_plus).setOnClickListener { setSync(getSync() + 100); labels(); keepA() }
        followBtn.setOnClickListener { follow = !follow; save(); onFollowChanged(follow); refresh(); keepA() }
        orderBtn.setOnClickListener { ptOnTop = !ptOnTop; save(); refresh(); keepA() }
        showBtn.setOnClickListener { show = !show; save(); refresh(); keepA() }
        bgBtn.setOnClickListener { val st = style(); st.fsBg = !st.fsBg; st.save(prefs); refresh(); keepA() }
        full.findViewById<View>(R.id.fs_style).setOnClickListener { openStyle() }
        full.findViewById<View>(R.id.fs_close).setOnClickListener { controls.visibility = View.GONE; keepA() }
        setupWordTaps()
        labels()
    }

    @SuppressLint("ClickableViewAccessibility")
    private fun setupWordTaps() {
        val slop = ViewConfiguration.get(ctx).scaledTouchSlop
        var dx = 0f
        var dy = 0f
        caps.setOnTouchListener { _, e ->
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> { dx = e.rawX; dy = e.rawY; true }
                MotionEvent.ACTION_UP -> {
                    val l = line
                    val still = kotlin.math.abs(e.rawX - dx) < slop && kotlin.math.abs(e.rawY - dy) < slop
                    if (l != null && still) {
                        val loc = IntArray(2)
                        enView.getLocationOnScreen(loc)
                        val pad = enView.height * 0.35f
                        if (e.rawY >= loc[1] - pad && e.rawY <= loc[1] + enView.height + pad) {
                            val i = WordText.hit(enView, ranges, e.rawX, e.rawY)
                            if (i >= 0) onWord(l.words[i])
                        }
                    }
                    true
                }
                else -> true
            }
        }
    }

    private fun onScreenTouch(e: MotionEvent) {
        if (hitView(controls, e) || hitView(btnA, e) || hitView(caps, e)) return
        if (controls.visibility == View.VISIBLE) controls.visibility = View.GONE
        val now = SystemClock.uptimeMillis()
        // same rule as YouTube: tap shows the controls, tap again hides them
        ytShownUntil = if (now < ytShownUntil) 0L else now + 3000
        btnA.visibility = View.VISIBLE
        keepA()
        place()
        ui.removeCallbacks(settle)
        ui.postDelayed(settle, 3050)
        ui.postDelayed(settle, 450) // re-check shortly after: the page signal may have changed
    }

    /** From the page: YouTube's controls are visible (true), hidden (false) or unknown (null). */
    fun setYtControls(shown: Boolean?) {
        if (shown == true) pageSignalTrusted = true
        ytShownByPage = shown
        if (shown == false) ytShownUntil = 0L
        place()
    }

    private fun ytControlsVisible(): Boolean =
        if (pageSignalTrusted && ytShownByPage != null) ytShownByPage!! else SystemClock.uptimeMillis() < ytShownUntil

    private fun hitView(v: View, e: MotionEvent): Boolean {
        if (v.visibility != View.VISIBLE) return false
        val loc = IntArray(2)
        v.getLocationOnScreen(loc)
        return e.rawX >= loc[0] && e.rawX <= loc[0] + v.width && e.rawY >= loc[1] && e.rawY <= loc[1] + v.height
    }

    private fun keepA() {
        ui.removeCallbacks(hideA)
        ui.postDelayed(hideA, 3000)
    }

    fun enter() {
        active = true
        drawn = ""
        ytShownByPage = null
        pageSignalTrusted = false
        ytShownUntil = 0L
        raised = false
        btnA.visibility = View.GONE
        controls.visibility = View.GONE
        caps.visibility = View.INVISIBLE
        caps.bringToFront(); btnA.bringToFront(); controls.bringToFront()
        place()
    }

    fun exit() {
        active = false
        ui.removeCallbacks(hideA)
        ui.removeCallbacks(settle)
        caps.visibility = View.INVISIBLE
        btnA.visibility = View.GONE
        controls.visibility = View.GONE
    }

    /** Called by the app clock (every ~80 ms) while in fullscreen. */
    fun tick(lines: List<Line>, li: Int, wi: Int, ms: Long, inAd: Boolean) {
        if (!active) return
        if (raised != ytControlsVisible()) place()
        val l = lines.getOrNull(li)
        val visible = show && !inAd && l != null && ms <= l.endMs + 1500
        if (!visible) { caps.visibility = View.INVISIBLE; return }
        if (li != lineIdx || l !== line) { lineIdx = li; line = l }
        wordIdx = wi
        redraw()
        caps.visibility = View.VISIBLE
    }

    fun lineChanged(i: Int) { if (i == lineIdx) { version++; redraw() } }

    fun setFollow(v: Boolean) { follow = v; refresh() }

    /** Style, colors or options changed. */
    fun refresh() { version++; labels(); redraw() }

    private fun redraw() {
        labels()
        val l = line ?: return
        val st = style()
        val w = if (follow) wordIdx else -1
        val key = "$lineIdx/$w/$version/$scale/$ptOnTop/${l.pt?.length}/${l.ptMap?.hashCode()}"
        if (key == drawn) return
        drawn = key
        val maxW = (ctx.resources.displayMetrics.widthPixels * 0.86f).toInt()
        val en = WordText.en(l, w, st)
        ranges = en.ranges
        enView.text = en.text
        enView.textSize = 22f * scale
        enView.setTextColor(st.en)
        enView.maxWidth = maxW
        ptView.text = WordText.pt(l, w, st)
        ptView.textSize = 18f * scale
        ptView.setTextColor(st.pt)
        ptView.maxWidth = maxW
        // background box on/off; without it a soft shadow keeps the text readable on bright video
        caps.background = if (st.fsBg) ctx.getDrawable(R.drawable.fs_caps_bg) else null
        val sh = if (st.fsBg) 0f else 6f
        top.setShadowLayer(sh, 0f, if (st.fsBg) 0f else 1.5f, 0xE6000000.toInt())
        bottom.setShadowLayer(sh, 0f, if (st.fsBg) 0f else 1.5f, 0xE6000000.toInt())
    }

    /** Above the YouTube seek bar while its controls are showing, back down when they hide. */
    private fun place() {
        raised = ytControlsVisible()
        val lp = caps.layoutParams as FrameLayout.LayoutParams
        val bar = if (raised) 64 else 0
        val target = ((offsetDp + bar) * density).toInt()
        if (lp.bottomMargin != target) { lp.bottomMargin = target; caps.layoutParams = lp }
    }

    private fun labels() {
        followBtn.text = if (follow) "Destacar palavras: ligado" else "Destacar palavras: desligado"
        orderBtn.text = if (ptOnTop) "Ordem: português em cima" else "Ordem: inglês em cima"
        showBtn.text = if (show) "Legenda: mostrando" else "Legenda: escondida"
        bgBtn.text = if (style().fsBg) "Fundo preto: ligado" else "Fundo preto: desligado"
        val v = getSync()
        syncLabel.text = "Sincronia " + (if (v >= 0) "+" else "−") + String.format(java.util.Locale("pt", "BR"), "%.1f s", kotlin.math.abs(v) / 1000.0)
    }

    private fun save() {
        prefs.edit().putFloat("fs_scale", scale).putInt("fs_offset", offsetDp).putBoolean("fs_pt_top", ptOnTop)
            .putBoolean("fs_show", show).putBoolean("follow", follow).apply()
    }
}
