// Small pencil doodles that sit beside the text, each one tied to a word by a pen arrow.
// Same hand as the rest of the book: rough.js (fixed seeds), graphite outline, blue pen and
// a few red pencil accents, light pencil hatching. No yellow.
// Each doodle is drawn in a 160 x 160 box (svg-creation skill: viewBox fitted to the subject,
// one stroke weight for the family, round caps, primitives before free paths).
const S = require('./sketch.js');
const { gen, C, P, pencil, text: T } = S;

let SEED = 3000;
const W = 1.7; // one stroke weight for the whole family
const pc = (o = {}) => pencil({ seed: SEED++, strokeWidth: W, roughness: 1.05, bowing: 0.9, ...o });
const PEN = { stroke: C.pen };
const RED = { stroke: C.red };
const L = (x1, y1, x2, y2, o) => P(gen.line(x1, y1, x2, y2, pc(o)));
const Cv = (pts, o) => P(gen.curve(pts, pc(o)));
const Ci = (x, y, d, o) => P(gen.circle(x, y, d, pc(o)));
const E = (x, y, w, h, o) => P(gen.ellipse(x, y, w, h, pc(o)));
const R = (x, y, w, h, o) => P(gen.rectangle(x, y, w, h, pc(o)));
const Pl = (pts, o) => P(gen.linearPath(pts, pc(o)));
const Pg = (pts, o) => P(gen.polygon(pts, pc(o)));
const Pa = (d, o) => P(gen.path(d, pc(o)));
// light pencil hatching (blue, red or graphite), drawn under the outline
const hatch = (color, gap = 4.2, angle = -41) => ({ fill: color, fillStyle: 'hachure', hachureGap: gap, fillWeight: 1.1, hachureAngle: angle });
const HB = hatch(C.azul), HR = hatch('#E39A90'), HG = hatch('#9C9893', 4.8);
const fillOnly = (o) => ({ stroke: 'none', ...o });
const head = (x, y, ang, o = {}) => {
  const a1 = ang + Math.PI * 0.8, a2 = ang - Math.PI * 0.8, l = o.len || 11;
  return Pl([[x + l * Math.cos(a1), y + l * Math.sin(a1)], [x, y], [x + l * Math.cos(a2), y + l * Math.sin(a2)]], { roughness: 0.6, ...o });
};
const hand = (x, y, t, o = {}) => T(x, y, t, { size: 21, anchor: 'middle', ...o });
const svg = (inner, label, w = 160, h = 160) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${inner}</svg>`;

const D = {
  // what is hidden: the tip above the water, the mass below
  iceberg: () => svg(
    Pg([[46, 66], [36, 98], [48, 132], [82, 150], [118, 134], [128, 100], [114, 66]], { ...PEN, ...HB })
    + Pg([[58, 64], [70, 36], [80, 46], [92, 26], [104, 64]], { strokeWidth: W })
    + Cv([[6, 64], [40, 60], [80, 66], [120, 60], [154, 64]], PEN) + Cv([[18, 76], [30, 73], [42, 76]], PEN) + Cv([[128, 80], [140, 77], [150, 80]], PEN),
    'Iceberg: a parte escondida é a maior'),

  // the barber's tools
  tesoura: () => svg(
    Pg([[48, 62], [150, 126], [142, 132], [46, 72]], { ...HG }) + Pg([[46, 96], [142, 34], [150, 42], [48, 106]], { ...HG })
    + Ci(32, 56, 34, PEN) + Ci(32, 112, 34, PEN) + Ci(96, 84, 7, { ...RED, fill: C.red, fillStyle: 'solid' })
    + R(66, 138, 82, 12, { strokeWidth: 1.5 }) + [74, 82, 90, 98, 106, 114, 122, 130, 138].map(x => L(x, 138, x, 130, { strokeWidth: 1.3 })).join(''),
    'Tesoura e pente de barbeiro'),

  // the bottleneck is not the eyes
  garrafa: () => svg(
    Pa('M54 102 L106 102 L106 146 L54 146 Z', fillOnly(HB))
    + Pa('M70 20 L70 44 Q52 54 52 76 L52 146 Q52 151 57 151 L103 151 Q108 151 108 146 L108 76 Q108 54 90 44 L90 20 Z')
    + R(66, 10, 28, 10, HG) + E(80, 36, 44, 26, { ...RED, roughness: 1.5 })
    + hand(132, 28, 'a', { fill: C.pen }) + hand(144, 52, 'b', { fill: C.pen }) + hand(26, 40, 'c', { fill: C.pen }),
    'O gargalo de uma garrafa'),

  ampulheta: () => svg(
    R(38, 12, 84, 10, HG) + R(38, 138, 84, 10, HG) + L(46, 22, 46, 138) + L(114, 22, 114, 138)
    + Pa('M60 46 Q80 58 100 46 Q94 64 80 74 Q66 64 60 46 Z', fillOnly(HR)) + Pa('M58 136 Q80 104 102 136 Z', fillOnly(HR))
    + Pa('M56 22 Q56 64 80 80 Q56 96 56 138') + Pa('M104 22 Q104 64 80 80 Q104 96 104 138') + L(80, 80, 80, 120, { ...RED, strokeWidth: 1.2 }),
    'Ampulheta'),

  // the eye that jumps back to check
  olho: () => svg(
    Pa('M14 92 Q80 38 146 92 Q80 146 14 92 Z') + Ci(80, 92, 46, { ...PEN, ...HB }) + Ci(80, 92, 16, { stroke: C.ink, fill: C.ink, fillStyle: 'solid' })
    + Cv([[134, 40], [104, 16], [62, 18], [34, 40]], { ...RED, strokeWidth: 1.6 }) + head(34, 40, Math.atan2(22, -28) + 0.2, { ...RED, len: 12 })
    + Cv([[22, 64], [12, 74]], { strokeWidth: 1.3 }) + Cv([[138, 64], [148, 74]], { strokeWidth: 1.3 }),
    'Olho voltando para trás'),

  // Monsieur C. traces the letter with a finger
  dedo: () => svg(
    Pl([[24, 146], [62, 22], [100, 146]], { ...PEN, strokeWidth: 3 }) + L(40, 100, 86, 100, { ...PEN, strokeWidth: 3 })
    + Pl([[62, 30], [70, 56], [78, 82], [84, 102]], { ...RED, strokeWidth: 1.2, roughness: 0.4 })
    + Pa('M160 128 L104 92 Q92 86 89 97 Q88 108 100 112 L152 160', { strokeWidth: 1.8 }) + Pa('M95 91 Q89 95 92 103 Q99 100 95 91 Z', { strokeWidth: 1.2 })
    + Cv([[122, 104], [127, 117]], { strokeWidth: 1.1 }) + Cv([[138, 114], [143, 127]], { strokeWidth: 1.1 }),
    'Dedo contornando a letra A'),

  // two routes from the same post
  placa: () => svg(
    L(80, 30, 80, 152, { strokeWidth: 2.4 }) + Pg([[28, 36], [14, 52], [28, 68], [78, 68], [78, 36]], { ...PEN, ...HB })
    + Pg([[82, 78], [132, 78], [146, 94], [132, 110], [82, 110]], { ...RED, ...HR })
    + hand(50, 60, 'som', { size: 20 }) + hand(112, 101, 'sentido', { size: 19, fill: C.red }) + Cv([[42, 152], [80, 149], [122, 153]]),
    'Placa com duas rotas'),

  // reading is real training
  halter: () => svg(
    L(26, 84, 134, 84, { strokeWidth: 3 }) + R(22, 56, 16, 56, HG) + R(40, 62, 12, 44, HB) + R(122, 56, 16, 56, HG) + R(108, 62, 12, 44, HB)
    + Pa('M60 74 Q70 68 80 74 Q90 68 100 74 L100 82 Q90 76 80 82 Q70 76 60 82 Z', { ...PEN, strokeWidth: 1.4 }),
    'Halter com um livro no meio'),

  // hippocampus means seahorse
  cavalo: () => svg(
    Pa('M72 30 Q90 16 102 30 L128 24 L126 36 L104 42 Q114 58 106 76 Q100 94 106 110 Q114 130 98 142 Q82 150 78 136 Q76 124 90 126 Q98 126 94 114 Q86 98 88 80 Q74 72 72 54 Q68 42 72 30 Z', { ...PEN, ...HB })
    + Ci(88, 32, 7, { stroke: C.ink, fill: C.ink, fillStyle: 'solid' }) + Cv([[74, 50], [64, 58], [70, 70]], { strokeWidth: 1.3 })
    + [56, 70, 84, 98].map((y, i) => L(104 - (i % 2) * 2, y, 114, y + 2, { strokeWidth: 1.1 })).join(''),
    'Cavalo-marinho, o hipocampo'),

  bicicleta: () => svg(
    Ci(40, 112, 58) + Ci(122, 112, 58) + Ci(40, 112, 5) + Ci(122, 112, 5)
    + Pl([[40, 112], [82, 112], [70, 64], [40, 112]], PEN) + Pl([[70, 64], [112, 66], [82, 112]], PEN) + L(112, 66, 122, 112, PEN)
    + L(62, 58, 82, 58, { strokeWidth: 2.4 }) + Pl([[104, 54], [114, 56], [120, 48]], { strokeWidth: 2 }) + Ci(82, 112, 10, RED),
    'Bicicleta'),

  // attention is the gate
  portao: () => svg(
    R(20, 40, 16, 112, HG) + R(124, 40, 16, 112, HG) + Cv([[36, 64], [80, 44], [124, 64]])
    + [48, 60, 72, 88, 100, 112].map(x => L(x, 60 - (x > 50 && x < 110 ? 10 : 2), x, 150, { strokeWidth: 1.4 })).join('') + L(36, 132, 124, 132)
    + Pa('M2 98 L22 98', { ...PEN }) + Cv([[0, 96], [40, 94], [80, 98], [142, 96], [158, 98]], { ...RED, strokeWidth: 1.4 }) + head(158, 98, 0, { ...RED, len: 10 }),
    'Portão aberto'),

  cronometro: () => svg(
    Pa('M80 92 L80 46 A46 46 0 0 1 124 80 Z', fillOnly(HB)) + Ci(80, 94, 98) + R(70, 26, 20, 14, HG) + L(80, 40, 80, 45)
    + L(112, 50, 120, 42, { strokeWidth: 2.4 }) + L(80, 94, 80, 58, { ...RED, strokeWidth: 2 }) + L(80, 94, 102, 104, { strokeWidth: 2 })
    + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return L(80 + 42 * Math.cos(a), 94 + 42 * Math.sin(a), 80 + 47 * Math.cos(a), 94 + 47 * Math.sin(a), { strokeWidth: 1.2 }); }).join(''),
    'Cronômetro'),

  beisebol: () => svg(
    Pa('M22 138 L32 148 L120 70 Q130 58 120 50 Q110 44 100 56 Z', HG) + E(24, 146, 12, 12)
    + Ci(126, 118, 40, PEN) + Cv([[114, 104], [121, 118], [114, 132]], RED) + Cv([[138, 104], [131, 118], [138, 132]], RED),
    'Taco e bola de beisebol'),

  calendario: () => {
    let g = R(20, 34, 120, 112) + R(20, 34, 120, 22, HR) + L(48, 24, 48, 42, { strokeWidth: 2.2 }) + L(112, 24, 112, 42, { strokeWidth: 2.2 });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
      const x = 20 + c * 24, y = 56 + r * 22.5;
      if (c) g += L(x, 56, x, 146, { strokeWidth: 1.1 });
      if (!c && r) g += L(20, y, 140, y, { strokeWidth: 1.1 });
      const n = r * 5 + c;
      if (n < 13) g += L(x + 6, y + 5, x + 18, y + 17, { ...PEN, strokeWidth: 1.6 }) + L(x + 18, y + 5, x + 6, y + 17, { ...PEN, strokeWidth: 1.6 });
      if (n === 13) g += Ci(x + 12, y + 11, 18, RED);
    }
    return svg(g, 'Calendário com os dias marcados');
  },

  // Ebbinghaus-style nonsense syllables
  lista: () => svg(
    Pg([[34, 18], [124, 14], [128, 146], [38, 150]]) + [46, 74, 102, 130].map((y, i) => Cv([[44, y + 6], [86, y + 4], [120, y + 6]], { strokeWidth: 0.9, stroke: '#9C9893' })).join('')
    + hand(70, 46, 'DAX', { size: 24 }) + hand(70, 74, 'BOK', { size: 24 }) + hand(72, 102, 'ZUF', { size: 24 }) + hand(70, 130, 'MIP', { size: 24 })
    + Pl([[100, 40], [106, 48], [118, 30]], RED) + Pl([[100, 68], [106, 76], [118, 58]], RED),
    'Lista de sílabas sem sentido'),

  travesseiro: () => svg(
    Pa('M22 108 Q18 82 38 78 Q80 70 122 78 Q142 82 138 108 Q142 134 122 138 Q80 146 38 138 Q18 134 22 108 Z', { ...HB })
    + Cv([[44, 96], [80, 92], [116, 96]], { strokeWidth: 1.2 }) + Pa('M102 14 A24 24 0 1 0 130 50 A18 18 0 1 1 102 14 Z', { ...RED, ...HR })
    + hand(56, 52, 'z', { size: 26, fill: C.graf }) + hand(72, 36, 'z', { size: 20, fill: C.graf }),
    'Travesseiro e lua'),

  // you can't learn new things in deep sleep
  fones: () => svg(
    Pa('M34 104 Q34 30 80 30 Q126 30 126 104', { strokeWidth: 3 }) + R(22, 94, 22, 44, HG) + R(116, 94, 22, 44, HG)
    + Ci(70, 82, 10, { ...PEN, fill: C.pen, fillStyle: 'solid' }) + L(75, 82, 75, 56, PEN) + Ci(92, 78, 10, { ...PEN, fill: C.pen, fillStyle: 'solid' }) + L(97, 78, 97, 52, PEN) + L(75, 56, 97, 52, { ...PEN, strokeWidth: 2.4 })
    + L(58, 48, 112, 98, { ...RED, strokeWidth: 2.2 }) + L(112, 48, 58, 98, { ...RED, strokeWidth: 2.2 }),
    'Fones de ouvido com uma aula riscada'),

  lampada: () => svg(
    Pa('M80 24 Q114 24 116 58 Q116 78 98 94 L98 110 L62 110 L62 94 Q44 78 44 58 Q46 24 80 24 Z')
    + R(64, 110, 32, 8, HG) + R(66, 118, 28, 8, HG) + R(70, 126, 20, 7, HG) + Pl([[68, 90], [72, 66], [80, 78], [88, 66], [92, 90]], RED)
    + [[80, 2, 80, 14], [124, 16, 132, 8], [36, 16, 28, 8], [138, 58, 150, 58], [22, 58, 10, 58]].map(a => L(...a, PEN)).join(''),
    'Lâmpada acesa'),

  chuveiro: () => svg(
    Pl([[26, 14], [26, 34], [84, 34]], { strokeWidth: 2.2 }) + Pa('M76 34 L108 34 L124 64 L60 64 Z', HG)
    + [[66, 74, 60, 92], [80, 74, 76, 94], [94, 74, 92, 94], [108, 74, 108, 92], [118, 72, 122, 88], [70, 102, 64, 118], [86, 104, 82, 122], [102, 102, 100, 120]].map(a => L(...a, { ...PEN, strokeWidth: 1.4 })).join('')
    + Pa('M90 134 Q90 120 100 120 Q110 120 110 134 Q110 146 100 148 Q90 146 90 134 Z', RED) + L(100, 148, 100, 156, RED),
    'Chuveiro e uma ideia'),

  // Dalí's key falls on the plate
  chave: () => svg(
    E(80, 134, 118, 28) + E(80, 134, 80, 16, { strokeWidth: 1.2 }) + Ci(60, 42, 26, PEN) + L(70, 50, 104, 84, PEN) + Pl([[92, 72], [86, 78]], PEN) + Pl([[100, 80], [94, 86]], PEN)
    + Cv([[30, 70], [34, 90]], { strokeWidth: 1.1 }) + Cv([[42, 66], [46, 84]], { strokeWidth: 1.1 })
    + L(118, 112, 132, 100, RED) + L(124, 122, 142, 116, RED) + L(40, 112, 28, 100, RED),
    'Chave caindo no prato'),

  balanca: () => svg(
    L(80, 30, 80, 140, { strokeWidth: 2.2 }) + Pa('M54 140 L106 140 L98 128 L62 128 Z', HG) + L(26, 42, 134, 42, { strokeWidth: 2.2 }) + Pg([[74, 30], [80, 22], [86, 30]])
    + L(26, 42, 12, 92, { strokeWidth: 1.1 }) + L(26, 42, 40, 92, { strokeWidth: 1.1 }) + L(134, 42, 120, 92, { strokeWidth: 1.1 }) + L(134, 42, 148, 92, { strokeWidth: 1.1 })
    + Pa('M8 92 Q26 110 44 92 Z', { ...PEN, ...HB }) + Pa('M116 92 Q134 110 152 92 Z', { ...RED, ...HR }),
    'Balança'),

  lavadora: () => svg(
    R(28, 18, 104, 128) + L(28, 42, 132, 42) + Ci(46, 30, 10) + Ci(62, 30, 10) + R(96, 25, 26, 10, HB)
    + Ci(80, 94, 72) + Ci(80, 94, 54, { ...PEN, ...HB }) + Cv([[66, 90], [76, 80], [90, 88], [84, 102], [72, 100]], { ...RED, strokeWidth: 1.4 }),
    'Máquina de lavar roupa'),

  // fog that turns into a scene
  nuvem: () => svg(
    Pa('M18 74 Q8 52 30 48 Q36 26 60 32 Q78 18 94 36 Q114 36 110 56 Q122 70 104 78 L28 78 Q14 78 18 74 Z', HG)
    + Cv([[64, 88], [80, 108], [104, 116]], PEN) + head(104, 116, 0.25, PEN)
    + Pa('M112 122 L152 122 L152 132 L112 132 Z', HB) + Pa('M114 132 L150 132 L150 142 L114 142 Z', HR) + Pa('M110 142 L154 142 L154 152 L110 152 Z', HB),
    'Uma névoa que vira cena'),

  livrao: () => svg(
    R(36, 22, 84, 112, HG) + Pa('M36 134 L48 146 L132 146 L132 34 L120 22') + L(120, 134, 132, 146) + [138, 142].map(y => L(52, y, 128, y, { strokeWidth: 0.9 })).join('')
    + R(46, 40, 64, 46, { ...PEN, fill: '#fff', fillStyle: 'solid' }) + hand(78, 60, 'Guerra', { size: 20 }) + hand(78, 80, 'e paz', { size: 20 })
    + hand(80, 112, '20 min?', { size: 20, fill: C.red }),
    'Um livro grosso'),

  cambio: () => svg(
    Ci(56, 46, 34, HG) + L(56, 62, 60, 118, { strokeWidth: 3 }) + Pa('M34 140 Q60 108 86 140 Z', HG)
    + L(108, 22, 108, 62, PEN) + L(130, 22, 130, 62, PEN) + L(152, 22, 152, 62, PEN) + L(108, 42, 152, 42, PEN)
    + hand(108, 18, '1', { size: 16 }) + hand(108, 78, '2', { size: 16 }) + hand(130, 18, '3', { size: 16 }) + hand(130, 78, '4', { size: 16 }) + hand(152, 18, '5', { size: 16, fill: C.red }),
    'Alavanca de câmbio'),

  lapis: () => svg(
    Pg([[16, 30], [112, 22], [118, 146], [22, 152]]) + [48, 66, 84, 102].map(y => Cv([[30, y], [50, y - 4], [70, y + 2], [94, y - 2]], { ...PEN, strokeWidth: 1.3 })).join('')
    + Cv([[30, 120], [50, 116], [62, 120]], { ...PEN, strokeWidth: 1.3 })
    + Pa('M66 126 L132 34 L146 44 L80 136 Z', HB) + Pl([[66, 126], [64, 144], [80, 136]]) + Pa('M132 34 L140 22 L154 32 L146 44 Z', { ...RED, ...HR }),
    'Lápis escrevendo de memória'),

  casa: () => svg(
    Pg([[30, 74], [80, 32], [130, 74]], HR) + R(40, 74, 80, 64) + R(74, 104, 16, 34, HG) + R(50, 86, 16, 16, HB) + R(96, 86, 16, 16, HB)
    + Cv([[82, 140], [74, 150], [50, 152], [24, 156]], { ...PEN, strokeWidth: 1.3 }) + Ci(56, 152, 12, { ...RED, fill: '#fff', fillStyle: 'solid' }) + Ci(24, 154, 12, { ...RED, fill: '#fff', fillStyle: 'solid' }),
    'Casa e um caminho'),

  geladeira: () => svg(
    R(44, 12, 72, 140) + L(44, 58, 116, 58) + L(104, 26, 104, 48, { strokeWidth: 3 }) + L(104, 70, 104, 98, { strokeWidth: 3 })
    + R(56, 26, 22, 20, HB) + Ci(70, 84, 10, { ...RED, fill: C.red, fillStyle: 'solid' }) + Ci(86, 112, 10, { ...PEN, fill: C.pen, fillStyle: 'solid' }) + L(52, 152, 52, 158) + L(108, 152, 108, 158),
    'Geladeira'),

  cartas: () => {
    const star = (x, y, o) => Pg(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 6 : 14; return [x + r * Math.cos(a), y + r * Math.sin(a)]; }), o);
    return svg(R(16, 22, 56, 60, HB) + R(88, 22, 56, 60) + R(16, 92, 56, 60) + R(88, 92, 56, 60, HB)
      + star(116, 52, RED) + star(44, 122, RED) + Cv([[76, 52], [82, 70], [76, 96]], { ...PEN, strokeWidth: 1.2 }), 'Cartas do jogo da memória');
  },

  cartola: () => svg(
    Pa('M50 40 L110 40 L106 118 L54 118 Z', HG) + E(80, 120, 112, 20) + R(54, 98, 52, 10, HR) + L(104, 30, 146, 12, { strokeWidth: 3.2 }) + L(140, 14, 148, 11, { stroke: '#fff', strokeWidth: 3.2 })
    + [[30, 30], [136, 46], [24, 80]].map(([x, y]) => L(x - 6, y, x + 6, y, PEN) + L(x, y - 6, x, y + 6, PEN)).join(''),
    'Cartola de mágico'),

  pendulo: () => svg(
    Cv([[80, 6], [82, 30], [84, 60]], { strokeWidth: 1.2 }) + Ci(84, 96, 64, HB) + Ci(84, 96, 64) + R(78, 58, 12, 8, HG)
    + L(84, 96, 84, 74, RED) + L(84, 96, 100, 104) + Cv([[34, 84], [28, 98], [36, 114]], { strokeWidth: 1.2 }) + Cv([[136, 84], [142, 98], [134, 114]], { strokeWidth: 1.2 })
    + Cv([[22, 78], [14, 98], [24, 122]], { strokeWidth: 1 }) + Cv([[146, 78], [154, 98], [144, 122]], { strokeWidth: 1 }),
    'Relógio de bolso balançando'),

  pizza: () => {
    const a = -Math.PI / 2 + 0.43 * 2 * Math.PI, x = 80 + 58 * Math.cos(a), y = 86 + 58 * Math.sin(a);
    return svg(Pa(`M80 86 L80 28 A58 58 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)} Z`, { ...PEN, ...HB }) + Ci(80, 86, 116) + hand(106, 80, '43%', { size: 24 }), 'Gráfico com 43%');
  },

  xicara: () => svg(
    Pa('M38 62 L122 62 L114 128 Q112 136 102 136 L58 136 Q48 136 46 128 Z', HB) + Pa('M120 76 Q146 76 142 98 Q138 116 114 112') + E(80, 140, 128, 16)
    + [56, 80, 104].map(x => Cv([[x, 50], [x - 6, 38], [x + 4, 26], [x - 2, 14]], { ...RED, strokeWidth: 1.3 })).join(''),
    'Xícara de café'),

  maquina: () => svg(
    R(46, 20, 68, 70, { fill: '#fff', fillStyle: 'solid' }) + [36, 48, 60].map(y => Cv([[54, y], [80, y - 2], [106, y]], { ...PEN, strokeWidth: 1.2 })).join('') + Cv([[54, 72], [70, 71]], { ...PEN, strokeWidth: 1.2 })
    + L(76, 66, 76, 78, { ...RED, strokeWidth: 2.4 }) + L(82, 66, 82, 78, { ...RED, strokeWidth: 2.4 })
    + R(34, 86, 92, 9, HG) + Pa('M22 96 L138 96 L150 146 L10 146 Z', HG)
    + [[30, 108], [46, 108], [62, 108], [78, 108], [94, 108], [110, 108], [126, 108], [26, 124], [42, 124], [58, 124], [74, 124], [90, 124], [106, 124], [122, 124], [138, 124]].map(([x, y]) => Ci(x, y, 9, { strokeWidth: 1.1 })).join(''),
    'Máquina de escrever parada no meio'),

  pegadas: () => {
    // a foot seen from above: sole, heel and five toes, placed along a walk
    const foot = (x, y, r, left) => {
      const m = left ? -1 : 1, sole = `M0 -16 Q${9 * m} -17 ${10 * m} -4 Q${10 * m} 6 ${6 * m} 14 Q${4 * m} 22 0 22 Q${-6 * m} 22 ${-7 * m} 12 Q${-9 * m} 0 ${-8 * m} -8 Q${-6 * m} -16 0 -16 Z`;
      return `<g transform="translate(${x} ${y}) rotate(${r}) scale(1.05)">` + Pa(sole, HG)
        + [[-6, -22, 5.5], [-0.5, -24, 4.4], [4, -23, 3.8], [7.5, -20.5, 3.2], [10, -17, 2.8]].map(([tx, ty, d]) => Ci(tx * m, ty, d, { strokeWidth: 1 })).join('') + '</g>';
    };
    return svg(foot(38, 134, 14, true) + foot(76, 118, 20, false) + foot(70, 72, 18, true) + foot(110, 54, 26, false), 'Pegadas numa caminhada');
  },

  celular: () => svg(
    R(52, 14, 58, 124) + R(58, 26, 46, 94, HB) + Ci(81, 128, 8) + R(66, 18, 30, 4, { strokeWidth: 1 })
    + L(40, 40, 124, 110, { ...RED, strokeWidth: 2.2 }) + hand(128, 156, 'depois', { size: 20, fill: C.red }),
    'Celular: depois'),

  regua: () => svg(
    `<g transform="rotate(-14 80 80)">` + R(10, 62, 140, 34, HB) + Array.from({ length: 18 }, (_, i) => L(16 + i * 7.6, 62, 16 + i * 7.6, 62 + (i % 5 === 0 ? 14 : 8), { strokeWidth: 1 })).join('') + '</g>'
    + Pl([[22, 120], [22, 138]], { ...RED, strokeWidth: 2.4 }) + hand(56, 146, 'início', { size: 20, fill: C.red }),
    'Régua para medir'),

  livro: () => svg(
    Pa('M14 54 Q46 42 80 54 L80 140 Q46 128 14 140 Z') + Pa('M80 54 Q114 42 146 54 L146 140 Q114 128 80 140 Z')
    + Pg([[126, 47], [146, 54], [146, 76]], HR)
    + [70, 84, 98].map(y => Cv([[24, y], [46, y - 4], [70, y]], { stroke: '#9C9893', strokeWidth: 1 })).join('')
    + Cv([[22, 112], [34, 106], [44, 116], [56, 106], [68, 114]], { ...PEN, strokeWidth: 1.4 }) + Cv([[90, 88], [112, 86], [136, 90]], { ...RED, strokeWidth: 1.6 })
    + [72, 102, 116].map(y => Cv([[90, y], [112, y - 4], [136, y]], { stroke: '#9C9893', strokeWidth: 1 })).join(''),
    'Livro rabiscado com a ponta dobrada'),

  luminaria: () => svg(
    E(62, 146, 70, 14, HG) + Pl([[62, 144], [46, 98], [82, 56]], { strokeWidth: 2.4 }) + Ci(46, 98, 8) + Ci(82, 56, 8)
    + Pa('M84 48 L128 34 L142 74 L102 86 Z', HG) + [[112, 92, 104, 118], [124, 88, 124, 116], [136, 84, 144, 110]].map(a => L(...a, { ...PEN, strokeWidth: 1.2 })).join(''),
    'Luminária de mesa'),

  // what stays hidden still works: a small sprout above, the big roots below
  raiz: () => svg(
    Pa('M6 64 L154 64 L154 156 L6 156 Z', fillOnly(hatch('#9C9893', 7)))
    + Cv([[4, 64], [40, 60], [80, 66], [120, 61], [156, 64]], { ...PEN, strokeWidth: 2 })
    + L(80, 64, 80, 30) + Pa('M80 44 Q62 22 46 34 Q60 50 80 44 Z', { ...PEN, ...HB }) + Pa('M80 36 Q96 12 114 22 Q100 40 80 36 Z', { ...PEN, ...HB })
    + Cv([[80, 64], [77, 92], [84, 120], [79, 152]], { strokeWidth: 2 })
    + Cv([[79, 80], [58, 94], [34, 100], [18, 112]]) + Cv([[81, 78], [104, 90], [128, 94], [146, 108]])
    + Cv([[82, 108], [102, 122], [122, 142]]) + Cv([[79, 102], [58, 118], [42, 140]])
    + Cv([[44, 98], [40, 112], [30, 124]], { strokeWidth: 1.2 }) + Cv([[118, 93], [124, 110], [118, 124]], { strokeWidth: 1.2 }),
    'Broto pequeno em cima, raízes grandes escondidas embaixo'),

  // a pyramidal neuron, the way Cajal drew them
  neuronio: () => svg(
    Pg([[48, 84], [62, 56], [78, 84]], { ...HR, strokeWidth: 1.8 }) + Ci(63, 74, 9, { stroke: C.ink, fill: C.ink, fillStyle: 'solid' })
    + Cv([[62, 56], [60, 36], [65, 12]]) + Cv([[61, 44], [46, 32], [36, 16]]) + Cv([[62, 30], [78, 20], [90, 8]]) + Cv([[48, 32], [40, 36], [28, 34]], { strokeWidth: 1.2 })
    + Cv([[52, 82], [34, 86], [14, 80]]) + Cv([[50, 84], [40, 102], [24, 112]]) + Cv([[34, 86], [26, 98], [16, 100]], { strokeWidth: 1.2 })
    + Cv([[66, 86], [72, 106], [98, 118], [126, 132], [140, 138]], { ...PEN, strokeWidth: 1.9 })
    + Cv([[136, 136], [146, 126]], PEN) + Cv([[139, 138], [154, 144]], PEN) + Cv([[133, 136], [140, 152]], PEN)
    + [[90, 113], [110, 124]].map(([x, y]) => E(x, y, 9, 14, { ...PEN, strokeWidth: 1.2 })).join(''),
    'Neurônio desenhado à mão'),

  // the dubbing mic: the inner voice that reads along
  microfone: () => svg(
    E(80, 48, 46, 64, HG) + [36, 46, 56, 66].map(y => L(62, y, 98, y, { strokeWidth: 1 })).join('')
    + Pa('M50 56 Q50 98 80 98 Q110 98 110 56', { strokeWidth: 1.8 }) + L(80, 98, 80, 132) + E(80, 138, 64, 14, HG)
    + Cv([[122, 34], [130, 48], [122, 62]], RED) + Cv([[134, 24], [146, 48], [134, 72]], RED) + Cv([[38, 34], [30, 48], [38, 62]], PEN),
    'Microfone de dublagem'),

  // cables and spread networks
  cabos: () => svg(
    R(112, 36, 26, 22, HG) + L(138, 41, 150, 41, { strokeWidth: 2.2 }) + L(138, 53, 150, 53, { strokeWidth: 2.2 })
    + R(18, 108, 26, 22, HG) + L(18, 113, 6, 113, { strokeWidth: 2.2 }) + L(18, 125, 6, 125, { strokeWidth: 2.2 })
    + Cv([[112, 47], [80, 40], [52, 62], [84, 84], [110, 104], [76, 124], [44, 119]], { ...PEN, strokeWidth: 2.2 })
    + Cv([[20, 30], [50, 44], [70, 30], [100, 78], [132, 92], [150, 130]], { ...RED, strokeWidth: 1.6 })
    + [[20, 30], [70, 30], [132, 92], [150, 130]].map(([x, y]) => Ci(x, y, 8, { ...RED, fill: C.red, fillStyle: 'solid' })).join(''),
    'Cabos e redes espalhadas'),

  // walking makes ideas
  tenis: () => svg(
    Pa('M12 112 Q12 126 26 126 L140 126 Q154 126 152 110 Z', HG)
    + Pa('M16 112 Q14 72 40 66 L62 62 Q74 80 98 84 L132 92 Q152 98 152 110 Z', { ...PEN, ...HB })
    + Pl([[64, 66], [70, 76], [80, 70], [86, 80], [96, 74]], { strokeWidth: 1.3 }) + L(30, 66, 26, 52, { strokeWidth: 1.6 })
    + [[74, 0, 10], [88, 0, 7], [102, 0, 9]].map(([y, x0, x1]) => L(x0 + 2, y, x1, y - 1, { ...PEN, strokeWidth: 1.3 })).join('')
    + Cv([[42, 148], [72, 142], [104, 148]], { ...RED, strokeWidth: 1.4 }) + head(104, 148, 0.2, { ...RED, len: 9 }),
    'Tênis de caminhada'),

  // the barber's clipper: no cut starts with it switched on
  maquininha: () => svg(
    `<g transform="rotate(-28 80 84)">`
    + Pa('M58 42 Q58 30 70 30 L90 30 Q102 30 102 42 L105 134 Q105 146 93 146 L67 146 Q55 146 55 134 Z', HG)
    + R(53, 16, 54, 14, { strokeWidth: 1.6 }) + [58, 64, 70, 76, 82, 88, 94, 100].map(x => L(x, 16, x, 8, { strokeWidth: 1.1 })).join('')
    + R(72, 62, 16, 26, { ...PEN, ...HB }) + '</g>'
    + Cv([[110, 140], [118, 152], [138, 154], [154, 146]], { strokeWidth: 1.4 }),
    'Máquina de cortar cabelo, desligada'),

  // "never go back": a no-U-turn sign (the claim the studies knocked down)
  retorno: () => svg(
    L(80, 136, 80, 158, { strokeWidth: 2.4 }) + Ci(80, 76, 116, { ...RED, strokeWidth: 3 })
    + Pa('M98 112 L98 66 Q98 46 78 46 Q58 46 58 66 L58 96', { strokeWidth: 2.4 }) + head(58, 100, Math.PI / 2, { strokeWidth: 2.4, len: 12 })
    + L(42, 116, 118, 36, { ...RED, strokeWidth: 3 }),
    'Placa de proibido retornar'),

  // volume: the red line is 80 dB
  caixasom: () => svg(
    R(26, 24, 66, 108, HG) + Ci(59, 96, 44, { ...PEN, ...HB }) + Ci(59, 96, 12, { stroke: C.ink }) + Ci(59, 50, 20)
    + Cv([[104, 64], [112, 80], [104, 96]], PEN) + Cv([[116, 54], [128, 80], [116, 106]], PEN) + Cv([[128, 44], [144, 80], [128, 116]], RED)
    + hand(112, 152, '80 dB', { size: 20, fill: C.red }),
    'Caixa de som no volume certo'),

  // one habit at a time
  escada: () => svg(
    Pg([[10, 152], [10, 126], [46, 126], [46, 100], [82, 100], [82, 74], [118, 74], [118, 48], [150, 48], [150, 152]], HB)
    + L(140, 48, 140, 12, { strokeWidth: 1.8 }) + Pg([[140, 12], [118, 20], [140, 28]], { ...RED, ...HR })
    + Cv([[16, 114], [26, 104], [36, 112]], { ...PEN, strokeWidth: 1.3 }) + head(36, 112, 0.6, { ...PEN, len: 8 }),
    'Escada, um degrau por vez'),

  // several books on one subject, easiest first
  pilha: () => svg(
    R(52, 40, 60, 12, HB) + R(42, 54, 76, 18, HG) + R(34, 74, 92, 24, HR) + R(24, 100, 112, 32, HB)
    + L(60, 40, 60, 52, { strokeWidth: 1 }) + L(52, 54, 52, 72, { strokeWidth: 1 }) + L(44, 74, 44, 98, { strokeWidth: 1 }) + L(34, 100, 34, 132, { strokeWidth: 1 })
    + Cv([[146, 44], [150, 84], [144, 126]], { ...PEN, strokeWidth: 1.5 }) + head(144, 128, Math.PI / 2 + 0.15, { ...PEN, len: 9 }),
    'Pilha de livros do mais fino ao mais grosso'),

  // the same time every night and every morning
  despertador: () => svg(
    Ci(80, 90, 96, HG) + Ci(80, 90, 76, { strokeWidth: 1.4, fill: '#fff', fillStyle: 'solid' })
    + L(80, 90, 80, 64, { ...PEN, strokeWidth: 2.2 }) + L(80, 90, 98, 100, { ...PEN, strokeWidth: 2.2 }) + Ci(80, 90, 5, { stroke: C.ink, fill: C.ink, fillStyle: 'solid' })
    + [[80, 56, 80, 62], [80, 118, 80, 124], [46, 90, 52, 90], [108, 90, 114, 90]].map(a => L(...a, { strokeWidth: 1.2 })).join('')
    + Pa('M30 52 Q30 30 52 28 Z', { ...RED, ...HR }) + Pa('M130 52 Q130 30 108 28 Z', { ...RED, ...HR })
    + L(56, 134, 46, 150) + L(104, 134, 114, 150),
    'Despertador'),

  // a notebook by the bed
  caderno: () => svg(
    R(38, 20, 88, 124, { strokeWidth: 1.6 }) + [32, 46, 60, 74, 88, 102, 116, 130].map(y => Ci(38, y, 9, { strokeWidth: 1.1 })).join('')
    + [44, 58, 72, 86, 100].map(y => L(52, y, 116, y, { stroke: '#9C9893', strokeWidth: 1 })).join('')
    + Cv([[54, 42], [64, 36], [74, 44], [86, 36], [98, 42]], { ...PEN, strokeWidth: 1.4 }) + Cv([[54, 56], [70, 50], [88, 56]], { ...PEN, strokeWidth: 1.4 })
    + `<g transform="rotate(-40 112 122)">` + R(70, 116, 70, 12, HB) + Pg([[140, 116], [154, 122], [140, 128]], { strokeWidth: 1.3 }) + R(60, 116, 10, 12, HR) + '</g>',
    'Caderno e lápis'),

  // progress, measured
  grafico: () => svg(
    Pl([[18, 16], [18, 142], [152, 142]], { strokeWidth: 1.8 })
    + R(32, 112, 20, 30, HG) + R(60, 96, 20, 46, HG) + R(88, 78, 20, 64, HB) + R(116, 54, 20, 88, HB)
    + Cv([[30, 98], [70, 80], [100, 62], [140, 30]], { ...RED, strokeWidth: 1.8 }) + head(140, 30, -0.7, { ...RED, len: 11 }),
    'Gráfico de progresso subindo'),

  // the daily checklist
  prancheta: () => svg(
    R(28, 22, 104, 132, HG) + R(40, 34, 80, 112, { strokeWidth: 1.3, fill: '#fff', fillStyle: 'solid' }) + R(60, 14, 40, 16, { strokeWidth: 1.6 })
    + [48, 74, 100, 126].map((y, i) => R(48, y, 12, 12, { strokeWidth: 1.2 }) + L(68, y + 6, 110, y + 6, { stroke: '#9C9893', strokeWidth: 1 })
      + (i < 3 ? Pl([[49, y + 5], [54, y + 11], [64, y - 3]], { ...PEN, strokeWidth: 2 }) : '')).join(''),
    'Prancheta com lista marcada'),

  // print it
  impressora: () => svg(
    R(46, 26, 68, 34, { strokeWidth: 1.4 }) + R(18, 58, 124, 50, HG) + Ci(124, 74, 9, { ...RED, fill: C.red, fillStyle: 'solid' })
    + Pg([[44, 102], [116, 102], [122, 152], [38, 152]], { strokeWidth: 1.4, fill: '#fff', fillStyle: 'solid' })
    + [118, 128, 138].map(y => L(52, y, 106, y, { ...PEN, strokeWidth: 1.1 })).join(''),
    'Impressora soltando uma folha'),

  // questions that make you remember
  balao: () => svg(
    Pa('M18 40 Q18 18 40 18 L120 18 Q142 18 142 40 L142 88 Q142 110 120 110 L70 110 L42 138 L48 110 L40 110 Q18 110 18 88 Z', HB)
    + Pa('M64 50 Q64 32 81 32 Q98 32 98 49 Q98 62 84 68 L82 80', { ...RED, strokeWidth: 3 }) + Ci(82, 94, 7, { ...RED, fill: C.red, fillStyle: 'solid' }),
    'Balão de pergunta'),

  // alphabetical order
  agenda: () => svg(
    R(30, 18, 92, 130, HB) + R(48, 46, 56, 34, { strokeWidth: 1.3, fill: '#fff', fillStyle: 'solid' })
    + [24, 44, 64, 84, 104, 124].map(y => R(122, y, 14, 16, { strokeWidth: 1.1 })).join('')
    + hand(76, 70, 'A–Z', { size: 21, fill: C.pen }) + L(38, 18, 38, 148, { strokeWidth: 1 }),
    'Agenda em ordem alfabética'),

  // Cajal's microscope
  microscopio: () => svg(
    R(28, 136, 104, 14, HG) + Pa('M104 136 L104 118 Q124 92 112 58', { strokeWidth: 4 }) + Ci(114, 96, 14)
    + R(40, 104, 72, 8, HG) + R(62, 100, 22, 4, { ...RED, fill: C.red, fillStyle: 'solid', strokeWidth: 1 })
    + `<g transform="rotate(-22 76 60)">` + R(64, 26, 24, 62, { ...PEN, ...HB }) + R(67, 12, 18, 14, { strokeWidth: 1.4 }) + R(70, 88, 12, 12, { strokeWidth: 1.4 }) + '</g>'
    + L(98, 52, 112, 58, { strokeWidth: 3 }),
    'Microscópio'),

  // incubation: the egg cracks when it is ready
  ovo: () => svg(
    E(80, 140, 124, 24, HG) + Pa('M80 18 Q120 20 122 84 Q122 138 80 138 Q38 138 38 84 Q40 20 80 18 Z', { ...HB, fill: C.azul })
    + Pl([[40, 80], [54, 70], [62, 84], [76, 70], [88, 86], [100, 70], [112, 82], [121, 76]], { strokeWidth: 1.8 })
    + Cv([[30, 24], [24, 14]], RED) + Cv([[130, 24], [136, 14]], RED) + Cv([[80, 8], [80, 0]], RED),
    'Ovo rachando: a ideia chocando'),

  // looking into the sources
  lupa: () => svg(
    R(16, 34, 86, 112, { strokeWidth: 1.3 }) + R(26, 24, 86, 112, { strokeWidth: 1.4, fill: '#fff', fillStyle: 'solid' })
    + [44, 56, 68, 80, 92, 104, 116].map(y => L(36, y, 100, y, { stroke: '#9C9893', strokeWidth: 1 })).join('')
    + Ci(96, 88, 62, { ...PEN, ...hatch(C.azul, 6), strokeWidth: 2 })
    + `<g transform="rotate(45 132 124)">` + R(118, 118, 34, 12, HG) + '</g>',
    'Lupa sobre os estudos'),

  // engravings and pencil: who made the images
  pena: () => svg(
    Pa('M44 118 L54 100 L98 100 L108 118 L108 148 L44 148 Z', HG) + R(62, 90, 28, 10, { strokeWidth: 1.4 })
    + Pa('M78 98 Q96 58 138 12 Q134 52 96 86 Z', { ...PEN, ...HB }) + Cv([[76, 104], [104, 62], [138, 12]], { strokeWidth: 1.4 })
    + [[96, 72, 88, 62], [106, 58, 98, 48], [116, 44, 110, 34]].map(a => L(...a, { strokeWidth: 1 })).join('')
    + Pa('M56 100 Q76 108 96 100', { ...PEN, strokeWidth: 2.4 }),
    'Pena e tinteiro'),

  // the contents page is a map of the book
  mapa: () => svg(
    Pg([[12, 40], [56, 28], [104, 40], [148, 28], [148, 126], [104, 138], [56, 126], [12, 138]], { strokeWidth: 1.6 })
    + Pg([[56, 28], [104, 40], [104, 138], [56, 126]], fillOnly(HB)) + L(56, 28, 56, 126, { strokeWidth: 1.2 }) + L(104, 40, 104, 138, { strokeWidth: 1.2 })
    + Ci(28, 112, 8, { ...PEN, fill: C.pen, fillStyle: 'solid' })
    + Cv([[28, 112], [46, 92], [76, 104], [94, 74], [118, 82], [128, 58]], { ...RED, strokeWidth: 1.6, strokeLineDash: [5, 6] })
    + L(122, 50, 136, 64, { ...RED, strokeWidth: 2.4 }) + L(136, 50, 122, 64, { ...RED, strokeWidth: 2.4 }),
    'Mapa dobrado com um caminho'),

  // reading is a cascade, not a queue: c-a-s-a moving along a belt
  esteira: () => svg(
    Ci(28, 112, 22) + Ci(132, 112, 22) + Ci(28, 112, 5, { stroke: C.ink, fill: C.ink, fillStyle: 'solid' }) + Ci(132, 112, 5, { stroke: C.ink, fill: C.ink, fillStyle: 'solid' })
    + L(28, 101, 132, 101) + L(28, 123, 132, 123)
    + [[34, HB], [58, HG], [82, HB], [106, HG]].map(([x, h], i) => R(x, 76, 20, 24, h) + hand(x + 10, 94, 'casa'[i], { size: 19, fill: C.pen })).join('')
    + Cv([[40, 52], [80, 44], [120, 52]], { ...RED, strokeWidth: 1.6 }) + head(120, 52, 0.25, { ...RED, len: 10 }),
    'Esteira levando as letras de casa'),

  // Loewi's two frog hearts
  ra: () => svg(
    Pa('M36 132 Q24 110 34 92 Q46 76 80 76 Q114 76 126 92 Q136 110 124 132 Q80 146 36 132 Z', HG)
    + Ci(58, 70, 26, { fill: '#fff', fillStyle: 'solid' }) + Ci(102, 70, 26, { fill: '#fff', fillStyle: 'solid' })
    + Ci(58, 70, 9, { stroke: C.ink, fill: C.ink, fillStyle: 'solid' }) + Ci(102, 70, 9, { stroke: C.ink, fill: C.ink, fillStyle: 'solid' })
    + Cv([[54, 92], [80, 99], [106, 92]], { strokeWidth: 1.4 })
    + Pa('M36 132 Q14 136 12 150 L34 150') + Pa('M124 132 Q146 136 148 150 L126 150')
    + Pa('M80 140 Q64 128 66 120 Q68 113 75 115 Q80 117 80 122 Q80 117 85 115 Q92 113 94 120 Q96 128 80 140 Z', { ...RED, fill: C.red, fillStyle: 'solid', strokeWidth: 1.2 }),
    'Rã com o coração em vermelho'),

  // rereading 40%, recalling 61%
  barras: () => svg(
    L(14, 134, 148, 134, { strokeWidth: 1.8 }) + R(32, 82, 36, 52, HG) + R(92, 50, 36, 84, { ...PEN, ...HB })
    + hand(50, 74, '40%', { size: 19, fill: C.ink }) + hand(110, 42, '61%', { size: 19, fill: C.red })
    + hand(50, 154, 'reler', { size: 18, fill: C.ink }) + hand(110, 154, 'lembrar', { size: 18, fill: C.pen }),
    'Barras: reler 40%, lembrar 61%'),

  // the thermometer of what you really know
  termometro: () => svg(
    Pa('M70 112 L70 22 Q70 10 80 10 Q90 10 90 22 L90 112', { strokeWidth: 1.8 }) + Ci(80, 126, 36, { ...RED, ...HR, strokeWidth: 1.8 })
    + L(80, 116, 80, 56, { ...RED, strokeWidth: 6, roughness: 0.4 })
    + [28, 44, 60, 76, 92].map((y, i) => L(94, y, i % 2 ? 100 : 106, y, { strokeWidth: 1.2 })).join(''),
    'Termômetro'),

  // nothing playing all night
  notariscada: () => svg(
    L(62, 44, 62, 112, { strokeWidth: 2 }) + L(110, 34, 110, 102, { strokeWidth: 2 }) + Pg([[62, 44], [110, 34], [110, 46], [62, 56]], { stroke: C.ink, fill: C.ink, fillStyle: 'solid' })
    + `<g transform="rotate(-20 50 114)">` + E(50, 114, 26, 18, { stroke: C.ink, fill: C.ink, fillStyle: 'solid' }) + '</g>'
    + `<g transform="rotate(-20 98 104)">` + E(98, 104, 26, 18, { stroke: C.ink, fill: C.ink, fillStyle: 'solid' }) + '</g>'
    + Ci(80, 80, 140, { ...RED, strokeWidth: 3 }) + L(32, 128, 128, 32, { ...RED, strokeWidth: 3 }),
    'Música riscada: nada tocando à noite'),

  // "photographic memory": the camera the brain does not have
  camera: () => svg(
    R(50, 34, 40, 18, { strokeWidth: 1.5 }) + R(16, 50, 128, 82, HG) + Ci(80, 92, 58, { ...PEN, ...HB, fill: '#fff', fillStyle: 'solid' })
    + Ci(80, 92, 58, { ...PEN, ...HB }) + Ci(80, 92, 26, { strokeWidth: 1.4 }) + R(114, 58, 20, 12, { ...RED, ...HR })
    + Cv([[70, 84], [76, 80], [82, 82]], { strokeWidth: 1.2 }),
    'Câmera fotográfica'),
};

module.exports = D;
