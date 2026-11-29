---
name: diagrama-geometria-capilar
description: Diagrama técnico 2D de corte masculino (barbearia) para treinamento. Desenha uma base de cabeça real (escaneamento 3D de um homem adulto, HUTUBS) em 3 vistas (perfil, costas, frente), divisões pretas tracejadas e projeções azuis que saem do contorno e mostram a geometria do corte (redonda, quadrada, triangular, graduação, camadas). Feito por código (SVG) com conferência automática das regras; prompt para gerador de imagem só como alternativa.
---

# Diagrama técnico de geometria capilar masculina 2D (v3)

Versão do Claude, feita a partir da skill v2 do Daniel no ChatGPT (original guardado em `research_notes/Diagrama de corte 2026-11/skill-chatgpt-v2-original.md`).

O diagrama é um **mapa de execução**, não uma ilustração de penteado. Ele mostra para onde cada mecha é puxada e onde é cortada, para o aluno entender a geometria do corte.

---

## 1. Princípio fundamental (a regra que manda em todas)

- **Linha azul = mecha puxada para fora da cabeça**, esticada na direção do corte e cortada na ponta da linha.
- A linha azul **começa no contorno da cabeça** (a borda do desenho naquela vista), **vai para fora** e **termina onde o cabelo é cortado**.
- Ela nunca começa dentro do crânio, nunca atravessa o crânio e nunca passa por cima da orelha.
- **As pontas das linhas azuis, juntas, desenham a forma do corte** (o quadrado, a curva, o triângulo). É assim que a geometria aparece sem nenhum texto.
- **Linha preta tracejada = divisão** entre regiões de trabalho, desenhada sobre o crânio. Nunca é projeção.

**Consequência importante:** uma região só pode ser projetada numa vista em que ela fica na borda do desenho. Por isso cada vista tem a sua função (item 5): o que não está no contorno de uma vista é mostrado em outra.

## 2. Como executar

**Caminho padrão: desenho por código (SVG).**
- `assets/base_cranio.json` é a base da cabeça: contornos das três vistas tirados de uma cabeça real escaneada em 3D (item 4).
- `scripts/diagrama.py` desenha as três vistas sobre essa base e calcula cada linha azul a partir do contorno: ponto de partida, direção e onde termina.
- O mesmo script **confere todas as linhas** e escreve, por vista, "N linhas azuis, 0 violações". Com qualquer violação, ele termina com erro.
- `scripts/render.js` transforma o SVG em PNG com o Chromium que já está no container.

```bash
python3 scripts/diagrama.py --geometria quadrada --saida diagrama.svg   # ou redonda (usa assets/base_cranio.json)
node scripts/render.js diagrama.svg diagrama.png 2                      # 2 = nitidez dobrada
```

**Caminho alternativo: gerador de imagem** (Higgsfield, OpenArt), com o prompt do Apêndice A.
- Use só se o Daniel pedir um visual de ilustração.
- Gasta créditos.
- Gerador de imagem costuma quebrar a regra das linhas azuis, então confira a imagem com a lista do item 10 antes de mostrar.

## 3. Antes de desenhar: o briefing

Confirme com o Daniel (pergunte só o que faltar):
1. **Geometria de cada região:** topo, laterais e parte posterior (por exemplo: topo quadrado, laterais e costas graduadas).
2. **Vistas:** as três (padrão) ou só algumas.
3. **Divisões** que a técnica usa (item 6).
4. **Modo:** limpo, sem texto (padrão), ou treinamento, com números e legenda (só se pedir).

## 4. Base da cabeça (crânio real, não desenhado à mão)

- **De onde vem:** o escaneamento 3D da cabeça de um homem adulto, o voluntário **pp76** do banco HUTUBS (TU Berlin, licença CC BY 4.0; crédito em `assets/CREDITO-BASE.txt`).
  - A pessoa usava touca, então o couro cabeludo é liso: é o formato do crânio, sem cabelo.
  - As medidas dele estão perto da média masculina do banco: cabeça com 15,3 cm de largura, 20,5 cm de profundidade e 58,8 cm de circunferência.
