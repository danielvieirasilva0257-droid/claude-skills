# Legenda Dupla (app Android de legenda dupla para o YouTube): passo a passo

**Objetivo:** app Android pessoal (talvez vendido depois) para estudar inglês. Ele abre o YouTube dentro do app, mostra a legenda em inglês com a tradução em português embaixo do vídeo, e cada palavra em inglês pode ser tocada para voltar ao segundo exato em que é falada.

**Materiais:**
- Pasta no Drive: https://drive.google.com/drive/folders/1oTroPnXedV2VOyPPPAUsyAvNsHBT0hS4
- Briefing (Google Doc): https://docs.google.com/document/d/1Ncv6Aq6CJcSnZmaS40bADPjZTIr8Qzp3oeuSnwWLSss/edit
- Pesquisa completa com fontes (doc no Claude): https://claude.ai/artifact/G2vNxW7CHmz7SZ7CifSVcR

**Onde está o código:** branch `claude/great-cerf-wl206v`, pasta `legenda-dupla-app/` (fora da `main`). APK pronto em `legenda-dupla-app/apk/`; guia de instalação em `legenda-dupla-app/INSTALAR.md`.

**Habilidades usadas:** nenhuma skill do repositório cobre apps Android. Foi tudo feito do zero, em Kotlin.

## 02/12/2026: protótipo 0.1.0 (caminho A)

### O que foi feito
- **Arquitetura (caminho A):**
  - WebView com `m.youtube.com` em cima e o **nosso painel nativo embaixo** (RecyclerView), sem cobrir o player.
  - Sem bloqueio de anúncios. O toque numa palavra é ignorado durante o anúncio.
  - Nenhum código do NouTube ou LiTube foi copiado (são GPL/AGPL).
- **`app/src/main/assets/bridge.js`:** script injetado no início da página (`addDocumentStartJavaScript`). Ele:
  - lê os dados do player (`movie_player.getPlayerResponse()`, `ytInitialPlayerResponse` ou a resposta de `/youtubei/v1/player`);
  - acha as faixas de legenda e baixa em **json3** a faixa automática (tempo por palavra), a manual (texto com pontuação) e o português (`tlang=pt`, ou faixa humana em pt quando existe);
  - se o download direto voltar vazio (o YouTube exige o token **pot**), liga o CC pelo próprio player uma vez, captura o pedido do player (que leva o token), reaproveita os parâmetros e desliga o CC de novo;
  - se mesmo assim falhar, pede ao usuário para tocar no CC uma vez;
  - manda o tempo do vídeo para o app e faz o `seek` no `<video>` quando o usuário toca numa palavra.
- **`Captions.kt`:** lê o json3 e:
  - na legenda automática, usa `tStartMs + tOffsetMs` de cada palavra;
  - na manual, **alinha as palavras à faixa automática** (casa palavra por palavra, em ordem, com janela de tempo) e interpola o que sobra;
  - põe cada evento em português na linha em inglês com maior sobreposição de tempo.
  - Tem 4 testes de unidade.
- **`MainActivity.kt`:**
  - divide a tela (altura do vídeo informada pela página, com barra arrastável);
  - o relógio interpola o tempo entre os eventos `timeupdate` (80 ms) para destacar a palavra falada;
  - rola sozinho, mas para por 4 s quando o usuário rola a lista;
  - tela cheia do próprio YouTube;
  - "Compartilhar → Ver com legenda dupla" a partir do app do YouTube;
  - tela **ⓘ Diagnóstico** com os 3 testes de risco e o registro, e um botão "Copiar" para o Daniel colar na conversa.
- **`OfflineTranslator.kt`:** se o YouTube não mandar português, traduz no celular com o ML Kit (grátis, sem limite, baixa uns 30 MB uma vez).

### Testes feitos aqui (no container)
- **Testes de unidade do json3:** 4 de 4 passaram.
- **`bridge.js` num YouTube simulado** (servidor local + Playwright), com `legenda-dupla-app/tools/bridge-mock-test.js`:
  - cenário "download direto" passou;
  - cenário "exige token pot" passou: capturou o pedido do player e baixou com o token;
  - o seek foi para o segundo certo;
  - o seek foi bloqueado durante o anúncio.
- **O que NÃO deu para testar aqui:** o YouTube real. O IP do container recebe "Sign in to confirm you're not a bot" e a página não traz as legendas. Os 3 testes de risco reais (login, legenda, tempo por palavra) precisam ser feitos no celular do Daniel, pela tela ⓘ.

### Comandos
```bash
# SDK (precisa do host dl.google.com: usar o ambiente de nuvem "claude-skills", que já libera)
mkdir -p /opt/android-sdk/cmdline-tools && cd /opt/android-sdk
curl -sSfL -o clt.zip https://dl.google.com/android/repository/commandlinetools-linux-13114758_latest.zip
unzip -q clt.zip -d cmdline-tools && mv cmdline-tools/cmdline-tools cmdline-tools/latest
yes | cmdline-tools/latest/bin/sdkmanager --licenses
cmdline-tools/latest/bin/sdkmanager "platforms;android-35" "build-tools;35.0.0" "platform-tools"
# build (dentro de legenda-dupla-app/)
echo "sdk.dir=/opt/android-sdk" > local.properties
./gradlew --no-daemon testReleaseUnitTest assembleRelease
# APK: app/build/outputs/apk/release/app-release.apk -> copiar para apk/legenda-dupla-<versão>.apk
```
- **Versões:** AGP 8.13.2, Gradle 8.14.3, Kotlin 2.2.21, compile/target SDK 35, minSdk 26 (Android 8).
- **Assinatura:** chave fixa `app/debug-fixo.keystore` (senha `android`), guardada no repositório para que toda versão nova instale por cima da antiga. Antes de vender, trocar por uma chave de verdade guardada fora do repositório.

### Aprendizados
- O ML Kit Translate traz uma biblioteca nativa de ~16 MB por tipo de processador. Sem filtro, o APK ficou com **67 MB**. Com `abiFilters` (só ARM), `useLegacyPackaging` e R8, ficou com **13,8 MB**.
- O YouTube bloqueia IP de servidor ("not a bot"), então os testes com o YouTube real só dão certo no celular.
- O ambiente de nuvem "Default" não libera `dl.google.com`; o "claude-skills" libera, mas não libera o YouTube. Faça os testes de YouTube antes de trocar de ambiente.
- Com o R8 ligado, é preciso manter os métodos `@JavascriptInterface` (veja `app/proguard-rules.pro`).

