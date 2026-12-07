---
name: combo-recriar-animacao
description: Combo para recriar uma animação de referência (site, vídeo, GIF, Lottie, Reels de outra marca) quadro a quadro e depois refazer com a marca do cliente. Junta reanimate (cópia medida contra o original), motion-video ou remotion-video (refazer em vídeo), motion-oficial/button-animation (se for interface), review-animations e trilha-e-mixagem. Use quando o pedido for 'quero igual a esse vídeo', 'copia essa animação', 'faz esse efeito do site tal', 'mesma animação mas com a minha marca'.
---

# Combo: recriar uma animação de referência

Este combo **não repete** as skills: diz qual usar em cada passo. Abra cada uma só no passo dela.

## Skills ligadas

| Papel | Skill | Caminho |
|---|---|---|
| Copiar a referência e provar quadro a quadro | reanimate | `skills/video/reanimate/SKILL.md` |
| Refazer como vídeo em canvas | motion-video | `skills/video/motion-video/.claude/skills/motion-video/SKILL.md` |
| Refazer como vídeo em Remotion | remotion-video (+ oficiais) | `skills/video/remotion-video/SKILL.md`, `skills/video/remotion-oficial/` |
| Se a referência for interface de site/app | motion-oficial, button-animation, scroll-cinematico | `skills/design/motion-oficial/SKILL.md`, `skills/design/button-animation/SKILL.md`, `skills/sites/scroll-cinematico/SKILL.md` |
| Nome certo do efeito | animation-vocabulary | `skills/design/animation-vocabulary/SKILL.md` |
| Revisão | review-animations + 4 regras do editor | `skills/design/review-animations/SKILL.md`, `CLAUDE.md` |
| Som | trilha-e-mixagem | `skills/audio/trilha-e-mixagem/SKILL.md` |

## Passo a passo (com aprovações)

1. **Receber a referência:** link do site, MP4/MOV, GIF ou Lottie. Perguntar **o nível de fidelidade**: só o movimento (tempo, curva, ordem) ou também fonte, cor e espaço ao pixel. E **o que muda**: marca, texto, cores, formato (9:16?).
2. **Capturar e medir** com o `reanimate` (seção de captura): quadros da referência, tempos e curvas de cada elemento. Anotar o resultado numa tabela "elemento | entra em | dura | curva".
   - → **Aprovação:** mostrar a folha de quadros da referência e a tabela de tempos.
3. **Clonar** a animação com o motor que vai ser usado no final (motion-video para filme em canvas, remotion-video para Remotion, React/CSS para site), ainda com o visual da referência.
4. **Comparar** com os scripts do reanimate (`compare`, `sheet`): lado a lado, quadro a quadro, até passar.
5. **Trocar pela marca** do cliente: textos, cores, logo, formato. As 4 regras do editor passam a valer aqui (a referência pode quebrar alguma; a nossa versão não quebra).
   - → **Aprovação:** folha de quadros da versão com a marca.
6. **Som** com `trilha-e-mixagem`, travado nos tempos medidos no passo 2.
7. **Revisão** com `review-animations` (se for interface) e as 4 regras do editor; render final.
8. **Salvar o aprendizado** no `PASSO-A-PASSO.md` do projeto e no histórico abaixo.

## Avisos

- **Copiar o movimento é ok; copiar a marca dos outros não.** Logo, personagem e texto da referência saem no passo 5.
- O `setup.sh` do reanimate instala dependências (Playwright, ffmpeg): rode na pasta do projeto, não dentro da skill.
- Site com bloqueio de robô: pedir ao Daniel uma gravação de tela.
- No container não há GPU: referência em WebGL/3D captura mais devagar.

## Histórico do combo

- **07/12/2026:** criado a partir da análise das 18 ferramentas de animação (`reports/18 ferramentas open source de animação com IA (2026-12-07).md`). Ainda não usado num projeto.
