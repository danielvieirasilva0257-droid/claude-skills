# Projeto El Bravo Hamburgueria: passo a passo

Redesenho da marca da hamburgueria El Bravo em 2D, com mascote, logofolio e conceito completo de marca. Começou em 25/11/2026.

## Onde está cada coisa

- **Trabalho visual:** artifact de Design do Claude (canvas): https://claude.ai/code/artifact/875462b9-6e1e-4bdf-ba13-297f78423d7c
- **Código e arquivos do desenho:** branch `projeto-el-bravo`, pasta `el-bravo/vetor/` (scripts, SVG e PNG da cabeça, `LEIA.md` com a ordem dos comandos).
- **Logo antiga (ponto de partida):** imagem enviada pelo Daniel no chat de 25/11/2026 (lutador de lucha libre com máscara vermelha e dourada, estrela na testa, apontando para a frente e segurando um hambúrguer; "EL BRAVO" em letras amarelas gastas e a faixa "HAMBURGUERIA"; estilo ilustração detalhada com sombra e brilho, não 2D).
- **Referências do Daniel:** 19 prints do Behance no Google Drive dele: https://drive.google.com/drive/folders/18Gt48xMml91-mNAo8uz16PBsG8GmKKZT (ler com o conector do Google Drive). Projetos: Korean Tiger (Viktoriia Kolosova), Guksu Café (Veranika Tsiareshchanka), I Scream (Elisa Voronova) e Ornico (Roomspace Creative Lab). Análise completa, print a print: `research_notes/El Bravo 2026-11/referencias.md`.

## Briefing (palavras do Daniel, resumidas)

- **Personagem:** lutador mexicano de MMA (luchador mascarado). **Sem a estrela na testa**, para não ter leitura política ou de ideologia.
- **Estilo:** 2D (flat, vetorial), novas ideias de composição; design doido e descontraído.
- **Cabeça:** meio perfil virado para a **direita**, sorrindo, com expressões diferentes.
- **Referências e o que pegar de cada uma:**
  - **Ornico:** a cabeça do personagem na metade de baixo do saco (ele "espia" da borda da embalagem).
  - **Korean Tiger:** o mascote interagindo com a comida; a cabeça sozinha como adesivo e como peça de composição; poses de corpo inteiro.
  - **Guksu Café:** o jeito de desenhar o personagem.
  - **I Scream:** o clima doido e descontraído e os ângulos fora do padrão do logotipo.
- **Entregas:** mascot folio, logofolio e, no fim, o conceito completo da marca com aplicações: caixa de lanche, saco de delivery, camiseta, pôster conceito, cartão, ticket de desconto e mais.
- **Forma de trabalho:** aos poucos, conversando, uma etapa por vez, sem fazer tudo de uma vez.

## Habilidades usadas

| Etapa | Skill | Caminho |
|---|---|---|
| Estrutura da identidade (logo, versões, cores, fontes, testes) | `brand-identity` | `skills/design/brand-identity/SKILL.md` |
| Plano de design anti-genérico | `frontend-design` | `skills/design/frontend-design/SKILL.md` |
| Pranchas por IA (se o Daniel quiser gerar imagens) | `brandkit` | `skills/design/brandkit/SKILL.md` |
| Pôster conceito em PNG/PDF | `canvas-design` | `skills/design/canvas-design/SKILL.md` |
| Manual e apresentação com as cores e fontes da marca | `theme-factory` | `skills/design/theme-factory/SKILL.md` |
| Skill da marca no fim (`el-bravo-marca`) | molde `tillwell-brand` | `skills/design/tillwell-brand/SKILL.md` |

## Textos e conceitos aprovados pelo Daniel (27/11/2026)

- **Lista oficial de frases (consolidada pelo Daniel em 09/12/2026, vale sobre qualquer versão anterior; as outras sugestões antigas foram descartadas):**
  - Lanches: "El Bravo, vitória em cada mordida." · "El Bravo, seu troféu vem com queijo e pão." · "Toda vitória merece um El Bravo."
  - Sobremesas: "Lutou, venceu e ganhou sobremesa." · "A vitória nunca foi tão doce." · "Aqui até a sobremesa sobe no pódio."
  - "CONQUISTOU!!! GANHOU DOCE DA CASA" é frase promocional, separada dessas seis.
- **Saquinho do lanche:** slogan principal "El Bravo, vitória em cada mordida." (em caixa alta no saquinho: "EL BRAVO, VITÓRIA EM CADA MORDIDA!"), com as outras frases de lanche como complemento.
- **Brinde do Bravo:** recompensa que acompanha o lanche (doce ou salgado). iFood: "Compre um lanche e ganhe um Brinde do Bravo!". Na caixa do brinde: "Parabéns! Ganhou um Brinde do Bravo!".
- **Adesivo redondo da caixa de brindes:** mascote segurando um **presente**, nome BRINDE DO BRAVO, mesmo padrão para doce e salgado, frase muda conforme o conteúdo.
- **Adesivo do brinde doce:** mascote segurando um **troféu**; destaque "CONQUISTOU!!!" e complemento "GANHOU DOCE DA CASA.".
- **Adesivo do brinde salgado:** mesmo design do doce, com a frase do salgado (frase ainda não definida).
- As duas imagens de referência que vieram junto com esse briefing (adesivos de Street Fighter e "Empaná y Vámonos") estão **erradas**, segundo o Daniel: não usar.

