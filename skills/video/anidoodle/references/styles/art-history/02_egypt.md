# 02_egypt · Egyptian tomb painting, 1350 BC (pure code)

File: `scenes/02_egypt.js` (about 460 lines). Performance: warm max 20.7 ms / mean 10.5 ms (1920×1080); `init()` warms the cache at boot, so the first frame no longer stalls for 170 ms. Determinism check passed.

## Pipeline
1. **Static layer `eg_static` (cached once)**: plaster wall → hieroglyph columns → window (cornice / coloured block frame / white ground / Aten sun disc / uraeus) → 3 jars → offering table and offerings → gold chair → blue bowl → ground line and multi-layer friezes at the bottom → dark blue band → coloured block borders at the top / left / right.
2. **Moving motifs (drawn every frame, cheap)**: flowing water hieroglyphs, Aten's rays + small hands at their ends opening and closing, two long rays reaching to the cat to hold out an ankh, the scarab pushing the sun ball.
3. **Characters**: redrawn in the Egyptian convention, not through RIG.drawGirl / drawCat, taking only anchors and choreography.
4. **Mural surface**: a mottled `eg_surface` layer multiplied over the whole picture + `P.grain` + 6 hairline random-walk cracks (drawn in the surface layer, so they cross the figures, like a real ageing wall).

Egyptian murals are "no perspective, flat colour, outlines", so **no stroke renderer is used**, and lines don't boil either (clean 2.2–2.8 px dark brown lines `#2a1810` look right); the period feel comes entirely from convention (profile face with frontal eye, frontal shoulders) + palette + density of patterns.

## Palette
Wall `#eadcb8` → mottled darks `#d8c597`; four-colour border red `#b8322a` blue `#2a58a8` yellow `#e2b13a` green `#2e8a55`, off-white between blocks `#f2ead6`, black joints `#231a14`; gold `#e0ab38` / dark gold `#a8741c` / light gold `#f3d27a`; dark blue band `#1c2236`; red column lines `#9a2b22`; Aten sun disc `#c8372b`, rays `#c23a2a`, small hands `#b4452c`; skin `#e6b282` (the pale yellow ochre of Egyptian women); cat orange `#e08a3c`, stripes `#b45a1c`, white `#f6efe0`; scarab lapis `#2c56b0` + turquoise `#3fa6a0`.

## Hieroglyphs (the strongest period marker)
- **24 glyph functions** were written (ankh, sun disc, bread, reed, owl, falcon, heron, horned viper, eye of Horus, cartouche, scarab, seated man, leg, arm, basket, house, three strokes, feather, djed pillar, shen ring, jar, lotus, nfr, mouth, water), each drawn with 10–20 strokes in a box of ~50 px, with its own candidate colours. Line width 3.1 (about 3 px after scaling), `round` caps.
- Columns measured from the original: left 3 columns x = 78..306 / y = 66..566, top middle 4 columns x = 852..1172 / y = 66..452, right 4 columns x = 1560..1866 / y = 252..882, 1 column left of the cat x = 298..366 / y = 614..886.
- Layout: seeded with `U.rng(1350)`, filling each column downward, glyph scale = column width / 78 × (1.0–1.14), spacing 6–11 px; **no adjacent repeats in a column, the same glyph ≤ 3 times per column, scarab / water down-weighted by 60%** (the first version had no limits and the screen was full of scarabs, like stickers).
- The layout is computed once at module initialisation and the positions stored — so the water glyphs can stay out of the cache and be drawn separately each frame. At least 6 water glyphs are guaranteed.

