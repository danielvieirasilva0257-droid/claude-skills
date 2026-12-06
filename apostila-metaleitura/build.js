// Build the study handbook PDF: node build.js [outfile]
// parts/*.html are concatenated in name order; <!--BRAIN--> is replaced by brain.svg.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const dir = __dirname;
const out = process.argv[2] || path.join(dir, 'apostila.pdf');
const brain = fs.readFileSync(path.join(dir, 'brain.svg'), 'utf8');
const hypno = fs.readFileSync(path.join(dir, 'hypnogram.svg'), 'utf8');
const css = '<link rel="stylesheet" href="style.css">';
const wrap = (body, extra = '') => `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8">${css}${extra}</head><body>${body}</body></html>`;

const parts = fs.readdirSync(path.join(dir, 'parts')).filter(f => f.endsWith('.html')).sort();
const cover = parts.filter(f => f.startsWith('00'));
const body = parts.filter(f => !f.startsWith('00'));
let svgCount = 0;
// <!--MINIBRAIN:1,3,6--> -> small copy of the map with only those markers lit
const mini = list => {
  const on = new Set(list.split(',').map(x => x.trim()));
  const k = 'm' + (++svgCount);
  let s = brain.replace(/id="cerebrumPath"/g, `id="cp${k}"`).replace(/href="#cerebrumPath"/g, `href="#cp${k}"`)
    .replace(/id="cerebrum"/g, `id="cl${k}"`).replace(/url\(#cerebrum\)/g, `url(#cl${k})`)
    .replace(/id="arrow"/g, `id="ar${k}"`).replace(/url\(#arrow\)/g, `url(#ar${k})`)
    .replace('class="brain-map"', 'class="brain-mini"');
  s = s.replace(/<g class="mk" data-n="(\d+)" ([^>]*)><circle r="12" fill="#1C2230"/g, (m, n, rest) =>
    on.has(n) ? `<g class="mk" data-n="${n}" ${rest}><circle r="15" fill="#C8553D"` : `<g class="mk" data-n="${n}" opacity=".16" ${rest}><circle r="12" fill="#1C2230"`);
  return s;
};
const read = f => fs.readFileSync(path.join(dir, 'parts', f), 'utf8')
  .replace(/<!--BRAIN-->/g, () => brain.replace('<svg ', `<svg data-k="${++svgCount}" `))
  .replace(/<!--MINIBRAIN:([\d,\s]+)-->/g, (m, l) => mini(l))
  .replace(/<!--HYPNOGRAM-->/g, hypno);
fs.writeFileSync(path.join(dir, 'cover.html'), wrap(cover.map(read).join('\n'), '<style>@page{size:A4;margin:0}</style>'));
fs.writeFileSync(path.join(dir, 'book.html'), wrap(body.map(read).join('\n')));

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.join(dir, 'cover.html'), { waitUntil: 'networkidle' });
  await p.pdf({ path: path.join(dir, 'cover.pdf'), format: 'A4', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  await p.goto('file://' + path.join(dir, 'book.html'), { waitUntil: 'networkidle' });
  await p.pdf({
    path: path.join(dir, 'body.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true,
    displayHeaderFooter: true,
    headerTemplate: '<div></div>',
    footerTemplate: '<div style="width:100%;font-family:Inter,sans-serif;font-size:7.5pt;color:#7C8191;padding:0 17mm;display:flex;justify-content:space-between"><span>Metaleitura: como o cérebro lê e aprende</span><span class="pageNumber"></span></div>',
  });
  // pass 2: find @@Pn@@ markers and write page numbers into the table of contents
  const { execFileSync } = require('child_process');
  const map = JSON.parse(execFileSync('python3', ['-c', `
import sys, json, re
from pypdf import PdfReader
r = PdfReader(sys.argv[1]); out = {}
for i, pg in enumerate(r.pages):
    for m in re.findall(r'@@(P\\w+)@@', pg.extract_text() or ''):
        out.setdefault(m, i + 1)
print(json.dumps(out))
`, path.join(dir, 'body.pdf')]).toString());
  console.log('toc', JSON.stringify(map));
  let html = fs.readFileSync(path.join(dir, 'book.html'), 'utf8');
  html = html.replace(/<span class="tp" data-p="(P\w+)"><\/span>/g, (m, k) => `<span class="tp">${map[k] || ''}</span>`);
  fs.writeFileSync(path.join(dir, 'book.html'), html);
  await p.goto('file://' + path.join(dir, 'book.html'), { waitUntil: 'networkidle' });
  await p.pdf({
    path: path.join(dir, 'body.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true,
    displayHeaderFooter: true,
    headerTemplate: '<div></div>',
    footerTemplate: '<div style="width:100%;font-family:Inter,sans-serif;font-size:7.5pt;color:#7C8191;padding:0 17mm;display:flex;justify-content:space-between"><span>Metaleitura: como o cérebro lê e aprende</span><span class="pageNumber"></span></div>',
  });
  await b.close();
  execFileSync('python3', ['-c', `
from pypdf import PdfReader, PdfWriter
import sys
w = PdfWriter()
for f in sys.argv[1:-1]:
    for pg in PdfReader(f).pages: w.add_page(pg)
w.add_metadata({'/Title': 'Metaleitura: como o cérebro lê, aprende e memoriza', '/Author': 'Pesquisa organizada pelo Claude para o Daniel', '/Subject': 'Neuroaprendizagem, leitura e protocolo prático'})
w.write(sys.argv[-1])
print(len(w.pages), 'pages')
`, path.join(dir, 'cover.pdf'), path.join(dir, 'body.pdf'), out], { stdio: 'inherit' });
})();