## Plano de etapas

1. **Direção:** leitura das referências, palavras-chave, rumo do personagem, paleta e fontes iniciais.
2. **Mascote:** rascunhos de direção → escolha → folha do personagem (cabeça em meio perfil com expressões, corpo inteiro interagindo com a comida) = mascot folio.
3. **Logofolio:** logotipo com ângulos fora do padrão; versões (principal, só o nome, só a cabeça/adesivo, monograma, uma cor); testes de tamanho pequeno e de uma cor.
4. **Sistema:** paleta final, fontes, grafismos e padrões, tom de voz.
5. **Aplicações:** caixa de lanche, saco de delivery (cabeça na metade de baixo), camiseta, pôster, cartão, ticket de desconto e outras.
6. **Skill da marca:** `el-bravo-marca`, no molde da `tillwell-brand` (precisa de aprovação do Daniel).

## O que já foi feito

1. **25/11/2026:** 6 skills de marca entraram no repositório (`brand-identity`, `brandkit`, `canvas-design`, `theme-factory`, `brand-guidelines`, `tillwell-brand`). A `frontend-design` pedida já existia, igual à da origem. Projeto criado.
2. **25/11/2026: primeira tentativa REPROVADA e APAGADA.** O Claude fez, sem ver as referências, uma direção, uma paleta, testes de letra e 3 cabeças em SVG. O Daniel não gostou ("tá muito ruim") e pediu para descartar tudo e recomeçar do zero. O canvas foi limpo (só ficou a imagem do logo antigo guardada como arquivo). **Não usar nada dessa tentativa como referência** (nem paleta, nem letras, nem os caminhos A/B/C).

3. **25/11/2026, passo 1 refeito com as referências de verdade (esperando aprovação do Daniel):** no canvas, 3 artboards de trabalho (sem nenhum desenho da marca ainda):
   - **Referências** (`Main.dc.html`): 14 recortes das 4 referências e o que levamos de cada uma.
   - **O que vai no logo** (`Logo-Pecas.dc.html`): tabela peça por peça (ícone, nome, logo completo, selo, frase, cores, extra) das 4 referências e o "kit do logo do El Bravo" em 7 peças, com 2 jeitos de logo completo para testar (A: cabeça entrando pela borda de baixo, como Ornico; B: cabeça + divisória + nome, como Guksu e Korean Tiger).
   - **Aplicações** (`Aplicacoes.dc.html`): 37 aplicações vistas nas referências, em 6 grupos, cada uma com a referência onde aparece e a foto que precisa ser achada para montar.

4. **25/11/2026, briefing do mascote fechado com o Daniel:** a cabeça do mascote mantém o **rosto do logo atual** (mesma máscara, mesmos ângulos, formas e cores), só **sem a estrela da testa**, sem acrescentar nenhum detalhe. Logo 2D com personagem 2D. A foto de comida abraçada pelo mascote e os adesivos foram só comentário (ele gostou), **não são para fazer agora**.
5. **25/11/2026:** as tentativas de desenhar a cabeça à mão em SVG ficaram fracas (sem base). Parado a pedido do Daniel. Entraram 3 skills de desenho (`character-design`, `image-to-svg`, `svg-creation`); pesquisa em `research_notes/El Bravo 2026-11/caca-skills-desenho.md`. O Daniel acha que vamos precisar de um **motor de geração de imagem** para fazer o personagem.

6. **25/11/2026, cabeça do mascote (Face 01) feita e no canvas (artboard "Mascote · Cabeça Face 01"), esperando a opinião do Daniel:**
   - Rosto do logo atual redesenhado em 2D chapado, sem a estrela, mesma máscara, ângulo, formas e cores. Arquivo `el-bravo_mascote_cabeca_face01.svg` (37 caminhos, 54 KB).
   - Método (skill `image-to-svg`, sem subagentes): cabeça recortada e ampliada 4x → silhueta separada do fundo → cada pixel classificado por cor (máscara, dourado, pele, preto, branco) → máscaras limpas por região → faixa da boca construída a partir de pontos medidos numa grade e conferidos coluna por coluna → olhos montados com íris, pupila e brilho nas posições medidas → imagem chapada com contornos uniformes → vetorizada com a vtracer → comparada lado a lado e em zoom com o original.
   - Teste de tamanho pequeno da `character-design`: lê bem em 128, 64 e 32 px.
   - Cores medidas: máscara #D7261E, dourado #F2AE2E, costura #8E1611, pele #C8743E, contorno #1A0D08, língua #E06A6E, dentes #FFF6E8.

7. **27/11/2026, prompts para o Higgsfield (sem gerar nada):** prompt base de folha do mascote + 5 estilos (tom sobre tom, adesivo, doido, risografia, HQ/anime) e 15 referências em JPEG numeradas (01 = logo original inteiro; 02–15 = todas as fotos das 4 marcas). Arquivos na branch `projeto-el-bravo`, pasta `el-bravo/prompts/` (`mascote-modelos-v2.md` é o atual).

