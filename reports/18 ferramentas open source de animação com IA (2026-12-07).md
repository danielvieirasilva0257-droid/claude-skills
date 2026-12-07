# 18 ferramentas open source de animação com IA: análise e plano (07/12/2026)

Origem: post do @nikolassfaria (Threads) com 18 links. Clonei os 10 repositórios que são skills ou têm material para skill e conferi o que tem dentro de cada um: SKILL.md, scripts, licença, chaves de API e acesso à internet. Os outros 8 são bibliotecas e programas, não skills.

**Status (07/12/2026):** aprovado pelo Daniel. Entraram no repositório: reanimate, cinetic, motionmaxxing, anidoodle, mg-estilos (nossa), remotion-oficial (14), blender-pacote (7) e motion-design; combos novos: recriar-animacao, filme-de-marca, estilos-mg; combo-video-explicativo atualizado. Os `.skill` foram enviados para instalar na conta (cinetic e anidoodle com o código compactado, por causa do limite de 200 arquivos). huashu-art-motion ficou só como referência.

## Resumo em uma tabela

| # | Ferramenta | É skill? | O que tem de verdade | Vale para nós? |
|---|---|---|---|---|
| 01 | **reanimate** (NiazMorshed2007, MIT) | Sim, 1 skill (264 KB) | Copia uma animação de um site, vídeo, GIF ou Lottie **quadro a quadro**, grava a cópia e compara com o original até bater o tempo, a curva e a ordem. Scripts em TypeScript (capture, compare, sheet, easing) e `setup.sh` que instala dependências | **Sim, forte.** Encaixa no "estilo novo a partir de vídeo de referência" do motion-video e no scroll-cinematico |
| 02 | **Remotion Skills** (oficial remotion-dev) | Sim, 14 skills (2,4 MB) | Skills oficiais: create, render, studio, captions, elements (componentes prontos via `npx remotion elements`), maps, multimedia, interactivity (camadas editáveis no Studio), upgrade, docs, license, saas, markup, best-practices (roteador) | **Sim.** Complementa o nosso `remotion-video` (que tem as nossas regras). Usar as oficiais para API e documentação |
| 03 | **Motion Design Skill** (LottieFiles, MIT) | Sim, 1 skill (104 KB) | Princípios de motion: tempo, curvas, coreografia, 12 princípios da Disney adaptados para interface; pasta `director/` e `patterns/`. Só texto, sem scripts | **Sim, leve e segura.** Reforço teórico para motion-oficial e review-animations |
| 04 | **motionmaxxing** (Tejashmakwana, Apache-2.0) | Sim, 1 skill **grande** (47 MB) | Diretor de filme de motion: ideia que só a marca teria, "mundo" da cena, runtime GSAP com curvas **medidas quadro a quadro em 53 peças profissionais**, revisão com scripts (`look.py`, `lint.mjs`). Pega cores, fontes e logo de um site; com chave da ElevenLabs escreve e grava a voz | **Sim, a mais interessante para filmes de marca.** Precisa de aviso: baixa logo e dados de sites, e usa chave ELEVENLABS_API_KEY (opcional) |
| 05 | **cinetic** (Leonxlnx, MIT) | Sim, 1 skill (4,7 MB, 372 arquivos) | Diretor de filme em **Remotion**: método de batidas, kit pronto com biblioteca de movimentos (tipografia cinética, câmera 3D, UI de produto, logos reais, transições, som travado na imagem) e ferramentas que medem cada quadro. Usa Remotion 4.0.545 (nosso padrão é 4.0.534: projeto separado resolve) | **Sim, forte.** É o "irmão maior" do nosso remotion-video. Busca sons, músicas e logos na internet; chaves PEXELS/PIXABAY opcionais |
| 06 | **MG Styles 15** (Vincentwei1021, MIT) | **Não** é skill (1,2 GB, quase tudo vídeo) | 15 filmes de 10 s, cada um num estilo (quadro a quadro, isométrico, flat, line art, 3D, morph, colagem, HUD, líquido, Bauhaus, synthwave, aurora/vidro, pixel, sticker…), **com o prompt completo e o código de cada um**. Mesmo método do nosso motion-video: página com `renderAt(t)` + Chrome headless + `audio.py` + ffmpeg, mais `rubric.md` de revisão | **Sim, como biblioteca de estilos.** Proposta: virar skill nossa `mg-estilos` só com os 15 prompts, o `rubric.md` e o harness (sem os 421 MB de vídeos) |
| 07 | **huashu-art-motion** (alchaincyf, MIT) | Sim, 1 skill **muito grande** (144 MB), **em chinês** | Animação de ilustração: 36 estilos prontos + 16 receitas, 9 gramáticas de vídeo explicativo (Kurzgesagt, Vox, 3b1b, quadro branco, tipografia cinética, UI estilo Keynote…), tabela de cenas com lint, QA e entrega com "sinal vermelho" | **Ideias sim, instalar não por enquanto.** Em chinês e pesada. Melhor tirar as regras de direção (câmera como pontuação, um estilo por filme, nada de azul-roxo de IA) para o nosso APRENDIZADOS |
| 08 | **Blender Skills** (EL4CTEO, MIT) | Sim, **28 skills** (14 MB) | Pacote para Blender 5.2+: core (roteador), animação, render, iluminação, materiais PBR, geometry nodes, simulação, rig, modelagem hard-surface, escultura, UV, export, NPR estilizado, edição de vídeo… | **Sim, em parte.** Completa o nosso `blender-ia` (que é focado em plano-herói de celular). Instalar só o core + 5 ou 6 úteis para vídeo |
| 09 | **FFmpeg** | Não, programa | Já usamos em todos os renders | Já temos |
| 10 | **Manim** (ManimCommunity) | Não, biblioteca Python | Animação de matemática e diagramas (estilo 3Blue1Brown) | Só se aparecer vídeo de explicação com fórmula/gráfico |
| 11 | **anidoodle** (alexgreensh, Apache-2.0) | Sim, 1 skill (17 MB, 1.310 arquivos) | Desenho e filme **feitos em código** em 32 estilos, 2D e 3D, com trilha, narração e legenda; motor próprio em TypeScript | **Talvez.** Sobrepõe motion-video + huashu. Chaves opcionais (ElevenLabs, Gemini, OpenAI) |
| 12 | **react-postprocessing** (pmndrs) | Não, biblioteca | Efeitos de pós (bloom, profundidade de campo, grão, aberração) para React Three Fiber | Útil dentro do Remotion 3D; vira nota no APRENDIZADOS do remotion-video |
| 13 | **three.quarks** (Alchemist0823) | Não, biblioteca | Partículas para Three.js (fogo, faísca, fumaça) | Mesma coisa: nota para 3D |
| 14 | **librosa** | Não, biblioteca Python | Detecta batida e tempo da música | Encaixa no `trilha-e-mixagem`: cortes na batida de uma música pronta |
| 15 | **WhisperX** | Não, programa | Legenda palavra por palavra | **Já usamos** no `voz-pt-br` |
| 16 | **Openverse** | Não, API | Busca de músicas e sons com licença aberta (CC) | Encaixa no `trilha-e-mixagem` como fonte de efeitos |
| 17 | **EffectCraft** (storytold) | Não, programa (Rust) | Alternativa open source ao After Effects | **Já temos** a skill `motion-effectcraft` |
| 18 | **Tweakpane** (cocopon) | Não, biblioteca | Painel de controles para ajustar valores ao vivo | Útil para o Daniel afinar curvas no navegador antes do render |

