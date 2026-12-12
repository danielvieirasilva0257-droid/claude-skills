# Finds each phrase in the PDF and saves a crop around it (full page width), for checking arrows.
import sys, pdfplumber, subprocess, os
from PIL import Image
pdfp, out, *phrases = sys.argv[1:]
os.makedirs(out, exist_ok=True)
crops = []
with pdfplumber.open(pdfp) as pdf:
    for ph in phrases:
        hit = None
        for i, p in enumerate(pdf.pages):
            r = p.search(ph)
            if r: hit = (i, r[0], p.height); break
        if not hit: print('miss', ph); continue
        i, b, H = hit
        png = f'{out}/pg{i+1}.png'
        if not os.path.exists(png):
            subprocess.run(['pdftoppm', '-f', str(i+1), '-l', str(i+1), '-r', '80', '-png', '-singlefile', pdfp, png[:-4]], check=True)
        im = Image.open(png); s = im.height / H; mm = 72 / 25.4 * s
        top = max(0, int(b['top'] * s - 42 * mm)); bot = min(im.height, int(b['bottom'] * s + 22 * mm))
        crops.append(im.crop((0, top, im.width, bot))); print(ph, 'page', i + 1)
W = max(c.width for c in crops)
for k in range(0, len(crops), 4):
    grp = crops[k:k+4]; sheet = Image.new('RGB', (W * 2 + 10, sum(c.height for c in grp[::2]) + 400), '#777')
    y = [0, 0]
    for j, c in enumerate(grp):
        col = j % 2; sheet.paste(c, (col * (W + 10), y[col])); y[col] += c.height + 8
    sheet.crop((0, 0, sheet.width, max(y))).save(f'{out}/C{k//4}.png')
