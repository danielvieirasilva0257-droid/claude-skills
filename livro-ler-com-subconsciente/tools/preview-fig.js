// Renders one concept figure big: node preview-fig.js <dir> <out.png> <key> [widthPx]
const path = require('path'), fs = require('fs');
const [dir, out, key, wpx = '840'] = process.argv.slice(2);
const { chromium } = require('playwright');
const D = { ...require(path.join(dir, 'doodles.js')), ...require(path.join(dir, 'concepts.js')) };
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${dir}/style.css"><style>body{background:#fff;padding:10px}svg{width:${wpx}px;height:auto;border:1px dashed #ddd}</style></head><body>${D[key]()}</body></html>`;
fs.writeFileSync(path.join(dir, 'fig-preview.html'), html);
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +wpx + 40, height: 600 } });
  await p.goto('file://' + path.join(dir, 'fig-preview.html')); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: out, fullPage: true }); await b.close(); })();
