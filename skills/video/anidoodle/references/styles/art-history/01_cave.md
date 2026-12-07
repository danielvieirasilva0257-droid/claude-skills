# 01_cave · 40,000 BC cave painting (pure code)

File: `scenes/01_cave.js` (about 330 lines). Final performance: warm max 22 ms / mean 21.1 ms, cold (building the cache) done at engine boot; determinism passed; 0.2 ↔ 0.7 s motion difference 3.9% of pixels.

## Pipeline
1. **Rock wall (all cached, `cave_relief`/`cave_bg`)**
   - Height field computed at half resolution 960×540: `fbm(x·0.0022,4oct)·1.0 + fbm(x·0.011,3oct)·0.16 + noise(x·0.05)·0.03` (coordinates in full-resolution pixels).
   - Finite differences ×52 give normals, light L = (−0.55, −0.62, 0.56) (top left), `shade = clamp(0.5+(dot-0.56)·0.9)`; the base colour mixes between `#ce925a` (light ochre) / `#6e4426` (dark) / `#b6643a` (red patches) with two layers of low-frequency fbm, then × (0.72 + shade·0.55). Scaled up to full screen with smooth interpolation → soft relief.
   - Two layers of `P.grain` (dark density 0.22 α 0.32, light 0.10 α 0.28) for grain; 10 random-walk cracks (each step turning ±0.45 rad, step length 14–40 px, 12% chance of branching), with a light line offset +1.6 px under each dark line → an incised feel.
   - Vignette: radial gradient r 260 → 1180, outer ring α 0.8; a static warm light in the centre with lighter (α 0.36) lighting only the rock wall.
   - **Pitfall: with a large mid-frequency coefficient in the relief (0.35, normals × 60) the whole wall became camouflage / dunes, and the figures with the texture on top looked like they were in camouflage**. Only with the mid frequency down to 0.16 and normals × 52 did it look like rock.
2. **"Pigment soaking into the rock"**
   - Every shape uses the same `shape()`: first stroke it with a **fuzz pattern** (sparse charcoal dots, width 2lw + 7) → then with an **ink pattern** (charcoal black, 7% random holes + big holes where noise > 0.58, width 2lw) → finally fill flat to cover the inner half. Result = solid charcoal line + sprayed fuzzy edge, and the painter's order naturally handles occlusion (the arm covering the garment's line).
   - Charcoal "boil": two 256 patterns are shifted randomly every 1/9 s with `pattern.setTransform`; the geometry stays, the grain jumps — cheaper than jittering paths and without deformation.
   - After the whole pigment layer is drawn, `source-atop` lays a `cave_figtex` over it: rock shadows → black α (0.5 − v)·150, lights → warm white α (v − 0.5)·50, dark / light grain, low-frequency wet / dry patches α ≤ 70. **The pigment layer has only one full-screen composite**, hence 19 ms.
   - Fills are all opaque flat colour, made "dirty" by the texture; don't multiply pigments — chalk (the cat's white) disappears.
3. **Negative handprints / paw prints**: on a 320² temporary canvas, Gaussian spray dots (σ 46·s, 3,200 dots α 0.15–0.6 + σ 28, 1,400 dots), then `destination-out` a solid hand-shaped mask, finally fill the mask at α 0.3 with `#f6e2bc`. **The hand shape must be filled into the mask part by part**: adding the palm ellipse and the finger capsules into one Path2D and filling once makes opposite-winding subpaths cancel under nonzero, leaving gaps (hit in r4).
4. **Firelight**: one radial gradient per frame, centre (1000 + 40·noise(t·3.1), 540 + 26·noise(t·2.3)), intensity `0.13+0.09·noise(t·8.5)+0.04·sin(21t)`, **composited with overlay** (α = intensity × 2.6). An outer vignette breathing opposite to the firelight is laid on top. Pitfall: at first lighter washed the girl's blonde hair and hide into pinkish white and lost the ochre saturation; switching to overlay brought the colour back.
5. **Embers**: three groups of `P.particles` (left 0–360 × 11, right 1540–1920 × 12, middle × 5), y drifting from 1110 to 120, life 5.5 s; bright core r 2.2–4.6 + a 3.2× halo, flickering with `|sin(6t+1.9i)|`, fading in and out with `sin(q·π)`, composited with lighter.

