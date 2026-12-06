// Pencil drawings that explain one idea per chapter (rough.js + Caveat labels).
// Each function returns an <svg> string (or HTML for the reading cycle).
// Placeholders in parts/*.html: <!--DRAW:name--> or <!--DRAW:name:wide-->, <!--CYCLE-->, <!--HYPNOGRAM-->.
const S = require('./sketch.js');
const { gen, C, P, pencil, text: T } = S;

let SEED = 500;
const pc = (o = {}) => pencil({ seed: SEED++, ...o });
const line = (x1, y1, x2, y2, o) => P(gen.line(x1, y1, x2, y2, pc(o)));
const curve = (pts, o) => P(gen.curve(pts, pc(o)));
const circ = (x, y, d, o) => P(gen.circle(x, y, d, pc(o)));
const rect = (x, y, w, h, o) => P(gen.rectangle(x, y, w, h, pc(o)));
const poly = (pts, o) => P(gen.linearPath(pts, pc(o)));
const head = (x, y, ang, o = {}) => { // arrow head at (x,y) pointing to angle (radians)
  const a1 = ang + Math.PI * 0.82, a2 = ang - Math.PI * 0.82, l = o.len || 13;
  return poly([[x + l * Math.cos(a1), y + l * Math.sin(a1)], [x, y], [x + l * Math.cos(a2), y + l * Math.sin(a2)]], { strokeWidth: o.strokeWidth || 1.5, stroke: o.stroke || C.graf, roughness: 0.6 });
};
const arrow = (pts, o = {}) => { // curve through pts with a head at the end
  const n = pts.length, [x1, y1] = pts[n - 2], [x2, y2] = pts[n - 1];
  return (n > 2 ? curve(pts, o) : line(x1, y1, x2, y2, o)) + head(x2, y2, Math.atan2(y2 - y1, x2 - x1), o);
};
const hatch = (x, y, w, h, color, o = {}) => P(gen.rectangle(x, y, w, h, pc({ stroke: 'none', fill: color, fillStyle: 'hachure', hachureGap: o.gap || 5, fillWeight: o.fw || 1.3, hachureAngle: o.angle ?? -41, roughness: 1.1 })), `opacity="${o.op || 0.8}"`);
const svg = (w, h, inner, label) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${inner}</svg>`;
const PEN = { stroke: C.pen };
const cap = t => `<div class="cap">${t}</div>`;

// ---------- chapter 1: the eyes jump ----------
function saccades() {
  const words = ['O', 'cérebro', 'lê', 'aos', 'saltos,', 'de', 'palavra', 'em', 'palavra.'];
  // word widths measured in Chromium for Literata 400 at 35 units, scaled to 33
  const W35 = [26.6, 126, 29.5, 54.5, 107.3, 39.3, 125.7, 51.7, 137.4], k = 33 / 35, sp = 10, y = 190;
  let x = 30; const pos = [];
  let txt = '';
  words.forEach((w, i) => { const wd = W35[i] * k; pos.push([x, wd]); txt += `<text x="${x}" y="${y}" font-family="Literata" font-size="33" fill="${C.ink}">${w}</text>`; x += wd + sp; });
  const fix = [1, 4, 6, 8].map(i => [pos[i][0] + pos[i][1] * 0.42, y + 22]);
  let g = '';
  fix.forEach(([fx, fy], i) => { g += circ(fx, fy, 13, { stroke: C.pen, strokeWidth: 1.6, fill: C.pen, fillStyle: 'solid' }); });
  for (let i = 0; i < fix.length - 1; i++) {
    const [a, b] = [fix[i], fix[i + 1]], mx = (a[0] + b[0]) / 2;
    g += arrow([[a[0], y - 38], [mx, y - 92], [b[0], y - 38]], { stroke: C.graf, strokeWidth: 1.5 });
  }
  // a regression: back from the last word to "saltos"
  const r1 = fix[3], r2 = fix[1];
  g += arrow([[r1[0] - 6, y + 40], [(r1[0] + r2[0]) / 2, y + 96], [r2[0] + 10, y + 42]], { stroke: C.red, strokeWidth: 1.5 });
  const notes = T(fix[0][0] - 40, y + 82, 'fixação: uns 250 ms', { size: 27 }) + arrow([[fix[0][0] - 10, y + 60], [fix[0][0] - 2, y + 36]], { ...PEN, strokeWidth: 1.3 })
    + T((fix[0][0] + fix[1][0]) / 2, y - 112, 'salto: uns 30 ms, às cegas', { size: 27, anchor: 'middle' })
    + T(pos[2][0] + 4, y - 40, 'pula as curtas', { size: 23, fill: C.graf, rot: -8 })
    + T((r1[0] + r2[0]) / 2 + 70, y + 118, 'volta para conferir', { size: 25, fill: C.red, anchor: 'middle' });
  return svg(800, 330, txt + g + notes, 'Os olhos saltam de palavra em palavra') + cap('Ler é uma série de paradas e saltos. Só nas paradas o cérebro enxerga.');
}

// ---------- chapter 3: forgetting curve (Ebbinghaus 1885) ----------
function forgetting() {
  const ox = 110, oy = 300, top = 40;
  const yv = p => oy - (oy - top) * p / 100;
  const pts = [[20, 58, '20 min'], [60, 44, '1 hora'], [1440, 34, '1 dia'], [2880, 28, '2 dias'], [8640, 25, '6 dias'], [44640, 21, '1 mês']];
  const xv = t => 170 + (Math.log10(t) - 1.3) / (4.65 - 1.3) * 560;
  let g = poly([[ox, top - 10], [ox, oy], [770, oy]], { strokeWidth: 1.4 });
  g += T(ox - 12, yv(100) + 8, '100%', { size: 22, fill: C.graf, anchor: 'end' }) + T(ox - 12, yv(50) + 8, '50%', { size: 22, fill: C.graf, anchor: 'end' });
  g += line(ox - 6, yv(50), ox + 6, yv(50), { strokeWidth: 1.2 });
  const cpts = [[ox, yv(100)], [ox + 18, yv(80)], ...pts.map(([t, p]) => [xv(t), yv(p)])];
  g += curve(cpts, { stroke: C.pen, strokeWidth: 2.2, roughness: 0.7 });
  g += pts.map(([t, p, lab]) => circ(xv(t), yv(p), 10, { stroke: C.pen, fill: C.pen, fillStyle: 'solid' })
    + T(xv(t), yv(p) - 16, p + '%', { size: 24, anchor: 'middle' }) + T(xv(t), oy + 30, lab, { size: 22, fill: C.graf, anchor: 'middle' })).join('');
  g += T(ox + 70, yv(100) + 4, 'a queda maior vem nas primeiras horas', { size: 25, fill: C.graf }) + arrow([[ox + 66, yv(100) + 10], [ox + 30, yv(90)]], { strokeWidth: 1.3 });
  g += T(ox - 70, (oy + top) / 2 + 50, 'o que sobrava', { size: 24, fill: C.graf, rot: -90, anchor: 'middle' });
  return svg(800, 345, g, 'Curva do esquecimento de Ebbinghaus') + cap('O que ainda sobrava de listas decoradas por Ebbinghaus, medido pela economia ao reaprender.');
}

// ---------- chapter 4: chunks ----------
function chunks() {
  const groups = [[[0, 0], [22, 8], [10, 26], [30, 30], [-6, 22]], [[0, 0], [24, -6], [18, 18], [40, 14]], [[0, 0], [20, 10], [-4, 24], [16, 30], [36, 26], [30, 4]], [[0, 0], [22, 4], [8, 22], [28, 26]], [[0, 0], [20, -4], [26, 18], [6, 20], [-8, 6], [44, 8]]];
  const centers = [[90, 110], [205, 90], [150, 210], [270, 200], [70, 280]];
  let left = '', right = '';
  let k = 0;
  groups.forEach((gp, gi) => gp.forEach(([dx, dy]) => {
    const r1 = Math.sin(k * 12.9898) * 43758.5453, r2 = Math.sin(k * 78.233) * 12543.123; const sx = 50 + (r1 - Math.floor(r1)) * 300, sy = 60 + (r2 - Math.floor(r2)) * 240; k++;
    left += circ(sx, sy, 16, { fill: C.graf, fillStyle: 'hachure', hachureGap: 3, fillWeight: 1 });
    const [cx, cy] = centers[gi];
    right += circ(430 + cx + dx, cy + dy, 16, { fill: C.graf, fillStyle: 'hachure', hachureGap: 3, fillWeight: 1 });
  }));
  centers.forEach(([cx, cy], gi) => { right += P(gen.ellipse(430 + cx + 16, cy + 13, 104, 82, pc({ stroke: C.pen, strokeWidth: 1.7, roughness: 1.4 }))); });
  const g = left + right + line(400, 40, 400, 320, { strokeWidth: 1, roughness: 2 })
    + T(190, 350, 'o novato vê 25 peças soltas', { size: 28, anchor: 'middle', fill: C.graf })
    + T(610, 350, 'o mestre vê 5 blocos conhecidos', { size: 28, anchor: 'middle' });
  return svg(800, 370, g, 'Peças soltas e blocos') + cap('A mesma posição, duas leituras. Quem conhece o assunto lê em blocos, sem esforço consciente.');
}

// ---------- chapter 5: one night of sleep ----------
function hypnogram() {
  const L = { W: 60, R: 110, N1: 160, N2: 210, N3: 260 };
  const seq = [[0, 'W'], [8, 'N1'], [15, 'N2'], [30, 'N3'], [75, 'N2'], [85, 'R'], [97, 'N2'], [112, 'N3'], [150, 'N2'], [165, 'R'], [187, 'N2'], [207, 'N3'], [226, 'N2'], [252, 'R'], [282, 'N2'], [330, 'R'], [368, 'N2'], [394, 'W'], [399, 'N2'], [420, 'R'], [470, 'W'], [480, 'W']];
  const xv = t => 235 + t * 1.15;
  let g = '';
  // shade deep sleep (blue) and REM (pink)
  for (let i = 0; i < seq.length - 1; i++) {
    const [t, s] = seq[i], t2 = seq[i + 1][0];
    if (s === 'N3') g += hatch(xv(t), L.N3, xv(t2) - xv(t), 30, C.pen, { gap: 4.5, op: 0.55 });
    if (s === 'R') g += hatch(xv(t), L.R - 12, xv(t2) - xv(t), 24, C.red, { gap: 4, op: 0.6, angle: 40 });
  }
  const pts = [];
  seq.forEach(([t, s], i) => { if (i) pts.push([xv(t), L[seq[i - 1][1]]]); pts.push([xv(t), L[s]]); });
  g += poly(pts, { strokeWidth: 1.9, roughness: 0.5, stroke: C.ink });
  const labs = [['acordado', 'W'], ['REM', 'R'], ['beira do sono (N1)', 'N1'], ['sono leve (N2)', 'N2'], ['sono profundo (N3)', 'N3']];
  g += labs.map(([t, k]) => T(222, L[k] + 7, t, { size: 23, fill: C.graf, anchor: 'end' })).join('');
  g += line(235, 300, 790, 300, { strokeWidth: 1.2 });
  for (let h = 0; h <= 8; h++) g += line(xv(h * 60), 296, xv(h * 60), 304, { strokeWidth: 1 }) + T(xv(h * 60), 328, h + 'h', { size: 21, fill: C.graf, anchor: 'middle' });
  g += T(xv(40), 360, 'aqui o hipocampo reprisa o dia', { size: 25 }) + arrow([[xv(52), 340], [xv(52), 296]], { ...PEN, strokeWidth: 1.3 });
  g += T(xv(330), 40, 'perto da manhã, mais REM', { size: 25, fill: C.red, anchor: 'middle' });
  return svg(800, 375, g, 'Uma noite de oito horas');
}

// ---------- chapter 6: Wallas' four stages ----------
function wallas() {
  const xs = [110, 300, 490, 680], y = 120;
  let g = '';
  // preparation: a tangle
  const tangle = []; for (let i = 0; i < 28; i++) { const a = i * 2.3, r = 22 + (i * 37 % 31); tangle.push([xs[0] + r * Math.cos(a), y + r * Math.sin(a) * 0.8]); }
  g += curve(tangle, { strokeWidth: 1.3, roughness: 1.2 });
  // incubation: moon and z's over a calm line
  g += P(gen.path(`M${xs[1] - 14} ${y - 50} a 42 42 0 1 0 40 58 a 32 32 0 1 1 -40 -58 Z`, pc({ strokeWidth: 1.6, fill: C.pen, fillStyle: 'hachure', hachureGap: 4.5 })));
  g += T(xs[1] + 30, y - 28, 'z', { size: 30, fill: C.graf }) + T(xs[1] + 46, y - 50, 'z', { size: 24, fill: C.graf }) + T(xs[1] + 58, y - 66, 'z', { size: 19, fill: C.graf });
  g += curve([[xs[1] - 55, y + 55], [xs[1] - 25, y + 47], [xs[1], y + 55], [xs[1] + 30, y + 47], [xs[1] + 60, y + 55]], { strokeWidth: 1.3 });
  // illumination: a bulb with rays
  g += circ(xs[2], y - 8, 74, { strokeWidth: 1.7, fill: '#fff', fillStyle: 'solid' }) + rect(xs[2] - 16, y + 30, 32, 24, { strokeWidth: 1.5 })
    + line(xs[2] - 16, y + 38, xs[2] + 16, y + 38, { strokeWidth: 1 }) + line(xs[2] - 16, y + 46, xs[2] + 16, y + 46, { strokeWidth: 1 });
  for (let i = 0; i < 7; i++) { const a = Math.PI * (1.08 + i * 0.14); g += line(xs[2] + 50 * Math.cos(a), y - 8 + 50 * Math.sin(a), xs[2] + 68 * Math.cos(a), y - 8 + 68 * Math.sin(a), { strokeWidth: 1.7, stroke: C.red }); }
  // verification: a check in a box
  g += rect(xs[3] - 34, y - 34, 68, 68, { strokeWidth: 1.6 }) + poly([[xs[3] - 20, y], [xs[3] - 4, y + 18], [xs[3] + 26, y - 26]], { stroke: C.pen, strokeWidth: 3.2, roughness: 0.6 });
  for (let i = 0; i < 3; i++) g += arrow([[xs[i] + 62, y + 4], [(xs[i] + xs[i + 1]) / 2, y - 10], [xs[i + 1] - 62, y + 4]], { strokeWidth: 1.4 });
  const lab = ['preparação', 'incubação', 'iluminação', 'verificação'], sub = ['trabalhar no problema', 'afastar-se dele', 'a ideia aparece', 'conferir com calma'];
  g += xs.map((x, i) => T(x, y + 104, lab[i], { size: 31, anchor: 'middle' }) + T(x, y + 132, sub[i], { size: 18, fill: '#5B5653', anchor: 'middle', serif: true, italic: true })).join('');
  return svg(800, 270, g, 'As quatro etapas de Wallas') + cap('Poincaré contou a história em 1908. Graham Wallas deu nome às etapas em 1926.');
}

// ---------- chapter 6: the reading cycle (HTML labels around a drawn circle) ----------
const STEPS = [
  ['Pergunte', 'De 3 a 7 minutos antes: inspecione o texto e escreva 3 perguntas, cada uma com um palpite.', 'E1 a E3'],
  ['Leia na marcha', 'Escolha a velocidade pelo objetivo. Pegue a divagação no ato e veja a cena.', 'E4 a E9'],
  ['Pare e lembre', 'No fim de cada seção, 1 minuto de livro fechado: o que o autor disse?', 'E10'],
  ['Feche e despeje', 'Despejo de 5 a 10 minutos no papel e depois uma pausa sem tela.', 'E11, E18'],
  ['Durma', 'A noite inteira, no horário de sempre. Café cedo, álcool longe.', 'E20, E21'],
  ['Lembre de manhã', 'Antes de abrir qualquer coisa: o que eu lembro de ontem? Depois, as revisões espaçadas.', 'E13, E20'],
];
function cycle() {
  const W = 890, H = 750, cx = 445, cy = 372, R = 185; // 5 units per mm (178 x 150 mm)
  const node = i => { const a = -Math.PI / 2 + i * Math.PI / 3; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; };
  let g = '';
  for (let i = 0; i < 6; i++) {
    const a1 = -Math.PI / 2 + i * Math.PI / 3 + 0.21, a2 = a1 + Math.PI / 3 - 0.42;
    const pts = []; for (let k = 0; k <= 8; k++) { const a = a1 + (a2 - a1) * k / 8; pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
    const [px, py] = pts[7], [qx, qy] = pts[8];
    g += curve(pts, { strokeWidth: 1.6 }) + head(qx, qy, Math.atan2(qy - py, qx - px), { strokeWidth: 1.6 });
  }
  for (let i = 0; i < 6; i++) { const [x, y] = node(i); g += circ(x, y, 66, { stroke: C.pen, strokeWidth: 2, fill: '#fff', fillStyle: 'solid' }) + T(x, y + 13, i + 1, { size: 40, anchor: 'middle', weight: 700 }); }
  g += T(cx, cy - 10, 'uma leitura,', { size: 42, anchor: 'middle' }) + T(cx, cy + 34, 'várias lembranças', { size: 42, anchor: 'middle' });
  g += curve([[cx - 128, cy + 50], [cx - 40, cy + 45], [cx + 60, cy + 49], [cx + 132, cy + 43]], { stroke: C.red, strokeWidth: 2.6, roughness: 0.9 });
  const box = [[52, 4, 'c', 74], [130, 49, 'l', 46], [130, 86, 'l', 46], [52, 121, 'c', 74], [2, 86, 'r', 46], [2, 49, 'r', 46]];
  const labels = STEPS.map(([b, t, e], i) => { const [l, top, al, w] = box[i];
    return `<div class="st" style="left:${l}mm;top:${top}mm;width:${w}mm;text-align:${al === 'r' ? 'right' : al === 'c' ? 'center' : 'left'}"><b>${b}</b>${t}<i>${e}</i></div>`; }).join('');
  return `<div class="cyclewrap">${svg(W, H, g, 'O ciclo de leitura em seis passos')}${labels}</div>`;
}

// ---------- chapter 7: questions are hooks ----------
function hooks() {
  let g = '';
  // an open book on the left
  g += P(gen.polygon([[40, 250], [130, 228], [220, 250], [220, 290], [130, 268], [40, 290]], pc({ strokeWidth: 1.6, fill: '#fff', fillStyle: 'solid' }))) + line(130, 228, 130, 268, { strokeWidth: 1.4 });
  for (let i = 0; i < 3; i++) { g += line(55, 260 + i * 8, 120, 244 + i * 8, { strokeWidth: 0.9 }) + line(140, 244 + i * 8, 205, 260 + i * 8, { strokeWidth: 0.9 }); }
  // rod and three hooks
  g += line(300, 40, 770, 40, { strokeWidth: 2 });
  const hx = [390, 540, 690], caught = ['hipocampo', 'fusos', 'REM'];
  hx.forEach((x, i) => {
    g += line(x, 40, x, 82, { strokeWidth: 1.2 }) + T(x, 168, '?', { size: 120, anchor: 'middle', weight: 700 });
    g += rect(x - 58, 186, 116, 38, { strokeWidth: 1.4, stroke: C.pen, fill: C.azulClaro, fillStyle: 'solid' }) + T(x, 213, caught[i], { size: 22, fill: C.ink, anchor: 'middle', serif: true, italic: true });
  });
  // words flying out of the book; some fall through
  const fly = [['sono', 250, 170], ['tálamo', 270, 120], ['N3', 330, 250]];
  fly.forEach(([w, x, y]) => { g += T(x, y, w, { size: 20, fill: '#8A8480', serif: true, italic: true }); });
  g += arrow([[225, 225], [265, 200], [300, 196]], { strokeWidth: 1.2 });
  const fall = [['detalhes', 470, 300], ['exemplos', 610, 312], ['datas', 740, 296]];
  fall.forEach(([w, x, y]) => { g += T(x, y, w, { size: 20, fill: '#8A8480', serif: true, italic: true, anchor: 'middle' }) + line(x - 4, y - 58, x, y - 26, { strokeWidth: 1, stroke: '#8A8480' }); });
  g += line(300, 330, 790, 330, { strokeWidth: 1.3 }) + T(545, 362, 'o que não casa com nenhuma pergunta passa direto', { size: 25, fill: C.graf, anchor: 'middle' });
  return svg(800, 375, g, 'Perguntas funcionam como ganchos') + cap('Cada pergunta feita antes vira um gancho. O que passa pela página e serve nele fica preso.');
}

// ---------- chapter 8: the gears of reading ----------
function gauge() {
  const cx = 400, cy = 300, R = 240;
  const ang = ppm => Math.PI + (ppm / 700) * Math.PI; // 0 ppm on the left, 700 on the right
  const pt = (ppm, r) => [cx + r * Math.cos(ang(ppm)), cy + r * Math.sin(ang(ppm))];
  let g = '';
  const arcPts = r => { const a = []; for (let p = 0; p <= 700; p += 25) a.push(pt(p, r)); return a; };
  g += curve(arcPts(R), { strokeWidth: 2 }) + curve(arcPts(R - 36), { strokeWidth: 1.1 });
  // the red zone: above ~600 ppm comprehension falls
  const rz = []; for (let p = 600; p <= 700; p += 10) rz.push(pt(p, R - 18));
  g += P(gen.curve(rz, pc({ stroke: C.red, strokeWidth: 26, roughness: 0.6 })), 'opacity=".35"');
  for (let p = 0; p <= 700; p += 100) { const [x1, y1] = pt(p, R - 36), [x2, y2] = pt(p, R - 52), [lx, ly] = pt(p, R - 76); g += line(x1, y1, x2, y2, { strokeWidth: 1.3 }) + T(lx, ly + 7, p, { size: 21, fill: C.graf, anchor: 'middle' }); }
  const gears = [[138, '1ª memorizar'], [200, '2ª aprender'], [300, '3ª entender'], [450, '4ª inspecionar'], [600, '5ª varrer']];
  gears.forEach(([p, lab], i) => {
    const [x, y] = pt(p, R), [lx, ly] = pt(p, R + 40);
    g += circ(x, y, 18, { stroke: C.pen, fill: C.pen, fillStyle: 'solid' });
    g += T(lx, ly + (i === 2 ? -4 : 8), lab, { size: 27, anchor: p < 260 ? 'end' : p > 400 ? 'start' : 'middle' });
  });
  // needle at the average adult
  const [nx, ny] = pt(238, R - 90);
  g += arrow([[cx, cy], [nx, ny]], { stroke: C.ink, strokeWidth: 2.6 }) + circ(cx, cy, 22, { fill: C.ink, fillStyle: 'solid' });
  g += T(cx, cy + 46, 'o adulto médio: 238 palavras por minuto', { size: 24, fill: C.graf, anchor: 'middle' });
  g += T(745, 210, 'aqui a', { size: 22, fill: C.red }) + T(745, 234, 'compreensão', { size: 22, fill: C.red }) + T(745, 258, 'despenca', { size: 22, fill: C.red });
  return svg(820, 360, g, 'As cinco marchas da leitura') + cap('Cinco marchas, cada uma com seu objetivo. Velocidades medidas em inglês.');
}

// ---------- chapter 9: rereading vs. recalling (Roediger & Karpicke, 2006) ----------
function roediger() {
  const ox = 130, oy = 320, yv = p => oy - p * 2.7, X = [270, 640];
  let g = poly([[ox, 40], [ox, oy], [760, oy]], { strokeWidth: 1.4 });
  for (const p of [25, 50, 75, 100]) g += line(ox - 6, yv(p), ox + 6, yv(p), { strokeWidth: 1.1 }) + T(ox - 12, yv(p) + 7, p + '%', { size: 21, fill: C.graf, anchor: 'end' });
  g += line(X[0], yv(81), X[1], yv(40), { strokeWidth: 2, stroke: C.graf }) + line(X[0], yv(75), X[1], yv(61), { strokeWidth: 3, stroke: C.pen });
  g += circ(X[0], yv(81), 13, { fill: C.graf, fillStyle: 'solid' }) + circ(X[1], yv(40), 13, { fill: C.graf, fillStyle: 'solid' })
    + circ(X[0], yv(75), 14, { stroke: C.pen, fill: C.pen, fillStyle: 'solid' }) + circ(X[1], yv(61), 14, { stroke: C.pen, fill: C.pen, fillStyle: 'solid' });
  g += T(X[0] - 18, yv(81) + 4, '81%', { size: 25, fill: C.graf, anchor: 'end' }) + T(X[0] - 18, yv(75) + 16, '75%', { size: 25, anchor: 'end' })
    + T(X[1] + 18, yv(40) + 8, '40%  releu', { size: 28, fill: C.graf }) + T(X[1] + 18, yv(61) + 8, '61%  tentou lembrar', { size: 28 });
  g += T(X[0], oy + 34, '5 minutos depois', { size: 24, fill: C.graf, anchor: 'middle' }) + T(X[1], oy + 34, 'uma semana depois', { size: 24, fill: C.graf, anchor: 'middle' });
  g += T(430, 92, 'as linhas se cruzam', { size: 26, fill: C.red }) + arrow([[424, 96], [370, yv(72) - 14]], { stroke: C.red, strokeWidth: 1.3 });
  return svg(800, 370, g, 'Reler contra tentar lembrar') + cap('Quanto do texto cada grupo lembrava. Reler ganha no curto prazo e perde depois.');
}

// ---------- chapter 10: a memory palace ----------
function palace() {
  let g = '';
  g += rect(100, 40, 600, 290, { strokeWidth: 2.2 });
  g += line(380, 40, 380, 150, { strokeWidth: 2 }) + line(380, 210, 380, 330, { strokeWidth: 2 }) + line(380, 185, 540, 185, { strokeWidth: 2 }) + line(600, 185, 700, 185, { strokeWidth: 2 });
  g += line(170, 330, 230, 330, { stroke: '#fff', strokeWidth: 7, roughness: 0 }); // door gap
  g += T(150, 75, 'sala', { size: 26, fill: C.graf }) + T(410, 75, 'cozinha', { size: 26, fill: C.graf }) + T(410, 225, 'quarto', { size: 26, fill: C.graf });
  g += rect(130, 110, 150, 46, { strokeWidth: 1.3 }) + circ(300, 245, 54, { strokeWidth: 1.3 }) + rect(620, 60, 60, 80, { strokeWidth: 1.3 })
    + rect(440, 100, 80, 40, { strokeWidth: 1.3 }) + rect(560, 225, 120, 85, { strokeWidth: 1.3 }) + rect(560, 225, 34, 85, { strokeWidth: 1 });
  const stops = [[200, 318, 'porta', 22, 8], [205, 185, 'sofá', 22, 30], [300, 280, 'mesa', 26, 30], [600, 160, 'geladeira', -24, 34, 'end'], [520, 270, 'cama', -24, 10, 'end']];
  g += P(gen.curve([[200, 360], ...stops.map(s => [s[0], s[1]])], pc({ stroke: C.pen, strokeWidth: 2.2, roughness: 0.8 })), 'stroke-dasharray="3 9"');
  stops.forEach(([x, y, lab, dx, dy, an], i) => { g += circ(x, y, 34, { stroke: C.pen, strokeWidth: 1.8, fill: '#fff', fillStyle: 'solid' }) + T(x, y + 9, i + 1, { size: 27, anchor: 'middle', weight: 700 }) + T(x + dx, y + dy, lab, { size: 24, anchor: an || 'start' }); });
  return svg(800, 380, g, 'Um palácio da memória') + cap('Um caminho que você conhece de cor, com um lugar para cada ideia.');
}

// ---------- chapter 11: the rose and the deep sleep (Rasch et al., 2007) ----------
function rose() {
  const roseAt = (x, y, s = 1) => {
    const sp = []; for (let i = 0; i < 26; i++) { const a = i * 0.62, r = (3 + i * 1.15) * s; sp.push([x + r * Math.cos(a), y + r * Math.sin(a)]); }
    return curve(sp, { stroke: C.red, strokeWidth: 1.6 }) + line(x, y + 30 * s, x + 4 * s, y + 80 * s, { stroke: C.graf, strokeWidth: 1.6 })
      + P(gen.ellipse(x + 18 * s, y + 58 * s, 26 * s, 12 * s, pc({ stroke: C.graf, fill: C.graf, fillStyle: 'hachure', hachureGap: 3 })));
  };
  let g = '';
  // 1: studying with the scent
  g += P(gen.polygon([[40, 230], [120, 212], [200, 230], [200, 262], [120, 244], [40, 262]], pc({ strokeWidth: 1.5 }))) + line(120, 212, 120, 244, { strokeWidth: 1.3 }) + roseAt(150, 120);
  g += T(120, 310, 'estudar com', { size: 25, anchor: 'middle' }) + T(120, 338, 'cheiro de rosa', { size: 25, anchor: 'middle' });
  // 2: the same scent in deep sleep
  g += rect(300, 200, 190, 50, { strokeWidth: 1.6 }) + rect(300, 186, 52, 24, { strokeWidth: 1.3 }) + circ(330, 172, 34, { strokeWidth: 1.5 })
    + P(gen.path('M372 120 q 60 -6 110 0', pc({ strokeWidth: 1.3 }))) + T(360, 150, 'z', { size: 24, fill: C.graf }) + T(374, 132, 'z', { size: 18, fill: C.graf })
    + P(gen.path('M450 40 a 26 26 0 1 0 22 40 a 20 20 0 1 1 -22 -40 Z', pc({ strokeWidth: 1.4, fill: C.pen, fillStyle: 'hachure', hachureGap: 3.5 })))
    + roseAt(470, 150, 0.6) + line(300, 250, 300, 268, { strokeWidth: 1.4 }) + line(490, 250, 490, 268, { strokeWidth: 1.4 });
  g += T(395, 310, 'o mesmo cheiro', { size: 25, anchor: 'middle' }) + T(395, 338, 'no sono profundo', { size: 25, anchor: 'middle' });
  // 3: the result
  g += line(580, 262, 760, 262, { strokeWidth: 1.4 }) + rect(600, 262 - 97 * 1.9, 56, 97 * 1.9, { stroke: C.pen, fill: C.pen, fillStyle: 'hachure', hachureGap: 4.5 })
    + rect(684, 262 - 85 * 1.9, 56, 85 * 1.9, { fill: C.graf, fillStyle: 'hachure', hachureGap: 4.5 });
  g += T(628, 262 - 97 * 1.9 - 10, '97%', { size: 25, anchor: 'middle' }) + T(712, 262 - 85 * 1.9 - 10, '85%', { size: 25, fill: C.graf, anchor: 'middle' });
  g += T(628, 290, 'com', { size: 22, anchor: 'middle' }) + T(712, 290, 'sem', { size: 22, fill: C.graf, anchor: 'middle' }) + T(670, 338, 'lembraram depois', { size: 25, anchor: 'middle' });
  g += arrow([[215, 200], [255, 196], [285, 205]], { strokeWidth: 1.3 }) + arrow([[505, 205], [540, 198], [570, 206]], { strokeWidth: 1.3 });
  return svg(800, 355, g, 'O cheiro de rosa no sono profundo') + cap('Rasch e colegas, 2007: a pista no sono profundo reativou a lembrança do que foi estudado.');
}

// ---------- chapter 12: there is no shortcut ----------
function shortcut() {
  let g = '';
  // the long road
  const road = [[70, 330], [210, 300], [300, 230], [250, 160], [360, 110], [520, 130], [620, 80], [730, 60]];
  g += curve(road.map(([x, y]) => [x, y - 14]), { strokeWidth: 1.6 }) + curve(road.map(([x, y]) => [x, y + 14]), { strokeWidth: 1.6 });
  g += P(gen.curve(road, pc({ stroke: C.graf, strokeWidth: 1.1 })), 'stroke-dasharray="8 10"');
  const stops = [[300, 230, 'perguntar'], [250, 160, 'ler'], [360, 110, 'lembrar'], [520, 130, 'dormir']];
  stops.forEach(([x, y, t], i) => { g += circ(x, y, 16, { stroke: C.pen, fill: C.pen, fillStyle: 'solid' }) + T(x + [18, -18, -6, 6][i], y + [6, 6, -24, 40][i], t, { size: 24, anchor: ['start', 'end', 'middle', 'middle'][i] }); });
  // the flag
  g += line(735, 62, 735, -2, { strokeWidth: 1.8 }) + P(gen.polygon([[735, 0], [790, 14], [735, 30]], pc({ stroke: C.red, fill: C.red, fillStyle: 'hachure', hachureGap: 3.5 })));
  g += T(640, 30, 'lembrar de verdade', { size: 25, anchor: 'end' });
  // the shortcut to a cliff
  g += line(150, 318, 180, 270, { strokeWidth: 1.5 }) + rect(150, 236, 86, 30, { strokeWidth: 1.4, fill: '#fff', fillStyle: 'solid' }) + T(193, 258, 'atalho', { size: 23, fill: C.red, anchor: 'middle' });
  g += line(210, 318, 520, 330, { strokeWidth: 1.4, stroke: C.red }) + line(210, 346, 520, 346, { strokeWidth: 1.4, stroke: C.red });
  g += poly([[520, 330], [528, 360], [516, 392], [530, 420]], { strokeWidth: 1.6 }) + T(560, 404, 'precipício', { size: 21, fill: C.graf });
  const fake = [['áudio subliminar', 660, 236], ['aprender dormindo', 660, 276], ['ondas alfa', 660, 316], ['1.000 ppm', 660, 356]];
  fake.forEach(([t, x, y]) => { g += T(x, y, t, { size: 22, fill: '#8A8480', anchor: 'middle' }) + line(x - t.length * 5, y - 7, x + t.length * 5, y - 7, { stroke: C.red, strokeWidth: 1.4 }); });
  g += T(60, 372, 'você', { size: 25, fill: C.graf });
  return svg(800, 430, g, 'O caminho e o atalho') + cap('O caminho longo chega. O atalho vendido como subconsciente termina no precipício.');
}

// ---------- chapter 13: how long a habit takes (Lally et al., 2010) ----------
function habitcurve() {
  const ox = 100, oy = 300, xv = d => ox + d * 4.4, yv = a => oy - a * 230;
  let g = poly([[ox, 50], [ox, oy], [ox + 150 * 4.4 + 20, oy]], { strokeWidth: 1.4 });
  const pts = []; for (let d = 0; d <= 150; d += 5) pts.push([xv(d), yv(0.95 * (1 - Math.exp(-d / 24)) - (d > 36 && d < 46 ? 0.04 : 0))]);
  g += curve(pts, { stroke: C.pen, strokeWidth: 2.4, roughness: 0.6 });
  for (const d of [0, 30, 60, 90, 120, 150]) g += line(xv(d), oy - 5, xv(d), oy + 5, { strokeWidth: 1.1 }) + T(xv(d), oy + 30, d, { size: 21, fill: C.graf, anchor: 'middle' });
  g += T(xv(150) + 10, oy + 30, 'dias', { size: 21, fill: C.graf });
  g += T(ox - 14, yv(0.95) + 8, 'automático', { size: 22, fill: C.graf, anchor: 'end' }) + T(ox - 14, oy - 4, 'esforço', { size: 22, fill: C.graf, anchor: 'end' });
  g += P(gen.line(xv(21), oy, xv(21), yv(0.56), pc({ stroke: C.red, strokeWidth: 1.4 })), 'stroke-dasharray="6 6"') + T(xv(21) - 6, yv(0.62), '21 dias?', { size: 25, fill: C.red, anchor: 'middle' })
    + line(xv(21) - 46, yv(0.62) - 8, xv(21) + 34, yv(0.62) - 8, { stroke: C.red, strokeWidth: 1.5 });
  g += P(gen.line(xv(66), oy, xv(66), yv(0.88), pc({ stroke: C.pen, strokeWidth: 1.4 })), 'stroke-dasharray="6 6"') + circ(xv(66), yv(0.885), 22, { stroke: C.pen, strokeWidth: 2 })
    + T(xv(66) + 18, yv(0.88) + 52, '66 dias, em média', { size: 27 }) + T(xv(66) + 18, yv(0.88) + 80, '(de 18 a 254)', { size: 22, fill: C.graf });
  g += T(xv(41), yv(0.62) + 70, 'falhar um dia não zera', { size: 22, fill: C.graf, anchor: 'middle' }) + arrow([[xv(41), yv(0.62) + 50], [xv(41), yv(0.74) + 6]], { strokeWidth: 1.2 });
  return svg(800, 345, g, 'Quanto tempo um hábito leva') + cap('Lally e colegas, 2010: o automatismo sobe depressa no começo e se estabiliza perto de dois meses.');
}

// ---------- chapter 14: one day, three moves ----------
function dayarc() {
  const cx = 400, cy = 300, R = 290, K = 0.82;
  const pt = a => [cx + R * Math.cos(a), cy - R * K * Math.sin(a)];
  const arc = []; for (let i = 0; i <= 24; i++) arc.push(pt(Math.PI - i * Math.PI / 24));
  let g = curve(arc, { strokeWidth: 1.6 });
  const [sx, sy] = pt(Math.PI), [mx, my] = pt(0);
  g += circ(sx, sy + 26, 40, { stroke: C.red, strokeWidth: 1.6, fill: C.red, fillStyle: 'hachure', hachureGap: 3.5 });
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g += line(sx + 27 * Math.cos(a), sy + 26 + 27 * Math.sin(a), sx + 38 * Math.cos(a), sy + 26 + 38 * Math.sin(a), { stroke: C.red, strokeWidth: 1.4 }); }
  g += P(gen.path(`M${mx - 4} ${my} a 26 26 0 1 0 22 40 a 20 20 0 1 1 -22 -40 Z`, pc({ strokeWidth: 1.4, fill: C.pen, fillStyle: 'hachure', hachureGap: 3.5 })));
  g += T(sx, sy + 86, 'manhã', { size: 24, fill: C.graf, anchor: 'middle' }) + T(mx + 6, my + 86, 'noite', { size: 24, fill: C.graf, anchor: 'middle' });
  const stops = [[Math.PI * 0.76, 'antes de ler:', '3 perguntas com palpite'], [Math.PI * 0.5, 'ao fechar o livro:', 'lembrar antes de olhar'], [Math.PI * 0.24, 'à noite:', 'dormir no horário']];
  stops.forEach(([a, t1, t2], i) => { const [x, y] = pt(a); g += circ(x, y, 46, { stroke: C.pen, strokeWidth: 2, fill: '#fff', fillStyle: 'solid' }) + T(x, y + 11, i + 1, { size: 32, anchor: 'middle', weight: 700 })
    + T(x, y + 62, t1, { size: 24, fill: C.graf, anchor: 'middle' }) + T(x, y + 90, t2, { size: 26, anchor: 'middle' }); });
  return svg(800, 400, g, 'Um dia com três movimentos') + cap('Se for fazer só três coisas, são estas. O resto do livro afina cada uma.');
}

module.exports = { saccades, forgetting, chunks, hypnogram, wallas, cycle, hooks, gauge, roediger, palace, rose, shortcut, habitcurve, dayarc };
