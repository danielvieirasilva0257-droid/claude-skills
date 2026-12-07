// Hand-drawn pieces for the "Lápis e marca-texto" theme, made with rough.js (MIT).
// Everything is deterministic (fixed seeds), so the book looks the same on every build.
const rough = require('./rough.cjs.js');
const gen = rough.generator();

const C = {
  // palette asked by Daniel: red, blue, black and white
  ink: '#1F1D1C',     // text (black)
  graf: '#3F3D3B',    // pencil (graphite)
  pen: '#2747A0',     // blue ballpoint: handwritten notes, numbers
  // no yellow anywhere (Daniel, 06/12/2026): key sentences get a red pen underline
  red: '#C83A2E',     // red pencil: notebook margin line, "mito", "prejudicial", warnings
  azul: '#A9C3E6', azulClaro: '#E3EDF9', vermelhoClaro: '#F6D3CE',
};
const HAND = "Caveat, 'Comic Sans MS', cursive";
const SERIF = 'Literata, Georgia, serif';

const pencil = (o = {}) => ({ stroke: C.graf, strokeWidth: 1.3, roughness: 1, bowing: 1, seed: 7, ...o });

// drawable -> SVG <path> elements
function P(drawable, extra = '') {
  return gen.toPaths(drawable).map(p => {
    const fill = p.fill && p.fill !== 'none' ? p.fill : 'none';
    return `<path d="${p.d}" stroke="${p.stroke}" stroke-width="${p.strokeWidth}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  }).join('');
}
const svg = (w, h, inner, attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" ${attrs}>${inner}</svg>`;
const url = s => `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(s)}")`;
const text = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-family="${o.serif ? SERIF : HAND}" font-size="${o.size || 22}" fill="${o.fill || C.pen}" text-anchor="${o.anchor || 'start'}"${o.weight ? ` font-weight="${o.weight}"` : ''}${o.italic ? ' font-style="italic"' : ''}${o.rot ? ` transform="rotate(${o.rot} ${x} ${y})"` : ''}>${t}</text>`;

// ---------- backgrounds for CSS (data URLs) ----------
const bg = {
  // hand-drawn circle around a number
  circle: seed => url(svg(44, 44, P(gen.ellipse(22, 22, 38, 36, pencil({ stroke: C.pen, strokeWidth: 1.6, roughness: 1.4, seed }))))),
  // long horizontal pencil line, stretched to any width
  lineH: (seed = 3, stroke = C.graf, w = 1.1) => url(svg(600, 8, P(gen.line(2, 4, 598, 4, pencil({ stroke, strokeWidth: w, roughness: 1.6, bowing: 0.6, seed })), 'vector-effect="non-scaling-stroke"'), 'preserveAspectRatio="none"')),
  lineV: (seed = 4) => url(svg(8, 600, P(gen.line(4, 2, 4, 598, pencil({ strokeWidth: 1.2, roughness: 1.6, bowing: 0.6, seed })), 'vector-effect="non-scaling-stroke"'), 'preserveAspectRatio="none"')),
  // short underline swoosh under titles
  swoosh: (seed = 5) => url(svg(240, 16, P(gen.curve([[4, 11], [60, 7], [130, 9], [236, 4]], pencil({ stroke: C.pen, strokeWidth: 2, roughness: 0.8, seed }))))),
  // separator between exercises: a small wave
  squiggle: (seed = 6) => url(svg(160, 18, P(gen.curve([[6, 9], [26, 3], [46, 13], [66, 4], [86, 14], [106, 4], [126, 13], [154, 7]], pencil({ strokeWidth: 1.3, roughness: 0.9, seed }))))),
  box: (seed = 8) => url(svg(30, 30, P(gen.rectangle(4, 4, 22, 22, pencil({ strokeWidth: 1.4, roughness: 1.3, seed }))))),
  // little curved arrow for margin notes, pointing left
  arrow: (seed = 9) => url(svg(70, 40, P(gen.curve([[66, 8], [44, 6], [22, 16], [8, 32]], pencil({ stroke: C.pen, strokeWidth: 1.5, roughness: 0.7, seed })))
    + P(gen.linearPath([[4, 22], [8, 33], [19, 29]], pencil({ stroke: C.pen, strokeWidth: 1.5, roughness: 0.6, seed: seed + 1 }))))),
  // pen underline for key sentences: two quick passes, slightly uneven, stretched per line
  under: (seed = 14) => url(svg(600, 14, P(gen.curve([[3, 8], [150, 6], [320, 8.5], [470, 6.5], [597, 7]], pencil({ stroke: C.red, strokeWidth: 2.2, roughness: 1.3, bowing: 0.8, seed })), 'vector-effect="non-scaling-stroke"')
    + P(gen.curve([[12, 10.5], [200, 9], [380, 10.8], [590, 9.4]], pencil({ stroke: C.red, strokeWidth: 1.2, roughness: 1.2, seed: seed + 1 })), 'vector-effect="non-scaling-stroke" opacity=".7"'), 'preserveAspectRatio="none"')),
  // blue pen mark in the margin: the author talking to the reader
  penV: (seed = 15) => url(svg(10, 600, P(gen.curve([[6, 4], [4.2, 160], [5.4, 310], [3.8, 460], [5.2, 596]], pencil({ stroke: C.pen, strokeWidth: 2, roughness: 1.1, bowing: 0.5, seed })), 'vector-effect="non-scaling-stroke"'), 'preserveAspectRatio="none"')),
  dot: (seed = 10) => url(svg(24, 24, P(gen.circle(12, 12, 15, pencil({ strokeWidth: 1.4, fill: '#fff', fillStyle: 'solid', seed }))))),
  tape: () => url(svg(120, 34, `<path d="M3 5 L117 2 L114 31 L6 33 Z" fill="#D9DCE0" fill-opacity=".8"/>`)),
};

// ---------- evidence meter (inline SVG) ----------
// four small pencil circles; filled ones are hatched in blue pen
function meter(kind) {
  const n = { forte: 4, moderada: 3, fraca: 2, contest: 0, mito: 0, prejud: 0 }[kind] ?? 0;
  let inner = '';
  for (let i = 0; i < 4; i++) {
    const on = i < n;
    inner += P(gen.circle(9 + i * 15, 9, 11, pencil({
      stroke: kind === 'contest' ? C.graf : C.pen, strokeWidth: 1.1, roughness: 1.1, seed: 20 + i,
      fill: on ? C.pen : undefined, fillStyle: 'zigzag', hachureGap: 2.2, fillWeight: 0.9,
    })), kind === 'contest' ? 'stroke-dasharray="2 2"' : '');
  }
  if (kind === 'mito') inner = P(gen.line(3, 15, 60, 3, pencil({ stroke: C.red, strokeWidth: 1.6, seed: 31 }))) + inner;
  if (kind === 'prejud') inner = P(gen.polygon([[9, 2], [17, 16], [1, 16]], pencil({ stroke: C.red, strokeWidth: 1.4, seed: 33 })))
    + `<text x="9" y="14.5" text-anchor="middle" font-family="${SERIF}" font-weight="700" font-size="10" fill="${C.red}">!</text>`;
  const w = kind === 'prejud' ? 19 : 64;
  return svg(w, 18, inner, `class="meter" width="${w / 18 * 1.05}em" height="1.05em" aria-hidden="true"`);
}

module.exports = { gen, C, HAND, SERIF, pencil, P, svg, url, text, bg, meter };