### Próximo passo
1. O Daniel instala, faz os 3 testes de risco e cola o texto do ⓘ na conversa.
2. Conforme o resultado:
   - se o login for recusado, decidir entre usar sem login ou o caminho B (player oficial);
   - se a captura da legenda falhar, ajustar o `bridge.js` com o registro.
3. Depois:
   - legenda em tela cheia deitada (painel ao lado do vídeo, sem cobrir o player);
   - salvar palavras e frases, e exportar para o Anki;
   - repetir frase;
   - Whisper para vídeos sem legenda.

## 02/12/2026: versão 0.1.1 (correções depois do primeiro teste do Daniel)

### O que o Daniel viu
- Tocar na palavra já levava ao momento certo.
- Palavras curtas eram difíceis de tocar.
- Com o painel de legenda aberto, o vídeo pausava sozinho a cada poucos segundos.

### Causa e correção
- **Pausas:** não existia pausa programada. A causa provável era o app **redimensionar o WebView** para caber o painel. A página reorganizava o player, o app media de novo e redimensionava de novo, num vaivém.
  - Agora o WebView fica **sempre do tamanho da tela inteira**.
  - O painel fica por cima da parte de baixo da página, sempre abaixo do player: não cobre o vídeo e só pode ser arrastado para baixo.
  - Também foi incluído `setHasFixedSize(true)` na lista.
  - O registro ⓘ agora anota cada pausa ("Vídeo pausou em X s"), para confirmar se ainda pausa sozinho.
- **Toque:** saíram os `ClickableSpan`, que só reagiam em cima das letras. Agora há **áreas de toque invisíveis**: a linha em inglês inteira é tocável e cada ponto vai para a palavra mais próxima naquela linha visual. A divisa entre duas palavras fica no meio do espaço entre elas. O espaço entre linhas subiu para 8 dp.

### Aprendizado
- **Nunca redimensionar o WebView do YouTube durante o vídeo:** o player pausa ou trava. Para pôr coisas nossas na tela, use uma camada por cima da página, abaixo do player.

## 02/12/2026: versão 0.1.2 (anúncio)

### O que o Daniel viu
- Durante o anúncio, a legenda andava como se fosse o vídeo.

### Causa e correção
- **Causa:** no site móvel, o anúncio toca no mesmo `<video>`. O app usava o `currentTime` do anúncio como tempo do vídeo. A detecção, que só olhava a classe `ad-showing` do `#movie_player`, não pegou no celular dele.
- **Correção no `bridge.js`:** o `isAd()` agora usa 3 sinais:
  - as classes `ad-showing` ou `ad-interrupting` em qualquer lugar da página;
  - peças visíveis da interface de anúncio (`.ytp-ad-*`, só se estiverem na tela);
  - **a duração do `<video>` diferente da duração do vídeo escolhido** (`videoDetails.lengthSeconds`, com mais de 3 s de diferença; desligado em live). Esse é o sinal mais forte.
  - O registro ⓘ anota "Anúncio começou" e "Anúncio terminou".
- **Correção no app:** durante o anúncio o tempo não é atualizado, então a legenda fica parada onde o vídeo parou. Aparece a faixa amarela "Anúncio passando. A legenda volta quando ele terminar." e o toque nas palavras fica desligado.
- **Legenda do próprio anúncio:** não foi feita de propósito. Ela exigiria ler os dados do anúncio, o que é frágil e mexe na parte que o YouTube vigia, e muitos anúncios no Brasil nem são em inglês.
- **Teste simulado:** anúncio pela duração detectado; uma peça de anúncio escondida não dispara alarme falso.

## 02/12/2026: versão 0.2.0 (tela cheia e palavra em português acendendo)

### Pedido do Daniel
- Na tela cheia deitada: legenda dupla embaixo, com o português em cima e o inglês embaixo.
- A palavra em português equivalente acende junto com a palavra em inglês.
- Ao tocar na tela, aparecem os controles do YouTube e um "A" no canto, que some em 2 a 3 s. O "A" abre os controles da legenda: subir, descer, maior, menor, destacar palavras e mais.

### Como foi feito
- **`Align.kt`:** liga cada palavra em inglês a um token em português.
  - Usa o glossário palavra por palavra (ML Kit traduz cada palavra inglesa sozinha, com cache em memória).
  - Compara sem acento e por prefixo ("practice" → "prática" casa com "praticar"); cognatos de 4 letras ou mais também contam.
  - Entre os candidatos, escolhe o mais perto da posição esperada, numa janela de no máximo metade da frase.
  - Sem candidato, usa a mesma posição relativa.
  - Tem 4 testes de unidade.
- **`OfflineTranslator.kt`:** agora roda em todo vídeo, começando pela linha atual. Traduz a linha se faltar português e monta o glossário das palavras da linha.
  - O mapa por posição sai na hora; o refinado chega em segundo plano.
  - O próximo passo vai por `Handler.post`, para não estourar a pilha com milhares de linhas.
  - **Atenção:** isso baixa o modelo de 30 MB mesmo quando o YouTube já mandou o português.
- **`WordText.kt`:** monta o texto com destaque (inglês e português) e acha a palavra tocada. É usado pelo painel em pé e pela tela cheia.
- **`FullscreenCaptions.kt`, `TouchWatchFrame.kt` e o layout `full`:**
  - a camada de legenda fica sobre a tela cheia do próprio YouTube (o vídeo entra no índice 0 do `full`);
  - o `TouchWatchFrame` percebe todo toque na tela sem consumi-lo: mostra o "A" por 3 s e sobe a legenda 64 dp enquanto os controles do YouTube estão visíveis;
  - o painel de controles tem subir/descer (12 dp por toque), menor/maior (0,7× a 1,8×), destacar palavras (vale também para a tela em pé), ordem PT/EN e mostrar/esconder, tudo salvo em SharedPreferences;
  - a legenda some no anúncio e em silêncio maior que 1,5 s depois do fim da linha.
- **Termos:** legenda por cima do player vai contra as regras do YouTube para apps publicados. Para uso pessoal não muda nada; antes de vender, rever.
- **Não testado num aparelho:** o container não tem emulador (sem `/dev/kvm`). A conferência visual da tela cheia é no celular do Daniel.

## 02/12/2026: versão 0.2.1 (destaque da palavra adiantado)

### O que o Daniel viu
- A palavra acendia antes de ser falada, principalmente quando a pessoa fazia pausas ou falava devagar.

### Causa
- Na legenda escrita por pessoas, só as palavras que casam com a legenda automática ganham o tempo exato. As outras eram **espalhadas por igual no tempo** entre as conhecidas, e a primeira palavra da frase começava quando a legenda **aparece**, que costuma ser antes da fala.
- Resultado: nas pausas, o destaque corria na frente.

