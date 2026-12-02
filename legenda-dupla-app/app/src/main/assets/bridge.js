// Injected at document start into m.youtube.com / www.youtube.com (top frame only).
// It only READS what the page already has (player data, caption files, video time)
// and asks the <video> element to seek when the user taps a word.
// It never touches ads: taps are ignored while an ad is showing.
(function () {
  if (window.top !== window) return;
  if (window.__ld) return;
  var A = window.LDAndroid;
  if (!A) return;

  function post(type, data) { try { A.post(type, JSON.stringify(data)); } catch (e) {} }
  function log(m) { post('log', { m: String(m) }); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  var ld = window.__ld = { lengthSec: 0, wasAd: false, vid: null, token: null, prs: {}, captured: null, pendingVid: null, waiter: null, video: null, lastRect: -1 };
  var origFetch = window.fetch;

  // ---------- passive capture of what the player itself requests ----------
  function noteTimedtext(u) {
    try {
      if (!u) return;
      u = String(u);
      if (u.indexOf('/api/timedtext') === -1) return;
      var url = new URL(u, location.href);
      ld.captured = url;
      log('Pedido de legenda do player visto (token pot: ' + (url.searchParams.has('pot') ? 'sim' : 'não') + ')');
      if (ld.waiter) ld.waiter(url);
      if (ld.pendingVid && url.searchParams.get('v') === ld.pendingVid) {
        var v = ld.pendingVid; ld.pendingVid = null;
        loadFor(v);
      }
    } catch (e) {}
  }
  function notePlayerJson(j) {
    try { if (j && j.videoDetails && j.videoDetails.videoId) ld.prs[j.videoDetails.videoId] = j; } catch (e) {}
  }
  if (origFetch) {
    window.fetch = function (input) {
      var url = '';
      try { url = typeof input === 'string' ? input : (input && input.url) || ''; } catch (e) {}
      noteTimedtext(url);
      var p = origFetch.apply(this, arguments);
      if (url.indexOf('/youtubei/v1/player') !== -1) {
        p.then(function (r) { return r.clone().json(); }).then(notePlayerJson).catch(function () {});
      }
      return p;
    };
  }
  var origOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (m, u) {
    try {
      noteTimedtext(u);
      if (String(u).indexOf('/youtubei/v1/player') !== -1) {
        this.addEventListener('load', function () { try { notePlayerJson(JSON.parse(this.responseText)); } catch (e) {} });
      }
    } catch (e) {}
    return origOpen.apply(this, arguments);
  };

  // ---------- helpers ----------
  function player() { return document.getElementById('movie_player'); }
  // Ads play in the same <video>. Several signals, because the mobile site does not
  // always mark the player: CSS classes, ad UI pieces, or a duration that is not the video's.
  function isAd() {
    var mp = player();
    if (mp && mp.classList && (mp.classList.contains('ad-showing') || mp.classList.contains('ad-interrupting'))) return true;
    if (document.querySelector('.ad-showing, .ad-interrupting')) return true;
    var els = document.querySelectorAll('.ytp-ad-player-overlay, .ytp-ad-player-overlay-layout, .ytp-ad-preview-container, .ytp-ad-skip-button-container, .ytp-ad-text, .ytm-ad-overlay');
    for (var i = 0; i < els.length; i++) if (els[i].getClientRects().length > 0) return true; // only visible ad UI counts
    var v = ld.video;
    if (v && ld.lengthSec > 0 && isFinite(v.duration) && v.duration > 0 && Math.abs(v.duration - ld.lengthSec) > 3) return true;
    return false;
  }
  function videoIdFromUrl() {
    try {
      var u = new URL(location.href);
      if (u.pathname === '/watch') return u.searchParams.get('v');
    } catch (e) {}
    return null;
  }
  function playerResponse(vid) {
    var mp = player();
    try {
      var r = mp && mp.getPlayerResponse && mp.getPlayerResponse();
      if (r && r.videoDetails && r.videoDetails.videoId === vid) return r;
    } catch (e) {}
    if (ld.prs[vid]) return ld.prs[vid];
    var w = window.ytInitialPlayerResponse;
    if (w && w.videoDetails && w.videoDetails.videoId === vid) return w;
    return null;
  }
  function trackName(t) {
    var n = t.name || {};
    return n.simpleText || (n.runs || []).map(function (r) { return r.text; }).join('') || '';
  }
  var COPY_PARAMS = ['pot', 'potc', 'c', 'cver', 'cplayer', 'cos', 'cosver', 'cbr', 'cbrver', 'xorigin'];
  function buildUrl(track, cap, tlang, sameHost) {
    var u = new URL(track.baseUrl, location.origin);
    if (sameHost) u.host = location.host;
    if (cap) COPY_PARAMS.forEach(function (k) { if (cap.searchParams.has(k)) u.searchParams.set(k, cap.searchParams.get(k)); });
    u.searchParams.set('fmt', 'json3');
    if (tlang) u.searchParams.set('tlang', tlang); else u.searchParams.delete('tlang');
    return u.toString();
  }
  async function getJson3(track, cap, tlang) {
    if (!track) return null;
    var tries = [buildUrl(track, cap, tlang, true), buildUrl(track, cap, tlang, false)];
    for (var i = 0; i < tries.length; i++) {
      try {
        var r = await origFetch.call(window, tries[i], { credentials: 'include' });
        if (!r.ok) { log('HTTP ' + r.status + ' em ' + (tlang ? 'tradução' : track.languageCode + '/' + (track.kind || 'manual'))); continue; }
        var txt = await r.text();
        if (txt && txt.length > 10 && txt.indexOf('"events"') !== -1) return txt;
      } catch (e) { log('Falha de rede: ' + e); }
    }
    return null;
  }

  async function fetchSet(vid, asr, manual, ptHuman, cap) {
    var asrJson = await getJson3(asr, cap, null);
    var manJson = await getJson3(manual, cap, null);
    var pt = null, ptSource = null;
    if (ptHuman) { pt = await getJson3(ptHuman, cap, null); if (pt) ptSource = 'youtube-humana'; }
    if (!pt) {
      var src = (manual && manual.isTranslatable) ? manual : (asr && asr.isTranslatable ? asr : null);
      if (src) { pt = await getJson3(src, cap, 'pt'); if (pt) ptSource = 'youtube-automatica'; }
    }
    return { vid: vid, asr: asrJson, manual: manJson, pt: pt, ptSource: ptSource, method: cap ? 'token-do-player' : 'direto', ok: !!(asrJson || manJson) };
  }

  // Ask the player to load English captions once, so it makes its own (token-carrying) request,
  // then switch captions back off if they were off. Same as the user tapping CC.
  function captureFromPlayer(vid, track) {
    return new Promise(function (resolve) {
      if (ld.captured && ld.captured.searchParams.get('v') === vid) return resolve(ld.captured);
      var mp = player();
      var done = false, wasOn = false;
      try { var cur = mp.getOption && mp.getOption('captions', 'track'); wasOn = !!(cur && cur.languageCode); } catch (e) {}
      function finish(u) {
        if (done) return; done = true; ld.waiter = null;
        if (!wasOn) { try { mp.setOption('captions', 'track', {}); } catch (e) {} try { mp.unloadModule && mp.unloadModule('captions'); } catch (e) {} }
        resolve(u);
      }
      ld.waiter = function (u) { if (u.searchParams.get('v') === vid) finish(u); };
      try {
        mp.loadModule && mp.loadModule('captions');
        mp.setOption && mp.setOption('captions', 'track', { languageCode: track.languageCode, kind: track.kind || '' });
      } catch (e) { log('Não consegui ligar o CC automaticamente: ' + e); }
      setTimeout(function () { finish(null); }, 15000);
    });
  }

  async function loadFor(vid) {
    var token = ld.token = {};
    post('status', { vid: vid, m: 'Procurando legendas…' });
    var pr = null;
    for (var i = 0; i < 40 && !pr; i++) {
      pr = playerResponse(vid);
      if (!pr) await sleep(500);
      if (ld.token !== token) return;
    }
    if (!pr) { post('fail', { vid: vid, m: 'Não achei os dados do vídeo na página.' }); return; }
    ld.lengthSec = parseInt((pr.videoDetails || {}).lengthSeconds || '0', 10) || 0; // 0 = live: duration check off
    var tracks = (((pr.captions || {}).playerCaptionsTracklistRenderer || {}).captionTracks) || [];
    post('tracks', { vid: vid, tracks: tracks.map(function (t) { return { lang: t.languageCode, kind: t.kind || 'manual', name: trackName(t), tr: !!t.isTranslatable }; }) });
    if (!tracks.length) { post('fail', { vid: vid, m: 'Este vídeo não tem legenda nenhuma.' }); return; }
    var en = tracks.filter(function (t) { return /^en/.test(t.languageCode); });
    var asr = en.filter(function (t) { return t.kind === 'asr'; })[0] || null;
    var manual = en.filter(function (t) { return t.kind !== 'asr'; })[0] || null;
    if (!asr && manual) {
      // The auto track (exact time of each word) often exists even when the page lists only the human one: ask for it.
      try {
        var u = new URL(manual.baseUrl, location.origin);
        u.searchParams.set('kind', 'asr'); u.searchParams.set('lang', 'en'); u.searchParams.delete('name'); u.searchParams.delete('vss_id');
        asr = { baseUrl: u.toString(), languageCode: 'en', kind: 'asr', isTranslatable: true, guessed: true };
        log('Faixa automática não listada: tentando pedir assim mesmo');
      } catch (e) {}
    }
    var ptHuman = tracks.filter(function (t) { return /^pt/.test(t.languageCode) && t.kind !== 'asr'; })[0] || null;
    if (!asr && !manual) { post('fail', { vid: vid, m: 'Este vídeo não tem legenda em inglês.' }); return; }

    var res = await fetchSet(vid, asr, manual, ptHuman, null);
    if (ld.token !== token) return;
    if (!res.ok) {
      log('Download direto voltou vazio (o YouTube pediu token). Pedindo ao player…');
      post('status', { vid: vid, m: 'Pedindo a legenda ao player…' });
      var cap = await captureFromPlayer(vid, manual || asr);
      if (ld.token !== token) return;
      if (!cap) {
        ld.pendingVid = vid;
        ld.lastCC = null;
        post('fail', { vid: vid, ad: isAd(), code: 'needCC', m: 'Ligue e desligue o CC do YouTube para pegarmos a legenda deste vídeo.' });
        return;
      }
      res = await fetchSet(vid, asr, manual, ptHuman, cap);
      if (ld.token !== token) return;
    }
    if (!res.ok) { ld.pendingVid = vid; ld.lastCC = null; post('fail', { vid: vid, ad: isAd(), code: 'needCC', m: 'Ligue e desligue o CC do YouTube para pegarmos a legenda deste vídeo.' }); return; }
    post('captions', res);
  }

  // ---------- public API used by the app ----------
  ld.seek = function (t) {
    if (isAd()) { post('toast', { m: 'Espere o anúncio terminar.' }); return; }
    var v = document.querySelector('#movie_player video') || document.querySelector('video');
    if (!v) return;
    v.currentTime = Math.max(0, t);
    if (v.paused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  };
  ld.retry = function () { if (ld.vid) loadFor(ld.vid); };

  function sendTime() {
    var v = ld.video;
    if (!v) return;
    var ad = isAd();
    if (ad !== ld.wasAd) { ld.wasAd = ad; log(ad ? 'Anúncio começou' : 'Anúncio terminou'); }
    post('time', { t: v.currentTime, p: v.paused || v.ended || v.readyState < 3, ad: ad, r: v.playbackRate || 1 });
  }
  function reportRect() {
    var el = document.querySelector('#player-container-id') || document.querySelector('.player-container') || player();
    if (!el) return;
    var b = Math.round(el.getBoundingClientRect().bottom);
    if (b > 0 && b !== ld.lastRect) { ld.lastRect = b; post('rect', { bottom: b, vw: window.innerWidth }); }
  }

  // Is YouTube showing its player controls (seek bar)? null = can't tell on this page version.
  function controlsShown() {
    var o = document.getElementById('player-control-overlay');
    if (o && o.classList) return o.classList.contains('fadein');
    return null;
  }
  // Where is YouTube's CC button (viewport CSS px)? Used to point the tutorial arrow at it.
  function ccRect() {
    var sels = ['.ytmClosedCaptioningButtonButton', 'button.ytp-subtitles-button', '.ytm-closed-captioning-button button',
      'button[aria-label*="aption" i]', 'button[aria-label*="egenda" i]', 'button[aria-label*="ubtitle" i]'];
    for (var i = 0; i < sels.length; i++) {
      var el = document.querySelector(sels[i]);
      if (!el) continue;
      var r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) return { x: r.left + r.width / 2, y: r.top + r.height / 2, found: true };
    }
    var p = document.querySelector('#player-container-id') || document.querySelector('.player-container') || player();
    if (p) { var b = p.getBoundingClientRect(); return { x: b.right - 100, y: b.top + 26, found: false }; }
    return null;
  }
  setInterval(function () {
    if (!document.fullscreenElement && !document.webkitFullscreenElement) { ld.lastCtl = undefined; return; }
    var c = controlsShown();
    if (c !== ld.lastCtl) { ld.lastCtl = c; post('ctl', { v: c }); }
  }, 250);

  function tick() {
    var vid = videoIdFromUrl();
    if (vid !== ld.vid) {
      ld.vid = vid; ld.lengthSec = 0; ld.wasAd = false; ld.token = null; ld.pendingVid = null; ld.lastRect = -1;
      post('page', { watch: !!vid, vid: vid });
      if (vid) loadFor(vid);
    }
    if (vid) {
      var v = document.querySelector('#movie_player video') || document.querySelector('video');
      if (v && v !== ld.video) {
        ld.video = v;
        ['timeupdate', 'play', 'pause', 'seeked', 'ratechange', 'waiting', 'playing'].forEach(function (e) { v.addEventListener(e, sendTime); });
        // diagnostics: record every pause so unexpected ones show up in the ⓘ log
        v.addEventListener('pause', function () { if (!isAd()) log('Vídeo pausou em ' + v.currentTime.toFixed(1) + ' s'); });
      }
      reportRect();
      if (ld.pendingVid === vid) {
        var cc = ccRect();
        if (cc) { var key = Math.round(cc.x) + ',' + Math.round(cc.y); if (key !== ld.lastCC) { ld.lastCC = key; post('cc', cc); } }
      }
    }
  }
  setInterval(tick, 500);
  log('Ponte carregada em ' + location.host);
})();
