---
name: combo-filme-de-marca
description: Combo para um filme de marca premium (lançamento, vinheta, anúncio de marca, abertura, logo reveal, 10–45 s) com cara de estúdio e não de IA. Junta motionmaxxing (ideia que só a marca teria, mundo da cena, curvas medidas de peças profissionais, revisão por script), cinetic + remotion-video (construir em Remotion com biblioteca de movimentos), combo-copy-humanizada (roteiro), voz-pt-br, trilha-e-mixagem e blender-ia (plano-herói 3D, opcional). Use quando o pedido for 'filme da marca', 'vinheta', 'lançamento', 'abertura', 'logo animado', 'anúncio de marca' (ex.: El Bravo).
---

# Combo: filme de marca

Este combo **não repete** as skills: diz qual usar em cada passo. Abra cada uma só no passo dela.

## Skills ligadas

| Papel | Skill | Caminho |
|---|---|---|
| Direção: ideia, mundo, batidas, curvas medidas, revisão | motionmaxxing | `skills/video/motionmaxxing/SKILL.md` |
| Construção em Remotion com biblioteca de movimentos | cinetic | `skills/video/cinetic/SKILL.md` |
| Nossas regras de Remotion e do editor | remotion-video (+ oficiais) | `skills/video/remotion-video/SKILL.md`, `skills/video/remotion-oficial/` |
| Roteiro e textos na tela | combo-copy-humanizada | `skills/combos/combo-copy-humanizada/SKILL.md` |
| Narração (se tiver) | voz-pt-br | `skills/audio/voz-pt-br/SKILL.md` |
| Música e efeitos | trilha-e-mixagem | `skills/audio/trilha-e-mixagem/SKILL.md` |
| Plano-herói 3D (opcional) | blender-ia (+ blender-pacote) | `skills/video/blender-ia/SKILL.md`, `skills/video/blender-pacote/` |
| Identidade da marca | brand-identity / skill de marca do cliente | `skills/design/brand-identity/SKILL.md` |

## Qual motor usar

- **Remotion (padrão):** usar o método de direção do motionmaxxing e **construir com o kit do cinetic**. Assim ficamos no nosso fluxo de Remotion.
- **HTML + GSAP (HyperFrames):** só se o Daniel quiser o runtime do próprio motionmaxxing (curvas medidas já prontas, `look.py` e `lint.mjs`).
- O cinetic usa Remotion 4.0.545; o nosso padrão é 4.0.534. Cada projeto fica numa versão só, todos os `@remotion/*` iguais.

## Passo a passo (com aprovações)

1. **Briefing:** marca (logo em vetor, cores, fontes ou o site), duração, formato (16:9 e/ou 9:16), se tem voz, uma referência.
2. **Ideia e mundo** (motionmaxxing, parte de direção): a ideia que só esta marca poderia filmar (a partir do logo, do material, do verbo, da voz), o "mundo" (chão, luz, profundidade, textura) e as batidas.
   - → **Aprovação:** 1 parágrafo da ideia + tabela de batidas (segundo | o que acontece | texto na tela).
3. **Roteiro e textos** com `combo-copy-humanizada`; voz com `voz-pt-br` se houver (o tempo da voz manda no vídeo).
4. **Quadros-chave:** 3–5 stills do mundo e do momento-herói (Remotion still ou render do Blender).
   - → **Aprovação** dos stills antes de animar.
5. **Animar** com o kit do cinetic (biblioteca de movimentos: tipografia cinética, câmera 3D, transições levadas por um elemento) e as curvas do motionmaxxing. As 4 regras do editor valem em todos os quadros.
6. **Som** com `trilha-e-mixagem`, travado na grade das batidas.
7. **Revisão honesta:** ferramentas de medição do cinetic (`frames.mjs`) e/ou `look.py` do motionmaxxing + folhas de quadros + 4 regras. Rascunho em meia resolução.
   - → **Aprovação** do rascunho.
8. **Render final**, −14 LUFS, salvar aprendizado.

## Avisos

- **Internet e chaves:** o motionmaxxing baixa cores, fontes e logo de um site (`brand.mjs`, `fetch_logo.mjs`) e usa `ELEVENLABS_API_KEY` se existir; o cinetic busca sons, músicas e logos (chaves Pexels/Pixabay opcionais). Chaves ficam em `/root/.config/rotina/`, nunca no repositório. Para voz em português, preferir a nossa `voz-pt-br`.
- Logos reais de terceiros (o cinetic tem `logos.mjs`): só a marca do cliente.
- Música de banco: conferir licença para anúncio pago (`trilha-e-mixagem`).

## Histórico do combo

- **07/12/2026:** criado a partir da análise das 18 ferramentas de animação. Ainda não usado num projeto.
