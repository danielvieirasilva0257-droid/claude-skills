package app.legendadupla

import android.graphics.Rect
import android.view.accessibility.AccessibilityNodeInfo

/**
 * Text on other apps' screens, from the accessibility tree.
 * We first copy the tree into plain [TextNode]s (cheap, testable), then pick what the user touched
 * or what sits inside the subtitle area.
 */
class TextNode(
    val text: String,
    val rect: Rect,
    val editable: Boolean,
    val children: List<TextNode>,
    val ref: AccessibilityNodeInfo? = null,
)

object ScreenText {

    /** Copies an accessibility tree (depth and size limited). Our own windows are skipped by the caller. */
    fun snapshot(n: AccessibilityNodeInfo?, depth: Int = 0, budget: IntArray = intArrayOf(3000)): TextNode? {
        if (n == null || depth > 40 || budget[0]-- <= 0) return null
        val r = Rect()
        n.getBoundsInScreen(r)
        if (!n.isVisibleToUser) return null
        val kids = ArrayList<TextNode>()
        for (i in 0 until n.childCount) snapshot(n.getChild(i), depth + 1, budget)?.let(kids::add)
        val t = (n.text ?: n.contentDescription ?: "").toString().trim()
        return TextNode(t, r, n.isEditable, kids, n)
    }

    private fun walk(n: TextNode, out: MutableList<TextNode>) { out.add(n); n.children.forEach { walk(it, out) } }

    /**
     * What did the user touch at ([x], [y])? An editable field under the finger wins (to translate what
     * they typed); otherwise the smallest node with text that contains the point.
     */
    fun pick(roots: List<TextNode>, x: Int, y: Int): TextNode? {
        val all = ArrayList<TextNode>()
        roots.forEach { walk(it, all) }
        val under = all.filter { it.rect.contains(x, y) }
        under.filter { it.editable }.minByOrNull { it.rect.width().toLong() * it.rect.height() }?.let { return it }
        return under.filter { it.text.isNotBlank() && it.text.any(Char::isLetter) }
            .minByOrNull { it.rect.width().toLong() * it.rect.height() }
    }

    /** All text whose center lies inside [area] (e.g. the subtitle area), top to bottom, without repeats. */
    fun textIn(roots: List<TextNode>, area: Rect): String {
        val all = ArrayList<TextNode>()
        roots.forEach { walk(it, all) }
        val inside = all.filter { it.text.isNotBlank() && !it.editable && area.contains(it.rect.centerX(), it.rect.centerY()) && it.text.any(Char::isLetter) }
        // keep the innermost nodes only (a container often repeats its children's text)
        val leaves = inside.filter { p -> inside.none { c -> c !== p && p.rect.contains(c.rect) && p.text.contains(c.text) && p.text != c.text } }
        val seen = LinkedHashSet<String>()
        leaves.sortedWith(compareBy({ it.rect.top }, { it.rect.left })).forEach { seen.add(it.text) }
        return seen.joinToString("\n")
    }

    /** Same subtitle again? (ignores spaces, case and punctuation, so tiny OCR changes don't re-translate) */
    fun sameText(a: String, b: String): Boolean {
        fun n(s: String) = s.lowercase().filter { it.isLetterOrDigit() }
        return n(a) == n(b)
    }
}
