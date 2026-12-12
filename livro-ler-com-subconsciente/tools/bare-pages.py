# Lists pages with few drawn vector strokes (likely no illustration). Raster plates count as illustrated.
import sys, pdfplumber
with pdfplumber.open(sys.argv[1]) as pdf:
    out = []
    for i, p in enumerate(pdf.pages, 1):
        n = len(p.curves) + len(p.lines)
        if p.images: n += 10000
        out.append((i, n))
    lim = int(sys.argv[2]) if len(sys.argv) > 2 else 60
    print('low:', [(i, n) for i, n in out if n < lim])
    print('all:', ' '.join(f'{i}:{n}' for i, n in out))