### Correção (`Captions.alignToAsr`)
- As palavras que não casam agora pegam o **tempo real de uma palavra falada** da legenda automática entre as duas âncoras.
  - Escolhe a mais parecida (coeficiente de Dice de pares de letras: "really" ↔ "rarely", palavra mal ouvida pela legenda automática).
  - Pula hesitações (uh, um, ah, er, hmm…) e respeita a ordem.
  - Só aceita o tempo se ele cair dentro da linha (±1,5 s). Se não, fica a estimativa, que nunca é anterior à palavra de antes.
  - Teste novo com pausa de 2 s.
- **Só tempo por frase** (sem legenda automática): as palavras não acendem uma a uma, só a linha.
- **Sincronia do destaque:** padrão +0,1 s (`sync_ms`), ajustável de −0,5 a +1,5 s no botão ⚙ (tela em pé) e no "A" (tela cheia). Só muda o destaque, não o toque.

### Aprendizado
- Para acender a palavra no ritmo da fala, o tempo precisa vir de **palavras faladas de verdade** (legenda automática), nunca de divisão por igual no tempo da frase.

## 02/12/2026: versão 0.3.0 (tela cheia, estilos, equivalência verificada, tutorial)

### Pedidos do Daniel
1. Na tela cheia, a legenda subia com a barra do YouTube e não voltava para baixo.
2. O "A" ficava por cima dos botões do YouTube: passar para a esquerda.
3. O destaque amarelo parecia ter um "gradiente" entre a palavra e o fundo.
4. Escolher cores, destaque vazado (só o contorno) e ligar ou desligar o fundo preto.
5. Conferir se a palavra em português que acende é **mesmo** a equivalente.
6. Tutorial da primeira vez, com "Você já usou?", exemplo animado e o passo a passo do CC, e uma seta artística apontando para o CC sempre que o app não conseguir pegar a legenda sozinho.

### Causas e correções
1. **Legenda presa no alto:**
   - O timer de 3 s escondia o "A", mas a legenda só descia se outro toque chegasse depois.
   - Agora o relógio do app confere em todo quadro se a barra está visível. Um toque mostra e um segundo toque esconde, igual ao YouTube.
   - O `bridge.js` manda `ctl` (classe `fadein` do `#player-control-overlay`), que só passa a valer depois de dizer "visível" uma vez, para não travar a legenda se o YouTube mudar o site.
2. **"A" e painel de controles:** agora ficam em `top|start` (esquerda). O painel virou rolável (cabe deitado).
3. **"Gradiente":** era a **sombra do texto** (`setShadowLayer`), que o Android aplica também ao `BackgroundColorSpan`.
   - Agora o destaque é um `ReplacementSpan` próprio (`HighlightSpan` em `SubStyle.kt`): caixa arredondada sem sombra, em 3 estilos (caixa cheia, só o contorno, só a letra).
   - A largura é a da palavra, então o texto não pula quando o destaque anda.
4. **Cores e estilo** (`SubStyle.kt` + `StyleDialog.kt`, ⚙ na tela em pé e "Cores e estilo…" no "A"):
   - 8 cores de destaque e 8 cores de texto, separadas para inglês e português;
   - fundo preto liga e desliga (sem fundo, entra uma sombra suave só no texto);
   - prévia ao vivo, palavras acendendo, sincronia e "Ver o tutorial de novo".
5. **Equivalência verificada** (`Align.align`):
   - **Antes:** quando o glossário não achava a palavra, acendia a **mesma posição** da frase. Era chute, e é o que o Daniel viu.
   - **Agora:** checagem nos dois sentidos com um segundo modelo ML Kit (PT→EN):
     - *ida*: o inglês traduzido sozinho bate com o token em português;
     - *volta*: o token em português traduzido sozinho bate com o inglês;
     - palavras de conteúdo precisam de uma das duas; palavras funcionais ("the", "of", "is", "a"…) precisam das duas;
     - **sem confirmação, o português não acende.**
   - O ⓘ mostra a porcentagem confirmada.
   - Testes: 6 em `AlignTest`.
   - O app baixa 60 MB de modelos uma vez.
6. **Tutorial** (`Onboarding.kt`, flag `onboarding_v1_done`): por ser flag nova, aparece uma vez também para quem só atualizou.
   - Tela 1: "Você já usou o Legenda Dupla?". "Já usei" fecha o tutorial.
   - Tela 2: explicação + `DemoVideo` animado com as duas legendas acendendo no estilo escolhido.
   - Tela 3: passo a passo do CC + `CcDemo` (player desenhado, CC piscando, seta).
7. **Seta do CC** (`Coach.kt`):
   - `ArrowView` é um traço curvo que se desenha sozinho (`PathMeasure`), com uma segunda linha de "lápis" deslocada, ponta de flecha e anel pulsando no alvo.
   - `CoachLayer` deixa todo toque passar (só o "Entendi" é botão), aparece quando o `bridge.js` manda `fail` com `code: 'needCC'` e aponta para o CC achado na página (mensagem `cc`) ou para a posição estimada.
   - Some quando a legenda chega.

### Ver as telas sem celular (novo)
- `ScreensTest.kt` (Robolectric 4.14.1, `@GraphicsMode(NATIVE)`) desenha as telas em PNG em `app/build/screens/`. Cópias da 0.3.0 estão em `legenda-dupla-app/telas/`.
- **O Maven Central respondeu 429 ("muitos pedidos") ao container.** Solução:
  - usar o espelho do Google (`https://maven-central.storage-download.googleapis.com/maven2/`) primeiro, no `settings.gradle.kts`;
  - passar `robolectric.dependency.repo.url` com o mesmo espelho no `testOptions`.
- O simulador pula animações em loop para o fim. No teste, a seta é congelada no meio do ciclo antes da foto.

### Aprendizados
- **Sombra de texto no Android contamina `BackgroundColorSpan`:** para caixas de destaque limpas, desenhar a caixa num `ReplacementSpan` com um `Paint` próprio.
- **Celular com "remover animações"** faz um `ValueAnimator` em loop pular para o fim. Se o fim for "apagado", o desenho some. Checar `ValueAnimator.areAnimatorsEnabled()` e mostrar parado.
- **Para ligar palavras entre línguas, não acender por posição:** só por tradução confirmada. Errar acendendo é pior que não acender.

## 02/12/2026: versão 0.3.1 (destaque de volta, opções no painel em pé, seta só depois do anúncio)

