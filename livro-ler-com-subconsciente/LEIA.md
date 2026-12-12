# Livro "Ler com o subconsciente": código-fonte

Livro em PDF A4 que junta as duas pesquisas (metaleitura e subconsciente na leitura). O passo a passo está em `projetos/apostila-metaleitura/PASSO-A-PASSO.md`, na branch de conhecimento.

## Visual (versão 2, "lápis e caneta")

Cara de livro de autoajuda, com desenhos a lápis feitos em código (rough.js). Escolhas do Daniel em 06/12/2026:

- Cores: só vermelho, azul, preto e branco. **Nada de amarelo.**
- Frases-chave: sublinhado à mão em caneta vermelha (`.hl`), não marca-texto.
- Notas na margem em caneta azul (fonte Caveat), post-its azul-claro com sombra, fichas com linha de margem vermelha.
- Texto em Literata, uma coluna só, 11,6 pt.

A versão 1 (tema "Atlas") foi recusada: "feio, blocado e chato de ler".

## Gerar o PDF

```bash
node build.js "Ler com o subconsciente.pdf"   # precisa do Playwright e do pypdf
python3 zoom.py "Ler com o subconsciente.pdf" prev/z1 60 1 2 3   # páginas em zoom, para revisar
```

## Arquivos

- `parts/*.html`: capítulos, unidos em ordem de nome. O que começa com `00` é a capa (impressa sem margem).
- `style.css`: o visual.
- `sketch.js`: peças desenhadas à mão (círculos, linhas, sublinhado vermelho, setas, fita adesiva, medidor de evidência). Viram variáveis CSS `--bg-*` em data URL.
- `drawings.js`: os desenhos dos capítulos (`<!--DRAW:nome-->`): sacadas, curva do esquecimento, blocos, hipnograma, Wallas, ganchos, medidor, Roediger, palácio da memória, rosa, atalho, curva do hábito, arco do dia; e o ciclo do capítulo 6 (`<!--CYCLE-->`).
- `brainmap.js`: o mapa do cérebro (Gray 728) redesenhado a lápis de cor, com as 16 áreas numeradas (`<!--BRAINMAP-->`, `<!--MINI:a,b-->`, `<!--COVERMAP-->`, `<!--PLATE-->`).
- `epigrafes.js`: as citações de abertura de cada capítulo (`<!--EPI:n-->`).
- `capas/prontas/*capNN*.jpg`: capas ilustradas dos capítulos, feitas pelo Daniel no Gemini com os prompts de `capas/PROMPTS-capas-dos-capitulos.md`. O `build.js` corta cada imagem para A4 (3:4 perde uns 3% de cada lado), deixa o papel no mesmo branco do livro e põe a imagem como página inteira sem número, logo antes da primeira página do capítulo NN. Os números de página e o sumário não mudam. Para trocar uma capa, substitua o arquivo e rode o build de novo.
- `doodles.js`: 67 desenhos pequenos a lápis (caixa de 160 × 160, traço 1,7, sementes fixas), um para cada palavra ligada por seta. Ver "Desenhos ligados ao texto" abaixo.
- `arrows.js`: roda dentro da página antes de cada impressão e desenha, para cada palavra marcada, o sublinhado de caneta, a linha pontilhada e a seta até o desenho.
- `tools/`: `mark.py` marca as palavras a partir das listas `callouts*.txt`; `preview-doodles.js` mostra os desenhos em grade; `bare-pages.py` conta traços por página (acha página sem desenho); `crop-words.py` recorta a região de cada palavra para conferir as setas.
- `rough.cjs.js`: rough.js (licença MIT, em `LICENSE-roughjs.txt`).
- `img/`: imagens de domínio público (Cajal, Gray) e a imagem enviada pelo Daniel.
- `fonts2/`: Literata e Caveat (licença OFL).
- `zoom.py`: gera páginas em PNG e junta lado a lado, para revisar.

Todos os desenhos usam sementes fixas: o livro sai igual a cada geração.

## Desenhos ligados ao texto (12/12/2026)

Pedido do Daniel: ilustração em todas as páginas, com a palavra do texto ligada ao desenho por seta.

- Na fonte, a palavra fica assim: `<span class="dda" data-d="tesoura" data-s="r"></span>... <span class="cw">Eu sou barbeiro</span>`. O `dda` é a âncora do desenho; o `cw`, a palavra.
- `data-s`: `r`/`l` desenho flutuando à direita/esquerda e saindo um pouco na margem; `s` menor; `i` sem sair da coluna (cartões, colunas estreitas, post-its); `m` na margem externa, fora do texto (tabelas, folhas de imprimir); `k` no canto de cima, ao lado do título (ficha).
- O `build.js` transforma o parágrafo (`p`, `li`, `td` ou título de post-it) em bloco que não quebra entre páginas e troca a âncora pelo SVG. O `arrows.js` mede a palavra e a **tinta** do desenho (não a caixa do SVG) e escolhe o caminho: ao lado, por cima, por baixo dentro da área do desenho, ou pela margem. A linha anda sempre no vão entre as linhas, nunca sobre letras.
- Para marcar novas palavras: escreva `frase|desenho|lado|palavra` numa lista e rode `python3 tools/mark.py . tools/callouts3.txt` (faça cópia de `parts/` antes).
- Conferir: `python3 tools/bare-pages.py "Ler com o subconsciente.pdf" 80` (páginas com tabela enganam a contagem; olhe a folha de contato também).

## Sumário automático

Cada `<h1>` de parte e de capítulo tem um marcador invisível `<span class="pm">@@Pn@@</span>`. A primeira impressão acha a página de cada marcador com o `pypdf`; a segunda preenche o sumário e tira os marcadores. O script avisa se um marcador aparecer em mais de uma página.

## Armadilhas

- O Chromium corta o que passa da margem do `@page`. Por isso a margem da página é pequena (14 mm) e a coluna vem do `padding` do `body` (22 mm). Assim, desenhos e notas podem sair da coluna sem serem cortados.
- A troca de ordem dos exercícios (post-it ao lado) roda antes dos marcadores que inserem `<div>`.
- O Chromium imprime o livro como uma faixa contínua cortada em páginas: o que é desenhado acima de uma caixa que começa a página cai no pé da página anterior. A fita adesiva dos post-its ficava assim; por isso cada post-it ganha uma caixa externa (`.pw`) com espaço para a fita.
- Para medir as setas na tela igual à impressão, o `body` tem largura fixa (182 mm). Sem isso, as quebras de linha mudam entre a medição e o PDF.
- Capítulo com capa: o título fica com 1 pt e branco, não com `display: none` nem tamanho 0, senão o marcador do sumário some.
