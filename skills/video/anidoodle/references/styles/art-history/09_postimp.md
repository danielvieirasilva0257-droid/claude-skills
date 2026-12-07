# 09_postimp · 1889 Van Gogh (benchmark implementation)

File: `scripts/engine/scenes/09_postimp.js`, about 110 ms per frame (three full-frame stroke passes). Other eras follow its structure.

## Pipeline
Flat underpainting (large areas of wall / floor / window / bed) → flow-field stroke repaint (regional palettes) → props layer (table, chair, vase, frames, lamp; separate small strokes with source-atop) → environment linework (dark blue 4.5 px, boiling at 8 fps) → characters (flat fill → fine strokes source-atop → lines and features added) → moving highlights (dashed rings of the lamp glow expanding, stars twinkling, steam).

## Key parameters
- Direction field: wall vertical −π/2 ± 0.22·noise; floor along the perspective lines toward the vanishing point (960, 330); starry sky along the tangent of the nearest swirl + 0.3t rotation; lamp glow around the circle; bed head vertical, sheets near horizontal.
- Three stroke passes: neither wall nor floor cell 10 len 22 w 6.5; wall cell 14 len 64 w 8; floor cell 12 len 46 w 8. Outline 0.8–0.9, mixed 40–45% dark blue. Re-seeded at 8 fps.
- Regional palettes (P.swatch, mixBase 0.3–0.45): wall `#7f9be6 #5f7fd8 #a7bbf2 #6c6fd2 #8ad0e6 #c3cbf6 #4f6cc8 #9a8fe0`; starry sky `#22339a #2f4fb8 #5c86dc #8fb6ee #1b2a78 #3c6bd0`; floor `#c0573c #a8453a #d7774a #8e3b30 #5f8f6a #c96a52 #e08a5c`.
- 7 rings of orange / light orange spiral on the cat (clipped to the body, turning at 0.6 rad/s) — the original's "swirl cat".

## Pitfalls
- The same parameters over the whole picture smear into a carpet: wall, floor and the rest must be three separate passes.
- Small objects get shattered by big strokes: always split them into a props layer.
- Colour jitter alone gives "noise of one blue"; the Van Gogh feel comes from a dozen-plus hues in the regional palettes.