## Motif animation (all driven only by lt / t, deterministic)
| Motif | How | Numbers |
|---|---|---|
| Scarab pushing the sun ball | x(lt) = 800 + 642·(lt − 0.394), measured from the original's 10.7 px / frame; looping modulo 2160; ball rotation = ball centre x / radius; two leg poses `floor(lt*15)%2` (switching every 4 frames at 60 fps) | whole ×1.22, ball r = 23 × 1.22 |
| Aten's hands opening and closing | open = 0.5 + 0.5·sin(2π·lt/0.4 + k·0.9), finger spread (0.1 + 0.24·open) | period 0.4 s, 13 inside the window + 2 outside |
| Rays trembling | end x += 3·sin(7t + 1.3k), y += 2·cos(6t + k) | ±3 px |
| Water glyphs flowing | zigzag phase = floor(lt·12)·0.5, stepped at 12 fps, a loop every 4 steps | 0.33 s per loop, like hand drawings frame by frame |
| Holding the cup | `cup = lerp(0.8,1,choreo.cup)`: in the original she is "drinking with the cup at her lips the whole time", so only the last 20% of the raise + choreo.sip tilting the head | — |
| Cat | choreo.tail flicks the tail (RIG.cat.tailPts), blink (t ≈ 2.18–2.30, exactly lt ≈ 0.77–0.89 of this segment), breathe for the upper body | — |

Amount of motion: lt 0.45 ↔ 0.9 (avoiding the beat-hit scaling), 3.5% of pixels moving, concentrated in the rays' hands, the cat's tail, the girl's head and arm and the scarab — not much, but all at the focus of attention.

## Characters: the Egyptian convention
**The girl** (`RIG.girl({dy:-25})`, dy putting the feet on the ground line at y = 900):
- Profile from `G.face`; the **frontal eye** drawn by hand: almond-shaped white eye + black pupil r 4.2 touching the upper lid, upper eyeliner 3.2 px trailing 18 px back (the kohl tail), long brow.
- **Frontal shoulders**: the torso doesn't use G.torso but a self-drawn wide trapezoid x 1270–1452 (both shoulders visible, wide at the top, narrow at the bottom).
- White linen: fill with skin colour first, then cover with white at `alpha .9` → a little skin shows through = the translucency of linen; the skirt has 27 fine Bézier pleats fanning from waist to hem (clipped to the skirt, `rgba(120,96,70,.5)` 1.3 px), vertical pleats on the chest every 9 px.
- Broad collar: 5 concentric half ellipses (blue / red / green / gold / blue, rx 50 → 88, ry 24 → 55), with 18 red and blue alternating teardrop pendants on the outer ring.
- **Golden braids**: inside the clipped wig outline, 15 vertical braids, each = an 11.5 px dark gold base line + an 8.5 px gold line + a diagonal segment every 8 px alternating left and right (herringbone), ends of uneven length. The first version paved it with small round beads and looked like "golden caviar"; long strips + diagonal segments read as braids.
- Gold headband (Bézier 15 px black base / 11 px gold / 3 px light gold) + hanging band behind, big gold earrings, gold armlets (gold 8 px + blue 2.5 px bars).
- **The cup-holding arm**: RIG's default hand is at the side of the cup with the shoulder in the middle of the torso, flinging the elbow far out. Changed to "the hand supporting the cup from below (at the foot)", the shoulder moved to the front shoulder (1282, 476), `RIG.ik2(sh, hand, 140, 160, -1)` letting the elbow hang down in front of the chest.
- Blue lotus cup: a petal-shaped cup body + three light blue petal lines + foot, following G.cup's position / tilt.

**The cat = Bastet seated** (`RIG.cat({dy:-5})` provides headC, tailPts, blink, breathe; the body is self-drawn):
- Silhouette: an upright chest + round haunches, **forelegs contained in the silhouette**, one white area from chest to front paws, with two lines separating the forelegs + toe lines. The first version drew the forelegs as two separate white columns, like bowling pins.
- Head in profile + tall pointed ears + frontal almond eye (yellow `#e8cf4a`, vertical pupil, black eyeliner tail), white muzzle, whiskers, gold earring.
- The collar is clipped to "body ∪ head" (merged with `Path2D.addPath`), or the round head's stroke pokes out of the neck; an eye-of-Horus gold pendant.
- Orange tabby: 9 dark orange arcs on the back, 4 on the thigh, 5 on top of the head, a cross-stripe on the tail every 3 sample points, white tail tip.

