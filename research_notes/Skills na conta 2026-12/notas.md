# Skills do repositório na conta do Claude (06/12/2026)

Todas as skills de `skills/` foram empacotadas como `.skill` e salvas pelo Daniel na conta do Claude (botão **Save skill**).
Na conta elas aparecem como `anthropic-skills:<nome>` e valem em todas as conversas.

## Como foi feito

- Comando da conta: `/instalar-skill` (skill da conta, não está no repositório).
- Script: `empacotar.py` nesta pasta. Uso: `python3 -I empacotar.py <repo> <saida>`. Ele não muda o repositório: copia cada skill para `<saida>/staging`, acrescenta um `CONTEXTO.md` (linha do índice + regras do Daniel + como achar as outras skills pelo nome), uma nota no fim do `SKILL.md` mandando ler `CONTEXTO.md` e `APRENDIZADOS.md`, e gera `<saida>/pacotes/<nome>.skill`.
- Validação: `scripts/quick_validate.py` da skill `skill-creator` (em `/root/.claude/skills/synced/*/skill-creator`).
- Skills da conta ficam sincronizadas no container em `/root/.claude/skills/synced/*/` (com `manifest.json`): dá para conferir o que entrou.

## O que aprendemos (a conta recusa sem avisar)

- Só **um** `SKILL.md` por pacote (motion-video: usamos o completo de `.claude/skills/motion-video/` como principal).
- Campos fora de `name, description, license, allowed-tools, metadata, compatibility` vão para `metadata`.
- Na 1ª tentativa não entraram: `humanizer`, `shadcn`, `playwright-cli` (todas com `allowed-tools`), `deploy-to-vercel` (motivo não claro), `brand-guidelines` e `theme-factory` (mesmo nome de skills da Anthropic). Reenvio: sem `allowed-tools` no cabeçalho (anotado no fim do SKILL.md) e com os nomes `brand-guidelines-daniel` e `theme-factory-daniel`.
- `canvas-design` não foi enviada: a conta já tem a da Anthropic com o mesmo nome.
- `taste-skill` se chamava `design-taste-frontend` por dentro; na conta ficou `taste-skill`.

## Quando uma skill do repositório mudar

Rode o script de novo e reenvie só o `.skill` dela; salvar com o mesmo nome substitui a antiga na conta.
