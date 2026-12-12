# Removes a doodle callout: the anchor <span class="dda" data-d="KEY"> and the pen-marked word
# (<span class="cw">) of the same block, leaving the text as it was.
# usage: unmark.py <base> KEY [KEY...]
import sys, os, re, glob
base = sys.argv[1]
for key in sys.argv[2:]:
    done = False
    for f in sorted(glob.glob(os.path.join(base, 'parts', '*.html'))) + [os.path.join(base, 'epigrafes.js')]:
        t = open(f, encoding='utf-8').read()
        m = re.search(r'<span class="dda" data-d="%s" data-s="\w+"></span>' % re.escape(key), t)
        if not m: continue
        a = m.start()
        opens = [t.rfind(o, 0, a) for o in ('<p>', '<p ', '<li>', '<li ', '<td>', '<td ', '<dd>', '<dd ', '<div class="ttl"')]
        ps = max(opens)
        ends = [x for x in (t.find(e, a) for e in ('</p>', '</li>', '</td>', '</dd>', '</div>')) if x > 0]
        pe = min(ends)
        block = t[ps:pe].replace(m.group(0), '', 1)
        block = re.sub(r'<span class="cw">(.*?)</span>', r'\1', block, count=1)
        t = t[:ps] + block + t[pe:]
        open(f, 'w', encoding='utf-8').write(t)
        print('removed', key, 'from', os.path.basename(f)); done = True; break
    if not done: print('!! not found', key)
