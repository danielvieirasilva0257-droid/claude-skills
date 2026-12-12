# usage: python3 tools/sheet.py first last out.png [dpi]
import sys, subprocess, glob, os
from PIL import Image
f, l, out = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
dpi = sys.argv[4] if len(sys.argv) > 4 else '45'
HERE = os.path.dirname(os.path.abspath(__file__))
tmp = os.path.join(HERE, '..', 'z9', 'sh')
os.makedirs(tmp, exist_ok=True)
for g in glob.glob(tmp + '/s-*.png'): os.remove(g)
subprocess.run(['pdftoppm', '-r', dpi, '-f', str(f), '-l', str(l), '-png', os.environ.get('BOOK_PDF', os.path.join(HERE, '..', 'v3', 'Ler com o subconsciente.pdf')), tmp + '/s'], check=True)
ims = [Image.open(x) for x in sorted(glob.glob(tmp + '/s-*.png'))]
per = 4
rows = [ims[i:i + per] for i in range(0, len(ims), per)]
W = max(sum(i.width for i in r) + 10 * len(r) for r in rows); H = sum(max(i.height for i in r) + 10 for r in rows)
o = Image.new('RGB', (W, H), 'white'); y = 0
for r in rows:
    x = 0
    for i in r: o.paste(i, (x, y)); x += i.width + 10
    y += max(i.height for i in r) + 10
o.save(out)
