// Concept sketches: each one draws the idea the sentence explains, as a small worked example,
// not just the object named in it. Built from kit.js pieces. Keys are referenced from parts/*.html.
const K = require('./kit.js');
const { C, T, L, Cv, Ci, E, R, Pl, Pg, Pa, HB, HR, HG, SOLID, WHITE, PEN, RED, svg, head, arr, lbl, box, check, cross, qm, zzz, rays,
  fig, headP, brain, bookC, bookO, orb, eye, bulb, clock, moon, sun, bed, phone, card, thought, speech, drawer, wave, gear, heart, flag, cup, shelf, dots, chart, strip, envelope, jar, ear, textLine, sertext, dash, hatch, fillOnly } = K;
const GR = '#9C9893', LG = '#B5B0AA';

const D = {
  _kit: () => svg(fig(20, 140, 1) + fig(55, 140, 1, 'read') + fig(90, 140, 1, 'walk') + fig(125, 140, 1, 'think') + fig(160, 140, 1, 'cheer')
    + headP(30, 80, 0.8) + brain(110, 40, 60) + orb(170, 30, 22) + bookO(160, 60, 60) + bulb(20, 20, 0.8), 'kit', 200, 150),
  _kit2: () => svg(bookC(10, 10, 30, 40) + eye(80, 30, 44) + clock(140, 30, 34, -90, 30) + moon(180, 30) + bed(10, 140, 110) + phone(140, 90) + card(150, 100, 46, 30)
    + thought(60, 70, 40, 24) + drawer(10, 70, 50, 24) + gear(180, 120) + heart(120, 80) + flag(175, 80) + cup(100, 140) + qm(40, 100) + check(70, 100) + cross(90, 100), 'kit2', 200, 150),
  // the hippocampus keeps an index card that points to the pieces spread over the cortex
  hipIndice: () => svg(
    card(74, 56, 52, 34, { t: 'índice' }) + box(8, 10, 48, 26, 'imagem', { h: HB }) + box(144, 10, 48, 26, 'som', { h: HR }) + box(8, 112, 48, 26, 'gesto', { h: HG }) + box(144, 112, 48, 26, 'sentido', { h: HB })
    + arr([[80, 62], [60, 46], [44, 38]]) + arr([[120, 62], [140, 46], [156, 38]]) + arr([[80, 88], [60, 104], [44, 111]]) + arr([[120, 88], [140, 104], [156, 111]]),
    'Hipocampo: um índice que aponta para as peças', 200, 150),

  // ---------- opening letter ----------
  // read a lot, keep little: full head today, one ball a week later
  esquece: () => svg(
    headP(40, 120, 0.95) + [[34, 70], [50, 62], [42, 84], [58, 78], [28, 88], [50, 96]].map(([x, y]) => orb(x, y, 13)).join('')
    + headP(140, 120, 0.95) + orb(144, 80, 13) + arr([[86, 70], [104, 66], [118, 72]], { stroke: C.red })
    + lbl(42, 145, 'hoje', { fill: C.ink }) + lbl(146, 145, '1 semana depois', { size: 16, fill: C.ink }),
    'Hoje a cabeça cheia, uma semana depois quase nada'),

  // reread and underline: the least effective way
  relerGrifar: () => svg(
    bookO(58, 30, 96, { lines: false }) + [44, 58, 72].map(y => L(16, y, 52, y, { ...RED, strokeWidth: 2.4 }) + L(64, y, 100, y, { ...RED, strokeWidth: 2.4 })).join('')
    + Pa('M28 104 Q58 118 88 104', { ...PEN, strokeWidth: 1.5 }) + head(88, 104, -0.45, PEN) + Pa('M88 92 Q58 78 28 92', { ...PEN, strokeWidth: 1.5 }) + head(28, 92, Math.PI - 0.45, PEN)
    + lbl(58, 140, 'reler e grifar', { fill: C.ink }) + cross(160, 70, 2.2),
    'Reler e grifar sem parar: o que menos funciona'),

  // the whole book in one sentence: guess before, recall after
  chuteLembra: () => svg(
    bookC(14, 50, 34, 46, { t: '?' }) + thought(80, 38, 44, 28) + lbl(80, 45, 'chute', { fill: C.red })
    + bookC(118, 50, 34, 46) + thought(172, 38, 46, 28) + lbl(172, 45, 'lembro', { fill: C.pen })
    + lbl(40, 124, 'antes', { fill: C.ink }) + lbl(146, 124, 'no fim', { fill: C.ink }) + L(100, 60, 100, 120, { stroke: GR, strokeWidth: 1, strokeLineDash: [4, 5] }),
    'Antes: chute uma resposta. No fim: feche e lembre'),

  // ---------- the book on one page ----------
  // the subconscious reads along: a dotted helper already looking at the next word
  leJunto: () => svg(
    sertext(100, 30, [['casa ', C.ink], ['amarela', LG]], 22, 'middle') + eye(62, 86, 40) + L(62, 72, 64, 40, { ...RED, strokeWidth: 1.5 })
    + dash(E(138, 86, 40, 26, { ...PEN, strokeWidth: 1.6 }) + Ci(138, 86, 12, { ...PEN, strokeWidth: 1.3 }) + L(138, 72, 130, 40, { ...PEN, strokeWidth: 1.5 }), '4 3')
    + lbl(62, 126, 'você lê', { size: 16, fill: C.ink }) + lbl(140, 126, 'ele já prevê', { size: 16, fill: C.pen }),
    'Você lê uma palavra; o subconsciente já prevê a próxima'),

  // the night shift: balls move from the small box (hippocampus) to the shelves (cortex)
  turnoArquivo: () => svg(
    moon(22, 26, 12) + box(14, 70, 48, 34, '', { c: C.red }) + orb(28, 86, 12) + orb(46, 90, 12) + lbl(38, 124, 'hipocampo', { size: 15, fill: C.ink })
    + shelf(108, 74, 84) + shelf(108, 120, 84) + arr([[62, 82], [84, 64], [116, 44]]) + arr([[62, 96], [90, 104], [116, 92]])
    + orb(124, 38, 11) + orb(130, 86, 11) + lbl(150, 142, 'córtex', { size: 15, fill: C.ink }),
    'À noite a memória passa do hipocampo para o córtex'),

  // when-then plan: the habit starts without a decision
  quandoEntao: () => svg(
    box(10, 28, 84, 52, '', { c: C.ink }) + lbl(52, 50, 'quando', { size: 16, fill: C.red }) + lbl(52, 70, 'o café', { size: 17, fill: C.ink })
    + arr([[98, 54], [112, 54]]) + box(116, 28, 76, 52, '', { c: C.ink }) + lbl(154, 50, 'então', { size: 16, fill: C.red }) + lbl(154, 70, 'leio', { size: 17, fill: C.ink })
    + cup(52, 132, 1) + bookO(154, 110, 52),
    'Plano quando-então'),

  // the five parts of the book as a road
  cincoPartes: () => svg(
    Cv([[8, 70], [50, 56], [96, 66], [140, 50], [192, 58]], { strokeWidth: 2 })
    + [[20, 66, 'I'], [56, 58, 'II'], [96, 64, 'III'], [138, 52, 'IV'], [180, 56, 'V']].map(([x, y, t]) => Ci(x, y, 9, SOLID(C.pen)) + lbl(x, y - 14, t, { size: 18, fill: C.pen })).join('')
    + lbl(22, 96, 'a', { size: 14, fill: C.ink }) + lbl(22, 110, 'máquina', { size: 14, fill: C.ink }) + lbl(58, 96, 'como', { size: 14, fill: C.ink }) + lbl(58, 110, 'aprende', { size: 14, fill: C.ink })
    + lbl(98, 100, 'treino', { size: 14, fill: C.ink }) + lbl(140, 100, 'mitos', { size: 14, fill: C.ink }) + lbl(180, 100, 'hábito', { size: 14, fill: C.ink }) + flag(184, 44, 0.8),
    'As cinco partes do livro como um caminho'),

  // a matter for a health professional
  estetoscopio: () => svg(
    Pa('M70 20 L70 60 Q70 92 100 92 Q130 92 130 60 L130 20', { strokeWidth: 2.2 }) + Ci(70, 18, 8, SOLID(C.graf)) + Ci(130, 18, 8, SOLID(C.graf))
    + Pa('M100 92 L100 112 Q100 134 124 134 Q146 134 148 116', { strokeWidth: 2.2 }) + Ci(150, 108, 22, { ...PEN, ...HB, strokeWidth: 2 })
    + L(36, 120, 36, 100, { ...RED, strokeWidth: 3 }) + L(26, 110, 46, 110, { ...RED, strokeWidth: 3 }),
    'Estetoscópio: assunto para um profissional de saúde'),

  // ---------- chapter 1 ----------
  // Lamare listened to the eye: taps, not a smooth sound
  javalEscuta: () => svg(
    eye(38, 80, 56) + Cv([[66, 80], [92, 104], [124, 66], [152, 80]], { strokeWidth: 2.2 }) + ear(168, 80, 1.1)
    + lbl(78, 46, 'toc', { fill: C.red }) + lbl(112, 36, 'toc', { fill: C.red }) + lbl(146, 46, 'toc', { fill: C.red })
    + lbl(100, 140, 'pulos, não deslize', { size: 16, fill: C.ink }),
    'O ouvido encostado no olho escuta toques: os olhos andam aos pulos'),

  // the same sound heard in Paris and in Germany
  doisOuvidos: () => svg(
    eye(100, 34, 50) + Cv([[80, 46], [62, 64], [46, 82]], { strokeWidth: 1.8 }) + Cv([[120, 46], [138, 64], [154, 82]], { strokeWidth: 1.8 })
    + fig(42, 140, 0.95) + fig(158, 140, 0.95) + lbl(100, 92, '1879', { fill: C.red })
    + lbl(42, 70, 'Javal', { size: 15, fill: C.ink }) + lbl(160, 70, 'Hering', { size: 15, fill: C.ink }),
    'Javal em Paris e Hering na Alemanha ouviram a mesma coisa'),

  // photos at each stop, one smooth shot delivered
  fotosPlano: () => svg(
    strip(14, 8, 3, 56, 28, { t: ['Os', 'olhos', 'saltam'], size: 15 }) + arr([[100, 56], [100, 80]])
    + R(14, 86, 172, 36, { strokeWidth: 1.6, ...WHITE }) + sertext(100, 110, [['Os olhos saltam']], 17, 'middle')
    + lbl(100, 144, 'o que você sente', { size: 15, fill: C.pen }),
    'Fotos tiradas nas paradas viram um plano-sequência'),

  // the eye takes the photos, the brain edits
  olhoCerebroEdita: () => svg(
    eye(30, 58, 46) + lbl(30, 96, 'fotos', { size: 15, fill: C.ink }) + arr([[54, 58], [66, 58]])
    + strip(68, 42, 2, 26, 22) + arr([[126, 58], [138, 58]]) + brain(166, 58, 48) + lbl(168, 96, 'edição', { size: 15, fill: C.ink })
    + lbl(100, 136, 'quem vê não percebe o corte', { size: 15, fill: C.pen }),
    'O olho tira as fotos e o cérebro faz a edição'),

  // English: a stop on almost every word and going back; Portuguese: few stops
  pausasIdiomas: () => {
    const a = textLine(16, 56, [22, 30, 14, 34, 26, 30]), b = textLine(16, 118, [22, 30, 14, 34, 26, 30]);
    return svg(lbl(30, 28, 'inglês', { size: 16, fill: C.ink }) + a.svg + dots(a.xs.map(x => [x, 50]), 6, C.red)
      + a.xs.slice(0, -1).map((x, i) => Pa(`M${x} 46 Q${(x + a.xs[i + 1]) / 2} 34 ${a.xs[i + 1]} 46`, { ...PEN, strokeWidth: 1.2 })).join('')
      + Pa(`M${a.xs[4]} 62 Q${a.xs[2] + 10} 80 ${a.xs[1]} 64`, { ...RED, strokeWidth: 1.4 }) + head(a.xs[1], 64, -2.3, { ...RED, len: 7 })
      + lbl(38, 90, 'português', { size: 16, fill: C.ink }) + b.svg + dots([b.xs[0], b.xs[3], b.xs[5]].map(x => [x, 112]), 6, C.red)
      + Pa(`M${b.xs[0]} 108 Q${(b.xs[0] + b.xs[3]) / 2} 90 ${b.xs[3]} 108`, { ...PEN, strokeWidth: 1.2 }) + Pa(`M${b.xs[3]} 108 Q${(b.xs[3] + b.xs[5]) / 2} 96 ${b.xs[5]} 108`, { ...PEN, strokeWidth: 1.2 }),
      'Em inglês os olhos param em quase toda palavra; em português, bem menos');
  },

  // only 7 to 8 letters are sharp at each stop
  fovea: () => svg(
    sertext(8, 86, [['a ', LG], ['casa am', C.ink], ['arela fica', LG]], 20)
    + E(68, 80, 76, 40, { ...PEN, strokeWidth: 1.8 }) + lbl(66, 46, 'nítido', { fill: C.pen }) + lbl(150, 58, 'borrado', { size: 16, fill: GR })
    + Pa('M24 104 L24 112 L98 112 L98 104', { ...PEN, strokeWidth: 1.4 }) + lbl(62, 134, '7 a 8 letras', { size: 16, fill: C.ink }),
    'Só 7 a 8 letras ficam nítidas em cada parada'),

  // stages overlap like layers rendering in parallel
  camadas: () => svg(
    [[10, 'luz', 40, C.graf], [34, 'letras', 112, C.pen], [58, 'som', 130, C.red], [82, 'sentido', 146, C.pen]].map(([x, t, lx, col], i) => box(x, 14 + i * 28, 100, 22, '', { c: col }) + lbl(lx, 14 + i * 28 + 16, t, { size: 15, fill: C.ink })).join('')
    + dash(L(92, 6, 92, 128, { ...RED, strokeWidth: 1.6 }), '5 5') + lbl(92, 146, 'agora: tudo junto', { size: 15, fill: C.red })
    + arr([[10, 128], [50, 128]], { stroke: C.graf, strokeWidth: 1.2 }) + lbl(28, 122, 'tempo', { size: 13, fill: GR }),
    'As etapas se sobrepõem como camadas'),

  // the e-mail rumour traced back
  boato: () => svg(
    envelope(146, 40, 44, 28) + lbl(168, 88, '2003', { size: 16, fill: C.ink }) + envelope(80, 40, 44, 28) + lbl(102, 88, '1999', { size: 16, fill: C.ink })
    + bookC(20, 32, 32, 42) + lbl(36, 92, '1976', { size: 16, fill: C.ink }) + arr([[144, 54], [128, 54]], { stroke: C.red }) + arr([[78, 54], [58, 54]], { stroke: C.red })
    + lbl(110, 128, 'Cambridge', { size: 18, fill: C.ink }) + L(66, 122, 154, 122, { ...RED, strokeWidth: 2.2 }),
    'O boato do e-mail rastreado até a origem'),

  // recognise letters in parallel and predict at the same time
  reconhecePreve: () => svg(
    box(70, 60, 60, 30, 'casa', { c: C.ink, size: 18 }) + thought(100, 20, 56, 26) + lbl(100, 26, 'previsão', { size: 15, fill: C.red }) + arr([[100, 36], [100, 56]], { stroke: C.red })
    + ['c', 'a', 's', 'a'].map((t, i) => box(46 + i * 28, 118, 20, 22, t, { c: C.pen, size: 15 }) + arr([[56 + i * 28, 114], [74 + i * 18, 94]])).join(''),
    'Reconhecer letras em paralelo e prever ao mesmo tempo'),

  // ---------- margin sketches for 'the book on one page' (narrow, 120 x 130) ----------
  mJunto: () => svg(
    sertext(60, 22, [['casa ', C.ink], ['amarela', LG]], 19, 'middle') + eye(30, 70, 34) + L(30, 58, 30, 30, { ...RED, strokeWidth: 1.5 })
    + dash(E(88, 70, 34, 22, { ...PEN, strokeWidth: 1.6 }) + Ci(88, 70, 10, { ...PEN, strokeWidth: 1.3 }) + L(88, 58, 82, 30, { ...PEN, strokeWidth: 1.5 }), '4 3')
    + lbl(30, 106, 'lê', { size: 20, fill: C.ink }) + lbl(90, 106, 'prevê', { size: 20, fill: C.pen }),
    'Você lê, o subconsciente prevê', 120, 120),
  mGrava: () => svg(
    jar(12, 34, 40, 66, 0.61) + jar(68, 34, 40, 66, 0.40, { h: HR }) + lbl(32, 26, '61%', { size: 21, fill: C.pen }) + lbl(88, 26, '40%', { size: 21, fill: C.red })
    + lbl(32, 122, 'lembrar', { size: 17, fill: C.ink }) + lbl(88, 122, 'reler', { size: 17, fill: C.ink }),
    'Uma semana depois: 61% de quem lembrou, 40% de quem releu', 120, 130),
  mNoite: () => svg(
    moon(100, 18, 11) + box(10, 12, 50, 34, '', { c: C.red }) + orb(26, 29, 12) + orb(44, 31, 12) + lbl(35, 64, 'hipocampo', { size: 15, fill: C.ink })
    + arr([[60, 40], [86, 60], [80, 84]]) + shelf(14, 112, 92) + lbl(60, 128, 'córtex', { size: 16, fill: C.ink }),
    'À noite a memória passa do hipocampo para o córtex', 120, 132),
  mHabito: () => svg(
    cup(30, 44, 1.1) + lbl(84, 26, 'quando', { size: 17, fill: C.red }) + lbl(84, 44, 'o café', { size: 17, fill: C.ink })
    + arr([[30, 54], [30, 72]]) + bookO(32, 80, 46) + lbl(84, 92, 'então', { size: 17, fill: C.red }) + lbl(84, 110, 'leio', { size: 17, fill: C.ink }),
    'Quando o café, então leio', 120, 124),

  // the subconscious works backstage: four jobs
  quatroTrabalhos: () => svg(
    brain(100, 78, 64) + box(6, 10, 56, 24, 'casa', { c: C.ink, size: 15 }) + lbl(34, 50, 'reconhece', { size: 14, fill: C.pen })
    + box(138, 10, 56, 24, 'casa ?', { c: C.ink, size: 15 }) + lbl(166, 50, 'adivinha', { size: 14, fill: C.pen })
    + drawer(10, 110, 48, 20) + moon(18, 96, 8) + lbl(34, 146, 'arquiva', { size: 14, fill: C.pen })
    + bulb(168, 116, 0.75) + lbl(168, 146, 'entrega', { size: 14, fill: C.pen })
    + arr([[76, 62], [56, 38]]) + arr([[124, 62], [144, 38]]) + arr([[78, 94], [60, 108]]) + arr([[124, 94], [150, 110]]),
    'Quatro trabalhos do subconsciente na leitura'),

  // true story told as the sources tell it, with a red note when it is legend
  historiaRessalva: () => svg(
    bookO(80, 40, 120) + Pg([[118, 26], [176, 20], [180, 50], [122, 56]], { ...RED, ...WHITE, strokeWidth: 1.5 }) + lbl(150, 44, 'lenda!', { size: 18, fill: C.red })
    + lbl(56, 128, 'história real', { size: 16, fill: C.ink }) + lbl(150, 128, '+ aviso', { size: 16, fill: C.red }),
    'Cada história vem com aviso quando é lenda'),

  mPausa: () => svg(
    fig(26, 46, 0.6, 'think') + qm(52, 18, 0.7) + lbl(88, 34, 'esforço', { size: 17, fill: C.ink })
    + arr([[26, 52], [26, 62]]) + fig(26, 102, 0.6, 'walk') + lbl(84, 88, 'pausa', { size: 17, fill: C.ink })
    + arr([[44, 80], [66, 104]]) + bulb(86, 122, 0.75) + lbl(52, 130, 'ideia!', { size: 17, fill: C.red }),
    'Esforço, pausa e a ideia aparece', 120, 140),
  mVendem: () => svg(
    bed(6, 96, 108, { zzz: false }) + Pa('M18 62 Q24 48 34 60', { strokeWidth: 1.6 }) + R(14, 60, 6, 9, { strokeWidth: 1.3, ...HG }) + R(31, 60, 6, 9, { strokeWidth: 1.3, ...HG })
    + speech(54, 14, 58, 26) + lbl(83, 32, 'inglês...', { size: 15, fill: C.ink }) + cross(60, 66, 2.2)
    + lbl(60, 122, 'não funciona', { size: 16, fill: C.red }),
    'Aprender dormindo com áudio: não funciona', 120, 130),

  // a cascade, not a queue: four words at four stages at the same moment
  cascata: () => {
    const st = [['olhos', C.graf], ['letras', C.pen], ['som', C.red], ['sentido', C.pen]], wd = ['a', 'casa', 'amarela', 'fica'];
    let s = '';
    st.forEach(([t], i) => { const y = 38 + i * 34; s += lbl(44, y + 5, t, { size: 15, fill: C.ink }) + dash(L(80, y, 392, y, { stroke: LG, strokeWidth: 0.9 }), '2 5'); });
    for (let k = 0; k < 4; k++) for (let i = 0; i < 4; i++) {
      const w = k - i; if (w < 0) continue;
      const x = 112 + k * 74, y = 38 + i * 34;
      s += box(x - 30, y - 12, 60, 24, wd[w], { c: st[i][1], size: 14 });
    }
    s += dash(R(296, 18, 76, 144, { ...RED, strokeWidth: 1.6 }), "6 4") + lbl(334, 182, 'agora', { size: 16, fill: C.red })
      + arr([[90, 182], [180, 182]], { stroke: C.graf, strokeWidth: 1.2 }) + lbl(132, 176, 'tempo', { size: 13, fill: GR })
      + lbl(250, 206, 'os olhos já estão em “fica” enquanto o cérebro ainda entende o “a”', { size: 15, fill: C.ink });
    return svg(s, 'Esteira em cascata: quatro palavras em quatro etapas ao mesmo tempo', 420, 214);
  },

  // ---------- chapter 2 ----------
  // Monsieur C. writes the word but cannot read it back
  leSoEscreve: () => svg(
    Pa('M20 96 L58 58 L66 66 L28 104 Z', { strokeWidth: 1.5, ...HG }) + Pl([[20, 96], [14, 110], [28, 104]], { strokeWidth: 1.4 })
    + T(30, 128, 'casa', { size: 26, fill: C.pen }) + check(84, 112, 1.1) + lbl(50, 30, 'escreve', { size: 17, fill: C.ink })
    + L(100, 20, 100, 140, { stroke: LG, strokeWidth: 1 }) + eye(150, 54, 40)
    + Cv([[122, 110], [130, 98], [138, 116], [146, 100], [154, 118], [162, 98], [172, 112]], { strokeWidth: 1.8 }) + qm(184, 92, 0.9) + lbl(150, 142, 'não lê', { size: 17, fill: C.red }),
    'Ele escreve casa, mas não consegue ler o que escreveu'),

  // the visual input no longer reaches the place that keeps word forms
  desconexao: () => svg(
    eye(26, 60, 36) + arr([[46, 60], [62, 60]]) + box(64, 42, 46, 36, 'visão', { c: C.ink, size: 15 }) + check(88, 96, 0.9)
    + L(112, 60, 136, 60, { strokeWidth: 2 }) + cross(124, 60, 1.3) + box(138, 36, 56, 48, '', { c: C.pen }) + lbl(166, 56, 'forma das', { size: 14, fill: C.ink }) + lbl(166, 72, 'palavras', { size: 14, fill: C.ink }) + check(166, 100, 0.9)
    + lbl(100, 136, 'o caminho entre os dois caiu', { size: 16, fill: C.red }),
    'A visão funciona, a forma das palavras está guardada, mas o caminho entre elas caiu'),

  // the same word in any font becomes one word
  caixaLetras: () => svg(
    sertext(10, 30, [['CASA']], 20) + T(14, 66, 'casa', { size: 26, fill: C.ink }) + `<text x="10" y="104" font-family="Literata, Georgia, serif" font-size="20" font-style="italic" font-weight="700" fill="${C.ink}">Casa</text>`
    + arr([[76, 24], [112, 60]]) + arr([[76, 60], [112, 66]]) + arr([[76, 98], [112, 72]]) + box(116, 48, 74, 36, 'casa', { c: C.pen, size: 20 })
    + lbl(152, 110, 'uma palavra só', { size: 16, fill: C.pen }) + lbl(100, 140, 'em qualquer fonte e tamanho', { size: 15, fill: C.ink }),
    'Em qualquer fonte, a mesma palavra'),

  // reading recycles a patch of cortex that recognised faces and objects
  reciclagem: () => {
    const face = (x, y, s = 1) => Ci(x, y, 26 * s, { strokeWidth: 1.4, ...WHITE }) + Ci(x - 4 * s, y - 3 * s, 2.5 * s, SOLID(C.ink)) + Ci(x + 4 * s, y - 3 * s, 2.5 * s, SOLID(C.ink)) + Pa(`M${x - 5 * s} ${y + 5 * s} Q${x} ${y + 9 * s} ${x + 5 * s} ${y + 5 * s}`, { strokeWidth: 1.2 });
    const tree = (x, y) => L(x, y, x, y - 14, { strokeWidth: 1.6 }) + Ci(x, y - 22, 20, { strokeWidth: 1.3, ...HG });
    return svg(
      E(80, 86, 130, 96, { stroke: C.pen, strokeWidth: 1.6 }) + face(52, 80) + tree(88, 104) + face(116, 82, 0.8)
      + lbl(80, 158, 'antes de ler: rostos e objetos', { size: 16, fill: C.ink })
      + arr([[160, 86], [244, 86]], { strokeWidth: 1.8 }) + lbl(202, 74, 'aprender a ler', { size: 16, fill: C.red })
      + E(330, 86, 130, 96, { stroke: C.pen, strokeWidth: 1.6 }) + face(366, 88, 0.75) + T(292, 82, 'casa', { size: 22, fill: C.pen }) + T(300, 114, 'a b c', { size: 20, fill: C.pen })
      + lbl(330, 158, 'depois: letras também', { size: 16, fill: C.ink })
      + lbl(210, 192, 'o pedaço que reconhecia rostos e objetos aprende as letras', { size: 16, fill: C.ink }),
      'A leitura recicla um pedaço do córtex', 420, 200);
  },

  // two routes from the letters to the meaning
  duasRotas: () => svg(
    box(6, 62, 46, 26, 'casa', { c: C.ink, size: 16 }) + Cv([[54, 70], [76, 48], [100, 42]], { strokeWidth: 1.8 }) + Cv([[54, 82], [90, 106], [138, 104]], { strokeWidth: 1.8 })
    + lbl(146, 46, 'c·a·s·a → som', { size: 15, fill: C.red }) + lbl(140, 24, 'quem aprende', { size: 14, fill: GR })
    + arr([[180, 52], [180, 62]], { stroke: C.red }) + arr([[138, 104], [160, 100], [168, 90]]) + box(146, 64, 50, 24, 'sentido', { c: C.pen, size: 14 })
    + lbl(96, 126, 'direto', { size: 16, fill: C.pen }) + lbl(96, 144, 'o fluente', { size: 14, fill: GR }),
    'Rota do som e rota direta até o sentido'),

  // even the fluent reader hears the words inside
  vozInterna: () => svg(
    headP(60, 140, 1) + bookO(150, 64, 64) + L(108, 84, 130, 84, { ...RED, strokeWidth: 1.2 })
    + speech(52, 66, 44, 22) + lbl(74, 82, 'casa...', { size: 14, fill: C.pen }) + Pa('M30 98 Q24 104 30 110', { ...PEN, strokeWidth: 1.3 }) + Pa('M24 94 Q16 104 24 114', { ...PEN, strokeWidth: 1.3 })
    + lbl(160, 122, 'lê em silêncio,', { size: 15, fill: C.ink }) + lbl(160, 140, 'ouve por dentro', { size: 15, fill: C.pen }),
    'Lê em silêncio, ouve por dentro'),

  // words become a scene: who did what, where and why
  filmeMental: () => svg(
    textLine(8, 40, [18, 26, 14]).svg + textLine(8, 54, [24, 16, 20]).svg + textLine(8, 68, [14, 28, 16]).svg + arr([[74, 56], [96, 56]])
    + R(100, 18, 94, 76, { strokeWidth: 1.6, ...WHITE }) + [24, 84].map(y => [106, 120, 134, 148, 162, 176].map(x => R(x, y, 6, 4, { strokeWidth: 0.8, ...SOLID(C.graf) })).join('')).join('')
    + Pg([[150, 66], [168, 52], [186, 66]], { strokeWidth: 1.3 }) + R(154, 66, 28, 16, { strokeWidth: 1.3, ...HB }) + fig(124, 82, 0.55, 'walk') + arr([[132, 64], [148, 70]], { strokeWidth: 1.1 })
    + lbl(100, 118, 'quem? onde? por quê?', { size: 16, fill: C.red }) + lbl(100, 140, 'as palavras viram uma cena', { size: 15, fill: C.ink }),
    'As frases viram um filme na cabeça'),

  // learning to read strengthens the word area, even in adults
  alfabetizacao: () => svg(
    L(30, 120, 190, 120, { strokeWidth: 1.6 }) + R(42, 108, 30, 12, { strokeWidth: 1.4, ...HG }) + R(92, 66, 30, 54, { strokeWidth: 1.4, ...HR }) + R(142, 46, 30, 74, { strokeWidth: 1.4, ...HB })
    + lbl(57, 138, 'não lê', { size: 14, fill: C.ink }) + lbl(107, 138, 'aprendeu', { size: 14, fill: C.ink }) + lbl(107, 150, 'adulto', { size: 14, fill: C.ink }) + lbl(157, 138, 'desde', { size: 14, fill: C.ink }) + lbl(157, 150, 'criança', { size: 14, fill: C.ink })
    + lbl(100, 22, 'resposta da área 6', { size: 15, fill: C.pen }) + lbl(107, 58, 'nunca é tarde', { size: 14, fill: C.red }),
    'Aprender a ler fortalece a área das palavras, também em adultos'),

  // ---------- narrow sketches for the area cards (130 x 110) ----------
  nTracos: () => svg(
    [[2, 0], [1, 1], [3, 1], [1, 2], [3, 2], [0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [0, 4], [4, 4], [0, 5], [4, 5]].map(([i, j]) => R(8 + i * 9, 14 + j * 9, 8, 8, { strokeWidth: 0.8, ...SOLID('#6E6A66') })).join('')
    + arr([[56, 40], [72, 40]]) + L(84, 64, 98, 16, { ...RED, strokeWidth: 2.2 }) + L(100, 16, 114, 64, { ...RED, strokeWidth: 2.2 }) + L(90, 46, 108, 46, { ...RED, strokeWidth: 2.2 })
    + lbl(30, 92, 'pontos', { size: 17, fill: C.ink }) + lbl(100, 92, 'traços', { size: 17, fill: C.red }),
    'De pontos de luz a traços', 130, 100),
  nHub: () => svg(
    Ci(76, 60, 44, { ...PEN, strokeWidth: 1.8, ...HB }) + lbl(76, 64, 'conceito', { size: 13, fill: C.ink })
    + lbl(24, 20, 'au au', { size: 16, fill: C.red }) + T(76, 20, 'cachorro', { size: 17, fill: C.ink })
    + Ci(22, 90, 18, { strokeWidth: 1.4, ...HG }) + Pg([[14, 84], [10, 74], [18, 80]], { strokeWidth: 1.2 }) + Pg([[30, 84], [34, 74], [26, 80]], { strokeWidth: 1.2 }) + lbl(22, 112, 'imagem', { size: 13, fill: GR })
    + arr([[30, 26], [56, 44]]) + arr([[100, 26], [88, 40]]) + arr([[34, 86], [54, 74]]),
    'Imagem, som e palavra num conceito só', 130, 116),
  nMesa4: () => svg(
    L(6, 60, 124, 60, { strokeWidth: 2 }) + L(16, 60, 16, 92, { strokeWidth: 1.6 }) + L(114, 60, 114, 92, { strokeWidth: 1.6 })
    + [14, 38, 62, 86].map((x, i) => R(x, 34, 20, 24, { strokeWidth: 1.4, ...[HB, HR, HG, HB][i] })).join('') + lbl(65, 22, '4 cabem', { size: 16, fill: C.pen })
    + R(110, 72, 16, 18, { strokeWidth: 1.3, ...HR }) + cross(118, 81, 0.9) + lbl(80, 106, 'o 5º cai', { size: 15, fill: C.red }),
    'Na mesa cabem uns 4 blocos', 130, 110),
  nAlarme: () => svg(
    textLine(8, 50, [26, 34, 22, 24]).svg + Ci(70, 44, 5, SOLID(C.red)) + Ci(112, 44, 5, SOLID(C.red)) + Pa('M110 56 Q90 82 46 58', { ...RED, strokeWidth: 1.6 }) + head(46, 58, -2.6, { ...RED })
    + lbl(98, 24, 'espera!', { size: 18, fill: C.red }) + lbl(65, 98, 'volta e confere', { size: 15, fill: C.ink }),
    'Algo não fez sentido: os olhos voltam', 130, 108),
  nIndice: () => svg(
    card(42, 38, 46, 30, { t: 'índice', size: 13 }) + lbl(18, 16, 'imagem', { size: 14, fill: C.ink }) + lbl(110, 16, 'som', { size: 14, fill: C.ink }) + lbl(18, 104, 'gesto', { size: 14, fill: C.ink }) + lbl(110, 104, 'sentido', { size: 14, fill: C.ink })
    + arr([[46, 40], [26, 22]]) + arr([[84, 40], [104, 22]]) + arr([[46, 66], [24, 90]]) + arr([[84, 66], [104, 90]]),
    'O hipocampo guarda um índice que aponta para as peças', 130, 112),
  nMarca: () => svg(
    R(6, 50, 118, 20, { strokeWidth: 1.4, ...HG }) + R(56, 50, 26, 20, { strokeWidth: 1.4, ...SOLID('#E39A90') }) + flag(69, 48, 0.9)
    + lbl(69, 96, 'isto importa', { size: 17, fill: C.red }) + lbl(24, 40, 'o dia', { size: 14, fill: GR }),
    'A amígdala marca o trecho que importa', 130, 104),
  nMira: () => svg(
    Ci(100, 56, 34, { ...RED, strokeWidth: 1.6 }) + Ci(100, 56, 16, { ...RED, strokeWidth: 1.4 }) + Ci(100, 56, 4, SOLID(C.red))
    + dash(Pa('M14 70 Q50 20 84 28', { stroke: C.graf, strokeWidth: 1.3 }), '3 4') + dash(Pa('M14 70 Q56 34 112 74', { stroke: C.graf, strokeWidth: 1.3 }), '3 4') + arr([[14, 70], [56, 40], [98, 56]])
    + lbl(60, 102, 'ajuste fino', { size: 17, fill: C.pen }),
    'O cerebelo ajusta cada salto até acertar', 130, 108),

  // Cajal: barber's apprentice, drawing, bones, neurons
  oficioLeva: () => {
    const sc = (x, y) => Ci(x - 8, y + 14, 12, { strokeWidth: 1.5 }) + Ci(x + 8, y + 14, 12, { strokeWidth: 1.5 }) + L(x - 4, y + 9, x + 10, y - 18, { strokeWidth: 1.8 }) + L(x + 4, y + 9, x - 10, y - 18, { strokeWidth: 1.8 });
    const bone = (x, y) => L(x - 16, y, x + 16, y, { strokeWidth: 4 }) + [[-18, -4], [-18, 4], [18, -4], [18, 4]].map(([a, b]) => Ci(x + a, y + b, 8, { strokeWidth: 1.4, ...WHITE })).join('');
    const neu = (x, y) => Ci(x, y, 14, { ...PEN, ...HB, strokeWidth: 1.4 }) + [[-20, -14], [18, -16], [-16, 16], [22, 10], [0, 24]].map(([a, b]) => Cv([[x, y], [x + a * 0.6, y + b * 0.5], [x + a, y + b]], { strokeWidth: 1.2 })).join('');
    return svg(sc(30, 60) + arr([[50, 64], [74, 64]]) + bone(104, 64) + Pa('M88 86 L118 52', { strokeWidth: 1.2, stroke: GR }) + arr([[130, 64], [150, 64]]) + neu(174, 62)
      + lbl(30, 108, 'barbeiro', { size: 15, fill: C.ink }) + lbl(104, 108, 'desenho', { size: 15, fill: C.ink }) + lbl(174, 108, 'neurônios', { size: 15, fill: C.ink })
      + lbl(100, 138, 'um ofício leva a outro', { size: 16, fill: C.pen }), 'De aprendiz de barbeiro aos desenhos de neurônios');
  },
  nCaixa: () => svg(
    sertext(6, 24, [['CASA']], 16) + T(8, 52, 'casa', { size: 21, fill: C.ink }) + `<text x="6" y="80" font-family="Literata, Georgia, serif" font-size="16" font-style="italic" font-weight="700" fill="${C.ink}">Casa</text>`
    + arr([[60, 20], [80, 44]]) + arr([[60, 48], [80, 50]]) + arr([[60, 76], [80, 56]]) + box(82, 36, 44, 28, 'casa', { c: C.pen, size: 17 }) + lbl(65, 104, 'a mesma palavra', { size: 15, fill: C.pen }),
    'Qualquer fonte, a mesma palavra', 130, 110),
  nSilabas: () => svg(
    [['ce', 8], ['re', 48], ['bro', 88]].map(([t, x]) => box(x, 14, 34, 26, t, { c: C.ink, size: 17 }) + wave(x + 2, 58, 30, 4, 2)).join('')
    + lbl(65, 98, '/cérebro/', { size: 18, fill: C.red }),
    'Letras viram sons, sílaba por sílaba', 130, 108),
  nSomSentido: () => svg(
    wave(6, 46, 44, 9, 3) + lbl(28, 80, '/kaza/', { size: 17, fill: C.red }) + arr([[56, 46], [74, 46]])
    + Pg([[80, 44], [102, 22], [124, 44]], { strokeWidth: 1.5 }) + R(86, 44, 32, 30, { strokeWidth: 1.5, ...HB }) + R(98, 56, 8, 18, { strokeWidth: 1.2, ...WHITE })
    + lbl(102, 96, 'sentido', { size: 16, fill: C.pen }),
    'O som da palavra liga ao sentido', 130, 104),

  // a word's path through the map, with the area numbers
  caminhoMapa: () => {
    const nd = (x, y, n, t, c = C.pen) => box(x - 40, y - 16, 80, 32, '', { c }) + Ci(x - 40, y - 16, 18, { ...WHITE, stroke: C.pen, strokeWidth: 1.3 }) + `<text x="${x - 40}" y="${y - 12}" font-family="Literata, Georgia, serif" font-size="11" text-anchor="middle" fill="${C.pen}">${n}</text>` + lbl(x + 2, y + 5, t, { size: 15, fill: C.ink });
    return svg(
      nd(54, 40, 1, 'olhos') + arr([[96, 40], [114, 40]]) + nd(160, 40, 2, 'tálamo') + arr([[202, 40], [220, 40]]) + nd(266, 40, 3, 'traços') + arr([[308, 40], [326, 40]]) + nd(372, 40, 6, 'palavra')
      + Cv([[372, 58], [360, 96], [318, 112]], { ...PEN, strokeWidth: 1.5 }) + box(214, 98, 104, 28, '8 · 9 · 10', { c: C.red, size: 15 }) + lbl(266, 92, 'rota do som', { size: 13, fill: C.red })
      + Cv([[386, 58], [392, 140], [300, 170], [194, 156]], { ...PEN, strokeWidth: 1.5 }) + head(194, 156, Math.PI + 0.12, PEN) + lbl(330, 176, 'rota direta', { size: 13, fill: C.pen })
      + arr([[214, 112], [190, 130]]) + nd(150, 148, 11, 'sentido') + arr([[108, 148], [96, 148]]) + nd(54, 148, 7, 'cena', C.ink)
      + arr([[54, 166], [54, 184]]) + nd(54, 202, 14, 'memória', C.red) + lbl(250, 214, 'da luz à memória: o caminho de uma palavra pelo mapa', { size: 15, fill: C.ink }),
      'O caminho de uma palavra pelo mapa', 420, 226);
  },

  // ---------- chapter 3 ----------
  // H.M.'s surgery: the inner part of both temporal lobes, hippocampi included, removed
  hmCirurgia: () => svg(
    brain(100, 62, 112) + dash(E(92, 90, 44, 20, { ...RED, strokeWidth: 2 }), '5 4') + cross(92, 90, 0.8)
    + Pa('M92 101 Q90 118 96 126', { ...RED, strokeWidth: 1.3 }) + lbl(100, 142, 'retirado: o hipocampo', { size: 16, fill: C.red })
    + lbl(176, 18, 'frente →', { size: 14, fill: GR }),
    'A cirurgia retirou a parte interna dos lobos temporais, com o hipocampo'),

  // minutes later, the conversation is gone
  naoGrava: () => svg(
    fig(34, 132, 1) + speech(52, 26, 56, 30) + lbl(80, 46, 'oi, sou...', { size: 15, fill: C.ink })
    + clock(128, 70, 26, -90, 60) + lbl(128, 100, '10 min', { size: 14, fill: GR })
    + fig(168, 132, 1) + Pa('M150 30 L196 30 L196 60 L176 60 L168 70 L168 60 L150 60 Z', { strokeWidth: 1.4, ...WHITE }) + qm(174, 50, 0.85),
    'Minutos depois, a conversa sumiu'),

  // mirror drawing: errors fall over three days, yet every day it is 'new'
  estrelaEspelho: () => svg(
    Pg([[40, 18], [48, 40], [72, 40], [52, 54], [60, 78], [40, 64], [20, 78], [28, 54], [8, 40], [32, 40]], { strokeWidth: 1.8 })
    + Cv([[42, 20], [49, 42], [70, 41], [56, 55], [58, 74], [44, 64]], { ...PEN, strokeWidth: 1.4 })
    + chart(100, 96, 90, 70, [[0.05, 0.95], [0.35, 0.55], [0.7, 0.3], [1, 0.12]]) + lbl(148, 18, 'erros', { size: 15, fill: C.red })
    + lbl(108, 112, '1', { size: 14, fill: GR }) + lbl(144, 112, '2', { size: 14, fill: GR }) + lbl(182, 112, '3', { size: 14, fill: GR }) + lbl(146, 126, 'dias', { size: 13, fill: GR })
    + speech(10, 96, 82, 24) + lbl(51, 113, 'nunca fiz isso', { size: 14, fill: C.ink }),
    'Os erros caem em três dias, mas ele diz que nunca fez aquilo'),

  // the fingers know the shortcut; the head doesn't
  dedosSabem: () => svg(
    R(10, 78, 120, 44, { strokeWidth: 1.6, ...WHITE }) + [0, 1, 2].map(j => [0, 1, 2, 3, 4, 5, 6].map(i => R(16 + i * 16, 84 + j * 12, 12, 9, { strokeWidth: 0.9, ...(i === 2 && j === 1 ? SOLID('#E39A90') : WHITE) })).join('')).join('')
    + Pa('M40 76 Q46 56 56 60 Q62 50 68 58 Q74 50 80 60 L84 76', { strokeWidth: 1.6, ...WHITE })
    + thought(160, 40, 64, 34) + lbl(160, 46, 'atalho?', { size: 16, fill: C.red }) + lbl(164, 104, 'os dedos', { size: 16, fill: C.pen }) + lbl(164, 122, 'sabem', { size: 16, fill: C.pen }),
    'Os dedos sabem o atalho; a cabeça nem sempre'),

  // two memories: one you can tell, one you can do
  duasMemorias: () => svg(
    box(6, 10, 88, 96, '', { c: C.pen }) + lbl(50, 30, 'contar', { size: 18, fill: C.pen }) + speech(18, 42, 64, 24) + lbl(50, 59, 'o livro diz...', { size: 13, fill: C.ink }) + lbl(50, 96, 'hipocampo', { size: 14, fill: C.red })
    + box(106, 10, 88, 96, '', { c: C.ink }) + lbl(150, 30, 'fazer', { size: 18, fill: C.ink }) + fig(150, 90, 0.75, 'walk') + lbl(150, 102, '', {})
    + lbl(50, 128, 'atenção e', { size: 14, fill: C.ink }) + lbl(50, 144, 'lembrar depois', { size: 14, fill: C.ink }) + lbl(150, 128, 'repetição', { size: 14, fill: C.ink }) + lbl(150, 144, 'em silêncio', { size: 14, fill: C.ink }),
    'Memória de contar e memória de fazer'),

  // consolidation: replayed night after night, the cortex links the pieces by itself
  consolidar: () => svg(
    card(14, 56, 40, 26, { t: 'índice', size: 12 }) + [[86, 22], [86, 62], [86, 102]].map(([x, y]) => orb(x, y, 14)).join('') + arr([[54, 64], [78, 26]]) + arr([[54, 69], [78, 62]]) + arr([[54, 74], [78, 98]])
    + lbl(50, 136, 'no começo', { size: 14, fill: C.ink })
    + L(110, 14, 110, 132, { stroke: LG, strokeWidth: 1 }) + moon(124, 20, 7) + moon(140, 20, 7)
    + [[168, 30], [140, 96], [188, 96]].map(([x, y]) => orb(x, y, 14)).join('') + L(162, 36, 145, 89, { ...PEN, strokeWidth: 1.8 }) + L(174, 36, 186, 89, { ...PEN, strokeWidth: 1.8 }) + L(148, 96, 180, 96, { ...PEN, strokeWidth: 1.8 })
    + lbl(162, 136, 'depois de noites', { size: 14, fill: C.ink }),
    'Com as noites, o córtex liga as peças sozinho'),

  // Ebbinghaus's nonsense syllables and the stopwatch
  silabasDax: () => svg(
    box(14, 16, 84, 104, '', { c: C.ink }) + ['DAX', 'BOK', 'ZUF', 'MIP'].map((t, i) => lbl(56, 46 + i * 20, t, { size: 18, fill: C.ink })).join('')
    + clock(148, 52, 46, -90, 30) + L(148, 26, 148, 20, { strokeWidth: 2 }) + lbl(150, 102, '20 min, 1 dia,', { size: 14, fill: C.ink }) + lbl(150, 118, '1 mês...', { size: 14, fill: C.ink })
    + lbl(56, 140, 'sem sentido', { size: 15, fill: C.red }),
    'Sílabas sem sentido e o relógio'),

  // 68 in a row = 38 spread over three days
  espacado: () => {
    const tl = (x, y, n) => Array.from({ length: n }, (_, i) => L(x + (i % 10) * 5, y + Math.floor(i / 10) * 12, x + (i % 10) * 5, y + Math.floor(i / 10) * 12 + 9, { strokeWidth: 1.1, roughness: 0.4 })).join('');
    return svg(tl(10, 20, 68) + lbl(34, 120, '68 seguidas', { size: 15, fill: C.ink })
      + lbl(90, 64, '=', { size: 26, fill: C.red })
      + tl(112, 20, 13) + tl(112, 54, 13) + tl(112, 88, 12) + lbl(178, 30, 'dia 1', { size: 13, fill: GR }) + lbl(178, 64, 'dia 2', { size: 13, fill: GR }) + lbl(178, 98, 'dia 3', { size: 13, fill: GR })
      + lbl(146, 128, '38 espaçadas', { size: 15, fill: C.pen }) + lbl(100, 146, 'mesmo resultado, quase metade do esforço', { size: 13, fill: C.red }),
      '68 repetições seguidas valem 38 espaçadas');
  },

  // meaning hooks onto what you know; nonsense slips off
  sentidoSegura: () => svg(
    [[30, 40], [70, 24], [110, 44], [60, 70], [100, 84]].map(([x, y]) => orb(x, y, 14)).join('') + L(30, 40, 70, 24, { strokeWidth: 1.1 }) + L(70, 24, 110, 44, { strokeWidth: 1.1 }) + L(30, 40, 60, 70, { strokeWidth: 1.1 }) + L(60, 70, 100, 84, { strokeWidth: 1.1 }) + L(110, 44, 100, 84, { strokeWidth: 1.1 })
    + lbl(70, 112, 'o que você já sabe', { size: 14, fill: GR })
    + box(144, 14, 50, 22, 'sentido', { c: C.pen, size: 14 }) + arr([[150, 38], [118, 50]]) + check(176, 52, 0.9)
    + box(144, 80, 50, 22, 'DAX', { c: C.red, size: 14 }) + arr([[168, 104], [170, 124]], { stroke: C.red }) + lbl(186, 128, 'cai', { size: 15, fill: C.red }),
    'O que tem sentido se prende ao que você já sabe'),

  // depth of processing: the deeper the question, the more stays
  profundidade: () => svg(
    [['tem letra maiúscula?', 26, 20], ['rima com "pato"?', 66, 44], ['é um animal?', 106, 80]].map(([t, y, w]) => lbl(76, y, t, { size: 14, fill: C.ink }) + R(150, y - 12, w * 0.5, 12, { strokeWidth: 1.3, ...HB })).join('')
    + arr([[14, 16], [14, 112]], { strokeWidth: 1.6 }) + lbl(24, 132, 'mais fundo', { size: 14, fill: C.pen }) + lbl(172, 132, 'lembra', { size: 14, fill: C.pen }),
    'Quanto mais fundo no sentido, mais fica'),

  // nobody can draw the coin they hold every day
  moeda: () => svg(
    Ci(56, 62, 84, { strokeWidth: 1.8, ...WHITE }) + Ci(56, 62, 66, { strokeWidth: 1, stroke: GR }) + qm(46, 64, 1.1) + lbl(72, 58, '1?', { size: 18, fill: C.ink })
    + lbl(56, 130, 'de memória', { size: 15, fill: C.red })
    + Ci(150, 62, 70, { strokeWidth: 1.6, ...HG }) + lbl(150, 68, 'R$ 1', { size: 17, fill: C.ink }) + lbl(150, 130, 'a de verdade', { size: 15, fill: C.ink }),
    'Você vê a moeda todo dia e não consegue desenhá-la'),

  // ---------- chapter 4 ----------
  // a chess board, pieces as dots; groups circled
  xadrezReal: () => {
    const board = (x, y, s, pcs, o = {}) => R(x, y, s, s, { strokeWidth: 1.5, ...WHITE }) + [1, 2, 3, 4].map(i => L(x + i * s / 5, y, x + i * s / 5, y + s, { stroke: LG, strokeWidth: 0.8 }) + L(x, y + i * s / 5, x + s, y + i * s / 5, { stroke: LG, strokeWidth: 0.8 })).join('')
      + pcs.map(([i, j, c]) => Ci(x + (i + 0.5) * s / 5, y + (j + 0.5) * s / 5, s / 7, SOLID(c || C.ink))).join('');
    const P = [[0, 4], [1, 4], [1, 3], [3, 1, C.pen], [4, 1, C.pen], [4, 0, C.pen], [2, 2], [3, 3]];
    return svg(board(8, 20, 70, P) + lbl(43, 108, '5 segundos', { size: 14, fill: GR }) + arr([[86, 55], [110, 55]])
      + board(118, 20, 70, P.slice(0, 7)) + lbl(124, 120, 'mestre: 93%', { size: 15, fill: C.pen }) + lbl(124, 140, 'forte: 72%', { size: 15, fill: C.ink }),
      'Ver a posição por 5 segundos e montar de novo');
  },
  // random positions: the master's advantage disappears
  xadrezAcaso: () => {
    const board = (x, y, s, pcs) => R(x, y, s, s, { strokeWidth: 1.5, ...WHITE }) + [1, 2, 3, 4].map(i => L(x + i * s / 5, y, x + i * s / 5, y + s, { stroke: LG, strokeWidth: 0.8 }) + L(x, y + i * s / 5, x + s, y + i * s / 5, { stroke: LG, strokeWidth: 0.8 })).join('')
      + pcs.map(([i, j]) => Ci(x + (i + 0.5) * s / 5, y + (j + 0.5) * s / 5, s / 7, SOLID(C.ink))).join('');
    return svg(board(14, 16, 66, [[0, 4], [1, 4], [1, 3], [2, 2], [3, 3]]) + dash(E(30, 60, 40, 34, { ...PEN, strokeWidth: 1.4 }), '3 3') + lbl(47, 104, 'jogo real', { size: 15, fill: C.ink }) + lbl(47, 122, 'mestre vê blocos', { size: 14, fill: C.pen })
      + board(118, 16, 66, [[0, 1], [4, 4], [2, 0], [3, 2], [1, 3]]) + lbl(151, 104, 'ao acaso', { size: 15, fill: C.ink }) + lbl(151, 122, 'todos: 3 ou 4', { size: 14, fill: C.red }),
      'Num jogo real o mestre vê blocos; ao acaso, todos lembram 3 ou 4 peças');
  },
  // 3492 becomes a race time
  digitosCorrida: () => svg(
    T(10, 40, '3 4 9 2', { size: 24, fill: C.ink }) + lbl(46, 62, 'dígitos soltos', { size: 13, fill: GR }) + arr([[88, 34], [112, 34]])
    + T(118, 42, '3:49,2', { size: 26, fill: C.pen }) + lbl(156, 62, 'tempo da milha!', { size: 14, fill: C.pen })
    + fig(60, 140, 0.95, 'walk') + L(90, 140, 190, 140, { strokeWidth: 1.2, stroke: GR }) + flag(176, 138, 0.9) + lbl(140, 118, 'quase recorde', { size: 14, fill: C.red }),
    'Quatro dígitos viram um tempo de corrida'),
  // the beginner sees hair; the barber sees blocks
  corteBlocos: () => svg(
    Ci(46, 66, 64, { strokeWidth: 1.8, ...HG }) + lbl(46, 122, 'cabelo', { size: 16, fill: C.ink }) + lbl(46, 140, 'o iniciante', { size: 13, fill: GR })
    + Ci(150, 66, 64, { strokeWidth: 1.8, ...WHITE }) + Pa('M120 54 Q150 46 180 54', { ...PEN, strokeWidth: 1.4 }) + Pa('M122 76 Q150 84 178 76', { ...PEN, strokeWidth: 1.4 })
    + lbl(150, 46, 'topo', { size: 14, fill: C.pen }) + lbl(150, 70, 'lateral', { size: 14, fill: C.pen }) + lbl(150, 92, 'nuca', { size: 14, fill: C.pen })
    + lbl(150, 122, 'blocos', { size: 16, fill: C.pen }) + lbl(150, 140, 'o barbeiro', { size: 13, fill: GR }),
    'O iniciante vê cabelo; o barbeiro vê o corte em blocos'),
  // Stroop: say the ink colour, not the word
  stroop: () => svg(
    sertext(100, 40, [['AZUL', C.red]], 24, 'middle') + sertext(100, 74, [['VERMELHO', C.pen]], 22, 'middle') + sertext(100, 108, [['PRETO', C.red]], 22, 'middle')
    + lbl(100, 138, 'diga a cor da tinta, rápido', { size: 15, fill: C.ink }) + qm(176, 108, 0.9),
    'Efeito Stroop: a palavra atrapalha dizer a cor'),
  // prediction is graded: several likely words warm up at once
  preAtivacao: () => svg(
    sertext(8, 28, [['o gato subiu no ', C.ink], ['___', C.red]], 17) + [['telhado', 64], ['muro', 38], ['carro', 16]].map(([t, h], i) => R(30 + i * 56, 120 - h, 30, h, { strokeWidth: 1.4, ...[HB, HB, HG][i] }) + lbl(45 + i * 56, 138, t, { size: 14, fill: C.ink })).join('')
    + L(20, 120, 190, 120, { strokeWidth: 1.4 }) + lbl(150, 52, 'aquece várias', { size: 14, fill: C.pen }),
    'A previsão aquece várias palavras prováveis de uma vez'),
  // short links run by themselves; long links need a goal
  ligacoesCurtas: () => svg(
    sertext(8, 36, [['Ana chegou. ', C.ink], ['Ela', C.pen], [' sorriu.', C.ink]], 17) + Pa('M110 42 Q70 66 26 42', { ...PEN, strokeWidth: 1.4 }) + head(26, 42, -2.5, PEN) + lbl(70, 76, 'sozinho', { size: 14, fill: C.pen }) + check(118, 70, 0.8)
    + bookC(12, 92, 26, 36, { t: '2' }) + bookC(160, 92, 26, 36, { t: '5' }) + dash(Pa('M156 100 Q100 74 44 100', { ...RED, strokeWidth: 1.4 }), '4 4') + head(44, 100, 2.6, RED) + lbl(100, 136, 'precisa de objetivo', { size: 14, fill: C.red }),
    'Ligações curtas são automáticas; as longas precisam de objetivo'),
  // load the context before reading
  carregarContexto: () => svg(
    box(6, 12, 54, 24, 'tema', { c: C.pen, size: 14 }) + box(6, 46, 54, 24, 'termos', { c: C.pen, size: 14 }) + box(6, 80, 54, 24, 'perguntas', { c: C.pen, size: 13 })
    + arr([[62, 24], [92, 52]]) + arr([[62, 58], [92, 60]]) + arr([[62, 92], [92, 68]]) + headP(104, 120, 0.8) + arr([[160, 70], [176, 70]]) + bookO(186, 58, 26)
    + lbl(100, 144, 'antes de abrir o livro', { size: 14, fill: C.ink }),
    'Carregar tema, termos e perguntas antes de ler'),
  // Recht & Leslie: knowing baseball mattered more than reading well
  quatroGrupos: () => svg(
    L(30, 112, 194, 112, { strokeWidth: 1.4 }) + [['lê bem', 'sabe', 78, HB], ['lê mal', 'sabe', 70, HB], ['lê bem', 'não sabe', 38, HG], ['lê mal', 'não sabe', 30, HG]].map(([a, b, h, H], i) => R(38 + i * 40, 112 - h, 26, h, { strokeWidth: 1.4, ...H }) + lbl(51 + i * 40, 128, a, { size: 12, fill: C.ink }) + lbl(51 + i * 40, 142, b, { size: 12, fill: i < 2 ? C.pen : GR })).join('')
    + lbl(110, 18, 'o que entenderam', { size: 14, fill: C.ink }) + Ci(91, 38, 26, { ...RED, strokeWidth: 1.4 }) + Pa('M106 30 Q130 26 140 40', { ...RED, strokeWidth: 1.2 }) + lbl(160, 54, 'sabe de beisebol,', { size: 12, fill: C.red }) + lbl(160, 66, 'mesmo lendo mal', { size: 12, fill: C.red }),
    'Quem sabia do jogo entendeu mais, mesmo lendo mal'),
  // with knowledge the text flows; without it every step costs
  fluiTexto: () => svg(
    lbl(40, 30, 'com', { size: 15, fill: C.pen }) + Cv([[64, 30], [100, 22], [140, 34], [190, 26]], { ...PEN, strokeWidth: 2 }) + head(190, 26, -0.15, PEN)
    + lbl(40, 92, 'sem', { size: 15, fill: C.red }) + Pl([[64, 92], [76, 80], [88, 96], [100, 78], [112, 98], [124, 82], [136, 96], [150, 80], [162, 98]], { ...RED, strokeWidth: 1.6 }) + [76, 100, 124, 150].map(x => Ci(x, 74, 5, SOLID(C.red))).join('')
    + lbl(100, 132, 'saber do assunto', { size: 15, fill: C.ink }),
    'Com conhecimento o texto flui; sem ele, cada passo trava'),
  // you learn an unknown word in about 1 of 7 encounters
  quinzePorCento: () => svg(
    Array.from({ length: 7 }, (_, i) => bookC(8 + i * 27, 40, 20, 28)).join('') + check(8 + 6 * 27 + 10, 86, 1) + Array.from({ length: 6 }, (_, i) => Ci(18 + i * 27, 86, 5, SOLID(LG))).join('')
    + lbl(100, 26, '"efêmero"', { size: 16, fill: C.pen }) + lbl(100, 120, '1 em cada 7 encontros', { size: 15, fill: C.ink }) + lbl(100, 140, '≈ 15%', { size: 16, fill: C.red }),
    'Uma palavra nova é aprendida em uns 15% dos encontros'),
  // 98%: one unknown word in fifty
  noventaOito: () => svg(
    Array.from({ length: 50 }, (_, i) => { const x = 20 + (i % 10) * 18, y = 20 + Math.floor(i / 10) * 18; return i === 27 ? Ci(x, y, 9, SOLID(C.red)) : Ci(x, y, 7, SOLID(C.pen)); }).join('')
    + lbl(100, 128, '1 desconhecida em 50', { size: 15, fill: C.ink }),
    '98%: uma palavra desconhecida a cada cinquenta'),
  // read more, read better
  espiral: () => svg(
    Pa('M54 66 Q60 22 100 22 Q140 22 146 60', { ...PEN, strokeWidth: 1.8 }) + head(146, 60, 1.45, PEN) + Pa('M146 86 Q140 128 100 128 Q60 128 54 92', { ...PEN, strokeWidth: 1.8 }) + head(54, 92, -1.7, PEN)
    + lbl(42, 82, 'lê mais', { size: 16, fill: C.ink }) + lbl(160, 78, 'lê melhor', { size: 16, fill: C.pen }) + lbl(100, 80, 'e de novo', { size: 13, fill: GR }),
    'Quem lê mais lê melhor, e quem lê melhor lê mais'),
  // habit automaticity: about 66 days, not 21
  curva66: () => svg(
    chart(20, 116, 170, 90, [[0, 0.02], [0.15, 0.4], [0.3, 0.68], [0.45, 0.85], [0.7, 0.94], [1, 0.97]], { stroke: C.pen })
    + dash(L(48, 116, 48, 30, { ...RED, strokeWidth: 1.3 }), '3 3') + cross(48, 40, 0.7) + lbl(48, 134, '21', { size: 15, fill: C.red })
    + dash(L(97, 116, 97, 28, { stroke: C.pen, strokeWidth: 1.3 }), '3 3') + lbl(97, 134, '66 dias', { size: 15, fill: C.pen }) + lbl(150, 134, '18 a 254', { size: 13, fill: GR })
    + lbl(150, 54, 'automático', { size: 14, fill: C.ink }),
    'O hábito chega perto do automático em uns 66 dias'),

  // ---------- chapter 5 ----------
  // the same list learned in the morning or just before bed
  manhaNoite: () => svg(
    sun(30, 30, 10) + card(14, 52, 34, 40) + speech(60, 40, 34, 18) + speech(70, 70, 30, 16) + lbl(48, 122, 'decorar de manhã', { size: 14, fill: C.ink }) + lbl(48, 138, 'e viver o dia', { size: 14, fill: C.ink })
    + L(108, 16, 108, 140, { stroke: LG, strokeWidth: 1 }) + moon(130, 28, 10) + card(124, 50, 34, 40) + bed(118, 120, 76, { zzz: false }) + lbl(156, 138, 'antes de deitar', { size: 14, fill: C.ink }),
    'A lista decorada de manhã ou logo antes de dormir'),
  // forgetting: awake keeps falling, asleep nearly stops after 2 hours
  curvaSonoAcordado: () => svg(
    Pl([[24, 18], [24, 118], [190, 118]], { strokeWidth: 1.5 })
    + Cv([[26, 24], [50, 62], [80, 74], [130, 78], [186, 80]], { ...PEN, strokeWidth: 2 }) + Cv([[26, 24], [50, 66], [80, 86], [130, 100], [186, 110]], { ...RED, strokeWidth: 2 })
    + lbl(160, 70, 'dormindo', { size: 15, fill: C.pen }) + lbl(150, 100, 'acordado', { size: 15, fill: C.red })
    + [['1', 38], ['2', 56], ['4', 92], ['8 h', 180]].map(([t, x]) => lbl(x, 136, t, { size: 13, fill: GR })).join('') + lbl(58, 18, 'o que sobra', { size: 13, fill: GR }),
    'Dormindo, o esquecimento quase para; acordado, segue caindo'),
  // the day's new experiences pile on top of the old memory; the night brings nothing new
  interferencia: () => svg(
    sun(20, 22, 8) + orb(50, 112, 20) + [[34, 88, 26], [58, 80, 24], [40, 64, 30], [62, 50, 22], [44, 36, 28]].map(([x, y, w], i) => R(x - w / 2, y - 8, w, 14, { strokeWidth: 1.3, ...[HG, HR, HG, HB, HG][i] })).join('')
    + lbl(50, 142, 'o dia passa por cima', { size: 13, fill: C.ink })
    + L(104, 16, 104, 140, { stroke: LG, strokeWidth: 1 }) + moon(130, 26, 9) + orb(152, 112, 20) + lbl(152, 76, 'nada novo', { size: 14, fill: C.pen }) + lbl(152, 142, 'a noite protege', { size: 13, fill: C.ink }),
    'De dia o novo passa por cima do velho; à noite não chega nada novo'),
  // Rotina needs a sleep tab
  abaSono: () => svg(
    R(56, 8, 88, 132, { strokeWidth: 1.8, ...WHITE }) + R(62, 20, 76, 100, { strokeWidth: 1, ...WHITE })
    + [['hábitos', 34], ['treino', 54], ['dinheiro', 74]].map(([t, y]) => box(68, y - 10, 64, 16, t, { c: GR, size: 12 })).join('')
    + box(68, 86, 64, 22, '+ sono', { c: C.pen, size: 15 }) + moon(124, 97, 5) + lbl(172, 100, 'faltava', { size: 14, fill: C.red }) + arr([[160, 104], [138, 98]], { stroke: C.red }),
    'O app ganha uma aba para o sono'),
  // three instruments in sync: slow waves, spindles, ripples
  tresInstrumentos: () => {
    const slow = Cv(Array.from({ length: 21 }, (_, i) => [20 + i * 8.5, 34 - 16 * Math.sin(i * Math.PI / 10 * 2)]), { ...PEN, strokeWidth: 1.8 });
    const spin = x => Cv(Array.from({ length: 11 }, (_, i) => [x + i * 3, 78 + (i % 2 ? 1 : -1) * 7 * Math.sin(i * Math.PI / 10)]), { stroke: C.ink, strokeWidth: 1.4 });
    const rip = x => Cv(Array.from({ length: 9 }, (_, i) => [x + i * 2, 118 + (i % 2 ? 1 : -1) * 4]), { ...RED, strokeWidth: 1.3 });
    return svg(slow + L(20, 78, 192, 78, { stroke: LG, strokeWidth: 0.8 }) + spin(26) + spin(110) + L(20, 118, 192, 118, { stroke: LG, strokeWidth: 0.8 }) + rip(36) + rip(120)
      + dash(L(41, 12, 41, 128, { stroke: GR, strokeWidth: 1 }) + L(125, 12, 125, 128, { stroke: GR, strokeWidth: 1 }), '2 4')
      + lbl(196, 60, 'córtex', { size: 13, fill: C.pen, anchor: 'end' }) + lbl(196, 98, 'tálamo', { size: 13, fill: C.ink, anchor: 'end' }) + lbl(196, 138, 'hipocampo', { size: 13, fill: C.red, anchor: 'end' }),
      'Ondas lentas, fusos e reprises encaixados no mesmo compasso');
  },
  // the night replays only what passed the gate
  reprisaOQueEntrou: () => svg(
    L(66, 30, 66, 110, { strokeWidth: 3 }) + L(66, 30, 82, 30, { strokeWidth: 3 }) + L(66, 110, 82, 110, { strokeWidth: 3 })
    + orb(30, 70, 16) + orb(18, 40, 14, { h: HG }) + cross(18, 40, 0.7) + orb(22, 106, 14, { h: HG }) + cross(22, 106, 0.7) + arr([[40, 70], [86, 70]])
    + moon(120, 26, 9) + strip(100, 52, 3, 30, 24) + [119, 149, 179].map(x => orb(x, 70, 12)).join('')
    + lbl(150, 116, 'reprisa só', { size: 14, fill: C.ink }) + lbl(150, 132, 'o que entrou', { size: 14, fill: C.pen }) + lbl(36, 134, 'atenção', { size: 14, fill: C.ink }),
    'À noite o cérebro reprisa só o que passou pelo portão'),
  // the sleep advantage is real, and smaller once corrected
  vantagemSono: () => svg(
    L(16, 116, 194, 116, { strokeWidth: 1.4 }) + R(26, 30, 24, 86, { strokeWidth: 1.4, ...HB }) + R(54, 64, 24, 52, { strokeWidth: 1.4, ...HR })
    + R(122, 50, 24, 66, { strokeWidth: 1.4, ...HB }) + R(150, 64, 24, 52, { strokeWidth: 1.4, ...HR })
    + lbl(52, 134, 'antes', { size: 14, fill: C.ink }) + lbl(148, 134, 'corrigido', { size: 14, fill: C.ink })
    + lbl(60, 18, 'dormiu', { size: 13, fill: C.pen }) + lbl(104, 18, 'acordado', { size: 13, fill: C.red }) + lbl(148, 34, 'menor, mas real', { size: 13, fill: C.pen }),
    'A vantagem do sono encolhe quando corrigida, mas continua lá'),
  // an all-nighter blocks tomorrow's learning
  virarNoite: () => svg(
    moon(20, 20, 9) + clock(52, 30, 30, -90, 90) + fig(40, 128, 0.9, 'read') + R(64, 98, 50, 6, { strokeWidth: 1.3 }) + lbl(56, 146, 'a noite toda', { size: 13, fill: C.ink })
    + arr([[110, 64], [128, 64]]) + headP(140, 128, 0.7) + box(132, 30, 56, 22, 'cheio', { c: C.red, size: 14 }) + cross(176, 92, 0.8) + lbl(162, 146, 'não grava o novo', { size: 13, fill: C.red }),
    'Virar a noite atrapalha aprender no dia seguinte'),
  // irregular bedtimes
  horariosIrregulares: () => svg(
    lbl(24, 20, 'hora de dormir', { size: 13, fill: GR, anchor: 'start' }) + L(16, 60, 190, 60, { stroke: LG, strokeWidth: 0.8 }) + [44, 70, 30, 84, 52, 22, 76].map((y, i) => Ci(28 + i * 26, y, 8, SOLID(C.red))).join('') + lbl(100, 100, 'irregular', { size: 14, fill: C.red })
    + L(16, 124, 190, 124, { stroke: LG, strokeWidth: 0.8 }) + [0, 1, 2, 3, 4, 5, 6].map(i => Ci(28 + i * 26, 124, 8, SOLID(C.pen))).join('') + lbl(100, 146, 'no mesmo horário', { size: 14, fill: C.pen }),
    'Horários irregulares de sono contra o mesmo horário'),
  // deep sleep closes the door to new material
  portaFechada: () => svg(
    bed(6, 136, 120, { zzz: false }) + lbl(30, 82, 'N3', { size: 14, fill: C.pen })
    + R(92, 26, 24, 50, { strokeWidth: 1.7, ...HG }) + Ci(110, 52, 4, SOLID(C.ink)) + R(164, 34, 28, 30, { strokeWidth: 1.4, ...WHITE }) + lbl(178, 80, 'aula', { size: 13, fill: GR })
    + [0, 1, 2].map(i => Pa(`M${156 - i * 11} ${38 - i * 3} Q${148 - i * 11} 50 ${156 - i * 11} ${62 + i * 3}`, { ...PEN, strokeWidth: 1.3 })).join('') + cross(126, 50, 0.9)
    + lbl(46, 30, 'a porta fecha', { size: 15, fill: C.red }) + lbl(46, 48, 'para o novo', { size: 15, fill: C.red }),
    'No sono profundo o cérebro fecha a porta para o que é novo'),
  // the same scent while studying and during deep sleep
  pistaCheiro: () => {
    const rose = (x, y) => Ci(x, y, 16, { ...RED, ...HR, strokeWidth: 1.3 }) + Cv([[x - 4, y], [x, y - 4], [x + 4, y]], { ...RED, strokeWidth: 1 }) + L(x, y + 8, x, y + 24, { strokeWidth: 1.3 });
    return svg(fig(30, 110, 0.85, 'read') + rose(66, 70) + Cv([[66, 58], [62, 48], [68, 40]], { stroke: GR, strokeWidth: 1 }) + lbl(44, 134, 'estudando', { size: 14, fill: C.ink })
      + L(100, 16, 100, 140, { stroke: LG, strokeWidth: 1 }) + moon(118, 24, 8) + bed(112, 114, 84, { zzz: false }) + rose(178, 70) + orb(150, 60, 16) + rays(150, 60, 11, 16, 5, -150, -30, { stroke: C.pen })
      + lbl(156, 134, 'o mesmo cheiro', { size: 14, fill: C.ink }), 'Uma pista do estudo reapresentada no sono profundo');
  },

  // ---------- chapter 6 ----------
  // ideas rising in crowds and colliding until two hook together
  ideiasMultidao: () => svg(
    headP(60, 140, 1) + [[44, 74], [60, 62], [72, 82], [40, 96], [62, 100]].map(([x, y], i) => orb(x, y, 12, { h: i % 2 ? HG : HB })).join('')
    + [[54, 70], [66, 74]].map(([x, y]) => L(x, y, x + 3, y + 3, { ...RED, strokeWidth: 1.3 })).join('')
    + arr([[110, 80], [132, 80]]) + orb(150, 80, 16) + orb(168, 80, 16) + L(158, 80, 160, 80, { ...PEN, strokeWidth: 3 }) + lbl(160, 112, 'duas se encaixam', { size: 14, fill: C.pen })
    + lbl(64, 26, 'ideias em multidão', { size: 14, fill: C.ink }) + moon(170, 26, 9),
    'Ideias se chocam até duas se encaixarem'),
  // the idea arrives far from the desk, on the bus step
  degrauOnibus: () => svg(
    R(96, 30, 96, 74, { strokeWidth: 1.6, ...WHITE }) + R(106, 42, 22, 18, { strokeWidth: 1.1 }) + R(136, 42, 22, 18, { strokeWidth: 1.1 }) + R(166, 42, 18, 18, { strokeWidth: 1.1 }) + Ci(116, 112, 18, { strokeWidth: 1.5 }) + Ci(174, 112, 18, { strokeWidth: 1.5 })
    + L(84, 100, 98, 100, { strokeWidth: 2.2 }) + fig(74, 140, 1, 'walk') + bulb(74, 46, 0.8)
    + lbl(30, 40, 'longe', { size: 15, fill: C.pen }) + lbl(30, 58, 'da mesa', { size: 15, fill: C.pen }),
    'A ideia chega no degrau do ônibus, longe da mesa'),
  // notes scribbled at night, unreadable in the morning
  bilheteIlegivel: () => svg(
    moon(22, 22, 9) + R(40, 34, 74, 84, { strokeWidth: 1.5, ...WHITE, ...{} }) + [52, 66, 80, 94].map((y, i) => Pl([[48, y], [58, y - 5], [66, y + 3], [76, y - 4], [86, y + 2], [96, y - 3], [106, y + 1]].slice(0, 7 - i), { strokeWidth: 1.2 })).join('')
    + arr([[122, 76], [140, 76]]) + sun(166, 30, 8) + qm(166, 84, 1.3) + lbl(84, 138, 'de noite', { size: 14, fill: C.ink }) + lbl(166, 138, 'de manhã', { size: 14, fill: C.ink }),
    'O bilhete da noite ilegível de manhã'),
  // Loewi: the liquid from the first heart slows the second
  doisCoracoes: () => svg(
    jar(16, 40, 50, 66, 0.7) + heart(41, 84, 1.3) + jar(130, 40, 50, 66, 0.7) + heart(155, 84, 1.3)
    + Pa('M20 30 Q30 10 46 22', { ...RED, strokeWidth: 1.4 }) + lbl(30, 20, '', {}) + lbl(18, 16, 'nervo', { size: 13, fill: C.red })
    + arr([[70, 50], [100, 34], [128, 50]]) + lbl(99, 26, 'o líquido', { size: 14, fill: C.pen })
    + lbl(41, 126, 'desacelera', { size: 14, fill: C.ink }) + lbl(155, 126, 'também!', { size: 14, fill: C.red }) + lbl(100, 146, 'algo químico saiu do nervo', { size: 14, fill: C.pen }),
    'Dois corações de rã: o líquido do primeiro desacelera o segundo'),
  // finished at night, watch again in the morning
  dormirAssistir: () => svg(
    moon(18, 20, 8) + strip(8, 34, 4, 22, 18) + check(98, 50, 0.9) + lbl(50, 82, 'pronto?', { size: 14, fill: C.ink })
    + arr([[100, 60], [116, 76]]) + sun(182, 74, 7) + strip(100, 92, 4, 22, 18) + dash(Ci(146, 110, 22, { ...RED, strokeWidth: 1.5 }), '3 3')
    + lbl(146, 146, 'o tropeço aparece', { size: 14, fill: C.red }),
    'De manhã o tropeço que ninguém via aparece'),
  // a light activity in the break helps; a demanding one shrinks the effect
  pausaLeve: () => svg(
    fig(40, 110, 1, 'walk') + bulb(70, 40, 0.7) + lbl(40, 134, 'atividade leve', { size: 14, fill: C.pen })
    + L(100, 16, 100, 140, { stroke: LG, strokeWidth: 1 }) + fig(150, 110, 1, 'think') + box(160, 30, 36, 22, '7×8', { c: C.ink, size: 14 }) + bulb(126, 40, 0.6, { off: true }) + lbl(150, 134, 'tarefa pesada', { size: 14, fill: C.red }),
    'Pausa leve ajuda; pausa exigente encolhe o efeito'),
  // sleep helps find the hidden shortcut, if you trained before
  sonoAtalho: () => svg(
    L(30, 112, 190, 112, { strokeWidth: 1.4 }) + R(52, 112 - 70, 34, 70, { strokeWidth: 1.4, ...HB }) + R(124, 112 - 27, 34, 27, { strokeWidth: 1.4, ...HR })
    + lbl(69, 32, '59%', { size: 16, fill: C.pen }) + lbl(141, 78, '23%', { size: 16, fill: C.red }) + lbl(69, 130, 'dormiu', { size: 14, fill: C.pen }) + lbl(141, 130, 'acordado', { size: 14, fill: C.red })
    + lbl(100, 16, 'acharam o atalho', { size: 14, fill: C.ink }),
    'Dormindo depois de treinar, 59% acharam o atalho; acordados, 23%'),
  // the edge of sleep (N1) beat both staying awake and sleeping deeper
  beiraSono: () => svg(
    L(20, 112, 190, 112, { strokeWidth: 1.4 }) + [['acordado', 31, HG], ['beira (N1)', 83, HB], ['dormiu fundo', 14, HG]].map(([t, v, H], i) => R(32 + i * 56, 112 - v * 0.9, 34, v * 0.9, { strokeWidth: 1.4, ...H }) + lbl(49 + i * 56, 106 - v * 0.9, v + '%', { size: 15, fill: i === 1 ? C.pen : C.ink }) + lbl(49 + i * 56, 130, t, { size: 13, fill: C.ink })).join('')
    + lbl(100, 148, 'acharam o atalho depois', { size: 13, fill: GR }),
    'Na beira do sono, 83% acharam o atalho'),
  // two popular claims that failed replication
  naoSobreviveu: () => svg(
    box(10, 18, 86, 60, '', { c: C.ink }) + lbl(53, 40, 'distrair-se', { size: 14, fill: C.ink }) + lbl(53, 58, 'decide melhor', { size: 14, fill: C.ink }) + cross(92, 20, 1.2)
    + box(104, 18, 86, 60, '', { c: C.ink }) + lbl(147, 40, 'mente vagando', { size: 14, fill: C.ink }) + lbl(147, 58, '= criatividade', { size: 14, fill: C.ink }) + cross(186, 20, 1.2)
    + lbl(53, 100, '399 pessoas', { size: 13, fill: GR }) + lbl(147, 100, '443 pessoas', { size: 13, fill: GR }) + lbl(100, 132, 'não se repetiram', { size: 15, fill: C.red }),
    'Duas ideias populares que não se repetiram'),
  // the pause lifts you out of a wrong groove
  fixacaoErrada: () => svg(
    Pa('M20 100 Q40 40 70 70 Q90 92 70 106 Q50 118 52 90 Q56 66 80 80', { stroke: C.red, strokeWidth: 1.8 }) + lbl(48, 134, 'preso na ideia errada', { size: 13, fill: C.red })
    + arr([[94, 70], [112, 56]], { stroke: C.graf }) + lbl(104, 40, 'pausa', { size: 14, fill: C.ink })
    + Cv([[120, 104], [146, 64], [180, 40]], { ...PEN, strokeWidth: 1.8 }) + flag(182, 46, 0.8) + lbl(160, 134, 'outro caminho', { size: 13, fill: C.pen }),
    'A pausa solta a fixação numa ideia errada'),
  // one reading, many recalls
  umaLeituraVarias: () => svg(
    bookO(34, 56, 52) + lbl(34, 104, '1 leitura', { size: 15, fill: C.ink })
    + [['dia 1', 86], ['dia 2', 116], ['7 dias', 146], ['30 dias', 176]].map(([t, x]) => thought(x, 46, 26, 20) + lbl(x, 51, '✓', { size: 13, fill: C.pen }) + lbl(x, 82, t, { size: 12, fill: GR })).join('')
    + lbl(132, 112, 'várias lembranças', { size: 15, fill: C.pen }),
    'Uma leitura, várias lembranças'),
  // ---------- chapter 7 ----------
  // Bransford & Johnson: only the title BEFORE doubled the ideas recalled
  tresGrupos: () => svg(
    [['sem', 'título', 3, HG], ['título', 'depois', 3, HG], ['título', 'antes', 6, HB]].map(([a, b, n, H], i) => {
      const x = 22 + i * 60, c = i === 2 ? C.pen : C.ink;
      return Array.from({ length: n }, (_, j) => R(x, 112 - (j + 1) * 13, 40, 10, { strokeWidth: 1.2, ...H })).join('')
        + lbl(x + 20, 112 - n * 13 - 8, String(n), { size: 18, fill: c }) + lbl(x + 20, 130, a, { size: 13, fill: c }) + lbl(x + 20, 144, b, { size: 13, fill: c });
    }).join('') + L(12, 114, 192, 114, { strokeWidth: 1.4 }) + lbl(64, 30, 'ideias lembradas', { size: 14, fill: GR }),
    'Só quem soube o título antes lembrou o dobro de ideias'),
  // the meta-analysis split: guessing first vs only reading the question
  palpiteBarras: () => svg(
    L(20, 112, 190, 112, { strokeWidth: 1.4 })
    + R(46, 22, 40, 90, { strokeWidth: 1.4, ...HB }) + lbl(66, 16, '0,65', { size: 16, fill: C.pen })
    + R(120, 82, 40, 30, { strokeWidth: 1.4, ...HG }) + lbl(140, 76, '0,22', { size: 16, fill: C.ink })
    + lbl(66, 130, 'chutou', { size: 14, fill: C.pen }) + lbl(66, 145, 'um palpite', { size: 14, fill: C.pen })
    + lbl(140, 130, 'só leu', { size: 14, fill: C.ink }) + lbl(140, 145, 'a pergunta', { size: 14, fill: C.ink }),
    'Quem chutou um palpite antes de ler teve efeito 0,65; quem só leu a pergunta, 0,22'),
  // questions are spotlights: only the asked parts of the page light up
  holofotes: () => {
    let s = R(62, 30, 112, 98, { strokeWidth: 1.5, ...WHITE });
    [42, 54, 66, 78, 90, 102, 114].forEach((y, i) => {
      const hot = i === 1 || i === 4;
      if (hot) s += Pg([[30, y - 2], [62, y - 9], [62, y + 9]], { stroke: C.pen, strokeWidth: 0.9, ...hatch(C.azul, 3.2) })
        + R(64, y - 8, 108, 16, fillOnly(hatch(C.azul, 3.2))) + qm(20, y + 6, 1);
      s += L(72, y, 164, y, { stroke: hot ? C.pen : LG, strokeWidth: hot ? 4.2 : 3, roughness: 0.5 });
    });
    return svg(s + lbl(110, 146, 'só o perguntado acende', { size: 14, fill: C.pen }), 'As perguntas são holofotes: só o trecho perguntado acende');
  },
  // knowing what to look for: the relevant lines get learned, same reading time
  objetivoLeitura: () => svg(
    box(6, 30, 64, 46, '', { c: C.pen }) + lbl(38, 48, 'procuro:', { size: 14, fill: C.pen }) + lbl(38, 67, 'o preço', { size: 14, fill: C.ink })
    + arr([[72, 53], [94, 53]])
    + R(98, 14, 86, 102, { strokeWidth: 1.5, ...WHITE })
    + [26, 38, 50, 62, 74, 86, 98].map((y, i) => { const hot = i === 2 || i === 5; return L(106, y, 176, y, { stroke: hot ? C.pen : LG, strokeWidth: hot ? 4.2 : 3, roughness: 0.5 }) + (hot ? check(190, y - 2, 0.6) : ''); }).join('')
    + clock(38, 104, 26, -60, 60) + lbl(38, 136, 'mesmo tempo', { size: 13, fill: C.ink }) + lbl(141, 136, 'guarda o trecho', { size: 13, fill: C.pen }),
    'Sabendo o que procurar, guarda os trechos certos no mesmo tempo de leitura'),
  // the guess commits; when the text contradicts it, the surprise records
  palpiteSurpresa: () => svg(
    thought(44, 34, 70, 36) + lbl(44, 40, 'chuto A', { size: 14, fill: C.ink }) + lbl(36, 80, 'palpite', { size: 13, fill: GR })
    + R(134, 12, 58, 44, { strokeWidth: 1.5, ...WHITE }) + lbl(163, 40, 'é B', { size: 17, fill: C.pen }) + lbl(163, 74, 'o texto', { size: 13, fill: GR })
    + lbl(102, 52, '!', { size: 44, fill: C.red })
    + arr([[102, 62], [102, 94]], { stroke: C.red }) + drawer(72, 100, 60, 26) + lbl(102, 146, 'a surpresa grava', { size: 14, fill: C.red }),
    'O palpite errado vira surpresa, e a surpresa grava'),
  // inspection builds the hanger each paragraph will hang on
  cabide: () => svg(
    L(16, 12, 184, 12, { strokeWidth: 2 })
    + Pa('M100 34 L100 24 Q100 6 110 8 Q117 10 114 17', { strokeWidth: 1.7 })
    + Pg([[100, 34], [24, 64], [176, 64]], { strokeWidth: 1.8 }) + lbl(100, 58, 'o mapa', { size: 13, fill: C.pen })
    + [48, 100, 152].map((x, i) => L(x, 64, x, 76, { strokeWidth: 1.2 }) + box(x - 20, 76, 40, 44, '') + [86, 94, 102, 110].map(y => L(x - 14, y, x + 14, y, { stroke: LG, strokeWidth: 2.4, roughness: 0.4 })).join('')
      + lbl(x, 136, '§' + (i + 1), { size: 13, fill: C.ink })).join('')
    + lbl(100, 150, 'cada parágrafo no seu gancho', { size: 13, fill: C.ink }),
    'A inspeção monta o cabide onde cada parágrafo é pendurado', 200, 156),
  // with knowledge the links arrive alone; without it each step is a problem
  conhecimentoFlui: () => {
    let s = lbl(8, 20, 'com conhecimento', { size: 13, fill: C.pen, anchor: 'start' }) + lbl(8, 86, 'sem conhecimento', { size: 13, fill: C.red, anchor: 'start' });
    [0, 1, 2, 3].forEach(i => {
      const x = 8 + i * 44;
      s += box(x, 30, 30, 20, '') + L(x + 5, 40, x + 25, 40, { stroke: LG, strokeWidth: 3, roughness: 0.4 })
        + box(x, 96, 30, 20, '') + L(x + 5, 106, x + 25, 106, { stroke: LG, strokeWidth: 3, roughness: 0.4 });
      if (i < 3) s += Cv([[x + 30, 40], [x + 37, 33], [x + 44, 40]], { ...PEN, strokeWidth: 1.7 }) + qm(x + 37, 112, 0.6);
    });
    return svg(s + lbl(186, 46, 'flui', { size: 14, fill: C.pen }) + lbl(100, 142, 'cada passo vira um problema', { size: 13, fill: C.red }),
      'Com conhecimento as frases se ligam sozinhas; sem ele, cada passo vira um problema');
  },
  // narrow (inside exercise cards)
  tituloPergunta: () => svg(
    lbl(65, 14, 'subtítulo', { size: 13, fill: GR }) + box(8, 20, 114, 28, 'Memória', { c: C.ink, size: 15 })
    + arr([[65, 52], [65, 68]]) + box(8, 72, 114, 28, 'quanto cabe?', { c: C.red, size: 15, fill: C.red }),
    'O subtítulo vira pergunta', 130, 106),
  linhaObjetivo: () => svg(
    bookC(34, 44, 66, 60) + R(14, 10, 102, 50, { strokeWidth: 1.5, ...WHITE, stroke: C.pen }) + Ci(65, 14, 7, { ...SOLID(C.red) })
    + lbl(65, 32, 'por que leio?', { size: 14, fill: C.pen }) + lbl(65, 50, 'onde vou usar?', { size: 14, fill: C.pen }),
    'Uma linha de objetivo presa no livro', 130, 108),
  triagemSumario: () => svg(
    box(6, 4, 118, 116, '', { c: C.ink }) + lbl(65, 22, 'sumário', { size: 14, fill: C.ink })
    + [['pular', C.red], ['olhos', GR], ['ler', C.ink], ['estudar', C.pen]].map(([w, c], i) => lbl(14, 44 + i * 20, 'cap. ' + (i + 1), { size: 12, fill: GR, anchor: 'start' })
      + lbl(116, 44 + i * 20, w, { size: 14, fill: c, anchor: 'end' })).join(''),
    'Cada capítulo do sumário marcado: pular, passar os olhos, ler ou estudar', 130, 124),
  // the staircase to a hard book on a new subject (figure)
  escadaAssunto: () => {
    const st = [['visão geral', '30 a 60 min'], ['20 a 30', 'termos'], ['livro', 'fácil'], ['2 a 4 textos', 'do tema'], ['livro', 'difícil']];
    let pts = [[20, 204]], s = '';
    st.forEach((_, i) => { const x = 20 + i * 76, y = 172 - i * 32; pts.push([x, y], [x + 76, y]); });
    pts.push([400, 204]);
    s += Pg(pts, { strokeWidth: 1.8, ...hatch('#C9C4BE', 7) }) + L(10, 204, 410, 204, { strokeWidth: 1.6 });
    st.forEach(([a, b], i) => {
      const x = 20 + i * 76, y = 172 - i * 32, cx = x + 52;
      s += box(x + 6, y + 4, 64, 28, '', { c: '#fff' });
      s += lbl(x + 38, y + 16, a, { size: 13, fill: i === 4 ? C.red : C.ink }) + lbl(x + 38, y + 29, b, { size: 13, fill: i === 4 ? C.red : GR });
      if (i === 0) s += strip(cx - 18, y - 28, 2, 16, 14);
      if (i === 1) s += card(cx - 12, y - 26, 30, 20) + card(cx - 6, y - 22, 30, 20);
      if (i === 2) s += bookC(cx - 10, y - 32, 22, 30, { h: hatch(C.azul, 6) });
      if (i === 3) s += [0, 1, 2].map(j => R(cx - 20, y - 9 - j * 9, 36, 8, { strokeWidth: 1.2, ...(j === 1 ? HB : HG) })).join('');
      if (i === 4) s += bookC(cx - 16, y - 38, 32, 38, { h: HR });
    });
    s += fig(112, 140, 0.62, 'walk');
    s += arr([[354, 26], [316, 14], [266, 66]], { stroke: C.red });
    s += lbl(160, 28, 'mais de 1 palavra em 20 opaca?', { size: 14, fill: C.red }) + lbl(160, 46, 'desça um degrau', { size: 14, fill: C.red });
    return svg(s, 'A escada do assunto novo: visão geral, termos, livro fácil, textos do tema e só então o livro difícil', 420, 210);
  },
  // abstract text: a summary before opens it; after, it is too late
  resumoAntes: () => {
    const page = (x, y, col) => R(x, y, 40, 40, { strokeWidth: 1.4, ...WHITE }) + [10, 18, 26, 34].map(d => L(x + 6, y + d, x + 34, y + d, { stroke: col, strokeWidth: 2.6, roughness: 0.4 })).join('');
    return svg(
      box(8, 16, 58, 28, 'resumo', { c: C.pen, size: 14, fill: C.pen }) + arr([[70, 30], [90, 30]]) + page(94, 10, C.pen) + check(158, 28, 1)
      + lbl(8, 70, 'antes: o texto abre', { size: 13, fill: C.pen, anchor: 'start' })
      + page(8, 84, LG) + arr([[52, 104], [72, 104]], { stroke: GR }) + box(76, 90, 58, 28, 'resumo', { c: GR, size: 14 }) + cross(158, 104, 1)
      + lbl(8, 142, 'depois: não adianta', { size: 13, fill: C.red, anchor: 'start' }),
      'Resumo antes abre o texto abstrato; depois não adianta');
  },
  // chapter-end recap: the 3 to 7 minutes before opening the book, as four panels
  rotinaAntes: () => {
    let s = lbl(210, 16, 'antes de abrir o livro: de 3 a 7 minutos', { size: 15, fill: C.pen });
    const cap = [['olhe o capítulo', '1 a 2 min'], ['escreva', 'o objetivo'], ['subtítulo vira', 'pergunta + palpite'], ['leia com os', 'holofotes ligados']];
    cap.forEach(([a, b], i) => {
      const x = 10 + i * 104;
      s += R(x, 28, 92, 100, { stroke: LG, strokeWidth: 1.2 }) + lbl(x + 46, 146, a, { size: 13, fill: C.ink }) + lbl(x + 46, 161, b, { size: 13, fill: i === 3 ? C.pen : GR });
      if (i < 3) s += arr([[x + 94, 78], [x + 102, 78]], { stroke: C.graf });
      if (i === 0) s += eye(x + 46, 44, 26) + [0, 1, 2].map(j => { const px = x + 8 + j * 26; return R(px, 60, 22, 32, { strokeWidth: 1.2, ...WHITE }) + L(px + 4, 66, px + 16, 66, { stroke: C.ink, strokeWidth: 2.6, roughness: 0.4 }) + R(px + 4, 72, 12, 9, { strokeWidth: 0.9, ...HB }) + L(px + 4, 86, px + 18, 86, { stroke: LG, strokeWidth: 2, roughness: 0.4 }); }).join('')
        + dash(Pl([[x + 16, 66], [x + 42, 76], [x + 68, 66]], { ...RED, strokeWidth: 1.2 }), '3 3');
      if (i === 1) s += R(x + 12, 46, 68, 54, { strokeWidth: 1.4, ...WHITE, stroke: C.pen }) + Ci(x + 46, 49, 6, SOLID(C.red))
        + lbl(x + 46, 70, 'por quê?', { size: 13, fill: C.pen }) + lbl(x + 46, 88, 'onde uso?', { size: 13, fill: C.pen });
      if (i === 2) s += box(x + 6, 40, 80, 22, 'quanto cabe?', { c: C.ink, size: 13 }) + arr([[x + 46, 64], [x + 46, 74]]) + thought(x + 50, 96, 70, 30) + lbl(x + 50, 101, 'chuto: 7', { size: 13, fill: C.red });
      if (i === 3) s += bookO(x + 50, 62, 70, { lines: false }) + L(x + 20, 80, x + 44, 79, { stroke: C.pen, strokeWidth: 3.2, roughness: 0.4 }) + L(x + 56, 88, x + 80, 87, { stroke: LG, strokeWidth: 2.4, roughness: 0.4 }) + L(x + 20, 92, x + 44, 91, { stroke: LG, strokeWidth: 2.4, roughness: 0.4 })
        + qm(x + 16, 60, 0.75) + dash(Pl([[x + 20, 62], [x + 30, 76]], { ...PEN, strokeWidth: 1.2 }), '3 3');
    });
    return svg(s, 'Antes de abrir o livro: olhe o capítulo, escreva o objetivo, transforme subtítulos em perguntas com palpite e leia com os holofotes ligados', 420, 170);
  },
};
module.exports = D;
