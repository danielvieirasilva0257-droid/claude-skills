# 13_pop · 1962 Pop Art (Lichtenstein comic panel + Warhol grid of four)

File: `scenes/13_pop.js` (about 230 lines). Performance: warm mean 6 ms, max 9 ms, first frame ≈ 45 ms; determinism passed; lt 0.34 → 0.46 motion difference 11.6% of pixels. On screen for 0.47 s (T12 yellow lightning halftone transition 0.16 s).

## Pipeline
1. **Ben-Day dots = `createPattern`, zero cost**: a small pitch×pitch tile with 5 circles at the 4 corners + centre = a 45° grid (diagonal spacing pitch/√2). Wall: pitch 24, r5.6, blue `#2f5cc8` on white (diagonal 17 px, matching the 17 px period measured by FFT on the original); skin: pitch 13, r3.3, red `#e2483c` on skin `#fae0cc`; yellow floor: pitch 14 r2.2 α 0.18, faint print dots. Skin uses `fillStyle = pattern; fill(path)`, two orders of magnitude faster than `PAINT.halftone` (per-dot getImageData), and the pattern is aligned to screen coordinates, so it doesn't "swim" as the characters move.
2. **Fully cached base `pop_bg`**: comic panel border 6 px black; white skirting board 754–792 (6 px black lines above and below); yellow floor 796 → 990/1003 (horizon slightly slanted); red band; MEANWHILE... (`Bangers-400` 46 px, black frame 5 px on yellow); Warhol white picture frame + blue windowsill line; blue chair; paper grain.
3. **All characters are "thick black 5 px outline + flat fill"**, one function `ink(c, path, fill, lw)` throughout; highlights as short thick white lines; shadows with `hatch()`: black diagonals 3.5 px wide, 10 px apart, inside an elliptical clip.

## Motif animation
- **Warhol grid of four swapping colourways**: 4 colourways (background / face / lower face / eyeshadow / lipstick), `step = floor(lt·11)` (a swap about every 5.5 frames; the original swaps at frames 601, 605/606, 612), cell i uses colourway `(i+step)%4`. Cat face = RIG.smooth 9-point head shape + lower-face ellipse + a black block on the right (the black shadow of a misregistered screen print) + eyeshadow / lipstick / nose / whiskers; two white glass reflections in the top-right cell.
- **The three dots of the thought bubble flashing in turn**: the original's "dot 1 frames 612–615, dot 2 614–617, dot 3 616–618" → a 12-frame cycle, dot k lit (r20, jumping up 6 px) when `((f-2k) mod 12) < 4`, otherwise r12. Bubble = 10 circles all stroked 11 px black first, then all filled white (the cheapest way to write a union outline).
- **WIGGLE WIGGLE burst shaking**: stepped at 30 fps, hash jitter ±8 px / ±6 px / ±0.03 rad; outer white burst (14 points, radii 128/178 with randomness) + inner yellow burst + two lines of `Bangers-400` 82 px red letters (12 px black stroke + 4 px black drop shadow); 10 black triangular action lines around it pulsing in length `0.85+0.25·sin(40lt+2i)`.
- **Cat wiggling its bottom before pouncing**: period-specific deformation built from RIG.cat's anchors — crouched low: the body a custom 10-point outline (origin at `K.box`), head `K.headC + (22,104)` lowered against the body, white elliptical front paws stretched forward; the wiggle: `wig = sin(lt·2π·6)·16` (6 Hz, about 3 times in 0.47 s), point weight `clamp((560-x)/140)` → the closer to the bottom, the larger the displacement, also lifting up `|wig|·0.6`; stripes and tail follow the same deformation; three curved action lines beside the bottom move with wig.
- **The girl holding the cup**: RIG IK; cup = white mug + blue diagonal stripes + coffee; steam as two black wavy lines jittering at 14 Hz.

## The girl (Lichtenstein)
- Big golden waves: a hair mass (19 smoothed points, back edge bulging `sin(2.1i+4t)·14`) + 7 curl blobs (circles r30–48, along the back edge), **all stroked 10 px black first, then all filled yellow = a union outline**; inside each curl blob a 4.5 px black C-shaped arc + a dark gold `#d9a514` arc = Lichtenstein's sculptural curls; 5 black S strands, 2 white highlights.
- All skin (face, neck, hands, legs) in red Ben-Day dots; red dress (cut at the knee, hem clipped with a curve, not a rectangle) + white highlight strips; two dotted legs + red high heels (7-point polygons); big eyes (white 12×8.5, blue iris r7, highlight dot) + 3 thick lashes + brows raised 5 px; enlarged red lips.

## Palette
Black `#141414`; paper `#f3eedb`; blue `#2f5cc8`; yellow `#f7d52c`; red `#d8232a`/`#a8161c`; white `#fbf8ee`; skin `#fae0cc` + dots `#e2483c`; blonde `#f8d62c`/`#d9a514`; cat `#f39a2c`/`#c4561a`; Warhol backgrounds `#9ccf3a/#e0359a/#2fc0b0/#f08a2a`.

## Pitfalls
- Drawn at RIG's original position, the cat's head floats above the crouched body (with a gap); in the crouch the head must move down ~100 px into the body.
- The first version's hair was just one sheet of yellow with slight waves, which from afar looked like a cloth draped over her; Lichtenstein blonde is recognisable from "curl blobs + black C arcs".

## Can still be improved
- The original girl has a teardrop and a white collar (the classic Lichtenstein crying girl); the concept art removed them, and I didn't add them either; to make it more "comic" a speech balloon could be added.
