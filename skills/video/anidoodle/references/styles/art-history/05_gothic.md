# 05_gothic · 1290 Gothic illuminated manuscript

11–22 ms per frame (median 12 ms). Static layer + gold-leaf mask built once in `init()`.

## Pipeline
1. Static layer `goth_static` (cached): parchment → gold leaf → diaper pattern → gables, pinnacles, side columns → pointed-arch window and stained glass → table, throne → Latin text column → small knight in the margin.
2. Gold-leaf mask `goth_mask`: computed per pixel over the static layer as a "goldness" `clamp((r-b-70)/50)·clamp((g-b-30)/40)·clamp((r-140)/40)`, used as alpha. Parchment (236, 223, 194) has r−b of only 42, so it's excluded; the pink band has high b and is excluded too. **No need to draw the gold shapes a second time as a mask**: everything gold is automatically caught by the highlight — background, initial letter, gold balls, gable finials.
3. Drawn each frame in order: stained-glass glints → diagonal highlight → four-pointed stars where the highlight passes → vine scrolls → snail → running mouse → cat → girl → grain.

## Gold-leaf texture (the spec's "fine texture + highlight")
- Per-pixel shading: `f = 0.52 + fbm(x·.0035)·0.42 + horizontal burnish noise(x·.004, y·.09)·0.5 + top-left light + grain ±0.05`, then interpolated between three colours goldLo #9c6a1a / gold #d9a63a / goldHi #f8de86. The burnish's y frequency is over 20× its x frequency, so it reads as horizontal brushed metal.
- Diaper: 46 px spacing, two families of diagonals (x+y and x−y constant). Each line drawn twice: a dark line, and a light line offset by 1.2 px, so it looks engraved into the gold. 4 dots pressed into each diamond's centre, top-left light, bottom-right dark.
- Every 118×125 px a very faint square seam, imitating gold leaf laid piece by piece.
- Diagonal highlight: first a linear-gradient band drawn on a 920 px wide scratch canvas, slope K = 0.45 ("/" direction). Multiplied by the mask with `destination-in`, then laid back over the picture with `lighter`, α 0.62. **Moved at constant speed** `x = lerp(150,1650,(lt-0.08)/1.15)`. At first it used inOut easing, and by 0.9 s the highlight had already left the gold area, so it never showed on the girl; at constant speed it hits the window edge at 0.3 s and passes over the girl exactly at 0.9 s. The halo and 11 fixed points flash a four-pointed star when `|u − sweepX| < 70` as the highlight passes.

## Motif animation (all visible within the 0.25–1.4 s window)
- Vines: two stems of about 120 points each, each point swaying `sin(t·2.1+i·.09)·2.5`. Every 3–5 points hangs a three-lobed ivy leaf (rotating blue / red / gold) or a gold ball with 3 tendrils. Leaves swing around their attachment point by `sin(t·3.1+k·1.7)·0.28`. The first version scaled leaves 0.85, too small and sparse; at 1.05–1.45 the density came close to the original.
- Stained glass: 26 random points, lighting up a white radial glow when `sin(t·5+h·40) > 0.6`.
- The cat raises a front paw holding a mouse by the tail; the mouse swings like a pendulum `0.32·sin(t·5.5)`, little legs kicking. A snail crawls left at 62 px/s with waving antennae; the mouse under the text column runs 360 px within 0.12–1.17 s, legs swinging 40 radians per second.
- The girl raises a golden cup following the shared choreography; a four-pointed star flickers on the rim, with steam in thin ink lines.

## Characters
- The girl is drawn by taking `RIG.girl`'s Path2D in my own order, **without calling `RIG.drawGirl`**, for two reasons: drawGirl always draws a mug with a handle; and the cloak and halo must be inserted between certain layers. Order: halo (centred on headC offset (16, −22), r = 114, red ring with 36 punched dots) → long wavy blonde hair → red gown (thin gold vertical stripes every 20 px, a gold border at the hem) → blue cloak (anchored to nape / back, with a gold edge) → head → golden chalice.
- The cat is the manuscripts' "human-faced cat": the face a cream ellipse, almond eyes with pupils squeezed to the right, glancing sideways at the girl, thickened upper lids, raised brows, downturned mouth, blushing cheeks. Only `legs[0]` is used; the other foreleg is drawn raised with `RIG.limb`.
- Latin body text in UnifrakturMaguntia 44 px. At 50 px, "cum poculo suo" gets pushed off the right edge. The sentence starts Cattus / Nemo / Mus in vermilion — the medieval rubrication.

## Pitfalls
- The scratchpad is shared with other eras' authors, and `check.py` was overwritten by someone once. Keep self-check scripts in your own subfolder.
- If the motion-difference map uses lt = 0 as the baseline, it's polluted by the engine's punch zoom (1.03 scale) over the first 20 frames. Take the baseline at lt ≥ 0.35.

## v2 tweaks
Vine sway ×2, leaf swing 0.42; 40 stained-glass glints; gold-leaf highlight α 0.85 with a wider band. Still-part frame difference 1.10 → 1.32 (original 1.64).
