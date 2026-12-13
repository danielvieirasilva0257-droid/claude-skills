// Like overflow.js, but after wrapPanels + drawArrows run (as in the real PDF pass), and it also
// measures the arrow paths. usage: node overflow-live.js <v3 dir> [limitPx=762]
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const dir = process.argv[2], L = +(process.argv[3] || 762);
const src = fs.readFileSync(path.join(dir, 'build.js'), 'utf8');
const wp = src.slice(src.indexOf('const wrapPanels'), src.indexOf('\n});', src.indexOf('const wrapPanels')) + 4);
const wrapPanels = eval('(' + wp.replace('const wrapPanels =', '').replace(/;\s*$/, '') + ')');
const drawArrows = require(path.join(dir, 'arrows.js'));
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 688, height: 1000 } });
  await p.emulateMedia({ media: 'print' });
  await p.goto('file://' + path.join(dir, 'book.html'), { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  await p.evaluate(wrapPanels); await p.evaluate(drawArrows);
  const r = await p.evaluate(L => {
    const out = [];
    document.querySelectorAll('body *').forEach(el => {
      const q = el.getBoundingClientRect(); if (!q.width) return;
      if (q.right > L + 0.5 || q.left < -0.5) {
        const blk = el.closest('p,li,td,dd,figure,table,.panel,.ex');
        out.push({ tag: el.tagName + '.' + (el.className.baseVal ?? el.className), l: Math.round(q.left), r: Math.round(q.right), txt: (blk ? blk.textContent : '').trim().slice(0, 50) });
      }
    });
    return { sw: document.documentElement.scrollWidth, out };
  }, L);
  console.log('limit', L, 'scrollWidth', r.sw, 'overflowing', r.out.length);
  const seen = new Set();
  r.out.forEach(o => { const k = o.tag + o.txt; if (seen.has(k)) return; seen.add(k); console.log(o.l, o.r, o.tag, '|', o.txt); });
  await b.close();
})();
