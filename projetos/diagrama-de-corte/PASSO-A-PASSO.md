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

### 29/11/2026: skill do ChatGPT recebida e proposta da v3
1. O Daniel mandou a skill "Diagrama Técnico de Geometria Capilar Masculina 2D" (v2, feita no ChatGPT). Ela **chegou cortada** no item 8 (negative prompt). O texto original foi guardado em `research_notes/Diagrama de corte 2026-11/skill-chatgpt-v2-original.md`.
2. Ideia principal da v3: desenhar **por código (SVG)** em vez de pedir a um gerador de imagem. Cada linha azul é calculada a partir do contorno: começa nele, vai para fora e termina na linha de corte. Um conferidor no script garante que nenhuma linha cruza o crânio ou a orelha.
3. Testes feitos: geometria quadrada e redonda, três vistas, 0 violações. As imagens foram enviadas ao Daniel.
4. Proposta enviada para aprovação. Cópia de segurança em `research_notes/Diagrama de corte 2026-11/rascunho-skill-v3/` (com `scripts/diagrama.py` e `scripts/render.js`).

**Comandos:**
```bash
python3 scripts/diagrama.py --geometria quadrada --saida diagrama.svg   # escreve "N linhas azuis, 0 violacoes" por vista
node scripts/render.js diagrama.svg diagrama.png 2                      # PNG com o Chromium do container
```

### 29/11/2026: base refeita com crânio real
1. O Daniel pediu para pesquisar modelos de crânio e refazer. Pesquisa em `research_notes/Diagrama de corte 2026-11/modelos-de-cranio.md`.
2. Base nova: escaneamento 3D da cabeça do voluntário **pp76** do banco **HUTUBS** (TU Berlin, CC BY 4.0, baixado do espelho no Hugging Face), alinhado no plano de Frankfurt e projetado nas três vistas na mesma escala.
3. Novos scripts no rascunho da skill: `scripts/base_cranio.py` (faz a base), `scripts/mesh_tools.py` (lê a malha e alinha) e `scripts/diagrama.py` (agora lê `assets/base_cranio.json`). Testes: quadrada e redonda com 0 violações. Imagens de antes e depois enviadas ao Daniel.

**Comandos:**
```bash
pip install opencv-python-headless
curl -L -o meshes.zip https://huggingface.co/datasets/Emulated-Inc/hrtf-from-head-meshes/resolve/main/meshes.zip && unzip -q meshes.zip
python3 scripts/base_cranio.py --malha "3D head meshes/pp76_3DheadMesh.ply" --saida assets/base_cranio.json
python3 scripts/diagrama.py --geometria quadrada --saida diagrama.svg && node scripts/render.js diagrama.svg diagrama.png 2
```

## Aprendizados
- Não existe um padrão universal de símbolos: cada escola cria a sua legenda. A nossa precisa ser fixa e aparecer em todo diagrama.
- O mínimo de vistas é frente, perfil, costas e topo.
- O material das escolas grandes (Pivot Point, Sassoon, Milady, Paul Mitchell) é pago ou fechado. A melhor fonte aberta é a Mimas (Creative Commons BY-NC-SA).
- Tentar entrar em site que bloqueia acesso automático (fingindo ser navegador) é recusado pelo modo automático: não tentar.
- Gerador de imagem erra regras geométricas exatas (linha que começa no contorno, não cruza a cabeça). Desenho por código acerta sempre e dá para conferir automaticamente.
- Uma região só pode ser projetada numa vista em que ela fica na borda do desenho. É por isso que cada vista tem uma função (perfil: topo e costas; costas e frente: laterais e topo).
- Nas vistas de frente e de costas, desenhar a orelha antes da cabeça, para o contorno da cabeça passar por cima dela.
- Base de cabeça boa = escaneamento 3D real: as três vistas saem da mesma cabeça e ficam coerentes entre si. Desenho à mão deixa proporções de boneco.

## Habilidades usadas e úteis (abra só a que precisar)

| Para quê | Habilidade | Caminho |
|---|---|---|
| Desenhar o diagrama em vetor limpo (SVG) | svg-creation | `skills/design/svg-creation/SKILL.md` |
| Peça estática em PNG/PDF feita por código | canvas-design | `skills/design/canvas-design/SKILL.md` |
| Criar a skill do diagrama a partir da skill do ChatGPT do Daniel | skill-creator (plataforma) | `anthropic-skills:skill-creator` |

## Próximo passo
1. **Esperar a aprovação da skill v3.** Aprovada: mover o rascunho para `skills/design/diagrama-geometria-capilar/`, apagar o rascunho, criar o `APRENDIZADOS.md` e pôr a skill no `guia/HABILIDADES.txt`.
2. Pedir ao Daniel o fim da skill original (o negative prompt), se ele tiver.
3. Ele precisa definir: quais divisões a técnica usa em cada vista (as da frente foram um palpite); a receita de triangular, graduação e camadas; se o treinamento terá uma versão com números e legenda.
4. Fazer o diagrama de um corte real dele e revisar.
