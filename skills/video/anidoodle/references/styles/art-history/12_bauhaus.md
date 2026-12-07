# 12_bauhaus · 1923 Bauhaus poster

File: `scenes/12_bauhaus.js` (about 210 lines). Performance: warm mean 5 ms, max 9.5 ms, first frame ≈ 85 ms; determinism passed; lt 0.34 → 0.46 motion difference 4.9% of pixels (black bar, grid window, concentric arcs, cat, ball, figure all moving). On screen for 0.47 s (T11 blue square / red circle / yellow triangle / circular iris transition 0.20 s, origin (1330, 590) ≈ the red circle's centre).

## Pipeline
1. **Fully cached base `bh_bg`**: off-white old paper `#ebe3cf` + a 320×180 fbm thumbnail scaled up at α 0.5 (aged mottling) + a thin diagonal line across (40, 170) → (1900, 840) (behind the window) + a black horizontal bar at the top left (60, 61, 256, 13), a red vertical bar (292, 105, 24, 468) + vertical "bauhaus" (`Poppins-800` 210 px, `rotate(-π/2)` then scaled horizontally to exactly 820 px long, origin (262, 1000), read bottom to top) + small grey square + ground line (345, 898)–(1860, 915) + yellow right triangle + "katze" (Poppins-800 150 px, red `#d3262b`) + two lines of Poppins-600 31 px at the bottom right + black-top table / chrome tube legs (three-colour linear gradient) + Breuer cantilever chair (the same path stroked 15 px dark grey / 10 px chrome / 3 px highlight offset 2 px) + two grain layers (dark dots density 0.02 α 0.35, old-print black specks).
2. The red circle cached separately at 520²: base colour + fbm light patches at α 0.55 with `source-atop`, imitating the uneven ink of screen print / lithography.
3. Characters and composition are all geometry: no curved outlines at all, only circles, squares, triangles, thick bars.

## Motif animation
- **Long diagonal black bar turning like a clock hand**: angles measured frame by frame from the original (frames 575–579 28°, 581 33°, 583 37°, 585 42°, 587 46°, 591 49.5°) written as `deg = 28 + 21.5·easeOut(clamp((lt-0.26)/0.22))`. Pivot = hub centre (1125, 195) (confirmed by comparing original frames 576 / 590: the hub stays, the lower end sweeps down), bar 27 px from −432 to +150, thin parallel line offset 30 px, short red bar offset −30 px, the arc inside the hub turning along.
- **Mondrian grid window cycling**: 4×4 cells (inner frame 366..794 × 126..561, cells 100×101, gaps 9.5), 6 cells take part in the cycle, stepped at 13 fps `step=floor(lt·13)`, each cell a different phase, changing only when `(step+2·sw)%9 < 6` (not on every beat, so the rhythm isn't mechanical); cycle colours only red, yellow, blue, beige, light blue, grey. The patterned cell (9 px graph paper) and the quarter-circle cell stay.
- **Concentric arcs**: 6 arcs to the right of the red circle, start phase wobbling `sin(9lt-0.7i)·0.05`, radius breathing `±3`, arc length sweeping from 55% to 100% within 0.4 s — like sound waves pushing outward.
- **Steam over the cup**: one 2.2 px thin sine line (26 periods / 170 px, `-18t` travelling wave), fading out with a linear gradient.
- **Cat batting the ball into a roll**: right front paw `tap = sin(clamp((lt-0.05)/0.16)·π)` reaching forward 36 px and back; blue ball r31 rolling from x 712 to 816 with easeOut over `lt 0.13→0.47`, **rotation = displacement / radius** (a white diameter line + white dot show it rolling), two speed lines behind it while rolling. Tail = a 26 px thick orange arc + dark orange stripes as a dash of the same width, angle following `choreo.tail·0.5`.

## Geometrising the characters (all anchors from RIG)
- **Schlemmer figure**: head = circle r70 (`G.A.headC + (14,-18)`), golden geometric hair pieces = a sector over the back half of the head (−1.95 → 1.15 rad) + a triangle on the forehead + bun circle r34 + a half-disc hair piece behind (`G.A.back`); face = black vertical bar eye (horizontal bar when blinking), red square cheek, short black mouth. The whole head group turns around `G.A.neck` by `G.tilt` (tilting back to drink). Torso = blue trapezoid + a black trapezoid on the back half (rising and falling with breathe); skirt = black fan r178 + blue trapezoid; limbs = thick black round-ended bars, joints = off-white disc + 5 px black ring + black centre dot. The near arm uses `G.A.shoulder/elbow/hand` directly (RIG's IK holding the cup), the far arm lies flat on the table (reproducing the original's hand reaching to the tabletop).
- **Cat**: body circle r100 (at (536, 805) derived from `K.box`, scaling with breathe) + 4 dark orange horizontal bars on the left (clipped inside the circle) + an off-white sector at the bottom right (orange-and-white blocks); head = a 104 square (`K.headC + (14,48)`, turning slightly ±0.08 rad with the tail's phase) + yellow triangle ears + off-white lower face + dark orange forehead band; eyes = white circles + black vertical bar pupils.

## Palette
Paper `#ebe3cf`; black `#161514`; red `#d3262b`; blue `#2a58b4`; yellow `#efc12f`; light blue `#b9cee0`/`#a6c0da`; grey `#c6c3bb`; beige `#f2ecdf`; orange `#ee8a2a`/`#c25a14`; chrome `#c9c9c6`.

## Pitfalls
- The first version computed cells at 107 px and overflowed the black frame by 16 px on the right — derive the grid cell size from "inner frame width − 3 gaps".
- Black was included in the cycle colours; when a cell turned black, the whole window suddenly looked heavy, like a broken cell — removed.
- The figure's mouth was at first drawn as in the original, a long black bar sticking out of the head; on the girl's face it looked like she was holding a cigarette, so it became a short bar inside the head.

## Can still be improved
- The cat's head / body were moved down relative to the RIG skeleton (so the square head sits on the round body), so during transitions the cat's head is about 50 px off from the eras before and after.
