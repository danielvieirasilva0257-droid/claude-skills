#!/usr/bin/env bash
# Re-download the haircut diagram references (images are NOT stored in this public repo: they are © hairfinder.com / MHD).
# Usage: bash baixar-referencias.sh <output-folder>
# Needs www.hairfinder.com allowed in the environment network.
set -euo pipefail
OUT="${1:?usage: baixar-referencias.sh <output-folder>}"
mkdir -p "$OUT/diagramas" "$OUT/passos-masculino" "$OUT/passos-chanel"
T=https://www.hairfinder.com/techniques
H=https://www.hairfinder.com/hairdressing-howto

get() { curl -sSL --max-time 60 -o "$1" "$2" -w "%{http_code} %{size_download} $2\n"; }

# Templates (front, profile, top+back) as GIF and printable PDF
for f in haircuttingtemplate-front.gif haircuttingtemplate-profile.gif haircuttingtemplate-top.gif \
         hairfinder-haircutting-template-front.pdf hairfinder-haircutting-template-profile.pdf \
         hairfinder-haircutting-template-top-back.pdf; do
  get "$OUT/diagramas/$f" "$T/$f"
done

# Cut diagrams and sectioning
for f in short-graduated-haircut.gif long-graduated-haircut.gif uniform-layered-haircut.gif \
         one-length-haircut.gif bob-haircut-how.jpg blunt-bob-haircut.jpg star-sectioning.gif \
         sectionsback.jpg sectionssides.jpg seven-sections.jpg seven-sections-2.jpg; do
  get "$OUT/diagramas/$f" "$T/$f"
done

# Step photos: short men's flat graduation (Stacey Broughton / MHD)
for i in $(seq 1 18); do get "$OUT/passos-masculino/step$i.jpg" "$H/shortmenshaircut-step$i.jpg"; done
get "$OUT/passos-masculino/finish.jpg" "$H/shortmenshaircut-finish.jpg"

# Step photos: short graduated bob (Stacey Broughton / MHD)
for i in $(seq 1 19); do get "$OUT/passos-chanel/step$i.jpg" "$H/short-bob-step$i.jpg"; done