### O que o Daniel viu e pediu
1. "Destacar palavras" parou de funcionar, e o botão não fazia nada.
2. No painel em pé: trocar A−/A+ por um "A" com setinha que abre as opções (tamanho, acender ou não, jeito de acender, cores) deslizando para a esquerda; tela cheia continua igual.
3. A seta do CC não pode aparecer durante o anúncio.
4. Pergunta: traduzir o inglês direto, em vez de pegar a tradução do YouTube?

### Causas e correções
1. **Destaque:**
   - Teste do app inteiro (`AppFlowTest`, Robolectric): com legenda automática, o destaque funcionava.
   - A causa era a regra da 0.2.1, "sem tempo por palavra, não acender palavra". Nos vídeos do Daniel o app só tinha o tempo da frase (sem faixa automática), então nada acendia e o botão ficava sem efeito.
   - Isso também explica a reclamação da 0.2.0 (acendia antes da fala): era a estimativa espalhando as palavras pela frase.
   - Correção, parte 1: o `bridge.js` **pede a faixa automática mesmo quando a página não a lista** (`kind=asr` sobre a URL da faixa manual). Com ela, o tempo de cada palavra é exato.
   - Correção, parte 2: sem faixa automática nenhuma, as palavras voltam a acender, mas no **ritmo natural da fala**: 4,5 sílabas/s a partir do começo da linha, e a sobra fica no fim (`Captions.linesFromManual` + `syllables`). Antes era espalhado pela duração da frase.
2. **`PortraitOptions.kt`:** o "A ‹" faz as opções entrarem deslizando da direita por cima do status (260 ms, desaceleração). Saíram os botões A−/A+/⚙ da barra. As opções são:
   - A−/A+;
   - Acender ✓/✗;
   - três amostras "Aa" desenhadas com o próprio `HighlightSpan` (caixa, contorno, letra);
   - 8 cores do destaque;
   - "Mais…", que abre o `StyleDialog`.
3. **Seta do CC:** o `coachPending` espera o fim do anúncio. O aviso `fail` do `bridge.js` traz `ad: isAd()`, porque ele pode chegar antes do primeiro `time`. A seta é escondida se um anúncio começar.
4. **Tradução:**
   - Nova opção em "Mais…": **"Do celular, frase por frase" (padrão)** ou "Do YouTube".
   - Do celular: o ML Kit traduz exatamente aquela linha em inglês, então a palavra equivalente está na mesma linha e a verificação nos dois sentidos confirma mais palavras.
   - O português do YouTube fica na tela até cada linha ser traduzida (`Line.ptYt`, `ptFromPhone`).
   - Se o tradutor do celular não existir no aparelho, fica o do YouTube.

### Testes
- `AppFlowTest`: roda a `MainActivity` de verdade no Robolectric, injeta legenda e tempo, abre o "A" e fotografa o painel. Foto em `legenda-dupla-app/telas/0.3.1-painel-opcoes.png`.
- O teste precisa de `MlKitContext.initializeIfNeeded(...)`, porque o simulador não inicia o ML Kit sozinho como o celular.
- Ao todo: 16 testes (6 Align, 5 Captions, 4 telas, 1 fluxo do app).

### Aprendizado
- **Antes de dizer que uma função "funciona", rodar o app inteiro com dados de verdade.** O teste de fluxo mostrou que o código do destaque estava certo e que o problema era o tipo de legenda do vídeo.

## 02/12/2026: versão 0.3.2 (diagnóstico do tempo das palavras)

- **O que o Daniel disse:** a palavra em português equivalente agora está certa. O que continua errado é o **tempo** em que as palavras acendem.
- **Por que não deu para corrigir direto:** daqui não dá para ver o vídeo real (o YouTube bloqueia o servidor), e há três causas possíveis bem diferentes:
  - tempo exato com um atraso fixo (resolve com a sincronia);
  - erro no casamento entre a legenda escrita e a automática;
  - estimativa (só tempo por frase).
- **O que foi feito:**
  - O ⓘ ganhou a seção **"TEMPO AGORA"**: link do vídeo no segundo atual, tempo do vídeo e do destaque, sincronia, e a linha atual mais as vizinhas com o tempo de cada palavra.
  - Cada palavra vem marcada: ✓ exato (legenda automática), ≈ emprestado (`Word.borrowed`, palavra falada vizinha) ou ~ estimado.
  - Conferido no `AppFlowTest`, que imprime o texto do ⓘ.
- **Próximo passo:** com o ⓘ copiado no momento do erro, mais o que estava sendo falado, corrigir a causa certa.

## 02/12/2026: versão 0.4.0 (bloqueio de anúncios opcional)

- **Pedido do Daniel:** pesquisar o melhor bloqueador de anúncios "indetectável" e pôr no app, com liga/desliga só nas configurações.
- Isso **muda o combinado do início** ("não bloquear propaganda"), por decisão dele, para uso pessoal.
- **Antes de vender:** desligar ou tirar, porque bloquear anúncio impede a publicação na Play Store e vai contra os termos do YouTube.

### Pesquisa (02/12/2026)
- **Método atual do uBlock Origin no YouTube:** não bloqueia endereços na rede, porque bloquear `pagead`/`stats/ads` é o que denuncia o bloqueador. Ele **apaga os campos de anúncio** da resposta do player (`json-prune` de `playerResponse.adPlacements`, `playerAds`, `adSlots`, inclusive no m.youtube.com) e troca as strings no `/youtubei/v1/player`.
- **Shorts:** o uBlock apaga `adClientParams.isAd`.
- **Limite conhecido:** o YouTube testa **anúncio costurado no próprio vídeo** (SSAI), que nenhum bloqueador de lista consegue tirar. O uBlock pula esses anúncios quando começam.
- **Fontes:**
  - lista de filtros do uBlock: https://ublockorigin.github.io/uAssets/filters/filters.txt (não deu para abrir daqui: host fora da rede do container; as regras vieram pela busca);
  - AdGuard sobre o YouTube: https://adguard.com/en/article/how-to-block-ads-on-youtube.html;
  - TechRadar sobre SSAI: https://www.techradar.com/pro/youtubes-server-side-ad-insertion-complicates-ad-blocking-efforts;
  - AdHole: https://adhole.fr/blog/youtube-ad-blocker-not-working/.

