// Renders every doodle in a grid so they can be checked before going into the book.
const path = require('path'), fs = require('fs');
const dir = process.argv[2], out = process.argv[3];
const { chromium } = require('playwright');
const D = { ...require(path.join(dir, 'doodles.js')), ...require(path.join(dir, 'concepts.js')) };
const only = (process.argv[4] || '').split(',').filter(Boolean);
const cells = Object.entries(D).filter(([k]) => !only.length || only.includes(k)).map(([k, f]) => `<div class="c"><div class="s">${f()}</div><div class="n">${k}</div></div>`).join('');
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${dir}/style.css">
<style>body{padding:10px;width:1200px;background:#fff}.c{display:inline-block;width:210px;margin:6px;vertical-align:top;text-align:center}.s svg{width:200px;height:150px;border:1px dashed #ddd}.n{font:12px sans-serif;color:#777}</style></head><body>${cells}</body></html>`;
fs.writeFileSync(path.join(dir, 'doodles-preview.html'), html);
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1220, height: 800 } });
  await p.goto('file://' + path.join(dir, 'doodles-preview.html')); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: out, fullPage: true }); await b.close(); })();
