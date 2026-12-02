package app.legendadupla

/** Thin wrapper around whisper.cpp (libldwhisper.so, arm64 only). */
object WhisperEngine {
    val available: Boolean = try { System.loadLibrary("ldwhisper"); true } catch (e: Throwable) { false }

    @JvmStatic external fun nativeInit(modelPath: String): Long
    @JvmStatic external fun nativeFree(ctx: Long)
    /** 16 kHz mono PCM -> "startMs\tendMs\tword\n" lines (times relative to the start of [pcm]). */
    @JvmStatic external fun nativeWords(ctx: Long, pcm: FloatArray, threads: Int, prompt: String?): String

    class Heard(val text: String, val startMs: Long, val endMs: Long)

    fun parse(out: String, offsetMs: Long): List<Heard> = out.lineSequence().mapNotNull { l ->
        val p = l.split('\t')
        if (p.size < 3) null else Heard(p[2], (p[0].toLongOrNull() ?: return@mapNotNull null) + offsetMs, (p[1].toLongOrNull() ?: 0) + offsetMs)
    }.toList()
}