- **Como a base foi feita** (`scripts/base_cranio.py`):
  1. A cabeça é alinhada: orelhas niveladas e plano de Frankfurt (canal do ouvido até a borda de baixo do olho) na horizontal.
  2. Ela é projetada nas três vistas **na mesma escala**: topo, olhos, orelhas e queixo ficam na mesma altura nas três.
  3. O contorno é tirado da silhueta real e simplificado.
  4. Frente e costas são simetrizadas (média do lado esquerdo com o direito), porque é um modelo de treinamento.
  5. O pescoço é completado, porque o escaneamento corta logo abaixo do queixo.
  6. A orelha do perfil é redesenhada com a altura, a largura e a rotação medidas nesse voluntário (6,1 × 3,0 cm, 17°).
  7. A linha do queixo na frente vem do próprio escaneamento (onde o queixo fica na frente do pescoço).
  8. Olhos, sobrancelhas, nariz e boca são traços finos nas alturas medidas.
- **Marcos guardados na base** (usados nas regiões e divisões): topo, linha do cabelo na testa (método Loomis: metade entre a sobrancelha e o topo), sobrancelha, olhos, ponta e base do nariz, queixo, alto e baixo da orelha, linha parietal (parte mais larga do crânio), occipital e linha da nuca (2,5 cm abaixo do lóbulo).
- **Regras que continuam:** fundo branco, contorno preto contínuo, sem cabelo, sem sombra, sem textura, sem 3D, espaço livre em volta. **A base é a mesma em todo diagrama**: nunca deformar a cabeça.
- Nas vistas de frente e de costas, a orelha fica **atrás** do contorno da cabeça (o contorno passa por cima dela).
- **Trocar a base** (outra cabeça ou outro voluntário): baixar as malhas do HUTUBS (os comandos estão no começo de `scripts/base_cranio.py`) e rodar `python3 scripts/base_cranio.py --malha ppNN_3DheadMesh.ply --orelha ALTURA LARGURA ROTACAO --saida assets/base_cranio.json`. Mostrar ao Daniel antes de trocar.

## 5. Função de cada vista

| Vista | Regiões que direciona | Por quê |
|---|---|---|
| Perfil | Topo e parte posterior | No perfil, o topo e as costas são a borda do desenho |
| Costas | Laterais e topo (e a nuca abaixo das orelhas) | De costas, as laterais e o topo são a borda |
| Frente | Laterais (acima das orelhas) e topo | De frente, as laterais acima da orelha e o topo são a borda |

- Cada vista calcula as **suas próprias** linhas a partir do **seu próprio** contorno.
- Num corte simétrico, frente e costas ficam parecidas, e isso é correto: o contorno muda (rosto ou nuca, orelhas), mas a regra é a mesma.
- Não omitir o topo nas vistas de frente e de costas.
- Não usar o perfil só para as laterais.
- Não usar as costas só para a nuca.

## 6. Divisões (linhas pretas tracejadas)

Seguem os pontos de referência da cabeça. Use só as que a técnica pede:

| Divisão | Onde passa | Separa |
|---|---|---|
| Linha parietal (ferradura) | da quina da testa, pela curva da cabeça, até atrás da coroa | topo × laterais e costas |
| Atrás da orelha | da linha parietal até atrás da orelha | lateral × parte posterior |
| Centro das costas | do meio da ferradura até a nuca | posterior esquerda × direita |
| Osso occipital | horizontal na saliência de trás do crânio | parte posterior alta × nuca |

- Pode ser curva, horizontal, vertical ou diagonal, mas sempre coerente com a técnica. Nunca inventar divisão.

## 7. Geometrias: a receita de cada uma

Cada geometria é definida por **duas coisas**: a direção em que a mecha é puxada e a linha onde ela é cortada (onde a linha azul termina).

| Geometria | Direção da mecha (linha azul) | Onde termina (forma do corte) | No script |
|---|---|---|---|
| **Redonda** | perpendicular à cabeça (90° da curva) | mesmo comprimento em toda a região: as pontas formam uma curva paralela ao crânio | pronta |
| **Quadrada** | topo: reto para cima; laterais e costas: na horizontal, para fora; nos cantos (linha parietal e coroa): perpendicular | numa linha horizontal em cima e numa linha vertical do lado: as pontas formam um quadrado | pronta |
| **Triangular** | perpendicular ou na horizontal, conforme a região | numa linha diagonal: mais comprido embaixo (formato A) ou mais comprido em cima (formato V) | a fazer, com a definição do Daniel |
| **Graduação** | elevação abaixo de 90° (por exemplo, 45°), apontando para baixo | numa linha inclinada que deixa mais curto embaixo e mais comprido em cima | a fazer, com a definição do Daniel |
| **Camadas** | 90° no topo; puxadas para o topo (sobredireção até 180°) nas camadas longas | conforme o comprimento pedido em cada região | a fazer, com a definição do Daniel |