## Motif animation
- **Two poses for bison / horse**: `ph = floor(t·60/7)%2` (switching every 7 frames); two sets of leg end coordinates (stretched / gathered), the head swinging ±0.07 rad around the neck point, the whole body alternating y −3 / +1 px; horse and bison in opposite phase. Legs are charcoal lines only (as in the original), bodies are filled silhouettes + a 22 px dark wash along the back (Lascaux-style modelling).
- **Holding the cup**: RIG's cup trajectory (table → mouth, with the table point in front of the girl's chest, unlike the original's "arm stretched out, holding it in mid-air") isn't used. Custom: `hold=(1084,506)` → `mouth=HP(1224,380)`, progress `k = choreo(max(0,lt-0.95)).cup` (the choreo curve shifted 0.95 s to match the original's cup raise from frame 58), arm via `RIG.ik2(G.A.shoulder, cup+(34,10), 170,128,-1)`; `RIG.girl({cup:k})` still handles the head tilting back and the slight lift while drinking. k reaches 1 at lt ≈ 1.85 (end of the T01 transition).
- **Steam**: three charcoal lines `x0 + sin(13q − 11t + 1.3j)·6`, 58 px tall, following the cup.
- **Cat**: the head / eyes / nose / earInner / stripes / tailPts anchors of RIG.cat + a self-drawn pear-shaped body, white chest, white forelegs, thigh arc; tail = fuzz / ink / orange in three stroke layers + a cross-stripe every 4 sample points; blinks from choreo.blink.
- **Cat size (fix after review)**: at its original size RIG.cat's ear tips were at y ≈ 535, poking into the bottom edge of the mural frame (550). The whole cat is scaled 0.86 around the foot anchor (540, 905) with a canvas transform (translate → scale → translate, RIG.cat itself still s = 1); the ear tips land at y ≈ 582, about 30 px below the frame, with the feet unmoved. Line widths × 0.86 with it, imperceptibly.
- **Title**: `Kalam-700` 78 px, letterSpacing 7, scaled horizontally to 930 px wide, `#9b2a18`, painted into the pigment layer (so it takes the rock texture too). α = t < 0.933 ? 1 : 1 − (t − 0.933)/0.2.

## Motion fixes (review measure: still frames 21–84, mean frame difference at 480×270)
Recreation 0.62 vs original 0.86, too still. Only local actions were added, not full-screen flicker:
- Firelight: intensity `0.14+0.11·noise(9.5t)+0.04·sin23t+0.03·sin37t`, centre wandering ±60 / ±36 px (was ±40 / ±26). Larger (±0.16, ±90 px) was tried and shot up to 1.22, making the picture shaky, so it was dialled back.
- Embers 28 → 49 (left 20, right 20, middle 9), bright core r 2.6–5.4, halo α 0.32 at 3.6×, flicker `0.3+0.7|sin|`.
- Handprints flickering: each handprint gets a warm radial gradient of r = 105 (lighter), α = 0.2·clamp(0.5+0.9·noise(7t+3.7k)), each with its own phase.
- Bison / horse bobbing ±3 → 9 px vertically, ±3 px horizontally, head swinging ±0.12 rad.
- Small cat-head action (matching original frames 65–81): lt 1.08–1.35 with a `sin(πq)` envelope, lifting and turning −0.16 rad around the neck point (596, 680), RIG.cat look pushed to 1.5, ears twitching at 60 Hz ±0.06 rad.
- Result: **0.62 → 1.06** (original 0.86); max 22 ms per frame.

## Making the girl period-appropriate
A red-ochre `#9c3520` silhouette (face / neck / arms / calves), the profile keeping only one almond eye (off-white eye + black pupil + one lash, becoming an arc when blinking) — this stroke is the key to "girlishness"; blonde hair filled with yellow ochre `#cf8f2c` + 6 wavy strands of `#6e3c0e` (amplitude growing with length), with a wavy outline too; the lower half of the strands gradually stops following the head's rotation (the HB function), so the whole mass of hair doesn't swing when she tilts back to drink. A knee-length hide garment = G.torso + a self-drawn hem (a ±16 px jagged fur edge every 15 px), `#b06a2c` + 26 leopard spots ("a round spot + 7 small dots") + 18 short fur strokes; seams hidden by "stroking both pieces' edges first, then filling them together".

## Palette
Wall `#ce925a/#6e4426/#b6643a`; charcoal `#21150d`; red ochre `#9c3520` / dark `#74261a`; yellow ochre (cat) `#c9772f`; blonde hair `#cf8f2c`/`#6e3c0e`; hide `#b06a2c` / spots `#4e2610`; chalk `#f0dfbf`; bison `#8c3d22` / head `#76301a`; horse `#cf8236`; stone `#c98c50`/`#c08048`; table top `#d49a5a`; handprints `#8e2a1a`; embers `#ffe082`.

## Can still be improved
- The girl's body uses RIG's realistic curves, "too smooth" compared with real cave-painting figures; a more primitive approach would downsample the outline to 12–16 points and add stronger hand-drawn jitter.
- The rock relief is static, and the firelight changes only brightness, not shadow direction; for real "rock relief moving under flickering firelight" you'd need two shade maps with different light directions interpolated by the firelight (+1 full-screen composite).
