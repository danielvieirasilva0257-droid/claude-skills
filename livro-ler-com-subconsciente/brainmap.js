// Brain map built on the real Gray's Anatomy plate (fig. 728, lobes colored),
// the same image Daniel sent, in vector form with Portuguese labels.
// full()  -> big plate with all 16 numbered areas, eye, visual pathway and deep structures
// mini(list) -> small plate, labels removed, only the listed areas lit
const fs = require('fs');
const path = require('path');

const base = fs.readFileSync(path.join(__dirname, 'img', 'gray728-lobos-pt.svg'), 'latin1')
  .replace(/^<\?xml[^>]*>\s*/, '');
const inner = base.slice(base.indexOf('>', base.indexOf('<svg')) + 1, base.lastIndexOf('</svg>'));
const noText = inner.replace(/<text[\s\S]*?<\/text>/g, '');

// marker positions in the plate's own coordinates (viewBox 0 0 1024 732)
const P = {
  1: [212, 640], 2: [600, 402], 3: [948, 446], 4: [382, 176], 5: [598, 668], 6: [826, 494],
  7: [790, 300], 8: [632, 288], 9: [706, 384], 10: [322, 352], 11: [318, 566], 12: [196, 224],
  13: [300, 262], 14: [600, 536], 15: [446, 548], 16: [742, 612],
};
// deep structures (seen "through" the cortex): dashed outlines
const DEEP = {
  2: { rx: 44, ry: 26 }, 13: { rx: 70, ry: 22, rot: -12 }, 14: { rx: 74, ry: 20, rot: -6 }, 15: { rx: 24, ry: 20 },
};
const INK = '#1D1D1F';
const MARK = '#B3261E';

const eye = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})" fill="none" stroke="${INK}" stroke-width="2.4">
  <path d="M-46 0 Q0 -30 46 0 Q0 30 -46 0 Z" fill="#fff"/>
  <circle r="15" fill="#9FB7C9"/><circle r="7" fill="${INK}" stroke="none"/><circle cx="-4" cy="-5" r="3" fill="#fff" stroke="none"/></g>`;

const marker = (n, opts = {}) => {
  const [x, y] = P[n];
  const r = opts.r || 17;
  const fill = opts.fill || INK;
  return `<g class="mk" data-n="${n}" transform="translate(${x},${y})">
    <circle r="${r + 3}" fill="#fff" opacity=".9"/><circle r="${r}" fill="${fill}"/>
    <text text-anchor="middle" dy="0.36em" font-family="Instrument Sans" font-weight="700" font-size="${opts.fs || 17}" fill="#fff">${n}</text></g>`;
};

const deep = (n, dashed = true, fill = 'rgba(255,255,255,.55)', stroke = INK) => {
  const [x, y] = P[n];
  const d = DEEP[n];
  return `<ellipse cx="${x}" cy="${y}" rx="${d.rx}" ry="${d.ry}" transform="rotate(${d.rot || 0} ${x} ${y})"
    fill="${fill}" stroke="${stroke}" stroke-width="2.4" ${dashed ? 'stroke-dasharray="7 6"' : ''}/>`;
};

function full() {
  const pathway = `<path d="M258 640 C 420 660, 520 560, 562 430" fill="none" stroke="${MARK}" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>
    <path d="M646 404 C 760 400, 860 420, 922 440" fill="none" stroke="${MARK}" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>`;
  const deeps = Object.keys(DEEP).map(n => deep(+n)).join('');
  const marks = Object.keys(P).map(n => marker(+n)).join('');
  // lobe names outside the plate, with thin leader lines (atlas style)
  const lab = (t, tx, ty, anchor, lx, ly, x1, y1) => `<line x1="${x1}" y1="${y1}" x2="${lx}" y2="${ly}" stroke="${INK}" stroke-width="1.6"/>
    <circle cx="${x1}" cy="${y1}" r="4.5" fill="${INK}"/>
    <text x="${tx}" y="${ty}" text-anchor="${anchor}" font-family="Instrument Sans" font-size="26" fill="${INK}">${t}</text>`;
  const labels = lab('Lobo frontal', -40, 50, 'start', 60, 62, 150, 150)
    + lab('Lobo parietal', 700, -24, 'middle', 698, -10, 690, 92)
    + lab('Lobo occipital', 1124, 252, 'end', 1040, 264, 952, 330)
    + lab('Lobo temporal', 300, 784, 'middle', 312, 758, 395, 590)
    + lab('Cerebelo', 1124, 690, 'end', 1006, 682, 872, 602)
    + lab('Tronco encefálico', 830, 784, 'middle', 800, 758, 652, 702);
  return `<svg class="brain-full" viewBox="-70 -50 1200 840" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mapa do cérebro com as 16 áreas da leitura">
    ${noText}${pathway}${deeps}${eye(150, 640)}${marks}${labels}</svg>`;
}

function mini(list) {
  const on = new Set(String(list).split(',').map(s => +s.trim()).filter(Boolean));
  const deeps = [...on].filter(n => DEEP[n]).map(n => deep(n, true, 'rgba(179,38,30,.10)', MARK)).join('');
  const marks = [...on].map(n => marker(n, { r: 42, fs: 46, fill: MARK })).join('');
  const eyeMark = on.has(1) ? eye(150, 640, 1.3) : '';
  return `<svg class="brain-mini" viewBox="20 30 990 700" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Áreas ${[...on].join(', ')}">
    <g opacity=".62">${noText}</g>${deeps}${eyeMark}${marks}</svg>`;
}

// cover: the plate with the journey of a word, eye -> thalamus -> visual cortex -> word form area -> hippocampus
function cover() {
  const stops = [2, 3, 6, 14];
  const d = 'M196 640 C 380 660, 540 520, 600 402 C 700 330, 900 360, 948 446 C 930 480, 880 494, 826 494 C 760 500, 680 540, 600 536';
  const dots = stops.map(n => { const [x, y] = P[n]; return `<circle cx="${x}" cy="${y}" r="13" fill="${MARK}" stroke="#fff" stroke-width="4"/>`; }).join('');
  return `<svg class="brain-cover" viewBox="20 30 990 700" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="O caminho de uma palavra, do olho à memória">
    ${noText}<path d="${d}" fill="none" stroke="${MARK}" stroke-width="5" stroke-dasharray="3 11" stroke-linecap="round"/>${eye(150, 640, 1.1)}${dots}</svg>`;
}

module.exports = { full, mini, cover, P };
