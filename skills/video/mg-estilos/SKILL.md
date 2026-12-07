---
name: mg-estilos
description: Biblioteca de 15 estilos de motion design feitos 100% em código (flat, line art, isométrico, 3D estilo C4D/Blender, quadro a quadro com line boil, colagem, líquido, morph, Bauhaus, synthwave/Y2K, aurora e vidro, letreiro de programa de TV, explicativo com adesivos, pixel art e HUD cyberpunk), cada um com o prompt completo, o código do filme de 10 s, o renderizador (página com renderAt(t) + Chrome headless + ffmpeg) e a rubrica de revisão por outro AI. Use quando pedirem um vídeo 'no estilo isométrico', 'tipo colagem', 'estilo HUD', 'pixel art', 'qual estilo de motion usar', ou para criar um estilo novo de motion.
---

# mg-estilos: 15 estilos de motion design em código

Base: o repositório **MG Styles 15** (Vincentwei1021, MIT, ver `ORIGEM.md`). Cada estilo virou um filme de 10 s feito pelo Claude só com código (SVG, Canvas, WebGL, Three.js; Blender no 3D), com música e efeitos sintetizados. As notas da revisão por IA ficaram entre 7,57 e 8,21 de 10.

Os prompts estão em inglês com títulos em chinês; o essencial está aqui em português.

## Os 15 estilos (prompt em `prompts/`, código em `demos/`)

| Arquivo | Estilo | Nota | Melhor para |
|---|---|---|---|
| `01-flat-vector` | Flat / vetor 2D | 7,64 | explicativo de app, institucional leve |
| `02-line-art` | Line art (uma linha só) | 7,64 | marca elegante, logo que se desenha |
| `03-isometric` | Isométrico 2.5D | 8,00 | sistema, cidade, fluxo de dados, "como funciona" |
| `04-3d-render` | 3D estilo C4D/Blender | 7,71 | produto, objeto macio, abertura premium |
| `05-cel-boil` | Quadro a quadro com line boil | 8,07 | feito à mão, autoral, barbearia/street |
| `06-collage` | Colagem / recorte | 8,14 | editorial, revista, cultura (bom para El Bravo) |
| `07-liquid` | Líquido | 7,57 | transição orgânica, bebida, beleza |
| `08-morph` | Morph de formas | 7,64 | uma forma que vira várias ideias |
| `09-bauhaus` | Geométrico / Bauhaus | 7,71 | marca de design, poster animado |
| `10-synthwave` | Synthwave / VHS / Y2K | 8,21 | retrô, música, evento noturno |
| `12-aurora-glass` | Aurora + vidro (glassmorphism) | 8,07 | app tech, SaaS (cuidado com o "azul-roxo de IA") |
| `18-hanazi` | Letreiro de programa de TV (花字) | 7,64 | Reels engraçado, legenda chamativa 9:16 |
| `19-paperclip` | Explicativo com personagens adesivo | 7,71 | explicar um assunto com humor |
| `20-pixel` | Pixel art 8-bit | 8,07 | jogo, nostalgia, promoção divertida |
| `22-hud` | HUD / FUI cyberpunk | 7,93 | tech, segurança, dados ao vivo |

## Como usar

1. **Escolher o estilo** pela tabela (ou mostrar 2–3 ao Daniel; os filmes originais estão em https://vincentwei1021.github.io/mg-styles-15/).
2. **Abrir só o prompt do estilo** (`prompts/<arquivo>.md`). Ele tem 4 partes que importam:
   - `Output`: tamanho, fps e duração. Para Reels, trocar para 1080×1920.
   - `Suggested technical route`: com que tecnologia fazer.
   - `Creative seed`: a história por segundo. **Troque pela marca do cliente** (nome, texto, cores).
   - `Signature features`: o que faz o estilo ser reconhecido. **Não tirar.**
3. **Código de partida:** `demos/<arquivo>/` (index.html + js + `audio.py` + `cues.json`). Copie para a pasta do projeto, nunca trabalhe dentro desta skill.
4. **Renderizar** com `harness/render.mjs` (página define `window.renderAt(t)` e `window.__ready = true`):
   ```bash
   npm i   # puppeteer-core, three, d3… (package.json desta pasta)
   MG_CHROME=/opt/pw-browsers/chromium_headless_shell-1194/chrome-linux/headless_shell \
   MG_GPU_ARGS="--no-sandbox --use-angle=swiftshader" \
   node harness/render.mjs <pasta-do-projeto> --stills 0.5,2,5,8   # prévias primeiro
   node harness/render.mjs <pasta-do-projeto>                      # filme
   ```
   No container não tem GPU: o 3D e o WebGL ficam lentos. Teste com `--scale 0.5` antes.
5. **Som:** cada demo tem `audio.py` que sintetiza a trilha. Ele usa a biblioteca `lib/audio` (mgaudio + 103 samples, 56 MB) que **não** foi copiada para cá. Quando precisar: `git clone --depth 1 --filter=blob:none --sparse https://github.com/Vincentwei1021/mg-styles-15 && git -C mg-styles-15 sparse-checkout set lib`. Ou use a nossa `skills/audio/trilha-e-mixagem/`.
6. **Revisão:** `rubric.md` tem o prompt de júri (notas de 1 a 10 em 7 quesitos) e o prompt de correção. Rode a revisão, corrija, revise de novo (o original fez 2 rodadas).
7. **Estilo novo:** `template.md` mostra as 4 partes a preencher. A regra deles: o "Signature features" tem que ser verificável (curva, quadros, camadas), e o "Creative seed" tem que ter batidas por segundo.

## Regras nossas por cima

- As **4 regras de composição do Daniel** (ver `CLAUDE.md`) valem sobre qualquer prompt daqui.
- Nomes de marca nos prompts são fictícios; troque pelos do cliente.
- Combo pronto: `skills/combos/combo-estilos-mg/SKILL.md`.
