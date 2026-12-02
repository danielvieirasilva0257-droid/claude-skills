// Tests the "Tempo pela IA" audio capture of bridge.js with a MediaSource player (WebM/Opus and MP4/AAC).
// Run from a folder with a.webm/a.mp4 (see PASSO-A-PASSO): NODE_PATH=$(npm root -g) node audio-capture-mock-test.js bridge.js
// MSE mock of the YouTube player: appends init + chunks to an audio SourceBuffer, checks what bridge.js sends.
const http = require('http'); const fs = require('fs'); const { chromium } = require('playwright');
const bridge = fs.readFileSync(process.argv[2], 'utf8');
const page = `<html><body><div id="movie_player"><video id="v"></video></div><script>
window.ytInitialPlayerResponse={videoDetails:{videoId:'abcdefghijk',lengthSeconds:'11'},captions:{playerCaptionsTracklistRenderer:{captionTracks:[]}}};
function splitWebm(u8){ const out=[]; let last=0; for(let i=0;i<u8.length-4;i++){ if(u8[i]===0x1F&&u8[i+1]===0x43&&u8[i+2]===0xB6&&u8[i+3]===0x75){ out.push(u8.slice(last,i)); last=i; } } out.push(u8.slice(last)); return out; }
function splitMp4(u8){ const out=[]; let i=0, cur=[]; const dv=new DataView(u8.buffer); let init=null;
  while(i<u8.length){ const sz=dv.getUint32(i); const t=String.fromCharCode(u8[i+4],u8[i+5],u8[i+6],u8[i+7]);
    if(t==='moof' && init===null){ init=u8.slice(0,i); out.push(init); }
    if(t==='moof'){ cur=[i]; } if(t==='mdat' && cur.length){ out.push(u8.slice(cur[0], i+sz)); cur=[]; } i+=sz; } return out; }
async function run(file, mime){
  const u8=new Uint8Array(await (await fetch(file)).arrayBuffer());
  const parts = mime.includes('webm') ? splitWebm(u8) : splitMp4(u8);
  const ms=new MediaSource(); const v=document.getElementById('v'); v.src=URL.createObjectURL(ms);
  await new Promise(r=>ms.addEventListener('sourceopen',r,{once:true}));
  const sb=ms.addSourceBuffer(mime);
  for(const p of parts){ sb.appendBuffer(p); await new Promise(r=>sb.addEventListener('updateend',r,{once:true})); }
  window.__parts = parts.length;
}
window.__run = run;
</script></body></html>`;
const srv = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/watch') return res.end(page);
  if (u.pathname === '/a.webm') return res.end(fs.readFileSync('a.webm'));
  if (u.pathname === '/a.mp4') return res.end(fs.readFileSync('a.mp4'));
  res.end('');
}).listen(8767);
(async () => {
  const b = await chromium.launch();
  for (const [file, mime] of [['/a.webm', 'audio/webm; codecs="opus"'], ['/a.mp4', 'audio/mp4; codecs="mp4a.40.2"']]) {
    const ctx = await b.newContext(); const p = await ctx.newPage();
    const msgs = [];
    await p.exposeFunction('__post', (t, d) => msgs.push([t, JSON.parse(d)]));
    await p.addInitScript(`window.LDAndroid={post:(t,d)=>window.__post(t,d), adblockOn:()=>false, aiOn:()=>true};`);
    await p.addInitScript(bridge);
    p.on('pageerror', e => console.log('PAGEERROR', e.message));
    await p.goto('http://127.0.0.1:8767/watch?v=abcdefghijk');
    await p.waitForTimeout(800);
    await p.evaluate(([f, m]) => window.__run(f, m), [file, mime]);
    await p.waitForTimeout(2500);
    const audio = msgs.filter(m => m[0] === 'audio').map(m => m[1]);
    const logs = msgs.filter(m => m[0] === 'log' && /IA/.test(m[1].m)).map(m => m[1].m);
    console.log(mime.split(';')[0], 'parts=', await p.evaluate(() => window.__parts), 'chunks=', audio.length, audio.map(a => `${a.start.toFixed(2)}s+${(atob(a.pcm).length / 32000).toFixed(2)}s`).join(' '), logs.join(' | '));
    // rebuild the 16 kHz track from the chunks at their reported times
    const total = 11.2 * 16000, out = new Int16Array(total);
    for (const a of audio) { const bin = Buffer.from(a.pcm, 'base64'); const s = new Int16Array(bin.buffer, bin.byteOffset, bin.length / 2); const o = Math.round(a.start * 16000); for (let i = 0; i < s.length && o + i < total; i++) out[o + i] = s[i]; }
    const hdr = Buffer.alloc(44); hdr.write('RIFF', 0); hdr.writeUInt32LE(36 + out.length * 2, 4); hdr.write('WAVEfmt ', 8); hdr.writeUInt32LE(16, 16); hdr.writeUInt16LE(1, 20); hdr.writeUInt16LE(1, 22); hdr.writeUInt32LE(16000, 24); hdr.writeUInt32LE(32000, 28); hdr.writeUInt16LE(2, 32); hdr.writeUInt16LE(16, 34); hdr.write('data', 36); hdr.writeUInt32LE(out.length * 2, 40);
    fs.writeFileSync(file.slice(1) + '.rebuilt.wav', Buffer.concat([hdr, Buffer.from(out.buffer)]));
    await ctx.close();
  }
  await b.close(); srv.close();
})();
