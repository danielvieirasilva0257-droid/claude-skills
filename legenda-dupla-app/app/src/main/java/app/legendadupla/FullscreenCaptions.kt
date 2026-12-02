package app.legendadupla

import android.annotation.SuppressLint
import android.content.SharedPreferences
import android.os.Handler
import android.os.Looper
import android.view.MotionEvent
import android.view.View
import android.view.ViewConfiguration
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextView

/**
 * Dual subtitles at the bottom of YouTube's own fullscreen (landscape).
 * Tapping the screen shows YouTube's controls and our small "A" button for 3 s;
 * "A" opens the subtitle controls (up/down, size, word highlight, order, show/hide).
 */
class FullscreenCaptions(
    private val full: TouchWatchFrame,
    private val prefs: SharedPreferences,
    private val onWord: (Word) -> Unit,
    private val onFollowChanged: (Boolean) -> Unit,
    private val getSync: () -> Int,
    private val setSync: (Int) -> Unit,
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
    private val syncLabel: TextView = full.findViewById(R.id.fs_sync_label)
    private val ui = Handler(Looper.getMainLooper())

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
    private var ytControlsUntil = 0L

    private val enView get() = if (ptOnTop) bottom else top
    private val ptView get() = if (ptOnTop) top else bottom

    private val hideA = Runnable { if (controls.visibility != View.VISIBLE) btnA.visibility = View.GONE; place() }

    init {
        full.onAnyTouch = { e -> if (active) onScreenTouch(e) }
        btnA.setOnClickListener { controls.visibility = if (controls.visibility == View.VISIBLE) View.GONE else View.VISIBLE; keepA() }
        full.findViewById<View>(R.id.fs_up).setOnClickListener { offsetDp = (offsetDp + 12).coerceAtMost(220); save(); place(); keepA() }
        full.findViewById<View>(R.id.fs_down).setOnClickListener { offsetDp = (offsetDp - 12).coerceAtLeast(0); save(); place(); keepA() }
        full.findViewById<View>(R.id.fs_smaller).setOnClickListener { scale = (scale - 0.1f).coerceAtLeast(0.7f); save(); redraw(); keepA() }
        full.findViewById<View>(R.id.fs_bigger).setOnClickListener { scale = (scale + 0.1f).coerceAtMost(1.8f); save(); redraw(); keepA() }
        followBtn.setOnClickListener { follow = !follow; save(); onFollowChanged(follow); redraw(); keepA() }
        orderBtn.setOnClickListener { ptOnTop = !ptOnTop; save(); redraw(); keepA() }
        showBtn.setOnClickListener { show = !show; save(); redraw(); keepA() }
        full.findViewById<View>(R.id.fs_sync_minus).setOnClickListener { setSync(getSync() - 100); labels(); keepA() }
        full.findViewById<View>(R.id.fs_sync_plus).setOnClickListener { setSync(getSync() + 100); labels(); keepA() }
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
                        // the English line and half of the gap around it are tappable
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
        // touches on our own controls don't count as "YouTube controls shown"
        if (hitView(controls, e) || hitView(btnA, e) || hitView(caps, e)) return
        if (controls.visibility == View.VISIBLE) controls.visibility = View.GONE
        ytControlsUntil = System.currentTimeMillis() + 3000
        btnA.visibility = View.VISIBLE
        keepA()
        place()
    }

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
        btnA.visibility = View.GONE
        controls.visibility = View.GONE
        caps.visibility = View.INVISIBLE
        caps.bringToFront(); btnA.bringToFront(); controls.bringToFront()
        place()
    }

    fun exit() {
        active = false
        ui.removeCallbacks(hideA)
        caps.visibility = View.INVISIBLE
        btnA.visibility = View.GONE
        controls.visibility = View.GONE
    }

    /** Called by the app clock (every ~80 ms) while in fullscreen. */
    fun tick(lines: List<Line>, li: Int, wi: Int, ms: Long, inAd: Boolean) {
        if (!active) return
        val l = lines.getOrNull(li)
        val visible = show && !inAd && l != null && ms <= l.endMs + 1500
        if (!visible) { caps.visibility = View.INVISIBLE; return }
        if (li != lineIdx || l !== line) { lineIdx = li; line = l }
        wordIdx = wi
        redraw()
        caps.visibility = View.VISIBLE
    }

    fun lineChanged(i: Int) { if (i == lineIdx) { version++; redraw() } }

    fun setFollow(v: Boolean) { follow = v; labels(); redraw() }

    private fun redraw() {
        labels()
        val l = line ?: return
        val w = if (follow) wordIdx else -1
        val key = "$lineIdx/$w/$version/$scale/$ptOnTop/${l.pt?.length}/${l.ptMap?.hashCode()}"
        if (key == drawn) return
        drawn = key
        val maxW = (ctx.resources.displayMetrics.widthPixels * 0.86f).toInt()
        val en = WordText.en(l, w, ctx.getColor(R.color.on_accent), ctx.getColor(R.color.accent))
        ranges = en.ranges
        enView.text = en.text
        enView.textSize = 22f * scale
        enView.setTextColor(ctx.getColor(R.color.text_strong))
        enView.maxWidth = maxW
        ptView.text = WordText.pt(l, w, ctx.getColor(R.color.on_accent), ctx.getColor(R.color.pt_strong))
        ptView.textSize = 18f * scale
        ptView.setTextColor(ctx.getColor(R.color.pt_strong))
        ptView.maxWidth = maxW
    }

    /** Above the YouTube seek bar while its controls are showing. */
    private fun place() {
        val lp = caps.layoutParams as FrameLayout.LayoutParams
        val ytBar = if (System.currentTimeMillis() < ytControlsUntil) 64 else 0
        lp.bottomMargin = ((offsetDp + ytBar) * density).toInt()
        caps.layoutParams = lp
    }

    private fun labels() {
        followBtn.text = if (follow) "Destacar palavras: ligado" else "Destacar palavras: desligado"
        orderBtn.text = if (ptOnTop) "Ordem: português em cima" else "Ordem: inglês em cima"
        showBtn.text = if (show) "Legenda: mostrando" else "Legenda: escondida"
        val v = getSync()
        syncLabel.text = "Sincronia " + (if (v >= 0) "+" else "−") + String.format(java.util.Locale("pt", "BR"), "%.1f s", kotlin.math.abs(v) / 1000.0)
    }

    private fun save() {
        prefs.edit().putFloat("fs_scale", scale).putInt("fs_offset", offsetDp).putBoolean("fs_pt_top", ptOnTop)
            .putBoolean("fs_show", show).putBoolean("follow", follow).apply()
    }
}
