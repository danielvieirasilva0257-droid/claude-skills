# Projeto Livro "Ler com o subconsciente": passo a passo

Livro em PDF A4 que junta as duas pesquisas (metaleitura e subconsciente na leitura) com um objetivo: usar o subconsciente para ler mais rápido e lembrar do que leu, mesmo lendo uma vez só. Feito em 06/12/2026.

Este arquivo guarda só o que foi feito, como foi feito e onde estão as coisas. Ele não tem cópia de skills nem o código.

## Onde está cada coisa

- **Livro em PDF (119 páginas, A4, com as capas dos capítulos 1, 3, 4 e 5):** `reports/Ler com o subconsciente.pdf`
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
9. **Ideias do Daniel para as capas (10/12/2026):** ele trocou três prompts por ideias próprias. Cap. 3: um menino de costas olhando um cérebro gigante feito de bolinhas de memória, com a área da memória acesa. Cap. 4: dois cérebros, "várias informações soltas" e "informações correlacionadas formando uma rede neural própria". Cap. 5: uma pessoa dormindo com uma gaveta na cabeça, recebendo as bolinhas. Os prompts novos estão no fim do `PROMPTS-capas-dos-capitulos.md`.
10. **Capas no livro (10/12/2026):** as imagens prontas ficam em `livro-ler-com-subconsciente/capas/prontas/` (nome `gemini_lapis-e-caneta_capNN-titulo.jpg`). O `build.js` corta cada uma para A4, deixa o papel no branco do livro e põe a imagem como página inteira, sem número, antes do capítulo. O sumário e os números de página não mudam. Entraram as capas 1, 3, 4 e 5.
11. **Título só na capa (12/12/2026, pedido do Daniel):** nos capítulos que têm capa ilustrada, o número e o nome do capítulo aparecem só na capa. A página de abertura começa direto na epígrafe.
12. **Desenhos ligados ao texto (12/12/2026, pedido do Daniel):** "ilustração em todas as páginas, relacionada com o texto, com setas ligando palavras às ilustrações". Foram 67 desenhos pequenos a lápis (`doodles.js`), feitos com as regras da skill `svg-creation` (caixa de 160 × 160, um traço só, pontas redondas). Cada um está ligado a uma palavra: a palavra ganha um sublinhado de caneta azul e uma linha pontilhada que vai, pelo vão entre as linhas, até uma seta que entra no desenho. Exemplos: "Eu sou barbeiro" → tesoura; "o subconsciente" → iceberg; "as regressões" → olho voltando; "corações de rã" → a rã do Loewi; "a máquina ligada" → a maquininha da barbearia; "61%" → barras reler × lembrar; nas tabelas, "mito" → placa de proibido retornar e câmera (memória fotográfica); nas folhas de imprimir, gráfico, prancheta, impressora e balão de pergunta. Como montar e marcar: `LEIA.md` da branch do projeto.
13. **Revisão:** todas as páginas em miniatura e as suspeitas em zoom. Corrigidos quadros cobrindo post-its, títulos sozinhos no pé da página, palavras sobrepostas nos desenhos e restos do tema antigo nos créditos.
14. **Desenhos de conceito (12 e 13/12/2026, pedido do Daniel):** "quando ele fala do hipocampo, é só um desenho, nada a ver. Pega um conceito do que ele tá querendo explicar e imagina um desenho. Pode colocar 3, 4 em cada página. Não precisa desenhar por cima. Aproveita o espaço."
   - Os desenhos que eram só um objeto viraram **conceitos** (o que o texto explica) e **exemplos resolvidos** (a conta ou o exercício feito com números). Ficam em `concepts.js`, na branch do projeto.
   - Exemplos: no cap. 12, um anúncio de verdade lido com o checklist de compra; no cap. 13, um plano "quando-então" em três rotinas (ônibus, café, barbearia) e o caminho de 66 dias; no cap. 14, a rotina do Darwin, a meia-vida do café, a linha de base com a conta (2.000 palavras ÷ 8 min = 250 ppm; 250 × 80% = 200), o calendário de revisões, as três folhas de imprimir trabalhando juntas e como rabiscar a margem; no registro de progresso, a primeira linha preenchida como exemplo.
   - No apêndice: ficha de como ler cada nome, modos focado e difuso, curva do esquecimento, blocos do xadrez, neurônios separados do Cajal, linha do tempo de 2.500 anos, incubação, fixação e sacada, tamanho de efeito, "cada peça testada, o pacote não", como ler uma fonte, a gravura redesenhada a lápis e os materiais do livro.
   - Resultado: 3 a 4 desenhos por página, 119 páginas. Os capítulos 1 a 11 ficaram nas mesmas páginas da versão revisada.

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

# desenhos ligados ao texto: prévia, marcação e conferência
node tools/preview-doodles.js "$PWD" prev/desenhos.png tesoura,iceberg   # grade dos desenhos (sem lista = todos)
python3 tools/mark.py . tools/callouts3.txt                             # marca as palavras (copie parts/ antes)
python3 tools/bare-pages.py "Ler com o subconsciente.pdf" 80            # páginas com poucos traços
python3 tools/crop-words.py "Ler com o subconsciente.pdf" prev/setas "Eu sou barbeiro" "61%"   # recorte em volta da palavra

