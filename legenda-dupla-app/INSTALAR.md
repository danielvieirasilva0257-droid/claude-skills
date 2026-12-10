# Legenda Dupla 0.7.3 (protótipo): como instalar e testar

## Instalar (uns 3 minutos)

1. **Baixe o APK no celular:** `legenda-dupla-0.7.3.apk` (13,8 MB). Ele está na conversa com o Claude e também no GitHub, na branch `claude/great-cerf-wl206v`, pasta `legenda-dupla-app/apk/`.
2. **Abra o arquivo** pela notificação do download ou pelo app "Arquivos" → "Downloads".
3. O Android vai avisar que o app vem de "fonte desconhecida". Toque em **Configurações** e ative **"Permitir desta fonte"** para o navegador ou o app de arquivos que você usou. Depois volte.
4. Toque em **Instalar**. Se o Play Protect perguntar, toque em **"Mais detalhes" → "Instalar mesmo assim"**. Isso acontece porque o app não veio da Play Store. O código é nosso.
5. Abra o app **Legenda Dupla** (ícone escuro com duas barras, uma branca e uma amarela).

Para instalar uma versão nova depois, é só abrir o APK novo por cima. Não precisa desinstalar, porque todas as versões usam a mesma assinatura.

## Usar

- O app abre o YouTube normal, dentro dele. Navegue, pesquise e escolha um vídeo **em inglês**.
- Embaixo do vídeo aparece o painel escuro com a **legenda dupla**: inglês em branco e português em amarelo. A linha que está tocando fica destacada e a palavra falada fica marcada em amarelo.
- **Toque em qualquer palavra em inglês:** o vídeo volta para o momento em que ela é falada e continua tocando. Ele não pausa no fim da frase.
- **Durante a propaganda,** aparece uma faixa amarela "Anúncio passando" no painel. A legenda fica parada no ponto onde o vídeo parou e volta sozinha quando o anúncio termina. O toque nas palavras fica desligado durante o anúncio.
- **Tempo das palavras:** "A ‹" → "Mais…" (Configurações) → "Tempo das palavras". Três opções:
  - **Pelo som** (padrão, instantâneo, sem IA, sem download): o app olha o volume do áudio que o player já carregou na frente (onde a voz sobe e desce) e encaixa cada palavra na hora em que é falada. Assim que um pedaço de áudio chega, as linhas dele já ficam prontas, antes da fala. A faixa "♪ Pelo som: X de Y linhas encaixadas · Z% do vídeo lido" mostra o andamento.
  - **Som + IA:** faz o mesmo e, por cima, a IA Whisper ouve trechos inteiros (cortados nas pausas) e refina o tempo. Na primeira vez baixa o modelo grátis (uns 60 MB, use Wi-Fi). Precisa de celular de 64 bits e gasta mais bateria. A faixa mostra "Processando a fala… X% do vídeo pronto" e "X% do vídeo processado ✓", com uma barrinha de 0 a 100%.
  - **Desligado:** usa só o tempo que o YouTube manda.
  - No ⓘ, cada palavra mostra de onde veio o tempo: ♪ som, ◆ IA, ✓ YouTube, ~ estimado.
- **Bloquear anúncios (opcional):** "A ‹" → "Mais…" (Configurações) → "Bloquear anúncios do YouTube" → Ligado. Vem desligado. A página recarrega ao mudar. Se algum anúncio passar, o app toca em "Pular" sozinho quando o botão aparece.
- **Toque em qualquer ponto da linha em inglês:** cada palavra tem uma área de toque invisível que vai até a metade do espaço até a vizinha, então palavras curtas ("a", "I", "to") também pegam.
- **Arraste a barra do painel** (onde fica o texto de status) para baixo se quiser ver mais da página. O painel nunca sobe por cima do vídeo. Um toque rápido nela recolhe ou abre o painel, o que ajuda a ver comentários e vídeos relacionados.
- **"A ‹" no painel:** abre as opções da legenda, que deslizam para a esquerda dentro da barra:
  - A− / A+ (tamanho);
  - Acender ✓/✗ (palavras acendendo);
  - três amostras "Aa" (caixa cheia, contorno ou só a letra);
  - as cores do destaque;
  - "Mais…", que abre a tela completa.
  - Toque em "A ›" para fechar.
