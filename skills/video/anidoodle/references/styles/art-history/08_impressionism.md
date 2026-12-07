# 08_impressionism · 1874 Impressionism (Monet)

65–76 ms per frame (median 69 ms). The main cost is two full-screen P.strokes passes plus one pass of character strokes.

## Pipeline (following the 09_postimp benchmark)
1. Flat underpainting `impBase`, redrawn every frame, because poppies, clouds, bouquet, potted plant and curtains all move:
   - Pink-violet wall (#d8bede → #f0c8cc → #f2c4d4), with a warm yellow sunlight radial gradient of r = 900 at the top right.
   - Garden outside the window: sky, woods, red-roofed house, meadow, 70 poppies (stem bases fixed, heads swaying `sin(t·3.2+ph+x·.02)·(6+r·.6)`), a woman with a parasol and a child (a nod to *Poppy Field*), flower beds.
   - White window frame, pale violet curtains, *Impression, Sunrise* on the wall, round table with a white-and-violet cloth, vase, teapot, potted plant on the right (the whole mass of leaves swaying `sin(t·1.9)·8`).
2. Stroke repaint, **in two passes**:
   - Main picture: cell 11, len 20, width 7, outline 0, jitterCol 26, with a mask excluding the window view and the small painting on the wall.
   - Window view and *Sunrise*: cell 6, len 11, width 4.5, only inside the mask.
   - The first version had only one pass of coarse strokes, and the house outside and the parasol woman were smeared away, with *Sunrise* brushed into a blur by diagonal strokes. Split into two passes, with *Sunrise* switched to horizontal water-ripple strokes, everything reads.
   - The canvas is first primed with #f2e6ee, so the light ground shows in the gaps between strokes.
3. Direction field: the wall slanting up-right (−0.95 rad in the sunlit area, −0.55 elsewhere, plus ±0.55 noise); the floor near horizontal; curtains and tablecloth vertical; the potted plant radiating from the pot's rim; the sky in the window horizontal.
4. Regional palettes `P.swatch` (mixBase 0.3–0.45): wall 9 pink-violet-yellows; sunlit wall 7 creamy yellows; floor 7 rose-orange-violets; a set each for sky, grass green, curtain lavender and tablecloth blue-violet. The white window frame is detected by `col > (240,236,225)` and mixed back to white, or it gets brushed in wall colour and disappears. Poppy red returns null, keeping the underpainting's colour.
5. Characters: first flat-filled with `RIG.drawCat` / `RIG.drawGirl` in fill mode, then a P.strokes pass (cell 7, len 13) over the character layer with `source-atop`, so strokes only appear inside the characters. The white dress samples four colours: white, lavender, cream. Afterwards only the features are added, in thin lavender lines — Impressionism has no outlines.
   - Straw hat, blue ribbon and sash streamers all flutter.
   - `pal.line` must be set to the hair gold: drawGirl's locks, lid and other parts stroke with pal.line even at lw = 0, and the default dark blue leaves black streaks beside the face. Same for the cat: set `line` / `whisker`.

## Motif animation
- **Sun patches flickering and jumping**: 26 patches (6 on the table, 20 on the floor). Each patch's intensity is `0.5+0.5·sin(t·sp+ph)·sin(t·sp·0.53+2ph)`, clamped, so the flicker rhythm is irregular. Patches drift slowly sideways ±10 px. Each patch is 40 short bright yellow-white strokes, re-seeded at 8 fps to boil. The first version laid them with screen at α 0.75 and they were nearly invisible on the pink ground; switched to source-over at α 0.95, they're bright enough.
- 60 diagonal bright strokes in the wall's sunlit area, re-seeded at 6 fps to flicker.
- Glints on the cat's fur: 60 candidate points, limited by `isPointInPath` to the left half of the cat's body and head (the lit side), flickering by `sin(t·7+h·30)`.
- The whole painting boils at 8 fps; steam is white.

## Performance
Two full-screen stroke passes plus one character pass, about 69 ms. During transitions the engine draws both eras, and 08 → 09 totals about 69 + 110 ms, over 150 ms, but only for the dozen-odd frames of the transition.

## v2 fixes (screening: whole screen re-shuffled every 7–8 frames, frame difference 18)
- All stroke positions fixed: `boil: 0`. **A fixed seed alone isn't enough**: P.strokes' random numbers are one sequential stream; when the palette returns null, jitter consumes 3 extra numbers; and whether it returns null depends on the underpainting's colour, so as soon as a poppy sways or the plant moves, all the strokes in later cells reshuffle together. A `stable(palette)` wrapper makes each cell consume exactly 1 number and never return null.
- Character strokes no longer use alphaMask (as soon as the cup moves, skipped cells change and the whole layer reshuffles); replaced with a self-written loop where each cell's random number comes from `U.hash(i,j)`. As a bonus each frame dropped from 115 ms back to 72 ms.
- "Liveliness" now carried by local motion: sun patches drifting ±44 px, flicker frequency 5–11; poppy sway up to 10+; clouds moving sideways at 45 px/s; curtains and potted plant swaying; strokes of the flowers outside turning ±0.22 rad with the wind; the cat flicking its tail (×2.2) and turning its head (look).
- Still-part frame difference (480×270, counter masked, end-of-segment transition frames removed): v1 mean 4.14, peak 20.5 — strobing; v2 mean 0.57, peak 1.9. Original 0.77.
