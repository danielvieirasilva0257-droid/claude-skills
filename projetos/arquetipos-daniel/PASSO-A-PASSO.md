# Projeto Arquétipos do Daniel: apresentação animada e PDF (passo a passo)

Este arquivo guarda só o processo: o que foi feito, como e com quais habilidades. **O conteúdo da apresentação é pessoal e não está no GitHub**, porque este repositório é público.

## O que é

Uma leitura dos 12 arquétipos do Daniel, feita a partir de uma entrevista e de uma primeira análise do GPT (dossiê colado no chat em 04/12/2026). O resultado veio em dois formatos:

- **Apresentação HTML animada**, com 22 slides. É um arquivo único de 5 MB, com fontes e imagens embutidas, que abre sem internet.
- **PDF de 23 páginas**: os mesmos slides, mais uma página extra com os 12 arquétipos em detalhe, e as perguntas já mostram as respostas.

## Onde está cada coisa

- **Arquivos finais** (`arquetipos-daniel.html`, `arquetipos-daniel.pdf` e `arquetipos-daniel-codigo-fonte.zip`): foram entregues ao Daniel no chat em 04/12/2026. Eles **não** estão no repositório.
  - Para mudar algo, peça ao Daniel o zip de volta: ele tem o `LEIA-ME.txt` com os comandos.
  - Se ele quiser guardar online, as opções são: artifact privado do Claude, o Google Drive dele, ou um repositório **privado** separado. Só com o sim dele.
- **Pesquisa sobre os modelos de arquétipos** (não é pessoal): `research_notes/Arquétipos 2026-12/notas.md`.

## Habilidades usadas (abra só a que precisar)

| Para quê | Habilidade | Caminho |
|---|---|---|
| Plano de design (cores, fontes, uma ousadia só) e fugir dos visuais típicos de IA | frontend-design | `skills/design/frontend-design/SKILL.md` (+ `APRENDIZADOS.md`, adendo de 04/12/2026) |
| As 4 regras de composição do editor, aplicadas aos slides | remotion-video (seção "Regras de composição do editor") | `skills/video/remotion-video/SKILL.md` |
| Ver e conferir no navegador (prints de cada slide e quadro no meio da animação) | Playwright do container (mesma ideia da webapp-testing) | `skills/sites/webapp-testing/SKILL.md` |
| PDF | Chrome via Playwright + `pdfunite` (no container) | ver "Como foi feito" |

## Como foi feito

1. **Leitura do dossiê e pesquisa.**
   - Busca na internet sobre os modelos de Pearson (as 3 etapas), de Mark e Pearson (a roda dos 4 desejos, com desejo e medo de cada arquétipo) e sobre o arco do filme *The Batman* (2022).
   - Fontes e resumo em `research_notes/Arquétipos 2026-12/notas.md`.
2. **Conclusão própria, comparada com a do GPT.**
   - Concordei com o que estava bem fundamentado, mudei a ordem onde as evidências pediam e acrescentei um arquétipo que tinha ficado de fora.
   - Entrou também a leitura dos arquétipos "apagados" e a ligação com a jornada da Pearson.
   - O resultado em si fica só nos arquivos entregues.
3. **Imagens:** 12 pinturas e gravuras de domínio público, baixadas do Wikimedia Commons.
   - Foi preciso liberar `upload.wikimedia.org` e `commons.wikimedia.org` na rede do ambiente `claude-skills` (aprovado em 04/12/2026).
   - O Wikimedia limita a velocidade. Use as larguras padrão de miniatura (1280 ou 1920), uma pausa de 3 s entre os downloads e um User-Agent próprio.
4. **Fontes:** Cinzel e Spectral, baixadas com `npm pack @fontsource/cinzel @fontsource/spectral`.
5. **Código:**
   - `src/index.html` é o palco fixo de 1920×1080, escalado para a tela.
   - `build.py` embute as fontes e as imagens (em base64) num arquivo só.
   - `shoot.js` tira os prints e gera o PDF.
6. **Revisão:** prints de todos os slides montados em folhas 2×2, mais quadros no meio da animação. Foram três rodadas de correção:
   - o nome da capa encostava na gravura;
   - o rodapé batia nas legendas;
   - os nomes da roda dos 12 encavalavam;
   - o "você está aqui" da jornada ficava em cima da legenda;
   - a contagem das tensões estava errada.
7. **PDF:** gerado um slide por vez (`?print&only=N`) e juntado com `pdfunite`. O motivo está nos aprendizados, abaixo.

Comandos (dentro da pasta do zip):

```
python3 build.py
node shoot.js "$PWD/dist/arquetipos-daniel.html" screen
node shoot.js "$PWD/dist/arquetipos-daniel.html" screen 3,12,19   # só alguns slides
node shoot.js "$PWD/dist/arquetipos-daniel.html" pdf "$PWD/dist/arquetipos-daniel.pdf"
```

## Decisões de design

- **Conceito: claro-escuro** (Rembrandt e o clima do Batman de 2022). É uma sala escura, e cada pintura "acende" quando o slide entra.
- **Cores:** preto-terra `#100C08`, marfim `#EADFC8`, ouro de vela `#D4A24C` e vermelho-sangue `#9A2E24` (só para a sombra).
- **Fontes:** Cinzel para os nomes, como letra gravada em pedra, e Spectral para o texto.
- **A ousadia única:** a barra de progresso é um **muro de tijolos**, com um tijolo assentado por slide. Clicar num tijolo leva ao slide dele.
- **Regras do editor nos slides:**
  - todo texto entra pela borda do quadro mais próxima;
  - a pintura emoldurada fica por cima e a moldura é uma borda real;
  - não há máscara cortando nada no meio da tela;
  - o slide que sai some antes de o próximo entrar.
- **Movimento reduzido:** se o sistema pedir menos movimento, os slides só aparecem, sem deslizar.

## Aprendizados

- **Repositório público:** antes de salvar qualquer conteúdo pessoal, confira com `gh api repos/<dono>/<repo> --jq .private`. Conteúdo pessoal vai direto para o Daniel, por arquivo.
- **PDF de apresentação HTML no Chrome:**
  - imprimir o documento inteiro de uma vez **perdeu as imagens de fundo** das páginas fora da tela e criou **20 páginas em branco**;
  - imprimir um slide por vez e juntar com `pdfunite` resolveu as duas coisas e manteve o texto selecionável.
- **Modo impressão:** não ligue a classe que dispara as animações. As regras de tela (`.slide.on ...`) ganham das de impressão por especificidade e deixam as pinturas escuras no PDF.
- **Entrada pela borda:** o deslocamento de cada texto é medido em JavaScript depois de `document.fonts.ready`. Se medir antes, as larguras mudam quando a fonte carrega.
- **Script de prints:** apertar a seta rápido demais pula slides, porque a navegação ignora toques durante a transição. Para prints de slides soltos, recarregue com `#N`.

## Próximo passo

1. O Daniel responde às 6 perguntas do slide 20. As respostas decidem a ordem final dos arquétipos principais, e depois é ajustar o veredito.
2. Decidir com ele onde guardar os arquivos (ver "Onde está cada coisa").
3. Proposta, que precisa de aprovação: virar uma skill `apresentacao-html` (palco 1920×1080, entrada pela borda, muro de progresso, PDF por slide).