## Sobreposição com o que já temos

- **remotion-video** ↔ Remotion Skills oficiais + cinetic. As oficiais cuidam da API; o cinetic traz a biblioteca de movimentos. As nossas regras de composição do editor continuam mandando.
- **motion-video / motion-video-director** ↔ motionmaxxing, MG Styles 15, huashu, anidoodle. Mesmo método (página que desenha o quadro do tempo t + Chrome headless). Elas trazem estilos e revisão por script, coisa que o nosso kit ainda não tem.
- **blender-ia** ↔ Blender Skills. Nossa skill é o plano-herói; o pacote cobre o resto do Blender.
- **motion-oficial / review-animations** ↔ Motion Design Skill (LottieFiles).
- **Engenharia reversa**: não tínhamos nenhuma. O reanimate é novo.

## Combos propostos (precisam de aprovação)

1. **combo-recriar-animacao** — reanimate (copiar a referência quadro a quadro) → motion-video ou remotion-video (refazer com a marca do cliente) → review-animations + as 4 regras do editor → trilha-e-mixagem. Uso: "quero igual a esse vídeo/site".
2. **combo-filme-de-marca** — motionmaxxing (ideia e mundo da marca) → cinetic + remotion-video (construir em Remotion) → combo-copy-humanizada (roteiro) → voz-pt-br → trilha-e-mixagem (+ librosa/Openverse) → render. Uso: lançamento, vinheta, anúncio de marca (ex.: El Bravo).
3. **combo-estilos-mg** — mg-estilos (escolher 1 dos 15 estilos e o prompt) → motion-video (render) → rubric.md de revisão. Uso: "faz no estilo isométrico / colagem / HUD".
4. Atualizar o **combo-video-explicativo** com as skills oficiais do Remotion (captions, render) e o cinetic como biblioteca de movimentos.

## O que dá para usar aqui no container

- Remotion Skills, cinetic, Motion Design, reanimate, MG Styles (harness) e motionmaxxing: rodam aqui (Node, Chrome headless, ffmpeg). Sem GPU, o render fica lento em 3D.
- Blender Skills: precisam do Blender 5.2+. Aqui no container, só se instalar o Blender em modo headless; no computador do Daniel, via MCP do Blender.
- huashu e anidoodle: rodam, mas são pesadas.

## Instalar na conta do Claude (botão Save skill)

Pela regra do `/instalar-skill`, quem baixa coisas da internet, roda scripts ou pede chave precisa de aviso antes:

| Skill | Tamanho | Aviso |
|---|---|---|
| motion-design (LottieFiles) | 104 KB | Nenhum: só texto |
| reanimate | 264 KB | `setup.sh` instala dependências; abre sites para gravar |
| remotion (14 oficiais) | 2,4 MB no total | `npx remotion …` instala pacotes; `remotion-license` mexe com licença paga |
| cinetic | 4,7 MB | Busca sons, músicas e logos na internet; chaves Pexels/Pixabay opcionais |
| blender (core + escolhidas) | ~0,5 MB cada | Roda scripts no Blender |
| motionmaxxing | 47 MB | **Pode passar do limite de tamanho** do Save skill; baixa logo de sites; chave ElevenLabs opcional |
| huashu-art-motion | 144 MB | **Grande demais** para o Save skill; em chinês |
| anidoodle | 17 MB | Chaves opcionais (ElevenLabs, Gemini, OpenAI) |

## Mais 6 ferramentas (enviadas depois, mesmo dia)

Dois prints novos do mesmo autor. Todas aprovadas pelo Daniel, instaladas na conta (arquivos `.skill`) e salvas aqui:

| Ferramenta | O que tem | Onde ficou |
|---|---|---|
| **Liquid Glass** (bilalgursen, MIT) | Componentes React de vidro líquido com refração real em WebGL2, instalados como arquivos | `skills/design/liquid-glass/` |
| **Visual Explainer** (nicobailon, MIT) | Explicações visuais em HTML (diagramas, comparações, slides, explicativo animado) e vídeo MP4 narrado; chaves de voz opcionais | `skills/video/visual-explainer/` |
| **Archify** (tt-a1i, Apache-2.0/MIT) | Diagramas de arquitetura, fluxo, sequência, dados, estados, ERD em HTML, com exportação em imagem, SVG e WebM; archify-pr explica PRs | `skills/apps-e-codigo/archify/` e `archify-pr/` |
| **Understand-Anything** (Lum1104, MIT) | Plugin: /understand gera um grafo do código e 8 skills usam o grafo (chat, dashboard, diff, domínio, explicar, Figma, conhecimento, onboarding) | `skills/apps-e-codigo/understand-anything/` |
| **Caveman** (JuliusBrussee, Apache-2.0) | ~30 skills de economia de tokens; trouxemos só caveman, ultracave e megacave (modos de resposta curtos) | `skills/modos-de-resposta/` |
| **I have ADHD** (ayghri, MIT) | Modo de resposta: próxima ação primeiro, passos numerados, sem desvios | `skills/modos-de-resposta/i-have-adhd/` |

Ajustes só para a conta (o repositório guarda tudo intacto): Archify com `modules/`, `renderers/` e `examples/` compactados; Understand com o plugin inteiro em `plugin.tar.gz` (descompactar em `$HOME/.understand-anything-plugin`); Visual Explainer sem a pasta `.claude-plugin`. Categorias novas `apps-e-codigo` e `modos-de-resposta` aprovadas pelo Daniel.

## Skills grandes: versão leve que busca no GitHub (pedido do Daniel, 07/12/2026)

Regra nova: quando uma skill não cabe na conta (200 arquivos), ela vai **leve**: o texto (SKILL.md e referências) fica na conta, e as pastas pesadas ficam no GitHub. Dentro da skill vão um `FONTE-GITHUB.md` (para que serve, link fixado num commit, comando para baixar só as pastas pesadas, cópia de segurança no repositório do Daniel) e um aviso de 2 linhas no topo do SKILL.md.

Refeitas assim (substituem as versões com código compactado): cinetic (`kit/`), anidoodle (`engine/`, `example/`), archify (`modules/`, `renderers/`, `examples/`), understand (plugin inteiro em `$HOME/.understand-anything-plugin`) e huashu-art-motion (`scripts/`, `assets/`, `tests/`), que antes tinha ficado de fora. O comando de download foi testado no archify (baixou os 501 arquivos certos). O huashu entrou aqui também na versão leve: `skills/video/huashu-art-motion/`.

## Próximo passo

Usar os combos num projeto real (ex.: El Bravo) e registrar o resultado no histórico de cada combo. Ideias do huashu (câmera como pontuação, um estilo por filme) podem entrar no APRENDIZADOS do motion-video quando forem testadas.

## Atualização (07/12/2026, à tarde): huashu-art-motion e megacave descartadas

- **huashu-art-motion:** o Daniel decidiu não manter a skill, porque era quase toda em chinês e repetia o que já temos (anidoodle, mg-estilos, visual-explainer e os combos).
  - Saiu do repositório e não vai para a conta.
  - Ficou só o que não tínhamos, traduzido para o inglês e colocado dentro da anidoodle, em `skills/video/anidoodle/references/styles/art-history/`: 24 fichas de técnica de estilos da história da arte e o guia `motion-check.md`.
  - O combo-estilos-mg agora aponta para a anidoodle.
- **megacave:** removida (era só em chinês). Ficam a caveman e a ultracave.
- **archify:** a frase em chinês da descrição foi tirada.
