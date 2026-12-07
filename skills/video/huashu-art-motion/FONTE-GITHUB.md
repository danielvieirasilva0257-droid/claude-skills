# Onde ficam os arquivos pesados desta skill

**Para que serve:** animação de ilustração e vídeo explicativo (em chinês): 36 estilos artísticos prontos, 16 receitas, 9 gramáticas de explicativo (Kurzgesagt, Vox, 3Blue1Brown, quadro branco, tipografia cinética, UI estilo Keynote), tabela de cenas com verificação, QA e entrega com sinal vermelho.

Esta cópia (a da conta do Claude) traz só o texto: o `SKILL.md` e as referências. As pastas `scripts/`, `assets/`, `tests/` ficam no GitHub, porque passam do limite da conta (200 arquivos por skill).

- **Fonte principal (versão fixada):** https://github.com/alchaincyf/huashu-art-motion/tree/c1ec25f0f632c0bb392e6f92c5a9b535c3b8ba40/
- **Cópia de segurança do Daniel:** não tem cópia completa no repositório do Daniel (144 MB); lá fica esta mesma versão leve, em skills/video/huashu-art-motion

## Como pegar antes de usar

1. Baixe só as pastas pesadas, na versão fixada:
```bash
F=/tmp/fonte-huashu-art-motion
git init -q $F && git -C $F remote add origin https://github.com/alchaincyf/huashu-art-motion
git -C $F sparse-checkout set --no-cone /scripts/ /assets/ /tests/
git -C $F fetch -q --depth 1 --filter=blob:none origin c1ec25f0f632c0bb392e6f92c5a9b535c3b8ba40 && git -C $F checkout -q FETCH_HEAD
```
2. Copie esta pasta da skill para uma pasta gravável (ex.: `cp -r <pasta-desta-skill> /tmp/huashu`) e ponha lá dentro o que baixou: `cp -r $F/scripts $F/assets /tmp/huashu/` (os `tests/` só se for mexer no motor). Daí em diante, a pasta da skill é `/tmp/huashu`. As `assets/` têm 49 MB: se só precisar dos scripts, tire `/assets/` do sparse-checkout.
3. Siga o `SKILL.md` normalmente. Onde ele cita `scripts/`, `assets/`, `tests/`, use as pastas baixadas.

Se o GitHub não abrir, peça ao Daniel o arquivo ou use a cópia de segurança. Nunca reescreva o código de memória.
