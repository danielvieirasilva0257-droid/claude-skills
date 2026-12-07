# 17_ink · Chinese freehand ink painting (Bada Shanren / Qi Baishi)

> Source: transfer test A (done by an independent agent that only read the skill, 2026-10-04). The scene code was ported after integration to `scripts/engine/scenes/17_ink.js`.

File name during the experiment `scenes/01_ink.js` (313 lines). Frame difference 0.45 ↔ 0.9 s is 3.3% (threshold 24), adjacent-frame median 0.62%, no still frame pairs.

**Pipeline** (the opposite of the 09 benchmark: paper is the ground, ink is only added, never laid flat). Opening `lt += 0.12`, so frame 0 already has the first few strokes down and isn't blank paper (the screening pointed out a blank-paper first frame can't serve as a cover).
Xuan paper (cached) → wash layer: pale ink distant hills, vermilion sun → mist bands (paper-coloured blurred ellipses moving sideways) → a small bird flying past → static strokes: window, table, ground line, cached once written → bamboo branch (leaf clusters shaped like the character "ge") → Qi Baishi shrimp in the hanging scroll → cat: ochre wash + scorched ink → girl: indigo wash + baimiao outline + drapery lines → gossamer steam → seal.

**Xuan paper**
`P.texture('#efe6d0', scale .0025, amt 9, grain 7)`. On top, 2,600 short arcs of paper fibre: half brown α .05–.13, half light α .12–.27. Plus a radial vignette, α .22 at the edges.

**Brush `brush(c, pts, {w, tone, dry, reveal, bristles, head, tail})`**
- The point list is first densified with Catmull-Rom, then resampled at 4 px equal arc length (`KIT.resample`). Without resampling, the frequency of the flying-white noise changes with stroke length.
- Brush pressure: `prof(q) = smoothstep(0,head,q) · (1−0.7·smoothstep(1−tail,1,q)) · (0.85+0.15·noise)`.
- Wet core: the whole stroke is filled as a ribbon, width `w·prof·(1−0.85·dry·q^0.8)`, α tone × 0.72. Thinner toward the end, as the ink runs out.
- Bristles: each one a **continuous** polyline, offset sideways ±0.475w·prof. Where the noise `noise(k·1.9, i·0.09)` drops below `dry·q^1.2·0.95+0.05` it breaks, and the paper showing through is the flying white.
- Pitfall: the first version drew bristles "each small segment its own stroke + round cap", and the joins stacked into dark dots every so often, like bamboo nodes or hemp rope. It must be one continuous path per bristle, with butt caps.
- Parameters: window frame w 14–18, dry .45–.6; tabletop w 22; drapery lines w 4–6, dry .3–.4, tone .78; ground line w 5, dry .85, tone .35.

**Wash layer `washLayer`**
- The shape is first drawn on a scratch canvas, then composited onto the paper with multiply, in two passes.
- Outer bleed: `blur(halo·(0.4+grow))`, α haloA·grow.
- Body: `blur(blur·(1.6−0.6grow))`.
- grow goes from 0 to 1 with lt: at the opening it spreads from nothing, and afterwards the outer bleed keeps widening slowly — "ink spreading in the paper".
- Girl halo 12, α .6; cat halo 9, α .78; distant hills halo 14.

**Reserved white**
- The cat's white parts (muzzle, chest, paws) are cut out of the ochre layer with `destination-out`, showing the paper colour. That has more ink-painting flavour than painting white.
- The girl's crossed-collar inner robe is cut out the same way.
- The face is filled with paper colour, then outlined in 1.8 px scorched ink baimiao.

**Colour**
- Ink `[16,14,12]`, split into five tones by tone (scorched .9 / thick .8 / heavy .6 / light .35 / clear .15).
- Ochre (cat) `#c47a3c`; indigo (robe) `#6f8aa0`, wide sleeves `#7d97ab`; gamboge (blonde hair) `rgba(226,170,52,.75)` multiply.
- Rouge red dotted in only three places: sash, hairpin bead, lips, `[190,40,40]`. Plus the vermilion sun `#d8553f` and the seal `#c4281e`.

**Motif animation**
- **Writing it out at the opening**: lt 0 → 0.45, each stroke `reveal = ss(d, d+l, lt/0.45)`, written out in the order window, table, bamboo, cat, figure.
- Bamboo: a jointed pale-ink main branch swaying around (835, 70) by `sin(2.9t)·0.11`, more toward the tip. 5 "ge"-shaped leaf groups of 3 leaves each (L110, w15), fluttering `sin(7t+g)·0.2`.
- Mist bands: 4 paper-coloured ellipses, blur 14, α .72, moving sideways at 150–270 px/s, the distant hills appearing and disappearing.
- Bada-style small bird: darting past from the right side of the window at 420 px/s, wings as two strokes, flapping about 8 times per second (`sin(52·lt)`).
- Qi Baishi shrimp (two in the hanging scroll, 1.45×): 6 pale-ink segments + one scorched-ink stroke in the middle of the carapace, two long and two short antennae as travelling waves, three-segment long claws, body curving `sin(7t)·0.12`, swimming along a curve.
- Bada's white eye: the cat's pupil dot pushed up to the top of the eye — "white eyes turned to the sky".
- Seal: lt 0.3–0.4 pressed from 1.5× down to 1×, stamped with multiply; white-character "Baishi".

**Pitfalls**
- Static strokes are drawn live while being written out, then cached once as `ink_static`; otherwise thousands of bristles would be drawn every frame.
- The bird's first path crossed the bamboo leaves and couldn't be seen; moved above the mist band at y ≈ 470, it reads.
- The wash uses multiply, which is transparent, so the windowsill's ink line showed through the cat's ears and the table legs through the skirt, which the screening read as "wrong layering". Fix: first lay a layer of paper colour inside the cat's and the robe's silhouettes (clip, then drawImage the paper), then the wash. Equivalent to "reserving this area" on the paper first.