8. **09/12/2026, o Daniel fez por conta própria o logo, a tipografia e os adesivos** e mandou a pasta do Drive: https://drive.google.com/drive/folders/1cEQQVewm_yZ-XC8m55QTqueshYiDJ3l4 (pasta `designs/el bravo hamburgueria`).
   - `Logo e tipografia/`: `Logotipo El Bravo.png` (selo colorido, 2048 px, fundo já transparente), `Logotipo monocromático ele bravo.png`, `Tipografia El Bravo` (só o nome, sem selo) e `Tipografia monocromática Ela Bravo.jpg`.
   - `macotfolio versão 1/`: `el_bravo_prancha_completa.png` (prancha com 20 adesivos) e a pasta `Strikers PNG/` com cada adesivo recortado (adesivo_01–19, poses_01/02/04/06, selos_02/07/08).
   - Mascote dos adesivos: estilo retrô chapado (traço preto, meio-tom, pele creme), luvas de MMA, calção preto, capa e lenço vermelhos; rostos (preguiçoso, piscando, rindo, língua de fora, susto, olhos de estrela) e poses com comida (segurando o lanche, mordendo, dormindo no bacon, lendo o cardápio na mesa, correndo com sacola e copo, espiando pela borda de baixo).
   - Revisão do Claude (esperando o Daniel decidir): (a) logo e adesivos estão em dois estilos e duas paletas (logo: vermelho vivo ~#CC0C24, contorno vinho, letras com degradê, pele pêssego; adesivos: vermelho tijolo ~#CC3C3C, contorno preto, pele creme); (b) o selo tem 8 estrelas douradas sobre vermelho, o que pode trazer de volta a leitura política que tirou a estrela da testa (trocar por brilho de 4 pontas ou raio); (c) teste de tamanho: o selo some em 32 px e "HAMBURGUERIA" não lê em 64 px; a cabeça sozinha dos adesivos lê bem em 32 px, então é ela que serve de avatar e favicon; (d) as letras de "BRAVO" têm degradê, precisa de versão chapada para impressão em 1 ou 2 cores (a monocromática já resolve 1 cor).
   - Faltam os adesivos aprovados em 27/11: Brinde do Bravo (presente), doce (troféu, "CONQUISTOU!!!") e salgado.
   - A cabeça Face 01 (item 6) provavelmente fica para trás, porque o mascote agora é o dos adesivos do Daniel (confirmar com ele).

9. **09/12/2026, aprovado pelo Daniel:** logo, tipografia e adesivos dele estão aprovados. Nas aplicações vai a **versão sem cor** (impressão em 1 cor); ele confirmou o problema do degradê no "BRAVO" colorido. A apresentação no **Behance** fica para depois das aplicações.
   - Prompts das 3 primeiras aplicações para o Higgsfield (camiseta preta com impressão branca, copo de papel branco com impressão preta, sacola kraft com o nome em cima e a cabeça espiando pela borda de baixo): branch `projeto-el-bravo`, `el-bravo/prompts/aplicacoes-v1.md`.
   - Referências em 1 cor (selo, nome e 3 adesivos convertidos por código: vermelho e preto viram preto; dourado, creme e branco viram branco): `el-bravo/aplicacoes/refs/` na mesma branch.

## Aprendizados

- O Behance não abre pela nuvem (o endereço não está liberado para o Claude). Para mostrar referências, mande as imagens no chat ou descreva o que gostou.
- **Regra do Daniel:** se faltar material (referência que não abre, imagem que não chegou), **avisar e pedir antes de começar**. Nunca desenhar "no escuro".
- **Regra do Daniel:** usar como referência **só** as imagens e os conceitos que ele mandou, nunca o que o Claude já fez antes.
- **Ritmo:** uma parte por vez, na ordem do pedido: primeiro o mascote, depois o logo, depois as aplicações.
- As referências ficam no **Google Drive** do Daniel. Para ler, é preciso o conector do Google Drive. Para as fotos das aplicações (mockups), a ideia é usar um banco de imagens (sugerido o conector Unsplash).
- O Daniel aceita o mascote feito em código (vetor), desde que a qualidade chegue no nível das referências que ele mandar.
- Quando o Daniel manda peças prontas, abrir pela pasta do Drive (conector), conferir transparência, cores e o teste de tamanho pequeno (256/128/64/32 px) antes de comentar. O download do conector fica salvo em `/tmp/claude-tool-results/`, dá para processar com Python sem baixar de novo.

## Próximo passo

1. Daniel gera camiseta, copo e sacola no Higgsfield com os prompts v1 e mostra o resultado. Se o logo sair deformado: plano B do arquivo de prompts (mockup liso e o Claude aplica o logo por código).
2. Depois: saquinho do lanche ("EL BRAVO, VITÓRIA EM CADA MORDIDA!"), adesivos do Brinde do Bravo (presente, doce com troféu, salgado), caixa, cartão, ticket e pôster.
3. Por último: apresentação do projeto no Behance.
