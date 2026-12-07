# 06_renaissance · 1503 High Renaissance (Leonardo-style)

16–37 ms per frame (median 16 ms).

## Pipeline
1. Static layer `ren_static`: the room is first drawn on a raw canvas, then the whole layer is drawn into the cache with `filter: blur(1.3px)` — equivalent to sfumato over the whole picture. The room:
   - Wall: P.texture #43321f → #22180e, plus a radial gradient for the window's glow, darkened at the top.
   - Window: round-arched, stone frame lit on the left, the distant landscape inside the opening.
   - Floor tiles: a perspective checkerboard. Computed by true projection: `y = 420 + f·h/Z`, `x = 960 + f·X/Z`, f = 1029, h = 5.75, Z stepping forward from 16 by 1.4 per tile. The first row lands at y = 790, then 825 / 868 / 922 / 989, matching the original's row spacing. Tile colours #a88c64 and #5c2418, with a soft-light pool of light and a radial gradient darkening the surroundings (centred on 760, 960).
   - Square table with white cloth, ladder-back chair.
2. Distant landscape (aerial perspective): three layers of mountains, bluer and paler with distance (#9fb4b8 → #7d9294), outlines from fbm. Then a lake, a valley (grey-green fading to warm ochre), a winding silvery river (width growing 3 → 16 px from far to near), cypresses and round trees, a stone bridge.
3. Drawn each frame in order: glints on the river (24 points drifting downstream and flickering) → flying birds → ornithopter (all three clipped to the window opening) → character layer → light shaft and floating dust → overlay layer.
4. Overlay `ren_over` (cached, one drawImage):
   - Vignette: α 0.3 at 0.55, α 0.8 at the edges.
   - Yellow varnish: α 0.07.
   - Canvas weave: a line every 3 px.
   - Oil brush texture: 9,000 strokes, α 0.022 / 0.028, line width 5–10, random directions.
   - Craquelure: P.craquelure at α 0.32; then turned into white lines with `brightness(0) invert(1)`, offset 1 px, α 0.16, laid with `lighter` — imitating the bright raised edges of flaking varnish.

## Sfumato
Characters are first drawn into an offscreen layer `renChars`, handling only the area (320, 180, 1200, 780). Drawn back to the main picture in two passes: first `blur(2.6px)` fully opaque, then a sharp layer at α 0.38 on top. That way edges are soft and the features still read. Characters have no outlines; all volume comes from gradients:
- Skirt folds: light folds rgba(200,70,60,.3), dark folds rgba(40,0,0,.45).
- Velvet sleeves: a band of rgba(170,200,140,.45) along the bone direction.
- Face: a gradient lit from the left, plus eye-socket shadows.

## Motif animation
- Ornithopter: flies from x = 470 to 740 over 0–1.35 s, bobbing up and down with slight pitch. The two bat wings flap by `up = 0.5+0.5·sin(t·12+phase)`, wingtips between −118 and +24 px. The far wing scaled to 0.78, darkened, phase offset 0.5. Wing construction: a leading-edge spar + 6 radiating ribs + a scalloped trailing membrane; the tail rudder swings too. The first version was a flat "paper plane" nobody recognised as Leonardo's ornithopter; redrawn with ribbed fan wings, it reads.
- Light shaft: a wedge drawn once into the cache and blurred with `blur(28px)`, laid with screen each frame. The first version filled the polygon directly every frame, and the two hard edges looked fake. Floating dust is 46 particles rising slowly along the shaft and twinkling.
- The girl sips from a silver cup following the choreography, closing her eyes when cup > 0.7. The cat keeps squinting and smiling, tail swinging.

## Pitfalls
- The first version's oil texture used 26,000 strokes, α 0.05, directions following noise, and the whole wall looked like Van Gogh's swirls (Post-Impressionism). Down to 9,000 strokes, α 0.025, random directions, it returned to classical oil.
- Darkening inside the cat's outline at 26 px, α 0.45 made the cream body look like a glass dome. Changed to 14 px, α 0.22, and the white chest uses a radial gradient that "blends" the orange fur in, with no hard boundary.
- The first version's floor was too bright and too contrasty, like vector illustration. The surroundings must be darkened, leaving only the pool where the window light falls.

## v2 fixes (screening: too still, 0.20 vs 0.46; protagonist blurred while the view outside was sharp — depth of field inverted)
- Sfumato changed to: blur layer 1.6 px (was 2.6), sharp layer α 0.82 (was 0.38). Soft edges kept, features and outlines clear.
- Ornithopter enlarged 1.6×, flight path 440 → 790, pitch ±0.07; birds up to 14, scaled 1–1.8×.
- Cat: head tilting and rubbing around the neck ±0.16 rad, squint alternating tight and loose, tail ×2.2, breathing ×3, look turning the head left and right. Girl: hair ends swinging ±11 px, sip ×1.6.
- Cloud shadows sweeping the valley outside; light-shaft brightness varying 0.75 ± 0.35 with "cloud passing the sun"; 70 dust particles.
- Still-part frame difference: 0.20 (screening measure) / 0.30 (my measure) → 0.37. Original 0.43.