# desenhos de conceito: ver um desenho grande antes de pôr no livro
node tools/preview-fig.js "$PWD" prev/fig.png linhaBaseExemplo 840

# folha de contato de um trecho do PDF (páginas do PDF = página impressa + 5)
python3 tools/sheet.py 106 114 prev/cap14.png 55

# conferir que nada passa da largura (senão o Chrome encolhe o livro inteiro)
node htmlonly.js && node tools/overflow-live.js "$PWD"    # tem de dar "overflowing 0"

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
- **Capa do Gemini:** ele copia o que vê na referência. Na capa 1, repetiu o desenho das sacadas da página de abertura, e uma imagem saiu sem título, misturando palavras do sono com os ganchos das perguntas. Em outra, esqueceu o elemento principal (a gaveta do cap. 5). Confira cada imagem contra o prompt antes de pôr no livro.
- **Não cite filme no prompt** (ex.: Divertidamente): o Gemini puxa o visual do filme. Descreva o objeto (bolinhas de vidro com uma lembrança dentro).
- **Imagem 3:4 em página A4:** cortar uns 3% de cada lado e levar o papel ao branco do livro (percentil 20 das bordas). Sem isso, a página da capa fica acinzentada ao lado das outras.
- **Seta que liga palavra a desenho:** meça a palavra e a **tinta** do desenho (`getBBox` + `getScreenCTM`), não a caixa do SVG; o desenho quase nunca enche a caixa, e a seta acaba apontando para o vazio. A linha anda no vão entre as linhas e entra no desenho pelo lado ou por baixo.
- **Medir na tela igual à impressão:** fixe a largura do `body` na largura da coluna do PDF (aqui 182 mm). Sem isso, as quebras de linha da tela e do PDF diferem e as setas saem tortas.
- **Parágrafo com desenho não pode quebrar entre páginas** (`break-inside: avoid`), senão a seta fica numa página e o desenho na outra.
- **O Chromium imprime o livro como uma faixa contínua cortada em páginas:** o que fica acima de uma caixa que começa a página (a fita do post-it, a 3,5 mm acima) aparece no pé da página anterior. Solução: uma caixa por fora com espaço para a fita.
- **Esconder o título sem perder o sumário:** fonte de 1 pt em branco. Com `display: none` ou tamanho 0, o marcador do sumário some junto.
- **"Todas as páginas" precisa de conferência automática:** contar traços por página acha as vazias, mas tabela engana (as linhas da tabela contam como traço). Olhe a folha de contato também. Cada desenho novo empurra o texto e pode deixar outra página vazia: confira de novo depois de cada rodada.
- **Não use `rm` com `*`** no container: o filtro de segurança bloqueia. Gere as prévias em pastas novas.
- **Conceito, não objeto:** um desenho que só mostra a coisa (um hipocampo, uma lupa) não ensina. Pergunte "o que o texto quer que eu entenda aqui?" e desenhe isso: um antes e depois, uma conta feita, um passo a passo. Os melhores foram os exemplos resolvidos, com os números do próprio texto.
- **O Chrome encolhe a impressão inteira para caber o elemento mais largo.** Um desenho na margem ao lado de uma tabela mudou a escala do livro todo e a paginação de todos os capítulos. Trava: `html { min-width: 762px }` e nada passando de 762 px (conferir com `overflow-live.js`).
- **Parágrafo com desenho nunca quebra entre páginas.** Se sobra buraco no pé da página, divida o parágrafo em dois ou diminua o desenho.
- **Tabela grande também não quebra:** com a classe `brk` (ou `mn`, com espaço para desenho na margem) ela quebra entre linhas.
- **Buraco no fim de seção** (antes de uma página para imprimir): encha com uma figura de exemplo resolvido, de largura inteira ou de 110 mm.
- **Tamanho da caixa do desenho:** 200 de largura para os que ficam ao lado do texto, 130 para os da margem e das colunas estreitas, 420 para os de largura inteira. Com caixa larga demais, os rótulos saem minúsculos.
- **Olhe cada desenho grande antes de pôr no livro:** linha passando sobre texto, rótulo cortado e símbolo que lê errado (um risco vermelho virou "proibido") só aparecem em zoom.

## Habilidades usadas

- `skills/design/frontend-design/SKILL.md`: plano de design e crítica.
- `skills/design/ui-ux-pro-max/SKILL.md`: tipografia, cor, contraste e revisão.
- `skills/design/theme-factory/SKILL.md`: tema próprio ("lápis e caneta").
- `skills/texto/humanizer/SKILL.md`: texto sem cara de IA.
- `skills/design/svg-creation/SKILL.md`: regras dos 67 desenhos pequenos e dos desenhos de conceito (caixa justa, um traço só, formas simples antes de caminhos livres).
- Plataforma: `anthropic-skills:pdf` (montagem do PDF) e `anthropic-skills:deep-research` (as pesquisas).

## Próximo passo (se o Daniel quiser)

- Colocar no livro as capas que faltam (2 e 6 a 14) e a versão do cap. 5 com a gaveta, quando o Daniel mandar.
- Ajustes que o Daniel pedir depois de ler a versão 2.
- Uma versão curta só com os exercícios, os hábitos e as folhas para imprimir.
- Transformar o protocolo numa skill `metaleitura` (precisa de aprovação antes de salvar).
