# Aprendizados: humanizer

Adendos datados. O mais novo fica embaixo. Os arquivos oficiais ficam intactos.

## 09/10/2026: entrada na base

- **Para que serve:** pega um texto com cara de IA e reescreve para soar como uma pessoa específica. Tem três modos: `detect` (só aponta os padrões e dá nota de 0 a 100), `rewrite` (o padrão) e `edit` (edita um arquivo no lugar). Tem cinco vozes: `casual`, `professional`, `technical`, `warm` e `blunt`.
- **Para texto de marketing, use `--purpose marketing`:** parágrafos curtos, benefícios concretos e **uma só** chamada para ação no final.
- **Regras que importam:**
  - **Nunca inventar fatos.** Se faltar um detalhe concreto, apontar a lacuna.
  - **Menos é mais.** Um tique isolado (um travessão, uma lista de três) não prova nada. Só um aglomerado de sinais conta. Texto que já tem "pulso" muitas vezes pede nenhuma edição.
  - Não mexer em citações, títulos, código e exemplos.
- **Ela é escrita para inglês.** Os padrões de vocabulário ("delve", "tapestry", "leverage") e as regras de pontuação são do inglês. Para o português do Brasil, valem os princípios (variar o tamanho das frases, trocar o abstrato pelo concreto, tomar posição, sem fechamento arrumadinho) e a lista de equivalentes do combo `skills/combos/combo-copy-humanizada/SKILL.md`.
- **A nota de 0 a 100 feita pelo próprio modelo infla o resultado**, como o `SKILL.md` avisa. Use como sinal, não como veredito. O teste final é o usuário ler em voz alta.
- **Quando usar:** sempre depois da `copywriting`, e também para revisar qualquer texto que soe "robótico".

## 12/10/2026: roteiro do Rotina v3

- `rewrite --purpose marketing`, voz `casual`. Tirou o tom de anúncio ("Aí cada coisa fica num app diferente", "cai direto no gráfico") sem mexer nos fatos nem na CTA. Antes e depois: `research_notes/Rotina v3 2026-10/roteiro/`.

## 06/12/2026: livro "Ler com o subconsciente"

- Usada no texto em português do livro (14 capítulos, no estilo de Greg McKeown: uma história real, a ideia e depois os exercícios).
- **O que a passada procurou:** frases "não é X, é Y" em série, trios forçados, travessão (o livro final não tem nenhum) e "estudos mostram" sem dizer qual estudo. Cada número do texto tem autor e ano, ou o tamanho da amostra.
- **Não inventar:** as histórias e citações vieram de notas verificadas (`research_notes/Livro Ler com o subconsciente/`). Quando a fonte não confirmava um detalhe, o detalhe saiu.
- **Citação nas epígrafes fica intacta,** mesmo que soe "formal": é a fala do autor.

## 07/12/2026: voz do autor no livro

- O Daniel pediu trechos pessoais, "como se eu estivesse escrevendo" para o leitor. Foram escritos uma carta de abertura e 7 trechos curtos em primeira pessoa.
- **Sem inventar fato:** só o que se sabe dele (editor de motion, aprendendo inglês) e opiniões. Cenas do dia a dia ficam genéricas (sem data, nome ou número) e o Daniel é avisado de que são rascunhos para trocar por lembranças reais.
- O que deu voz: falar "você" direto, confessar ("eu era do time da releitura"), opinião assumida ("aqui vou ser direto") e analogias do ofício dele (edição, linha do tempo, atalho de teclado).
