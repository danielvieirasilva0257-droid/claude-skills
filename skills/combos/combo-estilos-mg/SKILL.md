---
name: combo-estilos-mg
description: Combo para fazer um vídeo de motion num estilo clássico escolhido (isométrico, colagem, line art, quadro a quadro, synthwave, pixel art, HUD, Bauhaus, líquido, morph, 3D C4D…), com a marca do cliente. Junta mg-estilos (prompt e código do estilo), motion-video (motor em canvas e render), anidoodle como apoio de estilos artísticos (com as fichas de estilos da história da arte), trilha-e-mixagem e a rubrica de revisão. Use quando o pedido for 'faz no estilo X', 'quero um motion isométrico', 'estilo colagem', 'que estilo combina com a minha marca'.
---

# Combo: vídeo de motion num estilo escolhido

Este combo **não repete** as skills: diz qual usar em cada passo.

## Skills ligadas

| Papel | Skill | Caminho |
|---|---|---|
| Catálogo de 15 estilos, prompt, código, render e rubrica | mg-estilos | `skills/video/mg-estilos/SKILL.md` |
| Motor e render em canvas, regras de movimento | motion-video | `skills/video/motion-video/.claude/skills/motion-video/SKILL.md` |
| Mais 32 estilos desenhados em código (2D e 3D) | anidoodle | `skills/video/anidoodle/SKILL.md` |
| Princípios de tempo e curva | motion-design (LottieFiles) | `skills/design/motion-design/SKILL.md` |
| Roteiro e texto | combo-copy-humanizada | `skills/combos/combo-copy-humanizada/SKILL.md` |
| Som | trilha-e-mixagem | `skills/audio/trilha-e-mixagem/SKILL.md` |

## Passo a passo (com aprovações)

1. **Escolher o estilo:** pela tabela do `mg-estilos` (com o "melhor para"), ou mostrar 2–3 filmes originais ao Daniel. Se nenhum dos 15 servir, ver os 32 do anidoodle.
   - → **Aprovação** do estilo.
2. **Adaptar o prompt:** copiar `prompts/<estilo>.md` para o projeto e trocar `Output` (formato), `Creative seed` (história, marca, texto, cores). Manter `Signature features`.
   - → **Aprovação** do "Creative seed" em português (tabela por segundo).
3. **Partir do código** de `demos/<estilo>/`, numa pasta de projeto. Prévias com `--stills` primeiro.
   - → **Aprovação** das prévias.
4. **Animar e renderizar** com `harness/render.mjs` (ou o motor do motion-video). As 4 regras do editor valem por cima do prompt.
5. **Som:** `audio.py` da demo (precisa da `lib/` do original) ou `trilha-e-mixagem`.
6. **Revisão** com o `rubric.md` (júri de 7 quesitos, 2 rodadas) + folhas de quadros + 4 regras.
7. **Render final**, −14 LUFS, salvar aprendizado.

## Avisos

- Sem GPU no container: estilos com WebGL/Three.js (3D, aurora, líquido) renderizam devagar; usar `--scale 0.5` nas prévias.
- O estilo aurora/vidro cai fácil no "azul-roxo de IA": usar a paleta da marca.
- Prompts e comentários originais estão em inglês e chinês; a conversa com o Daniel é sempre em português.

## Histórico do combo

- **07/12/2026:** criado a partir da análise das 18 ferramentas de animação. Ainda não usado num projeto.
