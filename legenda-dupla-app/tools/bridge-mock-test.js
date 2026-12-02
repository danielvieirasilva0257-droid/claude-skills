// Tests bridge.js on a fake YouTube page. Run: NODE_PATH=$(npm root -g) node tools/bridge-mock-test.js app/src/main/assets/bridge.js
const http = require('http'); const fs = require('fs'); const { chromium } = require('playwright');
const bridge = fs.readFileSync(process.argv[2], 'utf8');
const asr = JSON.stringify({events:[{tStartMs:1000,dDurationMs:3000,segs:[{utf8:"hello"},{utf8:" world",tOffsetMs:500}]}]});
const pt = JSON.stringify({events:[{tStartMs:1000,dDurationMs:3000,segs:[{utf8:"olá mundo"}]}]});
let needPot = false;
const page = `<html><body><div id="movie_player" class=""><video id="v"></video><div class="ytp-ad-text" style="display:none"></div></div><script>
window.ytInitialPlayerResponse={videoDetails:{videoId:'abcdefghijk',lengthSeconds:'600'},captions:{playerCaptionsTracklistRenderer:{captionTracks:[
 {baseUrl:'/api/timedtext?v=abcdefghijk&lang=en&kind=asr',languageCode:'en',kind:'asr',isTranslatable:true,name:{simpleText:'English (auto)'}}]}}};
const mp=document.getElementById('movie_player');
mp.loadModule=()=>{}; mp.getOption=()=>({}); mp.setOption=(m,k,v)=>{ if(v&&v.languageCode) setTimeout(()=>fetch('/api/timedtext?v=abcdefghijk&lang=en&kind=asr&pot=TOKEN123&c=MWEB'),300); };
</script></body></html>`;
const srv = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/watch') { res.end(page); return; }
  if (u.pathname === '/api/timedtext') {
    if (needPot && u.searchParams.get('pot') !== 'TOKEN123') { res.end(''); return; }
    if (u.searchParams.get('fmt') !== 'json3') { res.end('<xml/>'); return; }
    res.end(u.searchParams.get('tlang') === 'pt' ? pt : asr); return;
  }
  res.end('');
}).listen(8765);
(async () => {
  const b = await chromium.launch();
  for (const np of [false, true]) {
    needPot = np;
    const ctx = await b.newContext(); const p = await ctx.newPage();
    const msgs = [];
    await p.exposeFunction('__post', (t, d) => msgs.push([t, JSON.parse(d)]));
    await p.addInitScript('window.LDAndroid={post:(t,d)=>window.__post(t,d)};');
    await p.addInitScript(bridge);
    p.on('pageerror', e => console.log('PAGEERROR', e.message));
    await p.goto('http://127.0.0.1:8765/watch?v=abcdefghijk');
    await p.waitForTimeout(4000);
    const cap = msgs.find(m => m[0] === 'captions');
    console.log(`needPot=${np}:`, cap ? `OK method=${cap[1].method} asr=${!!cap[1].asr} pt=${cap[1].ptSource}` : 'NO CAPTIONS');
    console.log('  msgs:', msgs.filter(m=>m[0]!=='captions').map(m => m[0] + ':' + (m[1].m || m[1].vid || '')).join(' | '));
    // ad detected by duration (no CSS class): a 15 s video inside a 600 s one
    await p.evaluate(() => Object.defineProperty(document.getElementById('v'), 'duration', { configurable: true, get: () => 15 }));
    await p.evaluate(() => document.getElementById('v').dispatchEvent(new Event('timeupdate'))); await p.waitForTimeout(200);
    console.log('  ad by duration ->', msgs.filter(m => m[0] === 'time').pop()[1].ad);
    await p.evaluate(() => Object.defineProperty(document.getElementById('v'), 'duration', { configurable: true, get: () => 600 }));
    await p.evaluate(() => document.getElementById('v').dispatchEvent(new Event('timeupdate'))); await p.waitForTimeout(200);
    console.log('  main video ->', msgs.filter(m => m[0] === 'time').pop()[1].ad, '| hidden ad UI element present');
    await p.evaluate(() => window.__ld.seek(12.5));
    console.log('  seek ->', await p.evaluate(() => document.getElementById('v').currentTime));
    await p.evaluate(() => document.getElementById('movie_player').classList.add('ad-showing'));
    await p.evaluate(() => window.__ld.seek(1)); await p.waitForTimeout(200);
    console.log('  seek during ad ->', await p.evaluate(() => document.getElementById('v').currentTime), msgs.filter(m=>m[0]==='toast').map(m=>m[1].m));
    await ctx.close();
  }
  await b.close(); srv.close();
})();
