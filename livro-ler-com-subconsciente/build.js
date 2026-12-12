// Build "Ler com o subconsciente" (A4 book): node build.js [outfile]
// parts/*.html are concatenated in name order. Placeholders:
//   <!--BRAINMAP-->      full Gray's plate with the 16 numbered areas
//   <!--MINI:1,3,6-->    small plate with only those areas lit
//   <!--HYPNOGRAM-->     one night of sleep
// Cover = parts starting with 00 (printed with no margin). TOC: <span class="tp" data-p="Pn"></span>
// is filled from hidden markers @@Pn@@ (class "pm") found in the first PDF pass.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const bm = require('./brainmap.js');
const EPI = require('./epigrafes.js');
const dir = __dirname;
const out = process.argv[2] || path.join(dir, 'livro.pdf');
const TITLE = 'Ler com o subconsciente';
const S = require('./sketch.js');
const D = require('./drawings.js');
const DD = require('./doodles.js');   // small doodles tied to a word (<span class="dda"> + <span class="cw">)
const CC = require('./concepts.js');  // concept sketches: a small worked example of the idea, drawn wider
for (const k of Object.keys(CC)) if (!k.startsWith('_')) DD[k] = CC[k];
const drawArrows = require('./arrows.js');

// Chromium prints the flow as one long strip cut into pages, so anything drawn above a box
// that starts a page lands at the foot of the page before. The tape on each sticky note sits
// 3.5mm above it: wrap each note in a box whose padding holds the tape.
const wrapPanels = () => document.querySelectorAll('.panel').forEach(el => {
  if (el.parentElement.classList.contains('pw')) return;
  const w = document.createElement('div'); w.className = 'pw';
  el.parentNode.insertBefore(w, el); w.appendChild(el);
});

// hand-drawn backgrounds, handed to the stylesheet as CSS variables
const B = S.bg;
const vars = {
  'circle1': B.circle(11), 'circle2': B.circle(12), 'circle3': B.circle(13), 'lineH': B.lineH(3), 'lineH2': B.lineH(5, S.C.graf, 1.5),
  'lineV': B.lineV(4), 'swoosh': B.swoosh(5), 'squiggle': B.squiggle(6), 'box': B.box(8), 'arrow': B.arrow(9), 'dot': B.dot(10), 'tape': B.tape(), 'under1': B.under(14), 'penV': B.penV(15),
};
const css = '<link rel="stylesheet" href="style.css"><style>:root{' + Object.entries(vars).map(([k, v]) => `--bg-${k}:${v}`).join(';') + '}</style>';
const wrap = (body, extra = '') => `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>${TITLE}</title>${css}${extra}</head><body>${body}</body></html>`;

const parts = fs.readdirSync(path.join(dir, 'parts')).filter(f => f.endsWith('.html')).sort();
const cover = parts.filter(f => f.startsWith('00'));
const body = parts.filter(f => !f.startsWith('00'));
// which exercises light each brain area: read every exercise id followed by its mini map
const exByArea = {};
for (const f of parts) {
  const t = fs.readFileSync(path.join(dir, 'parts', f), 'utf8');
  for (const m of t.matchAll(/class="ex-id">E(\d+)<\/span>[\s\S]*?<!--MINI:([\d,\s]+)-->/g))
    for (const a of m[2].split(',').map(x => +x.trim())) (exByArea[a] = exByArea[a] || []).push(+m[1]);
}
const exrefs = a => { const l = [...new Set(exByArea[a] || [])].sort((x, y) => x - y); return l.length ? 'Exercícios: ' + l.map(n => 'E' + n).join(', ') : 'Sem exercício próprio: trabalha em segundo plano'; };
// typographic quotes in text only (never inside tags, <style> or <svg>)
const AREA = { 1: 'olhos', 2: 'tálamo', 3: 'córtex visual', 4: 'campos oculares', 5: 'tronco encefálico', 6: 'forma da palavra', 7: 'giro angular', 8: 'giro supramarginal',
  9: 'Wernicke', 10: 'Broca', 11: 'central de significados', 12: 'pré-frontal', 13: 'cingulado anterior', 14: 'hipocampo', 15: 'amígdala', 16: 'cerebelo' };