### Como foi feito (`bridge.js`, só se `LDAndroid.adblockOn()` for true)
- **Remoção dos campos:** a função `prune` apaga `adPlacements`, `playerAds`, `adSlots` e `adBreakHeartbeatParams`, o aviso `auxiliaryUi.messageRenderers.enforcementMessageViewModel` ("bloqueadores violam os termos") e marca `adClientParams.isAd` dos Shorts como falso.
- **Feed e busca:** tira os itens de anúncio (`adSlotRenderer`, `promotedSparklesWebRenderer`, `promotedVideoRenderer` e outros).
- **Onde a remoção é aplicada:**
  - `ytInitialPlayerResponse`, `ytInitialData` e `ytInitialReelWatchSequenceResponse` (armadilha `defineProperty` antes do script da página);
  - `JSON.parse`;
  - respostas de `fetch` e `XMLHttpRequest` (`responseText`/`response`) de `/youtubei/v1/player|next|browse|search|reel`.
- **Disfarce, sempre ligado:** `fetch`, `XMLHttpRequest.open`, `JSON.parse` e o próprio `Function.prototype.toString` respondem `toString()` como código nativo do Chrome (WeakMap embrulho → original). Isso vale também para os interceptadores de legenda que já existiam.
- **Pular sozinho:** se mesmo assim um anúncio tocar, o app toca no botão "Pular" quando ele aparece (como um toque do usuário).
- **Configurações:** a tela do "Mais…" virou "Configurações", com a seção "Bloquear anúncios do YouTube" (desligado por padrão). Ao mudar, a página recarrega. O ⓘ mostra o estado.

### Testes
- `tools/adblock-mock-test.js` (Playwright, página falsa do YouTube): com o bloqueio **desligado** nada muda; **ligado**, os anúncios somem no primeiro carregamento, no `fetch`, no `XHR`, no feed e na busca. As quatro funções aparecem como nativas e a legenda continua funcionando.
- 16 testes do Android passando.

### Aprendizado
- O jeito "indetectável" de hoje é **não bloquear nada na rede** e só limpar os dados que o player recebe, com os interceptadores disfarçados de funções nativas.
- Nada é garantido: o YouTube muda o site e o player com frequência.

## 02/12/2026: versão 0.5.0 ("Tempo pela IA": Whisper ouve o áudio adiantado do player)

- **Pedido do Daniel:** acertar o tempo das palavras com IA, de graça, lendo o áudio que o player já carregou antes. A Fase 2 (criar legenda para vídeo sem legenda) fica **para depois**.
- **Pesquisa:** `reports/Legenda Dupla - legenda por IA (pesquisa 2026-12-02).md`. Resumo: o CapCut usa o reconhecimento de fala da ByteDance na nuvem; o equivalente grátis no celular é o Whisper (whisper.cpp, MIT).

### Como foi feito
1. **whisper.cpp no app**
   - **Código:** `app/src/main/cpp/whisper/` é uma cópia enxuta (só CPU, 6,6 MB, MIT), feita a partir do commit `1978877` de 01/12/2026, clonado de github.com/ggml-org/whisper.cpp. Origem em `ORIGEM.txt`.
   - **Biblioteca:** `ld_words.cpp` e `ld_jni.cpp` geram a `libldwhisper.so`, compilada pelo CMake + NDK 27.2, só para arm64. Ela ocupa 1,7 MB no APK.
   - **Parâmetros:** `token_timestamps=true`, `max_len=1` e `split_on_word=true`, para ter uma palavra por segmento, cada uma com início e fim. O texto da legenda vai como `initial_prompt`, para o Whisper ouvir as mesmas palavras.
   - **Correção do Whisper (`snap_onsets`):** depois de uma pausa, ele começa a palavra cedo demais e "engole" o silêncio. O app mede o volume em quadros de 10 ms e move o início de cada palavra para o primeiro quadro com voz. No áudio do JFK: "what" 4,70 → 5,42 s (correto).
   - **Modelo:** `ggml-base.en-q5_1.bin` (59,7 MB), baixado do huggingface.co/ggerganov/whisper.cpp só quando o usuário liga a opção.
   - **Por que base e não tiny:** o tiny errou o "ask" (2,09 em vez de 3,29). No computador de 4 núcleos, 11 s de áudio levam 0,9 s com o base e 0,4 s com o tiny.
2. **Áudio adiantado (`bridge.js`, só com a opção ligada)**
   - O app embrulha `MediaSource.addSourceBuffer` (só os de `audio/*`) e `SourceBuffer.appendBuffer`, ambos disfarçados de nativos. Ele guarda o segmento de início (WebM com EBML `1A45DFA3`, MP4 com `ftyp`) e copia cada pedaço.
   - No `updateend`, a diferença do `buffered` mostra quais segundos o pedaço acrescentou.
   - O áudio é decodificado com `OfflineAudioContext` já a 16 kHz, mono, e vai para o app em base64 (Int16).
   - Anúncios não são copiados.
3. **`AiTiming.kt`**
   - Guarda o áudio por vídeo, em trechos contínuos.
   - Roda o Whisper em janelas de até 25 s, a partir do ponto em que o vídeo está tocando (com 0,5 s de contexto antes e 0,8 s depois). Só guarda as palavras que começam dentro da janela.
   - Espera ter 6 s de áudio, ou 4 s sem chegar áudio novo, antes de rodar.
   - Descarta o áudio que ficou 2 min para trás.
   - Não roda quando o YouTube já dá o tempo exato (`palavra`).
4. **Encaixe:** as palavras ouvidas entram no mesmo `Captions.alignToAsr` que já casava a legenda escrita com a automática. As palavras ganham `Word.ai`; no ⓘ aparecem ◆ (ouvida) e ◇ (emprestada da IA), mais os números da IA.
5. **Configurações:** seção "Tempo das palavras pela IA (Whisper, grátis, no celular)", com Desligado/Ligado e o estado do modelo. Ao ligar, o app baixa o modelo (o progresso aparece na barra do painel) e recarrega a página. A interface `LDAndroid.aiOn()` avisa o script da página.

### Testes
- **Whisper no computador:** `whost`, um programa de teste que usa o mesmo `ld_words.cpp`, rodado no `samples/jfk.wav`.
- **`tools/audio-capture-mock-test.js`:** um player com MediaSource no Chromium, com o áudio do JFK em WebM/Opus e em MP4/AAC, cortado em pedaços de ~2 s.
  - Os 6 pedaços chegaram nos segundos certos.
  - O áudio remontado deu ao Whisper os mesmos tempos do original, com diferença de centésimos.
  - Arquivos de teste: `ffmpeg -i jfk.wav -c:a libopus -cluster_time_limit 2000 -f webm a.webm` e `ffmpeg -i jfk.wav -c:a aac -movflags frag_keyframe+empty_moov+default_base_moof -frag_duration 2000000 a.mp4`.
