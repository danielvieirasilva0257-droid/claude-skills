# Aprendizados: svg-creation

Adendos datados. O mais novo fica embaixo. A skill ainda não incorpora nenhum aprendizado (está intacta, como veio da origem).

## 25/11/2026: entrada na base

- **Para que serve:** o ofício de SVG limpo (ícones e ilustrações estáticas, e também animações em SVG): grade, espessura de traço, economia de caminhos, limpeza com SVGO, e a regra de vetorizar bitmap com ferramenta (vtracer/Potrace) em vez de decalcar "no olho".
- **Quando usar:** junto com a `image-to-svg` na parte técnica do desenho vetorial; para "limpar" um SVG feio gerado por IA; para ícones.
- **Atenção:** ela cita skills irmãs que não instalamos (`design-system`, `motion-animation`, `gsap-animation`). Para animação, as nossas são `motion-oficial` e as de vídeo.

## 12/12/2026: 67 desenhos pequenos ligados ao texto de um livro em PDF

- **Uso:** desenhos de margem a lápis (rough.js, sementes fixas) para o livro "Ler com o subconsciente", cada um ligado por seta a uma palavra do texto. Código: branch `projeto-apostila-metaleitura`, `livro-ler-com-subconsciente/doodles.js` e `arrows.js`.
- **O que funcionou da skill:** caixa de 160 × 160 para todos, um traço só para a família (1,7), pontas redondas, formas simples (círculo, retângulo, curva) antes de caminho livre. Saem coerentes entre si, mesmo sendo 67.
- **Teste de leitura:** gere uma grade com todos e olhe em tamanho de impressão (30 mm). Os que falharam: pé virou bolha (redesenhado com sola e dedos), coração da rã parecia língua (desceu para o peito), símbolo vermelho solto ao lado da maquininha confundia (tirado). Detalhe que não se explica sozinho, tire.
- **Seta até um SVG:** mire na tinta do desenho (`getBBox()` + `getScreenCTM()`), não na caixa do `<svg>`. O desenho quase nunca enche a caixa.
- **Texto dentro do desenho** (rótulos como "80 dB", "reler/lembrar") só em letra de mão e curto, sem encostar em texto da página.

## 13/12/2026: desenhos de conceito e exemplos resolvidos num livro em PDF

- **Uso:** trocar desenhos que eram só um objeto por desenhos que explicam o conceito do texto, de 3 a 4 por página, no livro "Ler com o subconsciente". Código: branch `projeto-apostila-metaleitura`, `livro-ler-com-subconsciente/concepts.js` (com as peças de `kit.js`).
- **Conceito, não objeto:** o desenho responde "o que o texto quer que eu entenda?". Funcionam: antes e depois, comparação lado a lado, uma conta feita com os números do texto, linha do tempo, passo a passo com setas. Um objeto solto (hipocampo, lupa, ovo) não ensina nada.
- **Exemplo resolvido enche buraco:** quando sobra espaço no fim de uma seção, uma figura de largura inteira com o exemplo feito (a conta da taxa efetiva, a ficha preenchida, a margem rabiscada) vale mais que esticar o texto.
- **Caixa (viewBox) pela largura impressa:** 200 para desenho ao lado do texto (44 mm), 130 para margem e coluna estreita (29 a 31 mm), 420 para largura inteira. Caixa larga demais deixa os rótulos minúsculos.
- **Rótulo em letra de mão (Caveat):** cerca de 0,37 × tamanho por letra. Conte antes de posicionar; rótulo de duas linhas curtas cabe melhor que uma longa.
- **Nada de linha sobre texto:** a peça pronta (por exemplo, um cartão com linhas pautadas) pode trazer linhas que passam por cima dos rótulos. Desenhe a peça sem as linhas quando for escrever dentro.
- **Símbolo que lê errado:** um risco vermelho sobre um ícone virou "proibido". Confira cada desenho grande (prévia de 840 px) antes de pôr na página.
- **Página impressa pelo Chrome:** o desenho mais largo da página encolhe o livro inteiro. Trave a largura mínima do `html` e confira que nada passa dela.

