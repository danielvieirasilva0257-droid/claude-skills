// Concept sketches: each one draws the idea the sentence explains, as a small worked example,
// not just the object named in it. Built from kit.js pieces. Keys are referenced from parts/*.html.
const K = require('./kit.js');
const { C, T, L, Cv, Ci, E, R, Pl, Pg, Pa, HB, HR, HG, SOLID, WHITE, PEN, RED, svg, head, arr, lbl, box, check, cross, qm, zzz, rays,
  fig, headP, brain, bookC, bookO, orb, eye, bulb, clock, moon, sun, bed, phone, card, thought, speech, drawer, wave, gear, heart, flag, cup, shelf, dots, chart, strip, envelope, jar, ear, textLine, sertext, dash } = K;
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
};
module.exports = D;