- **`CaptionsTest.aiWordsGiveSpokenTimesToSentenceOnlyCaptions`:** legenda só com tempo por frase + as palavras ouvidas de verdade pelo Whisper. Resultado: "ask" 3,29 s, "not" 4,03 s, "what" 5,42 s.
- 17 testes Android e os 3 testes de página passando.

### Comandos novos
```bash
yes | /opt/android-sdk/cmdline-tools/latest/bin/sdkmanager "ndk;27.2.12479018" "cmake;3.22.1"
```

### Riscos que só o celular responde
- **Formato do áudio:** se o YouTube entregar o áudio de outro jeito (por exemplo, MediaSource dentro de um Worker), o ⓘ vai mostrar "áudio recebido 0 s".
- **Velocidade:** a do Whisper base no celular ainda não foi medida. O ⓘ mostra "X s de áudio em Y s".

## 02/12/2026: versão 0.5.1 (IA visível, tempo de todas as palavras, precisão medida)

### Pedido do Daniel
- Conferir se a IA carrega de verdade.
- Mostrar o andamento ("processando fala", "fala processada").
- Com a IA ligada, ela deve marcar o tempo de cada palavra; o português acende junto pelo vínculo verificado.
- Não precisa transcrever: basta o tempo das palavras do texto do YouTube.

### Problemas achados e corrigidos
1. **IA invisível:** o modelo só carregava no primeiro pedaço de áudio, e nada aparecia.
   - Agora há `AiTiming.state` + `preload()` ao abrir o vídeo.
   - Na tela em pé, uma faixa `ai_bar` embaixo da barra do painel; na tela cheia, uma etiqueta `fs_ai`.
   - Estados: carregando, pronta/ouvindo, processando (a–b s), fala processada ✓ até X s.
   - Aviso "o YouTube não entregou o áudio" depois de 20 s sem áudio.
2. **A IA ficava parada quando o YouTube tinha legenda automática** (`needed` exigia "sem tempo exato"). Agora, com a opção ligada, ela marca **todas** as palavras.
3. **Checagem do modelo por tamanho exato:** se o arquivo do site mudasse, a IA nunca ligava. Agora aceita qualquer modelo com mais de 40 MB (e confere o `Content-Length` no download).
4. **Precisão (teste ponta a ponta com o app real):**
   - O teste juntou a `MainActivity` no Robolectric, o Whisper de verdade (biblioteca compilada para o computador), o áudio capturado pelo `bridge.js` de um player MediaSource (JFK duas vezes, 23,5 s) e uma legenda só com tempo por frase.
   - Ele revelou:
     - **o `initial_prompt` (texto da legenda como dica) desloca os tempos** ("what" 5,42 → 4,01 s), então foi removido;
     - **trechos longos (23 s) e cortados no meio da fala** pioram os tempos e fazem o Whisper inventar palavras no fim ("I'm not going to be a good person");
     - **quando o trecho começa em silêncio, o Whisper prende a 1ª palavra no início do trecho.**
   - **Correções:**
     - `AiTiming` corta o áudio no **trecho de 200 ms mais silencioso entre 4 e 12 s** (`quietestCut`), sem contexto extra;
     - `ld_words.cpp` **pula o silêncio do começo** (`first_voice_sample`, deixando 150 ms antes da voz) e depois ajusta o início de cada palavra pelo volume (`snap_onsets`).
     - O DTW do whisper.cpp foi testado: deu o mesmo resultado e gasta mais memória, então fica desligado. O código lê `t_dtw` se um dia for ligado.
   - **Resultado:** erro de 0 a 110 ms em 11 de 12 palavras conferidas (média ~20 ms). A exceção é a última palavra da gravação (770 ms), porque o áudio é cortado logo depois dela.

### Testes
- `AiFlowTest`: roda só com `LD_WHISPER_HOST_LIB`, `LD_WHISPER_MODEL` e `LD_AUDIO_FIXTURE` definidos.
- Para montar o ambiente:
  - **Biblioteca para o computador:** CMake com `ld_jni.cpp` + `ld_words.cpp` + whisper, os includes do JNI do JDK e um `android/log.h` falso.
  - **Áudio de teste:** `ffmpeg ... concat` do jfk.wav com 1,5 s de silêncio + jfk.wav, depois WebM/Opus com clusters de 2 s.
  - **Fixture:** gerada com `tools/ai-fixture-capture.js`.
- 18 testes passando (6 Align, 6 Captions, 4 telas, 1 fluxo, 1 IA ponta a ponta).
- Foto: `telas/0.5.1-ia-painel.png`.

### O que só o celular responde
- Se o YouTube real entrega o áudio via MediaSource na página principal.
- A velocidade do Whisper base no aparelho.

## 02/12/2026: versão 0.5.2 (andamento da IA de 0 a 100% do vídeo)

- **Pedido do Daniel:** "mostre de 0 a 100% do vídeo".
- **O que foi feito:**
  - O `bridge.js` manda a duração do vídeo (`d`) junto com o tempo; durante o anúncio manda 0.
  - O `AiTiming.percent()` soma os trechos já processados (unindo os que se sobrepõem) e divide pela duração.
  - **Estados novos:** "IA: processando a fala… 47% do vídeo pronto" e "IA: 100% do vídeo processado ✓ (44 palavras)".
  - Embaixo da faixa entra uma **barra de progresso** de 3 dp (`ai_progress`), que também mostra o download do modelo. A etiqueta da tela cheia e o ⓘ mostram a porcentagem.
- **Teste ponta a ponta:** foi de 0% → 47% → 66% → 100%. Os erros de tempo continuam os mesmos (0–110 ms).
- **Limite:** a IA só processa o que o player já carregou adiantado (em geral de 1 a 2 minutos à frente). Num vídeo longo, a porcentagem sobe conforme o vídeo toca; não chega a 100% logo no começo.

## 02/12/2026: versão 0.6.0 ("Pelo som": palavras encaixadas na hora pelo volume do áudio, sem IA)

### O que o Daniel viu e pediu
- A IA começava uns 10 s à frente do que estava tocando ("timeline em 5:10, lê a partir de 5:20").
- Ele quer que tudo aconteça na hora do play, sem juntar áudio antes.
- Ideia dele: bater a legenda com a minutagem e encaixar cada palavra onde o gráfico de áudio sobe (voz) e desce (pausa).

### Causa do atraso
- O `AiTiming` esperava ter mais de 12 s de áudio à frente, para cortar numa pausa.
- O Whisper leva segundos por trecho no celular.