Para acrescentar uma geometria, defina no script (`plan()`) a direção de cada região (`up`, `out`, `normal`) e o limite do corte (retângulo, curva ou linha).

## 8. Organização e estilo

- Perfil, costas e frente lado a lado, nessa ordem, na mesma escala (painéis de 600 × 600 px; arquivo de 1800 × 600 px; cabeça com uns 300 px do topo ao queixo).
- **Contorno:** preto `#111`, 3 px.
- **Detalhes** (rosto, orelha por dentro): preto, 1,8 px.
- **Divisões:** preto `#111`, 2,2 px, tracejado 7/6.
- **Projeções:** azul `#1565D8`, 2,2 px, tracejado 6/5, espaçadas uns 13 px entre si.
- **Sem texto**, títulos, legendas, tarjas ou medidas, salvo pedido. No modo treinamento, os rótulos ficam fora da cabeça, com linha de chamada; nunca texto sobre texto.
- **Nome do arquivo:** `diagrama_<geometria>_<corte>_<vistas>.svg` (por exemplo, `diagrama_quadrada_social-classico_3vistas.svg`).

## 9. Passo a passo com aprovação

1. Briefing (item 3). Se faltar algo, pergunte.
2. Gerar o rascunho (SVG + PNG) e conferir: script com 0 violações e lista do item 10.
3. **Mostrar o PNG ao Daniel e esperar aprovação.**
4. Ajustes pedidos. Volte ao passo 2.
5. Entrega: SVG (editável) + PNG em 2×. Se ele pedir, também PDF A4 para imprimir.
6. Registrar no `PASSO-A-PASSO.md` do projeto e no `APRENDIZADOS.md` desta skill.

## 10. Conferência antes de mostrar (sim ou não)

- [ ] O script terminou com "0 violações" nas três vistas?
- [ ] Toda linha azul começa no contorno e vai para fora?
- [ ] Nenhuma linha azul cruza o crânio, a orelha ou o rosto?
- [ ] As pontas das linhas azuis formam a geometria pedida?
- [ ] Cada vista projeta as regiões da sua função (item 5), com o topo presente na frente e nas costas?
- [ ] As divisões pretas seguem a técnica e não parecem projeção?
- [ ] Sem cabelo, sombra, textura, decoração ou texto (salvo pedido)?
- [ ] A cabeça está igual à base padrão, sem deformação?

---

## Apêndice A: prompt mestre (só para gerador de imagem)

Crie um diagrama técnico profissional de corte masculino em 2D, baseado em geometria capilar, sobre uma base de cabeça anatômica limpa e proporcional, em três vistas lado a lado: perfil, costas e frente. É um mapa técnico de execução de barbearia, não uma ilustração de penteado.

Base: cabeça masculina 2D, fundo branco puro, contorno preto, orelhas, rosto e pescoço conforme a vista, sem cabelo, sem sombra, sem textura, sem 3D, com espaço em volta para as linhas.

Divisões: linhas pretas tracejadas sobre o crânio, seguindo a anatomia (linha parietal em ferradura, atrás da orelha, centro das costas), coerentes com a técnica.

Projeções: linhas azuis tracejadas que começam exatamente no contorno da cabeça e saem para fora, como mechas puxadas e esticadas; as pontas, juntas, formam a geometria [GEOMETRIA: por exemplo, quadrada = topo puxado reto para cima até uma linha horizontal, laterais e costas puxadas na horizontal até uma linha vertical].

Funções: o perfil projeta o topo e a parte posterior; as costas projetam as laterais e o topo; a frente projeta as laterais acima das orelhas e o topo.

Estilo: minimalista, alta legibilidade, sem títulos, textos, legendas ou medidas.

## Apêndice B: negative prompt (só para gerador de imagem; o final foi completado pelo Claude porque o original chegou cortado)

- linhas azuis dentro do crânio, sobre a área interna da cabeça ou começando no centro da cabeça;
- linhas começando na orelha, no rosto ou em pontos aleatórios;
- linhas azuis atravessando a cabeça ou a orelha;
- confundir linhas de divisão com linhas de projeção; linhas azuis usadas como divisão; linhas pretas usadas como projeção;
- cabelo desenhado ou preenchido, sombras, texturas, efeito 3D, degradê;
- crânio deformado ou fora de proporção;
- perfil usado só para as laterais; costas só para a nuca; frente só com o contorno ou a risca do meio;
- topo sem projeção nas vistas de frente e de costas;
- divisões inventadas, sem relação com a técnica;
- títulos, textos, legendas, tarjas, medidas, elementos decorativos, fundo colorido.
