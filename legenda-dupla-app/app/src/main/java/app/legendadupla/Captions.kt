package app.legendadupla

import org.json.JSONObject

/** One English word on screen. [timed] = true when the time came from YouTube's word timing. */
class Word(val text: String, var startMs: Long, var timed: Boolean) {
    /** time borrowed from a nearby auto-caption word (not an exact match) */
    var borrowed = false
    /** time came from the on-phone AI (Whisper) listening to the audio */
    var ai = false
    /** time came from the loudness of the audio (SoundAligner, no AI) */
    var sound = false
}

/** One subtitle line: English words + Portuguese translation. */
class Line(val startMs: Long, var endMs: Long, val words: List<Word>) {
    var pt: String? = null
        set(v) { field = v; ptMap = null; ptMapGlossed = false }
    /** Portuguese from YouTube (kept so the user can switch between YouTube and the phone's translation). */
    var ptYt: String? = null
    /** the loudness fit (SoundAligner) already ran on this line */
    var soundTried = false
    /** true once [pt] is the phone's own translation of this exact English line */
    var ptFromPhone = false
    /** For each English word, index of the matching Portuguese token (see [Align]). */
    var ptMap: IntArray? = null
    /** true once the map used the per-word dictionary (not just the position fallback). */
    var ptMapGlossed = false
    val text: String get() = words.joinToString(" ") { it.text }

    fun ensureMap(gloss: (String) -> String?, rev: (String) -> String?, glossed: Boolean) {
        val p = pt ?: return
        if (ptMap != null && (ptMapGlossed || !glossed)) return
        ptMap = Align.align(words.map { it.text }, p, gloss, rev)
        ptMapGlossed = glossed
    }

    /** English words with a confirmed Portuguese equivalent (only meaningful once glossed). */
    fun confirmedCount(): Int = ptMap?.count { it >= 0 } ?: 0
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

    /** Rough syllable count (vowel groups): "practice" = 2, "every" = 3, "a" = 1. */
    fun syllables(w: String): Int {
        var n = 0
        var prevVowel = false
        for (c in w.lowercase()) {
            val v = c in "aeiouy"
            if (v && !prevVowel) n++
            prevVowel = v
        }
        if (w.length > 3 && w.lowercase().endsWith("e") && n > 1) n--
        return maxOf(1, n)
    }

    /**
     * Lines from manual captions: time only per line. Words are placed at a natural speaking pace
     * (about 4.5 syllables per second) from the start of the line; spare time stays at the end, so the
     * highlight does not run ahead on slow lines. Only if the line is too short is the pace squeezed.
     */
    fun linesFromManual(events: List<Event>): List<Line> {
        val lines = ArrayList<Line>()
        for (e in events) {
            val toks = tokens(e.text)
            if (toks.isEmpty()) continue
            val dur = if (e.durMs > 0) e.durMs else 2000L
            val syl = toks.map { syllables(Align.strip(it).ifEmpty { it }) }
            val natural = syl.sum() * 1000.0 / 4.5
            val k = if (natural > dur * 0.95) dur * 0.95 / natural else 1.0
            var acc = 0
            val words = toks.mapIndexed { i, tok ->
                val w = Word(tok, e.startMs + (acc * 1000.0 / 4.5 * k).toLong(), false)
                acc += syl[i]
                w
            }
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

    private val FILLERS = setOf("uh", "um", "ah", "er", "hmm", "mm", "eh", "oh")

    /** Dice coefficient of letter pairs: "really"/"rarely" ≈ 0.6, "really"/"uh" = 0. */
    fun similarity(a: String, b: String): Double {
        if (a.isEmpty() || b.isEmpty()) return 0.0
        if (a == b) return 1.0
        fun pairs(x: String) = if (x.length < 2) listOf(x) else (0 until x.length - 1).map { x.substring(it, it + 2) }
        val pa = pairs(a).toMutableList()
        val pb = pairs(b)
        var hit = 0
        for (p in pb) if (pa.remove(p)) hit++
        return 2.0 * hit / (pairs(a).size + pb.size)
    }

    fun norm(s: String): String = s.lowercase().filter { it.isLetterOrDigit() }

    /**
     * Gives manual (punctuated, human) lines the exact word times of the auto track:
     * walks both word lists in order and matches equal words that are close in time.
     * Unmatched words are interpolated between their matched neighbours.
     */
    fun alignToAsr(manual: List<Line>, asrWords: List<Word>): Int {
        // 1) anchors: manual words that equal an auto-caption word close in time
        val all = ArrayList<Word>()
        val lineOf = ArrayList<Line>()
        for (l in manual) for (w in l.words) { all.add(w); lineOf.add(l) }
        val anchor = IntArray(all.size) { -1 }
        var p = 0
        var matched = 0
        for ((gi, w) in all.withIndex()) {
            val line = lineOf[gi]
            val n = norm(w.text)
            if (n.isEmpty()) continue
            while (p < asrWords.size && asrWords[p].startMs < line.startMs - 1500) p++
            var k = p
            while (k < asrWords.size && k < p + 8 && asrWords[k].startMs <= line.endMs + 1500) {
                if (norm(asrWords[k].text) == n) {
                    w.startMs = asrWords[k].startMs; w.timed = true
                    anchor[gi] = k; matched++; p = k + 1
                    break
                }
                k++
            }
        }
        // 2) words between two anchors take the REAL times of the auto words spoken between them,
        //    so pauses are respected (before: spread evenly in time, which ran ahead of the speech)
        var prevG = -1
        var prevA = -1
        var g = 0
        while (g <= all.size) {
            if (g < all.size && anchor[g] < 0) { g++; continue }
            val nextA = if (g < all.size) anchor[g] else asrWords.size
            val gap = g - prevG - 1
            val between = nextA - prevA - 1
            var cursor = prevA + 1
            for (k in 0 until gap) {
                val gi = prevG + 1 + k
                val w = all[gi]
                val line = lineOf[gi]
                if (between > 0 && cursor < nextA) {
                    // pick the auto word that looks most like this one (misheard words), skipping "uh"/"um";
                    // leave room for the words still to place
                    val last = maxOf(cursor, nextA - (gap - k))
                    var ai = -1
                    var bestScore = 0.0
                    for (c in cursor..last) {
                        val sc = similarity(norm(w.text), norm(asrWords[c].text))
                        if (sc > bestScore) { bestScore = sc; ai = c }
                    }
                    if (ai < 0) {
                        ai = (cursor..last).firstOrNull { norm(asrWords[it].text) !in FILLERS } ?: cursor
                    }
                    cursor = ai + 1
                    val t = asrWords[ai].startMs
                    // only trust it if it is plausibly inside this word's line
                    if (t >= line.startMs - 1500 && t <= line.endMs + 1500) { w.startMs = t; w.borrowed = true; continue }
                }
                // no auto words to borrow from: keep the estimate, but never before the previous word
                val before = if (gi > 0) all[gi - 1].startMs else w.startMs
                if (w.startMs < before) w.startMs = before
            }
            prevG = g
            prevA = nextA
            g++
        }
        // 3) times only move forward inside a line
        for (l in manual) for (i in 1 until l.words.size) if (l.words[i].startMs < l.words[i - 1].startMs) l.words[i].startMs = l.words[i - 1].startMs
        return matched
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
