# usage: python3 lab/zoom.py book.pdf outdir dpi page page ...
import sys, os, subprocess
from PIL import Image
pdf, out, dpi, pages = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4:]
os.makedirs(out, exist_ok=True)
ims = []
for p in pages:
    base = os.path.join(out, f'z{p}')
    subprocess.run(['pdftoppm', '-r', dpi, '-png', '-singlefile', '-f', p, '-l', p, pdf, base], check=True)
    ims.append(Image.open(base + '.png'))
s = Image.new('RGB', (sum(i.width for i in ims) + 10 * len(ims), max(i.height for i in ims)), '#888'); x = 0
for i in ims: s.paste(i, (x, 0)); x += i.width + 10
s.save(os.path.join(out, 'z.png')); print(os.path.join(out, 'z.png'))
