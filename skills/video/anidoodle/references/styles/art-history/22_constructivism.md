# 22_constructivism · 1924 Russian Constructivist poster (Rodchenko / Lissitzky)

> Source: transfer test B (done by an independent agent that only read the skill, 2026-10-04). The scene code was ported after integration to `scripts/engine/scenes/22_constructivism.js`.

File name during the experiment: `scenes/c1_constructivism.js` (about 175 lines). Median 5 ms per frame; frame difference 3.6%.

**Pipeline**
1. Fully cached base `cs_bg`: off-white old paper (`P.texture` `#e9dfc4`, dark `#d9c9a4`) → on the left a slanted black bar (rotate −0.5), a red square (rotate 0.26), 5 rows of "body text" black bars → on the right thin diagonals, a red dot, vertical geometric letters "ЧАЙ" inside a black vertical bar → a big black circle behind the figure's head (centre (1330, 395), r 215) → slanted red ground (0, 905) → (1920, 856) with a 12 px black line on its top edge → window → black table (red edge, diagonal brace) → black block stool.
2. **Window = photo collage**: first a greyscale "photo" is drawn offscreen (sky gradient `#5e5e5e→#e8e8e8`, radial white clouds, dark factory silhouettes, chimneys), then halftoned with `halftone()` (cell 7, gain 0.8); the Shukhov tower is drawn in crisp black lines over the dots (five hyperboloid sections, each with two sets of 18 straight generators, phase difference ±1.1 rad, back lines with sin < −0.2 omitted) — exactly the "photo + hand drawing" collage.
3. **Skin = halftone photo**: face, neck and hands are first drawn as greyscale gradients (light in front, dark behind, `#fafafa→#9c9c9c`) offscreen, then halftoned (cell 4.6, gain 0.74, 45°). Off-white goes under the dots, and a 7 px `#fbf7ea` ring is stroked around the outside first — this ring is the white edge of a photo cut out. Features added in crisp black, lips hand-coloured red. Clothes are all cut-paper flat fills + 3 px black lines; shadows with `shadeDots()`, placing halftone dots inside a path by a function.

**Key functions**
- `halftone(c, src, bx,by,bw,bh, cell, col, gain, ang=π/4)`: samples src's grey on a rotated grid, dot diameter = cell·gain·√(1−L), only where alpha > 128. **All dots merged into one path and filled once**. About 3,000 dots on the face, < 2 ms.
- Geometric Cyrillic letters: 5×7 modules, each letter a few rectangles or polygons (Й's diagonal is a quadrilateral, the breve a small rectangle on top). **Each part filled separately**.

**Motif animation**
- Lissitzky's red wedge piercing the black circle: the tip moving back and forth along a 0.34 rad axis, `70·(0.5−0.5cos(2π·1.6·lt))`.
- Red dashed ring outside the black circle: dash [46,22], `lineDashOffset = −260·lt`.
- Radio waves from the tower top: 4 red arcs, `r = 18 + ((1.4lt + k/4) mod 1)·230`, α and line width fading with phase.
- Slogan on the ground "ПЕЙТЕ ЧАЙ!": stamped letter by letter (letter k jumps in at 0.045k s, shrinking from 1.5× back to 1 within 0.12 s), then the whole row jumps in a wave `−10·max(0, sin(11lt − 0.8k))`; every 4th letter is black.
- The headscarf's two tails swaying slightly `sin(9lt)·6`; steam over the cup is three black zigzags rising.

**Characters**: a Komsomol girl — red headscarf (13 local points on the head, front edge set back to show the golden fringe, knotted at the back of the neck with two triangular tails), white blouse + red neckerchief triangle + red cuffs, dark grey long skirt (halftone shadow). The cat in cut-paper orange `#e2741c` + off-white, 10 px black stripes, tabby tail drawn with a dashed stroke, eyes as square vertical-bar pupils.

**Palette**: paper `#e9dfc4`; red `#c8231c`/`#8f1711`; black `#151311`; off-white `#f4ecd6`; blonde `#e3b03e`/`#a87a1c`; cat orange `#e2741c`.

**Pitfalls**
- Й's breve was at first drawn above the letter cell (y = −1.7u): in the vertical text it got covered by the letter above, and in the ground slogan by the hem; the screening read "ЧАИ". Changed to draw the whole letter inside 7 cells (the И part moved down 1.7 cells), and the slogan is now drawn above the characters (the poster's lettering over the figure).
- "А" was at first two opposing diagonal legs + a crossbar in one path; nonzero cancelled the overlaps, and in the vertical text it read as "В". Changed to filling part by part.
- The ground slogan's baseline was at first at y = 1060, cutting off the bottom half of the letters. Positioned by letter centre with `translate(x, 990)`.
- The shadow under the cheekbone was too heavy at first and looked like a beard after halftoning. Shadow α in the greyscale source must be half of what it would be in a flat fill.

**Can still be improved**: more typical of Rodchenko is "a photo of a person + a megaphone cone of text". The steam could be replaced by a red-and-black wedge-shaped text cone radiating from the cup.

---
