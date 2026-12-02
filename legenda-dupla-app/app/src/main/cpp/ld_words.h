// Word-level transcription with whisper.cpp: returns "startMs\tendMs\tword\n" lines.
#pragma once
#include <string>
struct whisper_context;
std::string ld_transcribe_words(whisper_context* ctx, const float* pcm16k, int n, int threads, const char* prompt);