### Pesquisa
- A técnica que o Daniel descreveu tem nome: **detecção de núcleos silábicos** por picos de intensidade (de Jong & Wempe 2009, script de Praat): cada sílaba é um pico de volume entre vales. https://dx.doi.org/10.3758/BRM.41.2.385
- **Alternativas olhadas:**
  - sherpa-onnx com Zipformer em streaming: IA leve em tempo real, sem números de Android;
  - Vosk;
  - reconhecedor do próprio Android com `EXTRA_REQUEST_WORD_TIMING` + `EXTRA_AUDIO_SOURCE` (API 34): depende do aparelho; não confirmado.
- Escolha: o método do volume, que é instantâneo e sem IA, com o Whisper como refino opcional.

### Como foi feito
1. **`SoundAligner.kt`** (sem IA, ~1 ms para 4 linhas):
   - Curva de volume em dB, quadros de 10 ms, suavizada em 50 ms.
   - Nível de silêncio = 10º percentil, ignorando o silêncio digital abaixo de −80 dB (cortes, introduções). Nível de voz = 95º percentil. Limite de voz = 30% entre os dois.
   - Núcleos silábicos = picos acima do limite, com queda de 12% do contraste dos dois lados e no mínimo 80 ms entre eles.
   - Cada palavra recebe o pico correspondente às sílabas acumuladas (`Captions.syllables`). O início da palavra é o começo da voz (se houver pausa antes) ou o vale entre dois picos.
   - Se a janela já abre no meio de uma voz, essa voz é o fim da linha anterior e é pulada.
   - Sem contraste voz/silêncio (música, ruído), não mexe nos tempos.
2. **No app:** cada pedaço de áudio que chega dispara `soundAlignNew()`. Toda linha cujo áudio (−0,4 s/+0,3 s) já está completo é encaixada na hora, usando ±6 s de contexto para medir silêncio e voz. Uma falha nunca derruba o app (`try/catch`).
3. **Modos (`timing_mode`):** Desligado / **Pelo som** (padrão) / Som + IA. Quem tinha o `ai_timing` ligado passa para Som + IA.
   - A captura de áudio do `bridge.js` agora liga em "Pelo som" e "Som + IA". O `aiOn()` virou `captureOn()`.
4. **Whisper só refina:** espera trechos inteiros cortados nas pausas. Mandar pedaços de 2 s assim que chegam piorou os erros para até 1,4 s (medido no `AiFlowTest`), então voltou a esperar. Como o som já acendeu as palavras, essa espera não aparece para o usuário.
5. **Telas:**
   - Faixa "♪ Pelo som: X de Y linhas encaixadas · Z% do vídeo lido" com barra de progresso.
   - Marcador ♪ no ⓘ.
   - A tela "Configurações" explica as três opções.

### Testes
- **`SoundAlignerTest`** (áudio capturado do JFK ×2, `src/test/resources/jfk2-captured.wav`, discurso em domínio público): o erro médio caiu de 984 ms (estimativa) para **86 ms**, em 1 ms de cálculo.
- **`SoundFlowTest`** (app real, áudio em pedaços de 2 s):
  - a linha 1 ficou pronta assim que o áudio dela chegou (6 s);
  - erro médio de **79 ms**, máximo de 240 ms.
  - O teste achou e corrigiu: (a) um travamento (índice −1) quando a voz começa no início do áudio analisado; (b) a linha que começa em 0 s nunca era encaixada.
- `AiFlowTest` com Whisper: 0–110 ms, como antes.
- 20 testes Android + 3 de página passando.

## 10/12/2026: versão 0.7.0 (tradutor flutuante sobre outros apps)

### Pedido do Daniel
- Um ícone flutuante por cima de outros apps.
- Tocar no ícone e numa mensagem (WhatsApp, Instagram) para traduzir.
- Escrever em português, tocar no ícone e no campo, e o inglês ser colado no campo.
- Legendas: traduzir embaixo o que aparece na tela, lendo a legenda da tela ou transcrevendo o áudio, os dois automáticos.

### Escolhas
- **Tudo num `AccessibilityService` (`ScreenTranslateService`)**, sem precisar da permissão "sobrepor outros apps" nem de serviço em primeiro plano. Ele já desenha janelas `TYPE_ACCESSIBILITY_OVERLAY`, lê o texto das outras telas, escreve em campos (`ACTION_SET_TEXT`) e tira "foto" da tela no Android 11+ (`takeScreenshot`, sem o aviso de gravação de tela).
- **Tradução no celular:** `PhoneTranslator`, com o ML Kit Translate (o mesmo do app) + a identificação de língua do ML Kit. Português → inglês; qualquer outra língua → português. Textos curtos usam uma regra de reserva (ã/õ/ç, "não", "você"…).
- **OCR** (ler texto da "foto"): ML Kit Text Recognition.
  - OCR e identificação de língua usam as **versões do Google Play services** (`play-services-mlkit-*`). As versões com modelo embutido deixavam o APK com 25 MB; assim ele fica com 14,8 MB.
  - O manifesto pede os modelos com `com.google.mlkit.vision.DEPENDENCIES = ocr,langid`.
- **Limite da Google Play:** ela restringe o uso de acessibilidade. Para uso pessoal não muda nada; para vender, precisa de uma justificativa aceita.

### Como funciona
- **Ícone:**
  - `LogoView` num círculo, arrastável, gruda na lateral e a posição fica salva.
  - Toque: modo "tocar no texto". Segurar: menu (legenda ao vivo, escolher a área, abrir o app, esconder).
- **Tocar no texto:**
  - Uma camada transparente pega o toque. O app copia a árvore de acessibilidade de todas as janelas (menos as nossas) em `TextNode` e chama `ScreenText.pick`: um campo editável debaixo do dedo vence; senão, o menor nó com letras.
  - Sem texto na árvore: OCR da "foto" e o bloco de texto que contém o ponto.
  - O cartão mostra a língua detectada, o original, a tradução, Copiar, Para inglês/português, ✕ e, se for campo, **"Colar em inglês no campo"**. Se o app recusar o colar, o texto vai para a área de transferência.
- **Legenda ao vivo:**
  - Área escolhida arrastando o dedo; o padrão é de 58% a 86% da altura.
  - A cada 0,9 s: texto dos nós com centro dentro da área (`ScreenText.textIn`, só os nós mais internos e sem repetição). Se vier vazio, OCR do recorte da "foto" (Android 11+).
  - Traduz só quando o texto muda (`sameText` ignora maiúsculas, pontuação e espaços).
  - A faixa traduzida fica logo abaixo da área (ou acima, se não couber), sem pegar toques e nunca por cima da legenda.

