// Tests the optional ad removal of bridge.js on a fake YouTube page.
// Run: NODE_PATH=$(npm root -g) node tools/adblock-mock-test.js app/src/main/assets/bridge.js
const http = require('http'); const fs = require('fs'); const { chromium } = require('playwright');
const bridge = fs.readFileSync(process.argv[2], 'utf8');
const asr = JSON.stringify({events:[{tStartMs:1000,dDurationMs:3000,segs:[{utf8:"hello"},{utf8:" world",tOffsetMs:500}]}]});
const playerJson = JSON.stringify({videoDetails:{videoId:'abcdefghijk',lengthSeconds:'600'}, adPlacements:[{x:1}], playerAds:[{y:2}], adSlots:[{z:3}],
  auxiliaryUi:{messageRenderers:{enforcementMessageViewModel:{title:'Ad blockers violate YouTube Terms'}}},
  captions:{playerCaptionsTracklistRenderer:{captionTracks:[{baseUrl:'/api/timedtext?v=abcdefghijk&lang=en&kind=asr',languageCode:'en',kind:'asr',isTranslatable:true}]}}});
const feed = JSON.stringify({contents:[{richItemRenderer:{content:{videoRenderer:{videoId:'aaa'}}}},{richItemRenderer:{content:{adSlotRenderer:{}}}},{promotedSparklesWebRenderer:{}},{videoRenderer:{videoId:'bbb'}}]});
const page = `<html><body><div id="movie_player"><video id="v"></video></div><script>
window.ytInitialPlayerResponse = ${playerJson};
window.ytInitialData = ${feed};
const mp=document.getElementById('movie_player'); mp.loadModule=()=>{}; mp.getOption=()=>({}); mp.setOption=()=>{};
</script></body></html>`;
const srv = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/watch') return res.end(page);
  if (u.pathname === '/youtubei/v1/player') return res.end(playerJson);
  if (u.pathname === '/youtubei/v1/browse') return res.end(feed);
  if (u.pathname === '/api/timedtext') return res.end(u.searchParams.get('fmt') === 'json3' ? asr : '');
  res.end('');
}).listen(8766);
(async () => {
  const b = await chromium.launch();
  let ok = true;
  for (const on of [false, true]) {
    const ctx = await b.newContext(); const p = await ctx.newPage();
    const msgs = [];
    await p.exposeFunction('__post', (t, d) => msgs.push([t, JSON.parse(d)]));
    await p.addInitScript(`window.LDAndroid={post:(t,d)=>window.__post(t,d), adblockOn:()=>${on}};`);
    await p.addInitScript(bridge);
    p.on('pageerror', e => { ok = false; console.log('PAGEERROR', e.message); });
    await p.goto('http://127.0.0.1:8766/watch?v=abcdefghijk');
    await p.waitForTimeout(2500);
    const r = await p.evaluate(async () => {
      const ipr = window.ytInitialPlayerResponse;
      const f = await (await fetch('/youtubei/v1/player', {method:'POST'})).json();
      const x = await new Promise(res => { const q = new XMLHttpRequest(); q.open('POST', '/youtubei/v1/player'); q.onload = () => res(JSON.parse(q.responseText)); q.send(); });
      const fb = await (await fetch('/youtubei/v1/browse')).json();
      const has = o => !!(o.adPlacements || o.playerAds || o.adSlots || (o.auxiliaryUi && o.auxiliaryUi.messageRenderers.enforcementMessageViewModel));
      return {
        initialAds: has(ipr), fetchAds: has(f), xhrAds: has(x),
        feedItems: (window.ytInitialData.contents || []).length, browseItems: fb.contents.length,
        nativeFetch: fetch.toString().includes('[native code]'),
        nativeOpen: XMLHttpRequest.prototype.open.toString().includes('[native code]'),
        nativeParse: JSON.parse.toString().includes('[native code]'),
        nativeToString: Function.prototype.toString.toString().includes('[native code]'),
        captionsVideoId: f.videoDetails && f.videoDetails.videoId,
      };
    });
    const caps = msgs.find(m => m[0] === 'captions');
    console.log(`adblock=${on}:`, JSON.stringify(r), '| captions:', caps ? 'OK' : 'MISSING');
    const expectAds = !on;
    if (r.initialAds !== expectAds || r.fetchAds !== expectAds || r.xhrAds !== expectAds) ok = false;
    if (on && (r.feedItems !== 2 || r.browseItems !== 2)) ok = false;
    if (!r.nativeFetch || !r.nativeOpen || !r.nativeParse || !r.nativeToString || !caps) ok = false;
    await ctx.close();
  }
  await b.close(); srv.close();
  console.log(ok ? 'ALL OK' : 'FAILED');
  process.exit(ok ? 0 : 1);
})();
