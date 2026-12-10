# Projeto Livro "Ler com o subconsciente": passo a passo

Livro em PDF A4 que junta as duas pesquisas (metaleitura e subconsciente na leitura) com um objetivo: usar o subconsciente para ler mais rápido e lembrar do que leu, mesmo lendo uma vez só. Feito em 06/12/2026.

Este arquivo guarda só o que foi feito, como foi feito e onde estão as coisas. Ele não tem cópia de skills nem o código.

## Onde está cada coisa

- **Livro em PDF (104 páginas, A4):** `reports/Ler com o subconsciente.pdf`
- **Código-fonte:** branch `projeto-apostila-metaleitura`, pasta `livro-ler-com-subconsciente/` (tem um `LEIA.md` com os comandos e as armadilhas).
  https://github.com/danielvieirasilva0257-droid/claude-skills/tree/projeto-apostila-metaleitura/livro-ler-com-subconsciente
- **As duas pesquisas de origem:**
  - `reports/Metaleitura e neuroaprendizagem.md` (e a apostila `reports/Metaleitura e neuroaprendizagem.pdf`)
  - `reports/Subconsciente na leitura e memorização.md`
- **Histórias reais e citações conferidas:** `research_notes/Livro Ler com o subconsciente/` (`historias_reais.md` e `citacoes_verificadas.md`).

## O que tem no livro

- **5 partes e 14 capítulos com nome,** cada um aberto por uma epígrafe de um estudioso e por uma história real com nomes (no estilo de Greg McKeown: história, ideia, prática).
- **O mapa do cérebro** (gravura 728 da *Anatomia de Gray*, a imagem enviada pelo Daniel) redesenhado a lápis de cor, com as 16 áreas da leitura numeradas. Cada exercício tem um post-it com o minimapa das áreas que ele usa.
- **23 exercícios,** cada um com "como fazer", **"por que funciona"**, tempo, nota de evidência e cuidados.
- **15 hábitos** (capítulo 13), um plano de 4 semanas e um dia de exemplo (capítulo 14).
- **Para imprimir:** registro de progresso, checklist do dia, ficha de leitura e perguntas que fazem lembrar.
- **Apêndice:** quem é quem, glossário, limites do livro, fontes principais e créditos das imagens.

## Como foi feito

1. **Conteúdo:** as duas pesquisas viraram capítulos. Histórias e citações foram pesquisadas de novo e conferidas na fonte (algumas lendas famosas foram corrigidas).
2. **Texto:** escrito em português e revisado com a skill `humanizer` (sem travessão, sem "estudos mostram" sem dizer qual estudo).
3. **Versão 1, tema "Atlas" (80 páginas):** recusada. O Daniel achou "feio, blocado e chato de ler" e pediu cara de livro de autoajuda, com desenhos a lápis.
4. **Versão 2, tema "lápis e caneta" (100 páginas):**
   - uma coluna só, Literata no texto e Caveat como letra de mão;
   - desenhos a lápis feitos em código com rough.js (sacadas dos olhos, curva do esquecimento, hipnograma, ciclo, palácio da memória e outros);
   - frases-chave sublinhadas à mão em caneta vermelha, notas de caneta azul na margem, post-its e fichas com sombra leve;
   - cores só vermelho, azul, preto e branco (pedido do Daniel: nada de amarelo).
5. **Voz do autor (07/12/2026, pedido do Daniel):** uma carta de abertura, "Antes de começar", assinada "Daniel", e trechos em primeira pessoa nos capítulos 1, 3, 6, 9, 12, 13 e 14 (o último é o fecho "Antes de virar a página"). Eles falam direto com o leitor e são marcados com um risco de caneta azul na margem (classe `.voz`). Usam só fatos conhecidos sobre o Daniel: editor de motion e aprendendo inglês. As cenas do dia a dia (tutorial esquecido, atalho que só os dedos sabem, assistir ao corte de manhã, "time da releitura") são rascunhos: o Daniel pode trocar por lembranças reais.
6. **Mais trechos pessoais (07/12/2026, pedido do Daniel):** com base nos projetos dele. Ele é barbeiro, edita motion, tem o app de produtividade Rotina e um app para barbearia, e está fazendo um rebranding. A carta de abertura agora começa com "Eu sou barbeiro". Trechos novos:
   - cap. 2: Cajal, autor dos desenhos das partes, foi aprendiz de barbeiro (história verificada em `research_notes/Livro Ler com o subconsciente/historias_reais.md`, item 22);
   - cap. 4: o barbeiro vê o corte em blocos (lateral, nuca, topo, degradê), como o mestre de xadrez;
   - cap. 5: o Rotina não tem aba para o sono, e o sono devia vir primeiro;
   - cap. 7: a conversa antes de ligar a máquina = as perguntas antes de ler;
   - cap. 8: no rebranding da hamburgueria El Bravo, folhear referências e estudar a fundo só quatro;
   - cap. 10: a barbearia como palácio da memória;
   - cap. 11: o cheiro da barbearia (talco, loção) como a madeleine de Proust;
   - cap. 12: quem mexe com marketing reconhece a receita dos cursos; "Vitória em cada mordida!" exagera de um jeito que todo mundo entende;
   - cap. 13: app de hábito não deve zerar a sequência por um dia perdido;
   - cap. 14: agenda de cliente nunca sai como planejado, por isso importa a ordem, e não o relógio.
   - O texto que falava do Daniel na terceira pessoa ("o Daniel escolheu") passou para a primeira ("eu escolhi"). A capa ainda diz "organizados pelo Claude para o Daniel": falta o Daniel decidir.
