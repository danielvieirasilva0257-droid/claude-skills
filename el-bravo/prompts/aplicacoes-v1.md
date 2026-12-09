# El Bravo: prompts das aplicações v1 (09/12/2026)

Base: logo, tipografia e adesivos feitos pelo Daniel e aprovados em 09/12/2026. Ele decidiu usar a **versão sem cor** (impressão em 1 cor).

## Referências (pasta `el-bravo/aplicacoes/refs/`)

| Arquivo | O que é |
|---|---|
| `01_selo_preto-no-branco.jpg` | Selo monocromático do Daniel, para impressão preta em fundo claro |
| `02_selo_branco-no-preto.jpg` | O mesmo selo sobre preto, para impressão branca em tecido escuro |
| `03_nome_preto-no-branco.jpg` | Tipografia monocromática invertida (letras pretas), para impressão preta |
| `04_mascote-espiando_preto-no-branco.jpg` | Adesivo da cabeça espiando com as mãos na borda, convertido para 1 cor |
| `05_mascote-cabeca_preto-no-branco.jpg` | Adesivo da cabeça com olhar preguiçoso, convertido para 1 cor |
| `06_mascote-lanche_branco-no-preto.jpg` | Adesivo do lutador segurando o lanche, convertido para 1 cor sobre preto |

Conversão para 1 cor (feita em Python a partir da prancha `el_bravo_prancha_completa.png`): vermelho e preto viram preto; dourado, creme e branco viram branco. É o mesmo jeito do selo monocromático do Daniel (máscara preta, acabamento dos olhos branco).

## Regra comum (vai no fim de cada prompt)

```
Print rule: reproduce the artwork from the reference images exactly as given, as a flat one-color print. Do not redraw, restyle, recolor, crop or add anything to the lettering, badge or mascot. No other text, logos or graphics anywhere. Photorealistic product photo.
```

## 1. Camiseta (anexar 02 e 06, nesta ordem; proporção 1:1 ou 4:3)

```
Photorealistic product photo of two black cotton crew-neck t-shirts laid flat side by side on a warm grey concrete floor, top-down view, soft natural daylight, real fabric texture and gentle folds.
Left shirt, front: Image 1 (the El Bravo badge) screen-printed in white ink, centered on the chest, about 25 cm wide. Only the white parts of Image 1 are printed; the black parts are the shirt showing through.
Right shirt, back: Image 2 (the masked fighter holding a burger) screen-printed in white ink, large, centered between the shoulders, about 30 cm tall, printed the same way: only the white parts.
Print rule: reproduce the artwork from the reference images exactly as given, as a flat one-color print. Do not redraw, restyle, recolor, crop or add anything to the lettering, badge or mascot. No other text, logos or graphics anywhere. Photorealistic product photo.
```

## 2. Copo (anexar 01 e 05, nesta ordem; proporção 4:5)

```
Photorealistic product photo of a 500 ml white paper soda cup with a black dome lid and a red striped straw, standing on a dark wooden counter in a burger restaurant, warm light, shallow depth of field, a few drops of condensation on the lid.
Printed in black ink on the cup: Image 1 (the El Bravo badge) centered on the front, about two thirds of the cup height, following the curve of the cup. Image 2 (the mascot head) small, near the bottom, turning around the right side of the cup.
Print rule: reproduce the artwork from the reference images exactly as given, as a flat one-color print. Do not redraw, restyle, recolor, crop or add anything to the lettering, badge or mascot. No other text, logos or graphics anywhere. Photorealistic product photo.
```

## 3. Sacola de delivery (anexar 03 e 04, nesta ordem; proporção 4:5)

```
Photorealistic product photo of a brown kraft paper takeaway bag with twisted paper handles, standing on a light wooden counter, front view, soft daylight, real paper texture, creases and a folded top edge.
Printed in black ink on the front of the bag: Image 1 (the EL BRAVO HAMBURGUERIA lettering) at the top center, about 60% of the bag width. Image 2 (the mascot head peeking over a ledge with both hands) at the bottom center, with the ledge line of Image 2 sitting exactly on the bottom edge of the bag, so the mascot looks like he is peeking up from below. The head fills about the lower third of the bag. Plain kraft space between the lettering and the head. Only the black parts are printed; the white parts are the kraft paper showing through.
Print rule: reproduce the artwork from the reference images exactly as given, as a flat one-color print. Do not redraw, restyle, recolor, crop or add anything to the lettering, badge or mascot. No other text, logos or graphics anywhere. Photorealistic product photo.
```

## Plano B (se o gerador deformar o logo)

Gerar o mockup liso (mesmo prompt, sem a parte "Printed…" e com "blank, no print") e o Claude aplica o logo de verdade por código, com perspectiva e mistura de tinta, para ficar 100% fiel.
