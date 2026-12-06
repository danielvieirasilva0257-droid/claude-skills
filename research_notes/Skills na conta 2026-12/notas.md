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

## 06/12/2026: segunda e terceira tentativas

- Trocar o nome resolveu `brand-guidelines` e `theme-factory` (`-daniel`) e depois `humanizer` (`humanizer-daniel`). Tirar só o `allowed-tools` não bastou.
- `shadcn-daniel`, `playwright-cli-daniel` e `deploy-to-vercel-daniel` ainda não aparecem na conta. Motivo desconhecido (não foi o nome nem o `allowed-tools`). Pacotes diferentes dos outros: shadcn tem .mjs/.tsx/.png/.yml; deploy-to-vercel tem .sh e um .zip dentro; playwright-cli só .md.
- Teste de uso: `anthropic-skills:humanizer-daniel` carregou pela ferramenta Skill e leu o próprio `CONTEXTO.md` e `APRENDIZADOS.md` na pasta da conta. Conferência: as 51 skills da conta têm `SKILL.md` e `CONTEXTO.md`, e a pasta da `remotion-video` na conta é idêntica ao pacote enviado.

## 06/12/2026: decisão do Daniel

- `shadcn`, `playwright-cli` e `deploy-to-vercel` ficaram de fora **de propósito**: o Daniel não salvou porque elas rodam comandos sozinhas ("tinham linhas de código rodável, não quero isso"). Não reenviar.
- Antes de mandar skill nova para a conta, avisar se ela tem scripts (.sh, .py, .js) ou manda rodar comandos.

## 06/12/2026: revisão de segurança do código das skills da conta

Pedido do Daniel: ver se o código das 15 skills da conta que têm scripts é malicioso. Revisados 66 arquivos (~7.300 linhas), nas cópias da conta.

- **Resultado: nada malicioso.** Nenhum envio de dados para servidor desconhecido, nenhum código escondido (sem base64 de comandos, sem linhas gigantes, sem caracteres invisíveis), nenhum acesso a senhas, SSH ou arquivos do sistema, nenhum comando que apague coisas fora da própria pasta de trabalho.
- **Internet (só endereços oficiais):** Google Gemini (voz-pt-br, trilha-e-mixagem, com a chave do Daniel), download.blender.org com conferência SHA-256 e Poly Haven (blender-ia), GitHub no commit fixado (referencia-sites), Hugging Face (scroll-cinematico). Os componentes .tsx de exemplo carregam imagens de dicebear.com, cdn.21st.dev e fontes do Google.
- **Pontos de atenção (não são maliciosos):** setup.sh do motion-video e motion-video-director instalam pacotes (npm, pip); webapp-testing/with_server.py roda o comando de servidor que receber (shell=True); motion-video sobe um servidor local só em 127.0.0.1 que grava só dentro de projects/; render.sh usa eval no project.js do próprio projeto.
