package app.legendadupla

import org.json.JSONObject

/** One English word on screen. [timed] = true when the time came from YouTube's word timing. */
class Word(val text: String, var startMs: Long, var timed: Boolean)

/** One subtitle line: English words + Portuguese translation. */
class Line(val startMs: Long, var endMs: Long, val words: List<Word>) {
    var pt: String? = null
        set(v) { field = v; ptMap = null }
    /** For each English word, index of the matching Portuguese token (see [Align]). */
    var ptMap: IntArray? = null
    /** true once the map used the per-word dictionary (not just the position fallback). */
    var ptMapGlossed = false
    val text: String get() = words.joinToString(" ") { it.text }

    fun ensureMap(gloss: (String) -> String?, glossed: Boolean) {
        val p = pt ?: return
        if (ptMap != null && (ptMapGlossed || !glossed)) return
        ptMap = Align.align(words.map { it.text }, p, gloss)
        ptMapGlossed = glossed
    }
}

data class CaptionResult(
    val lines: List<Line>,
    /** "palavra" (real word timing), "alinhada" (manual text aligned to auto timing) or "frase" (estimated). */
    val timingKind: String,
    val timedWords: Int,
    val totalWords: Int,
)

/** Parser and builder for YouTube's json3 caption format. Pure Kotlin, unit-tested. */
object Captions {

    class Seg(val text: String, val offsetMs: Long?)
    class Event(val startMs: Long, val durMs: Long, val segs: List<Seg>) {
        val text: String get() = segs.joinToString("") { it.text }
    }

    fun parse(json: String?): List<Event> {
        if (json.isNullOrBlank()) return emptyList()
        val arr = JSONObject(json).optJSONArray("events") ?: return emptyList()
        val out = ArrayList<Event>(arr.length())
        for (i in 0 until arr.length()) {
            val ev = arr.optJSONObject(i) ?: continue
            val segsArr = ev.optJSONArray("segs") ?: continue
            if (ev.optInt("aAppend", 0) == 1) continue
            val segs = ArrayList<Seg>(segsArr.length())
            for (j in 0 until segsArr.length()) {
                val s = segsArr.optJSONObject(j) ?: continue
                val t = s.optString("utf8", "")
                val off = if (s.has("tOffsetMs")) s.optLong("tOffsetMs") else null
                segs.add(Seg(t, off))
            }
            val e = Event(ev.optLong("tStartMs", 0), ev.optLong("dDurationMs", 0), segs)
            if (e.text.isBlank()) continue
            out.add(e)
        }
        out.sortBy { it.startMs }
        return out
    }

    /** True when the track carries per-word offsets (YouTube auto captions). */
    fun hasWordTiming(events: List<Event>): Boolean =
        events.any { e -> e.segs.size > 1 && e.segs.drop(1).any { it.offsetMs != null } }

    private fun clean(s: String) = s.replace('\n', ' ').replace(Regex("\\s+"), " ").trim()

    private fun tokens(s: String): List<String> = clean(s).split(' ').filter { it.isNotEmpty() }

    /** Lines straight from auto (ASR) captions: every word has its own time. */
    fun linesFromAsr(events: List<Event>): List<Line> {
        val lines = ArrayList<Line>()
        for (e in events) {
            val words = ArrayList<Word>()
            for (seg in e.segs) {
                val toks = tokens(seg.text)
                val t = e.startMs + (seg.offsetMs ?: 0)
                toks.forEachIndexed { k, tok -> words.add(Word(tok, t + k * 120L, seg.offsetMs != null || k == 0 && seg === e.segs.first())) }
            }
            if (words.isNotEmpty()) lines.add(Line(e.startMs, e.startMs + e.durMs, words))
        }
        fixEnds(lines)
        return lines
    }

    /** Lines from manual captions: time only per line, so words are spread by length. */
    fun linesFromManual(events: List<Event>): List<Line> {
        val lines = ArrayList<Line>()
        for (e in events) {
            val toks = tokens(e.text)
            if (toks.isEmpty()) continue
            val total = toks.sumOf { it.length + 1 }.toDouble()
            var acc = 0
            val dur = if (e.durMs > 0) e.durMs else 2000L
            val words = toks.map { tok ->
                val w = Word(tok, e.startMs + (dur * 0.9 * acc / total).toLong(), false)
                acc += tok.length + 1
                w
            }
            words.firstOrNull()?.timed = false
            lines.add(Line(e.startMs, e.startMs + dur, words))
        }
        fixEnds(lines)
        return lines
    }

    private fun fixEnds(lines: List<Line>) {
        for (i in 0 until lines.size - 1) {
            val next = lines[i + 1].startMs
            if (lines[i].endMs > next && next > lines[i].startMs) lines[i].endMs = next
        }
    }

    fun norm(s: String): String = s.lowercase().filter { it.isLetterOrDigit() }

