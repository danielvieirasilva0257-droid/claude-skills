// Render an SVG file to PNG with the pre-installed Playwright Chromium.
// Usage: node render.js in.svg out.png [scale]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
(async () => {
  const [, , input, output, scale = '1'] = process.argv;
  const svg = fs.readFileSync(input, 'utf8');
  const w = +(svg.match(/width="(\d+)"/) || [0, 1800])[1];
  const h = +(svg.match(/height="(\d+)"/) || [0, 660])[1];
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: +scale });
  await page.setContent(`<html><body style="margin:0;background:#fff">${svg}</body></html>`);
  await page.screenshot({ path: path.resolve(output), clip: { x: 0, y: 0, width: w, height: h } });
  await browser.close();
})();
