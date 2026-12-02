# Legenda Dupla: legenda gerada por IA e tempo das palavras pelo áudio (pesquisa de 02/12/2026)

## Pergunta do Daniel
Como o CapCut gera e traduz legendas? Dá para o Legenda Dupla:
1. criar a legenda de um vídeo que não tem legenda?
2. pegar a legenda que o YouTube já tem e acertar o tempo de cada palavra pela fala, com IA?

## O que o CapCut usa
- **Função:** "Legendas automáticas" ("Reconhecer legendas"), que é reconhecimento de fala por IA (fala → texto com tempo).
- **Motor:** o próprio reconhecimento de fala da ByteDance, do time Volcano Speech, servido pela nuvem Volcengine, da família Seed-ASR / Doubao-ASR. Isso vem de **um blog técnico só**, sem documento oficial da ByteDance.
- **Onde roda:** na nuvem deles. O vídeo sobe para os servidores. Não é um modelo que dê para pôr no nosso app.
- **Limites, segundo o próprio CapCut:** erra com ruído, sotaque, fala rápida e áudio ruim.

## O equivalente que dá para usar no nosso app (de graça, no celular, sem internet)
| Ferramenta | O que faz | Tamanho | Tempo por palavra | Para nós |
|---|---|---|---|---|
| **whisper.cpp** (Whisper, da OpenAI, em C++) | fala → texto, muito preciso em inglês | tiny.en ~31 MB, base.en ~60 MB (quantizado) | sim, por token; erro médio de 0,05 a 0,17 s nas pausas (medido num emulador, out/2026) | **o melhor** para criar legenda e para dar tempo às palavras |
| **Vosk** (Kaldi) | fala → texto em tempo real | modelo pequeno em inglês ~50 MB, ~300 MB de memória | sim, por palavra | mais leve, porém erra mais o texto |
| **WhisperX** (Whisper + alinhamento forçado com wav2vec2) | o mais preciso para o tempo das palavras | grande, feito para GPU | o melhor | não roda no celular hoje |

- **"Alinhamento forçado"** é o nome técnico do pedido 2: pegar um texto pronto e descobrir em que momento do áudio cada palavra é dita.
- **No nosso app dá para fazer assim:** o Whisper ouve o áudio e devolve as palavras com tempo, e o nosso `Captions.alignToAsr` (que já existe e já casa a legenda escrita com a automática do YouTube) casa essas palavras com o texto do YouTube.
- Resultado: tempo exato por palavra mesmo em vídeo sem legenda automática.

## O ponto difícil: o áudio do vídeo
O app não pode baixar o vídeo do YouTube (regra do projeto). Há dois caminhos para o áudio:
1. **Ouvir o que está tocando** (`video.captureStream()` → AudioContext → AudioWorklet → app).
   - O Chrome do Android suporta.
   - Só tem o áudio **na hora em que toca**, então a legenda chegaria 1 a 3 s atrasada.
   - Serve para vídeo sem legenda (ver depois de ouvir), mas não serve para acender a palavra na hora.
   - Há relatos de áudio vazio quando o vídeo usa MediaSource (o caso do YouTube), num bug do Safari, e de um bug de captura no WebView do Android corrigido na versão 149. Precisa testar no aparelho.
2. **Ler o áudio que o próprio player já baixou na frente.**
   - O YouTube guarda dezenas de segundos à frente no `SourceBuffer`. O app copiaria esses pedaços de áudio quando o player os recebe (`appendBuffer`) e transcreveria **antes** da fala chegar.
   - Assim a legenda e o tempo ficam prontos a tempo.
   - É o caminho que imita o CapCut (processar antes de mostrar).
   - Ponto cinzento: usa os dados de mídia do player fora do player (só para análise, sem tocar).
   - Mais trabalho: separar o áudio (Opus/WebM ou AAC/MP4) e decodificar.

## Recomendação
- **Fase 1, alinhar a legenda que o YouTube já tem.** É o problema atual do tempo das palavras. Whisper base.en no celular + caminho 2 do áudio + o `alignToAsr` que já existe. Baixar o modelo (~60 MB) só quando o usuário ligar a opção.
- **Fase 2, criar legenda para vídeo sem legenda.** O mesmo motor gera as linhas em inglês, e o ML Kit traduz.
- **Primeiro teste de risco:** no celular, conseguir o áudio adiantado do player dentro do WebView. Se não der, cair no caminho 1 (ao vivo, com atraso) para a Fase 2.
- **Custo:** NDK + CMake para compilar o whisper.cpp (disponíveis aqui pelo `dl.google.com`), mais ~60 MB de download no celular.
- **Velocidade:** não dá para garantir. Num celular médio o modelo base deve rodar mais rápido que o vídeo, mas os números públicos são de emulador.

## Fontes
- CapCut, legendas automáticas: https://www.capcut.com/tools/auto-caption-generator · https://www.capcut.com/resource/how-to-generate-automatic-captions-and-correct-recognition-errors
- Motor do CapCut (blog, não oficial): https://ruoqijin.com/blog/asr-deep-dive-2025-2026
- Comparativo de ferramentas de legenda (comunicado de imprensa): https://www.prnewswire.com/news-releases/best-ai-subtitle-generator-tools-2026-capcut-recognized-for-automating-captions-and-making-videos-more-accessible-by-software-experts-302948013.html
- Como corrigir os erros do CapCut: https://sonix.ai/ai/add-auto-captions-capcut/
- whisper.cpp no Android com tempo por palavra (medições): https://github.com/ideaconnect/clipra/pull/105 · https://github.com/ideaconnect/clipra/issues/7
- Métodos de tempo por palavra no Whisper: https://whipscribe.com/blog/word-level-timestamps-whisper-2026
- WhisperX: https://github.com/m-bain/whisperx · artigo: https://arxiv.org/abs/2303.00747
- Vosk: https://www.positioniseverything.net/tools/vosk/
- captureStream: https://caniuse.com/wf-capture-stream-audio-video · https://www.w3.org/TR/mediacapture-fromelement/
- Bug MediaSource + AudioWorklet (Safari): https://bugs.webkit.org/show_bug.cgi?id=266922
- Bug de captura de áudio no WebView do Android (corrigido na 149): https://support.discord.com/hc/en-us/articles/40397083647511--SOLVED-Audio-Issues-when-Screensharing-on-Android
