# Livro "Ler com o subconsciente": código-fonte

Livro em PDF A4 que junta as duas pesquisas (metaleitura e subconsciente na leitura). O passo a passo está em `projetos/apostila-metaleitura/PASSO-A-PASSO.md`, na branch de conhecimento.

## Gerar o PDF

```bash
node build.js "Ler com o subconsciente.pdf"   # precisa do Playwright e do pypdf
mkdir -p prev && pdftoppm -r 40 -png "Ler com o subconsciente.pdf" prev/p   # miniaturas para revisar
```

## Arquivos

- `parts/*.html`: capítulos, unidos em ordem de nome. O que começa com `00` é a capa (impressa sem margem).
- `style.css`: o visual. A versão 1 usa o tema "Atlas" (recusado pelo Daniel em 06/12/2026; ele quer cara de livro de autoajuda, com desenhos a lápis).
- `epigrafes.js`: as citações de abertura de cada capítulo (`<!--EPI:n-->`).
- `brainmap.js`, `mkmap.js`: o mapa do cérebro (Gray 728 com os lobos coloridos) e as 16 áreas numeradas (`<!--BRAINMAP-->`, `<!--MINI:a,b-->`, `<!--COVERMAP-->`).
- `hypnogram.svg`: o desenho de uma noite de sono (`<!--HYPNOGRAM-->`).
- `img/`: imagens de domínio público (Cajal, Gray) e a imagem enviada pelo Daniel.
- `fonts/`: Newsreader e Instrument Sans (licença OFL).

## Sumário automático

Cada `<h1>` de parte e de capítulo tem um marcador invisível `<span class="pm">@@Pn@@</span>`. A primeira impressão acha a página de cada marcador com o `pypdf`; a segunda preenche o sumário e tira os marcadores. O script avisa se um marcador aparecer em mais de uma página.