7. **Sem menções a IA nem às pesquisas de origem (10/12/2026, pedido do Daniel):** a capa perdeu "Pesquisa e texto organizados pelo Claude" e "Duas pesquisas reunidas num livro só"; a carta, a página-resumo e o apêndice não falam mais das "duas pesquisas" nem do repositório; o autor nos metadados do PDF é "Daniel". Onde "a pesquisa" queria dizer ciência em geral, virou "os estudos". Os pesquisadores citados nas histórias continuam.
8. **Capas dos capítulos (10/12/2026):** 14 prompts para o Daniel gerar no Gemini, um por capítulo, com o título, no estilo lápis e caneta, e as imagens de referência (capa, abertura de cada capítulo, página interna e cérebro a lápis). Ficam na branch do projeto, em `livro-ler-com-subconsciente/capas/` (`PROMPTS-capas-dos-capitulos.md` e `referencias/`). Próximo passo: quando ele mandar as imagens, entram como página inteira antes de cada capítulo.
9. **Revisão:** todas as páginas em miniatura e as suspeitas em zoom. Corrigidos quadros cobrindo post-its, títulos sozinhos no pé da página, palavras sobrepostas nos desenhos e restos do tema antigo nos créditos.

## Comandos usados

```bash
# pegar o código (na branch do projeto)
git fetch origin projeto-apostila-metaleitura
git worktree add ../livro projeto-apostila-metaleitura
cd ../livro/livro-ler-com-subconsciente

# gerar o PDF (precisa do Playwright e do pypdf)
node build.js "Ler com o subconsciente.pdf"

# revisar páginas em zoom (gera PNGs lado a lado)
python3 zoom.py "Ler com o subconsciente.pdf" prev/z1 60 51 52 53

# depois copiar o PDF para reports/ na branch de conhecimento
```

## Aprendizados

- **Pergunte o gênero do livro antes do visual.** "Livro de estudo" virou "atlas" na primeira tentativa, e o Daniel queria autoajuda. O gênero decide mais que a paleta.
- **O Chromium corta o que passa da margem do `@page`.** Use margem pequena na página e faça a coluna com `padding` no `body`. Assim, desenhos e notas podem sair da coluna.
- **Desenho a lápis em código:** rough.js com sementes fixas. As peças pequenas (círculo, sublinhado, seta, fita) viram variáveis CSS em data URL e entram como `background`.
- **Sublinhado à mão por linha:** `background` com o traço esticado + `box-decoration-break: clone`.
- **Sumário automático:** o marcador invisível precisa ficar **dentro** do `<h1>`, senão cai uma página antes.
- **Trocas de ordem no HTML** (post-it antes do texto) rodam antes dos marcadores que inserem `<div>`.
- **Texto em SVG:** medir a largura das palavras no próprio Chromium antes de posicionar.
- **Revisar em zoom (60 a 90 dpi),** não só em miniatura: sobreposição de texto não aparece em miniatura.
- **Trecho pessoal sem inventar fato:** escreva a partir do que se sabe da pessoa (profissão, o que está aprendendo) e de opiniões, sem datas, nomes ou números inventados. Avise quais cenas são rascunho.
- **Não use `rm` com `*`** no container: o filtro de segurança bloqueia. Gere as prévias em pastas novas.

## Habilidades usadas

- `skills/design/frontend-design/SKILL.md`: plano de design e crítica.
- `skills/design/ui-ux-pro-max/SKILL.md`: tipografia, cor, contraste e revisão.
- `skills/design/theme-factory/SKILL.md`: tema próprio ("lápis e caneta").
- `skills/texto/humanizer/SKILL.md`: texto sem cara de IA.
- Plataforma: `anthropic-skills:pdf` (montagem do PDF) e `anthropic-skills:deep-research` (as pesquisas).

## Próximo passo (se o Daniel quiser)

- Colocar no livro as capas dos capítulos que o Daniel gerar no Gemini.
- Ajustes que o Daniel pedir depois de ler a versão 2.
- Uma versão curta só com os exercícios, os hábitos e as folhas para imprimir.
- Transformar o protocolo numa skill `metaleitura` (precisa de aprovação antes de salvar).
