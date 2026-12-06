// Brain map built on the real Gray's Anatomy plate (fig. 728, lobes colored),
// the same image Daniel sent, redrawn in the "pencil and highlighter" look:
// graphite outlines, colored-pencil hatching on the lobes (rough.js), blue-pen numbers.
// full()  -> big plate with all 16 numbered areas, eye, visual pathway and deep structures
// mini(list) -> small sketch for the sticky notes: outlines only, the listed areas shaded in blue pen
// cover() -> the journey of a word, for the cover
const fs = require('fs');
const path = require('path');
const S = require('./sketch.js');
const { gen, C, P, pencil } = S;

const base = fs.readFileSync(path.join(__dirname, 'img', 'gray728-lobos-pt.svg'), 'latin1')
  .replace(/^<\?xml[^>]*>\s*/, '');
let inner = base.slice(base.indexOf('>', base.indexOf('<svg')) + 1, base.lastIndexOf('</svg>'))
  .replace(/<text[\s\S]*?<\/text>/g, '')
  .replace('stroke:#000;stroke-width:2', `stroke:${C.graf};stroke-width:1.9`)
  .replace('.fil6{fill:#000}', `.fil6{fill:${C.graf}}`);

// lobe fills -> light tint + colored-pencil hatching
// frontal light blue, temporal deeper blue, parietal light red, occipital deeper red (no yellow, as Daniel asked)
const PENCIL = { '#b4d8ec': ['#DDE8F5', '#6E95C9', -50], '#b6cf9d': ['#BCD1EC', '#3F67A8', 40], '#fcfb98': ['#F8DCD7', '#DB7B6E', -50], '#f7a6b6': ['#F0B5AC', '#B8463A', 40] };
let seed = 40;
const colored = inner.replace(/<path fill="(#[0-9a-f]{6})" d="([^"]+)"\/>/g, (m, col, d) => {
  const p = PENCIL[col]; if (!p) return m;
  const hatch = gen.path(d, { stroke: 'none', fill: p[1], fillStyle: 'hachure', hachureAngle: p[2], hachureGap: 6.5, fillWeight: 1.5, roughness: 1.2, seed: seed++ });
  return `<path fill="${p[0]}" d="${d}"/>` + P(hatch, 'opacity=".75"');
});
// outlines only (for the sticky notes)
const bare = inner.replace(/<path fill="#[0-9a-f]{6}" d="[^"]+"\/>/g, '').replace('.fil2{fill:#fff}', '.fil2{fill:none}');

// marker positions in the plate's own coordinates (viewBox 0 0 1024 732)
const P0 = {
  1: [212, 640], 2: [600, 402], 3: [948, 446], 4: [382, 176], 5: [598, 668], 6: [826, 494],
  7: [790, 300], 8: [632, 288], 9: [706, 384], 10: [322, 352], 11: [318, 566], 12: [196, 224],
  13: [300, 262], 14: [600, 536], 15: [446, 548], 16: [742, 612],
};
// deep structures (seen "through" the cortex): dashed outlines
const DEEP = { 2: { rx: 44, ry: 26 }, 13: { rx: 70, ry: 22, rot: -12 }, 14: { rx: 74, ry: 20, rot: -6 }, 15: { rx: 24, ry: 20 } };

const eye = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
  ${P(gen.path('M-46 0 Q0 -30 46 0 Q0 30 -46 0 Z', pencil({ fill: '#fff', fillStyle: 'solid', strokeWidth: 2.4, seed: 3 })))}
  ${P(gen.circle(0, 0, 30, pencil({ stroke: C.graf, strokeWidth: 2, fill: C.pen, fillStyle: 'hachure', hachureGap: 3.2, fillWeight: 1.4, seed: 4 })))}
  <circle r="6" fill="${C.ink}"/><circle cx="-4" cy="-5" r="3" fill="#fff"/></g>`;

const marker = (n, o = {}) => {
  const [x, y] = P0[n];
  const r = o.r || 19;
  return `<g transform="translate(${x},${y})">${P(gen.circle(0, 0, r * 2, pencil({ stroke: C.pen, strokeWidth: 2.4, roughness: 1.3, fill: '#fff', fillStyle: 'solid', seed: 60 + n })))}
    <text text-anchor="middle" dy="0.34em" font-family="Caveat" font-weight="700" font-size="${o.fs || 30}" fill="${C.pen}">${n}</text></g>`;
};
const deep = (n, o = {}) => {
  const [x, y] = P0[n]; const d = DEEP[n];
  return `<g transform="rotate(${d.rot || 0} ${x} ${y})">${P(gen.ellipse(x, y, d.rx * 2, d.ry * 2, pencil({ stroke: o.stroke || C.graf, strokeWidth: 2.2, roughness: 1.2, seed: 80 + n,
    fill: o.fill, fillStyle: o.fill ? 'hachure' : undefined, hachureGap: 5, fillWeight: 1.6 })), 'stroke-dasharray="9 7"')}</g>`;
};
const dashed = (d, color = C.pen, w = 3.4) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-dasharray="2 9" stroke-linecap="round"/>`;

