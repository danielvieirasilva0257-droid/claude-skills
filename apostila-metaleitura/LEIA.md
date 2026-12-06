# Apostila Metaleitura: código-fonte do PDF

Aqui fica só o código que gera o PDF `reports/Metaleitura e neuroaprendizagem.pdf` (que está na `main`).
As regras, as habilidades e o passo a passo ficam na `main`: `projetos/apostila-metaleitura/PASSO-A-PASSO.md`.

## Gerar o PDF

```bash
cd apostila-metaleitura
node build.js                 # gera apostila.pdf nesta pasta (42 páginas, A4)
node build.js /caminho/saida.pdf
```

Precisa de: Node com Playwright e Chromium (já vêm no container da nuvem) e Python 3 com `pypdf`.
A fonte do rodapé (Inter) vem do sistema; as outras estão em `fonts/`.

## O que é cada arquivo

| Arquivo | O que faz |
|---|---|
| `parts/00-capa.html` | capa escura (vira um PDF separado, sem margem) |
| `parts/01..07-*.html` | o miolo, uma parte por arquivo, na ordem do nome |
| `style.css` | todo o visual: página A4, fontes, caixas, tabelas, fichas das áreas, fases do protocolo |
| `brain.svg` | o mapa do cérebro com as 16 áreas numeradas (desenho esquemático feito à mão) |
| `hypnogram.svg` | o gráfico de uma noite de sono (fases ao longo de 8 h) |
| `img/` | imagens em domínio público (Cajal e Gray's Anatomy, via Wikimedia Commons); créditos no fim do PDF |
| `fonts/` | Lora, Instrument Serif e Instrument Sans (licença OFL) |
| `build.js` | monta tudo e gera o PDF |

## Marcadores que o build.js troca

- `<!--BRAIN-->`: o mapa completo do cérebro.
- `<!--MINIBRAIN:1,3,6-->`: um minimapa com só essas áreas acesas em coral.
- `<!--HYPNOGRAM-->`: o gráfico do sono.
- `@@P0@@` ... `@@P6@@` (escondidos) e `<span class="tp" data-p="P0">`: o sumário. O build renderiza uma vez, acha em que página caiu cada marcador e escreve o número no sumário.

## Cuidados

- Depois de mudar texto, gere de novo e confira as páginas: caixas, fichas e linhas de tabela não quebram no meio, então um texto maior pode empurrar um bloco inteiro para a página seguinte e deixar um buraco.
- Para conferir rápido: `pdftoppm -r 50 -png apostila.pdf prev/p` e olhe as miniaturas.
