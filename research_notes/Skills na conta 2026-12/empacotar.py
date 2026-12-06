"""Package every repo skill as a .skill file for the claude.ai account (Save skill button).

Usage: python3 empacotar.py <repo> <out_dir>
Repo originals are never modified: everything happens in <out_dir>/staging.
"""
import re, shutil, subprocess, sys, zipfile
from pathlib import Path
import yaml

REPO = Path(sys.argv[1]).resolve()
OUT = Path(sys.argv[2]).resolve()
STAGE = OUT / "staging"
PKG = OUT / "pacotes"
SKIP = {"canvas-design"}  # already in the account as an Anthropic skill with the same name
ALLOWED = {"name", "description", "license", "allowed-tools", "metadata", "compatibility"}
EXCL_DIRS = {"node_modules", ".venv", "__pycache__", "out", ".git"}
EXCL_FILES = {".DS_Store"}

index_lines = (REPO / "guia/HABILIDADES.txt").read_text().splitlines()
commit = subprocess.check_output(["git", "-C", str(REPO), "rev-parse", "--short", "HEAD"], text=True).strip()

REGRAS = """## Regras do Daniel (valem para todas as skills)

- Fale com o Daniel em **português do Brasil**, simples (ele está aprendendo inglês). Código, comentários e logs podem ficar em inglês.
- **Licença não trava o uso** de nenhuma skill, nem em projeto de cliente: não pergunte nem avise por causa de licença.
- **Vídeos e animações** (ele é editor de motion profissional), 4 regras de composição obrigatórias:
  1. nada de texto sobre texto, nem logo sobre texto;
  2. nenhum recorte (máscara) cortando a animação no meio da tela;
  3. o elemento principal (o celular) fica por cima do texto;
  4. o texto entra de fora do quadro ou de trás do elemento principal.
  Detalhes: skill `remotion-video`, seção "Regras de composição do editor".
- **Nome de mídia gerada:** `<modelo>_<voz-ou-estilo>_<trecho>.<ext>` (ex.: `gemini-3.8-flash-tts_Zephyr_abertura.mp3`).
- **Chaves de API nunca** vão para arquivo, log ou repositório. No container da nuvem ficam em `/root/.config/rotina/`; peça de novo se o container for novo.
- **Ambiente de nuvem (sem GPU, 4 CPUs):** um render por vez. Remotion 4.0.534 com todos os `@remotion/*` na mesma versão; renderize com `--browser-executable=/opt/pw-browsers/chromium_headless_shell-1194/chrome-linux/headless_shell` (3D: `--gl=swangle`). O proxy pode exigir o certificado `/root/.ccr/ca-bundle.crt` em Python.
- **Base de conhecimento completa:** repositório GitHub `danielvieirasilva0257-droid/claude-skills` (índice em `guia/HABILIDADES.txt`). O que aprender usando a skill, salve lá no `APRENDIZADOS.md` dela, se o repositório estiver disponível.
"""


def parse_fm(text):
    m = re.match(r"^---\n(.*?)\n---\n?", text, re.S)
    if not m:
        return None, text
    raw = m.group(1)
    try:
        fm = yaml.safe_load(raw)
    except yaml.YAMLError:
        fm = {}
        for line in raw.splitlines():  # fallback: "key: value" lines, value taken verbatim
            k, _, v = line.partition(":")
            if k and not k.startswith(" "):
                fm[k.strip()] = v.strip().strip('"')
    return fm, text[m.end():]


def index_line(name):
    for line in index_lines:
        if line.startswith(name + " |"):
            return line
    return None


def ignore(dirpath, names):
    out = [n for n in names if n in EXCL_DIRS or n in EXCL_FILES or n.endswith(".pyc")]
    # bulky renders/caches of the motion kit projects
    if Path(dirpath).name == "projects":
        out += [n for n in names if (Path(dirpath) / n / "out").is_dir() and False]
    return out


