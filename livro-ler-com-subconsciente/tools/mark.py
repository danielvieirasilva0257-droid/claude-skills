# Marks the chosen words in parts/*.html: a doodle anchor (<span class="dda">) a little before the
# word, so the doodle floats beside it, and the word itself (<span class="cw">) for the pen arrow.
import sys, os, re, glob
base = sys.argv[1]
parts = sorted(glob.glob(os.path.join(base, 'parts', '*.html')))
src = {os.path.basename(f): open(f, encoding='utf-8').read() for f in parts}
def plain_map(html):  # index of every text character outside tags
    idx, intag = [], False
    for i, ch in enumerate(html):
        if ch == '<': intag = True
        elif ch == '>': intag = False; continue
        if not intag: idx.append(i)
    return idx
for line in open(sys.argv[2], encoding='utf-8'):
    line = line.rstrip('\n')
    if not line.strip() or line.startswith('#'): continue
    phr, icon, side, *rest = line.split('|')
    fpre = None
    if re.match(r'^\d\d-[\w-]+\.html:', phr): fpre, phr = phr.split(':', 1)
    cw = rest[0] if rest and rest[0] else phr
    hits = [(f, m.start()) for f, t in src.items() if not fpre or f == fpre for m in re.finditer(re.escape(phr), t)]
    if len(hits) != 1: print('!!', phr, len(hits)); continue
    f, pos = hits[0]; t = src[f]
    cpos = pos + phr.find(cw)           # the enclosing block is the one around the marked word
    opens = [(t.rfind(o, 0, cpos), o[1:-1].strip()) for o in ('<p>', '<p ', '<li>', '<li ', '<td>', '<td ', '<dd>', '<dd ')]
    ps, tag = max(opens)
    pe = t.find(f'</{tag}>', cpos)
    body_start = t.find('>', ps) + 1
    para = t[body_start:pe]
    wpos = pos + phr.find(cw) - body_start
    pm = plain_map(para)
    plen = len(pm)
    wplain = sum(1 for i in pm if i < wpos)
    short = side.endswith('s')
    need = 170 if short else 270        # characters the float needs beside it to avoid a gap
    a = max(0, min(wplain - 25, plen - need))
    # snap back to the start of a word, never before a tag-only boundary
    txt = ''.join(para[i] for i in pm)
    while a > 0 and txt[a - 1] != ' ': a -= 1
    if a > wplain: a = wplain
    ahtml = pm[a] if a < plen else len(para)
    # do not put the anchor inside an inline tag that opens before it and closes after the word
    anchor = f'<span class="dda" data-d="{icon}" data-s="{side}"></span>'
    new = para[:ahtml] + anchor + para[ahtml:wpos] + f'<span class="cw">{cw}</span>' + para[wpos + len(cw):]
    src[f] = t[:body_start] + new + t[pe:]
    print(f'{f:16s} len={plen:4d} word@{wplain:4d} anchor@{a:4d} {side:2s} {icon:11s} {cw}')
for f, t in src.items(): open(os.path.join(base, 'parts', f), 'w', encoding='utf-8').write(t)