const curly = html => html.split(/(<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>|<!--[\s\S]*?-->|<[^>]+>)/).map((seg, i) => i % 2 ? seg :
  seg.replace(/(^|[\s(\[\u00a0/])"/g, '$1\u201C').replace(/"/g, '\u201D').replace(/'/g, '\u2019')).join('');
const miniWithKey = l => bm.mini(l) + '<div class="mini-key">' + String(l).split(',').map(x => +x.trim()).filter(Boolean)
  .map(n => `<span><span class="ref on">${n}</span> ${AREA[n]}</span>`).join('') + '</div>';
const epi = n => { const e = EPI[n]; if (!e) throw new Error('missing epigraph ' + n); return curly(`<blockquote class="epi"><p>${e[0]}</p><span class="who">${e[1]}</span></blockquote>`); };
// chapters that have an illustrated cover (capas/prontas/*capNN*): the cover carries the number and title,
// so the opening page hides them (the TOC marker inside the h1 stays, at 1pt white)
const capDir = path.join(dir, 'capas', 'prontas');
const covered = new Set((fs.existsSync(capDir) ? fs.readdirSync(capDir) : []).map(f => (f.match(/cap(\d\d)/) || [])[1]).filter(Boolean).map(Number));
const read = f => curly(fs.readFileSync(path.join(dir, 'parts', f), 'utf8'))
  .replace(/<section class="ch-open">(\s*<div class="cnum">Cap\u00edtulo (\d+)<\/div>)/g, (m, inner, n) => covered.has(+n) ? `<section class="ch-open has-cover">${inner}` : m)
  // the sticky note floats, so it must come before the exercise text (done before MINI adds its own divs)
  .replace(/<div class="ex-main">([\s\S]*?)<\/div>(\s*)<div class="ex-side">([\s\S]*?)<\/div>/g, (m, main, sp, side) => `<div class="ex-side">${side}</div>${sp}<div class="ex-main">${main}</div>`)
  .replace(/<!--EPI:(\d+)-->/g, (m, n) => epi(+n))
  .replace(/<!--BRAINMAP-->/g, () => bm.full())
  .replace(/<!--MINI:([\d,\s]+)-->/g, (m, l) => miniWithKey(l))
  .replace(/<!--HYPNOGRAM-->/g, () => '<div class="draw">' + D.hypnogram() + '</div>')
  .replace(/<!--DRAW:(\w+)(?::(\w+))?-->/g, (m, n, cls) => { const fn = D[n] || CC[n]; if (!fn) throw new Error('missing drawing ' + n); return `<div class="draw${cls ? ' ' + cls : ''}">${fn()}</div>`; })
  .replace(/<!--CYCLE-->/g, () => D.cycle())
  .replace(/<!--COVERMAP-->/g, () => bm.cover())
  .replace(/<!--PLATE-->/g, () => bm.plate())
  .replace(/<!--EXREFS:(\d+)-->/g, (m, a) => exrefs(+a))
  .replace(/<span class="g (\w+)">([\s\S]*?)<\/span>/g, (m, k, t) => `<span class="g ${k}">${S.meter(k)}${t}</span>`)
  .replace(/<p class="lesson">([\s\S]*?)<\/p>/g, (m, t) => `<p class="lesson"><span class="hl">${t}</span></p>`)
  .replace(/class="ref( on)?"/g, () => `class="ref r${1 + (refN++ % 3)}"`)
  // doodles: the paragraph that holds one becomes unbreakable, and the anchor becomes the floating drawing
  .replace(/<(p|li|td|dd)(\s[^>]*)?>(?=(?:(?!<\/\1>)[\s\S])*?<span class="dda")/g, (m, t, a) => `<${t}${a || ''} data-cg>`)
  .replace(/<div class="ttl">(?=<span class="dda")/g, '<div class="ttl" data-cg>')
  .replace(/<span class="dda" data-d="(\w+)" data-s="(\w+)"><\/span>/g, (m, d, s) => {
    if (!DD[d]) throw new Error('missing doodle ' + d);
    return `<span class="dd dd-${s[0]}${s.includes('s') ? ' dd-s' : ''}${s.includes('i') ? ' dd-i' : ''}${s.includes('n') ? ' dd-n' : ''}${CC[d] ? ' dd-w' : ''}">${DD[d]()}</span>`;
  });
let refN = 0;
fs.writeFileSync(path.join(dir, 'cover.html'), wrap(cover.map(read).join('\n'), '<style>@page{size:A4;margin:0}</style>'));
fs.writeFileSync(path.join(dir, 'book.html'), wrap(body.map(read).join('\n')));

const f64 = fs.readFileSync(path.join(dir, 'fonts2', 'literata-latin-400-italic.woff2')).toString('base64');
const footer = `<style>@font-face{font-family:LitF;src:url(data:font/woff2;base64,${f64})}</style><div style="width:100%;font-family:LitF,serif;font-style:italic;font-size:8.6pt;color:#8A8480;padding:0 36mm;display:flex;justify-content:space-between"><span>${TITLE}</span><span class="pageNumber"></span></div>`;
const pdfOpts = file => ({ path: file, format: 'A4', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true, headerTemplate: '<div></div>', footerTemplate: footer });

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.join(dir, 'cover.html'), { waitUntil: 'networkidle' });
  await p.pdf({ path: path.join(dir, 'cover.pdf'), format: 'A4', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  const coverPages = Number(execFileSync('python3', ['-c', 'import sys;from pypdf import PdfReader;print(len(PdfReader(sys.argv[1]).pages))', path.join(dir, 'cover.pdf')]).toString());
  await p.goto('file://' + path.join(dir, 'book.html'), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(wrapPanels);
  const kinds = await p.evaluate(drawArrows);
  await p.pdf(pdfOpts(path.join(dir, 'body.pdf')));
  const map = JSON.parse(execFileSync('python3', ['-c', `
import sys, json, re
from pypdf import PdfReader
r = PdfReader(sys.argv[1]); out = {}
for i, pg in enumerate(r.pages):
    for m in re.findall(r'@@(P\\w+)@@', pg.extract_text() or ''):
        out.setdefault(m, []).append(i + 1)
bad = {k: v for k, v in out.items() if len(v) != 1}
if bad: print('WARNING markers on more than one page:', bad, file=sys.stderr)
print(json.dumps({k: v[0] for k, v in out.items()}))
`, path.join(dir, 'body.pdf')]).toString());
  console.log('toc', JSON.stringify(map), 'cover pages', coverPages);
  console.log('arrows', kinds.length, JSON.stringify(kinds.reduce((o, k) => (k = k.split(':')[0], o[k] = (o[k] || 0) + 1, o), {})));
  console.log('arrow words', kinds.filter(k => !k.startsWith('beside')).join(' | '));
  let html = fs.readFileSync(path.join(dir, 'book.html'), 'utf8');
  html = html.replace(/<span class="tp" data-p="(P\w+)"><\/span>/g, (m, k) => `<span class="tp">${map[k] || ''}</span>`);
  html = html.replace(/<span class="pm">@@P\w+@@<\/span>/g, ''); // markers only needed for the first pass
  fs.writeFileSync(path.join(dir, 'book.html'), html);
  await p.goto('file://' + path.join(dir, 'book.html'), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(wrapPanels);
  await p.evaluate(drawArrows);
  await p.pdf(pdfOpts(path.join(dir, 'body.pdf')));
  await b.close();
  // Chapter covers (capas/prontas/*capNN*.jpg, 3:4 images made in Gemini) go in as unnumbered full-bleed
  // plates right before the chapter's first page, so the printed page numbers and the TOC stay as they are.
  execFileSync('python3', ['-c', `
from pypdf import PdfReader, PdfWriter
from PIL import Image
import sys, os, re, io, json
cover, body, capdir, tocmap = sys.argv[1], sys.argv[2], sys.argv[3], json.loads(sys.argv[4])
plates = {}
for f in sorted(os.listdir(capdir)) if os.path.isdir(capdir) else []:
    m = re.search(r'cap(\\d\\d)', f)
    if not m or not f.lower().endswith(('.jpg', '.jpeg', '.png')): continue
    im = Image.open(os.path.join(capdir, f)).convert('RGB')
    W, H = im.size
    if W / H > 210 / 297:  # wider than A4: crop the sides evenly
        w2 = round(H * 210 / 297); x = (W - w2) // 2; im = im.crop((x, 0, x + w2, H))
    else:                   # taller than A4: crop top and bottom evenly
        h2 = round(W * 297 / 210); y = (H - h2) // 2; im = im.crop((0, y, W, y + h2))
    # Gemini sometimes paints a warm grey paper: push the paper (border strips) to the book's white.
    import numpy as np
    a = np.asarray(im).astype(np.float32); b = max(8, a.shape[1] // 30)
    edge = np.concatenate([a[:b].reshape(-1, 3), a[-b:].reshape(-1, 3), a[:, :b].reshape(-1, 3), a[:, -b:].reshape(-1, 3)])
    wp = np.percentile(edge, 20, axis=0)
    if wp.min() < 254: im = Image.fromarray(np.clip(a * (255.0 / np.maximum(wp, 200)), 0, 255).astype(np.uint8))
    buf = io.BytesIO(); im.save(buf, 'PDF', resolution=im.size[0] / (210 / 25.4), quality=92)
    page_no = tocmap.get('P%d' % int(m.group(1)))
    if page_no: plates[page_no] = PdfReader(io.BytesIO(buf.getvalue())).pages[0]
w = PdfWriter()
for pg in PdfReader(cover).pages: w.add_page(pg)
for i, pg in enumerate(PdfReader(body).pages, 1):
    if i in plates: w.add_page(plates[i])
    w.add_page(pg)
print(len(plates), 'chapter covers')
w.add_metadata({'/Title': '${TITLE}: como ler mais rápido e lembrar do que leu', '/Author': 'Daniel', '/Subject': 'Metaleitura, neuroaprendizagem e o subconsciente na leitura'})
w.write(sys.argv[-1])
print(len(w.pages), 'pages')
`, path.join(dir, 'cover.pdf'), path.join(dir, 'body.pdf'), path.join(dir, 'capas', 'prontas'), JSON.stringify(map), out], { stdio: 'inherit' });
})();
