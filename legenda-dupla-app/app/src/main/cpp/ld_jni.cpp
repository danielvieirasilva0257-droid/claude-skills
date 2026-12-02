#include <jni.h>
#include <android/log.h>
#include "whisper.h"
#include "ld_words.h"

extern "C" JNIEXPORT jlong JNICALL
Java_app_legendadupla_WhisperEngine_nativeInit(JNIEnv* env, jclass, jstring path) {
    const char* p = env->GetStringUTFChars(path, nullptr);
    whisper_context_params cp = whisper_context_default_params();
    cp.use_gpu = false;
    // (DTW word timing was tested: same result on our samples, more memory -> off)
    whisper_context* ctx = whisper_init_from_file_with_params(p, cp);
    env->ReleaseStringUTFChars(path, p);
    return (jlong) ctx;
}

extern "C" JNIEXPORT void JNICALL
Java_app_legendadupla_WhisperEngine_nativeFree(JNIEnv*, jclass, jlong ctx) {
    if (ctx) whisper_free((whisper_context*) ctx);
}

extern "C" JNIEXPORT jstring JNICALL
Java_app_legendadupla_WhisperEngine_nativeWords(JNIEnv* env, jclass, jlong ctx, jfloatArray pcm, jint threads, jstring prompt) {
    if (!ctx) return env->NewStringUTF("");
    jsize n = env->GetArrayLength(pcm);
    jfloat* data = env->GetFloatArrayElements(pcm, nullptr);
    const char* pr = prompt ? env->GetStringUTFChars(prompt, nullptr) : nullptr;
    std::string out = ld_transcribe_words((whisper_context*) ctx, data, n, threads, pr);
    if (pr) env->ReleaseStringUTFChars(prompt, pr);
    env->ReleaseFloatArrayElements(pcm, data, JNI_ABORT);
    return env->NewStringUTF(out.c_str());
}
