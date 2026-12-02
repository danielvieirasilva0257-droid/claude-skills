package app.legendadupla

import android.content.Context
import android.util.AttributeSet
import android.view.MotionEvent
import android.widget.FrameLayout

/** FrameLayout that reports every finger-down (without consuming it), to know when YouTube shows its controls. */
class TouchWatchFrame @JvmOverloads constructor(ctx: Context, attrs: AttributeSet? = null) : FrameLayout(ctx, attrs) {
    var onAnyTouch: ((MotionEvent) -> Unit)? = null
    override fun dispatchTouchEvent(ev: MotionEvent): Boolean {
        if (ev.actionMasked == MotionEvent.ACTION_DOWN) onAnyTouch?.invoke(ev)
        return super.dispatchTouchEvent(ev)
    }
}
