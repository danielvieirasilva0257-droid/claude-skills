# Projeto Apostila Metaleitura: passo a passo

Pesquisa sobre metaleitura e neuroaprendizagem, transformada em relatório e numa apostila em PDF com um protocolo para ler, entender e lembrar melhor. Feito em 06/12/2026.

Este arquivo guarda só o que foi feito, como foi feito e onde estão as coisas. Ele não tem cópia de skills nem o código.

## Onde está cada coisa

- **Apostila em PDF (42 páginas, A4):** `reports/Metaleitura e neuroaprendizagem.pdf`
- **Relatório completo em Markdown (com as 16 áreas do cérebro e as 235 fontes):** `reports/Metaleitura e neuroaprendizagem.md`
- **Anotações brutas da pesquisa (6 arquivos, em inglês e português):** `research_notes/Metaleitura e neuroaprendizagem/`
  - `neuroanatomia_da_leitura.md`: as áreas do cérebro e a linha do tempo da leitura em milissegundos
  - `leitura_dinamica_evidencias.md`: leitura dinâmica, skimming e os mitos dos cursos
  - `memoria_e_metaaprendizagem.md`: recuperação ativa, espaçamento e metacompreensão
  - `mente_subconsciente_e_sono.md`: consolidação no sono, cochilos e TMR
  - `estimulos_visuais_e_sonoros.md`: luz, tela, fonte, ruído, música, binaurais e 40 Hz
  - `estudiosos_da_neuroaprendizagem.md`: quem é quem, com nota de credibilidade
- **Código-fonte do PDF:** branch `projeto-apostila-metaleitura`, pasta `apostila-metaleitura/` (tem um `LEIA.md` com os comandos).
  https://github.com/danielvieirasilva0257-droid/claude-skills/tree/projeto-apostila-metaleitura/apostila-metaleitura

## O que tem na apostila

0. Como usar e "A verdade em 30 segundos", com as notas de evidência (forte, moderada, fraca, mito, prejudicial).
1. O que acontece no cérebro quando você lê: a viagem de uma palavra em milissegundos, um mapa desenhado com as 16 áreas numeradas, o cérebro real (Gray's Anatomy) e uma ficha por área (onde fica, o que faz, quando age, analogia de estúdio de edição e como o protocolo usa).
2. O que funciona e o que é mito: tabelas com nota de evidência para estratégia, memória, sono e "mente inconsciente", olhos, luz e som; segurança (volume, luz piscante).
3. O protocolo em 8 fases (linha de base, ambiente e corpo, antes de ler, as 5 marchas, logo depois de ler, noite e sono, revisões espaçadas, treino de fluência), cada uma com um minimapa das áreas acesas.
4. Aplicando na vida: dia de exemplo, plano de 4 semanas, registro de progresso, checklist diário e ficha de leitura para imprimir, calendário de revisões e palácio da memória.
5. Os estudiosos, com nota A a D, os gurus comerciais e a lista de leitura em português.
6. Apêndice: glossário, limites da pesquisa, 38 fontes principais e créditos das imagens.

## Como foi feito

1. **Pesquisa:** skill da plataforma `anthropic-skills:deep-research`. Foram 6 pesquisadores em paralelo, um por frente (as 6 notas acima), e depois um redator juntou tudo no relatório.
2. **Revisão do relatório:** conferi os números que mais aparecem por aí e corrigi.
   - Walker: o "40% pior" virou 19% (Yoo, 2007).
   - O estudo HOPE de 40 Hz não atingiu o objetivo (nov. 2026).
   - Faixa perigosa de luz piscante: de 1 a 65 Hz.
   - Pierluigi Piazzi morreu em 2016.
3. **PDF:** skill da plataforma `anthropic-skills:pdf`, feito como HTML + CSS e impresso pelo Chromium do Playwright.
   - **Capa e miolo:** são impressos separados (a capa sem margem) e unidos com `pypdf`.
   - **Sumário:** é automático, em duas passadas. Marcadores escondidos `@@P0@@` dizem em que página caiu cada parte.
   - **Desenhos feitos à mão em SVG:** o mapa do cérebro, os minimapas e o hipnograma.
4. **Imagens:** domínio público, do Wikimedia Commons.
   - Cajal: camadas do córtex (1899), hipocampo (1911) e células de Purkinje (1899).
   - Gray's Anatomy (1918): lobos do cérebro (SVG com os rótulos traduzidos) e hipocampo (rótulo trocado com PIL).
5. **Revisão das páginas:** miniaturas de todas as páginas (`pdftoppm -r 50`) e correção dos buracos. O PDF caiu de 49 para 42 páginas.

## Comandos usados

```bash
# gerar o PDF (na branch do projeto)
git fetch origin projeto-apostila-metaleitura
git worktree add ../apostila projeto-apostila-metaleitura
cd ../apostila/apostila-metaleitura && node build.js

# conferir as páginas em miniatura
mkdir -p prev && pdftoppm -r 50 -png apostila.pdf prev/p
# depois copiar o PDF para reports/ na branch de conhecimento
```

## Aprendizados

- **A pesquisa na web tem cota.** Ela acabou no meio da pesquisa, e o relatório marca o que não foi reconferido. Para pesquisas grandes, peça aos pesquisadores que gastem menos buscas com fontes repetidas.
- **Wikimedia Commons dá erro 429 (muitos pedidos)** se as imagens forem baixadas em sequência rápida. Funciona assim:
  - espere alguns segundos entre um pedido e outro;
  - use um User-Agent genérico e descritivo;
  - baixe o arquivo original, não a miniatura grande (a miniatura maior que o original dá erro 400).
- **O proxy do container bloqueia algumas fontes de imagem** (ex.: a API da Wellcome Collection). Use o Wikimedia.
- **SVG junta espaços repetidos.** Num rótulo com espaços (ex.: "LOBO   FRONTAL"), troque por `&#160;`.
- **Caixas, fichas e linhas de tabela com `break-inside: avoid`** pulam inteiras para a página seguinte e deixam buracos. O que resolveu:
  - tirar quebras de página forçadas desnecessárias;
  - mover uma caixa para junto do assunto dela;
  - encurtar 1 ou 2 linhas.
- **Lista numerada com mais de 9 itens** precisa de `padding-left` maior (2,3em). Senão o primeiro dígito some ("11" aparece como "1").

## Próximo passo (se o Daniel quiser)

- Transformar o protocolo numa skill `metaleitura` (precisa de aprovação antes de salvar).
- Versão curta da apostila (só protocolo, checklist e ficha) para imprimir.
- Reconferir os itens marcados como não verificados no relatório, quando houver cota de busca.

## Habilidades usadas

| Etapa | Skill | Onde está |
|---|---|---|
| Pesquisa com vários agentes e relatório | `anthropic-skills:deep-research` | plataforma (seção 3 do `guia/HABILIDADES.txt`) |
| PDF (gerar, juntar, conferir) | `anthropic-skills:pdf` | plataforma (seção 3 do `guia/HABILIDADES.txt`) |
