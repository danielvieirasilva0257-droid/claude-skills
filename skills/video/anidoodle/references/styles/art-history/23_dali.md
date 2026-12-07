# 23_dali · 1931 Dalí Surrealism (*The Persistence of Memory*)

> Source: transfer test B (done by an independent agent that only read the skill, 2026-10-04). The scene code was ported after integration to `scripts/engine/scenes/23_dali.js`.

File name during the experiment: `scenes/c2_dali.js` (about 235 lines). Median 47 ms per frame (first frame 84 ms); frame difference 4.6%.

**Pipeline**
1. The base is split into three caches, because the shadows must sit in between: `dali_bg` (sky, sea, rocks, ground) → shadows drawn each frame → `dali_wall` (ruined wall fragment with a window + dead branch) → `dali_block` (stone-block table + stool) → soft watches → characters.
2. **Volume fill `vol(c, path, x0,y0,x1,y1, a, b, occl, blur)`**: a linear-gradient fill, then a dark ring stroked with shadowBlur inside the clip as an inner shadow. No outlines in the whole picture; the academic roundness comes entirely from this.
3. **Long shadows**: each object's silhouette is projected onto the ground with a shear affine, `setTransform(1, 0, −kx, ky, kx·yg, yg·(1−ky))`, where yg is that object's ground line (wall 700, table / cat 905, figure 930). All silhouettes are first drawn into one offscreen (pure black), then laid on together at α 0.55, blur 1.5 px, so overlapping shadows don't darken. A clip keeps only the ground part (y > 594). `kx = 0.85 + 0.6·easeInOut(lt/1.2)`; the shadows visibly lengthen over 1.2 s.
4. **Soft watch `softMap(o, sag)`**: disc local coordinates (u, v) → screen. The part with v ≤ fold lies on the surface (y compressed to 0.28–0.32); the part with v > fold hangs down: `X = cx + u·(1 − flare·q)`, `Y = … + d·(0.62 + 0.3·sag) + central Gaussian droop + sine ripples`. Case, dial, 12 ticks, two hands (sampled along the mapping into soft lines) and the fold highlight **all go through the same mapping**.

**Key parameters**: `flare = −0.12`; a negative value makes the hanging part spread out like soft cloth with a rounded lower edge; a positive one narrows into an ice-cream cone. drip 0.18–0.4. sag goes 0.1 → 1.4 within 1.2 s: the first version did 0.35 → 1.0 and the screening said "the watches aren't clearly dripping". Three watches: windowsill R72, table edge R88, dead branch R64 (fold −34, mostly hanging). Hands turning at 4.5–6.5 rad/s.

**Motif animation**: the three soft watches keep sagging, hands turning at different speeds; a stilt-legged elephant on the horizon (four thin legs stepping alternately with π/2 phase difference, knees bending slightly at 0.52 height, body jiggling at 14 Hz, an obelisk on its back) moving left 70 px per second; 9 ants crawling in an ellipse around the orange pocket watch; long shadows lengthening; the cat's tail softening and drooping (tail tip y + q²·34).

**Characters**: a Spanish girl, pale blue long dress + white turned-down collar, blonde bun, no outlines, volume from gradients + inner shadow, features in thin dark brown lines. The cat in gradient orange, stripes as translucent strokes with blur 2 px (soft), eyes with radial gradients; the white chest is a smooth ellipse at (606, 768) 40×92 instead of `K.white`.

**Palette**: sky `#22407c → #5f88bd → #e9dcae`; sea `#8aa6b8 → #4f6f86`; rocks `#e8c27a / #9a6a34`; ground `#d2ad70 → #7a5129`; wall `#f4ead2 → #cdbf9f`; watch gold `#f0d27c / #9a7426`, dial `#f6efd6`.

**Pitfalls**
- The first version cast the shadows toward the viewer (ky > 0, downward), and the bottom of the frame ate them all. The sun must be low at the front left, with shadows lying toward the back right (y′ = yg − ky·(yg − y)).
- Shadows fall on the ground, so they must be drawn under the wall and table; the base must be split into layers, not cached as one image.
- A soft watch with flare > 0 and a bigger drip is an ice-cream cone.
- Here the counter's background is dark blue sky, and the dark brown text originally set was invisible; changed to off-white text + a dark drop shadow.

**Can still be improved**: the figure still leans toward vector illustration; finer highlights and reflected light in the shadows would help; the soft reclining "self-portrait" creature from *The Persistence of Memory* could be a fourth motif.

---
