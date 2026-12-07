# Motion check: is the scene moving enough, and is it stable?

Distilled from how the huashu art-history cards were checked before delivery. Engine-agnostic: works for any frame-by-frame renderer (Canvas, Remotion, anidoodle).

## 1. How much does it move? (frame difference)
- Render the segment, scale each frame down to **480×270**, and take the **mean absolute difference** between adjacent frames (0–255 scale). Mask out counters, subtitles and other overlays first.
- Measure only the **still part** of a segment: skip the transition frames and any "beat punch" (a brief zoom on the beat), or the number goes up for the wrong reason.
- If there's a reference video, measure it the same way and aim for roughly the same number. In the cards, recreations sat between 0.4 and 2 when the originals were 0.4–2; anything near 0 reads as "frozen".
- Also count **still pairs**: adjacent frames with almost no difference. A scene with intermittent motion (a blink, a soft sweep) can have a good average and still feel frozen.

## 2. Too still? Add local motion with area
- Thin-line wiggles (rays, ripples) barely register. What reads as "moving" is an action with enough area: an arm and head, an object travelling, whole shapes being drawn.
- A repeating pattern shifted by a whole period looks identical: add a steady drift so any two frames differ.
- When a slow pattern moves less than its pixel grid (mosaic stones, pixel art), move the grid with it or move by much more than one cell.

## 3. Too busy? Watch for strobing
- If strokes, dots or noise are re-seeded every few frames, the whole screen flickers (one card measured 18 instead of 0.6). Fix the random seed **per cell** (hash of the cell position), so a change in one place doesn't reshuffle everything after it.

## 4. Determinism
- Render the same time three times and compare hashes. If the first frame differs: reset the offscreen context each frame (`ctx.reset()`, not only `clearRect`), and create layers you read back with `getContext('2d', {willReadFrequently: true})`.

## 5. First frame and covers
- Frame 0 is often used as the cover: it must already show the picture, not a blank or fading-in screen.
