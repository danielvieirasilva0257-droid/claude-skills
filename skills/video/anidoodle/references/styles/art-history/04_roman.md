# 04_roman · AD 79 Pompeii mosaic — technique notes

File: `scenes/04_roman.js` (about 330 lines). Final self-check: warm max 17 ms / mean 13 ms (1920×1080), init 206 ms (once at boot), 17,871 tesserae, 13,067 of them in the dynamic zone, recoloured every frame. Determinism passed.

## Core idea: compute the layout once, let colour flow through the stones every frame

A mosaic animation should look like this: the stones stay fixed in the wall, and what moves is colour flowing from one stone to the next. So the renderer is split in two halves.

1. **init (`build()`, 206 ms)**: first compute where each stone is, how big, which way it faces, which pixels belong to it and how its bevel is lit; store this as `ID` (Int32, stone index per pixel, −1 = grout) and `SH` (Uint8, shading per pixel, 128 = 1.0).
2. **Every frame**: redraw the flat underpainting, `getImageData` once, then sample the colour at the centre of each dynamic stone (plus each stone's fixed colour jitter), fill pixel by pixel inside the dynamic rectangles with `colour×shade>>7`, finally `putImageData` into its own offscreen canvas and `drawImage` that onto `c`.
   - Pitfall: **never `putImageData` directly onto `c`**, because it ignores the engine's punch zoom and transition clipping. Write into an offscreen canvas first, then `drawImage`.
   - Per frame only about 1 million pixels are processed (4 border bands, inside the picture frame, the girl, the cat), about 5 ms in a JS loop. All offscreen contexts use `{willReadFrequently:true}` so `getImageData` is fast.

## Stone layout (andamento: laid along the contours)

Simplified from the approach in Hausner 2001, "Simulating Decorative Mosaics".

- **Structure map**: the static underpainting plus frame 0's cat and girl (without the moving near arm), downsampled to 960×540. Neighbouring pixels whose RGB difference sum exceeds 34 are marked as edges, and the boundaries of the border bands in the class map count as edges too.
- **Distance field**: Felzenszwalb–Huttenlocher exact Euclidean distance transform (two passes of 1D lower envelopes), about 20 ms at half resolution.
- **Walking the contours to place stones**: candidate pixels satisfy |d−(k+½)s| < 1.5, k < that class's number of rings, i.e. the iso-line bands of the distance field. Starting from an unvisited candidate, walk the 8-neighbourhood preferring the candidate "most aligned with the previous step" (direction smoothed 0.6/0.4), placing a stone whenever the distance from the last one is ≥ s. The stone's orientation is the tangent of the distance-field gradient. A spatial hash guarantees any two stones are ≥ 0.8 × average size apart.
- **Regular rows to fill holes**: each class gets a grid with joints staggered by half a stone (row jitter ±5%, column jitter ±9%). The minimum-distance check uses 0.86; place wherever there's room. This fills the holes between contour rows and along medial axes at the same time.
  - Pitfall: at first the grid was only allowed where "distance ≥ K×s", so narrow shapes (the cat's tail, 26 px wide) got no stones at all and the whole tail showed grout. Relying only on the minimum spacing fixed it.
- **Border bands laid out separately**: each side has 11 rows in its own local coordinates, stones 7.6 px, width along the side random between 0.86–1.14; the corners are 11×11 square grids.

| Class | Stone size px | Contour rings | Colour jitter |
|---|---|---|---|
| Wall | 12 | 1, then regular rows | ±8%, 7% of stones darkened an extra 12% |
| Halo (white rim outside person / cat / objects) | 11 | 9 (the whole halo follows the contour) | ±5% |
| Girl's body / objects | 10 | all along contours | ±5% |
| Girl's face, cat's head | 6 | all | ±4% |
| Hair | 8 | all | ±5% |
| Inside the volcano picture | 9 | 2 | ±6% |
| Outer border band | 7.6 | rows along the side | ±5% |
| Lettering | 7 | all | ±5% |
| Ground band | 13 | 1 | ±6.5% |

Besides the jitter in the table, each stone also gets an additive grey jitter of ±7. 9% of stones lean warm (+12, +4, −8), 7% lean cool (−6, 0, +9).

## Stone shape and grout: weighted L∞ Voronoi

- Each stone is a rotated square. The four half-sides are drawn independently as `s/2×(1.08–1.28)`, and the rotation angle is jittered another ±0.06 rad. The distance from a pixel to stone k is defined as `D=max(|u|/h±, |v|/h±)`, where (u, v) is the pixel's position in that stone's local coordinates.
- While rasterising, each pixel records the smallest D1, the second smallest D2 and the matching stone index; the cost is each stone's bounding box of 1.5h.
- **Grout**: pixels with `D1>1`, or `(D2−D1)·h/2 < g` (g = clamp(0.1s, 0.75, 1.25) px), count as grout, i.e. they lie near the bisector between two stones. So joints are about 1.5–2.5 px wide, and neighbours "cut" each stone into an irregular edge, like real chiselled tesserae.
  - Pitfall: the half-sides were at first only `s/2×(0.9–1.1)`, stones smaller than the spacing, so grout took about 40% of the area and it looked sparse. Making stones 8–28% larger than half the spacing and letting the bisectors cut them made it dense. This is the key to the texture.
- **Bevel shading**: within 2.2 px of the edge, brighten or darken ±16% by the dot product of the outward normal with the light direction (−0.6, −0.8) (top-left light, bottom-right dark). Plus a dome term `−5%·D1²` and ±3% pixel grain.
- Grout colour: `rgb(112,103,92)` ±8 noise.

## Flat underpainting and palette

- Wall `#e4ddcd`, halo `#f5f1e8` (every person and object gets a 44–50 px halo around it, and the stones lay a white rim along it), outline `#46322a`, outline 8 px (8 px on the face too, so it forms rows).
- Picture frame: red `#a8322a`, then inward a dark red `#7c221d` line, a gold `#d0a23c` line, a dark line.
- Volcano: three faces light `#7c84b8`, mid `#4e5796`, dark `#2f3672`; sky `#9ec0d8`→`#d3e3e4`; slopes `#6f9341`/`#92b254`; ground `#cba344`; cypress `#2b5a2f`; lava `#d64a22`/`#f2952c`.
- The girl: stola `#efe7d5`, two red stripes `#a8322a` at the hem; the red palla in three pieces (diagonal across the back, a strip over the knees, hanging down the front), fold lines `#7c221d`, with a gold brooch; the short sleeve is cut out of the upper arm as a circle of radius 62 centred on the shoulder, with a red edge; blonde hair `#dcaa42`, layer lines `#9c6c1c`, a spiral bun at the back; the red hair band a cubic Bézier rotating with the head's tilt. The eye is drawn as a 10×6 white plus a dark of radius 5.5, so it lands exactly as two 6 px stones, "one white, one dark".
- The cat: orange `#dc8530`, back darkened `#c06a24`, stripes `#9c4818`, white `#f7f2e8`, big yellow eyes `#e9c22c` (radius eyeR×1.65), red collar `#b02a22` with a gold pendant. The body smoothed into a pear shape with `RIG.smooth(K.bodyPts)` instead of the original polygon. Rings on the tail drawn with a dash `setLineDash([9,13])`.
- "CAVE CATTVM": **self-written monoline bold-stroke letters** (C as an elliptical arc, A, V, E, T, M as polylines), stroke 14 px, letter height 60 px, spacing 16, scaled horizontally to 600 px wide.
  - Pitfall: with Cinzel-700 via fillText, the thin horizontals break under 7–9 px stones (E becomes F, A loses its bar), and tight spacing makes letters clump. After three iterations the conclusion: "mosaic lettering = monoline bold strokes, each stroke about 2 stones wide".

## Motif animation (this segment lt 0–0.94 s, drawn to 1.29 s during the T04 transition)

- **Wave scroll flowing clockwise on all four sides**: each side switches to local coordinates with `setTransform` (u along the clockwise direction, v from outside in) and draws the same Vitruvian scroll: starting from the inner black band, spiral r shrinking from 24 to 5 over 2.25 turns, line width 13, period 81 px. Phase `42·lt + 81·easeInOut((lt−0.485)/0.365)`, i.e. a steady drift all the way plus one extra period during frames 226–248 of the original. The stones don't move, so black and white flow between stones — exactly what a moving mosaic looks like. Between 0.4 → 0.9 s, 20% of the border band's pixels change.
- **Vesuvius smoking**: the crater is only 70 px below the top of the frame, so smoke rising upward gets clipped almost at once and can't be seen (the first version hit this). Changed to the whole grey cloud band drifting right at 55 px/s (period 380 px), plus 9 smoke puffs (dark `#3f3c3a` → light `#a29c94`) drifting right low along the sky, 12 sparks (10 px squares, parabolic paths) and lava pulsing at the crater. 4.4% of pixels change inside the frame.
- **Holding the cup**: timing from `choreo.cup/sip`; the cup is a golden two-handled kantharos, with white stone steam at the rim, opacity 1−0.85·cup. The path is the self-written `armPose` (see "review fixes" at the end).
  - Pitfall: with 15 px wall stones, the hand and cup turned to mush inside big stones. For a while the arm's sweep area got separate 8.5 px stones, but at rest it became a whitish patch; finally the whole wall went to a uniform 12 px.
- **Cat**: tail with `choreo.tail×1.6` (under 9 px stones the original amplitude is too small to see a swing); blinking turns the eye into orange stones plus a dark line.

## Performance and dynamic rectangles

- The dynamic rectangles are computed at init from the bounding boxes of sampled poses (cup from 0 to 1 in steps of 0.05, sip at 0/0.15; cat tail within ±0.75), expanded by 58 px to include the halo and the steam. Outside the rectangles is frame 0's static mosaic.
  - Pitfall: the rectangles must be large enough, or stones crossing the border show half new colour, half old.
- On the whole-film timeline, Roman-segment frames (including the two transitions before and after, with old and new layers drawn together) are all under 40 ms, except for the cold cache of other eras on first entering a transition.

## What to know in the self-check

- `selfcheck`'s "motion difference 0.2 ↔ 0.7" is polluted by the engine's beat-hit punch zoom. With lt < 0.37 the whole picture is scaling, and it reports 68% — that's not the painting moving. Measure 0.4 ↔ 0.9 instead (punch over): 6.2% overall, of which border band 20.4%, girl 8.4%, picture 4.4%, cat 0.8%.

## Can still be improved

- When the girl raises the cup to her mouth, hand, cup and face crowd together and are slightly muddy at the 6–8.5 px stone scale.

## Review fixes (round 2)

- **Cat**: scaled to 0.85 with a canvas transform anchored at the feet (540, 905) (class map and dynamic rectangle scaled with it); ear tips drop from y ≈ 540 to about 590, and the halo no longer touches the frame. The head redrawn as a frontal Pompeii cat: two big yellow round eyes of R17, black vertical pupils, 7 px dark eye rims, an 11 px dark outline on the head, also drawn into the class map as 6 px stones so the outline forms rows.
- **Cup muddying the face**: no longer using the rig's cup path; switched to the self-written `armPose`. The cup moves along a quadratic Bézier "table → front-upper (1150, 470) → in front of the lips", ending with the rim's right end at `G.lips[0]`, tilt 0.15 rad (8.6°). The hand supports it under the foot (offset interpolated from (28, 34) to (3, 44)), IK with the same arm lengths 165/122 and elbow direction. The forearm stands in front of the chin, and nose, lips, chin and eye are all visible. Face outline thickened to 10 px.
- **Patchy wall**: removed the "arm sweep area 8.5 px" class. Wall stones are a uniform 12 px (also closer to the original's wall-stone scale); the wall in the dynamic zone shares the same layout as around it, only recoloured each frame, so no seam is visible.
  - Lesson: never switch stone size just for detail in the dynamic zone; at rest it's a patch.
- After the fixes: warm max 17.1 ms, mean 13.0 ms, determinism passed.

## Screening fixes (round 3, items 3 and 4 of the v1 screening report)

- **The border doesn't seem to scroll**: it was in fact moving on the whole-film timeline (renderFrame), but with "stones fixed, only colour changes", the scroll moved only 1–3 px per frame, quantised away by the 7.6 px stones, and barely lit up in the motion heat map.
  - Fix: the border became a "conveyor belt". At init, a stone strip 2,106 px long (26 periods) is pre-baked. The pattern period is 81 px, and the stone layout also loops every 81 px: 11 stones per row with random widths normalised to exactly 81 px, the jitter reused per period too. So the strip can be shifted by any phase and still join seamlessly.
  - Each frame, for each of the four sides: `c.transform(the side's local coordinates)`, clip, `drawImage(strip, BW−2·81+phase, 0)`; the stones travel clockwise with the pattern. Corner squares stay static.
  - Phase changed to `15·lt + 81·easeInOut((lt−0.485)/0.365)`; steady drift down from 42 to 15 px/s, leaving the main motion to the one period at original frames 226–248.
  - Motion in the still part (motion.py, mean frame difference at 480×270, frames 222–253): recreation up from 1.98 to 4.62, original 2.90. With a drift of 42 px/s it was 5.5.
  - Rule: when a slow pattern moves less than a stone's size, "only recolouring" gets eaten by quantisation; either the stones travel with it, or the displacement must be much larger than a stone.
- **Cup unreadable**: the cup was taken out of the underpainting and made a `cupSprite` of small 4.4 px stones. Content: the two-handled cup enlarged 1.3×: dark outline stones, gold body (darkened on the right), bright rim with a dark interior, two handles, a foot. Each frame it's laid over the mosaic as a whole at `armPose`'s position and tilt. The steam also became two columns of white square stones rising along a sine (`steamTiles`), with grout edges. Only the cup's white halo remains in the underpainting.
  - Rule: props narrower than 3 stones can't be read in a fixed layout; make them an "inset" (emblema-style panel) that moves with the hand.
- **Face features unreadable**: face stones went from 6 px to 5 px. Eye white 13×7, dark 8×7, about 3 dark stones plus white; lips changed to red `#a8282a`, an 8.5×6 ellipse, about 2 stones; brows 6 px dark brown. Viewed at half size from 1080p, eyes and mouth read.
- After the fixes: warm max 20.9 ms, p90 17.4 ms, mean 13.9 ms, determinism passed.
