// Drawing kit for the concept sketches: the same pencil hand as doodles.js (rough.js, fixed
// seeds, one stroke weight), plus reusable pieces (figure, head, brain, book, memory ball,
// arrow, label) so each concept can be composed in a few lines.
// Colours: graphite outline, blue pen, red pencil, light hatching. No yellow.
const S = require('./sketch.js');
const { gen, C, P, pencil, text: T } = S;

let SEED = 9000;
const W = 1.7;
const pc = (o = {}) => pencil({ seed: SEED++, strokeWidth: W, roughness: 1.05, bowing: 0.9, ...o });
const PEN = { stroke: C.pen }, RED = { stroke: C.red };
const L = (x1, y1, x2, y2, o) => P(gen.line(x1, y1, x2, y2, pc(o)));
const Cv = (pts, o) => P(gen.curve(pts, pc(o)));
const Ci = (x, y, d, o) => P(gen.circle(x, y, d, pc(o)));
const E = (x, y, w, h, o) => P(gen.ellipse(x, y, w, h, pc(o)));
const R = (x, y, w, h, o) => P(gen.rectangle(x, y, w, h, pc(o)));
const Pl = (pts, o) => P(gen.linearPath(pts, pc(o)));
const Pg = (pts, o) => P(gen.polygon(pts, pc(o)));
const Pa = (d, o) => P(gen.path(d, pc(o)));
const hatch = (color, gap = 4.2, angle = -41) => ({ fill: color, fillStyle: 'hachure', hachureGap: gap, fillWeight: 1.1, hachureAngle: angle });
const HB = hatch(C.azul), HR = hatch('#E39A90'), HG = hatch('#9C9893', 4.8);
const SOLID = c => ({ stroke: c, fill: c, fillStyle: 'solid' });
const WHITE = { fill: '#fff', fillStyle: 'solid' };
const fillOnly = o => ({ stroke: 'none', ...o });
const svg = (inner, label, w = 200, h = 150) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${inner}</svg>`;

// ---- small marks ----
const head = (x, y, ang, o = {}) => {
  const a1 = ang + Math.PI * 0.8, a2 = ang - Math.PI * 0.8, l = o.len || 9;
  return Pl([[x + l * Math.cos(a1), y + l * Math.sin(a1)], [x, y], [x + l * Math.cos(a2), y + l * Math.sin(a2)]], { roughness: 0.6, ...o });
};
// curved arrow through points, head at the last one
const arr = (pts, o = {}) => {
  const n = pts.length, [x1, y1] = pts[n - 1], [x0, y0] = pts[n - 2];
  return (n === 2 ? L(x0, y0, x1, y1, { ...PEN, strokeWidth: 1.5, ...o }) : Cv(pts, { ...PEN, strokeWidth: 1.5, ...o }))
    + head(x1, y1, Math.atan2(y1 - y0, x1 - x0), { ...PEN, strokeWidth: 1.5, ...o });
};
const lbl = (x, y, t, o = {}) => T(x, y, t, { size: 17, anchor: 'middle', fill: C.pen, ...o });
const box = (x, y, w, h, t, o = {}) => R(x, y, w, h, { strokeWidth: 1.6, ...WHITE, stroke: o.c || C.graf }) + (t ? lbl(x + w / 2, y + h / 2 + 5.5, t, { size: o.size || 16, fill: o.fill || C.ink }) : '');
const check = (x, y, s = 1, o = {}) => Pl([[x - 7 * s, y], [x - 2 * s, y + 6 * s], [x + 9 * s, y - 8 * s]], { ...PEN, strokeWidth: 2.2, ...o });
const cross = (x, y, s = 1, o = {}) => L(x - 7 * s, y - 7 * s, x + 7 * s, y + 7 * s, { ...RED, strokeWidth: 2.4, ...o }) + L(x + 7 * s, y - 7 * s, x - 7 * s, y + 7 * s, { ...RED, strokeWidth: 2.4, ...o });
const qm = (x, y, s = 1, o = {}) => Pa(`M${x - 7 * s} ${y - 8 * s} Q${x - 7 * s} ${y - 17 * s} ${x} ${y - 17 * s} Q${x + 8 * s} ${y - 17 * s} ${x + 8 * s} ${y - 9 * s} Q${x + 8 * s} ${y - 3 * s} ${x} ${y} L${x} ${y + 5 * s}`, { ...RED, strokeWidth: 2.2, ...o })
  + Ci(x, y + 11 * s, 3.4 * s, { ...SOLID(o.stroke || C.red) });
const zzz = (x, y, s = 1, o = {}) => lbl(x, y, 'z', { size: 14 * s, ...o }) + lbl(x + 9 * s, y - 9 * s, 'z', { size: 17 * s, ...o }) + lbl(x + 20 * s, y - 20 * s, 'Z', { size: 20 * s, ...o });
const rays = (x, y, r1, r2, n = 7, from = -170, to = -10, o = {}) => Array.from({ length: n }, (_, i) => {
  const a = (from + (to - from) * i / (n - 1)) * Math.PI / 180;
  return L(x + r1 * Math.cos(a), y + r1 * Math.sin(a), x + r2 * Math.cos(a), y + r2 * Math.sin(a), { ...RED, strokeWidth: 1.4, ...o });
}).join('');

// ---- objects ----
// stick figure; (x, y) = between the feet; about 62 * s tall
const fig = (x, y, s = 1, pose = 'stand', o = {}) => {
  const k = v => v * s, st = { strokeWidth: 1.8, ...o };
  const hy = y - k(54), neck = y - k(46), hip = y - k(22);
  let out = Ci(x, hy, k(15), { ...st, ...WHITE });
  out += L(x, neck, x, hip, st);
  const legs = pose === 'walk' ? [[x - k(10), y], [x + k(11), y]] : pose === 'sit' ? null : [[x - k(7), y], [x + k(7), y]];
  if (legs) out += Pl([legs[0], [x, hip], legs[1]], st);
  else out += Pl([[x, hip], [x + k(14), hip], [x + k(14), y]], st);
  const sh = y - k(41);
  const arms = {
    stand: [[x - k(10), y - k(28)], [x + k(10), y - k(28)]],
    walk: [[x - k(12), y - k(30)], [x + k(12), y - k(32)]],
    sit: [[x + k(12), y - k(32)], [x + k(14), y - k(30)]],
    read: [[x + k(12), y - k(34)], [x + k(14), y - k(34)]],
    think: [[x - k(10), y - k(28)], [x + k(6), hy + k(6)]],
    point: [[x - k(10), y - k(28)], [x + k(20), y - k(46)]],
    cheer: [[x - k(13), y - k(60)], [x + k(13), y - k(60)]],
    shrug: [[x - k(14), y - k(44)], [x + k(14), y - k(44)]],
  }[pose] || [[x - k(10), y - k(28)], [x + k(10), y - k(28)]];
  out += Pl([arms[0], [x, sh], arms[1]], st);
  if (pose === 'read') out += Pg([[x + k(10), y - k(40)], [x + k(22), y - k(43)], [x + k(22), y - k(30)], [x + k(10), y - k(27)]], { ...PEN, ...HB, strokeWidth: 1.4 });
  return out;
};
// head in profile, facing right; (x, y) = bottom of the neck, about 80 * s tall
const headP = (x, y, s = 1, o = {}) => {
  const k = v => v * s, X = v => x + k(v), Y = v => y + k(v);
  return Pa(`M${X(0)} ${Y(0)} L${X(0)} ${Y(-14)} Q${X(-17)} ${Y(-22)} ${X(-17)} ${Y(-44)} Q${X(-17)} ${Y(-80)} ${X(18)} ${Y(-82)} Q${X(52)} ${Y(-82)} ${X(56)} ${Y(-52)} L${X(63)} ${Y(-40)} L${X(57)} ${Y(-37)} Q${X(59)} ${Y(-28)} ${X(54)} ${Y(-23)} Q${X(48)} ${Y(-18)} ${X(38)} ${Y(-20)} L${X(37)} ${Y(0)}`, { strokeWidth: 1.8, ...(o.fill ? o.fill : {}), ...o.st });
};
// brain seen from the side (front to the right), (x, y) = centre, w = width
const brain = (x, y, w = 60, o = {}) => {
  const h = w * 0.68, k = v => v * w / 60;
  return Pa(`M${x - k(28)} ${y + k(4)} Q${x - k(32)} ${y - k(16)} ${x - k(14)} ${y - k(20)} Q${x} ${y - k(27)} ${x + k(14)} ${y - k(21)} Q${x + k(30)} ${y - k(16)} ${x + k(29)} ${y + k(2)} Q${x + k(28)} ${y + k(12)} ${x + k(16)} ${y + k(13)} Q${x + k(4)} ${y + k(18)} ${x - k(8)} ${y + k(14)} Q${x - k(26)} ${y + k(15)} ${x - k(28)} ${y + k(4)} Z`, { strokeWidth: 1.6, ...(o.h || HR), ...o.st })
    + Cv([[x - k(16), y - k(8)], [x - k(8), y - k(14)], [x - k(2), y - k(6)], [x + k(6), y - k(14)], [x + k(16), y - k(8)]], { strokeWidth: 1.1 })
    + Cv([[x - k(18), y + k(4)], [x - k(8), y], [x + k(2), y + k(6)], [x + k(14), y + k(2)]], { strokeWidth: 1.1 })
    + Pa(`M${x - k(6)} ${y + k(15)} Q${x - k(2)} ${y + k(24)} ${x + k(6)} ${y + k(24)}`, { strokeWidth: 1.3 })
    + (o.cereb ? '' : Pa(`M${x - k(22)} ${y + k(10)} Q${x - k(24)} ${y + k(20)} ${x - k(12)} ${y + k(19)}`, { strokeWidth: 1.2 }));
};
const bookC = (x, y, w = 34, h = 44, o = {}) => R(x, y, w, h, { ...(o.h || HB), strokeWidth: 1.6 }) + L(x + 5, y, x + 5, y + h, { strokeWidth: 1.1 }) + (o.t ? lbl(x + w / 2 + 2, y + h / 2 + 5, o.t, { size: o.size || 14, fill: C.ink }) : '');
// open book, (x, y) = top of the spine, w = full width
const bookO = (x, y, w = 70, o = {}) => {
  const h = w * 0.55, hw = w / 2;
  return Pa(`M${x} ${y + 4} Q${x - hw / 2} ${y - 4} ${x - hw} ${y + 2} L${x - hw} ${y + h} Q${x - hw / 2} ${y + h - 6} ${x} ${y + h + 2} Z`, { strokeWidth: 1.5, ...WHITE })
    + Pa(`M${x} ${y + 4} Q${x + hw / 2} ${y - 4} ${x + hw} ${y + 2} L${x + hw} ${y + h} Q${x + hw / 2} ${y + h - 6} ${x} ${y + h + 2} Z`, { strokeWidth: 1.5, ...WHITE })
    + (o.lines === false ? '' : [0.3, 0.5, 0.7].map(f => Cv([[x - hw + 6, y + h * f], [x - hw / 2, y + h * f - 3], [x - 5, y + h * f + 1]], { stroke: '#9C9893', strokeWidth: 1 })
      + Cv([[x + 5, y + h * f + 1], [x + hw / 2, y + h * f - 3], [x + hw - 6, y + h * f]], { stroke: '#9C9893', strokeWidth: 1 })).join(''));
};
// memory ball (glass marble with a highlight)
const orb = (x, y, d = 18, o = {}) => Ci(x, y, d, { strokeWidth: 1.4, ...(o.h || HB), ...o.st }) + Cv([[x - d * 0.28, y - d * 0.08], [x - d * 0.2, y - d * 0.26], [x - d * 0.02, y - d * 0.32]], { stroke: '#fff', strokeWidth: 2, roughness: 0.3 });
const eye = (x, y, w = 40, o = {}) => Pa(`M${x - w / 2} ${y} Q${x} ${y - w * 0.42} ${x + w / 2} ${y} Q${x} ${y + w * 0.42} ${x - w / 2} ${y} Z`, { strokeWidth: 1.6 }) + Ci(x, y, w * 0.34, { ...PEN, ...HB }) + Ci(x, y, w * 0.12, SOLID(C.ink));
const bulb = (x, y, s = 1, o = {}) => Pa(`M${x - 8 * s} ${y + 10 * s} Q${x - 16 * s} ${y} ${x - 14 * s} ${y - 8 * s} Q${x - 12 * s} ${y - 20 * s} ${x} ${y - 20 * s} Q${x + 12 * s} ${y - 20 * s} ${x + 14 * s} ${y - 8 * s} Q${x + 16 * s} ${y} ${x + 8 * s} ${y + 10 * s} Z`, { strokeWidth: 1.6, ...(o.off ? WHITE : hatch('#E39A90', 3.6)) })
  + R(x - 7 * s, y + 10 * s, 14 * s, 7 * s, { strokeWidth: 1.2, ...HG }) + (o.off ? '' : rays(x, y - 6 * s, 20 * s, 28 * s, 5, -160, -20));
const clock = (x, y, d = 34, h1 = -90, h2 = 0, o = {}) => {
  const r = d / 2, a = v => v * Math.PI / 180;
  return Ci(x, y, d, { strokeWidth: 1.6, ...WHITE, ...o.st }) + L(x, y, x + r * 0.55 * Math.cos(a(h1)), y + r * 0.55 * Math.sin(a(h1)), { ...PEN, strokeWidth: 2 })
    + L(x, y, x + r * 0.8 * Math.cos(a(h2)), y + r * 0.8 * Math.sin(a(h2)), { ...PEN, strokeWidth: 1.6 }) + Ci(x, y, 3, SOLID(C.ink));
};
const moon = (x, y, r = 12, o = {}) => Pa(`M${x + r * 0.3} ${y - r} Q${x - r * 1.2} ${y - r * 0.7} ${x - r * 0.6} ${y + r * 0.6} Q${x} ${y + r * 1.2} ${x + r} ${y + r * 0.4} Q${x - r * 0.3} ${y + r * 0.1} ${x + r * 0.3} ${y - r} Z`, { ...PEN, ...HB, strokeWidth: 1.4 });
const sun = (x, y, r = 10) => Ci(x, y, r * 2, { ...RED, ...HR, strokeWidth: 1.4 }) + rays(x, y, r + 3, r + 9, 8, 0, 315);
// bed with someone asleep; (x, y) = floor level at the head end, w = length
const bed = (x, y, w = 110, o = {}) => R(x, y - 30, 6, 30, { strokeWidth: 1.5 }) + R(x + 6, y - 16, w - 6, 8, { strokeWidth: 1.4, ...HG })
  + L(x + w - 2, y - 8, x + w - 2, y, { strokeWidth: 1.4 }) + E(x + 18, y - 21, 22, 9, { strokeWidth: 1.2, ...WHITE })
  + Ci(x + 20, y - 30, 15, { strokeWidth: 1.6, ...WHITE }) + Pa(`M${x + 28} ${y - 18} Q${x + w / 2} ${y - 34} ${x + w - 6} ${y - 18}`, { strokeWidth: 1.5, ...HB })
  + (o.zzz === false ? '' : zzz(x + 34, y - 40, 0.9));
const phone = (x, y, s = 1, o = {}) => R(x, y, 22 * s, 40 * s, { strokeWidth: 1.5 }) + R(x + 3 * s, y + 5 * s, 16 * s, 27 * s, { ...HB, strokeWidth: 1 }) + Ci(x + 11 * s, y + 36 * s, 3 * s, { strokeWidth: 1 });
const card = (x, y, w = 46, h = 30, o = {}) => R(x, y, w, h, { strokeWidth: 1.4, ...WHITE, ...(o.st || {}) }) + L(x, y + 8, x + w, y + 8, { ...RED, strokeWidth: 1 })
  + (o.t ? lbl(x + w / 2, y + h / 2 + 8, o.t, { size: o.size || 15, fill: C.ink }) : [16, 23].filter(v => v < h - 2).map(v => L(x + 5, y + v, x + w - 5, y + v, { stroke: '#9C9893', strokeWidth: 0.9 })).join(''));
const thought = (x, y, w, h, o = {}) => E(x, y, w, h, { strokeWidth: 1.4, ...WHITE, ...(o.h || {}) }) + Ci(x - w * 0.28, y + h * 0.62, 7, { strokeWidth: 1.2 }) + Ci(x - w * 0.36, y + h * 0.82, 4, { strokeWidth: 1.1 });
const speech = (x, y, w, h, o = {}) => Pa(`M${x} ${y} L${x + w} ${y} L${x + w} ${y + h} L${x + w * 0.35} ${y + h} L${x + w * 0.18} ${y + h + 11} L${x + w * 0.2} ${y + h} L${x} ${y + h} Z`, { strokeWidth: 1.4, ...WHITE, ...(o.h || {}) });
const drawer = (x, y, w = 60, h = 28, o = {}) => R(x, y, w, h, { strokeWidth: 1.6, ...(o.h || HG) }) + R(x + w / 2 - 9, y + h / 2 - 3, 18, 6, { strokeWidth: 1.3, ...WHITE });
const wave = (x, y, w, amp = 6, n = 4, o = {}) => Cv(Array.from({ length: n * 4 + 1 }, (_, i) => [x + w * i / (n * 4), y + amp * Math.sin(i * Math.PI / 2)]), { ...PEN, strokeWidth: 1.5, ...o });
const gear = (x, y, r = 14, o = {}) => Pg(Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8, rr = i % 2 ? r : r * 1.3; return [x + rr * Math.cos(a), y + rr * Math.sin(a)]; }), { strokeWidth: 1.4, ...(o.h || HG) }) + Ci(x, y, r * 0.7, { strokeWidth: 1.2, ...WHITE });
const heart = (x, y, s = 1, c = C.red) => Pa(`M${x} ${y + 10 * s} Q${x - 13 * s} ${y + 1 * s} ${x - 11 * s} ${y - 5 * s} Q${x - 9 * s} ${y - 11 * s} ${x - 2 * s} ${y - 8 * s} Q${x} ${y - 6 * s} ${x} ${y - 4 * s} Q${x} ${y - 6 * s} ${x + 2 * s} ${y - 8 * s} Q${x + 9 * s} ${y - 11 * s} ${x + 11 * s} ${y - 5 * s} Q${x + 13 * s} ${y + 1 * s} ${x} ${y + 10 * s} Z`, { ...SOLID(c), strokeWidth: 1 });
const flag = (x, y, s = 1) => L(x, y, x, y - 30 * s, { strokeWidth: 1.6 }) + Pg([[x, y - 30 * s], [x + 16 * s, y - 25 * s], [x, y - 20 * s]], { ...RED, ...HR, strokeWidth: 1.3 });
const cup = (x, y, s = 1) => Pa(`M${x - 11 * s} ${y - 18 * s} L${x + 11 * s} ${y - 18 * s} L${x + 9 * s} ${y} L${x - 9 * s} ${y} Z`, { strokeWidth: 1.5, ...HG }) + Pa(`M${x + 11 * s} ${y - 14 * s} Q${x + 19 * s} ${y - 12 * s} ${x + 10 * s} ${y - 4 * s}`, { strokeWidth: 1.4 })
  + Cv([[x - 4 * s, y - 22 * s], [x - 1 * s, y - 27 * s], [x - 4 * s, y - 32 * s]], { stroke: '#9C9893', strokeWidth: 1.1 }) + Cv([[x + 4 * s, y - 22 * s], [x + 7 * s, y - 27 * s], [x + 4 * s, y - 32 * s]], { stroke: '#9C9893', strokeWidth: 1.1 });
const shelf = (x, y, w = 80, o = {}) => L(x, y, x + w, y, { strokeWidth: 1.8 }) + Array.from({ length: Math.floor(w / 11) }, (_, i) => R(x + 3 + i * 11, y - 26 + (i % 3) * 3, 8, 26 - (i % 3) * 3, { strokeWidth: 1.1, ...(i % 3 === 0 ? HB : i % 3 === 1 ? HG : HR) })).join('');
const dots = (pts, d = 5, c = C.ink) => pts.map(([x, y]) => Ci(x, y, d, SOLID(c))).join('');
const chart = (x, y, w, h, pts, o = {}) => Pl([[x, y - h], [x, y], [x + w, y]], { strokeWidth: 1.5 }) + Cv(pts.map(([a, b]) => [x + a * w, y - b * h]), { ...RED, strokeWidth: 1.9, ...o });

const strip = (x, y, n = 3, fw = 30, fh = 24, o = {}) => R(x, y, n * fw + 8, fh + 12, { strokeWidth: 1.5, ...HG }) + Array.from({ length: n }, (_, i) => R(x + 4 + i * fw, y + 6, fw - 4, fh, { strokeWidth: 1.2, ...WHITE })).join('')
  + (o.t || []).map((t, i) => lbl(x + 4 + i * fw + (fw - 4) / 2, y + 6 + fh / 2 + 5, t, { size: o.size || 14, fill: C.ink })).join('');
const envelope = (x, y, w = 40, h = 26, o = {}) => R(x, y, w, h, { strokeWidth: 1.5, ...WHITE, ...(o.st || {}) }) + Pl([[x, y], [x + w / 2, y + h * 0.55], [x + w, y]], { strokeWidth: 1.3 });
const jar = (x, y, w = 40, h = 60, level = 0.5, o = {}) => Pa(`M${x} ${y + h - (h - 6) * level} L${x + w} ${y + h - (h - 6) * level} L${x + w} ${y + h} L${x} ${y + h} Z`, { stroke: 'none', ...(o.h || HB) })
  + Pa(`M${x} ${y} L${x} ${y + h} L${x + w} ${y + h} L${x + w} ${y}`, { strokeWidth: 1.7 }) + L(x - 3, y, x + w + 3, y, { strokeWidth: 1.4 });
const ear = (x, y, s = 1) => Pa(`M${x - 6 * s} ${y - 18 * s} Q${x + 16 * s} ${y - 24 * s} ${x + 16 * s} ${y} Q${x + 16 * s} ${y + 18 * s} ${x - 2 * s} ${y + 22 * s} Q${x - 8 * s} ${y + 22 * s} ${x - 6 * s} ${y + 14 * s}`, { strokeWidth: 1.7 })
  + Cv([[x, y - 8 * s], [x + 8 * s, y - 6 * s], [x + 6 * s, y + 6 * s], [x, y + 8 * s]], { strokeWidth: 1.2 });
// a line of text drawn as word bars, returns {svg, xs} with word centres
const textLine = (x, y, widths, gap = 5, o = {}) => { let cx = x, s = '', xs = []; widths.forEach(w => { s += L(cx, y, cx + w, y, { stroke: o.c || '#9C9893', strokeWidth: o.w || 4, roughness: 0.5 }); xs.push(cx + w / 2); cx += w + gap; }); return { svg: s, xs }; };
const sertext = (x, y, parts, size = 18, anchor = 'start') => `<text x="${x}" y="${y}" font-family="Literata, Georgia, serif" font-size="${size}" text-anchor="${anchor}">` + parts.map(([t, c]) => `<tspan fill="${c || C.ink}">${t}</tspan>`).join('') + '</text>';

// dashed group: rough.js drops strokeLineDash, so dash the wrapped paths in SVG
const dash = (s, d = '4 4') => `<g stroke-dasharray="${d}">${s}</g>`;
module.exports = { S, C, T, L, Cv, Ci, E, R, Pl, Pg, Pa, hatch, HB, HR, HG, SOLID, WHITE, fillOnly, PEN, RED, svg,
  head, arr, lbl, box, check, cross, qm, zzz, rays, fig, headP, brain, bookC, bookO, orb, eye, bulb, clock, moon, sun, bed,
  phone, card, thought, speech, drawer, wave, gear, heart, flag, cup, shelf, dots, chart, strip, envelope, jar, ear, textLine, sertext, dash };
