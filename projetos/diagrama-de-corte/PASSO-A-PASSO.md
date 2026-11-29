# Projeto Diagrama de corte: modelo para treinamento (passo a passo)

Este arquivo guarda só o que foi feito, como foi feito e onde estão as habilidades. Ele não tem cópia de skills nem o código.

**Objetivo:** criar um modelo de diagrama de corte de cabelo (em inglês, *head sheet*) para usar em treinamentos. O diagrama mostra **onde e como** cortar: seções, elevação, guia, direção da mecha, linha de corte, comprimentos e ferramentas.

## Onde está cada coisa

- **Pesquisa e vocabulário:** `research_notes/Diagrama de corte 2026-11/notas.md` (comece por aqui).
- **Imagens de referência:** fora do repositório, porque ele é público e as imagens têm direitos autorais. Para baixar de novo: `bash "research_notes/Diagrama de corte 2026-11/baixar-referencias.sh" <pasta>` (precisa de `www.hairfinder.com` liberado na rede do ambiente).
- **Pranchas com legenda em português** (Prancha 1: moldes e diagramas; Prancha 2: fotos do passo a passo): enviadas ao Daniel na conversa de 29/11/2026. O jeito de refazer está no fim das notas.

## O que foi feito

### 29/11/2026: pesquisa de referências
1. Busca na internet por modelos de diagrama de corte (inglês e português).
2. Rede do ambiente `app-barbeiros`: foram liberados `blog.mimas.ac.uk`, `hairfinder.com`, `www.hairfinder.com`, `wahlusa.com` e `behindthechair.com`. O `www.txcte.org` foi pedido e o Daniel **recusou**: não pedir de novo.
3. Baixadas do Hairfinder: 3 moldes de cabeça para imprimir (frente, perfil, topo + costas, com mostrador de elevação), 6 diagramas de corte, a divisão em 7 seções e em estrela, e fotos do passo a passo de 2 cortes (masculino curto com graduação plana; chanel graduado curto).
4. Não abriram: Mimas (o site recusou a conexão, erro de TLS), Behind the Chair (o site bloqueou o acesso automático, erro 429), Wahl (erro 403). Os links estão nas notas para o Daniel abrir no navegador.
5. Montadas 2 pranchas com o ImageMagick (`montage`, fonte DejaVu-Sans) e enviadas ao Daniel.

**Comandos úteis:**
```bash
# extrair o texto de uma página do Hairfinder
python3 -I -c "import re,html;t=open('pagina.htm',encoding='latin-1').read();t=re.sub(r'(?s)<script.*?</script>|<style.*?</style>','',t);t=re.sub(r'<[^>]+>',' ',t);print(html.unescape(re.sub(r'\s+',' ',t)))"
# prancha: 3 colunas, legenda embaixo de cada imagem
montage -font DejaVu-Sans -pointsize 15 -label "1. legenda" img1.gif -label "2. legenda" img2.gif -tile 3x -geometry 440x440+14+14 prancha.png
```

## Aprendizados
- Não existe um padrão universal de símbolos: cada escola cria a sua legenda. A nossa precisa ser fixa e aparecer em todo diagrama.
- O mínimo de vistas é frente, perfil, costas e topo.
- O material das escolas grandes (Pivot Point, Sassoon, Milady, Paul Mitchell) é pago ou fechado. A melhor fonte aberta é a Mimas (Creative Commons BY-NC-SA).
- Tentar entrar em site que bloqueia acesso automático (fingindo ser navegador) é recusado pelo modo automático: não tentar.

## Habilidades usadas e úteis (abra só a que precisar)

| Para quê | Habilidade | Caminho |
|---|---|---|
| Desenhar o diagrama em vetor limpo (SVG) | svg-creation | `skills/design/svg-creation/SKILL.md` |
| Peça estática em PNG/PDF feita por código | canvas-design | `skills/design/canvas-design/SKILL.md` |
| Criar a skill do diagrama a partir da skill do ChatGPT do Daniel | skill-creator (plataforma) | `anthropic-skills:skill-creator` |

## Próximo passo
1. Receber a skill de diagrama que o Daniel fez no ChatGPT.
2. Juntar a skill com a pesquisa e propor a versão para o Claude (escrever no scratchpad, enviar e **esperar aprovação** antes de salvar em `skills/`).
3. Decidir com o Daniel: masculino (barbearia), feminino ou os dois; número de vistas; estilo do desenho (traço técnico ou ilustração colorida).
4. Fazer o primeiro diagrama de teste de um corte simples (por exemplo, o masculino curto com graduação plana) e revisar com ele.
