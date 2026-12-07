# 24_hopper · 1942 Hopper American Realism (hard light planes)

> Source: transfer test B (done by an independent agent that only read the skill, 2026-10-04). The scene code was ported after integration to `scripts/engine/scenes/24_hopper.js`.

File name during the experiment: `scenes/c3_hopper.js` (about 150 lines). Median 13 ms per frame (first frame 54 ms); frame difference 6.0%.

**Core technique: "two versions, clipped"**: the same `room(g, K)` function draws two caches in two sets of colours — a shadow version `SH` (cool green wall `#5d8679`, dark floor `#5b3d2b`) and a lit version `LT` (warm yellow wall `#efcf8f`, bright floor `#c98b52`). Each frame the shadow version is drawn first, then the lit version is clipped in through a moving light-patch polygon; the light / shadow edges are naturally hard and can be shifted as a whole. Figures and furniture likewise: `girl(c, K, G)` draws once in shadow colours, then again in lit colours clipped into the diagonal light band.

**Light-patch geometry** (dx = 30 − 95·easeInOut(lt/1.25), moving about 95 px left over 1.2 s)
- Wall patch WP: (1420+dx, 250) → (1920, 470) → (1920, 730) → (1420+dx, 730)
- Floor patch FP: attached below the wall patch, spreading toward the lower right
- Figure light band OP: left edge from (1345+dx, 0) to (1185+dx, 1080). Over this segment the light edge sweeps across the girl's face, from half in shadow to fully lit
- Window-mullion shadows: 24 px vertical bars + one diagonal bar parallel to the patch's top edge
- **The figure's shadow on the wall** = the figure's silhouette shifted (+150, +18), drawn offscreen, filled with the shadow base using `source-in`, then drawn back into the light-patch area. The effect: the shadow wall shows through the light patch, in sync with the figure's pose.

**Motif animation**: the light patch moving slowly (the core); across the street outside, a red-brick building (a nod to *Early Sunday Morning*) with a barber's pole whose red and blue stripes rise at 60 px/s; the blind's pull cord swaying slightly `sin(4.2lt)·0.07rad`; 26 dust motes in the light band (shown only right of the light edge); steam.

**Texture**: oil drag strokes mainly from vertically stretched fbm (x·0.06, y·0.006) with some diagonal, generated at 1/4 resolution and scaled up, `soft-light` α 0.2. Outside, a 10 px hard shadow on the right side of each window opening, blinds pulled to different heights (0.25–0.7) — Hopper's details.

**Palette**: shadow wall `#5d8679`, wainscot `#4b6d63`, floor `#5b3d2b`; lit wall `#efcf8f`, wainscot `#d8ad68`, floor `#c98b52`; dress shadow `#7a2c2a` / lit `#cc4a3c`; blonde shadow `#a8893f` / lit `#f3d67e`; brick `#b4553a`.

**Pitfalls**
- The first version's brush marks used horizontal fbm at α 0.35, and the wall looked like watery marble. Hopper's walls are flat; brush marks should be barely there.
- While editing, a comment got inserted in the middle of a line and commented out the second half of that line's code (watch out with Python bulk replacements).

**Characters**: the first version had an updo + long red dress, and the screening said "looks like an adult woman, doesn't read as 17". Changed to long loose hair (`hair:'long'`) + a blue hairband, and she looks young. The cat's white chest is a smooth ellipse, shadow white `#dcd6c8` (the first version's `#c4bdac` read as a grey-and-white cat).

**Can still be improved**: the cat is in shadow the whole time and on the dark side (a trade-off for loneliness). The cat could also get a small patch of light from a back window.

---
