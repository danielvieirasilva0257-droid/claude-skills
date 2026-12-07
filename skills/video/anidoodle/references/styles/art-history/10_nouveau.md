# 10_nouveau · 1896 Art Nouveau (Mucha poster)

File: `scenes/10_nouveau.js` (about 300 lines). Performance: warm mean 29 ms, max 37 ms, first frame (building cache) ≈ 80 ms; determinism passed (same lt twice is pixel-identical); lt 0.35 → 0.65 motion difference 13.1% of pixels. On screen for 0.70 s (T09 organic wave transition 0.24 s, growing out of the girl's halo at (1330, 320)).

## Pipeline
1. **Fully cached base `nv_bg`**: a three-step vertical gradient grey-green → beige-green → peach (`#b9cba0` → `#cfd3a6` → `#ecc9a2`, only inside the inner frame 34..1886 × 32..907); polka-dot pattern = ring r10 + centre dot r2.6, row spacing 54, column spacing 62, odd rows offset 31 (diamond stagger), colour `rgba(120,140,100,.38)`; a 240×135 fbm thumbnail scaled up at α 0.5 for lithographic mottling (hundreds of times faster than full-screen noise); a mosaic tile band of 20×24 cells, 9 colours cycling `(k*7+(k>>2))%9` to break up the pattern; green banner `#8fac80`; title `Marcellus-400` 76 px, letterSpacing 12, first a 7 px dark brown stroke then cream fill; gold frame = outer 6 px gold `#c9a24a` + two 2 px dark brown lines inside and out.
2. **Variable-width path `ribbon(pts, w(q))`**: the point list is densified with Catmull-Rom (4–10 points per segment), each point offset w/2 to both sides along the normal, joined into a closed polygon and filled. Every "whiplash line" uses it: stems, leaves, wrought-iron table legs, banner scrolls, hair, steam. `swellW(wmax)` = pointed at both ends, thick in the middle (sine envelope) — the breathing thick-thin of Mucha's lines. Spiral endings `spiral(cx,cy,r0,a0,turns,dir)`: radius shrinking linearly to 15%.
3. **Mucha's "thick outer contour, thin inner lines" — offset whole-silhouette method**: the characters (cat + girl + hair + scarf) are all drawn into an offscreen layer L (RIG's both mode, lw 2 → inner lines occlude correctly in part order); then a copy of L tinted dark brown `#4e3320` with `source-in` is laid under L on the main canvas at three offsets (−1.5, −1.5), (3.5, 4.5), (2, 2.5). Result: a 1.5 px ring around the silhouette, a 4–5 px thick edge on the lower right; inner lines stay 2 px. Only 3 extra full-screen drawImages.
4. Grain `P.grain('nv', .05, warm brown, .14)` on the top layer, like lithographic printing.

## Motif animation (all must be visible within 0.7 s)
- **Sun rising**: from the original's measurements (frame 509 (583, 400) → frame 530 (576, 299), ≈ −5 px/frame) written as `sy = 400 - (lt-0.267)·288`, `sx = 583 - (lt-0.267)·20`; at lt = 0 it's at 477 (hidden behind the hills), at lt = 0.7 it reaches 275. The hill colour bands are drawn after the sun = natural occlusion, "rising from behind the hills".
- **Lead-came rays turning**: 14 radiating lead strips from the sun's centre r92 → r420, angle `+lt·0.9·0.25` turning slowly with ±0.04 wobble; the leads move with the sun, so the whole window's glass divisions change — the most visible motion in the window.
- **Stained-glass border band**: along the arch's inner edge (straight sides + elliptical arc rx 219 ry 130), a 14×14 colour chip every 17 px, rotated to the tangent, 6 colours cycling.
- **Poppies / lilies swaying**: flower heads displaced horizontally `sin(7.5t+φ)·13 + sin(3.1t+2φ)·5`; stems are three-control-point ribbon curves, pushing only the upper part; left and right clumps in opposite phase; leaves at 0.3× amplitude.
- **Halos turning**: the girl's halo R172, 18 round studs turning `+0.9t`, inner ring of 32 rose-window petals counter-rotating `-0.63t`; the cat's halo R106, eight-petal orange flower `-1.1t` + a gold dashed ring with moving lineDashOffset.
- **Hair**: first a large hair mass (16 smoothed points, outer edge rippling `sin(6t+y·0.035)·9`), then 7 curls behind + 2 curls in front of the shoulder: each curl a 12-point S curve `sin(7.4q+φ-7t)·(6+20q)` (a travelling wave moving down), ending in a 1.2-turn spiral, width 14–18 tapering to 2.5, a cream-yellow highlight core + a thin dark gold line. 6 small curls on the top outer edge for volume. All points follow the offset of `G.A.headC` (moving together when she tilts back to drink, following less the further down).
- **S-shaped decorative steam**: 3 cream ribbons (width 26/20/14) + 1.8 px brown stroke + centre line, travelling wave `sin(4q+φ-6t)·(18+70q)`, horizontal spacing spreading ×(1+2.6q) with height, ending in a 34 px spiral; the whole `lean = -90 - 160·cup` tilting left — **pitfall**: choreo brings the cup to the mouth, and if the steam rises vertically it cuts across the girl's face; it must lean toward the window with cup.
- choreo: holding the cup, tilting the head back, blinking, tail flick, breathing all from RIG; the saucer stays on the table (so the table isn't empty when the cup is lifted).

## Palette
Line `#4e3320`; gold `#c9a24a`/`#9c7a2e`; cream `#f6eedb`; skin `#f6dcc4`; blonde `#e8bf55` / highlight `#f6dc8a` / dark `#b9862a`; dress `#f4ecda`; pink scarf `#e6aaa5` / folds `#d48e8c`; poppies `#d9706a`/`#b4504b`, centre `#3f6a4a` + gold dots; lilies `#f7f2e6`; wrought iron `#3d7763`; cat `#e39a4c`/`#fbf3e3` / stripes `#c0672c`, eyes `#e6c040`; halo pink `#ebb8b2`, teal ring `#5f9a8a`, cat's halo red `#b8473a`.

## Pitfalls
- **`drawGirl(mode:'line')` laid on top draws the outlines of hidden parts (the far sleeve) straight through the torso** (the 09 benchmark has this too). Changed to drawing lines in both mode in an offscreen layer in part order, then doing the thick outer contour on the whole.
- The hair was at first 7 long bands 34 px wide, like sausages / noodles; Mucha hair = a hair mass as base + thin S-curl strands + spiral endings, width ≤ 18.
- Don't take self-check difference frames with lt < 0.33: within 20 frames after a transition starts, the engine applies a 1.03× "beat-hit" scale, and the difference turns red over the whole screen.

## Can still be improved
- The cat is still RIG's sitting pose (straight white legs); the concept art has a fluffy orange cat lying down; the Mucha flavour rests mainly on the halo and the thick-thin lines.
- The title uses Marcellus; the concept art has a rounder hand-drawn Art Nouveau lettering; a set of letter paths could be hand-written.
