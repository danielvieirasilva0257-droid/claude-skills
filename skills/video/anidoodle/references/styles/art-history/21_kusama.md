# 21_kusama · Yayoi Kusama infinity dots

> Source: transfer test A (done by an independent agent that only read the skill, 2026-10-04). The scene code was ported after integration to `scripts/engine/scenes/21_kusama.js`.

File name during the experiment `scenes/05_kusama.js` (124 lines). 0.45 ↔ 0.9 s is 17.3%, adjacent-frame median 2.98%, 4–28 ms on the JS side.

**Squirming dots**
- Every dot's radius is multiplied by the same "travelling wave starting from the cat": `wave = 0.82 + 0.28·sin(dist·0.012 − 6t)`.
- The whole room's dots swell and shrink ring by ring from the cat's position, as if breathing. This one function brings the whole screen to life.

**Dot layout**
- Wall: two hexagonal grids, big dots (30 px, spacing 104) + small dots (10 px, offset), each with ±25–50% jitter. Each dot is a slight ellipse at a random angle, as if hand-painted.
- Floor: 9 rows, bigger (6 → 28 px) and sparser when nearer, squashed to 0.42 ellipses for perspective.
- White dots on the red dress, 13 px, spacing 52, **crawling down the dress** at 46 px/s (clipped to the dress silhouette, y offset taken modulo).
- Cat: white dots on the orange areas, red dots on the white areas, each crawling down.
- A red dot painted on the cheek too (Kusama's body painting), and a red bow with white dots on the head.

**Infinity mirror room (the window)**
- 3D grid of lights: 13×7×3, 6 colours. z cycles toward the camera at 0.3/s, perspective projection F150.
- Each light is a small solid core plus a 3.2× glow, laid with lighter.
- Pitfall: the first version scattered lights randomly with large glows and it blurred into bokeh. A regular grid + small solid cores gives the feeling of infinite mirror repetition.

**Yellow pumpkin**
- 5 elliptical lobes, drawn outer → inner.
- Each lobe has rows of black dots: the middle column largest (9.5 px), shrinking toward the sides and top and bottom; dot size also follows the travelling wave.
- Whole breathing: scale `1 ± 0.025·sin(5t)`, pivoting at the bottom.

**Ending: "self-obliteration"**
- lt 1.0–1.26: a red overlay fades in, and a full-screen 120 px hexagonal dot grid swells ring by ring from the cat's position to 0.47× spacing. Then for about 0.15 s only the dot grid breathes gently, giving the ending a landing (the screening pointed out the first version had no hold frames).
- The last frame rests on the red grid of white dots.
- Pitfall: the first version let the dots swell without limit, and the result was a white screen. The radius must be capped, ending on the dot grid, never on solid colour.
- Pitfall: the dress and the wall are both white dots on red, so the girl dissolved into the picture. The final version thickened the girl's outline to 4.5 px and removed the red dots from the cat's white areas, keeping the orange-white boundary.
