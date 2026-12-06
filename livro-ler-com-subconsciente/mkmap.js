const bm = require('./brainmap.js'); const fs = require('fs');
const css = `@font-face{font-family:"Instrument Sans";src:url(fonts/InstrumentSans-Bold.ttf);font-weight:700}@font-face{font-family:"Instrument Sans";src:url(fonts/InstrumentSans-Regular.ttf);font-weight:400}body{margin:0;background:#fff}svg{display:block}`;
fs.writeFileSync('test-map.html', `<html><head><style>${css}</style></head><body><div style="width:1024px">${bm.full()}</div><div style="width:300px;display:inline-block">${bm.mini('3,4,8,13')}</div><div style="width:300px;display:inline-block">${bm.mini('1,2,6')}</div></body></html>`);
(async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1024, height: 1000 } });
await p.goto('file://' + __dirname + '/test-map.html'); await p.waitForTimeout(300); await p.screenshot({ path: 'test-map.png', fullPage: true }); await b.close(); })();
