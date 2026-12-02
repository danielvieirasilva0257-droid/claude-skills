#include "ld_words.h"
#include "whisper.h"
#include <cstdio>
#include <cmath>
#include <vector>
#include <algorithm>

// Whisper tends to start a word right after the previous one, swallowing the silence in between.
// Move each word's start to the first 10 ms frame where the voice is actually there.
static void snap_onsets(const float* pcm, int n, std::vector<long>& t0, const std::vector<long>& t1) {
    const int hop = 160; // 10 ms at 16 kHz
    int nf = n / hop;
    if (nf < 10) return;
    std::vector<float> rms(nf);
    for (int f = 0; f < nf; f++) {
        double acc = 0;
        for (int k = 0; k < hop; k++) { float v = pcm[f * hop + k]; acc += v * v; }
        rms[f] = (float) std::sqrt(acc / hop);
    }
    std::vector<float> sorted(rms);
    std::sort(sorted.begin(), sorted.end());
    float floor_ = sorted[nf / 10];
    float speech = sorted[nf * 9 / 10];
    if (speech <= floor_ * 1.5f) return; // no clear speech/silence contrast (music, noise): leave as is
    float thr = floor_ + 0.12f * (speech - floor_);
    for (size_t i = 0; i < t0.size(); i++) {
        int a = (int) (t0[i] / 10), b = (int) (t1[i] / 10) - 4; // keep at least 40 ms of the word
        if (b <= a) continue;
        b = std::min(b, nf - 1);
        int run = 0;
        for (int f = a; f <= b; f++) {
            if (rms[f] > thr) { if (++run == 2) { t0[i] = (long) (f - 1) * 10; break; } }
            else run = 0;
        }
    }
}

// first 10 ms frame with voice (same threshold idea as snap_onsets); 0 if unclear
static int first_voice_sample(const float* pcm, int n) {
    const int hop = 160;
    int nf = n / hop;
    if (nf < 20) return 0;
    std::vector<float> rms(nf);
    for (int f = 0; f < nf; f++) {
        double acc = 0;
        for (int k = 0; k < hop; k++) { float v = pcm[f * hop + k]; acc += v * v; }
        rms[f] = (float) std::sqrt(acc / hop);
    }
    std::vector<float> s(rms); std::sort(s.begin(), s.end());
    float floor_ = s[nf / 10], speech = s[nf * 9 / 10];
    if (speech <= floor_ * 1.5f) return 0;
    float thr = floor_ + 0.12f * (speech - floor_);
    for (int f = 0; f + 2 < nf; f++) if (rms[f] > thr && rms[f + 1] > thr && rms[f + 2] > thr) return std::max(0, (f - 15) * hop); // keep 150 ms before
    return 0;
}

std::string ld_transcribe_words(whisper_context* ctx, const float* pcm16k, int n, int threads, const char* prompt) {
    // Whisper pins the first word to the start of the audio it gets: give it the audio from the voice on
    const int skip = first_voice_sample(pcm16k, n);
    const long skipMs = (long) skip * 1000 / 16000;
    const float* full = pcm16k; const int fullN = n;
    pcm16k += skip; n -= skip;
    whisper_full_params p = whisper_full_default_params(WHISPER_SAMPLING_GREEDY);
    p.print_progress = false;
    p.print_realtime = false;
    p.print_special = false;
    p.print_timestamps = false;
    p.language = "en";
    p.translate = false;
    p.n_threads = threads;
    p.no_context = true;
    p.suppress_blank = true;
    // one word per segment, each with its own start/end time
    p.token_timestamps = true;
    p.max_len = 1;
    p.split_on_word = true;
    // the known subtitle text helps Whisper hear the same words
    // (no initial prompt: tests showed it shifts the word times)
    (void) prompt;
    if (whisper_full(ctx, p, pcm16k, n) != 0) return "";
    std::vector<std::string> words;
    std::vector<long> t0, t1;
    const int ns = whisper_full_n_segments(ctx);
    for (int i = 0; i < ns; i++) {
        const char* t = whisper_full_get_segment_text(ctx, i);
        if (!t) continue;
        std::string w(t);
        while (!w.empty() && (w[0] == ' ')) w.erase(0, 1);
        if (w.empty() || w[0] == '[' || w[0] == '(') continue; // [Music], (laughs)
        for (char& c : w) if (c == '\t' || c == '\n') c = ' ';
        words.push_back(w);
        long s0 = (long) whisper_full_get_segment_t0(ctx, i) * 10; // centiseconds -> ms
        long s1 = (long) whisper_full_get_segment_t1(ctx, i) * 10;
        // DTW time of the word's first real token (more accurate), when available
        const int nt = whisper_full_n_tokens(ctx, i);
        for (int j = 0; j < nt; j++) {
            whisper_token_data td = whisper_full_get_token_data(ctx, i, j);
            if (td.id >= whisper_token_eot(ctx)) continue;
            if (td.t_dtw >= 0) { long d = (long) td.t_dtw * 10; if (d >= s0 - 300 && d <= s1 + 300) s0 = d; }
            break;
        }
        t0.push_back(s0 + skipMs);
        t1.push_back(std::max(s1, s0) + skipMs);
    }
    snap_onsets(full, fullN, t0, t1);
    std::string out;
    char buf[64];
    for (size_t i = 0; i < words.size(); i++) {
        snprintf(buf, sizeof buf, "%ld\t%ld\t", t0[i], t1[i]);
        out += buf; out += words[i]; out += '\n';
    }
    return out;
}