function full() {
  const pathway = dashed('M258 640 C 420 660, 520 560, 562 430') + dashed('M646 404 C 760 400, 860 420, 922 440');
  const deeps = Object.keys(DEEP).map(n => deep(+n)).join('');
  const marks = Object.keys(P0).map(n => marker(+n)).join('');
  let s = 90;
  const lab = (t, tx, ty, anchor, lx, ly, x1, y1) => P(gen.line(x1, y1, lx, ly, pencil({ strokeWidth: 1.6, seed: s++ })))
    + `<circle cx="${x1}" cy="${y1}" r="4.5" fill="${C.graf}"/>` + S.text(tx, ty, t, { size: 38, fill: C.graf, anchor });
  const labels = lab('Lobo frontal', -40, 50, 'start', 60, 62, 150, 150)
    + lab('Lobo parietal', 700, -24, 'middle', 698, -10, 690, 92)
    + lab('Lobo occipital', 1124, 252, 'end', 1040, 264, 952, 330)
    + lab('Lobo temporal', 300, 790, 'middle', 312, 758, 395, 590)
    + lab('Cerebelo', 1124, 690, 'end', 1006, 682, 872, 602)
    + lab('Tronco encefálico', 830, 790, 'middle', 800, 758, 652, 702);
  return `<svg class="brain-full" viewBox="-70 -60 1200 860" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mapa do cérebro com as 16 áreas da leitura">
    ${colored}${pathway}${deeps}${eye(150, 640)}${marks}${labels}</svg>`;
}

function mini(list) {
  const on = [...new Set(String(list).split(',').map(s => +s.trim()).filter(Boolean))];
  const blobs = on.map(n => {
    const [x, y] = P0[n];
    if (DEEP[n]) return deep(n, { stroke: C.pen, fill: C.pen });
    return P(gen.circle(x, y, 120, pencil({ stroke: 'none', fill: C.pen, fillStyle: 'hachure', hachureGap: 9, fillWeight: 2.6, roughness: 1.6, seed: 120 + n })), 'opacity=".55"');
  }).join('');
  const marks = on.map(n => marker(n, { r: 40, fs: 62 })).join('');
  const eyeMark = on.includes(1) ? eye(150, 640, 1.3) : '';
  return `<svg class="brain-mini" viewBox="20 20 990 712" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Áreas ${on.join(', ')}">
    <g opacity=".7">${bare}</g>${blobs}${eyeMark}${marks}</svg>`;
}

// cover: the plate with the journey of a word, eye -> thalamus -> visual cortex -> word form area -> hippocampus
function cover() {
  const stops = [2, 3, 6, 14];
  const d = 'M196 640 C 380 660, 540 520, 600 402 C 700 330, 900 360, 948 446 C 930 480, 880 494, 826 494 C 760 500, 680 540, 600 536';
  const dots = stops.map((n, i) => { const [x, y] = P0[n]; return P(gen.circle(x, y, 30, pencil({ stroke: C.pen, strokeWidth: 3, fill: '#fff', fillStyle: 'solid', seed: 140 + i })))
    + `<circle cx="${x}" cy="${y}" r="6" fill="${C.pen}"/>`; }).join('');
  return `<svg class="brain-cover" viewBox="20 20 990 712" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="O caminho de uma palavra, do olho à memória">
    ${colored}${dashed(d, C.pen, 5.5)}${eye(150, 640, 1.1)}${dots}</svg>`;
}

// plain plate in colored pencil, no numbers (part IV opener)
function plate() {
  return `<svg class="brain-plate" viewBox="20 20 990 712" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="O cérebro com os lobos coloridos, da Anatomia de Gray">${colored}</svg>`;
}

module.exports = { full, mini, cover, plate, P: P0 };