    /**
     * Gives manual (punctuated, human) lines the exact word times of the auto track:
     * walks both word lists in order and matches equal words that are close in time.
     * Unmatched words are interpolated between their matched neighbours.
     */
    fun alignToAsr(manual: List<Line>, asrWords: List<Word>): Int {
        var p = 0
        var matched = 0
        for (line in manual) {
            val anchors = ArrayList<Int>()
            for ((wi, w) in line.words.withIndex()) {
                val n = norm(w.text)
                if (n.isEmpty()) continue
                // skip ASR words that are clearly before this line
                while (p < asrWords.size && asrWords[p].startMs < line.startMs - 1500) p++
                var k = p
                var found = -1
                while (k < asrWords.size && k < p + 8 && asrWords[k].startMs <= line.endMs + 1500) {
                    if (norm(asrWords[k].text) == n) { found = k; break }
                    k++
                }
                if (found >= 0) {
                    w.startMs = asrWords[found].startMs
                    w.timed = true
                    anchors.add(wi)
                    matched++
                    p = found + 1
                }
            }
            interpolate(line, anchors)
        }
        return matched
    }

    private fun interpolate(line: Line, anchors: List<Int>) {
        val ws = line.words
        if (ws.isEmpty()) return
        var prevIdx = -1
        var prevT = line.startMs
        val all = anchors + listOf(ws.size)
        for (a in all) {
            val nextT = if (a < ws.size) ws[a].startMs else maxOf(line.endMs, prevT)
            val gap = a - prevIdx
            for (i in (prevIdx + 1) until a) {
                ws[i].startMs = prevT + (nextT - prevT) * (i - prevIdx) / gap
            }
            prevIdx = a
            if (a < ws.size) prevT = ws[a].startMs
        }
        // keep times monotonic
        for (i in 1 until ws.size) if (ws[i].startMs < ws[i - 1].startMs) ws[i].startMs = ws[i - 1].startMs
    }

    /** Puts each Portuguese event on the English line it overlaps the most. */
    fun attachTranslation(lines: List<Line>, pt: List<Event>) {
        if (lines.isEmpty() || pt.isEmpty()) return
        val buckets = Array(lines.size) { StringBuilder() }
        var start = 0
        for (e in pt) {
            val a = e.startMs
            val b = e.startMs + maxOf(e.durMs, 1)
            while (start < lines.size - 1 && lines[start].endMs < a - 10_000) start++
            var best = -1
            var bestOv = 0L
            var nearest = -1
            var nearestD = Long.MAX_VALUE
            var i = start
            while (i < lines.size && lines[i].startMs <= b + 10_000) {
                val l = lines[i]
                val ov = minOf(b, l.endMs) - maxOf(a, l.startMs)
                if (ov > bestOv) { bestOv = ov; best = i }
                val d = kotlin.math.abs(l.startMs - a)
                if (d < nearestD) { nearestD = d; nearest = i }
                i++
            }
            val idx = if (best >= 0) best else nearest
            if (idx < 0) continue
            val sb = buckets[idx]
            if (sb.isNotEmpty()) sb.append(' ')
            sb.append(clean(e.text))
        }
        for (i in lines.indices) if (buckets[i].isNotEmpty()) lines[i].pt = buckets[i].toString()
    }

    /** Builds the final line list from the raw json3 strings captured in the page. */
    fun build(asrJson: String?, manualJson: String?, ptJson: String?): CaptionResult {
        val asrEv = parse(asrJson)
        val manEv = parse(manualJson)
        val asrLines = linesFromAsr(asrEv)
        val asrHasWords = hasWordTiming(asrEv)
        val lines: List<Line>
        val kind: String
        if (manEv.isNotEmpty()) {
            lines = linesFromManual(manEv)
            if (asrHasWords) {
                alignToAsr(lines, asrLines.flatMap { it.words })
                kind = "alinhada"
            } else kind = "frase"
        } else {
            lines = asrLines
            kind = if (asrHasWords) "palavra" else "frase"
        }
        attachTranslation(lines, parse(ptJson))
        val all = lines.flatMap { it.words }
        return CaptionResult(lines, kind, all.count { it.timed }, all.size)
    }

    /** Index of the line playing at [ms], or -1 before the first line. */
    fun lineAt(lines: List<Line>, ms: Long): Int {
        var lo = 0
        var hi = lines.size - 1
        var ans = -1
        while (lo <= hi) {
            val mid = (lo + hi) ushr 1
            if (lines[mid].startMs <= ms) { ans = mid; lo = mid + 1 } else hi = mid - 1
        }
        return ans
    }

    fun wordAt(line: Line, ms: Long): Int {
        var ans = -1
        for ((i, w) in line.words.withIndex()) if (w.startMs <= ms) ans = i else break
        return ans
    }
}
