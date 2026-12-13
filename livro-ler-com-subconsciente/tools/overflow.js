// Lists elements that stick out of the printable width (A4 minus the @page side margins).
// Chrome shrinks the WHOLE book to fit when anything overflows, which changes every page break.
// usage: node overflow.js <dir-with-book.html> [limitMm=201.6 (=762px, the pinned page width)]
const path = require('path');
const { chromium } = require('playwright');
const dir = process.argv[2], wmm = +(process.argv[3] || 201.6), W = wmm * 96 / 25.4;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: Math.round(W), height: 1000 } });
  await p.emulateMedia({ media: 'print' });
  await p.goto('file://' + path.join(dir, 'book.html'), { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const r = await p.evaluate(W => {
    const out = [];
    document.querySelectorAll('body *').forEach(el => {
      if (el.closest('svg') && el.tagName !== 'svg') return;
      const q = el.getBoundingClientRect(); if (!q.width) return;
      if (q.right > W + 0.5 || q.left < -0.5) {
        const blk = el.closest('p,li,td,dd,div,figure,table');
        out.push({ tag: el.tagName + '.' + (el.className.baseVal ?? el.className), l: Math.round(q.left), r: Math.round(q.right), txt: (blk ? blk.textContent : '').trim().slice(0, 50) });
      }
    });
    return { sw: document.documentElement.scrollWidth, out };
  }, W);
  console.log('width', Math.round(W), 'scrollWidth', r.sw, 'overflowing', r.out.length);
  const seen = new Set();
  r.out.forEach(o => { const k = o.tag + o.txt; if (seen.has(k)) return; seen.add(k); console.log(o.l, o.r, o.tag, '|', o.txt); });
  await b.close();
})();