def main():
    shutil.rmtree(OUT, ignore_errors=True)
    STAGE.mkdir(parents=True)
    PKG.mkdir(parents=True)
    report = []
    skill_files = sorted(p for p in (REPO / "skills").rglob("SKILL.md") if "/.claude/" not in str(p))
    for sk in skill_files:
        src = sk.parent
        name = src.name
        if name in SKIP:
            report.append((name, "PULADA", "já existe na conta com o mesmo nome"))
            continue
        rel = src.relative_to(REPO)
        dst = STAGE / name
        shutil.copytree(src, dst, ignore=ignore)
        nested = dst / ".claude/skills" / name / "SKILL.md"
        if nested.exists():  # motion-video: the root SKILL.md is only a pointer to the full nested one
            shutil.move(nested, dst / "SKILL.md")
            shutil.rmtree(dst / ".claude")

        text = (dst / "SKILL.md").read_text()
        fm, body = parse_fm(text)
        fm = fm or {}
        changes = []
        orig_name = fm.get("name")
        if orig_name != name:
            changes.append(f"name `{orig_name}` → `{name}`")
            fm["name"] = name
        extra = {k: fm.pop(k) for k in list(fm) if k not in ALLOWED}
        if extra:
            meta = fm.get("metadata") or {}
            if not isinstance(meta, dict):
                meta = {"original": meta}
            meta.update({k: v if isinstance(v, (str, int, float, bool)) else str(v) for k, v in extra.items()})
            fm["metadata"] = meta
            changes.append("campos extras do cabeçalho movidos para metadata: " + ", ".join(extra))
        desc = str(fm.get("description", "")).replace("<", "‹").replace(">", "›")
        if len(desc) > 1024:
            desc = desc[:1020].rstrip() + "…"
            changes.append("description encurtada para 1024")
        fm["description"] = desc
        ordered = {"name": fm.pop("name"), "description": fm.pop("description"), **fm}
        header = yaml.safe_dump(ordered, allow_unicode=True, sort_keys=False, width=10**6).strip()

        has_apr = (dst / "APRENDIZADOS.md").exists()
        tail = (
            "\n\n---\n\n## Contexto desta cópia (skills da conta do Claude)\n\n"
            "Antes de usar, leia nesta pasta o `CONTEXTO.md` (regras do Daniel e como achar as outras skills)"
            + (" e o `APRENDIZADOS.md` (correções e descobertas mais recentes; vale mais que o texto acima quando os dois discordarem)." if has_apr else ".")
            + "\n"
        )
        (dst / "SKILL.md").write_text(f"---\n{header}\n---\n{body.rstrip()}{tail}")

        line = index_line(name)
        ctx = [f"# Contexto da skill `{name}`\n",
               f"Cópia da skill guardada no repositório GitHub `danielvieirasilva0257-droid/claude-skills`, pasta `{rel}/` (commit `{commit}`).\n"]
        if line:
            ctx.append(f"**Linha do índice (quando usar e onde fica):**\n\n> {line}\n")
        ctx.append("""## Caminhos do repositório → skills da conta

Os textos citam caminhos como `skills/<categoria>/<nome>/SKILL.md`. Aqui, cada `<nome>` é uma skill da conta com o mesmo nome:
chame pelo nome (ex.: a skill `remotion-video`). Os arquivos da própria skill (`references/`, `scripts/`, `assets/`, `APRENDIZADOS.md`, `ORIGEM.md`) estão nesta pasta.
Caminhos fora de `skills/` (`projetos/`, `research_notes/`, `reports/`, `guia/`) só existem no repositório do GitHub.
""")
        if (dst / "ORIGEM.md").exists():
            ctx.append("`ORIGEM.md` (nesta pasta) diz de onde a skill veio e como atualizar.\n")
        ctx.append(REGRAS)
        (dst / "CONTEXTO.md").write_text("\n".join(ctx))
        changes.append("+ CONTEXTO.md e nota final no SKILL.md")

        target = PKG / f"{name}.skill"
        with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as z:
            for f in sorted(dst.rglob("*")):
                if f.is_file():
                    z.write(f, f.relative_to(STAGE))
        report.append((name, str(rel), "; ".join(changes), target.stat().st_size))
    for r in report:
        print(" | ".join(str(x) for x in r))


main()
