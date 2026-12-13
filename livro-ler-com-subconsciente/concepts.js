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
    sertext(10, 30, [['CASA']], 20) + T(14, 66, 'casa', { size: 26, fill: C.ink }) + `<text x="10" y="104" font-family="Literata, Georgia, serif" font-size="20" font-style="italic" font-weight="600" fill="${C.ink}">Casa</text>`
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
    sertext(6, 24, [['CASA']], 16) + T(8, 52, 'casa', { size: 21, fill: C.ink }) + `<text x="6" y="80" font-family="Literata, Georgia, serif" font-size="16" font-style="italic" font-weight="600" fill="${C.ink}">Casa</text>`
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
  // ---------- chapter 8 ----------
  // speed readers on camera: the eyes stop on few lines; gist yes, details no
  folheavam: () => {
    let s = R(8, 14, 112, 112, { strokeWidth: 1.5, ...WHITE });
    for (let i = 0; i < 8; i++) s += L(18, 28 + i * 12, 110, 28 + i * 12, { stroke: LG, strokeWidth: 3, roughness: 0.5 });
    const fx = [[40, 28], [86, 28], [58, 64], [98, 64], [36, 100], [80, 100]];
    s += dash(Pl(fx, { ...RED, strokeWidth: 1.2 }), '3 3') + fx.map(([x, y]) => Ci(x, y, 7, SOLID(C.pen))).join('');
    s += lbl(162, 30, 'ideia', { size: 13, fill: C.pen }) + lbl(162, 44, 'geral', { size: 13, fill: C.pen }) + check(162, 60, 0.8)
      + lbl(162, 92, 'detalhes', { size: 13, fill: C.red }) + cross(162, 110, 0.8) + lbl(64, 144, 'os olhos param pouco', { size: 13, fill: GR });
    return svg(s, 'Folheando, os olhos param em poucas linhas: a ideia geral fica, os detalhes não');
  },
  // the Kennedy legend against the estimate and the average adult
  kennedyLenda: () => svg(
    L(10, 120, 190, 120, { strokeWidth: 1.4 })
    + dash(R(24, 24, 38, 96, { ...RED, strokeWidth: 1.5 }), '5 4') + lbl(43, 18, '1.200', { size: 15, fill: C.red })
    + R(82, 76, 38, 44, { strokeWidth: 1.4, ...HB }) + lbl(101, 70, '~550', { size: 15, fill: C.pen })
    + R(140, 101, 38, 19, { strokeWidth: 1.4, ...HG }) + lbl(159, 95, '238', { size: 15, fill: C.ink })
    + lbl(43, 138, 'a lenda', { size: 13, fill: C.red }) + lbl(101, 138, 'o real', { size: 13, fill: C.pen }) + lbl(159, 138, 'média', { size: 13, fill: C.ink }),
    'A lenda de 1.200 palavras por minuto contra a estimativa real e a média do adulto'),
  // skim many references, dive into the four that matter
  folhearMergulhar: () => {
    let s = '';
    for (let i = 0; i < 12; i++) { const c = i % 3, r = Math.floor(i / 3), x = 8 + c * 31, y = 12 + r * 27, pick = [1, 5, 6, 10].includes(i);
      s += R(x, y, 26, 20, { strokeWidth: pick ? 1.6 : 1.1, ...(pick ? HB : WHITE), stroke: pick ? C.pen : GR }); }
    s += arr([[102, 64], [128, 64]]) + Ci(160, 60, 44, { strokeWidth: 2, ...WHITE }) + R(148, 50, 24, 18, { strokeWidth: 1.3, ...HB }) + L(176, 77, 192, 96, { strokeWidth: 3.4 });
    s += lbl(52, 140, 'folheia muitas', { size: 13, fill: GR }) + lbl(196, 140, 'mergulha em 4', { size: 13, fill: C.pen, anchor: 'end' });
    return svg(s, 'Folhear muitas referências e mergulhar nas quatro que importam');
  },
  // the speed/comprehension trade-off that no eye training removes
  trocaVelocidade: () => svg(
    chart(26, 118, 160, 96, [[0.02, 0.92], [0.3, 0.84], [0.55, 0.6], [0.8, 0.3], [1, 0.14]])
    + Ci(26 + 0.3 * 160, 118 - 0.84 * 96, 7, SOLID(C.pen)) + lbl(64, 58, 'ler', { size: 13, fill: C.pen })
    + Ci(26 + 0.8 * 160, 118 - 0.3 * 96, 7, SOLID(C.red)) + lbl(154, 74, 'folhear', { size: 13, fill: C.red })
    + lbl(30, 12, 'compreensão', { size: 13, fill: C.ink, anchor: 'start' }) + lbl(188, 138, 'velocidade', { size: 13, fill: C.ink, anchor: 'end' }),
    'Quanto mais rápido, menos se entende: a troca entre velocidade e compreensão'),
  // choosing where to spend comprehension halves the time
  tempoMarchas: () => svg(
    lbl(10, 24, 'tudo no mesmo ritmo', { size: 13, fill: C.ink, anchor: 'start' }) + R(10, 30, 180, 20, { strokeWidth: 1.4, ...HG })
    + lbl(10, 76, 'escolhendo a marcha', { size: 13, fill: C.pen, anchor: 'start' })
    + R(10, 82, 54, 20, { strokeWidth: 1.4, ...HB }) + R(64, 82, 36, 20, { strokeWidth: 1.2, ...hatch('#C9C4BE', 5) }) + dash(R(100, 82, 90, 20, { stroke: LG, strokeWidth: 1.2 }), '4 4')
    + lbl(37, 120, '30%', { size: 13, fill: C.pen }) + lbl(37, 134, 'cuidado', { size: 13, fill: C.pen })
    + lbl(82, 120, '40%', { size: 13, fill: GR }) + lbl(82, 134, 'olhos', { size: 13, fill: GR })
    + lbl(145, 120, 'metade', { size: 14, fill: C.red }) + lbl(145, 134, 'do tempo', { size: 14, fill: C.red }),
    'Ler com cuidado 30%, passar os olhos em 40% e pular o resto leva metade do tempo'),
  // feeling you understood vs having understood: r around 0.2
  achouEntendeu: () => {
    const pts = [[30, 70], [38, 98], [44, 54], [50, 84], [56, 104], [62, 40], [66, 72], [72, 92], [78, 58], [84, 100], [90, 46], [96, 80], [102, 62], [108, 96], [114, 38], [120, 70], [126, 52], [132, 88], [140, 44], [146, 66], [152, 30], [160, 78], [168, 50], [176, 62]];
    return svg(Pl([[22, 14], [22, 118], [190, 118]], { strokeWidth: 1.5 }) + dots(pts, 5, C.pen)
      + lbl(26, 12, 'entendi', { size: 13, fill: C.ink, anchor: 'start' }) + lbl(190, 136, 'achei que entendi', { size: 13, fill: C.ink, anchor: 'end' })
      + lbl(150, 16, 'r ≈ 0,2', { size: 15, fill: C.red }), 'Achar que entendeu e ter entendido quase não andam juntos');
  },
  // 4th gear: read each paragraph's start, dive only when it brings something new (narrow)
  comecoParagrafo: () => {
    let s = '';
    [0, 1, 2].forEach(i => {
      const y = 12 + i * 36, nov = i === 1;
      s += L(8, y, 92, y, { stroke: C.pen, strokeWidth: 3.4, roughness: 0.4 });
      [8, 16, 24].forEach(d => { s += L(8, y + d, d === 24 ? 70 : 92, y + d, { stroke: nov ? C.ink : LG, strokeWidth: nov ? 2.4 : 1.8, roughness: 0.4 }); });
      s += lbl(98, y + 14, nov ? 'novo!' : 'pula', { size: 13, fill: nov ? C.red : GR, anchor: 'start' });
    });
    return svg(s, 'Na quarta marcha: o começo de cada parágrafo, e mergulho só no que é novo', 130, 114);
  },
  // the eyes keep going, the head already left: go back (narrow)
  semEstarLa: () => {
    let s = '';
    [50, 62, 74, 86].forEach(y => { s += L(10, y, 120, y, { stroke: LG, strokeWidth: 2.6, roughness: 0.4 }); });
    s += eye(22, 32, 24) + dash(Pl([[38, 32], [110, 36]], { ...PEN, strokeWidth: 1.2 }), '3 3') + thought(98, 16, 46, 22) + lbl(98, 21, '. . .', { size: 14, fill: GR })
      + arr([[118, 96], [60, 110], [10, 58]], { stroke: C.red }) + lbl(72, 124, 'volte', { size: 14, fill: C.red });
    return svg(s, 'Os olhos seguem, a cabeça saiu: volte ao começo do parágrafo', 130, 130);
  },
  // a tick in the margin for each slip; the count is your thermometer (narrow)
  tiqueFugas: () => {
    let s = '';
    for (let i = 0; i < 8; i++) s += L(8, 16 + i * 11, 66, 16 + i * 11, { stroke: LG, strokeWidth: 2.4, roughness: 0.4 });
    s += L(76, 8, 76, 100, { stroke: C.red, strokeWidth: 0.9 }) + [27, 60, 82].map(y => L(84, y - 6, 86, y + 6, { stroke: C.red, strokeWidth: 2.2 })).join('');
    s += R(106, 14, 12, 74, { strokeWidth: 1.4, ...WHITE }) + R(108, 56, 8, 34, fillOnly(SOLID(C.red))) + Ci(112, 96, 18, SOLID(C.red))
      + lbl(65, 122, '3 fugas no bloco', { size: 13, fill: C.red });
    return svg(s, 'Um tique na margem a cada fuga; a soma é o termômetro', 130, 128);
  },
  // the mind leaves the page 20 to 40% of the reading time
  divagacaoPizza: () => {
    const cx = 64, cy = 72, r = 54, a = 18 * Math.PI / 180;
    return svg(Ci(cx, cy, r * 2, { strokeWidth: 1.6, ...hatch(C.azul, 6) })
      + Pa(`M${cx} ${cy} L${cx} ${cy - r} A${r} ${r} 0 0 1 ${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)} Z`, { ...RED, strokeWidth: 1.6, ...HR })
      + lbl(150, 46, '20 a 40%', { size: 17, fill: C.red }) + lbl(150, 64, 'a mente sai', { size: 13, fill: C.red })
      + lbl(150, 98, 'os olhos', { size: 13, fill: GR }) + lbl(150, 112, 'seguem sozinhos', { size: 13, fill: GR }),
      'De 20 a 40% do tempo de leitura a mente sai da página');
  },
  // imagine the scene as a film shot (narrow)
  planoFilme: () => {
    let s = R(6, 12, 118, 80, { strokeWidth: 1.6, ...WHITE });
    for (let i = 0; i < 7; i++) s += R(12 + i * 16, 15, 7, 5, SOLID(C.ink)) + R(12 + i * 16, 84, 7, 5, SOLID(C.ink));
    s += fig(36, 78, 0.85, 'walk') + arr([[50, 60], [70, 60]], { stroke: C.red }) + Pg([[82, 52], [98, 38], [114, 52]], { strokeWidth: 1.4, ...HR }) + R(86, 52, 24, 24, { strokeWidth: 1.4, ...WHITE }) + R(94, 62, 8, 14, { strokeWidth: 1.1, ...HB });
    return svg(s + lbl(65, 112, 'quem, onde, o que se move', { size: 12, fill: C.ink }), 'A cena como um plano de filme', 130, 118);
  },
  // drawing a word, instead of copying it, more than doubles what is remembered
  desenharDobra: () => svg(
    box(14, 8, 74, 36, '') + lbl(51, 24, 'casa', { size: 13, fill: C.ink }) + lbl(51, 38, 'casa', { size: 13, fill: C.ink })
    + box(112, 8, 74, 36, '') + Pg([[132, 26], [149, 13], [166, 26]], { strokeWidth: 1.4, ...HR }) + R(136, 26, 26, 14, { strokeWidth: 1.4, ...WHITE }) + R(146, 31, 6, 9, { strokeWidth: 1 })
    + L(10, 122, 190, 122, { strokeWidth: 1.4 }) + R(36, 96, 30, 26, { strokeWidth: 1.4, ...HG }) + R(134, 62, 30, 60, { strokeWidth: 1.4, ...HB })
    + lbl(51, 90, '1×', { size: 15, fill: C.ink }) + lbl(149, 56, '2×', { size: 15, fill: C.pen })
    + lbl(51, 140, 'copiar', { size: 13, fill: C.ink }) + lbl(149, 140, 'desenhar', { size: 13, fill: C.pen }),
    'Desenhar a palavra, em vez de copiá-la, mais que dobra a lembrança'),
  // saying it yourself beats hearing your recording, which beats hearing someone else
  vozPodio: () => svg(
    L(6, 112, 194, 112, { strokeWidth: 1.4 })
    + [[80, HB, ['eu falo', 'em voz alta'], C.pen], [54, HG, ['ouço minha', 'gravação'], C.ink], [32, HG, ['ouço', 'outra pessoa'], C.ink]].map(([h, H, [a, b], c], i) => {
      const x = 14 + i * 66;
      return R(x, 112 - h, 40, h, { strokeWidth: 1.4, ...H }) + lbl(x + 20, 106 - h, (i + 1) + 'º', { size: 14, fill: c }) + lbl(x + 20, 128, a, { size: 12, fill: c }) + lbl(x + 20, 142, b, { size: 12, fill: c });
    }).join(''),
    'O que grava mais: falar você mesmo, depois ouvir a própria gravação, depois ouvir outra pessoa'),
  // at most three sentences per page, said aloud (narrow)
  tresFrases: () => {
    let s = R(8, 6, 84, 104, { strokeWidth: 1.4, ...WHITE });
    for (let i = 0; i < 9; i++) { const y = 16 + i * 10.5, hot = [1, 4, 7].includes(i);
      s += L(16, y, 84, y, { stroke: hot ? C.pen : LG, strokeWidth: hot ? 3.4 : 2.2, roughness: 0.4 });
      if (hot) s += Pa(`M${100} ${y - 4} Q${104} ${y} ${100} ${y + 4}`, { ...RED, strokeWidth: 1.3 }) + Pa(`M${106} ${y - 7} Q${112} ${y} ${106} ${y + 7}`, { ...RED, strokeWidth: 1.3 }); }
    return svg(s + lbl(65, 126, 'no máximo 3', { size: 13, fill: C.red }), 'No máximo três frases por página em voz alta', 130, 132);
  },
  // "why would this be true?" hooks the sentence onto what you know (narrow)
  porqueVerdade: () => svg(
    box(6, 8, 118, 26, 'o texto diz', { c: C.ink, size: 13 }) + arr([[65, 38], [65, 50]])
    + speech(18, 54, 94, 26) + lbl(65, 72, 'por quê?', { size: 15, fill: C.red }) + arr([[65, 94], [65, 104]])
    + box(6, 108, 118, 26, 'liga ao que sei', { c: C.pen, size: 13, fill: C.pen }),
    'A pergunta por quê liga a frase ao que você já sabe', 130, 140),
  // each question adds a new hook to the idea
  ganchosPergunta: () => {
    let s = box(70, 54, 60, 30, 'ideia', { c: C.ink, size: 15 });
    const ends = [[34, 26, 'por quê?'], [166, 26, 'veio antes'], [34, 116, 'onde uso'], [166, 116, 'o detalhe']];
    ends.forEach(([x, y, t]) => {
      const sx = x < 100 ? 70 : 130, sy = y < 70 ? 58 : 80;
      s += L(sx, sy, x, y + (y < 70 ? 8 : -8), { ...PEN, strokeWidth: 1.4 }) + Pa(`M${x} ${y + (y < 70 ? 8 : -8)} q0 ${y < 70 ? -8 : 8} 6 ${y < 70 ? -8 : 8}`, { ...PEN, strokeWidth: 1.4 })
        + lbl(x, y + (y < 70 ? -2 : 12), t, { size: 13, fill: C.pen });
    });
    return svg(s + lbl(100, 146, 'mais ganchos, mais caminhos de volta', { size: 12, fill: GR }), 'Cada pergunta cria um gancho novo na ideia');
  },
  // spell the new term once, through the sound route (narrow)
  soletrar: () => {
    let s = '';
    ['hi', 'po', 'cam', 'po'].forEach((t, i) => { const x = 6 + i * 30;
      s += box(x, 40, 28, 28, t, { c: C.pen, size: 14, fill: C.pen }) + Pa(`M${x + 8} ${32} Q${x + 14} ${24} ${x + 20} ${32}`, { ...RED, strokeWidth: 1.2 }) + Pa(`M${x + 5} ${24} Q${x + 14} ${12} ${x + 23} ${24}`, { ...RED, strokeWidth: 1.2 }); });
    return svg(s + lbl(65, 92, 'uma vez, devagar', { size: 13, fill: C.ink }), 'Soletrar o termo novo uma vez: hi-po-cam-po', 130, 100);
  },
  // the second-encounter rule: read, mark on return, card at the end
  segundoEncontro: () => {
    let s = '';
    [34, 100, 166].forEach((x, i) => {
      if (i < 2) { s += R(x - 24, 12, 48, 58, { strokeWidth: 1.4, ...WHITE }); [22, 32, 52, 62].forEach(y => { s += L(x - 18, y, x + 18, y, { stroke: LG, strokeWidth: 2.2, roughness: 0.4 }); });
        s += L(x - 12, 42, x + 12, 42, { stroke: C.pen, strokeWidth: 3.4, roughness: 0.4 }) + (i === 1 ? E(x, 42, 34, 14, { ...RED, strokeWidth: 1.4 }) : ''); }
      else s += R(x - 28, 20, 56, 40, { strokeWidth: 1.4, ...WHITE }) + L(x - 28, 28, x + 28, 28, { ...RED, strokeWidth: 1 }) + L(x - 20, 40, x + 20, 40, { stroke: C.pen, strokeWidth: 3, roughness: 0.4 }) + L(x - 20, 50, x + 14, 50, { stroke: LG, strokeWidth: 2.2, roughness: 0.4 });
      if (i < 2) s += arr([[x + 28, 42], [x + 38, 42]], { stroke: C.graf });
    });
    s += lbl(34, 88, 'lê normal', { size: 13, fill: C.ink }) + lbl(100, 88, 'marca', { size: 13, fill: C.red }) + lbl(166, 88, 'vira cartão', { size: 13, fill: C.pen })
      + lbl(34, 104, '1ª vez', { size: 12, fill: GR }) + lbl(100, 104, '2ª vez', { size: 12, fill: GR }) + lbl(166, 104, 'fim da sessão', { size: 12, fill: GR })
      + lbl(100, 136, '5 a 10 cartões por dia', { size: 13, fill: C.pen });
    return svg(s, 'Regra do segundo encontro: lê normal, marca na volta, vira cartão no fim');
  },
  // a word read in a hurry leaves a blurred trace; spelled once, a sharp one
  tracoBorrado: () => {
    let s = '';
    [[-2, -1], [2, 1], [0, 2], [1, -2]].forEach(([dx, dy]) => { s += lbl(84 + dx, 44 + dy, 'hipocampo', { size: 22, fill: '#B5B0AA' }); });
    s += lbl(84, 44, 'hipocampo', { size: 22, fill: '#8E8984' }) + lbl(84, 66, 'às pressas: borrão', { size: 13, fill: C.red }) + cross(178, 38, 0.9);
    s += lbl(84, 108, 'hi·po·cam·po', { size: 22, fill: C.pen }) + lbl(84, 130, 'soletrada uma vez', { size: 13, fill: C.pen }) + check(178, 104, 0.9);
    return svg(s, 'A palavra lida às pressas fica borrada; soletrada uma vez, fica nítida');
  },
  // ---------- chapter 8: worked examples placed between "Como fazer" and "Por que funciona" ----------
  // E4: one gear per kind of text
  marchasExemplo: () => {
    const it = [['fórmula', '1ª memorizar'], ['cap. da prova', '2ª aprender'], ['romance', '3ª entender'], ['notícia', '4ª inspecionar'], ['um telefone', '5ª varrer']];
    let s = '';
    it.forEach(([a, b], i) => {
      const x = 42 + i * 84;
      if (i === 0) s += box(x - 30, 22, 60, 40, 'a² + b²', { c: C.ink, size: 15 });
      if (i === 1) s += bookC(x - 18, 18, 36, 48, { t: 'P', size: 18 });
      if (i === 2) s += bookO(x, 26, 66);
      if (i === 3) s += R(x - 28, 18, 56, 48, { strokeWidth: 1.4, ...WHITE }) + L(x - 22, 27, x + 22, 27, { stroke: C.ink, strokeWidth: 3.4, roughness: 0.4 }) + R(x - 22, 34, 20, 16, { strokeWidth: 1, ...HG }) + [36, 44, 52, 58].map(y => L(x + 2, y, x + 22, y, { stroke: LG, strokeWidth: 2, roughness: 0.4 })).join('');
      if (i === 4) s += [22, 32, 42, 52, 62].map(y => L(x - 26, y, x + 10, y, { stroke: y === 42 ? C.pen : LG, strokeWidth: y === 42 ? 3.2 : 2, roughness: 0.4 })).join('') + Ci(x + 16, 40, 22, { strokeWidth: 1.6 }) + L(x + 24, 48, x + 32, 58, { strokeWidth: 2.6 });
      s += Ci(x, 84, 24, { ...PEN, strokeWidth: 1.5, ...WHITE }) + lbl(x, 89, b.slice(0, 2), { size: 13, fill: C.pen })
        + lbl(x, 114, a, { size: 13, fill: C.ink }) + lbl(x, 129, b.slice(3), { size: 12, fill: GR });
    });
    return svg(s, 'Uma marcha para cada texto: fórmula na 1ª, capítulo da prova na 2ª, romance na 3ª, notícia na 4ª, procurar um telefone na 5ª', 420, 136);
  },
  // E5: slips per block as a thermometer
  blocosFugas: () => {
    const row = (y, w, ticks, c) => R(70, y, w, 20, { strokeWidth: 1.3, ...hatch('#C9C4BE', 6) }) + ticks.map(t => L(70 + t, y - 5, 70 + t, y + 25, { stroke: C.red, strokeWidth: 2.2 })).join('');
    return svg(lbl(210, 12, 'fugas por bloco: o seu termômetro', { size: 13, fill: GR })
      + lbl(60, 40, '40 min', { size: 13, fill: C.ink, anchor: 'end' }) + row(26, 220, [26, 70, 104, 140, 168, 200])
      + lbl(302, 34, '6 fugas:', { size: 13, fill: C.red, anchor: 'start' }) + lbl(302, 49, 'encurte o bloco', { size: 13, fill: C.red, anchor: 'start' })
      + lbl(60, 90, '25 min', { size: 13, fill: C.ink, anchor: 'end' }) + row(76, 138, [52, 118])
      + lbl(302, 91, '2 fugas', { size: 13, fill: C.pen, anchor: 'start' }) + check(366, 86, 0.8),
      'Seis fugas num bloco de 40 minutos: encurte o bloco; duas num bloco de 25, tudo bem', 420, 110);
  },
  // E6: read the idea, see the scene, doodle it in ten seconds
  cenaRabisco: () => {
    let s = R(10, 14, 120, 80, { strokeWidth: 1.4, ...WHITE }) + [26, 36, 74, 84].map(y => L(20, y, 120, y, { stroke: LG, strokeWidth: 2.2, roughness: 0.4 })).join('')
      + lbl(70, 52, 'o coração bombeia', { size: 12, fill: C.pen }) + lbl(70, 65, 'o sangue', { size: 12, fill: C.pen });
    s += arr([[134, 54], [148, 54]], { stroke: C.graf }) + thought(210, 50, 112, 74) + heart(210, 50, 1.5)
      + arr([[188, 38], [194, 52]], { stroke: C.red }) + arr([[226, 52], [236, 36]], { stroke: C.red }) + arr([[218, 66], [240, 70]], { stroke: C.pen });
    s += arr([[272, 54], [286, 54]], { stroke: C.graf }) + R(294, 14, 114, 80, { strokeWidth: 1.4, ...WHITE }) + [306, 322, 338, 354, 370, 386, 402].map(x => Ci(x, 14, 6, { strokeWidth: 1 })).join('')
      + Pa('M340 62 Q326 52 330 42 Q334 34 342 40 Q350 34 354 42 Q358 52 340 62 Z', { ...RED, strokeWidth: 1.6 }) + arr([[358, 48], [386, 38]], { stroke: C.ink }) + arr([[318, 74], [332, 60]], { stroke: C.ink }) + clock(390, 76, 18, -90, 0);
    s += lbl(70, 116, 'lê a ideia', { size: 13, fill: C.ink }) + lbl(210, 116, 'vê a cena', { size: 13, fill: C.ink }) + lbl(351, 116, 'rabisca em 10 s', { size: 13, fill: C.pen });
    return svg(s, 'Lê a ideia, vê a cena na cabeça e rabisca em dez segundos', 420, 124);
  },
  // E7: silent first, understand, then say it slowly; in public only the mouth
  vozPassos: () => {
    let s = '';
    const caps = [['lê em silêncio', C.ink], ['entende', C.ink], ['diz devagar', C.pen], ['em público:', C.ink]];
    caps.forEach(([t, c], i) => { const x = 52 + i * 105; s += lbl(x, 108, t, { size: 13, fill: c }); if (i < 3) s += arr([[x + 40, 46], [x + 62, 46]], { stroke: C.graf }); });
    s += lbl(367, 122, 'só a boca', { size: 13, fill: C.ink });
    s += eye(36, 40, 30) + L(20, 66, 84, 66, { stroke: C.pen, strokeWidth: 3.2, roughness: 0.4 });
    s += bulb(157, 52, 1.3);
    s += speech(226, 22, 70, 38) + L(236, 40, 286, 40, { stroke: C.pen, strokeWidth: 3.2, roughness: 0.4 }) + headP(238, 98, 0.32);
    s += headP(352, 98, 0.6) + Pa('M384 70 Q389 73 384 76', { ...RED, strokeWidth: 1.6 }) + dash(Pa('M394 64 Q402 73 394 82', { stroke: LG, strokeWidth: 1.4 }), '2 3') + cross(404, 56, 0.6);
    return svg(s, 'Lê em silêncio, entende, diz devagar; em público, só articula com a boca', 420, 128);
  },
  // E8: one sentence, three short questions answered in the margin
  porqueExemplo: () => svg(
    box(8, 36, 132, 52, '', { c: C.ink }) + lbl(74, 56, 'Dormir depois de', { size: 13, fill: C.ink }) + lbl(74, 74, 'estudar ajuda.', { size: 13, fill: C.ink })
    + arr([[144, 50], [168, 22]]) + arr([[144, 62], [168, 62]]) + arr([[144, 74], [168, 102]])
    + R(172, 8, 240, 28, { strokeWidth: 1.3, ...WHITE, stroke: C.pen }) + lbl(180, 27, 'por quê? o sono reprisa o que entrou', { size: 13, fill: C.pen, anchor: 'start' })
    + R(172, 48, 240, 28, { strokeWidth: 1.3, ...WHITE, stroke: C.pen }) + lbl(180, 67, 'liga a quê? consolidação, cap. 3', { size: 13, fill: C.pen, anchor: 'start' })
    + R(172, 88, 240, 28, { strokeWidth: 1.3, ...WHITE, stroke: C.red }) + lbl(180, 107, 'onde uso? revisar antes de dormir', { size: 13, fill: C.red, anchor: 'start' }),
    'Uma frase difícil e três perguntas curtas respondidas na margem', 420, 124),
  // chapter-end recap: the six habits while reading, as a dashboard
  painelLeitura: () => {
    let s = lbl(210, 16, 'durante a leitura', { size: 16, fill: C.pen });
    const t = [['escolha a marcha', 'pelo objetivo'], ['conte as fugas', 'em cada bloco'], ['veja a cena', 'e rabisque'], ['voz alta', 'só no essencial'], ['pergunte', 'e ligue à sua vida'], ['soletre o termo', 'uma vez']];
    t.forEach(([a, b], i) => {
      const x = 10 + (i % 3) * 136, y = 28 + Math.floor(i / 3) * 104, cx = x + 64;
      s += R(x, y, 128, 96, { stroke: LG, strokeWidth: 1.2 }) + lbl(cx, y + 72, a, { size: 13, fill: C.ink }) + lbl(cx, y + 87, b, { size: 12, fill: GR });
      const iy = y + 30;
      if (i === 0) s += Ci(cx, iy - 10, 14, SOLID(C.ink)) + L(cx, iy - 4, cx, iy + 22, { strokeWidth: 2.4 }) + lbl(cx + 26, iy + 4, '3ª', { size: 15, fill: C.pen }) + R(cx - 16, iy + 22, 32, 6, { strokeWidth: 1.2, ...HG });
      if (i === 1) s += [0, 1, 2].map(j => L(cx - 30 + j * 10, iy - 14, cx - 28 + j * 10, iy + 12, { stroke: C.red, strokeWidth: 2.2 })).join('') + R(cx + 12, iy - 18, 10, 36, { strokeWidth: 1.3, ...WHITE }) + R(cx + 14, iy, 6, 18, fillOnly(SOLID(C.red))) + Ci(cx + 17, iy + 22, 12, SOLID(C.red));
      if (i === 2) s += R(cx - 34, iy - 20, 68, 44, { strokeWidth: 1.4, ...WHITE }) + [0, 1, 2, 3].map(j => R(cx - 28 + j * 17, iy - 17, 6, 4, SOLID(C.ink)) + R(cx - 28 + j * 17, iy + 17, 6, 4, SOLID(C.ink))).join('') + heart(cx - 8, iy, 0.9) + arr([[cx + 4, iy], [cx + 24, iy - 6]], { stroke: C.ink });
      if (i === 3) s += speech(cx - 32, iy - 22, 64, 32) + L(cx - 22, iy - 10, cx + 22, iy - 10, { stroke: C.pen, strokeWidth: 3, roughness: 0.4 }) + L(cx - 22, iy, cx + 8, iy, { stroke: LG, strokeWidth: 2.4, roughness: 0.4 });
      if (i === 4) s += R(cx - 38, iy - 18, 76, 30, { strokeWidth: 1.3, ...WHITE, stroke: C.pen }) + lbl(cx, iy + 2, 'por quê?', { size: 14, fill: C.red }) + Pa(`M${cx} ${iy + 12} L${cx} ${iy + 22} q0 6 6 6 q6 0 6 -6`, { ...PEN, strokeWidth: 1.5 });
      if (i === 5) s += ['hi', 'po', 'cam', 'po'].map((w, j) => box(cx - 50 + j * 25, iy - 12, 24, 24, w, { c: C.pen, size: 12, fill: C.pen })).join('');
    });
    return svg(s, 'Durante a leitura: escolha a marcha, conte as fugas, veja a cena, voz alta só no essencial, pergunte por quê e soletre o termo novo uma vez', 420, 238);
  },
  // ---------- chapter 9 ----------
  // Bacon: twenty plain readings vs ten readings trying to recite
  baconDez: () => {
    let s = lbl(8, 24, 'lê 20 vezes seguidas', { size: 13, fill: C.ink, anchor: 'start' }) + lbl(8, 84, 'lê 10 vezes, recitando', { size: 13, fill: C.pen, anchor: 'start' }) + lbl(176, 16, 'decora', { size: 12, fill: GR });
    for (let i = 0; i < 20; i++) s += R(8 + i * 7, 32, 5, 14, { strokeWidth: 0.9, ...HG });
    for (let i = 0; i < 10; i++) s += R(8 + i * 14, 92, 5, 14, { strokeWidth: 0.9, ...HB }) + Pa(`M${16 + i * 14} ${95} Q${20 + i * 14} ${99} ${16 + i * 14} ${103}`, { ...RED, strokeWidth: 1.2 });
    s += R(158, 34, 14, 12, { strokeWidth: 1.3, ...HG }) + R(158, 94, 36, 12, { strokeWidth: 1.3, ...HB }) + lbl(100, 140, 'a ideia de Bacon, em 1620', { size: 12, fill: GR });
    return svg(s, 'Ler vinte vezes seguidas decora menos que ler dez vezes tentando recitar');
  },
  // re-read 14 times: 40%; read once and recalled three times: 61%
  quatorzeVezes: () => {
    let s = '';
    for (let i = 0; i < 14; i++) s += R(14 + i * 2.4, 22 + i * 3.2, 44, 30, { strokeWidth: 0.9, ...WHITE, stroke: GR });
    s += lbl(54, 118, 'releu 14×', { size: 13, fill: C.ink }) + lbl(54, 138, '40%', { size: 17, fill: C.ink });
    s += R(112, 40, 30, 40, { strokeWidth: 1.3, ...WHITE }) + [50, 58, 66].map(y => L(117, y, 137, y, { stroke: LG, strokeWidth: 2, roughness: 0.4 })).join('')
      + [[170, 28], [182, 56], [170, 84]].map(([x, y]) => E(x, y, 30, 20, { strokeWidth: 1.3, ...WHITE, stroke: C.pen }) + lbl(x, y + 4, '...', { size: 12, fill: C.pen })).join('')
      + lbl(150, 118, 'leu 1, lembrou 3', { size: 13, fill: C.pen }) + lbl(150, 138, '61%', { size: 17, fill: C.pen });
    return svg(s, 'Quem releu 14 vezes guardou 40%; quem leu uma vez e lembrou três, 61%');
  },
  // facing the blank: the effort is the learning
  encararBranco: () => svg(
    R(104, 12, 84, 104, { strokeWidth: 1.5, ...WHITE }) + L(114, 26, 150, 26, { stroke: LG, strokeWidth: 2.4, roughness: 0.4 }) + qm(146, 76, 1.4, { stroke: LG })
    + fig(52, 118, 1, 'think') + Pa('M70 54 q3 5 0 7 q-3 -2 0 -7 Z', { ...PEN, ...HB, strokeWidth: 1 }) + Pa('M76 66 q3 5 0 7 q-3 -2 0 -7 Z', { ...PEN, ...HB, strokeWidth: 1 })
    + Pl([[20, 40], [26, 34], [30, 42], [36, 34]], { stroke: C.red, strokeWidth: 1.4 })
    + lbl(100, 142, 'o esforço é o aprendizado', { size: 13, fill: C.pen }),
    'Encarar o branco de livro fechado: o esforço é o aprendizado acontecendo'),
  // each re-reading makes the text more familiar; the closed book still draws a blank
  familiarVsSabe: () => {
    let s = '';
    [LG, GR, C.ink].forEach((c, i) => { const x = 8 + i * 40;
      s += R(x, 30, 34, 46, { strokeWidth: 1.3, ...WHITE }) + [40, 48, 56, 64].map(y => L(x + 5, y, x + 29, y, { stroke: c, strokeWidth: 2.4, roughness: 0.4 })).join('') + lbl(x + 17, 92, (i + 1) + 'ª', { size: 13, fill: C.ink }); });
    s += lbl(64, 22, 'cada releitura, mais familiar', { size: 12, fill: GR }) + arr([[126, 54], [144, 54]], { stroke: C.graf }) + bookC(150, 34, 30, 42) + thought(182, 24, 28, 22) + lbl(182, 29, '?', { size: 14, fill: C.red })
      + lbl(100, 128, 'familiar não é saber', { size: 15, fill: C.red });
    return svg(s, 'Cada releitura deixa o texto mais familiar, mas de livro fechado vem o branco');
  },
  // the only change: try to recall first, then look
  ordemLembrarOlhar: () => svg(
    bookC(18, 44, 40, 54) + thought(82, 32, 56, 30) + lbl(82, 37, '. . .', { size: 14, fill: C.pen })
    + arr([[102, 76], [124, 76]]) + bookO(160, 52, 66) + check(160, 40, 0.9)
    + Ci(38, 122, 20, { ...PEN, strokeWidth: 1.4 }) + lbl(38, 127, '1', { size: 14, fill: C.pen }) + lbl(56, 127, 'tenta lembrar', { size: 13, fill: C.pen, anchor: 'start' })
    + Ci(132, 142, 20, { strokeWidth: 1.4 }) + lbl(132, 147, '2', { size: 14, fill: C.ink }) + lbl(150, 147, 'depois olha', { size: 13, fill: C.ink, anchor: 'start' }),
    'Primeiro tentar lembrar de livro fechado, depois olhar', 200, 156),
  // Bjork: retrieval strength vs storage strength
  duasForcas: () => svg(
    L(10, 110, 190, 110, { strokeWidth: 1.4 })
    + dash(R(26, 40, 24, 70, { strokeWidth: 1.3, ...HG }), '4 3') + R(54, 86, 24, 24, { strokeWidth: 1.3, ...HB })
    + R(120, 70, 24, 40, { strokeWidth: 1.3, ...HG }) + R(148, 30, 24, 80, { strokeWidth: 1.3, ...HB })
    + lbl(52, 126, 'reler', { size: 14, fill: C.ink }) + lbl(146, 126, 'buscar', { size: 14, fill: C.pen })
    + R(14, 136, 10, 8, { strokeWidth: 1, ...HG }) + lbl(28, 144, 'à mão agora', { size: 12, fill: C.ink, anchor: 'start' })
    + R(112, 136, 10, 8, { strokeWidth: 1, ...HB }) + lbl(126, 144, 'bem gravada', { size: 12, fill: C.pen, anchor: 'start' }),
    'Reler sobe a força de estar à mão; buscar sobe a força de estar bem gravada', 200, 152),
  // forgetting a little helps: recalling a weak memory rebuilds it deeper
  esquecerAjuda: () => svg(
    L(12, 110, 194, 110, { strokeWidth: 1.4 }) + L(12, 110, 12, 10, { strokeWidth: 1.4 }) + lbl(16, 12, 'memória', { size: 12, fill: GR, anchor: 'start' })
    + Cv([[16, 26], [40, 40], [64, 52]], { stroke: C.ink, strokeWidth: 1.7 }) + L(64, 52, 64, 30, { ...PEN, strokeWidth: 2 }) + head(64, 30, -Math.PI / 2, { ...PEN, strokeWidth: 2 })
    + Cv([[64, 30], [104, 66], [148, 94]], { stroke: C.ink, strokeWidth: 1.7 }) + L(148, 94, 148, 16, { ...RED, strokeWidth: 2.6 }) + head(148, 16, -Math.PI / 2, { ...RED, strokeWidth: 2.6 })
    + dash(Cv([[148, 16], [172, 22], [192, 28]], { stroke: C.ink, strokeWidth: 1.5 }), '4 3')
    + lbl(58, 126, 'fresca:', { size: 12, fill: C.pen }) + lbl(58, 140, 'ganho pequeno', { size: 12, fill: C.pen })
    + lbl(148, 126, 'quase esquecida:', { size: 12, fill: C.red }) + lbl(148, 140, 'regrava fundo', { size: 12, fill: C.red }),
    'Buscar uma lembrança fresca rende pouco; buscar uma quase esquecida regrava fundo'),
  // the hippocampus takes a snapshot at each change of scene
  retratoCena: () => {
    const cam = (x, y) => R(x - 12, y - 7, 24, 16, { strokeWidth: 1.3, ...WHITE }) + Ci(x, y + 1, 9, { strokeWidth: 1.2 }) + R(x - 9, y - 11, 7, 4, { strokeWidth: 1 });
    return svg(lbl(10, 22, 'hipocampo', { size: 12, fill: C.red, anchor: 'start' })
      + Pl([[10, 50], [62, 50], [68, 22], [74, 50], [124, 50], [130, 18], [136, 50], [190, 50]], { ...RED, strokeWidth: 1.6 })
      + R(10, 66, 180, 26, { strokeWidth: 1.4, ...hatch('#C9C4BE', 6) }) + L(68, 62, 68, 96, { strokeWidth: 2 }) + L(130, 62, 130, 96, { strokeWidth: 2 })
      + lbl(39, 84, 'cena 1', { size: 12, fill: C.ink }) + lbl(99, 84, 'cena 2', { size: 12, fill: C.ink }) + lbl(160, 84, 'cena 3', { size: 12, fill: C.ink })
      + cam(68, 112) + cam(130, 112) + lbl(100, 142, 'na troca de cena, um retrato', { size: 13, fill: C.pen }),
      'Na troca de cena o hipocampo sobe, como quem tira um retrato do episódio');
  },
  // E10 example: end of section, 30-60 seconds, two sentences, a snapshot
  paradaSecao: () => {
    let s = R(10, 12, 100, 76, { strokeWidth: 1.4, ...WHITE }) + L(18, 22, 70, 22, { stroke: C.ink, strokeWidth: 3.2, roughness: 0.4 }) + [34, 44, 54, 64, 74].map(y => L(18, y, 102, y, { stroke: LG, strokeWidth: 2.2, roughness: 0.4 })).join('')
      + dash(L(120, 8, 120, 94, { ...RED, strokeWidth: 1.4 }), '4 3') + lbl(60, 106, 'fim da seção', { size: 13, fill: C.ink })
      + clock(168, 46, 40, -90, 120) + lbl(168, 106, '30 a 60 s', { size: 13, fill: C.ink }) + arr([[194, 46], [212, 46]], { stroke: C.graf })
      + R(218, 14, 120, 64, { strokeWidth: 1.4, ...WHITE, stroke: C.pen }) + lbl(278, 40, 'o que disse', { size: 13, fill: C.pen }) + lbl(278, 64, 'por que importa', { size: 13, fill: C.pen })
      + lbl(278, 106, 'duas frases, sem olhar', { size: 13, fill: C.pen }) + arr([[342, 46], [358, 46]], { stroke: C.graf })
      + R(366, 30, 44, 30, { strokeWidth: 1.5, ...WHITE }) + Ci(388, 45, 18, { strokeWidth: 1.4 }) + R(370, 24, 12, 6, { strokeWidth: 1.1 }) + rays(388, 45, 26, 32, 5, -150, -30, { stroke: C.red })
      + lbl(388, 106, 'um retrato', { size: 13, fill: C.ink });
    return svg(s, 'No fim da seção, 30 a 60 segundos sem olhar: duas frases, e o cérebro tira um retrato', 420, 114);
  },
  // sketch the chapter from memory (narrow)
  esbocoMemoria: () => svg(
    R(6, 6, 118, 86, { strokeWidth: 1.4, ...WHITE }) + box(14, 16, 38, 18, '') + box(78, 16, 38, 18, '') + box(44, 60, 42, 18, '')
    + arr([[54, 25], [76, 25]], { stroke: C.ink }) + arr([[34, 36], [52, 58]], { stroke: C.ink }) + arr([[96, 36], [80, 58]], { stroke: C.ink })
    + lbl(65, 108, 'de memória', { size: 13, fill: C.pen }),
    'Um esboço do capítulo desenhado de memória', 130, 114),
  // E11 example: dump with the book closed, check and correct in red, review the red
  despejoExemplo: () => {
    const paper = (x, red) => R(x, 10, 96, 78, { strokeWidth: 1.4, ...WHITE }) + [22, 34, 46, 58, 70].map((y, i) => L(x + 8, y, x + (i % 2 ? 70 : 86), y, { stroke: GR, strokeWidth: 2, roughness: 0.6 })).join('')
      + (red ? L(x + 8, 40, x + 60, 40, { ...RED, strokeWidth: 2.2 }) + E(x + 76, 58, 26, 14, { ...RED, strokeWidth: 1.4 }) + L(x + 8, 82, x + 50, 82, { ...RED, strokeWidth: 2.2 }) : '');
    return svg(paper(10, false) + lbl(58, 106, 'de livro fechado', { size: 13, fill: C.ink })
      + arr([[112, 48], [150, 48]], { stroke: C.graf }) + bookO(131, 24, 30, { lines: false })
      + paper(158, true) + lbl(206, 106, 'confere em vermelho', { size: 13, fill: C.red })
      + arr([[260, 48], [298, 48]], { stroke: C.graf }) + card(310, 22, 54, 34, { st: { stroke: C.red } }) + card(326, 34, 54, 34, { st: { stroke: C.red } }) + lbl(352, 106, 'revisa só o vermelho', { size: 13, fill: C.red }),
      'Escreve de livro fechado, confere e corrige em vermelho, revisa só o vermelho', 420, 114);
  },
  // writing what you remember beat a concept map made with the book open
  lembrarVsMapa: () => svg(
    L(10, 112, 190, 112, { strokeWidth: 1.4 }) + R(36, 44, 36, 68, { strokeWidth: 1.4, ...HB }) + R(128, 72, 36, 40, { strokeWidth: 1.4, ...HG })
    + thought(54, 22, 40, 22) + lbl(54, 27, '...', { size: 12, fill: C.pen }) + bookO(146, 50, 40, { lines: false })
    + lbl(54, 128, 'escreveu', { size: 12, fill: C.pen }) + lbl(54, 142, 'de memória', { size: 12, fill: C.pen })
    + lbl(146, 128, 'mapa com o', { size: 12, fill: C.ink }) + lbl(146, 142, 'livro aberto', { size: 12, fill: C.ink }),
    'Escrever de memória venceu o mapa de conceitos feito com o livro aberto'),
  // explain it in five minutes to the phone recorder (narrow)
  explicarGravador: () => svg(
    R(40, 6, 46, 82, { strokeWidth: 1.6, ...WHITE }) + R(45, 14, 36, 58, { strokeWidth: 1, stroke: GR }) + Ci(63, 38, 14, SOLID(C.red)) + lbl(63, 64, '5:00', { size: 13, fill: C.ink })
    + Pa('M94 30 Q100 40 94 50', { ...PEN, strokeWidth: 1.4 }) + Pa('M102 24 Q110 40 102 56', { ...PEN, strokeWidth: 1.4 }) + Pa('M110 18 Q120 40 110 62', { ...PEN, strokeWidth: 1.4 })
    + lbl(65, 108, 'sem olhar nada', { size: 13, fill: C.pen }),
    'Explicar em cinco minutos para o gravador do celular, sem olhar nada', 130, 114),
  // where you stalled is where the gaps are (narrow)
  lacunasFala: () => {
    const h = [8, 18, 12, 24, 16, 6, 0, 0, 0, 10, 20, 14, 22, 8, 16, 0, 0, 12, 18, 10];
    let s = h.map((v, i) => v ? L(8 + i * 6, 50 - v, 8 + i * 6, 50 + v, { ...PEN, strokeWidth: 2 }) : L(8 + i * 6, 50, 12 + i * 6, 50, { stroke: C.red, strokeWidth: 2 })).join('');
    s += Pa('M42 76 Q44 84 50 84 Q56 84 58 76', { ...RED, strokeWidth: 1.4 }) + Pa('M96 76 Q98 84 103 84 Q108 84 110 76', { ...RED, strokeWidth: 1.4 })
      + lbl(65, 104, 'travou = lacuna', { size: 13, fill: C.red });
    return svg(s, 'Onde a fala travou é onde está a lacuna', 130, 110);
  },
  // expecting to teach, you read for the structure
  expectativaEnsinar: () => svg(
    fig(34, 128, 1, 'read') + thought(46, 30, 74, 30) + lbl(46, 35, 'vou ensinar', { size: 13, fill: C.pen })
    + box(112, 20, 66, 24, 'a tese', { c: C.pen, size: 13, fill: C.pen })
    + L(145, 44, 145, 58, { ...PEN, strokeWidth: 1.4 }) + L(110, 58, 180, 58, { ...PEN, strokeWidth: 1.4 }) + [110, 145, 180].map(x => L(x, 58, x, 70, { ...PEN, strokeWidth: 1.4 }) + R(x - 15, 70, 30, 18, { strokeWidth: 1.2, ...WHITE })).join('')
    + lbl(146, 122, 'lê procurando', { size: 13, fill: C.pen }) + lbl(146, 137, 'a estrutura', { size: 13, fill: C.pen }),
    'Quem espera ensinar lê procurando a estrutura'),
  // E13 example: review days on a 30-day strip, starting with the book closed
  calendarioRevisao: () => {
    let s = lbl(210, 14, 'sempre começando de livro fechado', { size: 13, fill: GR });
    const rev = { 1: '1', 3: '2', 8: '3', 24: '4' };
    for (let d = 0; d < 30; d++) { const x = 15 + d * 13, r = rev[d];
      s += R(x, 46, 12, 16, { strokeWidth: 1, ...(d === 0 ? HG : r ? HB : WHITE), stroke: r ? C.pen : LG });
      if (r) s += Ci(x + 6, 34, 16, { ...PEN, strokeWidth: 1.3, ...WHITE }) + lbl(x + 6, 39, r, { size: 12, fill: C.pen }) + moon(x + 6, 80, 5); }
    s += lbl(21, 104, 'lê', { size: 12, fill: C.ink }) + lbl(34, 104, '1', { size: 12, fill: C.pen }) + lbl(66, 104, '3–4', { size: 12, fill: C.pen }) + lbl(132, 104, '7–10', { size: 12, fill: C.pen }) + lbl(327, 104, '21–30', { size: 12, fill: C.pen })
      + lbl(412, 104, 'depois, Anki', { size: 12, fill: GR, anchor: 'end' });
    return svg(s, 'Revisões nos dias 1, 3 ou 4, 7 a 10 e 21 a 30, perto da hora de dormir', 420, 112);
  },
  // the best gap is a fraction of the deadline
  intervaloPrazo: () => {
    const tl = (y, t, gx, gl, c) => lbl(10, y - 12, t, { size: 13, fill: C.ink, anchor: 'start' }) + L(10, y, 190, y, { strokeWidth: 1.6 }) + L(190, y - 6, 190, y + 6, { strokeWidth: 1.6 })
      + Ci(10, y, 9, SOLID(c)) + Ci(gx, y, 9, SOLID(c)) + Pa(`M10 ${y + 10} Q${(10 + gx) / 2} ${y + 22} ${gx} ${y + 10}`, { stroke: c, strokeWidth: 1.3 }) + lbl(Math.max((10 + gx) / 2, 34), y + 34, gl, { size: 12, fill: c });
    return svg(tl(36, 'prova em 1 semana', 64, '~2 dias', C.pen) + tl(102, 'lembrar daqui a 1 ano', 24, '~1 mês', C.red)
      + lbl(190, 140, 'prazo', { size: 12, fill: GR, anchor: 'end' }),
      'O melhor intervalo entre sessões é uma fração do prazo: uns 2 dias para uma semana, um mês para um ano');
  },
  // ---------- chapter 10 ----------
  // Simonides named the dead by remembering where each one sat
  mesaBanquete: () => {
    let s = E(100, 70, 120, 56, { strokeWidth: 1.6, ...hatch('#C9C4BE', 6) });
    const seats = [[40, 70], [160, 70], [70, 34], [100, 30], [130, 34], [70, 106], [100, 110], [130, 106]];
    seats.forEach(([x, y], i) => { s += Ci(x, y, 16, { strokeWidth: 1.3, ...(i === 2 ? HB : WHITE), stroke: i === 2 ? C.pen : C.ink }); });
    s += arr([[22, 18], [58, 28]], { stroke: C.pen }) + lbl(20, 14, 'Escopas', { size: 13, fill: C.pen, anchor: 'start' })
      + lbl(100, 142, 'lembrou cada um pelo lugar', { size: 13, fill: C.ink });
    return svg(s, 'Simônides reconheceu os convidados pelo lugar onde cada um estava sentado');
  },
  // Foer: a shuffled deck laid along a known path
  baralhoCaminho: () => {
    const cardS = (x, y, t, c) => R(x, y, 22, 30, { strokeWidth: 1.3, ...WHITE }) + lbl(x + 11, y + 20, t, { size: 13, fill: c });
    return svg(dash(Cv([[14, 124], [40, 96], [82, 104], [118, 70], [160, 80], [186, 36]], { ...PEN, strokeWidth: 1.4 }), '4 4')
      + cardS(28, 72, '7♥', C.red) + cardS(72, 76, 'K♠', C.ink) + cardS(110, 38, '2♦', C.red) + cardS(160, 46, 'A♣', C.ink)
      + R(6, 112, 18, 18, { strokeWidth: 1.3 }) + lbl(15, 144, 'porta', { size: 12, fill: GR }) + lbl(124, 144, '52 cartas em 1 min 40 s', { size: 12, fill: C.pen }),
      'Cada carta do baralho deixada numa parada de um caminho conhecido');
  },
  // Shereshevsky: every word turned into images that fought each other
  imagensBrigam: () => svg(
    box(10, 56, 56, 26, 'poema', { c: C.ink, size: 14 }) + arr([[70, 69], [88, 69]], { stroke: C.graf })
    + Ci(116, 40, 24, { strokeWidth: 1.4, ...HR }) + Pg([[140, 20], [160, 52], [124, 56]], { strokeWidth: 1.4, ...HB }) + R(150, 66, 30, 22, { strokeWidth: 1.4, ...HG })
    + Pa('M100 92 Q114 74 128 92 Q142 110 156 92', { ...RED, strokeWidth: 1.6 }) + E(176, 36, 22, 14, { strokeWidth: 1.3, ...HB }) + Pl([[104, 68], [114, 62], [110, 74], [122, 70]], { stroke: C.red, strokeWidth: 1.5 })
    + lbl(140, 124, 'tudo vira imagem', { size: 13, fill: C.ink }) + lbl(140, 140, 'e o sentido some', { size: 13, fill: C.red }),
    'Para Shereshevsky, cada palavra virava imagem, e as imagens brigavam com o sentido'),
  // a first memory palace in the barbershop
  palacioBarbearia: () => {
    const stops = [[24, 120, 'porta'], [40, 64, 'espera'], [100, 96, 'cadeira'], [150, 46, 'espelho'], [178, 108, 'bancada']];
    let s = R(8, 18, 184, 116, { strokeWidth: 1.5 }) + R(16, 126, 18, 8, { strokeWidth: 1.2, ...WHITE })
      + R(28, 54, 28, 14, { strokeWidth: 1.2, ...HG }) + R(90, 86, 22, 20, { strokeWidth: 1.2, ...HB }) + R(138, 24, 30, 8, { strokeWidth: 1.2, ...hatch(C.azul, 3) }) + R(164, 96, 24, 14, { strokeWidth: 1.2, ...HG });
    s += dash(Pl(stops.map(([x, y]) => [x, y]), { ...RED, strokeWidth: 1.3 }), '4 3');
    stops.forEach(([x, y, t], i) => { s += Ci(x, y, 14, { ...PEN, strokeWidth: 1.3, ...WHITE }) + lbl(x, y + 4, String(i + 1), { size: 11, fill: C.pen })
      + lbl(x + (i === 4 ? -2 : 0), y + (i === 0 || i === 2 || i === 4 ? -12 : 20), t, { size: 12, fill: C.ink, anchor: i === 4 ? 'end' : 'middle' }); });
    return svg(s, 'Um palácio da memória na barbearia: porta, espera, cadeira, espelho, bancada', 200, 140);
  },
  // champions' techniques: great for lists, only a skeleton for arguments
  listaVsArgumento: () => {
    let s = lbl(50, 16, 'lista', { size: 14, fill: C.pen }) + lbl(150, 16, 'argumento', { size: 14, fill: C.ink });
    [30, 50, 70, 90].forEach((y, i) => { s += Ci(20, y, 6, SOLID(C.pen)) + L(30, y, 74, y, { stroke: C.pen, strokeWidth: 2.4, roughness: 0.4 }); });
    s += check(50, 114, 1) + L(100, 8, 100, 130, { stroke: LG, strokeWidth: 1 });
    s += box(126, 26, 48, 18, '', { c: C.ink }) + [116, 150, 184].map(x => L(150, 44, x, 64, { strokeWidth: 1.2 }) + dash(R(x - 13, 64, 26, 16, { strokeWidth: 1.1, stroke: GR }), '3 3')).join('')
      + lbl(150, 104, 'só o esqueleto', { size: 12, fill: GR }) + lbl(150, 120, 'o sentido vem', { size: 12, fill: C.red }) + lbl(150, 134, 'de explicar', { size: 12, fill: C.red });
    return svg(s, 'As técnicas de campeão servem para listas; para argumentos, só dão o esqueleto');
  },
  // 40 sessions of 30 minutes in six weeks: ordinary people near the athletes
  quarentaSessoes: () => {
    let s = '';
    for (let w = 0; w < 6; w++) for (let d = 0; d < 7; d++) { const on = w * 7 + d < 42 && d !== 6; s += R(10 + d * 13, 14 + w * 13, 11, 11, { strokeWidth: 0.9, ...(on ? HB : WHITE), stroke: on ? C.pen : LG }); }
    s += lbl(54, 104, '40 × 30 min', { size: 13, fill: C.pen }) + lbl(54, 120, 'em 6 semanas', { size: 12, fill: GR });
    s += Pl([[112, 110], [112, 20]], { strokeWidth: 1.2 }) + Cv([[114, 100], [140, 70], [170, 40], [192, 34]], { ...PEN, strokeWidth: 1.8 }) + dash(L(112, 28, 194, 28, { ...RED, strokeWidth: 1.2 }), '4 3')
      + lbl(194, 22, 'atletas', { size: 12, fill: C.red, anchor: 'end' }) + lbl(150, 126, 'pessoas comuns', { size: 12, fill: C.pen }) + lbl(150, 140, 'chegam perto', { size: 12, fill: C.pen });
    return svg(s, 'Quarenta sessões de meia hora em seis semanas levaram pessoas comuns perto dos atletas de memória');
  },
  // a vivid, exaggerated, moving image (narrow)
  imagemExagerada: () => svg(
    E(20, 46, 14, 18, { strokeWidth: 1.2 }) + lbl(20, 74, 'sem graça', { size: 11, fill: GR })
    + E(74, 50, 58, 74, { strokeWidth: 1.8, ...hatch('#E8D9C9', 5) }) + Pl([[60, 30], [70, 42], [62, 52], [74, 64], [68, 76]], { stroke: C.red, strokeWidth: 1.8 })
    + [[110, 30], [116, 50], [110, 70]].map(([x, y]) => L(x, y, x + 12, y, { stroke: C.pen, strokeWidth: 1.6 })).join('')
    + lbl(80, 108, 'gigante, rachando', { size: 12, fill: C.pen }),
    'Uma imagem viva e exagerada: o ovo gigante rachando na porta', 130, 116),
  // linking items into a crazy story: 93% against 13% (narrow)
  historiaMaluca: () => svg(
    L(8, 92, 122, 92, { strokeWidth: 1.4 }) + R(24, 22, 30, 70, { strokeWidth: 1.3, ...HB }) + R(78, 82, 30, 10, { strokeWidth: 1.3, ...HG })
    + lbl(39, 16, '93%', { size: 14, fill: C.pen }) + lbl(93, 76, '13%', { size: 14, fill: C.ink })
    + lbl(39, 108, 'história', { size: 12, fill: C.pen }) + lbl(93, 108, 'solta', { size: 12, fill: C.ink }),
    'Quem ligou as palavras numa história lembrou 93%; sem história, 13%', 130, 114),
  // the palace hangs each item on a navigation system you already own
  navegacaoPronta: () => {
    const pin = (x, y, c) => Pa(`M${x} ${y} Q${x - 10} ${y - 12} ${x - 8} ${y - 20} Q${x - 4} ${y - 28} ${x} ${y - 28} Q${x + 4} ${y - 28} ${x + 8} ${y - 20} Q${x + 10} ${y - 12} ${x} ${y} Z`, { strokeWidth: 1.3, ...SOLID(c) }) + Ci(x, y - 19, 6, SOLID('#fff'));
    let s = Pl([[10, 116], [60, 84], [100, 102], [150, 62], [190, 76]], { stroke: LG, strokeWidth: 6, roughness: 0.6 }) + Pl([[10, 116], [60, 84], [100, 102], [150, 62], [190, 76]], { stroke: '#fff', strokeWidth: 1.4, roughness: 0.6 });
    s += pin(60, 80, C.pen) + pin(100, 98, C.red) + pin(150, 58, C.pen)
      + card(36, 14, 46, 26, { t: 'ovo', size: 13 }) + L(59, 40, 60, 50, { strokeWidth: 1 }) + card(122, 10, 54, 26, { t: 'leite', size: 13 }) + L(149, 36, 150, 28, { strokeWidth: 1 })
      + lbl(100, 142, 'o mapa já está pronto na cabeça', { size: 13, fill: C.pen });
    return svg(s, 'O palácio pendura cada item num sistema de navegação que você já tem pronto');
  },
  // E15 example: gist sounds like "giz" -> a teacher sums up the book in one chalk stroke
  gistGiz: () => svg(
    box(10, 30, 70, 34, 'gist', { c: C.pen, size: 18, fill: C.pen }) + lbl(45, 84, 'a essência', { size: 13, fill: GR })
    + arr([[84, 46], [108, 46]], { stroke: C.graf }) + lbl(96, 36, 'soa', { size: 11, fill: GR })
    + box(112, 30, 70, 34, 'giz', { c: C.ink, size: 18 }) + arr([[186, 46], [210, 46]], { stroke: C.graf })
    + R(218, 10, 130, 72, { strokeWidth: 1.6, ...hatch('#3E4A44', 7, -30) }) + R(222, 14, 122, 64, fillOnly(SOLID('#4A5650'))) + Pa('M236 60 Q280 30 330 34', { stroke: '#fff', strokeWidth: 3 })
    + bookC(256, 88, 34, 24, { h: HB }) + fig(374, 116, 0.9, 'point')
    + lbl(296, 126, 'o livro inteiro num risco de giz', { size: 13, fill: C.pen }),
    'Gist soa como giz: um professor resume o livro inteiro num risco de giz', 420, 132),
  // the keyword method: 72% against 46%
  palavraChave72: () => svg(
    L(10, 112, 190, 112, { strokeWidth: 1.4 }) + R(40, 34, 36, 78, { strokeWidth: 1.4, ...HB }) + R(124, 62, 36, 50, { strokeWidth: 1.4, ...HG })
    + lbl(58, 28, '72%', { size: 16, fill: C.pen }) + lbl(142, 56, '46%', { size: 16, fill: C.ink })
    + lbl(58, 130, 'com imagem', { size: 13, fill: C.pen }) + lbl(142, 130, 'sem imagem', { size: 13, fill: C.ink }) + lbl(100, 146, 'palavras de russo', { size: 12, fill: GR }),
    'Com a palavra-chave, 72% de acerto; sem ela, 46%'),
  // E16 example: nine weeks, speed up, comprehension kept above 70%
  cronometroProgresso: () => {
    let s = Pl([[40, 12], [40, 96], [396, 96]], { strokeWidth: 1.4 }) + clock(18, 30, 26, -90, 60);
    const wk = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    s += Cv(wk.map(w => [50 + w * 42, 88 - w * 3.8]), { ...PEN, strokeWidth: 2 }) + wk.map(w => Ci(50 + w * 42, 88 - w * 3.8, 6, SOLID(C.pen))).join('')
      + dash(L(40, 40, 396, 40, { ...RED, strokeWidth: 1.2 }), '4 3') + Cv(wk.map(w => [50 + w * 42, 28 - (w % 3)]), { stroke: C.ink, strokeWidth: 1.4 })
      + lbl(48, 52, 'mínimo: 70% de acerto', { size: 12, fill: C.red, anchor: 'start' }) + lbl(396, 18, 'acerto', { size: 12, fill: C.ink, anchor: 'end' })
      + lbl(396, 78, 'velocidade: +50 ppm', { size: 13, fill: C.pen, anchor: 'end' }) + lbl(50, 112, 'semana 1', { size: 12, fill: GR }) + lbl(386, 112, 'semana 9', { size: 12, fill: GR, anchor: 'end' })
      + lbl(218, 112, 'texto fácil, 10 min, 3 vezes por semana', { size: 12, fill: C.ink });
    return svg(s, 'Nove semanas de leitura cronometrada: a velocidade sobe e o acerto fica acima de 70%', 420, 120);
  },
  // the slow spelling route hands the word over to the fast word-form area
  rotaLentaRapida: () => svg(
    lbl(10, 22, 'rota lenta', { size: 13, fill: C.red, anchor: 'start' }) + ['c', 'a', 's', 'a'].map((t, i) => box(10 + i * 26, 30, 22, 22, t, { c: C.red, size: 13, fill: C.red }) + (i < 3 ? L(32 + i * 26, 41, 36 + i * 26, 41, { stroke: C.red, strokeWidth: 1.2 }) : '')).join('')
    + arr([[118, 41], [150, 41]], { stroke: C.red }) + bulb(170, 46, 0.7)
    + lbl(10, 88, 'rota rápida', { size: 13, fill: C.pen, anchor: 'start' }) + box(10, 96, 100, 24, 'casa', { c: C.pen, size: 15, fill: C.pen })
    + arr([[114, 108], [150, 108]]) + bulb(170, 112, 0.7) + lbl(100, 144, 'a repetição troca de rota', { size: 12, fill: GR }),
    'Repetindo, a palavra sai da rota lenta de soletrar e passa à rota rápida da forma da palavra'),
  // E17 example: count breaths 1 to 10; mind left, back to 1
  contarRespiracao: () => {
    let s = wave(14, 60, 300, 12, 5, { stroke: LG, strokeWidth: 1.4 });
    for (let i = 1; i <= 6; i++) s += lbl(10 + i * 30, 36, String(i), { size: 15, fill: C.pen });
    s += thought(244, 26, 56, 28) + lbl(244, 31, 'e o jantar?', { size: 11, fill: GR })
      + arr([[196, 74], [120, 104], [40, 80]], { stroke: C.red }) + lbl(124, 120, 'percebeu? volta ao 1', { size: 13, fill: C.red })
      + lbl(330, 36, '... 10', { size: 15, fill: GR }) + lbl(370, 84, '10 a 15 min', { size: 13, fill: C.ink }) + lbl(370, 100, 'por dia', { size: 13, fill: C.ink });
    return svg(s, 'Conte as respirações de 1 a 10; percebeu que a mente saiu, volte ao 1', 420, 126);
  },
  // meditation and reading: the same gesture of noticing and coming back
  mesmoGesto: () => {
    const loop = (x, c) => Cv([[x, 40], [x + 20, 30], [x + 40, 40]], { stroke: c, strokeWidth: 1.6 }) + thought(x + 48, 22, 22, 14) + arr([[x + 44, 52], [x + 20, 64], [x, 50]], { stroke: C.red });
    return svg(lbl(46, 96, 'respirando', { size: 13, fill: C.ink }) + wave(12, 40, 64, 6, 2, { stroke: GR }) + thought(84, 20, 22, 14) + arr([[78, 52], [46, 68], [14, 52]], { stroke: C.red })
      + lbl(100, 50, '=', { size: 24, fill: C.ink })
      + [30, 38, 46].map(y => L(120, y, 186, y, { stroke: LG, strokeWidth: 2.4, roughness: 0.4 })).join('') + thought(188, 20, 20, 14) + arr([[184, 54], [152, 70], [120, 54]], { stroke: C.red })
      + lbl(154, 96, 'lendo', { size: 13, fill: C.ink }) + lbl(100, 128, 'notar que saiu e voltar', { size: 14, fill: C.pen }),
      'Meditar e ler pedem o mesmo gesto: notar que a mente saiu e voltar');
  },
  // chapter-end recap: which technique for which content
  qualTecnica: () => {
    let s = lbl(210, 14, 'qual técnica para quê', { size: 15, fill: C.pen });
    const rows = [['lista, nomes, ordem', 'palácio da memória', 'E14'], ['palavra estrangeira', 'palavra-chave', 'E15'], ['inglês ainda lento', 'leitura cronometrada', 'E16'], ['mente que foge', 'atenção plena', 'E17'], ['argumento, conceito', 'explicar e lembrar', 'cap. 9']];
    rows.forEach(([a, b, e], i) => { const y = 26 + i * 22;
      s += R(14, y, 160, 18, { strokeWidth: 1.1, ...WHITE, stroke: LG }) + lbl(94, y + 14, a, { size: 13, fill: C.ink }) + arr([[180, y + 9], [214, y + 9]], { stroke: C.graf })
        + R(220, y, 150, 18, { strokeWidth: 1.2, ...WHITE, stroke: i === 4 ? C.red : C.pen }) + lbl(295, y + 14, b, { size: 13, fill: i === 4 ? C.red : C.pen }) + lbl(380, y + 14, e, { size: 12, fill: GR, anchor: 'start' }); });
    return svg(s, 'Qual técnica para cada conteúdo: palácio para listas, palavra-chave para vocabulário, leitura cronometrada para fluência, atenção plena para a divagação, explicar e lembrar para argumentos', 420, 138);
  },
  // ---------- chapter 11 ----------
  // a sip of tea and the whole town comes out of the cup
  madeleineXicara: () => {
    const house = (x, y, w, h) => R(x, y - h, w, h, { strokeWidth: 1.2, ...WHITE }) + Pg([[x - 2, y - h], [x + w / 2, y - h - w * 0.5], [x + w + 2, y - h]], { strokeWidth: 1.2, ...HR });
    let s = E(100, 42, 170, 70, { strokeWidth: 1.4, ...WHITE }) + Cv([[30, 64], [100, 61], [170, 64]], { stroke: GR, strokeWidth: 1 });
    s += house(38, 64, 18, 14) + house(62, 64, 16, 20) + house(122, 64, 18, 16) + house(146, 64, 20, 12)
      + R(88, 40, 22, 24, { strokeWidth: 1.3, ...WHITE }) + Pg([[88, 40], [99, 20], [110, 40]], { strokeWidth: 1.3, ...HB }) + L(99, 20, 99, 13, { strokeWidth: 1.2 }) + L(96, 16, 102, 16, { strokeWidth: 1.2 });
    s += Cv([[80, 100], [74, 90], [82, 82], [78, 76]], { stroke: GR, strokeWidth: 1.2 }) + Cv([[98, 100], [104, 90], [96, 82], [100, 76]], { stroke: GR, strokeWidth: 1.2 });
    s += E(92, 140, 128, 12, { strokeWidth: 1.4, ...WHITE }) + Pa('M56 104 L124 104 Q122 134 90 137 Q58 134 56 104 Z', { strokeWidth: 1.6, ...WHITE }) + E(90, 104, 68, 8, { strokeWidth: 1.2, ...HG })
      + Pa('M123 110 Q138 110 134 122 Q130 130 118 128', { strokeWidth: 1.5 });
    s += Pa('M142 138 Q140 116 158 112 Q176 116 174 138 Q158 142 142 138 Z', { strokeWidth: 1.4, ...HR }) + [146, 152, 158, 164, 170].map(x => L(158, 138, x, 119, { stroke: C.red, strokeWidth: 0.9 })).join('');
    return svg(s, 'Um gole de chá com madeleine, e a cidade inteira sai da xícara');
  },
  // Proust edited the cue: stale bread, toast, biscuit, then the madeleine
  pistaEditada: () => {
    let s = lbl(100, 20, 'a pista, editada', { size: 13, fill: C.ink });
    s += E(26, 62, 36, 22, { strokeWidth: 1.4, ...HG }) + [16, 26, 36].map(x => L(x - 3, 56, x + 3, 68, { strokeWidth: 1 })).join('');
    s += Pa('M60 78 L60 54 Q60 44 74 44 Q88 44 88 54 L88 78 Z', { strokeWidth: 1.4, ...hatch('#9C9893', 3) }) + R(65, 54, 18, 20, { strokeWidth: 1, ...WHITE });
    s += R(106, 50, 32, 24, { strokeWidth: 1.4, ...HG }) + dots([[114, 58], [122, 64], [130, 58], [118, 68], [130, 68]], 3, C.ink);
    s += Pa('M152 76 Q150 52 170 48 Q190 52 188 76 Q170 82 152 76 Z', { strokeWidth: 1.5, ...HR }) + [158, 164, 170, 176, 182].map(x => L(170, 77, x, 54, { stroke: C.red, strokeWidth: 0.9 })).join('');
    s += [[46, 56], [90, 103], [140, 150]].map(([a, b]) => arr([[a, 62], [b, 62]], { stroke: C.graf, len: 6 })).join('');
    s += cross(42, 42, 0.6) + cross(90, 38, 0.6) + cross(140, 42, 0.6) + Ci(170, 63, 52, { ...RED, strokeWidth: 1.3 });
    s += lbl(26, 100, 'pão', { size: 12, fill: C.ink }) + lbl(26, 113, 'dormido', { size: 12, fill: C.ink }) + lbl(74, 100, 'torrada', { size: 12, fill: C.ink })
      + lbl(122, 100, 'biscoito', { size: 12, fill: C.ink }) + lbl(170, 100, 'madeleine', { size: 12, fill: C.red })
      + lbl(26, 134, '1907', { size: 11, fill: GR }) + lbl(122, 134, '1908', { size: 11, fill: GR }) + lbl(170, 134, 'depois', { size: 11, fill: GR });
    return svg(s, 'Nos rascunhos, a pista foi pão dormido, torrada, biscoito e só no fim a madeleine');
  },
  // the memory game learnt with the scent of roses
  cartasRosa: () => {
    let s = '';
    [[10, 30], [44, 30], [78, 30], [112, 30], [10, 74], [44, 74], [78, 74], [112, 74]].forEach(([x, y], i) => {
      const up = i === 1 || i === 7;
      s += R(x, y, 28, 36, { strokeWidth: 1.3, ...(up ? WHITE : HB) }) + (up ? heart(x + 14, y + 18, 0.8) : '');
    });
    s += dash(Cv([[58, 66], [92, 70], [126, 74]], { ...RED, strokeWidth: 1.2 }), '3 3');
    s += Ci(170, 62, 26, { ...RED, ...HR, strokeWidth: 1.4 }) + Cv([[164, 62], [170, 56], [176, 62], [170, 66]], { ...RED, strokeWidth: 1 }) + L(170, 75, 170, 116, { strokeWidth: 1.4 })
      + Pa('M170 96 Q182 88 186 96 Q178 102 170 98', { strokeWidth: 1.1, ...HG });
    s += [12, 20].map(y => Cv([[154, y + 30], [130, y + 4], [100, y + 10], [70, y], [40, y + 6]], { stroke: GR, strokeWidth: 1 })).join('');
    s += lbl(72, 132, 'pares de cartas', { size: 13, fill: C.ink }) + lbl(170, 132, 'cheiro', { size: 13, fill: C.red }) + lbl(170, 146, 'de rosa', { size: 13, fill: C.red });
    return svg(s, 'Um jogo da memória aprendido sentindo cheiro de rosas');
  },
  // the lab effect is strong; at home it is much weaker
  labVsCasa: () => {
    let s = bed(10, 78, 72, { zzz: false }) + R(54, 14, 34, 24, { strokeWidth: 1.4, ...WHITE }) + Pl([[58, 28], [64, 28], [67, 20], [71, 34], [75, 26], [84, 26]], { ...PEN, strokeWidth: 1.1 })
      + Cv([[30, 46], [40, 36], [54, 30]], { stroke: GR, strokeWidth: 1 }) + lbl(46, 96, 'laboratório', { size: 12, fill: C.ink });
    s += L(100, 10, 100, 96, { stroke: LG, strokeWidth: 1 });
    s += bed(112, 78, 72, { zzz: false }) + R(156, 16, 26, 22, { strokeWidth: 1.3, ...WHITE }) + L(169, 16, 169, 38, { strokeWidth: 1 }) + L(156, 27, 182, 27, { strokeWidth: 1 })
      + lbl(148, 96, 'em casa', { size: 12, fill: C.ink });
    s += lbl(10, 122, 'lab', { size: 12, fill: C.pen, anchor: 'start' }) + R(50, 112, 136, 13, { strokeWidth: 1.3, ...HB })
      + lbl(10, 142, 'casa', { size: 12, fill: C.ink, anchor: 'start' }) + R(50, 132, 34, 13, { strokeWidth: 1.3, ...HG }) + lbl(92, 143, 'bem menor', { size: 11, fill: GR, anchor: 'start' });
    return svg(s, 'No laboratório o efeito do cheiro foi grande; em casa, bem menor');
  },
  // barbershop smell: talc and lotion bring back the high chair and dad waiting
  talcoInfancia: () => {
    let s = headP(34, 148, 0.82) + thought(130, 40, 124, 62);
    s += R(84, 40, 4, 22, { strokeWidth: 1.2 }) + R(84, 52, 24, 6, { strokeWidth: 1.2, ...HB }) + L(96, 58, 96, 64, { strokeWidth: 1.2 }) + L(88, 64, 104, 64, { strokeWidth: 1.2 })
      + Ci(98, 34, 9, { strokeWidth: 1.2, ...WHITE }) + L(98, 38, 98, 52, { strokeWidth: 1.2 });
    s += L(136, 58, 178, 58, { strokeWidth: 1.4 }) + L(140, 58, 140, 64, { strokeWidth: 1.2 }) + L(174, 58, 174, 64, { strokeWidth: 1.2 })
      + Ci(156, 26, 12, { strokeWidth: 1.3, ...WHITE }) + L(156, 32, 156, 50, { strokeWidth: 1.3 }) + Pl([[156, 50], [166, 50], [166, 60]], { strokeWidth: 1.3 }) + Pl([[146, 46], [156, 38], [164, 46]], { strokeWidth: 1.2 });
    s += R(150, 98, 20, 32, { strokeWidth: 1.4, ...WHITE }) + R(154, 90, 12, 8, { strokeWidth: 1.2, ...HG }) + L(154, 112, 166, 112, { stroke: GR, strokeWidth: 1 }) + lbl(160, 145, 'talco', { size: 11, fill: GR });
    s += [0, 1].map(i => Cv([[146, 104 + i * 8], [132, 98 + i * 8], [116, 104 + i * 8], [100, 98 + i * 8]], { stroke: GR, strokeWidth: 1.1 })).join('');
    return svg(s, 'O cheiro de talco na barbearia traz de volta a infância: a cadeira alta e o pai esperando');
  },
  // this chapter closes the reading cycle: dump, sleep, morning recall
  cicloFecha: () => {
    const cx = 100, cy = 80, r = 46, pt = a => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
    const seg = (i, o) => Cv([pt(-90 + 60 * i + 10), pt(-60 + 60 * i), pt(-30 + 60 * i - 10)], o);
    let s = [0, 1, 2].map(i => seg(i, { stroke: LG, strokeWidth: 1.6 })).join('') + seg(3, { ...PEN, strokeWidth: 2.2 }) + seg(4, { ...PEN, strokeWidth: 2.2 });
    const end = pt(-100), pre = pt(-120);
    s += Cv([pt(-150 + 10), pt(-120), end], { ...RED, strokeWidth: 2.2 }) + head(end[0], end[1], Math.atan2(end[1] - pre[1], end[0] - pre[0]) + 0.3, { ...RED, strokeWidth: 2 });
    const names = [['pergunte', 0, 'middle', 0, -12], ['leia', 1, 'start', 12, 4], ['pare', 2, 'start', 12, 6], ['despeje', 3, 'middle', 0, 22], ['durma', 4, 'end', -12, 6], ['lembre', 5, 'end', -12, 4]];
    names.forEach(([t, i, an, dx, dy]) => { const [x, y] = pt(-90 + 60 * i); const on = i >= 3;
      s += Ci(x, y, 12, { strokeWidth: 1.3, ...(on ? HB : WHITE), stroke: on ? C.pen : GR }) + lbl(x + dx, y + dy, t, { size: 12, fill: on ? C.pen : GR, anchor: an }); });
    s += lbl(cx, cy - 2, 'este capítulo', { size: 12, fill: GR }) + lbl(cx, cy + 14, 'fecha a volta', { size: 12, fill: C.red });
    return svg(s, 'O ciclo de leitura: este capítulo cuida do despejo, do sono e da lembrança da manhã, e fecha a volta');
  },
  // the work changes hands: you close the book, the brain takes the night shift
  trocaTurno: () => svg(
    sun(22, 22, 7) + lbl(40, 27, 'dia', { size: 13, fill: C.ink, anchor: 'start' }) + moon(124, 22, 9) + lbl(140, 27, 'noite', { size: 13, fill: C.pen, anchor: 'start' })
    + dash(L(100, 12, 100, 140, { stroke: LG, strokeWidth: 1 }), '3 4')
    + fig(40, 128, 1, 'read') + lbl(44, 146, 'você fecha o livro', { size: 12, fill: C.ink })
    + brain(150, 84, 74) + arr([[64, 80], [96, 58], [116, 70]], { stroke: C.red }) + lbl(150, 128, 'o cérebro', { size: 12, fill: C.pen }) + lbl(150, 142, 'assume o turno', { size: 12, fill: C.pen }),
    'O trabalho muda de mãos: você fecha o livro e o cérebro assume o turno da noite'),

  // E18: look far away, at a tree, for 5 to 10 minutes (narrow)
  olharLonge: () => svg(
    lbl(65, 14, 'olhar longe', { size: 12, fill: C.pen }) + fig(22, 96, 0.8, 'stand') + dash(L(30, 50, 96, 40, { stroke: C.pen, strokeWidth: 1.1 }), '2 4')
    + Cv([[52, 96], [86, 72], [126, 80]], { strokeWidth: 1.3 }) + L(104, 76, 104, 56, { strokeWidth: 1.4 }) + Ci(104, 46, 24, { strokeWidth: 1.3, ...HG })
    + lbl(96, 108, '5 a 10 min', { size: 11, fill: GR }),
    'Na pausa, olhar longe, para uma árvore, de 5 a 10 minutos', 130, 112),
  // E18: a pause on the phone solved 22% fewer problems, same as no pause (narrow)
  pausaCelular22: () => svg(
    L(6, 84, 124, 84, { strokeWidth: 1.3 }) + R(12, 28, 24, 56, { strokeWidth: 1.3, ...HB }) + R(52, 46, 24, 38, { strokeWidth: 1.3, ...HG }) + R(92, 46, 24, 38, { strokeWidth: 1.3, ...HG })
    + lbl(64, 40, '−22%', { size: 12, fill: C.red }) + lbl(84, 64, '=', { size: 16, fill: C.ink })
    + lbl(24, 98, 'sem tela', { size: 10, fill: C.pen }) + lbl(64, 98, 'celular', { size: 10, fill: C.ink }) + lbl(104, 98, 'sem pausa', { size: 10, fill: C.ink }),
    'Pausa no celular: 22% menos problemas resolvidos, igual a não fazer pausa', 130, 108),
  // E18: one goal per walk: rest or ideas (narrow)
  doisPasseios: () => svg(
    lbl(26, 12, 'descansar', { size: 11, fill: C.ink }) + lbl(104, 12, 'ideias', { size: 11, fill: C.pen })
    + L(26, 38, 26, 28, { strokeWidth: 1.3 }) + Ci(26, 26, 18, { strokeWidth: 1.2, ...HG }) + bulb(104, 34, 0.6) + qm(122, 34, 0.5, { stroke: C.pen })
    + Cv([[65, 104], [64, 84], [44, 66], [28, 48]], { stroke: LG, strokeWidth: 5 }) + Cv([[65, 104], [66, 84], [86, 66], [102, 50]], { stroke: LG, strokeWidth: 5 })
    + fig(65, 106, 0.42, 'walk'),
    'Na caminhada, um objetivo só: descansar ou gerar ideias', 130, 112),
  // nothing on top of what just came in: fresh ink smudges if you pile more on it
  semNadaPorCima: () => {
    const page = (x, y, ink) => R(x, y, 60, 76, { strokeWidth: 1.4, ...WHITE }) + [14, 26, 38, 50].map(v => L(x + 8, y + v, x + 50, y + v, { stroke: ink, strokeWidth: 2, roughness: 0.5 })).join('');
    let s = page(12, 24, C.pen) + R(30, 42, 60, 76, { strokeWidth: 1.4, ...WHITE }) + [16, 30, 44].map(v => Cv([[38, 42 + v], [56, 40 + v], [72, 46 + v], [82, 42 + v]], { stroke: C.azul, strokeWidth: 3 })).join('')
      + cross(84, 30, 0.9) + lbl(50, 136, 'mais coisa por cima:', { size: 12, fill: C.red }) + lbl(50, 150, 'borra', { size: 12, fill: C.red });
    s += L(104, 14, 104, 140, { stroke: LG, strokeWidth: 1 });
    s += page(126, 24, C.pen) + clock(176, 20, 22, -90, 60) + check(156, 116, 1) + lbl(156, 136, 'pausa: a tinta seca', { size: 12, fill: C.pen });
    return svg(s, 'Sem nada por cima, o que acabou de entrar seca e fica; com mais coisa por cima, borra', 200, 154);
  },

  // E19: read in the morning, train in the afternoon (narrow)
  manhaTarde: () => svg(
    L(8, 72, 122, 72, { strokeWidth: 1.3 }) + sun(26, 18, 6) + bookC(14, 36, 24, 30) + L(26, 68, 26, 76, { strokeWidth: 1.3 })
    + Ci(88, 56, 18, { strokeWidth: 1.3 }) + Ci(114, 56, 18, { strokeWidth: 1.3 }) + Pl([[88, 56], [98, 42], [114, 56]], { strokeWidth: 1.3 }) + L(98, 42, 110, 40, { strokeWidth: 1.3 }) + L(100, 68, 100, 76, { strokeWidth: 1.3 })
    + dash(arr([[34, 84], [64, 92], [94, 84]], { stroke: C.red, strokeWidth: 1.2 }), '3 3')
    + lbl(26, 106, 'manhã', { size: 11, fill: C.ink }) + lbl(100, 106, 'tarde', { size: 11, fill: C.pen }),
    'Leu de manhã, treine à tarde, algumas horas depois', 130, 112),
  // E19: no reading during hard exercise (narrow)
  bikeLivro: () => svg(
    Ci(32, 84, 30, { strokeWidth: 1.4 }) + Ci(92, 84, 30, { strokeWidth: 1.4 }) + Pl([[32, 84], [54, 60], [92, 84]], { strokeWidth: 1.4 }) + L(54, 60, 80, 58, { strokeWidth: 1.4 }) + L(80, 58, 84, 50, { strokeWidth: 1.4 })
    + Ci(58, 22, 14, { strokeWidth: 1.5, ...WHITE }) + L(58, 29, 54, 56, { strokeWidth: 1.5 }) + Pl([[56, 36], [70, 34], [76, 28]], { strokeWidth: 1.4 })
    + R(72, 18, 20, 16, { strokeWidth: 1.3, ...HB }) + cross(108, 22, 1.1),
    'Não leia nem decore durante o exercício intenso', 130, 108),
  // E19: only two times were ever tested (straight after and four hours after)
  duasMarcas: () => {
    let s = lbl(100, 18, 'só 2 horários testados', { size: 13, fill: C.pen }) + arr([[12, 84], [190, 84]], { stroke: C.graf, strokeWidth: 1.4 });
    s += bookC(12, 46, 20, 26) + flag(42, 84, 1) + flag(150, 84, 1)
      + qm(80, 70, 0.7, { stroke: GR }) + qm(112, 70, 0.7, { stroke: GR }) + qm(178, 70, 0.7, { stroke: GR });
    s += lbl(42, 102, 'logo depois', { size: 12, fill: C.ink }) + lbl(150, 102, '4 h depois', { size: 12, fill: C.ink })
      + lbl(42, 120, 'não ajudou', { size: 12, fill: GR }) + check(140, 116, 0.9) + lbl(162, 121, 'ajudou', { size: 12, fill: C.pen })
      + lbl(100, 144, '1 estudo, 72 pessoas', { size: 11, fill: GR });
    return svg(s, 'Só dois horários de exercício foram testados: logo depois e quatro horas depois', 200, 150);
  },
  // E20: paper under warm light, not a glowing tablet (narrow)
  luzQuente: () => svg(
    L(26, 2, 26, 24, { strokeWidth: 1.2 }) + Pg([[14, 24], [38, 24], [44, 38], [8, 38]], { strokeWidth: 1.4, ...HR }) + Pg([[10, 38], [42, 38], [52, 84], [0, 84]], { stroke: 'none', ...hatch('#F6D3CE', 4) })
    + bookO(26, 62, 40) + R(80, 38, 34, 48, { strokeWidth: 1.5, ...HB }) + rays(97, 62, 28, 36, 7, -160, -20, { stroke: C.pen, strokeWidth: 1.2 }) + cross(118, 24, 0.9)
    + lbl(26, 104, 'papel', { size: 11, fill: C.pen }) + lbl(97, 104, 'tela', { size: 11, fill: C.ink }),
    'Na última hora, papel sob luz quente e fraca, não tela acesa', 130, 112),
  // E20: same bedtime every night, weekend included (narrow)
  horarioFixo: () => {
    const ys = [42, 46, 40, 48, 44, 50, 42];
    let s = lbl(10, 18, 'hora de deitar', { size: 11, fill: C.ink, anchor: 'start' }) + moon(116, 14, 7) + R(8, 30, 116, 28, { strokeWidth: 1.1, stroke: C.pen, ...hatch(C.azul, 6) });
    ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].forEach((d, i) => { s += Ci(18 + i * 16, ys[i], 7, SOLID(C.pen)) + lbl(18 + i * 16, 76, d, { size: 11, fill: i > 4 ? C.red : C.ink }); });
    s += lbl(65, 96, '7 h ou mais', { size: 11, fill: C.pen }) + lbl(65, 110, 'variando 30 a 60 min', { size: 10, fill: GR });
    return svg(s, 'Durma no horário de sempre, com pouca variação, inclusive no fim de semana', 130, 116);
  },
  // E20: at night the hippocampus replays the day's notes in bursts into the cortex archive
  copiaNoturna: () => {
    let s = moon(100, 20, 9) + R(12, 48, 50, 60, { strokeWidth: 1.4, ...WHITE }) + [0, 1, 2, 3, 4].map(i => Ci(18 + i * 10, 48, 6, { strokeWidth: 1 })).join('')
      + [62, 74, 86, 98].map(y => Cv([[18, y], [30, y - 3], [44, y + 2], [56, y - 1]], { stroke: C.pen, strokeWidth: 1.1 })).join('')
      + lbl(37, 126, 'hipocampo', { size: 12, fill: C.red }) + lbl(37, 140, 'rascunho do dia', { size: 11, fill: GR });
    s += bookC(134, 38, 54, 72, { h: HB }) + lbl(162, 126, 'córtex', { size: 12, fill: C.pen }) + lbl(162, 140, 'o arquivo', { size: 11, fill: GR });
    s += [0, 1, 2].map(i => dash(arr([[68, 62 + i * 18], [98, 54 + i * 20], [128, 62 + i * 16]], { stroke: C.red, strokeWidth: 1.4 }), '7 5')).join('')
      + lbl(98, 44, 'reprise', { size: 11, fill: C.red });
    return svg(s, 'No sono profundo, o hipocampo reprisa o dia em rajadas e passa a limpo no córtex');
  },
  // E20 example: one evening, from the last coffee to the morning recall
  noiteExemplo: () => {
    const tick = x => L(x, 66, x, 74, { strokeWidth: 1.3 });
    let s = arr([[8, 70], [414, 70]], { stroke: C.graf, strokeWidth: 1.4 }) + [28, 100, 170, 238, 392].map(tick).join('');
    s += cup(28, 58, 1) + lbl(28, 90, '14h', { size: 13, fill: C.ink }) + lbl(28, 106, 'último café', { size: 12, fill: GR });
    s += bookO(100, 28, 52) + lbl(100, 90, '19h', { size: 13, fill: C.ink }) + lbl(100, 106, 'capítulo', { size: 12, fill: C.pen }) + lbl(100, 120, 'difícil', { size: 12, fill: C.pen });
    s += Pg([[160, 14], [180, 14], [186, 26], [154, 26]], { strokeWidth: 1.3, ...HR }) + Pg([[156, 26], [184, 26], [194, 62], [146, 62]], { stroke: 'none', ...hatch('#F6D3CE', 4) }) + bookO(170, 44, 32)
      + lbl(170, 90, '21h', { size: 13, fill: C.ink }) + lbl(170, 106, 'só papel,', { size: 12, fill: C.pen }) + lbl(170, 120, 'luz fraca', { size: 12, fill: C.pen });
    s += thought(242, 34, 60, 34) + lbl(242, 40, '1 2 3', { size: 14, fill: C.pen })
      + lbl(238, 90, '22h45', { size: 13, fill: C.ink }) + lbl(238, 106, '3 a 5 ideias', { size: 12, fill: C.pen }) + lbl(238, 120, 'de cabeça', { size: 12, fill: C.pen });
    s += R(280, 63, 84, 14, { strokeWidth: 1.2, ...HB }) + bed(284, 56, 76, { zzz: false }) + moon(352, 18, 8)
      + lbl(322, 90, '23h às 7h', { size: 13, fill: C.ink }) + lbl(322, 106, 'sono,', { size: 12, fill: C.pen }) + lbl(322, 120, '7 h ou mais', { size: 12, fill: C.pen });
    s += sun(388, 30, 7) + qm(408, 44, 0.6, { stroke: C.pen })
      + lbl(392, 90, '7h', { size: 13, fill: C.ink }) + lbl(392, 106, 'o que', { size: 12, fill: C.red }) + lbl(392, 120, 'lembro?', { size: 12, fill: C.red });
    return svg(s, 'Uma noite de estudo: último café às 14h, capítulo difícil às 19h, só papel às 21h, 3 a 5 ideias de cabeça antes de dormir, 7 horas de sono e a recordação da manhã', 420, 126);
  },

  // E21: the nap window, 30 to 90 minutes between noon and 4 pm (narrow)
  janelaCochilo: () => {
    const cx = 44, cy = 56, r = 38, P = (a, rr = r) => [cx + rr * Math.cos(a * Math.PI / 180), cy + rr * Math.sin(a * Math.PI / 180)];
    let s = Pg([[cx, cy], ...Array.from({ length: 9 }, (_, i) => P(-90 + i * 15))], { strokeWidth: 1, stroke: C.pen, ...HB }) + Ci(cx, cy, 2 * r, { strokeWidth: 1.6 });
    for (let h = 0; h < 12; h++) { const a = -90 + h * 30; s += L(...P(a, r - 6), ...P(a, r - 1), { strokeWidth: 1.1 }); }
    s += Ci(cx, cy, 4, SOLID(C.ink)) + lbl(cx, 13, '12h', { size: 11, fill: C.ink }) + lbl(...P(34, r + 13), '16h', { size: 11, fill: C.ink })
      + lbl(108, 44, '30 a 90', { size: 12, fill: C.pen }) + lbl(108, 58, 'min', { size: 12, fill: C.pen }) + lbl(65, 110, 'no começo da tarde', { size: 10, fill: GR });
    return svg(s, 'Cochilo de 30 a 90 minutos entre 12h e 16h', 130, 116);
  },
  // E21: a late nap steals a piece of the night (narrow)
  cochiloRouba: () => svg(
    lbl(26, 14, 'cochilo às 18h', { size: 10, fill: C.red }) + R(10, 22, 32, 14, { strokeWidth: 1.3, ...HR })
    + R(10, 62, 112, 18, { strokeWidth: 1.3, ...HB }) + R(84, 62, 26, 18, { strokeWidth: 1, ...WHITE, stroke: C.red }) + dash(R(84, 62, 26, 18, { stroke: C.red, strokeWidth: 1.2 }), '3 3')
    + arr([[44, 30], [76, 36], [94, 58]], { stroke: C.red, strokeWidth: 1.3 }) + moon(114, 44, 6)
    + lbl(46, 98, 'sono da noite', { size: 11, fill: C.pen }) + lbl(97, 98, 'falta', { size: 11, fill: C.red }),
    'Cochilo depois das 16h rouba um pedaço do sono da noite', 130, 108),
  // E21: a long nap is a miniature night, with deep sleep and spindles
  cochiloMiniNoite: () => {
    const cyc = (x, y, w, d) => Pa(`M${x} ${y} Q${x + w / 2} ${y + d * 2} ${x + w} ${y}`, { strokeWidth: 1.6, ...PEN, ...HB });
    let s = lbl(14, 18, 'a noite: 4 a 5 ciclos', { size: 12, fill: C.ink, anchor: 'start' }) + moon(184, 16, 8);
    [0, 1, 2, 3, 4].forEach(i => { s += cyc(16 + i * 34, 34, 34, 24 - i * 4); });
    s += dash(arr([[33, 66], [33, 92]], { stroke: GR, strokeWidth: 1.2 }), '3 3') + cyc(16, 100, 34, 24)
      + lbl(66, 106, 'cochilo longo =', { size: 12, fill: C.pen, anchor: 'start' }) + lbl(66, 122, 'um ciclo da noite,', { size: 12, fill: C.pen, anchor: 'start' })
      + lbl(66, 138, 'com sono profundo', { size: 12, fill: GR, anchor: 'start' }) + lbl(66, 152, 'e fusos', { size: 12, fill: GR, anchor: 'start' });
    return svg(s, 'Um cochilo longo é um ciclo da noite em miniatura, com sono profundo e fusos', 200, 156);
  },
  // E22: write exactly where and why you got stuck (narrow)
  notaTravou: () => svg(
    R(8, 12, 114, 80, { strokeWidth: 1.4, ...WHITE }) + R(50, 6, 30, 12, { strokeWidth: 1, ...HG })
    + lbl(16, 34, 'travei: p. 43, 2º §', { size: 11, fill: C.ink, anchor: 'start' }) + lbl(16, 52, 'não sei o que é', { size: 11, fill: C.ink, anchor: 'start' })
    + lbl(16, 70, '"custo marginal"', { size: 11, fill: C.red, anchor: 'start' }) + L(96, 106, 122, 94, { strokeWidth: 3 }) + L(92, 108, 96, 106, { stroke: C.ink, strokeWidth: 2 }),
    'Anote onde travou e por quê: página, parágrafo e a palavra que não entrou', 130, 112),
  // E22: the drop at the edge of sleep: the object falls, you write it down (narrow)
  objetoCai: () => svg(
    R(10, 22, 12, 62, { strokeWidth: 1.3, ...HG }) + R(10, 70, 58, 10, { strokeWidth: 1.3, ...HG }) + L(14, 80, 14, 96, { strokeWidth: 1.3 }) + L(64, 80, 64, 96, { strokeWidth: 1.3 })
    + Ci(34, 34, 16, { strokeWidth: 1.5, ...WHITE }) + Cv([[30, 34], [32, 36], [34, 34]], { strokeWidth: 1 }) + L(34, 42, 40, 68, { strokeWidth: 1.6 }) + L(40, 68, 60, 68, { strokeWidth: 1.6 }) + L(60, 68, 60, 96, { strokeWidth: 1.6 })
    + Pl([[36, 50], [72, 56], [76, 68]], { strokeWidth: 1.5 }) + Ci(78, 80, 7, { strokeWidth: 1.3 }) + L(78, 84, 78, 92, { strokeWidth: 1.3 }) + E(80, 104, 30, 7, { strokeWidth: 1.3 })
    + lbl(104, 96, 'plim!', { size: 12, fill: C.red }) + R(94, 12, 28, 34, { strokeWidth: 1.3, ...WHITE }) + [22, 30, 38].map(y => L(98, y, 118, y, { stroke: C.pen, strokeWidth: 1 })).join('')
    + lbl(108, 60, 'anote', { size: 11, fill: C.pen }),
    'Na pausa à beira do sono, o objeto cai e você anota na hora o que estava na cabeça', 130, 112),
  // E22: the break loosens the fixation on a wrong reading
  fixacaoSolta: () => svg(
    R(108, 52, 10, 74, { strokeWidth: 1.4, ...HG }) + [[18, 84], [18, 104], [18, 124]].map(([x, y]) => arr([[x, y], [104, 104]], { stroke: C.red, strokeWidth: 1.3 })).join('')
    + arr([[34, 72], [58, 30], [112, 24], [150, 52], [166, 86]], { stroke: C.pen, strokeWidth: 1.7 }) + lbl(78, 18, 'depois da pausa', { size: 11, fill: C.pen })
    + bulb(178, 110, 0.8) + lbl(56, 144, 'fixação', { size: 12, fill: C.red }) + lbl(156, 144, 'outro jeito de ver', { size: 12, fill: C.pen }),
    'A pausa solta a fixação: em vez de bater sempre na mesma parede, você encontra outro caminho'),
  // E22 example: note, light break, reread only the passage; still stuck, sleep on it
  destraveExemplo: () => {
    let s = R(14, 18, 74, 46, { strokeWidth: 1.4, ...WHITE }) + R(40, 12, 22, 10, { strokeWidth: 1, ...HG }) + lbl(51, 38, 'travei:', { size: 12, fill: C.ink }) + lbl(51, 54, '"custo marginal"', { size: 11, fill: C.red });
    s += Pa('M114 36 L176 36 L170 62 L120 62 Z', { strokeWidth: 1.4, ...WHITE }) + Pa('M150 36 L150 18 L164 18 L164 26', { strokeWidth: 1.6 }) + E(134, 46, 22, 6, { strokeWidth: 1.1 }) + E(154, 50, 22, 6, { strokeWidth: 1.1 })
      + L(164, 30, 164, 34, { ...PEN, strokeWidth: 1.4 });
    s += bookO(240, 26, 66) + R(212, 38, 24, 8, { stroke: 'none', ...hatch(C.azul, 2.5) });
    s += bulb(318, 46, 0.95) + rays(318, 38, 18, 24, 5, -150, -30, { stroke: C.red, strokeWidth: 1.2 });
    s += arr([[92, 40], [110, 40]]) + arr([[180, 44], [202, 44]]) + arr([[276, 44], [298, 44]]) + dash(L(352, 14, 352, 120, { stroke: LG, strokeWidth: 1 }), '3 4') + moon(392, 34, 10);
    s += lbl(51, 90, '1. anote', { size: 12, fill: C.ink }) + lbl(51, 106, 'onde travou', { size: 12, fill: C.ink }) + lbl(145, 90, '2. louça', { size: 12, fill: C.ink }) + lbl(145, 106, '15 min', { size: 12, fill: GR })
      + lbl(240, 90, '3. releia', { size: 12, fill: C.ink }) + lbl(240, 106, 'só o trecho', { size: 12, fill: C.ink }) + lbl(318, 90, 'clareou', { size: 12, fill: C.pen })
      + lbl(388, 74, 'ainda não?', { size: 12, fill: C.red }) + lbl(388, 90, 'durma,', { size: 12, fill: C.ink }) + lbl(388, 106, 'releia', { size: 12, fill: C.ink }) + lbl(388, 120, 'de manhã', { size: 12, fill: C.ink });
    return svg(s, 'Destravar um trecho: anote onde travou, lave a louça por 15 minutos, releia só o trecho; se não clarear, durma e releia de manhã', 420, 126);
  },

  // E23: a new, distinct scent, not the soap you already use (narrow)
  cheiroNovo: () => svg(
    R(10, 38, 18, 40, { strokeWidth: 1.3, ...HG }) + R(14, 30, 10, 8, { strokeWidth: 1.2 }) + E(44, 72, 24, 12, { strokeWidth: 1.3, ...HG }) + cross(30, 22, 0.9)
    + L(65, 16, 65, 86, { stroke: LG, strokeWidth: 1 })
    + R(86, 44, 22, 34, { strokeWidth: 1.4, ...HR }) + R(92, 34, 10, 10, { strokeWidth: 1.2 }) + Cv([[94, 28], [90, 20], [96, 14]], { stroke: GR, strokeWidth: 1 }) + Cv([[102, 28], [106, 20], [100, 12]], { stroke: GR, strokeWidth: 1 }) + check(118, 24, 0.9)
    + lbl(30, 100, 'do dia a dia', { size: 10, fill: GR }) + lbl(97, 100, 'só do estudo', { size: 10, fill: C.pen }),
    'Escolha um cheiro novo, só do estudo, diferente do sabonete e do xampu de sempre', 130, 108),
  // E23: at least three days and nights in a row (narrow)
  tresNoites: () => {
    let s = '';
    [0, 1, 2].forEach(i => { const x = 24 + i * 41; s += sun(x, 18, 5) + moon(x, 48, 7) + R(x - 7, 66, 14, 11, { strokeWidth: 1.2, ...HR }) + L(x - 4, 66, x + 4, 66, { stroke: C.red, strokeWidth: 1.6 }) + lbl(x, 94, `dia ${i + 1}`, { size: 11, fill: C.ink }); });
    return svg(s + lbl(65, 110, 'seguidos, com o mesmo sachê', { size: 10, fill: C.pen }), 'Pelo menos três dias e noites seguidos com o mesmo cheiro', 130, 116);
  },
  // E23: smell takes a short path to the amygdala and hippocampus
  atalhoOlfato: () => svg(
    brain(92, 64, 118, { h: WHITE }) + Ci(90, 62, 14, { strokeWidth: 1.2, ...HB }) + Ci(114, 86, 12, SOLID(C.red))
    + bookC(170, 38, 22, 26) + lbl(182, 30, 'visão', { size: 11, fill: GR })
    + Ci(182, 90, 16, { ...RED, ...HR, strokeWidth: 1.3 }) + Cv([[178, 90], [182, 86], [186, 90]], { ...RED, strokeWidth: 1 }) + L(182, 98, 182, 114, { strokeWidth: 1.3 }) + lbl(182, 126, 'cheiro', { size: 11, fill: C.red })
    + arr([[172, 90], [122, 87]], { stroke: C.red, strokeWidth: 2.2 })
    + dash(Cv([[166, 50], [130, 52], [98, 60]], { stroke: C.graf, strokeWidth: 1.3 }) + arr([[84, 58], [58, 40], [44, 58], [70, 78], [106, 84]], { stroke: C.graf, strokeWidth: 1.3 }), '4 3')
    + lbl(92, 140, 'cheiro: caminho curto', { size: 13, fill: C.red }) + lbl(92, 154, 'visão e som dão a volta', { size: 12, fill: GR }),
    'O cheiro chega à amígdala e ao hipocampo por um caminho curto; visão e som dão a volta pelo tálamo', 200, 158),
  // E23 example: the same sachet while studying, at night and at review, three days
  cheiroExemplo: () => {
    const sache = (x, y) => R(x, y, 14, 12, { strokeWidth: 1.2, ...HR }) + L(x + 3, y, x + 11, y, { stroke: C.red, strokeWidth: 1.6 }) + Cv([[x + 5, y - 4], [x + 2, y - 10], [x + 6, y - 16]], { stroke: GR, strokeWidth: 1 });
    let s = L(14, 70, 112, 70, { strokeWidth: 1.6 }) + bookO(54, 36, 52) + sache(92, 58);
    s += bed(150, 74, 84, { zzz: false }) + R(240, 54, 16, 20, { strokeWidth: 1.3, ...HG }) + sache(241, 42) + moon(200, 22, 8);
    s += card(286, 30, 54, 36, { t: 'córtex = ?', size: 12 }) + sache(350, 56);
    s += arr([[116, 50], [140, 50]]) + arr([[262, 50], [280, 50]]);
    s += lbl(62, 96, 'estudo', { size: 13, fill: C.ink }) + lbl(62, 112, 'lista de termos', { size: 11, fill: GR }) + lbl(198, 96, 'noite no quarto', { size: 13, fill: C.ink }) + lbl(198, 112, 'o mesmo sachê', { size: 11, fill: GR })
      + lbl(318, 96, 'revisão', { size: 13, fill: C.ink }) + lbl(318, 112, 'o mesmo cheiro', { size: 11, fill: GR }) + lbl(396, 56, '× 3', { size: 18, fill: C.pen }) + lbl(396, 74, 'dias', { size: 12, fill: C.pen });
    return svg(s, 'O mesmo sachê no estudo da lista, no quarto à noite e na revisão, por três dias', 420, 120);
  },

  // nothing playing all night: continuous sound breaks sleep into pieces
  somNoite: () => svg(
    bed(10, 76, 104, { zzz: false }) + R(150, 26, 28, 42, { strokeWidth: 1.4, ...WHITE }) + Ci(164, 40, 14, { strokeWidth: 1.2 }) + Ci(164, 58, 9, { strokeWidth: 1.2 }) + L(164, 68, 164, 78, { strokeWidth: 1.3 })
    + [0, 1, 2].map(i => Cv([[140 - i * 10, 34], [136 - i * 10, 46], [140 - i * 10, 58]], { stroke: C.pen, strokeWidth: 1.2 })).join('') + lbl(116, 30, '♪', { size: 18, fill: C.pen }) + cross(184, 18, 1)
    + Pl([[14, 104], [30, 104], [32, 124], [48, 124], [50, 100], [54, 100], [56, 124], [72, 124], [74, 100], [78, 100], [80, 118], [100, 118], [102, 100], [106, 100], [108, 124], [124, 124], [126, 100], [130, 100], [132, 120], [150, 120], [152, 100], [156, 100], [158, 124], [186, 124]], { stroke: C.red, strokeWidth: 1.4 })
    + lbl(100, 146, 'som a noite toda: sono picado', { size: 12, fill: C.red }),
    'Som tocando a noite toda pica o sono em pedaços'),

  // chapter-end recap: one study day, from morning to night
  diaDeEstudo: () => {
    const xs = [46, 128, 210, 292, 374];
    let s = lbl(210, 16, 'um dia de estudo, do começo ao fim', { size: 15, fill: C.pen }) + arr([[10, 72], [412, 72]], { stroke: LG, strokeWidth: 1.3 }) + arr([[10, 166], [412, 166]], { stroke: LG, strokeWidth: 1.3 });
    s += sun(36, 46, 7) + qm(60, 52, 0.7, { stroke: C.pen });
    s += bookO(128, 34, 50);
    s += fig(196, 66, 0.55) + L(230, 66, 230, 50, { strokeWidth: 1.3 }) + Ci(230, 42, 18, { strokeWidth: 1.2, ...HG }) + dash(L(202, 38, 222, 40, { stroke: C.pen, strokeWidth: 1 }), '2 3');
    s += R(276, 40, 6, 26, { strokeWidth: 1.3, ...HG }) + R(276, 56, 34, 8, { strokeWidth: 1.3, ...HG }) + Ci(292, 46, 12, { strokeWidth: 1.3, ...WHITE }) + zzz(300, 40, 0.5);
    s += Ci(362, 56, 18, { strokeWidth: 1.3 }) + Ci(388, 56, 18, { strokeWidth: 1.3 }) + Pl([[362, 56], [372, 42], [388, 56]], { strokeWidth: 1.3 }) + L(372, 42, 384, 40, { strokeWidth: 1.3 });
    const top = [['lembre de ontem', 'E20'], ['leia e pare', 'cap. 7 a 9'], ['pausa sem tela', 'E18'], ['cochilo', 'E21'], ['exercício', 'E19']];
    top.forEach(([a, b], i) => { s += lbl(xs[i], 88, a, { size: 12, fill: C.ink }) + lbl(xs[i], 102, b, { size: 11, fill: GR }); });
    s += Pg([[30, 116], [46, 116], [50, 126], [26, 126]], { strokeWidth: 1.2, ...HR }) + bookC(28, 132, 24, 26);
    s += card(108, 128, 40, 26, { t: '?', size: 16 }) + cup(162, 156, 0.6);
    s += thought(214, 138, 56, 30) + lbl(214, 144, '1 2 3', { size: 13, fill: C.pen });
    s += bed(262, 160, 66, { zzz: false }) + moon(322, 126, 7);
    s += R(366, 140, 16, 14, { strokeWidth: 1.2, ...HR }) + L(370, 140, 378, 140, { stroke: C.red, strokeWidth: 1.6 }) + Cv([[372, 134], [368, 126], [374, 118]], { stroke: GR, strokeWidth: 1 });
    const bot = [['capítulo difícil', 'E20'], ['travou? pausa', 'E22'], ['3 a 5 ideias', 'E20'], ['dormir 7 h', 'E20'], ['cheiro', 'opcional, E23']];
    bot.forEach(([a, b], i) => { s += lbl(xs[i], 182, a, { size: 12, fill: C.ink }) + lbl(xs[i], 196, b, { size: 11, fill: GR }); });
    return svg(s, 'Um dia de estudo: lembrar de ontem, ler e parar, pausa sem tela, cochilo, exercício; à noite, capítulo difícil, destravar, 3 a 5 ideias, dormir 7 horas e, se quiser, o cheiro', 420, 204);
  },
  // E19 example: train hours after reading and you remember more; reading on the bike does not help
  depoisDurante: () => {
    const bike = (x, y) => Ci(x, y, 16, { strokeWidth: 1.3 }) + Ci(x + 26, y, 16, { strokeWidth: 1.3 }) + Pl([[x, y], [x + 10, y - 14], [x + 26, y]], { strokeWidth: 1.3 }) + L(x + 10, y - 14, x + 22, y - 16, { strokeWidth: 1.3 });
    let s = lbl(10, 34, 'depois:', { size: 13, fill: C.pen, anchor: 'start' }) + bookC(72, 12, 22, 28) + arr([[100, 28], [124, 28]], { stroke: C.graf }) + clock(142, 28, 24, -90, 60)
      + lbl(142, 54, 'algumas horas', { size: 10, fill: GR }) + arr([[160, 28], [182, 28]], { stroke: C.graf }) + bike(196, 34) + arr([[236, 28], [270, 28]], { stroke: C.graf })
      + lbl(253, 20, 'd = 0,33', { size: 10, fill: GR }) + lbl(330, 33, 'lembra mais', { size: 13, fill: C.pen }) + check(392, 28, 1.1);
    s += L(10, 66, 410, 66, { stroke: LG, strokeWidth: 1 });
    s += lbl(10, 92, 'durante:', { size: 13, fill: C.red, anchor: 'start' }) + bike(96, 96) + R(110, 66, 18, 14, { strokeWidth: 1.2, ...HB }) + L(116, 80, 112, 84, { strokeWidth: 1.2 })
      + arr([[140, 88], [270, 88]], { stroke: C.graf }) + lbl(205, 82, 'd ≈ 0', { size: 10, fill: GR }) + lbl(330, 93, 'não ajudou', { size: 13, fill: C.red }) + cross(392, 88, 1);
    return svg(s, 'Treinar algumas horas depois de ler ajudou a lembrar; ler pedalando não ajudou', 420, 106);
  },
  // ---------- chapter 12 ----------
  // Vicary: one frame flashed too fast to see, in the middle of the film
  pipocaFlash: () => {
    let s = R(6, 20, 188, 54, { strokeWidth: 1.4, ...HG });
    for (let i = 0; i < 6; i++) { const x = 12 + i * 31, hot = i === 3;
      s += R(x, 30, 26, 34, { strokeWidth: 1.2, ...WHITE, stroke: hot ? C.red : C.graf })
        + (hot ? lbl(x + 13, 45, 'coma', { size: 8, fill: C.red }) + lbl(x + 13, 56, 'pipoca', { size: 8, fill: C.red }) : Pl([[x + 3, 60], [x + 10, 46], [x + 15, 54], [x + 19, 48], [x + 24, 60]], { stroke: GR, strokeWidth: 1 })); }
    s += [50, 84, 118].map(x => Ci(x, 112, 22, { strokeWidth: 1.4, ...WHITE }) + Pa(`M${x - 16} 138 Q${x} 118 ${x + 16} 138`, { strokeWidth: 1.4 })).join('')
      + Pa('M146 104 L170 104 L166 136 L150 136 Z', { strokeWidth: 1.3, ...WHITE }) + [152, 158, 164].map(x => L(x, 106, x - 1, 134, { stroke: C.red, strokeWidth: 1.4 })).join('') + dots([[150, 100], [158, 97], [166, 100]], 7, '#E8D9C9')
      + lbl(100, 14, '1 quadro, rápido demais para ver', { size: 12, fill: C.ink });
    return svg(s, 'Uma frase piscada num único quadro do filme, rápido demais para alguém ver', 200, 146);
  },
  // the claim had no data, and nobody could repeat it
  vicaryReplica: () => svg(
    L(14, 112, 190, 112, { strokeWidth: 1.4 }) + dash(R(30, 34, 34, 78, { stroke: C.red, strokeWidth: 1.4 }), '5 4') + lbl(47, 26, '+57,5%', { size: 13, fill: C.red }) + qm(47, 76, 0.9)
    + R(110, 106, 18, 6, { strokeWidth: 1.2, ...HG }) + R(136, 108, 18, 4, { strokeWidth: 1.2, ...HG }) + R(162, 106, 18, 6, { strokeWidth: 1.2, ...HG }) + lbl(145, 94, '≈ 0', { size: 15, fill: C.ink })
    + lbl(47, 128, 'o anúncio', { size: 12, fill: C.red }) + lbl(47, 142, 'sem dados', { size: 11, fill: GR }) + lbl(145, 128, 'quem tentou', { size: 12, fill: C.ink }) + lbl(145, 142, 'repetir', { size: 12, fill: C.ink }),
    'O anúncio de 57,5% a mais nunca teve dados, e quem tentou repetir não achou nada', 200, 150),
  // Loftus: three true childhood stories and one false; a quarter "remembered" it
  shoppingFalso: () => {
    const cardAt = (x, inner, fake) => (fake ? dash(R(x, 16, 42, 46, { strokeWidth: 1.4, stroke: C.red }), '4 3') : R(x, 16, 42, 46, { strokeWidth: 1.4, ...WHITE })) + inner;
    let s = cardAt(8, Pg([[16, 40], [29, 28], [42, 40]], { strokeWidth: 1.2, ...HR }) + R(19, 40, 20, 14, { strokeWidth: 1.2 }), false) + check(46, 14, 0.6)
      + cardAt(56, Ci(66, 48, 12, { strokeWidth: 1.2 }) + Ci(86, 48, 12, { strokeWidth: 1.2 }) + Pl([[66, 48], [74, 38], [86, 48]], { strokeWidth: 1.2 }), false) + check(94, 14, 0.6)
      + cardAt(104, R(112, 40, 26, 14, { strokeWidth: 1.2, ...HB }) + L(125, 40, 125, 30, { stroke: C.red, strokeWidth: 1.4 }), false) + check(142, 14, 0.6)
      + cardAt(152, Ci(166, 32, 10, { strokeWidth: 1.2, ...WHITE }) + L(166, 37, 166, 52, { strokeWidth: 1.2 }) + L(163, 33, 162, 38, { ...PEN, strokeWidth: 1 }) + [24, 34, 44].map(y => L(176, y, 190, y, { stroke: GR, strokeWidth: 1 })).join(''), true)
      + lbl(173, 76, 'falsa', { size: 11, fill: C.red });
    s += arr([[166, 82], [154, 92]], { stroke: C.red, strokeWidth: 1.2 }) + thought(110, 106, 128, 34) + lbl(110, 104, 'e tinha uma senhora', { size: 11, fill: C.ink }) + lbl(110, 117, 'de casaco azul...', { size: 11, fill: C.ink })
      + lbl(100, 146, '1 em cada 4 passou a "lembrar"', { size: 12, fill: C.red });
    return svg(s, 'Três histórias verdadeiras da infância e uma falsa: um em cada quatro passou a lembrar da falsa, com detalhes', 200, 150);
  },
  // a suggestion under hypnosis comes back as a memory
  barulhoSugerido: () => svg(
    L(48, 10, 40, 46, { strokeWidth: 1.2 }) + Ci(39, 52, 12, { strokeWidth: 1.2, ...HB }) + Ci(48, 92, 28, { strokeWidth: 1.5, ...WHITE }) + L(40, 92, 46, 92, { strokeWidth: 1.2 }) + L(52, 92, 58, 92, { strokeWidth: 1.2 })
    + lbl(48, 128, 'sugestão:', { size: 11, fill: GR }) + lbl(48, 142, '"teve um barulho"', { size: 11, fill: C.ink })
    + L(100, 10, 100, 140, { stroke: LG, strokeWidth: 1 })
    + Ci(148, 100, 28, { strokeWidth: 1.5, ...WHITE }) + Ci(142, 98, 3, SOLID(C.ink)) + Ci(154, 98, 3, SOLID(C.ink)) + thought(158, 42, 72, 44)
    + Pg(Array.from({ length: 14 }, (_, i) => { const a = i * Math.PI / 7, r = i % 2 ? 9 : 19; return [160 + r * Math.cos(a), 40 + r * Math.sin(a)]; }), { stroke: C.red, strokeWidth: 1.2, ...HR }) + lbl(160, 45, 'BUM', { size: 10, fill: C.ink })
    + lbl(150, 128, 'depois:', { size: 11, fill: GR }) + lbl(150, 142, '"eu ouvi!"', { size: 11, fill: C.red }),
    'Uma sugestão feita sob hipnose voltou depois como lembrança de verdade'),
  // an hour of "subconscious" audio at night is an hour less of the sleep that files the day
  audioRoubaSono: () => {
    let s = moon(184, 30, 9) + lbl(14, 28, 'a noite', { size: 12, fill: C.ink, anchor: 'start' }) + R(14, 64, 172, 22, { strokeWidth: 1.3, ...HB });
    for (let h = 1; h < 8; h++) s += L(14 + h * 21.5, 64, 14 + h * 21.5, 86, { stroke: '#fff', strokeWidth: 1.4 });
    s += R(14, 64, 21.5, 22, { strokeWidth: 1, ...WHITE, stroke: C.red }) + cross(25, 75, 0.6)
      + Pa('M14 52 Q25 34 36 52', { strokeWidth: 1.6 }) + R(10, 48, 7, 11, { strokeWidth: 1.3, ...HG }) + R(33, 48, 7, 11, { strokeWidth: 1.3, ...HG })
      + lbl(46, 48, '1 h de áudio no fone', { size: 12, fill: C.red, anchor: 'start' })
      + lbl(100, 112, 'uma hora a menos do sono', { size: 12, fill: C.pen }) + lbl(100, 128, 'que arquiva o que você leu', { size: 12, fill: C.pen });
    return svg(s, 'Uma hora de áudio no fone à noite é uma hora a menos do sono que arquiva o que você leu', 200, 140);
  },
  // hypnosis raises certainty, not accuracy
  certezaSemAcerto: () => svg(
    L(14, 116, 190, 116, { strokeWidth: 1.4 }) + R(26, 66, 22, 50, { strokeWidth: 1.3, ...HB }) + R(58, 66, 22, 50, { strokeWidth: 1.3, ...HB }) + lbl(53, 56, '=', { size: 18, fill: C.ink })
    + R(116, 78, 22, 38, { strokeWidth: 1.3, ...HG }) + R(148, 20, 22, 96, { strokeWidth: 1.3, ...HR }) + arr([[127, 70], [140, 34]], { stroke: C.red, strokeWidth: 1.3 })
    + lbl(53, 134, 'acertos', { size: 13, fill: C.pen }) + lbl(143, 134, 'certeza', { size: 13, fill: C.red }) + lbl(100, 150, 'antes e depois da hipnose', { size: 11, fill: GR }),
    'Hipnose: os acertos ficam iguais e a certeza dispara', 200, 154),
  // a slogan pulls the opposite thoughts; a script says what to do
  sloganVsRoteiro: () => svg(
    speech(6, 14, 90, 28) + lbl(51, 33, '"eu absorvo tudo"', { size: 11, fill: C.ink }) + thought(34, 78, 48, 20) + lbl(34, 82, 'será?', { size: 11, fill: C.red })
    + thought(70, 104, 58, 20) + lbl(70, 108, 'nem lembro', { size: 11, fill: C.red }) + lbl(50, 140, 'slogan', { size: 13, fill: C.red })
    + L(102, 12, 102, 144, { stroke: LG, strokeWidth: 1 })
    + R(112, 14, 82, 98, { strokeWidth: 1.4, ...WHITE }) + [['1. objetivo', 36], ['2. ideia', 56], ['3. feche', 76], ['4. lembre', 96]].map(([t, y]) => lbl(120, y, t, { size: 12, fill: C.ink, anchor: 'start' }) + check(182, y - 5, 0.6)).join('')
    + lbl(153, 140, 'roteiro', { size: 13, fill: C.pen }),
    'Um slogan puxa os pensamentos contrários; um roteiro diz o que fazer passo a passo'),
  // a pacer pushes the eyes: more words per minute, fewer details
  marcapassoOlhos: () => {
    let s = [30, 46, 62].map(y => textLine(14, y, [24, 30, 18, 34, 22, 26], 6).svg).join('');
    s += Cv([[20, 24], [60, 8], [104, 24]], { ...PEN, strokeWidth: 1.3 }) + arr([[104, 24], [148, 8], [186, 22]], { strokeWidth: 1.3 })
      + Pa('M128 74 L150 72 Q156 72 156 76 Q156 80 150 80 L136 80 Q132 88 124 86 Z', { strokeWidth: 1.4, ...WHITE }) + [80, 86].map(y => L(96, y - 6, 118, y - 6, { stroke: GR, strokeWidth: 1 })).join('')
      + lbl(56, 104, 'palavras/min', { size: 12, fill: C.ink }) + arr([[56, 140], [56, 112]], { stroke: C.pen, strokeWidth: 2 })
      + lbl(146, 104, 'detalhes', { size: 12, fill: C.ink }) + arr([[146, 112], [146, 140]], { stroke: C.red, strokeWidth: 2 });
    return svg(s, 'Um marcapasso empurra os olhos: sobem as palavras por minuto e caem os detalhes', 200, 146);
  },

  // margin, promises table: speed against comprehension is a trade
  trocaVelComp: () => svg(
    L(14, 30, 116, 68, { strokeWidth: 2.4 }) + Pg([[65, 50], [52, 78], [78, 78]], { strokeWidth: 1.4, ...HG })
    + lbl(22, 22, 'ppm', { size: 15, fill: C.pen }) + arr([[40, 26], [40, 8]], { stroke: C.pen, strokeWidth: 1.6 }) + lbl(88, 96, 'entende', { size: 15, fill: C.red }) + arr([[118, 70], [118, 86]], { stroke: C.red, strokeWidth: 1.6 }),
    'Velocidade e compreensão são uma troca: uma sobe, a outra desce', 130, 100),
  // margin: going back is the brain checking
  voltaConfere: () => {
    const t = textLine(8, 66, [24, 16, 28, 20, 22], 5);
    return svg(t.svg + Cv([[t.xs[0], 58], [(t.xs[0] + t.xs[1]) / 2, 46], [t.xs[1], 58]], { ...PEN, strokeWidth: 1.3 }) + Cv([[t.xs[1], 58], [(t.xs[1] + t.xs[2]) / 2, 46], [t.xs[2], 58]], { ...PEN, strokeWidth: 1.3 })
      + Cv([[t.xs[2], 58], [(t.xs[2] + t.xs[3]) / 2, 46], [t.xs[3], 58]], { ...PEN, strokeWidth: 1.3 }) + arr([[t.xs[3], 74], [(t.xs[1] + t.xs[3]) / 2, 90], [t.xs[1], 76]], { stroke: C.red, strokeWidth: 1.5 })
      + lbl(65, 28, 'voltar é conferir', { size: 14, fill: C.red }), 'Voltar no texto é o cérebro conferindo', 130, 100);
  },
  // margin: Bionic Reading reads at the same speed
  bionicNegrito: () => svg(
    `<text x="8" y="34" font-family="Literata, Georgia, serif" font-size="16" fill="${C.ink}"><tspan font-weight="600">Le</tspan>itura <tspan font-weight="600">rá</tspan>pida</text>`
    + `<text x="8" y="66" font-family="Literata, Georgia, serif" font-size="16" fill="${C.ink}">Leitura rápida</text>` + lbl(124, 52, '=', { size: 20, fill: C.pen, anchor: 'end' })
    + lbl(65, 94, 'mesma velocidade', { size: 14, fill: C.pen }), 'Negrito no começo das palavras: mesma velocidade', 130, 100),
  // margin: "attention lasts 10 minutes" rests on one manuscript from 1978
  atencao1978: () => svg(
    R(10, 6, 110, 38, { strokeWidth: 1.5, ...WHITE, stroke: C.red }) + lbl(65, 31, 'atenção: 10 min', { size: 15, fill: C.red }) + L(65, 44, 65, 66, { strokeWidth: 1.2 })
    + R(54, 66, 22, 26, { strokeWidth: 1.3, ...WHITE }) + lbl(65, 84, '1978', { size: 10, fill: C.ink }) + lbl(65, 108, 'um manuscrito só', { size: 14, fill: GR }),
    'A ideia de que a atenção dura 10 minutos se apoia num único manuscrito de 1978', 130, 114),
  // margin, methods table: subliminal tapes with swapped labels
  rotulosTrocados: () => svg(
    lbl(65, 22, 'autoestima', { size: 15, fill: C.red }) + R(10, 34, 110, 52, { strokeWidth: 1.5, ...HG }) + R(18, 38, 94, 14, { strokeWidth: 1.2, ...WHITE })
    + lbl(65, 50, 'memória', { size: 13, fill: C.ink }) + L(38, 46, 92, 44, { stroke: C.red, strokeWidth: 1.6 }) + R(36, 58, 58, 22, { strokeWidth: 1.2, ...WHITE })
    + Ci(52, 69, 13, { strokeWidth: 1.2 }) + Ci(78, 69, 13, { strokeWidth: 1.2 }) + lbl(65, 106, 'rótulo trocado', { size: 14, fill: C.ink }),
    'Fitas subliminares com os rótulos trocados: as pessoas melhoraram no que dizia o rótulo', 130, 112),
  // margin: baroque at 60 beats, "1,000% faster" never repeated
  barroco60: () => svg(
    Pg([[22, 92], [70, 92], [58, 18], [34, 18]], { strokeWidth: 1.4, ...HG }) + L(46, 84, 60, 26, { strokeWidth: 1.8 }) + R(52, 40, 12, 8, { strokeWidth: 1.2, ...WHITE }) + lbl(46, 108, '60', { size: 14, fill: C.ink })
    + lbl(102, 44, '1.000%', { size: 15, fill: C.red }) + L(80, 40, 124, 36, { stroke: C.red, strokeWidth: 1.6 }) + lbl(102, 70, 'não se', { size: 13, fill: GR }) + lbl(102, 86, 'repetiu', { size: 13, fill: GR }),
    'Barroco a 60 batidas e a promessa de 1.000% mais rápido: não se repetiu', 130, 114),
  // margin: binaural beats "synchronized" in 5 of 14 studies
  binaural5de14: () => {
    let s = lbl(65, 18, '5 de 14 estudos', { size: 15, fill: C.pen });
    for (let i = 0; i < 14; i++) s += Ci(14 + (i % 7) * 17, 40 + Math.floor(i / 7) * 22, 12, i < 5 ? SOLID(C.pen) : { strokeWidth: 1.2, stroke: GR });
    return svg(s + lbl(65, 98, 'o resto, nada', { size: 14, fill: GR }), 'As batidas binaurais sincronizaram o cérebro em só 5 de 14 estudos', 130, 106);
  },
  // margin: flashing light glasses: risk of seizure
  luzPiscante: () => svg(
    Ci(34, 56, 30, { strokeWidth: 1.6, ...HB }) + Ci(72, 56, 30, { strokeWidth: 1.6, ...HB }) + Pa('M49 54 Q53 48 57 54', { strokeWidth: 1.4 }) + rays(53, 56, 30, 38, 7, -170, -10, { stroke: C.red, strokeWidth: 1.4 })
    + Pg([[110, 32], [126, 62], [94, 62]], { ...RED, strokeWidth: 1.8 }) + L(110, 42, 110, 52, { ...RED, strokeWidth: 2 }) + Ci(110, 57, 3, SOLID(C.red))
    + lbl(65, 98, 'risco de crise', { size: 15, fill: C.red }),
    'Óculos de luz piscante: sem evidência para estudar e com risco de crise convulsiva', 130, 106),

  // what helps is simple and cheap; the "frequency" headset is expensive and unproven
  simplesBarato: () => svg(
    L(8, 104, 96, 104, { strokeWidth: 1.5 }) + E(26, 102, 26, 6, { strokeWidth: 1.3 }) + Pl([[26, 100], [18, 62], [38, 42]], { strokeWidth: 1.6 })
    + Pg([[32, 36], [56, 30], [60, 46], [40, 52]], { strokeWidth: 1.3, ...HR }) + Pg([[42, 52], [60, 46], [86, 96], [54, 100]], { stroke: 'none', ...hatch('#F6D3CE', 4) }) + bookO(70, 80, 40) + check(84, 24, 1)
    + L(104, 10, 104, 140, { stroke: LG, strokeWidth: 1 })
    + Pa('M120 72 Q150 30 180 72', { strokeWidth: 1.7 }) + R(114, 66, 12, 22, { strokeWidth: 1.4, ...HG }) + R(174, 66, 12, 22, { strokeWidth: 1.4, ...HG })
    + wave(122, 102, 56, 4, 3, { stroke: C.pen, strokeWidth: 1.1 }) + Pg([[126, 18], [162, 18], [170, 28], [162, 38], [126, 38]], { strokeWidth: 1.3, ...WHITE }) + lbl(146, 33, 'R$ 497', { size: 11, fill: C.red }) + cross(184, 24, 0.9)
    + lbl(52, 128, 'simples e barato', { size: 12, fill: C.pen }) + lbl(150, 128, 'caro, sem prova', { size: 12, fill: C.red }),
    'O que ajuda é simples e barato: luz boa e silêncio; o fone de frequências é caro e sem prova', 200, 140),
  // margin, light table: about 500 lux on the desk
  lux500: () => svg(
    Pg([[44, 12], [86, 12], [96, 32], [34, 32]], { strokeWidth: 1.4, ...HR }) + L(65, 2, 65, 12, { strokeWidth: 1.2 })
    + Pg([[36, 32], [94, 32], [116, 82], [14, 82]], { stroke: 'none', ...hatch('#F6D3CE', 4) }) + bookO(65, 62, 50) + L(6, 86, 124, 86, { strokeWidth: 1.4 })
    + lbl(65, 104, '500 lux', { size: 15, fill: C.pen }), 'Cerca de 500 lux na mesa para ler', 130, 110),
  // margin: speech you understand fights reading for the same inner voice
  falaDisputa: () => svg(
    speech(4, 6, 50, 26) + lbl(29, 24, 'blá blá', { size: 12, fill: C.ink }) + bookO(98, 12, 44)
    + arr([[34, 44], [56, 62]], { stroke: C.red, strokeWidth: 1.5 }) + arr([[96, 44], [74, 62]], { stroke: C.pen, strokeWidth: 1.5 })
    + Pg([[50, 64], [80, 64], [70, 84], [60, 84]], { strokeWidth: 1.4, ...HG }) + lbl(65, 104, 'mesmo canal', { size: 14, fill: C.red }),
    'Uma fala que você entende disputa com a leitura o mesmo canal da voz interna', 130, 110),
  // the red lines: study at 60 to 70 dBA, never past 80 on average
  volume80: () => {
    const cx = 100, cy = 112, r = 74, ang = v => (180 + (v - 40) / 60 * 180) * Math.PI / 180, P = (v, rr = r) => [cx + rr * Math.cos(ang(v)), cy + rr * Math.sin(ang(v))];
    const wedge = (a, b, o) => Pg([[cx, cy], ...Array.from({ length: 7 }, (_, i) => P(a + (b - a) * i / 6))], o);
    let s = wedge(60, 70, { strokeWidth: 1, stroke: C.pen, ...HB }) + wedge(80, 100, { strokeWidth: 1, stroke: C.red, ...HR })
      + Cv(Array.from({ length: 13 }, (_, i) => P(40 + i * 5)), { strokeWidth: 1.6 });
    [40, 60, 70, 80, 100].forEach(v => { s += L(...P(v, r - 6), ...P(v, r + 2), { strokeWidth: 1.2 }) + lbl(...P(v, r + 12), String(v), { size: 11, fill: v === 80 ? C.red : C.ink }); });
    s += L(cx, cy, ...P(80, r - 16), { stroke: C.ink, strokeWidth: 2.4 }) + Ci(cx, cy, 8, SOLID(C.ink))
      + lbl(cx, cy + 22, 'estudo: 60 a 70 dBA', { size: 12, fill: C.pen }) + lbl(cx, cy + 38, '+3 dB = metade do tempo seguro', { size: 11, fill: C.red });
    return svg(s, 'Som de estudo entre 60 e 70 dBA; o limite médio é 80 dBA, e cada 3 dB a mais corta pela metade o tempo seguro', 200, 156);
  },
  // "95%" without source against about 43% of daily actions repeated as habits
  pizza95: () => {
    const pie = (cx, cy, r, from, to, o) => Pg([[cx, cy], ...Array.from({ length: 13 }, (_, i) => { const a = (from + (to - from) * i / 12) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; })], o);
    return svg(Ci(52, 62, 72, { strokeWidth: 1.4 }) + pie(52, 62, 36, -90, 252, { strokeWidth: 1, stroke: C.red, ...HR }) + cross(90, 24, 0.9)
      + Ci(148, 62, 72, { strokeWidth: 1.4, ...WHITE }) + pie(148, 62, 36, -90, 65, { strokeWidth: 1, stroke: C.pen, ...HB })
      + lbl(52, 118, '"95%"', { size: 15, fill: C.red }) + lbl(52, 134, 'sem fonte', { size: 11, fill: GR })
      + lbl(148, 118, '43%', { size: 15, fill: C.pen }) + lbl(148, 134, 'hábitos repetidos', { size: 11, fill: GR }),
      'Os cursos dizem 95% sem fonte; os estudos de diário acham cerca de 43% de ações repetidas por hábito', 200, 142);
  },
  // red flags pinned to the ad
  bandeirasVermelhas: () => {
    let s = R(8, 14, 70, 124, { strokeWidth: 1.5, ...WHITE }) + lbl(43, 42, '10×', { size: 22, fill: C.red }) + lbl(43, 60, 'mais rápido', { size: 10, fill: C.ink })
      + Ci(28, 84, 12, { strokeWidth: 1.2, ...WHITE }) + lbl(56, 88, '"mudou', { size: 9, fill: GR }) + lbl(56, 98, 'tudo!"', { size: 9, fill: GR })
      + R(20, 110, 46, 16, { strokeWidth: 1.3, ...HR }) + lbl(43, 122, 'só hoje', { size: 10, fill: C.ink });
    ['número mágico', '"sem esforço"', 'só depoimento', 'frequências', 'venda em escada'].forEach((t, i) => { const y = 30 + i * 24;
      s += flag(90, y + 6, 0.5) + lbl(102, y, t, { size: 12, fill: C.red, anchor: 'start' }); });
    return svg(s, 'Sinais de alerta num anúncio: número mágico, sem esforço, só depoimento, frequências e venda em escada', 200, 146);
  },
  // marketing exaggeration everyone gets, against a promise meant literally
  sloganLiteral: () => svg(
    Pg([[14, 40], [80, 40], [76, 116], [18, 116]], { strokeWidth: 1.5, ...WHITE }) + Pl([[14, 40], [22, 30], [72, 30], [80, 40]], { strokeWidth: 1.3 })
    + lbl(47, 66, 'Vitória', { size: 13, fill: C.red }) + lbl(47, 82, 'em cada', { size: 13, fill: C.red }) + lbl(47, 98, 'mordida!', { size: 13, fill: C.red }) + check(88, 26, 0.9)
    + lbl(47, 136, 'todo mundo entende', { size: 11, fill: GR })
    + R(112, 36, 74, 62, { strokeWidth: 1.5, ...WHITE }) + lbl(149, 60, '10× mais', { size: 13, fill: C.red }) + lbl(149, 76, 'rápido!', { size: 13, fill: C.red }) + lbl(149, 92, 'R$ 997', { size: 10, fill: C.ink }) + cross(186, 26, 0.9)
    + lbl(149, 120, 'pede que acredite', { size: 11, fill: C.ink }) + lbl(149, 134, 'ao pé da letra', { size: 11, fill: C.red }),
    'O slogan da hamburgueria é um exagero que todo mundo entende; o curso pede que você acredite ao pé da letra', 200, 144),
  // a start ritual and a sentence you believe: the calm, for free
  ritualInicio: () => svg(
    cup(30, 96, 1.4) + card(62, 30, 86, 50) + lbl(105, 52, 'vou ler 20 min', { size: 11, fill: C.ink }) + lbl(105, 68, 'e lembrar 3 ideias', { size: 11, fill: C.pen })
    + arr([[150, 56], [168, 56]]) + bookO(184, 44, 28) + lbl(100, 122, 'ritual de início', { size: 13, fill: C.pen }) + lbl(100, 138, 'de graça', { size: 12, fill: GR }),
    'Um ritual de início e uma frase em que você acredita: a calma, de graça', 200, 146),
  // chapter-end recap: before buying a "subconscious" course
  checklistCompra: () => {
    let s = lbl(210, 16, 'antes de comprar um curso de "subconsciente"', { size: 15, fill: C.pen }) + R(10, 28, 276, 140, { strokeWidth: 1.5, ...WHITE });
    ['tem estudo publicado, ou só depoimento?', 'promete número mágico (95%, 10×)?', 'diz "sem esforço" ou "dormindo"?', 'fala em frequências ou ondas alfa?', 'vende em escada, nível por nível?'].forEach((t, i) => { const y = 52 + i * 25;
      s += R(22, y - 12, 14, 14, { strokeWidth: 1.3 }) + lbl(46, y, t, { size: 13, fill: C.ink, anchor: 'start' }); });
    s += R(304, 40, 108, 82, { strokeWidth: 1.4, ...WHITE }) + R(304, 40, 108, 16, { strokeWidth: 1.3, ...HR });
    for (let d = 0; d < 14; d++) { const x = 310 + (d % 7) * 14.5, y = 62 + Math.floor(d / 7) * 26; s += R(x, y, 11, 20, { strokeWidth: 1, ...(d < 7 ? HB : WHITE), stroke: d < 7 ? C.pen : LG }); }
    s += lbl(358, 142, '7 dias para desistir', { size: 12, fill: C.pen }) + lbl(358, 158, 'e guarde os prints', { size: 12, fill: GR });
    return svg(s, 'Antes de comprar um curso: estudo publicado, número mágico, sem esforço, frequências, venda em escada; e 7 dias para desistir', 420, 172);
  },
  // worked example of the checklist: one made-up ad, each promise tied to the red flag it raises
  anuncioExemplo: () => {
    let s = R(10, 8, 198, 142, { strokeWidth: 1.5, ...WHITE }) + lbl(109, 25, 'curso "Mente Turbo"', { size: 14, fill: C.ink }) + L(18, 33, 200, 33, { stroke: LG, strokeWidth: 1 });
    const ad = ['"mudou minha vida!" (Ana, SP)', '95% do cérebro, 10× mais rápido', 'aprenda ouvindo enquanto dorme', 'áudio em ondas alfa', 'nível 1 → 2 → 3 (VIP)'];
    const fl = ['só depoimento', 'número mágico', 'sem esforço', 'frequências', 'venda em escada'];
    ad.forEach((t, i) => { const y = 54 + i * 21;
      s += lbl(20, y, t, { size: 12.5, fill: C.ink, anchor: 'start' });
      s += dash(L(212, y - 4, 236, y - 4, { stroke: LG, strokeWidth: 1 }), '1 3');
      s += R(242, y - 11, 13, 13, { strokeWidth: 1.2 }) + check(249, y - 5, 0.75, { ...RED, strokeWidth: 1.8 });
      s += lbl(263, y, fl[i], { size: 12.5, fill: GR, anchor: 'start' }); });
    s += Ci(381, 70, 46, { ...RED, strokeWidth: 1.6 }) + lbl(381, 77, '5/5', { size: 19, fill: C.red });
    s += lbl(381, 116, 'guarde o', { size: 13, fill: C.red }) + lbl(381, 131, 'dinheiro', { size: 13, fill: C.red });
    return svg(s, 'Exemplo: um anúncio de curso passado pelo checklist; depoimento, número mágico, dormindo, ondas alfa e venda em escada marcam 5 de 5 sinais', 420, 158);
  },
  // ---- chapter 13: habits ----
  // Hemingway: stop while it goes well, knowing what comes next; the night works on it; pick up there tomorrow
  paraNoMeio: () => {
    const bar = (x1, y, x2, o = {}) => L(x1, y, x2, y, { stroke: GR, strokeWidth: 1.7, roughness: 0.5, ...o });
    const sheet = (x, cont) => {
      let t = R(x, 26, 60, 84, { strokeWidth: 1.4, ...WHITE });
      [38, 48, 58, 68].forEach(y => t += bar(x + 7, y, x + 53));
      t += bar(x + 7, 78, x + 31);
      if (cont) t += bar(x + 33, 78, x + 53, PEN) + bar(x + 7, 88, x + 53, PEN) + bar(x + 7, 98, x + 40, PEN);
      return t;
    };
    let s = lbl(38, 17, 'hoje', { size: 13, fill: C.ink }) + sheet(8, false) + L(41, 70, 41, 85, { ...RED, strokeWidth: 2.1 }) + lbl(38, 101, 'pare aqui', { size: 12, fill: C.red });
    s += lbl(162, 17, 'amanhã', { size: 13, fill: C.ink }) + sheet(132, true);
    s += moon(100, 20, 9) + E(100, 54, 50, 30, { strokeWidth: 1.3, ...WHITE }) + gear(100, 54, 7);
    s += lbl(100, 84, 'trabalha', { size: 12, fill: C.pen }) + lbl(100, 96, 'sozinho', { size: 12, fill: C.pen });
    s += arr([[38, 116], [100, 136], [160, 116]], { strokeWidth: 1.3 });
    return svg(s, 'Pare no meio, sabendo o que vem: de noite o subconsciente trabalha no texto, e no dia seguinte você continua dali', 200, 144);
  },
  // the Ovsiankina verdict: an open task pulls you back, but is not remembered better
  voltarAmanha: () => {
    let s = '';
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) { if (r === 1 && c === 2) continue; s += R(10 + c * 24, 18 + r * 24, 24, 24, { strokeWidth: 1.3, ...((r + c) % 2 ? HB : WHITE) }); }
    s += dash(R(58, 42, 24, 24, { ...RED, strokeWidth: 1.4 }), '3 3') + qm(70, 54, 0.55);
    s += lbl(46, 86, 'ficou aberto', { size: 12, fill: GR });
    s += lbl(94, 30, 'vontade de voltar', { size: 12.5, fill: C.ink, anchor: 'start' }) + check(186, 24, 0.75);
    s += lbl(94, 58, 'lembrar mais', { size: 12.5, fill: C.ink, anchor: 'start' }) + cross(186, 53, 0.6);
    s += lbl(94, 86, 'pausa leve ajuda', { size: 12.5, fill: C.ink, anchor: 'start' }) + check(186, 80, 0.75);
    return svg(s, 'O que ficou aberto: dá vontade de voltar (sim), não faz lembrar mais (não), e a pausa leve ajuda (sim)', 200, 100);
  },
  // William James' automatism: the trigger fires the action, no decision in between
  gatilhoAcao: () => {
    let s = E(100, 24, 104, 28, { strokeWidth: 1.3, ...WHITE }) + lbl(100, 29, 'leio ou não leio?', { size: 12, fill: GR }) + L(60, 27, 140, 23, { ...RED, strokeWidth: 1.2 });
    s += cup(30, 98, 1.2) + lbl(30, 118, 'gatilho', { size: 13, fill: C.ink });
    s += arr([[54, 84], [118, 84]], { strokeWidth: 1.6 }) + lbl(86, 76, 'sem decidir', { size: 12, fill: C.pen });
    s += bookO(156, 66, 62) + lbl(156, 118, 'ação', { size: 13, fill: C.ink });
    s += lbl(100, 138, 'a atenção fica para o texto', { size: 12, fill: C.pen });
    return svg(s, 'O gatilho (o café) dispara a leitura sem decidir; a pergunta leio ou não leio some, e a atenção fica para o texto', 200, 146);
  },
  // missing one day vs missing two in a row
  doisSeguidos: () => {
    const row = (y, marks, lab, ok) => {
      let t = lbl(8, y - 7, lab, { size: 12, fill: GR, anchor: 'start' });
      marks.forEach((m, i) => { const x = 8 + i * 15.5;
        t += R(x, y, 13, 13, { strokeWidth: 1.1, stroke: m === 0 ? LG : C.graf });
        if (m === 1) t += check(x + 6, y + 7, 0.48, { strokeWidth: 1.6 });
        if (m === 2) t += cross(x + 6.5, y + 6.5, 0.42, { strokeWidth: 1.8 }); });
      return t + lbl(184, y + 11, ok ? 'segue' : 'cai', { size: 13.5, fill: ok ? C.pen : C.red });
    };
    const s = row(22, [1, 1, 1, 1, 2, 1, 1, 1, 1, 1], 'falhou 1 dia', true) + row(66, [1, 1, 1, 2, 2, 0, 0, 0, 0, 0], 'falhou 2 seguidos', false);
    return svg(s, 'Falhar um dia: o hábito segue. Falhar dois dias seguidos: o hábito cai', 200, 90);
  },
  // one habit per step, not fifteen at once
  umPorVez: () => {
    const rc = (cx, cy, w, h, a) => { const c = Math.cos(a), sn = Math.sin(a); return [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(([x, y]) => [cx + x * c - y * sn, cy + x * sn + y * c]); };
    let s = '';
    [[22, 84, 0.3], [40, 78, -0.4], [30, 96, -0.1], [50, 94, 0.5], [18, 106, -0.5], [42, 110, 0.2], [58, 108, -0.25], [34, 88, 0.8]].forEach(([x, y, a]) => s += Pg(rc(x, y, 24, 15, a), { strokeWidth: 1.2, ...WHITE }));
    s += cross(38, 96, 1.5) + lbl(38, 140, '15 de uma vez', { size: 12, fill: C.red });
    s += Pg([[80, 124], [80, 102], [109, 102], [109, 80], [138, 80], [138, 58], [167, 58], [167, 36], [196, 36], [196, 124]], { strokeWidth: 1.5, ...HB });
    ['H1', 'H2', 'H3'].forEach((t, i) => { const x = 83 + i * 29, y = 102 - i * 22; s += R(x, y - 15, 23, 13, { strokeWidth: 1.2, ...WHITE }) + lbl(x + 11.5, y - 5, t, { size: 11, fill: C.ink }); });
    s += dash(R(170, 21, 23, 13, { strokeWidth: 1.2, stroke: C.pen }), '3 2') + lbl(181.5, 31, '+1', { size: 11, fill: C.pen });
    s += lbl(140, 140, 'um a cada 2 a 4 semanas', { size: 12, fill: C.pen });
    return svg(s, 'Quinze hábitos de uma vez não sobem; um por degrau, um novo a cada duas a quatro semanas', 200, 148);
  },
  // H1: the when-then plan written down, plus the marked calendar
  quandoEntao: () => {
    let s = R(8, 8, 184, 86, { strokeWidth: 1.4, ...WHITE }) + L(8, 56, 192, 56, { stroke: LG, strokeWidth: 0.9 });
    s += lbl(17, 28, 'quando eu tomar o café,', { size: 13, fill: C.ink, anchor: 'start' }) + lbl(17, 47, 'vou ler 15 min na poltrona.', { size: 13, fill: C.ink, anchor: 'start' });
    s += lbl(17, 72, 'se eu pegar o celular,', { size: 12.5, fill: C.red, anchor: 'start' }) + lbl(17, 87, 'ele vai para outro cômodo.', { size: 12.5, fill: C.red, anchor: 'start' });
    [1, 1, 1, 1, 2, 1, 1].forEach((m, i) => { const x = 8 + i * 17; s += R(x, 104, 14, 14, { strokeWidth: 1.1 }) + (m === 1 ? check(x + 6.5, 111, 0.5, { strokeWidth: 1.6 }) : cross(x + 7, 111, 0.42, { strokeWidth: 1.8 })); });
    s += lbl(160, 116, 'marque os dias', { size: 12, fill: GR });
    return svg(s, 'O plano escrito: quando eu tomar o café, vou ler 15 minutos na poltrona; se pegar o celular, ele vai para outro cômodo; e os dias marcados', 200, 126);
  },
  // H2: seen from above, the book waits in one room, the phone sleeps in the other
  outroComodo: () => {
    let s = R(8, 12, 184, 102, { strokeWidth: 1.7, ...WHITE });
    s += L(110, 12, 110, 46, { strokeWidth: 1.7 }) + L(110, 76, 110, 114, { strokeWidth: 1.7 }) + Pa('M110 46 Q132 50 134 72', { stroke: LG, strokeWidth: 1 });
    s += R(28, 46, 42, 38, { strokeWidth: 1.4, ...HG }) + bookO(49, 52, 34);
    s += lbl(52, 104, 'livro aberto', { size: 12, fill: C.ink });
    s += phone(142, 36, 0.85);
    const bx = 176, by = 50; s += Pa(`M${bx - 8} ${by + 6} Q${bx - 8} ${by - 9} ${bx} ${by - 10} Q${bx + 8} ${by - 9} ${bx + 8} ${by + 6} L${bx + 10} ${by + 8} L${bx - 10} ${by + 8} Z`, { strokeWidth: 1.3 }) + L(bx - 11, by + 11, bx + 11, by - 13, { ...RED, strokeWidth: 1.8 });
    s += lbl(152, 104, 'celular, sem som', { size: 12, fill: GR });
    return svg(s, 'Vista de cima: o livro aberto espera num cômodo, e o celular fica no outro, sem som', 200, 122);
  },
  // H3: stop with a curious question, and write when you'll be back
  perguntaCuriosa: () => {
    let s = bookC(14, 42, 52, 66) + R(48, 22, 9, 26, { ...RED, ...HR, strokeWidth: 1.2 });
    s += dash(L(57, 26, 84, 30, { stroke: GR, strokeWidth: 1 }), '2 3');
    s += R(84, 12, 108, 66, { strokeWidth: 1.4, ...WHITE }) + lbl(138, 33, 'e o que ele fez', { size: 13, fill: C.pen }) + lbl(138, 49, 'depois?', { size: 13, fill: C.pen });
    s += lbl(138, 70, 'volto: amanhã, 7h', { size: 11.5, fill: C.ink });
    s += lbl(100, 128, 'parar com vontade de saber', { size: 12, fill: GR });
    return svg(s, 'Um marcador com uma pergunta curiosa e a hora da volta: parar com vontade de saber', 200, 136);
  },
  // H5: same theme, easiest to hardest; the same term keeps coming back until it is yours
  pilhaTema: () => {
    let s = lbl(100, 14, 'o mesmo tema', { size: 12.5, fill: C.pen }) + L(10, 126, 190, 126, { strokeWidth: 1.8 });
    s += R(22, 82, 22, 44, { strokeWidth: 1.4, ...HG }) + R(76, 72, 30, 54, { strokeWidth: 1.5, ...HB }) + R(138, 62, 42, 64, { strokeWidth: 1.6, ...HR });
    s += lbl(33, 142, 'fácil', { size: 12, fill: C.ink }) + lbl(91, 142, 'médio', { size: 12, fill: C.ink }) + lbl(159, 142, 'difícil', { size: 12, fill: C.ink });
    s += dash(R(12, 30, 42, 18, { stroke: GR, strokeWidth: 1.1 }), '2 2') + lbl(33, 43, 'termo?', { size: 12, fill: GR });
    s += R(70, 30, 42, 18, { strokeWidth: 1.2, ...WHITE }) + lbl(91, 43, 'termo', { size: 12, fill: C.ink });
    s += R(134, 30, 50, 18, { strokeWidth: 1.4, ...WHITE, stroke: C.pen }) + lbl(152, 43, 'termo', { size: 12, fill: C.pen }) + check(176, 38, 0.5, { strokeWidth: 1.6 });
    s += arr([[56, 39], [68, 39]], { strokeWidth: 1.2 }) + arr([[114, 39], [132, 39]], { strokeWidth: 1.2 });
    s += dash(L(33, 50, 33, 78, { stroke: LG, strokeWidth: 1 }) + L(91, 50, 91, 68, { stroke: LG, strokeWidth: 1 }) + L(159, 50, 159, 58, { stroke: LG, strokeWidth: 1 }), '2 3');
    return svg(s, 'Dois a quatro textos do mesmo tema, do mais fácil ao mais difícil: o mesmo termo volta em cada um até ficar seu', 200, 150);
  },
  // H7: first recall with the book closed, then open it and check
  lembrarDepoisOlhar: () => {
    let s = headP(26, 106, 0.6) + bookC(66, 78, 20, 28, { h: HG });
    s += E(80, 30, 46, 28, { strokeWidth: 1.3, ...WHITE }) + Ci(64, 50, 6, { strokeWidth: 1.1 }) + Ci(59, 56, 3.5, { strokeWidth: 1 }) + qm(80, 34, 0.55);
    s += arr([[98, 70], [106, 64], [114, 68]], { strokeWidth: 1.4 });
    s += bookO(156, 44, 70) + check(140, 63, 0.5, { strokeWidth: 1.7 }) + check(176, 58, 0.5, { strokeWidth: 1.7 }) + E(174, 75, 24, 9, { ...RED, strokeWidth: 1.3 });
    s += lbl(46, 126, '1. tentar lembrar', { size: 12.5, fill: C.pen }) + lbl(154, 126, '2. abrir e conferir', { size: 12.5, fill: C.ink });
    return svg(s, 'Primeiro tentar lembrar de livro fechado; depois abrir e conferir o que veio e o que faltou', 200, 134);
  },
  // H8: one line that ties the idea to your own life
  ondeUso: () => {
    let s = card(72, 54, 56, 30, { t: 'a ideia', size: 13 });
    s += R(12, 18, 40, 28, { strokeWidth: 1.4, ...HB }) + R(12, 12, 16, 7, { strokeWidth: 1.2 }) + lbl(32, 62, 'projeto', { size: 12, fill: C.ink });
    s += speech(150, 14, 40, 24) + lbl(170, 62, 'conversa', { size: 12, fill: C.ink });
    s += R(80, 104, 40, 26, { strokeWidth: 1.4, ...WHITE }) + Pg([[95, 110], [95, 124], [107, 117]], { ...RED, ...HR, strokeWidth: 1.2 }) + lbl(126, 122, 'vídeo', { size: 12, fill: C.ink, anchor: 'start' });
    s += dash(L(72, 62, 54, 44, { stroke: C.pen, strokeWidth: 1.2 }) + L(128, 62, 148, 44, { stroke: C.pen, strokeWidth: 1.2 }) + L(100, 84, 100, 103, { stroke: C.pen, strokeWidth: 1.2 }), '3 3');
    return svg(s, 'A ideia lida ligada a um projeto, uma conversa e um vídeo seus', 200, 138);
  },
  // H11: the hard chapter late in the day, ending 1 to 3 hours before bed
  dificilNoite: () => {
    const X = h => 14 + (h - 7) * 10.75;
    let s = sun(14, 20, 7) + moon(188, 16, 8) + L(X(7), 70, X(23), 70, { strokeWidth: 1.6 });
    [7, 12, 18, 23].forEach(h => s += L(X(h), 66, X(h), 74, { strokeWidth: 1.2 }) + lbl(X(h), 88, h + 'h', { size: 11, fill: GR }));
    s += R(X(8.5), 54, 30, 14, { strokeWidth: 1.2, ...HG }) + lbl(X(8.5) + 15, 48, 'fácil', { size: 12, fill: C.ink });
    s += R(X(17.4), 50, 38, 18, { ...RED, ...HR, strokeWidth: 1.4 }) + lbl(X(17.4) + 19, 44, 'difícil', { size: 12.5, fill: C.red });
    s += Pl([[X(21), 60], [X(21), 56], [X(23), 56], [X(23), 60]], { ...PEN, strokeWidth: 1.2 }) + lbl(X(22), 48, '1 a 3 h', { size: 11.5, fill: C.pen });
    s += bed(140, 136, 50, { zzz: false });
    return svg(s, 'Um dia de leitura: o fácil de manhã, o difícil no fim da tarde, terminando de 1 a 3 horas antes de deitar', 200, 142);
  },
  // H12: five minutes before lights out: book closed, 3 to 5 ideas, no screen
  tresIdeias: () => {
    let s = bookC(8, 34, 30, 42) + arr([[42, 56], [54, 56]], { strokeWidth: 1.3 });
    s += R(58, 18, 82, 70, { strokeWidth: 1.4, ...WHITE });
    [1, 2, 3].forEach(i => { const y = 18 + i * 18; s += lbl(66, y + 3, String(i), { size: 12, fill: C.pen }) + L(74, y, 132 - i * 7, y, { ...PEN, strokeWidth: 1.6, roughness: 0.5 }); });
    s += lbl(99, 104, '3 a 5 ideias', { size: 12.5, fill: C.pen });
    s += moon(172, 28, 10) + phone(160, 50, 0.62) + cross(167, 63, 1.1);
    s += lbl(170, 104, 'sem tela', { size: 12, fill: C.red });
    return svg(s, 'Antes de apagar a luz: livro fechado, 3 a 5 ideias num cartão, e nada de tela depois', 200, 112);
  },
  // H13: one week of nights inside the same window, weekend included
  mesmoHorario: () => {
    let s = dash(R(24, 22, 154, 16, { stroke: C.pen, strokeWidth: 1 }) + R(24, 102, 154, 16, { stroke: C.pen, strokeWidth: 1 }), '3 3');
    s += lbl(12, 34, '23h', { size: 11, fill: GR }) + lbl(12, 114, '7h', { size: 11, fill: GR });
    const j = [2, -3, 4, 0, -2, 3, -1];
    'STQQSSD'.split('').forEach((d, i) => { const x = 32 + i * 21; s += R(x, 30 + j[i], 14, 80 + (j[(i + 3) % 7] - j[i]) * 0.6, { strokeWidth: 1.2, ...HB }) + lbl(x + 7, 134, d, { size: 11.5, fill: i > 4 ? C.pen : GR }); });
    s += Pl([[137, 140], [137, 144], [170, 144], [170, 140]], { ...PEN, strokeWidth: 1.1 }) + lbl(124, 158, 'fim de semana também', { size: 12, fill: C.pen });
    return svg(s, 'Uma semana de sono: todas as noites dentro da mesma janela, de umas 23h às 7h, inclusive no fim de semana', 200, 164);
  },
  // H14: in the morning, recall yesterday before the phone and before the notes
  manhaLembrar: () => {
    let s = sun(18, 20, 7) + headP(28, 128, 0.62);
    s += E(118, 46, 92, 54, { strokeWidth: 1.3, ...WHITE }) + Ci(80, 80, 7, { strokeWidth: 1.1 }) + Ci(72, 90, 4, { strokeWidth: 1 });
    s += lbl(88, 36, 'ontem:', { size: 12, fill: GR, anchor: 'start' });
    [[46, 146], [56, 136], [66, 150]].forEach(([y, x2]) => s += L(92, y, x2, y, { ...PEN, strokeWidth: 1.7, roughness: 0.5 }));
    s += phone(158, 92, 0.6) + cross(165, 104, 1);
    s += lbl(166, 140, 'celular: depois', { size: 11.5, fill: GR });
    return svg(s, 'De manhã, antes do celular: o que eu lembro de ontem?', 200, 148);
  },
  // H15: the idea arrives off-hours; paper holds it, if the handwriting is legible
  papelSegura: () => {
    let s = Pg([[12, 54], [40, 48], [74, 56], [78, 84], [70, 108], [40, 112], [14, 104], [18, 80]], { strokeWidth: 1.3, ...WHITE });
    [66, 78, 90, 100].forEach((y, i) => s += Cv([[22, y], [30, y - 5], [38, y + 3], [46, y - 4], [54, y + 2], [64 - i * 4, y - 3]], { stroke: GR, strokeWidth: 1.2 }));
    s += qm(60, 36, 0.7) + lbl(45, 130, 'ilegível', { size: 12, fill: C.red });
    s += R(114, 44, 72, 72, { strokeWidth: 1.4, ...WHITE });
    [126, 140, 154, 168].forEach(x => s += Ci(x, 44, 6, { strokeWidth: 1 }));
    [62, 74, 86, 98].forEach((y, i) => s += L(122, y, 176 - (i % 2) * 14, y, { ...PEN, strokeWidth: 1.6, roughness: 0.5 }));
    s += check(180, 30, 0.7) + lbl(150, 132, 'legível', { size: 12, fill: C.pen });
    s += bulb(96, 32, 0.7) + arr([[98, 50], [104, 62], [112, 66]], { strokeWidth: 1.3 });
    return svg(s, 'A ideia chega fora de hora: anotada às pressas fica ilegível; num caderno à mão, com letra legível, ela fica', 200, 140);
  },
  // recap: a worked plan, new habits one at a time, the first one turning automatic around day 66
  planoTresMeses: () => {
    let s = lbl(210, 16, 'um exemplo: um hábito novo por vez', { size: 15, fill: C.pen });
    const x0 = 132, cw = 23, rows = [['os 3 do capítulo 14', 1], ['+ H1 gatilho fixo', 5], ['+ H5 vários livros', 9]];
    s += lbl(12, 40, 'semana', { size: 12, fill: GR, anchor: 'start' });
    for (let w = 1; w <= 12; w++) s += lbl(x0 + (w - 1) * cw + cw / 2, 40, String(w), { size: 11.5, fill: GR });
    const xa = x0 + 9 * cw;   // ~66 days falls in week 10: the line sits in the gap before it
    rows.forEach(([t, st], r) => { const y = 50 + r * 30;
      s += lbl(12, y + 16, t, { size: 13, fill: C.ink, anchor: 'start' });
      for (let w = 1; w <= 12; w++) { const x = x0 + (w - 1) * cw + 1;
        if (w < st) { s += dash(R(x, y, cw - 2, 22, { stroke: LG, strokeWidth: 1 }), '2 3'); continue; }
        s += R(x, y, cw - 2, 22, { strokeWidth: 1.1, ...(r === 0 && x > xa ? HB : WHITE) });
        s += w === st && r > 0 ? lbl(x + (cw - 2) / 2, y + 16, '+1', { size: 12, fill: C.red }) : check(x + 10, y + 11, 0.5, { strokeWidth: 1.6 }); } });
    s += dash(L(xa, 44, xa, 142, { ...RED, strokeWidth: 1.4 }), '4 3') + lbl(xa, 158, '~66 dias: o 1º já é automático', { size: 12, fill: C.red });
    s += Pl([[x0 + 1, 140], [x0 + 1, 144], [x0 + 4 * cw - 1, 144], [x0 + 4 * cw - 1, 140]], { ...PEN, strokeWidth: 1.1 }) + lbl(x0 + 2 * cw, 158, '4 semanas', { size: 12, fill: C.pen });
    return svg(s, 'Um exemplo de plano: os 3 hábitos do capítulo 14 desde a semana 1, mais um na semana 5 e outro na semana 9; perto do dia 66 o primeiro já é automático', 420, 166);
  },
  // H4: three questions, each with a guess; the answer jumps out of the page when it passes
  perguntasPalpite: () => {
    let s = R(8, 12, 86, 80, { strokeWidth: 1.4, ...WHITE });
    [1, 2, 3].forEach(i => { const y = 14 + i * 22; s += lbl(17, y, '?', { size: 15, fill: C.red }) + lbl(27, y, 'palpite:', { size: 11.5, fill: GR, anchor: 'start' }) + L(64, y + 1, 88, y + 1, { ...PEN, strokeWidth: 1.5, roughness: 0.5 }); });
    s += R(112, 12, 80, 104, { strokeWidth: 1.4, ...WHITE });
    [26, 38, 50, 62, 74, 86, 98].forEach((y, i) => s += i === 3 ? R(120, y - 4, 60, 8, { ...RED, ...HR, strokeWidth: 1 }) : L(120, y, 184 - (i % 3) * 8, y, { stroke: GR, strokeWidth: 1.6, roughness: 0.5 }));
    s += check(180, 47, 0.55, { strokeWidth: 1.7 }) + dash(Cv([[90, 58], [104, 66], [118, 62]], { ...PEN, strokeWidth: 1.2 }), '3 3');
    s += lbl(100, 136, 'a resposta salta da página', { size: 12, fill: C.pen });
    return svg(s, 'Três perguntas com palpite antes de ler; quando a resposta passa pela página, ela salta aos olhos', 200, 144);
  },
  // H6: five ways to read the same book; pick one before opening
  marchaEscolhida: () => {
    let s = '';
    const cx = i => 27 + i * 37;
    s += Ci(cx(0) - 3, 36, 18, { strokeWidth: 1.5 }) + L(cx(0) + 4, 43, cx(0) + 11, 51, { strokeWidth: 2 });
    s += bookO(cx(1), 32, 30, { lines: false }) + Pa(`M${cx(1) + 4} 33 Q${cx(1) + 10} 18 ${cx(1) + 16} 30`, { stroke: GR, strokeWidth: 1.1 }) + Pa(`M${cx(1) + 6} 33 Q${cx(1) + 14} 14 ${cx(1) + 20} 28`, { stroke: GR, strokeWidth: 1.1 });
    s += bookO(cx(2), 32, 30);
    s += bookO(cx(3), 32, 30) + L(cx(3) + 5, 54, cx(3) + 17, 38, { strokeWidth: 2.6 }) + L(cx(3) + 5, 54, cx(3) + 3, 58, { strokeWidth: 1.4 });
    s += R(cx(4) - 13, 30, 26, 18, { strokeWidth: 1.4, ...WHITE }) + Pa(`M${cx(4) + 16} 28 Q${cx(4) + 22} 14 ${cx(4)} 16`, { ...PEN, strokeWidth: 1.3 }) + head(cx(4), 16, Math.PI, { ...PEN, strokeWidth: 1.3, len: 6 });
    ['procurar', 'folhear', 'normal', 'estudar', 'decorar'].forEach((t, i) => s += lbl(cx(i), 78, t, { size: 11.5, fill: i === 3 ? C.pen : GR }));
    s += E(cx(3), 42, 40, 46, { ...PEN, strokeWidth: 1.5 });
    s += lbl(100, 104, 'escolha antes de abrir', { size: 12.5, fill: C.pen });
    return svg(s, 'Cinco jeitos de ler o mesmo livro: procurar, folhear, normal, estudar, decorar; escolha um antes de abrir', 200, 112);
  },
  // H9: block, screen-free pause on your feet, block
  blocoPausaBloco: () => {
    let s = R(8, 70, 62, 22, { strokeWidth: 1.4, ...HB }) + R(130, 70, 62, 22, { strokeWidth: 1.4, ...HB });
    s += lbl(39, 62, 'ler 25 min', { size: 12, fill: C.ink }) + lbl(161, 62, 'ler de novo', { size: 12, fill: C.ink });
    s += fig(100, 98, 0.6, 'walk') + phone(90, 8, 0.5) + cross(95.5, 18, 0.9) + lbl(110, 22, 'sem tela', { size: 11.5, fill: C.red, anchor: 'start' });
    s += lbl(100, 116, 'pausa: 5 a 10 min em pé', { size: 12, fill: C.pen });
    return svg(s, 'Entre um bloco de leitura e outro, uma pausa de 5 a 10 minutos em pé, sem tela', 200, 124);
  },
  // H10: move after reading, not during
  lerDepoisMover: () => {
    let s = bookO(30, 20, 44) + lbl(30, 62, 'ler', { size: 12.5, fill: C.ink });
    s += arr([[58, 36], [84, 36]], { strokeWidth: 1.5 }) + lbl(71, 28, 'depois', { size: 11.5, fill: C.pen });
    s += fig(108, 62, 0.75, 'walk') + lbl(128, 40, '20 a 35 min', { size: 12, fill: C.pen, anchor: 'start' });
    s += L(8, 76, 192, 76, { stroke: LG, strokeWidth: 0.9 });
    s += fig(56, 128, 0.6, 'read') + [100, 108, 116].map(y => L(30, y, 42, y, { stroke: GR, strokeWidth: 1.1 })).join('') + cross(84, 100, 1.1);
    s += lbl(140, 110, 'intenso durante:', { size: 12, fill: C.red }) + lbl(140, 124, 'não', { size: 12, fill: C.red });
    return svg(s, 'Primeiro ler, depois 20 a 35 minutos de caminhada; exercício intenso durante a leitura, não', 200, 134);
  },
  // worked example: the same when-then plan in three different days
  tresPlanos: () => {
    let s = lbl(210, 166, 'o mesmo plano, três rotinas', { size: 15, fill: C.pen });
    const cards = [['quando sentar no ônibus,', 'leio 10 páginas.', 'se estiver em pé,', 'leio 1 página.'],
      ['quando terminar o café,', 'leio 15 min na mesa.', 'se pegar o celular,', 'ele vai para a gaveta.'],
      ['quando fechar a barbearia,', 'leio 20 min no sofá.', 'se estiver cansado,', 'leio 1 página.']];
    cards.forEach((c, i) => { const x = 12 + i * 136, m = x + 63;
      s += R(x, 58, 126, 90, { strokeWidth: 1.4, ...WHITE }) + L(x, 104, x + 126, 104, { stroke: LG, strokeWidth: 0.9 });
      s += lbl(x + 7, 78, c[0], { size: 12, fill: C.ink, anchor: 'start' }) + lbl(x + 7, 95, c[1], { size: 12, fill: C.ink, anchor: 'start' });
      s += lbl(x + 7, 122, c[2], { size: 12, fill: C.red, anchor: 'start' }) + lbl(x + 7, 138, c[3], { size: 12, fill: C.red, anchor: 'start' });
      if (i === 0) s += R(m - 22, 28, 44, 20, { strokeWidth: 1.4, ...HB }) + [m - 16, m - 4, m + 8].map(wx => R(wx, 32, 9, 7, { strokeWidth: 1, ...WHITE })).join('') + Ci(m - 12, 50, 7, { strokeWidth: 1.3, ...WHITE }) + Ci(m + 12, 50, 7, { strokeWidth: 1.3, ...WHITE });
      if (i === 1) s += cup(m, 50, 1.05);
      if (i === 2) s += Ci(m - 9, 46, 10, { strokeWidth: 1.4 }) + Ci(m + 9, 46, 10, { strokeWidth: 1.4 }) + L(m - 5, 41, m + 10, 24, { strokeWidth: 1.6 }) + L(m + 5, 41, m - 10, 24, { strokeWidth: 1.6 });
    });
    return svg(s, 'O mesmo plano quando-então em três rotinas: no ônibus, depois do café e ao fechar a barbearia, cada um com o seu plano para o obstáculo', 420, 174);
  },
  // recall feels harder while you do it, and keeps more by the next day
  sensacaoVsDia: () => {
    const face = (x, y, happy) => Ci(x, y, 28, { strokeWidth: 1.5, ...WHITE }) + Ci(x - 5, y - 3, 2.6, SOLID(C.ink)) + Ci(x + 5, y - 3, 2.6, SOLID(C.ink))
      + (happy ? Pa(`M${x - 6} ${y + 4} Q${x} ${y + 10} ${x + 6} ${y + 4}`, { strokeWidth: 1.4 })
               : Pa(`M${x - 6} ${y + 7} Q${x - 3} ${y + 4} ${x} ${y + 7} Q${x + 3} ${y + 10} ${x + 6} ${y + 7}`, { strokeWidth: 1.4 }) + Pa(`M${x + 15} ${y - 10} Q${x + 12} ${y - 4} ${x + 15} ${y - 2} Q${x + 18} ${y - 4} ${x + 15} ${y - 10} Z`, { ...PEN, ...HB, strokeWidth: 1 }));
    let s = lbl(100, 14, 'reler', { size: 12.5, fill: C.ink }) + lbl(162, 14, 'lembrar', { size: 12.5, fill: C.pen });
    s += lbl(6, 46, 'durante', { size: 12, fill: GR, anchor: 'start' }) + lbl(6, 104, 'amanhã', { size: 12, fill: GR, anchor: 'start' });
    s += face(100, 40, true) + face(162, 40, false);
    s += jar(88, 74, 24, 42, 0.25) + jar(150, 74, 24, 42, 0.72);
    return svg(s, 'Durante a leitura, reler parece fácil e lembrar parece difícil; no dia seguinte, lembrar guardou bem mais', 200, 122);
  },
  // ---- chapter 14: one day, four weeks ----
  // Darwin's Sandwalk from above: a pile of flints at the curve, one knocked over per lap
  pedrasSilex: () => {
    let s = E(100, 66, 180, 100, { strokeWidth: 1.5, ...HG }) + E(100, 66, 124, 52, { strokeWidth: 1.4, ...WHITE });
    s += lbl(94, 62, '~400 m', { size: 12, fill: GR }) + lbl(94, 80, 'volta 2 de 5', { size: 12.5, fill: C.pen });
    [[171, 52], [180, 50], [175, 43]].forEach(([x, y]) => s += E(x, y, 10, 7, { strokeWidth: 1.2, ...SOLID('#8F8A84') }));
    [[168, 86], [180, 90]].forEach(([x, y]) => s += E(x, y, 11, 6, { strokeWidth: 1.2, ...SOLID('#8F8A84') }));
    s += arr([[188, 58], [194, 72], [186, 84]], { ...RED, strokeWidth: 1.3 });
    s += fig(64, 28, 0.34, 'walk');
    s += lbl(100, 136, 'uma pedra derrubada por volta', { size: 12, fill: C.pen });
    return svg(s, 'O caminho de areia de Darwin visto de cima: um monte de pedras na curva, e uma derrubada a cada volta, para contar sem parar de pensar', 200, 142);
  },
  // the same order every day, for decades
  rotinaDarwin: () => {
    const cols = [['trabalho', HB], ['caminhada', HG], ['cartas', HR], ['descanso', WHITE]];
    let s = '';
    cols.forEach(([t], i) => s += lbl(48 + i * 42, 22, t, { size: 11.5, fill: C.ink }));
    ['dia 1', 'dia 2', 'dia 3'].forEach((d, r) => { const y = 32 + r * 28;
      s += lbl(4, y + 14, d, { size: 11, fill: GR, anchor: 'start' });
      cols.forEach(([, h], i) => s += R(29 + i * 42, y, 38, 18, { strokeWidth: 1.2, ...h })); });
    s += lbl(112, 130, 'a mesma ordem, por décadas', { size: 12, fill: C.pen });
    return svg(s, 'Três dias de Darwin, todos na mesma ordem: trabalho, caminhada, cartas, descanso', 200, 136);
  },
  // the time moves, the order stays: a client squeezed in shifts the evening, not the sequence
  ordemNaoRelogio: () => {
    const step = (x, y, k) => { let t = Ci(x, y, 24, { strokeWidth: 1.4, ...WHITE });
      if (k === 0) t += qm(x, y + 1, 0.5);
      if (k === 1) t += R(x - 6, y - 7, 12, 14, { strokeWidth: 1.1, ...HB });
      if (k === 2) t += E(x, y - 1, 15, 10, { strokeWidth: 1.1 }) + Ci(x - 5, y + 7, 3, { strokeWidth: 0.9 });
      if (k === 3) t += moon(x, y, 6);
      return t; };
    let s = lbl(4, 38, 'seg', { size: 11.5, fill: GR, anchor: 'start' }) + lbl(4, 88, 'ter', { size: 11.5, fill: GR, anchor: 'start' });
    const a = [44, 84, 124, 164], b = [82, 114, 146, 180];
    a.forEach((x, k) => s += step(x, 34, k)); b.forEach((x, k) => s += step(x, 84, k));
    s += R(26, 74, 36, 20, { ...RED, ...HR, strokeWidth: 1.2 }) + lbl(44, 106, 'encaixe', { size: 11, fill: C.red });
    a.forEach((x, k) => s += dash(L(x, 47, b[k], 71, { stroke: LG, strokeWidth: 1 }), '2 3'));
    s += lbl(100, 128, 'a hora muda; a ordem fica', { size: 12.5, fill: C.pen });
    return svg(s, 'Segunda e terça: perguntar, ler, lembrar, dormir; na terça um encaixe empurra tudo, mas a ordem é a mesma', 200, 134);
  },
  // the three first steps sit where cost is low and evidence is strong
  custoBeneficio: () => {
    let s = Pl([[30, 12], [30, 112], [192, 112]], { strokeWidth: 1.5 }) + head(30, 12, -Math.PI / 2, { strokeWidth: 1.4 }) + head(192, 112, 0, { strokeWidth: 1.4 });
    s += lbl(36, 16, 'evidência', { size: 11.5, fill: GR, anchor: 'start' }) + lbl(190, 128, 'custo (minutos)', { size: 11.5, fill: GR, anchor: 'end' });
    [[96, 88], [120, 66], [152, 44], [170, 96], [136, 100], [86, 104], [112, 92]].forEach(([x, y]) => s += Ci(x, y, 7, SOLID('#B5B0AA')));
    [[50, 38, '1'], [66, 48, '2'], [46, 58, '3']].forEach(([x, y, t]) => s += Ci(x, y, 15, { ...PEN, strokeWidth: 1.4, ...WHITE }) + lbl(x, y + 4.5, t, { size: 11, fill: C.pen }));
    s += dash(E(54, 48, 46, 42, { ...PEN, strokeWidth: 1.1 }), '3 3') + lbl(84, 30, 'comece aqui', { size: 12, fill: C.pen, anchor: 'start' });
    return svg(s, 'Custo e evidência: as três primeiras coisas ficam onde custa pouco e a evidência é forte', 200, 134);
  },
  // 7h30: recall first, then check the notes and restudy only the gaps
  lacunas: () => {
    let s = R(8, 12, 70, 84, { strokeWidth: 1.4, ...WHITE });
    [26, 38, 50, 62, 74, 86].forEach((y, i) => s += i === 2 || i === 4 ? dash(L(16, y, 62, y, { ...RED, strokeWidth: 1.4 }), '3 3') : L(16, y, 70 - (i % 2) * 10, y, { ...PEN, strokeWidth: 1.6, roughness: 0.5 }));
    s += arr([[84, 54], [104, 54]], { strokeWidth: 1.4 });
    s += R(112, 12, 80, 84, { strokeWidth: 1.4, ...WHITE });
    [26, 38, 50, 62, 74, 86].forEach((y, i) => s += i === 2 || i === 4 ? R(118, y - 4, 66, 8, { ...RED, ...HR, strokeWidth: 1 }) : L(120, y, 184 - (i % 2) * 10, y, { stroke: GR, strokeWidth: 1.5, roughness: 0.5 }));
    s += lbl(43, 112, 'de memória', { size: 12, fill: C.pen }) + lbl(152, 112, 'reestude só isto', { size: 12, fill: C.red });
    return svg(s, 'Primeiro lembrar de memória, com duas lacunas; depois abrir as anotações e reestudar só as lacunas', 200, 120);
  },
  // the last coffee: at 2 pm it has mostly gone by 11 pm; at 6 pm it is still there
  cafeMeiaVida: () => {
    const X = t => 20 + (t - 8) * 10.6, Y = v => 100 - 68 * v;
    const curve = t0 => { const pts = [[X(t0), Y(0)], [X(t0 + 0.8), Y(1)]]; for (let t = t0 + 2; t <= 24.01; t += 1.5) pts.push([X(t), Y(Math.exp(-0.1386 * (t - t0 - 0.8)))]); return pts; };
    let s = Pl([[20, 100], [192, 100]], { strokeWidth: 1.4 }) + lbl(22, 18, 'cafeína', { size: 11.5, fill: GR, anchor: 'start' });
    s += Cv(curve(14), { ...PEN, strokeWidth: 1.9 }) + Cv(curve(18), { ...RED, strokeWidth: 1.9 });
    s += dash(L(X(23), 14, X(23), 100, { stroke: C.ink, strokeWidth: 1.1 }), '3 3') + moon(X(23) + 10, 18, 6);
    [[8, '8h'], [14, '14h'], [18, '18h'], [23, '23h']].forEach(([t, l]) => s += lbl(X(t), 114, l, { size: 11, fill: GR }));
    s += lbl(X(14) - 3, 52, 'café às 14h', { size: 11.5, fill: C.pen, anchor: 'end' }) + lbl(X(18.8) + 6, 30, 'às 18h', { size: 11.5, fill: C.red, anchor: 'start' });
    return svg(s, 'Cafeína no sangue: o café das 14h já caiu bastante às 23h; o das 18h ainda está alto na hora de deitar', 200, 120);
  },
  // 20h: one study session drawn to scale
  sessao20h: () => {
    const X = m => 8 + m * 184 / 70;
    let s = R(X(0), 34, X(5) - X(0), 20, { ...RED, ...HR, strokeWidth: 1.2 }) + R(X(5), 34, X(50) - X(5), 20, { strokeWidth: 1.4, ...HB });
    s += R(X(50), 34, X(60) - X(50), 20, { strokeWidth: 1.2, ...WHITE }) + R(X(60), 34, X(70) - X(60), 20, { strokeWidth: 1.2, ...HG });
    [18, 32, 47].forEach(m => s += L(X(m), 28, X(m), 60, { ...RED, strokeWidth: 1.8 }));
    s += lbl(X(2.5), 24, '5', { size: 11.5, fill: C.ink }) + lbl(X(27.5) - 14, 22, '45 min de leitura', { size: 12, fill: C.ink });
    s += lbl(X(55), 24, '10', { size: 11.5, fill: C.ink }) + lbl(X(65), 24, '10', { size: 11.5, fill: C.ink });
    s += lbl(4, 74, 'perguntas', { size: 11, fill: C.red, anchor: 'start' }) + lbl(X(32), 74, 'paradas de 1 min', { size: 11, fill: C.red });
    s += lbl(X(55), 74, 'despejo', { size: 11, fill: C.ink }) + lbl(X(65), 88, 'pausa', { size: 11, fill: GR });
    return svg(s, 'A sessão das 20h em escala: 5 minutos de perguntas, 45 de leitura com paradas de 1 minuto, 10 de despejo e 10 de pausa', 200, 94);
  },
  // where the gain shows: in your language, fewer rereads and more memory; in English, speed too
  ganhoOndeAparece: () => {
    let s = lbl(74, 14, 'port.', { size: 12, fill: C.ink }) + lbl(110, 14, 'inglês', { size: 12, fill: C.ink });
    const up = (x, y) => arr([[x, y + 9], [x, y - 9]], { strokeWidth: 1.8 }), down = (x, y) => arr([[x, y - 9], [x, y + 9]], { ...RED, strokeWidth: 1.8 });
    [['velocidade', 38], ['releituras', 64], ['lembrança', 90]].forEach(([t, y]) => s += lbl(4, y + 4, t, { size: 12, fill: GR, anchor: 'start' }));
    s += lbl(74, 44, '≈', { size: 20, fill: GR }) + up(110, 38) + down(74, 64) + down(110, 64) + up(74, 90) + up(110, 90);
    return svg(s, 'Onde o ganho aparece: no português a velocidade quase não muda, as releituras caem e a lembrança sobe; no inglês a velocidade também sobe', 130, 104);
  },
  // four weeks as layers: each one sits on top of the ones before
  quatroCamadas: () => {
    const L4 = [['1 a base', HB], ['2 durante', HG], ['3 depois e noite', HR], ['4 a medida', WHITE]];
    let s = '';
    L4.forEach(([t, h], i) => { const y = 112 - i * 24, x = 14 + i * 7, w = 100 - i * 14;
      s += R(x, y - 22, w, 22, { strokeWidth: 1.4, ...h }) + lbl(124, y - 6, t, { size: 12, fill: C.ink, anchor: 'start' }); });
    s += arr([[8, 108], [8, 30]], { strokeWidth: 1.3 });
    s += lbl(100, 132, 'uma camada por semana', { size: 12, fill: C.pen });
    return svg(s, 'Quatro semanas como camadas: a base, durante a leitura, depois e à noite, e a medida, cada uma em cima das anteriores', 200, 138);
  },
  // worked example of the baseline: words / minutes, then next-day recall, then the effective rate
  linhaBaseExemplo: () => {
    let s = bookC(18, 26, 36, 50) + lbl(36, 96, '2.000 palavras', { size: 12, fill: C.ink });
    s += clock(108, 50, 40, -90, 120) + lbl(108, 96, '8 min', { size: 12, fill: C.ink });
    s += lbl(72, 118, '2.000 ÷ 8 = 250 ppm', { size: 13, fill: C.pen });
    s += arr([[142, 56], [160, 56]], { strokeWidth: 1.5 });
    s += moon(176, 22, 8) + lbl(190, 26, 'no dia seguinte, sem olhar:', { size: 11.5, fill: GR, anchor: 'start' });
    [40, 52, 64, 76, 88].forEach((y, i) => s += lbl(176, y + 4, String(i + 1), { size: 11, fill: GR }) + L(186, y, 262 - (i % 2) * 14, y, { stroke: GR, strokeWidth: 1.5, roughness: 0.5 }) + (i === 3 ? cross(276, y, 0.45, { strokeWidth: 1.8 }) : check(275, y, 0.5, { strokeWidth: 1.7 })));
    s += lbl(228, 118, '4 de 5 = 80%', { size: 13, fill: C.pen });
    s += arr([[292, 56], [310, 56]], { strokeWidth: 1.5 });
    s += E(364, 58, 96, 62, { ...PEN, strokeWidth: 1.6 }) + lbl(364, 54, '250 × 80%', { size: 14, fill: C.ink }) + lbl(364, 76, '= 200', { size: 18, fill: C.pen });
    s += lbl(364, 118, 'taxa efetiva', { size: 13, fill: C.pen });
    return svg(s, 'Exemplo da linha de base: 2.000 palavras em 8 minutos dão 250 ppm; no dia seguinte, 4 de 5 perguntas certas dão 80%; 250 vezes 80% dá uma taxa efetiva de 200', 420, 126);
  },
  // faster and forgetting: the effective rate drops
  rapidoCai: () => {
    let s = L(14, 118, 190, 118, { strokeWidth: 1.4 });
    s += R(40, 58, 34, 60, { strokeWidth: 1.4, ...WHITE }) + R(40, 70, 34, 48, { strokeWidth: 1, ...HB }) + lbl(57, 52, '250 ppm', { size: 11.5, fill: GR }) + lbl(80, 80, '200', { size: 14, fill: C.pen, anchor: 'start' });
    s += R(120, 22, 34, 96, { strokeWidth: 1.4, ...WHITE }) + R(120, 80, 34, 38, { strokeWidth: 1, ...HR }) + lbl(137, 16, '400 ppm', { size: 11.5, fill: GR }) + lbl(160, 96, '160', { size: 14, fill: C.red, anchor: 'start' });
    s += arr([[104, 74], [116, 88]], { ...RED, strokeWidth: 1.4 });
    s += lbl(57, 134, 'lembra 80%', { size: 11.5, fill: C.pen }) + lbl(137, 134, 'lembra 40%', { size: 11.5, fill: C.red });
    return svg(s, 'Ler a 250 ppm e lembrar 80% dá 200; ler a 400 ppm e lembrar 40% dá 160: mais rápido e lembrando menos, a taxa cai', 200, 140);
  },
  // the closing test: 3 of 8 today is a start, and it goes up
  oitoIdeias: () => {
    let s = lbl(8, 18, 'hoje: 3 de 8', { size: 12, fill: GR, anchor: 'start' }) + lbl(8, 62, 'depois: sobe', { size: 12, fill: C.pen, anchor: 'start' });
    for (let i = 0; i < 8; i++) { const x = 8 + i * 22;
      s += R(x, 24, 18, 18, { strokeWidth: 1.2 }) + (i < 3 ? check(x + 8, 33, 0.55, { strokeWidth: 1.7 }) : '');
      s += R(x, 68, 18, 18, { strokeWidth: 1.2 }) + (i < 6 ? check(x + 8, 77, 0.55, { strokeWidth: 1.7 }) : ''); }
    return svg(s, 'As oito ideias: hoje você lembra de 3, e o número sobe', 200, 94);
  },
  // a used book versus a clean one on the shelf
  livroUsado: () => {
    let s = L(6, 100, 76, 100, { strokeWidth: 1.8 }) + bookC(18, 44, 26, 56) + bookC(46, 52, 16, 48, { h: HG }) + cross(62, 30, 1);
    s += lbl(40, 120, 'limpo na estante', { size: 11.5, fill: C.red });
    s += bookO(140, 40, 100) + Pg([[190, 42], [176, 42], [190, 56]], { strokeWidth: 1.2, ...HG }) + R(150, 26, 9, 14, { ...RED, ...HR, strokeWidth: 1 });
    s += L(98, 58, 128, 58, { ...RED, strokeWidth: 1.4 }) + Cv([[96, 70], [104, 66], [110, 72], [118, 66], [124, 72]], { ...PEN, strokeWidth: 1.3 }) + Cv([[156, 74], [166, 68], [172, 76], [182, 70]], { ...PEN, strokeWidth: 1.3 });
    s += lbl(140, 120, 'rabiscado e dobrado', { size: 11.5, fill: C.pen });
    return svg(s, 'Um livro limpo na estante, riscado, e um livro aberto com pontas dobradas, marcador e rabiscos na margem', 200, 128);
  },
  // printable pages, small: the effective rate over the month
  taxaSobe: () => {
    let s = Pl([[16, 10], [16, 86], [124, 86]], { strokeWidth: 1.4 });
    s += Cv([[24, 70], [52, 62], [82, 50], [114, 34]], { ...PEN, strokeWidth: 2 }) + dots([[24, 70], [114, 34]], 6, C.pen);
    s += lbl(24, 104, 'sem. 1', { size: 13, fill: GR }) + lbl(112, 104, 'sem. 4', { size: 13, fill: GR }) + lbl(64, 24, 'taxa efetiva', { size: 13, fill: C.pen });
    return svg(s, 'A taxa efetiva medida na semana 1 e na semana 4', 130, 112);
  },
  soInstalados: () => {
    let s = '';
    [0, 1, 2, 3, 4].forEach(i => { const y = 12 + i * 15, on = i < 3;
      s += on ? R(8, y - 6, 11, 11, { strokeWidth: 1.2 }) + check(13, y - 1, 0.45, { strokeWidth: 1.7 }) + L(26, y, 118 - (i % 2) * 18, y, { stroke: C.ink, strokeWidth: 1.6, roughness: 0.5 })
              : dash(R(8, y - 6, 11, 11, { stroke: LG, strokeWidth: 1 }), '2 2') + L(26, y, 110 - (i % 2) * 18, y, { stroke: LG, strokeWidth: 1.4, roughness: 0.5 }); });
    s += lbl(164, 34, 'só o que', { size: 13, fill: C.pen }) + lbl(164, 50, 'já instalou', { size: 13, fill: C.pen }) + lbl(164, 76, 'o resto: depois', { size: 11.5, fill: GR });
    return svg(s, 'Marque só os hábitos já instalados; os outros ficam para depois', 200, 84);
  },
  fichaPorCapitulo: () => {
    let s = '';
    [['cap. 2', 30, 6], ['cap. 5', 56, 24], ['cap. 9', 82, 42]].forEach(([t, x, y], i) => s += R(x, y, 88, 56, { strokeWidth: 1.4, ...WHITE }) + lbl(x + 24, y + 14, t, { size: 13, fill: C.pen })
      + (i === 2 ? [28, 38, 48].map(v => L(x + 8, y + v, x + 80 - (v % 20), y + v, { stroke: GR, strokeWidth: 1.3 })).join('') : ''));
    return svg(s, 'Uma ficha por capítulo importante', 200, 104);
  },
  // a yes/no question you can pass by recognition, and one that makes you search
  perguntaBoa: () => {
    let s = R(8, 6, 160, 30, { strokeWidth: 1.4, ...WHITE }) + lbl(16, 26, 'Darwin caminhava? (sim ou não)', { size: 12, fill: GR, anchor: 'start' }) + cross(184, 21, 0.9);
    s += R(8, 44, 160, 46, { strokeWidth: 1.5, ...WHITE, stroke: C.pen }) + lbl(16, 63, 'Por que Darwin contava', { size: 12.5, fill: C.ink, anchor: 'start' }) + lbl(16, 80, 'as voltas com pedras?', { size: 12.5, fill: C.ink, anchor: 'start' }) + check(184, 67, 0.9);
    s += lbl(88, 108, 'a boa obriga a buscar', { size: 12, fill: C.pen });
    return svg(s, 'Uma pergunta de sim ou não, que dá para acertar só reconhecendo, e uma de por quê, que obriga a buscar a resposta', 200, 114);
  },
  // review gaps that grow: for a month and for a year
  calendarioRevisoes: () => {
    const X = d => 44 + Math.sqrt(d) * 26;
    let s = L(X(0), 92, X(32), 92, { strokeWidth: 1.4 });
    [[0, 'dia 0'], [1, '1'], [5, '5'], [28, '28']].forEach(([d, t]) => s += L(X(d), 88, X(d), 96, { strokeWidth: 1.1 }) + lbl(X(d), 108, t, { size: 11, fill: GR }));
    const row = (y, days, c) => { let t = ''; days.forEach((d, i) => { t += Ci(X(d), y, 8, { stroke: c, strokeWidth: 1.5, ...WHITE }); if (i) t += Pa(`M${X(days[i - 1]) + 3} ${y - 5} Q${(X(days[i - 1]) + X(d)) / 2} ${y - 10 - i * 5} ${X(d) - 3} ${y - 5}`, { stroke: c, strokeWidth: 1.3 }); }); return t; };
    s += lbl(4, 40, '1 mês', { size: 11.5, fill: C.ink, anchor: 'start' }) + row(36, [0, 1, 5], C.pen);
    s += lbl(4, 74, '1 ano', { size: 11.5, fill: C.ink, anchor: 'start' }) + row(70, [0, 1, 5, 28], C.red);
    s += lbl(110, 132, 'os intervalos crescem', { size: 12, fill: C.pen });
    return svg(s, 'Revisões com intervalos que crescem: para um mês, no mesmo dia, no dia seguinte e uns 5 dias depois; para um ano, mais uma de 3 a 5 semanas depois', 200, 138);
  },
  // the three printable sheets working together: questions at night, answers in the morning, the score in the log
  tresFolhas: () => {
    const sheet = x => R(x, 40, 96, 62, { strokeWidth: 1.4, ...WHITE }) + L(x, 48, x + 96, 48, { ...RED, strokeWidth: 1 });
    let s = moon(70, 20, 10) + sheet(22);
    ['1. o que é…?', '2. por quê…?', '3. e se…?'].forEach((t, i) => s += lbl(30, 64 + i * 14, t, { size: 11.5, fill: C.ink, anchor: 'start' }));
    s += lbl(70, 124, 'à noite: 3 perguntas', { size: 12.5, fill: C.pen }) + lbl(70, 140, 'na ficha do capítulo', { size: 11.5, fill: GR });
    s += arr([[128, 72], [154, 72]], { strokeWidth: 1.4 });
    s += sun(210, 20, 8) + sheet(162);
    [0, 1, 2].forEach(i => { const y = 60 + i * 14;
      s += lbl(170, y + 4, (i + 1) + '.', { size: 11.5, fill: C.ink, anchor: 'start' }) + Cv([[182, y], [196, y - 3], [210, y + 1], [226, y - 2], [234, y]], { ...PEN, strokeWidth: 1.2 });
      s += i < 2 ? check(246, y - 1, 0.5, { strokeWidth: 1.6 }) : cross(246, y - 1, 0.42, { strokeWidth: 1.6 }); });
    s += lbl(210, 124, 'de manhã, sem olhar', { size: 12.5, fill: C.pen }) + lbl(210, 140, '2 de 3 certas', { size: 11.5, fill: GR });
    s += arr([[268, 72], [294, 72]], { strokeWidth: 1.4 });
    s += R(302, 36, 110, 70, { strokeWidth: 1.4, ...WHITE }) + L(302, 52, 412, 52, { strokeWidth: 1 });
    s += lbl(318, 48, 'data', { size: 10.5, fill: GR }) + lbl(386, 48, 'acerto', { size: 10.5, fill: GR });
    [76, 92].forEach(y => s += L(306, y, 408, y, { stroke: LG, strokeWidth: 0.9 }));
    s += lbl(318, 66, '3/11', { size: 12, fill: C.pen }) + lbl(386, 66, '67%', { size: 12.5, fill: C.pen }) + E(386, 62, 34, 18, { ...RED, strokeWidth: 1.2 });
    s += lbl(357, 124, 'o acerto vai', { size: 12.5, fill: C.pen }) + lbl(357, 140, 'para o registro', { size: 11.5, fill: GR });
    return svg(s, 'As folhas trabalhando juntas: à noite, três perguntas na ficha do capítulo; de manhã, as respostas sem olhar, duas de três certas; o acerto de 67% vai para o registro', 420, 146);
  },
  // how to mark up a page: underline the idea, a question mark, disagree in writing, fold the corner, sum up in one line
  margemExemplo: () => {
    let s = Pg([[100, 8], [272, 8], [290, 26], [290, 144], [100, 144]], { strokeWidth: 1.5, ...WHITE }) + Pg([[272, 8], [272, 26], [290, 26]], { strokeWidth: 1.2, ...HG });
    for (let y = 24; y <= 112; y += 11) s += L(110, y, y === 24 ? 222 : 236, y, { stroke: LG, strokeWidth: 1.1, roughness: 0.4 });
    s += L(110, 39, 200, 39, { ...PEN, strokeWidth: 1.8 }) + L(110, 50, 172, 50, { ...PEN, strokeWidth: 1.8 });
    s += qm(260, 74, 0.8) + Ci(260, 76, 1.8, SOLID(C.red));
    s += lbl(262, 100, 'não!', { size: 13, fill: C.red }) + Pa('M244 104 Q252 110 280 106', { ...RED, strokeWidth: 1.1 });
    s += Cv([[112, 132], [132, 128], [152, 133], [176, 128], [200, 132], [224, 129]], { ...PEN, strokeWidth: 1.3 });
    s += lbl(8, 34, 'sublinhe só', { size: 12, fill: C.pen, anchor: 'start' }) + lbl(8, 48, 'a ideia', { size: 12, fill: C.pen, anchor: 'start' }) + arr([[62, 44], [104, 44]], { strokeWidth: 1.2 });
    s += lbl(8, 124, 'resuma numa', { size: 12, fill: C.pen, anchor: 'start' }) + lbl(8, 138, 'linha no pé', { size: 12, fill: C.pen, anchor: 'start' }) + arr([[72, 130], [104, 130]], { strokeWidth: 1.2 });
    s += lbl(300, 22, 'dobre a ponta', { size: 12, fill: C.pen, anchor: 'start' }) + lbl(300, 36, 'para voltar', { size: 12, fill: C.pen, anchor: 'start' });
    s += arr([[298, 62], [274, 66]], { strokeWidth: 1.1 }) + arr([[298, 108], [284, 102]], { strokeWidth: 1.1 });
    s += lbl(300, 70, '? onde ficou', { size: 12, fill: C.pen, anchor: 'start' }) + lbl(300, 84, 'dúvida', { size: 12, fill: C.pen, anchor: 'start' });
    s += lbl(300, 106, 'discorde', { size: 12, fill: C.pen, anchor: 'start' }) + lbl(300, 120, 'por escrito', { size: 12, fill: C.pen, anchor: 'start' });
    return svg(s, 'Como rabiscar uma página: sublinhe só a ideia, ponto de interrogação onde ficou dúvida, "não!" na margem onde discorda, ponta dobrada para voltar e um resumo de uma linha no pé', 420, 150);
  },
  // ---- appendix ----
  // how to read an entry of "Quem é quem": name, years, what they did, the chapter
  fichaPessoa: () => {
    let s = R(8, 8, 184, 104, { strokeWidth: 1.5, ...WHITE }) + L(8, 20, 192, 20, { ...RED, strokeWidth: 1 });
    s += lbl(20, 46, 'Ebbinghaus', { size: 22, fill: C.ink, anchor: 'start' }) + lbl(20, 70, '1850–1909', { size: 18, fill: GR, anchor: 'start' });
    s += lbl(20, 98, 'a curva', { size: 18, fill: C.pen, anchor: 'start' }) + lbl(148, 98, 'cap. 3', { size: 19, fill: C.red }) + E(148, 92, 64, 28, { ...RED, strokeWidth: 1.3 });
    return svg(s, 'Uma ficha de exemplo: Ebbinghaus, 1850 a 1909, a curva do esquecimento, capítulo 3', 200, 120);
  },
  // Barbara Oakley: focused mode keeps the ball among close pins, diffuse mode lets it travel far
  modosOakley: () => {
    let s = R(6, 8, 54, 66, { strokeWidth: 1.3, ...WHITE }) + R(70, 8, 54, 66, { strokeWidth: 1.3, ...WHITE });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) s += Ci(17 + c * 15 + (r % 2) * 6, 22 + r * 14, 7, { strokeWidth: 1.1, ...WHITE, roughness: 0.6 });
    [[82, 24], [112, 32], [88, 56], [114, 62]].forEach(([x, y]) => s += Ci(x, y, 7, { strokeWidth: 1.1, ...WHITE, roughness: 0.6 }));
    s += Pl([[33, 14], [26, 30], [38, 42], [30, 56], [36, 68]], { ...RED, strokeWidth: 1.3 }) + Ci(33, 14, 5, SOLID(C.red));
    s += Cv([[97, 14], [78, 40], [118, 46], [84, 70]], { ...RED, strokeWidth: 1.3 }) + Ci(97, 14, 5, SOLID(C.red));
    s += lbl(33, 90, 'focado', { size: 13, fill: C.pen }) + lbl(97, 90, 'difuso', { size: 13, fill: C.pen });
    return svg(s, 'Os dois modos: no focado, a bola anda pouco entre pinos juntos; no difuso, viaja longe entre pinos espalhados', 130, 98);
  },
  // Ebbinghaus: most of it goes in the first day
  curvaEbbinghaus: () => {
    let s = Pl([[14, 8], [14, 72], [124, 72]], { strokeWidth: 1.3 });
    s += Cv([[16, 12], [22, 36], [32, 50], [52, 59], [86, 63], [122, 64]], { ...RED, strokeWidth: 1.8 });
    s += L(30, 72, 30, 77, { strokeWidth: 1.2 }) + lbl(30, 88, '1 dia', { size: 12, fill: GR }) + lbl(104, 88, 'dias', { size: 12, fill: GR });
    s += lbl(78, 32, 'esquece rápido', { size: 12.5, fill: C.red });
    return svg(s, 'A curva do esquecimento: a lembrança cai rápido no primeiro dia e depois quase para de cair', 130, 96);
  },
  // Chase and Simon: the master sees three pieces as one block
  chunkXadrez: () => {
    let s = R(8, 8, 75, 75, { strokeWidth: 1.4, ...WHITE });
    for (let i = 1; i < 5; i++) s += L(8 + i * 15, 8, 8 + i * 15, 83, { stroke: LG, strokeWidth: 0.8 }) + L(8, 8 + i * 15, 83, 8 + i * 15, { stroke: LG, strokeWidth: 0.8 });
    const at = (c, r) => [8 + c * 15 + 7.5, 8 + r * 15 + 7.5];
    [[1, 1], [2, 1], [2, 2], [4, 3], [0, 4], [3, 4]].forEach(([c, r]) => { const [x, y] = at(c, r); s += Ci(x, y, 9, SOLID(C.ink)); });
    s += E(41, 38, 42, 36, { ...RED, strokeWidth: 1.4 });
    s += lbl(106, 38, '3 peças', { size: 12.5, fill: C.pen }) + lbl(106, 54, '= 1 bloco', { size: 12.5, fill: C.red });
    return svg(s, 'Um tabuleiro com três peças circuladas juntas: para o mestre, três peças são um bloco só', 130, 92);
  },
  // Ramón y Cajal: neurons are separate cells, with a gap between them
  neuroniosCajal: () => {
    const cell = (x, y, ds) => Ci(x, y, 14, { strokeWidth: 1.3, ...HB }) + ds.map(([a, b]) => Cv([[x, y], [(x + a) / 2 + 2, (y + b) / 2 - 2], [a, b]], { strokeWidth: 1.1 })).join('');
    let s = cell(26, 34, [[10, 20], [8, 40], [24, 16], [14, 52]]);
    s += Cv([[33, 38], [50, 46], [70, 58]], { strokeWidth: 1.3 }) + L(70, 58, 75, 54, { strokeWidth: 1.1 }) + L(70, 58, 75, 63, { strokeWidth: 1.1 });
    s += cell(102, 64, [[88, 54], [118, 50], [116, 80], [96, 82]]) + Cv([[95, 62], [88, 60], [84, 59]], { strokeWidth: 1.1 });
    s += dash(Ci(80, 59, 14, { ...RED, strokeWidth: 1.2 }), '3 3');
    s += lbl(64, 12, 'células separadas', { size: 12, fill: C.pen }) + lbl(72, 94, 'um vão entre elas', { size: 12, fill: C.red });
    return svg(s, 'Dois neurônios desenhados como células separadas, com um pequeno vão entre eles', 130, 100);
  },
  // incubation: stuck, time away, it comes
  incubacaoConceito: () => {
    let s = Cv([[10, 40], [24, 26], [32, 44], [12, 50], [20, 30], [34, 36], [26, 54]], { strokeWidth: 1.4 });
    s += arr([[40, 40], [52, 40]], { strokeWidth: 1.2 }) + moon(66, 40, 10) + arr([[80, 40], [90, 40]], { strokeWidth: 1.2 }) + bulb(106, 46, 0.72);
    s += lbl(21, 76, 'travou', { size: 12, fill: GR }) + lbl(66, 76, 'tempo', { size: 12, fill: GR }) + lbl(66, 90, 'longe', { size: 12, fill: GR }) + lbl(106, 76, 'veio', { size: 12.5, fill: C.pen });
    return svg(s, 'Incubação: o problema travou, você passa um tempo longe, e a solução vem', 130, 96);
  },
  // fixations and saccades over a line of text
  fixacaoSacada: () => {
    const t = textLine(8, 62, [20, 26, 12, 24, 16], 4, { w: 5 });
    let s = t.svg;
    t.xs.forEach((x, i) => { s += Ci(x, 62, 7, SOLID(C.pen)); if (i) s += Pa(`M${t.xs[i - 1] + 3} 56 Q${(t.xs[i - 1] + x) / 2} 34 ${x - 3} 56`, { ...RED, strokeWidth: 1.2 }); });
    s += lbl(t.xs[0] + 6, 88, 'fixação', { size: 12.5, fill: C.pen }) + L(t.xs[0], 76, t.xs[0], 68, { ...PEN, strokeWidth: 1 });
    s += lbl((t.xs[1] + t.xs[2]) / 2 + 4, 24, 'sacada', { size: 12.5, fill: C.red });
    return svg(s, 'Numa linha de texto, o olho para numa palavra (fixação) e salta para a próxima (sacada)', 130, 92);
  },
  // effect size: how far apart the two groups sit
  tamanhoEfeito: () => {
    let s = '';
    [[0.2, 5], [0.5, 13], [0.8, 21]].forEach(([v, d], i) => { const y = 30 + i * 28, x = 12;
      s += Pa(`M${x} ${y} Q${x + 26} ${y - 40} ${x + 52} ${y}`, { stroke: GR, strokeWidth: 1.3 }) + Pa(`M${x + d} ${y} Q${x + d + 26} ${y - 40} ${x + d + 52} ${y}`, { ...PEN, strokeWidth: 1.5 });
      s += L(x - 2, y, x + 76, y, { stroke: LG, strokeWidth: 0.8 }) + lbl(106, y - 2, String(v).replace('.', ','), { size: 13, fill: i === 2 ? C.red : C.pen }); });
    return svg(s, 'Tamanho de efeito: as curvas dos dois grupos se afastam mais em 0,5 e mais ainda em 0,8', 130, 96);
  },
  // each piece tested, the whole package never
  pecasPacote: () => {
    let s = '';
    [[10, 18], [50, 18], [10, 58], [50, 58]].forEach(([x, y]) => s += R(x, y, 34, 34, { strokeWidth: 1.3, ...WHITE }) + check(x + 16, y + 17, 0.7, { strokeWidth: 1.8 }));
    s += arr([[92, 56], [112, 56]], { strokeWidth: 1.3 });
    s += R(120, 18, 72, 74, { strokeWidth: 1.5, ...WHITE }) + L(156, 18, 156, 92, { stroke: LG, strokeWidth: 0.9 }) + L(120, 55, 192, 55, { stroke: LG, strokeWidth: 0.9 });
    s += Ci(156, 55, 30, { strokeWidth: 1, ...WHITE, stroke: 'none' }) + qm(156, 58, 1);
    s += lbl(46, 118, 'cada peça: testada', { size: 12, fill: C.pen });
    s += lbl(156, 118, 'o pacote inteiro:', { size: 12, fill: C.red }) + lbl(156, 132, 'ainda não', { size: 12, fill: C.red });
    return svg(s, 'Quatro peças, cada uma com um visto, juntas num pacote com um ponto de interrogação: cada peça foi testada, o pacote inteiro ainda não', 200, 140);
  },
  // how to read a reference: who, when, title, where it came out
  comoLerFonte: () => {
    const lit = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-family="Literata, Georgia, serif" font-size="14"${o.it ? ' font-style="italic"' : ''} fill="${C.ink}">${t}</text>`;
    let s = lit(20, 50, 'Roediger, H. L. e Karpicke, J. D.') + lit(282, 50, '(2006).');
    s += lit(20, 82, 'Test-enhanced learning.') + lit(204, 82, 'Psychological Science', { it: 1 }) + lit(352, 82, '17.');
    s += Pa('M20 30 Q20 26 26 26 L226 26 Q232 26 232 30', { ...PEN, strokeWidth: 1.2 }) + lbl(126, 18, 'quem fez o estudo', { size: 13, fill: C.pen });
    s += Pa('M282 30 Q282 26 288 26 L322 26 Q328 26 328 30', { ...PEN, strokeWidth: 1.2 }) + lbl(305, 18, 'quando saiu', { size: 13, fill: C.pen });
    s += Pa('M20 90 Q20 94 26 94 L178 94 Q184 94 184 90', { ...PEN, strokeWidth: 1.2 }) + lbl(102, 110, 'o título', { size: 13, fill: C.pen });
    s += Pa('M204 90 Q204 94 210 94 L366 94 Q372 94 372 90', { ...RED, strokeWidth: 1.2 }) + lbl(288, 110, 'a revista e o volume', { size: 13, fill: C.red });
    return svg(s, 'Como ler uma fonte: quem fez o estudo, quando saiu, o título, e a revista com o volume', 390, 116);
  },
  // the brain plate: an engraving from 1918, redrawn in coloured pencil
  gravuraLapis: () => {
    let s = brain(50, 54, 76, { h: HG }) + arr([[94, 54], [108, 54]], { strokeWidth: 1.3 });
    s += E(166, 44, 30, 22, fillOnly(HB)) + E(134, 48, 26, 20, fillOnly(HR)) + brain(150, 54, 76, { h: { fill: 'none' } });
    s += Ci(170, 26, 13, { strokeWidth: 1.1, ...WHITE, stroke: C.pen }) + lbl(170, 31, '1', { size: 12, fill: C.pen }) + L(170, 33, 168, 40, { ...PEN, strokeWidth: 0.9 });
    s += Ci(124, 30, 13, { strokeWidth: 1.1, ...WHITE, stroke: C.pen }) + lbl(124, 35, '2', { size: 12, fill: C.pen }) + L(126, 37, 130, 44, { ...PEN, strokeWidth: 0.9 });
    s += lbl(50, 104, 'gravura de 1918', { size: 12, fill: GR }) + lbl(150, 104, 'a lápis de cor', { size: 12, fill: C.pen });
    return svg(s, 'O mapa do cérebro: a gravura de 1918 em cinza e a versão redesenhada a lápis, com lobos hachurados em azul e vermelho e números em caneta', 200, 112);
  },
  // the book's materials: graphite, blue pen, red pen, white paper
  paletaLivro: () => {
    const pen = (x, y, c, h) => R(x, y, 66, 12, { strokeWidth: 1.3, stroke: c, ...h }) + Pg([[x + 66, y], [x + 80, y + 6], [x + 66, y + 12]], { strokeWidth: 1.2, ...WHITE }) + Ci(x + 80, y + 6, 2.5, SOLID(c));
    let s = pen(8, 12, C.graf, HG) + pen(110, 12, C.pen, HB) + pen(8, 76, C.red, HR);
    s += R(132, 64, 32, 34, { strokeWidth: 1.3, ...WHITE }) + Pg([[154, 64], [164, 74], [154, 74]], { strokeWidth: 1.1, ...HG });
    [[48, 44, 'grafite', 'desenhos'], [150, 44, 'caneta azul', 'notas'], [48, 108, 'caneta vermelha', 'frases-chave'], [148, 116, 'papel branco', '']].forEach(([x, y, a, b]) => s += lbl(x, y, a, { size: 13, fill: C.ink }) + (b ? lbl(x, y + 14, b, { size: 12, fill: GR }) : ''));
    return svg(s, 'Os materiais do livro: lápis de grafite para os desenhos, caneta azul para as notas, caneta vermelha para as frases-chave e papel branco', 200, 126);
  },
  // 2,500 years of people studying memory, as a vertical timeline for the glossary column
  linhaDoTempo: () => {
    const ev = [['c. 500 a.C.', 'Simônides', 'o palácio da memória'], ['1620', 'Bacon', 'recitar vence reler'], ['1885', 'Ebbinghaus', 'a curva do esquecimento'],
      ['1924', 'Jenkins e Dallenbach', 'o sono protege'], ['1957', 'Milner e H.M.', 'o hipocampo'], ['1972', 'Craik e Lockhart', 'processar fundo'],
      ['2006', 'Roediger e Karpicke', 'o efeito do teste'], ['2007', 'Rasch e Born', 'o cheiro no sono'], ['2021', 'Lacaux e Oudiette', 'a beira do sono']];
    let s = lbl(100, 16, '2.500 anos estudando a memória', { size: 14, fill: C.pen });
    s += L(58, 34, 58, 62, { strokeWidth: 1.5 }) + L(58, 72, 58, 278, { strokeWidth: 1.5 }) + L(52, 64, 64, 60, { strokeWidth: 1.2 }) + L(52, 70, 64, 66, { strokeWidth: 1.2 });
    ev.forEach(([d, n, t], i) => { const y = 44 + i * 29 + (i ? 6 : 0);
      s += Ci(58, y - 4, 7, SOLID(i ? C.pen : GR)) + lbl(50, y, d, { size: 11.5, fill: GR, anchor: 'end' });
      s += lbl(68, y, n, { size: 12.5, fill: C.ink, anchor: 'start' }) + lbl(68, y + 13, t, { size: 11.5, fill: C.pen, anchor: 'start' }); });
    return svg(s, 'Linha do tempo de quem estudou a memória, de Simônides, por volta de 500 a.C., até a beira do sono, em 2021', 200, 290);
  },
};
module.exports = D;