### Testes
- **`ScreenTextTest`** (6), numa tela de chat simulada: tocar na mensagem pega a mensagem; tocar no campo pega o campo editável; espaço vazio não pega nada; a área da legenda lê só o que está dentro; pequenas diferenças de OCR contam como o mesmo texto; direção pt→en e o resto→pt.
- **`OverlayScreensTest`:** liga o serviço de verdade no Robolectric e fotografa as janelas (ícone, modo tocar, cartão, menu, escolher a área). Imagem em `telas/0.7.0-tradutor-flutuante.png`.
- 28 testes passando.

### Não testado / próximo passo
- **Não testado no celular:** acessibilidade de verdade em WhatsApp e Instagram, colar no campo, OCR e qualidade da legenda ao vivo.
- **Parte 3 (próxima): transcrever o áudio de outros apps.** Captura de áudio de reprodução (`AudioPlaybackCapture` + `MediaProjection`, Android 10+; alguns apps bloqueiam), depois o "Pelo som"/Whisper e a tradução, para vídeos sem nenhuma legenda.

## 10/12/2026: versão 0.7.1 (Play Protect bloqueou a 0.7.0: refeito sem acessibilidade)

- **O que aconteceu:** o Google Play Protect mostrou "O app foi bloqueado para proteger seu dispositivo" ao instalar a 0.7.0.
  - **Causa:** a proteção contra fraude do Play Protect, em piloto no Brasil, bloqueia apps instalados de fora da loja (navegador, WhatsApp, gerenciador de arquivos) que pedem permissões sensíveis.
  - O blog de segurança do Google confirma o Brasil no piloto: https://security.googleblog.com/2024/02/piloting-new-ways-to-protect-Android-users-from%20financial-fraud.html (a página não abriu daqui).
  - A lista de permissões (ler SMS, receber SMS, ler notificações e **acessibilidade**) é de memória, desse mesmo anúncio. A 0.7.0 tinha um `AccessibilityService`.
- **Solução:** nada de pedir ao usuário para desligar o Play Protect. O recurso foi refeito **sem acessibilidade**:
  1. **`ProcessTextActivity`:** "Traduzir (Legenda Dupla)" no **menu de seleção de texto do Android** (`ACTION_PROCESS_TEXT`), em qualquer app e sem permissão. Mostra a tradução e, se o texto é editável, **"Trocar pelo inglês"** devolve `EXTRA_PROCESS_TEXT` e o Android troca o texto selecionado. É o novo jeito de "traduzir o que escrevi e colar".
  2. **`OverlayService`** (no lugar do `ScreenTranslateService`):
     - serviço em primeiro plano do tipo `mediaProjection`;
     - janelas `TYPE_APPLICATION_OVERLAY` (permissão "Sobrepor a outros apps") para o ícone, o cartão, o menu e a faixa;
     - **captura de tela** (`MediaProjection` → `VirtualDisplay` → `ImageReader`, o mesmo recurso do gravador de tela) + OCR do ML Kit para ler o texto tocado e a área da legenda.
     - O Android pede a permissão de captura toda vez que o tradutor é ligado. A notificação desliga o serviço.
  3. **Permissões do APK:** INTERNET, SYSTEM_ALERT_WINDOW, FOREGROUND_SERVICE e FOREGROUND_SERVICE_MEDIA_PROJECTION. Nenhuma da lista do Play Protect; conferido com `aapt2 dump`.
- **O que saiu:** ler o texto pela árvore de acessibilidade (agora tudo é por OCR) e colar direto no campo (agora é pelo menu de seleção). O `ScreenText` fica no código para uma versão futura (por exemplo, via Play Store).
- **Testes:** 28 passando (o fluxo do Whisper fica pulado sem as variáveis). O `OverlayScreensTest` fotografa o novo serviço.
- **Aprendizado:** app instalado fora da loja no Brasil **não pode pedir acessibilidade, SMS nem leitura de notificações**: o Play Protect bloqueia. Para ler a tela, use captura de tela + OCR; para trocar texto em outros apps, use `ACTION_PROCESS_TEXT`.

## 10/12/2026: versão 0.7.2 (bolinha flutuante dentro do app, com o menu de tudo)

- **Pedido do Daniel:** o recurso existia, mas ele não achava onde ligar. Ele quer uma bolinha flutuante dentro do app que abre um menu com as configurações e, no fim, um liga/desliga da bolinha fora do app.
- **O que foi feito (`AppBubble.kt`):**
  - Bolinha dentro do app (`LogoView` num círculo), arrastável, gruda na lateral e a posição fica salva.
  - A borda fica amarela quando a bolinha de fora está ligada e cinza quando desligada.
  - Ao tocar, abre um menu: Configurações, Tempo das palavras (escolha entre 3), Letra maior/menor, Bloquear anúncios (liga/desliga), Diagnóstico, Tutorial e Início do YouTube.
  - No fim do menu, a chave **"Bolinha flutuante fora do app"**: liga pelo fluxo "sobrepor" → captura de tela → `OverlayService`; desliga parando o serviço.
  - Enquanto o menu está aberto a bolinha se esconde (ela cobria o último texto). A bolinha também some na tela cheia do vídeo.
  - **Dentro do app a bolinha de fora fica escondida** (`OverlayService.setBubbleHidden`: `onResume` esconde, `onPause` mostra), para não aparecerem duas.
- **Teste:** o `AppFlowTest` toca na bolinha e fotografa o menu (`telas/0.7.2-bolinha-menu.png`). Todos os testes passando.

## 10/12/2026: versão 0.7.3 ("Acesso negado ao app" ao ligar "Sobrepor a outros apps")

- **O que aconteceu:** ao ligar a bolinha, o Android mostrou "Acesso negado ao app: o acesso a essa permissão pode colocar suas informações pessoais e financeiras em risco", com o link https://support.google.com/android/answer/12623953 (página não abriu daqui).
- **O que é:** as **configurações restritas** do Android 13+. Apps instalados fora da Play Store não recebem certas permissões até o usuário liberar no próprio app; no celular do Daniel isso inclui "Sobrepor a outros apps".
- **Como liberar** (uma vez): Configurações → Apps → Legenda Dupla → ⋮ → **"Permitir configurações restritas"** → confirmar com senha/digital → voltar e ligar "Sobrepor a outros apps". A opção do ⋮ só aparece depois que o usuário tentou ligar a permissão uma vez.
- **No app:** se o usuário volta da tela de permissão sem ela, aparece o diálogo `showRestrictedHelp()` com esses passos e o botão "Abrir informações do app" (`ACTION_APPLICATION_DETAILS_SETTINGS`). O guia de instalação também ganhou esses passos.
- **Lembrete:** o "Traduzir (Legenda Dupla)" do menu de seleção de texto funciona sem nenhuma dessas permissões.
