# Prints the text of a part file block by block (p, li, h2/h3, panel titles) with an index, to plan sketches.
import sys, re
t = open(sys.argv[1], encoding='utf-8').read()
for i, m in enumerate(re.finditer(r'<(h1|h2|h3|p|li|div class="ttl")(\s[^>]*)?>(.*?)</(h1|h2|h3|p|li|div)>', t, re.S)):
    tag, body = m.group(1), m.group(3)
    s = re.sub(r'<[^>]+>', '', body); s = re.sub(r'\s+', ' ', s).strip()
    mark = '*' if 'class="dda"' in body else ' '
    if tag in ('h1', 'h2', 'h3') or tag.startswith('div'): print(f'\n## {s}')
    else: print(f'{mark}{i:3d} [{tag} {len(s)}] {s[:int(sys.argv[2]) if len(sys.argv) > 2 else 900]}')
