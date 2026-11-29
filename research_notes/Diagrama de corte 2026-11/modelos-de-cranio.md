# Modelos de crânio para a base do diagrama (29/11/2026)

**Pedido do Daniel:** pesquisar modelos de crânio e refazer a base do diagrama, que estava desenhada à mão e com proporções de boneco.

## O que foi pesquisado

| Fonte | O que dá | Usado? |
|---|---|---|
| **HUTUBS HRTF database** (TU Berlin, Brinkmann et al., 2019), espelho no Hugging Face: `huggingface.co/datasets/Emulated-Inc/hrtf-from-head-meshes` | 58 cabeças reais escaneadas em 3D (malhas `.ply`, a maioria com touca, couro cabeludo liso) + medidas de cada pessoa (largura, altura e profundidade da cabeça, pescoço, orelha). **CC BY 4.0** | **Sim: é a base nova** |
| Método Loomis (Proko, Fine Art Tutorials, Rapidfire Art) | Proporções de desenho: olhos na metade da cabeça; terços do rosto (cabelo-sobrancelha, sobrancelha-nariz, nariz-queixo); linha do cabelo na metade entre a sobrancelha e o topo; orelha entre a sobrancelha e a base do nariz, um pouco inclinada para trás | Sim: linha do cabelo e conferência das proporções |
| Livros e sites de barbearia (pontos de referência) | Ápice, linha parietal, occipital, coroa, nuca, quinas. Achar a linha parietal: encostar um pente reto na lateral, acima da orelha; onde a cabeça começa a curvar é a linha parietal. Áreas redondas (coroa, parietal, occipital), côncava (abaixo do occipital até a nuca) e planas (laterais e topo) | Sim: divisões e regiões |
| ANSUR II (Exército dos EUA) | Medidas de cabeça de milhares de soldados (tabelas em CSV) | Não aberto (só o nome das medidas apareceu na busca) |
| Pranchas de crânio do Gray's Anatomy (1918, domínio público) | Crânio ósseo em vista lateral e frontal | Não aberto (o Wikimedia não está liberado na rede do ambiente) |
| Atlas pagos (Netter) | Crânio em todas as vistas | Não (pago) |

## Por que o escaneamento 3D
- As três vistas saem **da mesma cabeça**: topo, olhos, orelhas e queixo ficam exatamente na mesma altura nas três vistas, como num desenho técnico.
- O formato do crânio (testa, coroa, saliência do occipital, nuca) é real, não inventado.
- A touca deixa o couro cabeludo liso: é o "crânio" que o barbeiro precisa ver, sem cabelo.

## Escolha do voluntário
- Sem coluna de sexo no banco. Filtro usado: circunferência ≥ 56,5 cm e altura ≥ 1,74 m (26 pessoas, provavelmente homens). Média desse grupo: largura da cabeça 15,4 cm, profundidade 20,7 cm, circunferência 58,3 cm.
- Os mais próximos da média: pp76, pp23, pp59, pp11, pp82, pp10. Olhados em 3D, ficou o **pp76** (rosto neutro, crânio típico, touca lisa).
- **Medidas do pp76:**
  - cabeça: 15,3 cm de largura, 21,2 cm de altura, 20,5 cm de profundidade, 58,8 cm de circunferência;
  - pescoço: 11,9 cm de largura;
  - orelha: 6,1 × 3,0 cm, rotação de 17°;
  - estatura: 1,80 m.

## Como a base foi feita (script `rascunho-skill-v3/scripts/base_cranio.py`)
1. Ler a malha `.ply` (há arquivos em texto e em binário).
2. **Alinhar:** nivelar as orelhas (giro e inclinação lateral) e pôr o plano de Frankfurt na horizontal. O plano vai do canal do ouvido (centro da orelha) à borda de baixo do olho, estimada em 45% do caminho entre a raiz do nariz e a base do nariz. No pp76, a correção foi de -3°.
3. **Projetar** nas três vistas com a mesma escala (1250 px por metro), com o topo da cabeça em y = 140.
4. **Separar as orelhas** (faces mais para fora que a lateral da cabeça naquela altura).
5. **Tirar a tampa** do corte do pescoço. A tampa é um plano inclinado; o plano é ajustado nas faces viradas para baixo e para trás, porque a parte de baixo do queixo também fica virada para baixo e não pode ser apagada.
6. **Completar o pescoço:** cortar onde ele ainda está inteiro e prolongar até uma base reta comum.
7. **Frente e costas:**
   - suavizar a lateral da cabeça na altura das orelhas;
   - simetrizar (média das duas metades);
   - desenhar as orelhas atrás do contorno, só a parte visível;
   - tirar a linha do queixo de onde a profundidade "pula" (queixo na frente do pescoço).
8. **Perfil:** a orelha escaneada gruda na cabeça e sai suja. Ela foi redesenhada com um traço limpo, com a altura, a largura e a rotação medidas, e posta no lugar exato da orelha escaneada.
9. Guardar contornos e marcos em `assets/base_cranio.json`.

## Aprendizados
- Malhas do HUTUBS: eixo x para a frente, y para a esquerda, z para cima, em metros. `pp1` e `pp96` são o mesmo arquivo: o manequim FABIAN.
- O OpenCV (`pip install opencv-python-headless`) faz as silhuetas e os contornos; o resto é numpy.
- Curva suave (Catmull-Rom) em contorno com canto vivo faz laço no canto. Para o contorno denso tirado da silhueta, desenhar como polilinha.
- Começar a distribuir as linhas azuis num ponto **fora** da zona de cabelo, senão sobram duas linhas coladas onde o contorno fecha.