- **Primeira vez (e uma vez depois desta atualização):** o app abre um tutorial curto com a pergunta "Você já usou o Legenda Dupla?". Para rever: "A ‹" → "Mais…" → "Ver o tutorial de novo".
- **Seta do CC:** se o app não conseguir pegar a legenda de um vídeo sozinho, aparece (depois do anúncio, nunca durante) uma seta apontando para o botão CC do YouTube. Toque no vídeo, ligue o CC e desligue de novo. A legenda dupla aparece e a seta some.
- **A palavra em português só acende quando o equivalente foi confirmado** por uma checagem nos dois sentidos (inglês → português e português → inglês). Se não confirmar, ela não acende, para não acender a palavra errada. O ⓘ mostra a porcentagem confirmada.
- **Mais… (Cores e estilo):** cor do destaque, estilo do destaque (caixa cheia, só o contorno ou só a letra colorida), cor do inglês, cor do português, fundo preto na tela cheia, palavras acendendo e sincronia, com prévia ao vivo.
- **Tradução:** por padrão, cada frase em inglês é traduzida no próprio celular, então a palavra equivalente fica na mesma linha e acende mais vezes. Enquanto isso, aparece o português do YouTube. Dá para trocar em "Mais…" → "Tradução em português".
- **Vídeo sem legenda automática** (o ⓘ mostra "Só tempo por frase"): as palavras acendem num ritmo estimado da fala, que pode ficar um pouco na frente em pausas longas.
- **Do app do YouTube:** em um vídeo, toque em **Compartilhar → "Ver com legenda dupla"**. O vídeo abre direto aqui.
- **A palavra em português acende junto:** quando a palavra em inglês acende, a palavra equivalente em português também acende. A ligação é feita por máquina (o tradutor do celular traduz cada palavra e procura na frase), então palavras pequenas como "the" e "of" às vezes acendem no lugar errado.

## Tela cheia (deitado)

- Use o botão de tela cheia do próprio YouTube. A legenda sobe enquanto a barra do vídeo aparece e volta para baixo quando ela some. A legenda dupla aparece embaixo, com o **português em cima e o inglês embaixo**.
- As palavras em inglês também podem ser tocadas aqui.
- **Toque na tela:** aparecem os controles do YouTube e, no canto de cima **à esquerda**, um botão amarelo **"A"**. Ele some sozinho em uns 3 segundos. Enquanto os controles do YouTube aparecem, a legenda sobe um pouco para não ficar em cima da barra do vídeo.
- **Toque no "A"** para abrir os controles da legenda:
  - **▲ Subir / ▼ Descer:** muda a altura da legenda na tela;
  - **A− Menor / A+ Maior:** muda o tamanho da letra;
  - **Sincronia − / +:** o mesmo ajuste do ⚙ (destaque mais cedo ou mais tarde);
  - **Destacar palavras:** liga ou desliga as palavras acendendo, tanto em inglês quanto em português. Vale também para a tela em pé;
  - **Ordem:** português em cima ou inglês em cima;
  - **Legenda:** mostra ou esconde;
  - **Fundo preto:** liga ou desliga a caixa escura atrás da legenda;
  - **Cores e estilo…:** abre a mesma tela do ⚙;
  - **Fechar.**
- Tudo fica salvo para a próxima vez.
- Durante o anúncio, a legenda some.

## Os 3 testes de risco (o mais importante desta versão)

Faça nesta ordem e, no fim, toque em **ⓘ → Copiar** e cole o texto na conversa com o Claude.

1. **Login:** toque no ícone de conta do YouTube (canto de cima) e entre na sua conta do Google.
   - Se aparecer *"Este navegador ou app pode não ser seguro"*, o Google recusou o login dentro do app. Anote isso. O app continua funcionando sem login, só sem a sua conta.
2. **Legenda:** abra um vídeo em inglês com legenda, como uma palestra TED ou um vídeo de canal americano grande.
   - Espere uns segundos. O status deve mostrar "Inglês + português".
   - Se aparecer o pedido para tocar no **CC**, toque no botão CC do vídeo uma vez. Depois pode desligar.