## Pitfalls we hit
- selfcheck's 0.2 ↔ 0.7 difference shows "the whole picture moving" in this segment — that's the engine's beat-hit scaling (lt < 0.36 s), not the scene moving. To see real motion, compare two frames with lt ≥ 0.4.
- `P.texture` takes about 170 ms the first time; warm it in `init()` (called at engine boot), or it stalls on the first frame of the T01 transition.
- The rubble in the original ref is left over from a transition, not picture content; don't copy it (it's not in the concept art either).
- The year-sign area 1500–1890 × 40–210 shows only wall; the right hieroglyph columns start at y = 252, just clearing it.
- Fix after review: at its original size the cat's ear tips were at y ≈ 530, pressing on the coloured blocks at the bottom of the window frame (y 530–560), as if the cat's head were stuck into the frame. Changed to scale the whole cat to 0.85 with a canvas transform anchored at the feet (540, 898) (RIG.cat still s = 1), ear tips landing at y ≈ 585; the ends of the two long rays use the same transform `catPt()`, so the small hands still land on the cat's head / muzzle; the back line and haunches moved forward 12–20 px to make the Bastet pose more slender. **Lesson: aligning the cat / person and the window frame each to the standard composition box isn't enough; the two boxes are close together around y ≈ 540–600, and parts that stick out of the skeleton box, like taller ears, need their own gap check against nearby objects.**

## Fix v2: Egypt too still (item 3 of the review report)
Measure: whole-film renderFrame, still frames 112–140, mean absolute frame difference at 480×270 (counter masked). **Before 0.32 → after 0.84 (original 0.90)**, performance warm max 21.7 ms.
- **Cup-holding loop**: for lt < 0.35 follow choreo up to the mouth; afterwards a loop every 0.6 s `cup = 1 − 0.46·(1−cos 2πu)/2` (cup lowered from the mouth to 0.54 and raised again); with the cup at the mouth, a head tilt `sip += 0.3·clamp((cup−0.78)/0.22)·(0.65+0.35·sin 13lt)`, head angle up to ~0.2 rad. This contributes the most.
- **Inscriptions being written**: every 0.12 s, 6 glyphs are taken from a shuffled list (seed 77, across all columns): first erased by `drawImage` of a sub-rectangle of the wall texture, then traced stroke by stroke with `setLineDash([p·95, 999])` (each subpath's dash restarts from its beginning, exactly like writing stroke by stroke), with fills appearing only when p > 0.55; the ink colour falls back from light gold `#f6c846` to the original colour, with a 10 px gold shadowBlur afterglow, finished in 0.36 s. About 18 glyphs are being written at any time.
- **Aten pulse**: period 0.45 s; ray length ±9% in sequence across the fan (phase −0.55k, like a wave sweeping), line width 2.2 → 3.8, the small hands scaling 0.9–1.2 with finger spread 0.03–0.45; a gold halo + bright ring pulsing outside the sun disc, with the disc redrawn above the halo to keep it red. Hand coordinates are clamped inside the window (x 428–752, y ≤ 512), or the frame cuts off half a hand when the rays lengthen.
- **Cat**: tail amplitude `tail·2.1 + 0.25·sin 9.5t`; the two ears twitch quickly out of phase (once every ~0.38 s for 0.1 s, rotating 0.32–0.38 rad around the midpoint of the ear base).
- Lesson: thin-line motifs like Aten's rays and water glyphs barely register in a 480×270 frame difference; **measuring "visibly moving" needs local actions with enough area** (arm + head, whole glyphs erased and written); thin-line wiggles are only accents. The first version's sun-disc pulse laid translucent orange over the disc, turning the red disc orange at the peak; changed to a halo + bright ring outside the disc.