3. **Tempo por palavra:** toque numa palavra no meio de uma frase e veja se o vídeo volta exatamente nela.
   - O ⓘ mostra o resultado: "Tempo exato por palavra" (o melhor), "Legenda humana alinhada" (ótimo) ou "Só tempo por frase" (aproximado).

Teste uns 3 vídeos diferentes: um com legenda só automática, um com legenda feita por pessoas e um vídeo longo.

## O que esta versão ainda não faz

- Sem salvar palavras, flashcards ou exportar para o Anki.
- Vídeos sem nenhuma legenda em inglês não funcionam. O plano C para eles é transcrever com o Whisper.
- Se o YouTube não mandar o português, o app traduz no próprio celular com o tradutor gratuito do Google (ML Kit). Na primeira vez ele baixa uns 60 MB (dois tradutores: inglês → português e português → inglês).

## Tradutor flutuante (WhatsApp, Instagram e outros apps)

**Trocar o que você escreveu pelo inglês (funciona sempre, sem ligar nada):** no WhatsApp, no Instagram ou em qualquer app, selecione o texto que você escreveu → no menu que aparece, toque em ⋮ (ou "Mais") → **"Traduzir (Legenda Dupla)"** → **"Trocar pelo inglês"**. O inglês entra no lugar do texto selecionado.
- Também serve para ler: selecione uma mensagem recebida → "Traduzir (Legenda Dupla)" → aparece a tradução, com Copiar.

**Bolinha do app (menu de tudo):** dentro do app há uma bolinha flutuante (arraste para onde quiser). Toque nela para abrir o menu: Configurações, Tempo das palavras, Letra maior/menor, Bloquear anúncios, Diagnóstico, Tutorial e Início do YouTube. No fim fica a chave **"Bolinha flutuante fora do app"**. A borda da bolinha fica amarela quando a de fora está ligada e cinza quando está desligada.

**Ligar a bolinha fora do app:**
1. Toque na bolinha do app → ligue **"Bolinha flutuante fora do app"** → "Continuar". (Também dá por "A ‹" → "Mais…" → "Ligar o tradutor flutuante".)
2. Ligue **"Permitir sobreposição a outros apps"** para o Legenda Dupla e volte.
3. O Android pergunta se o app pode capturar a tela: toque em **"Iniciar"**. É para ler o texto que você tocar e as legendas; tudo fica no celular. O Android pergunta isso toda vez que você liga o tradutor flutuante.
4. Saia do app: a bolinha aparece por cima dos outros apps. Arraste para onde quiser. Dentro do Legenda Dupla ela se esconde, porque lá vale a bolinha do app.

**Traduzir uma mensagem:** toque no ícone → toque na mensagem. Aparece um cartão com a tradução: **Copiar**, **Para inglês / Para português** e **✕**.

**Legenda ao vivo:**
1. **Segure** o ícone → **"Escolher a área da legenda"** → arraste o dedo por cima de onde a legenda aparece.
2. A tradução aparece numa faixa logo abaixo e vai mudando sozinha.
- Para desligar: segure o ícone → "Legenda ao vivo: desligar".

**Se aparecer "Acesso negado ao app" (configuração restrita):** o Android bloqueia essa permissão para apps que não vieram da Play Store. Para liberar, uma vez só:
1. Configurações do Android → Apps → **Legenda Dupla** (ou, no app, quando aparecer o aviso, toque em "Abrir informações do app").
2. Toque nos **3 pontinhos ⋮** no canto de cima → **"Permitir configurações restritas"** → confirme com senha ou digital.
3. Volte ao app e ligue a bolinha de novo: agora "Sobrepor a outros apps" deixa ligar.

**Desligar tudo:** segure o ícone → "Desligar o tradutor flutuante" (ou toque na notificação "Tradutor flutuante ligado").

**Por que não usa "acessibilidade":** a versão 0.7.0 usava, e o Google Play Protect bloqueia a instalação de apps de fora da loja que pedem acessibilidade. A 0.7.1 não pede.
