# 19_munch · Munch *The Scream*-style Expressionism (1893)

> Source: transfer test A (done by an independent agent that only read the skill, 2026-10-04). The scene code was ported after integration to `scripts/engine/scenes/19_munch.js`.

File name during the experiment `scenes/03_munch.js` (about 160 lines). Final adjacent-frame median 2.27%, about 90–140 ms per frame on the JS side.

**Flow-line renderer `flowLines` (new)**
- Seeds: a 24 px jittered grid, about 3,600. Each seed determines its region (sky, fjord, hills, wall, floor).
- Integrated along "a direction field that writhes over time", with per-region parameters [steps, step, width, α]:
  - Final: sky [32,7,10,.78], fjord [26,6,9,.78], wall [42,7,13,.5], floor [32,8,12,.55], each line plus 0–8 random steps.
  - One stroke travels 200–300 px.
  - History: the second version was [26,6,7,.85], and an independent screening still judged "Van Gogh at first glance", so the lines had to be longer, wider and more transparent.
- A line stops when it leaves its region, so region boundaries stay clean.
- **No outlines, translucent overlapping colour**: Munch is thin paint in long strokes. The first version copied Van Gogh's "dark outlines", and the wall became segmented caterpillar strokes — Van Gogh at a glance. Only after removing the outlines and raising steps from 10 to 26 was it right.
- A flat fill in the same hue goes underneath first (wall gradient `#a8401e` → `#5a1a14`), so what shows in the gaps between strokes is the same hue, not black.

**Direction field**
- Sky: `0.55·sin(x·.011 + y·.018 − 2.4t)`;
- Fjord: tangent around (620, 470);
- Wall: vertical with ±0.5 sinusoidal twist;
- Floor: pointing to the vanishing point (1000, 640).

**Blood-red sky**
- Seeds pick a colour band by a "waved y": `yy = y + 22·sin(x·.014 − 2.2t)`, band width 28 px.
- 7 colours cycling: `#e2541c #f08a24 #f4c03a #c8301e #e8743a #f6a63a #b82a1e`.
- The bands themselves writhe too — that's "the sky flowing".

**The whole world flowing**
Finally the whole picture is displaced row by row `9·sin(y·.012 + 4.2t) + 4·sin(y·.031 − 6t)`, then column by column `6·sin(x·.009 − 3.6t)`, band width 4 px, using `KIT.warpRows / warpCols`. Figures, cat and table all sway together, much cheaper than drawing wobbly lines separately.

**Motifs**
- In the window: diagonal hatching on the bridge deck, three railings (twisting with the world), two distant figures in hats.
- The screamer: skull face, hands on cheeks, mouth opening and closing `7+2sin(9t)`, body swaying `sin(3.2t)·0.12`.
- Table and chair legs are wobbly wavy lines.
- The girl: an 1890s Norwegian dark long dress + white collar, a yellow-green shadow on the face (`rgba(120,150,70,.4)` with blur 8), 9 long blonde strands as travelling waves `sin(9q − 7t)`.
- The cat's mouth slightly open, as if infected by the scream from off-screen.

**Corner caption**: the text is drawn into an offscreen layer, then twisted row by row with a sine. Don't use comic handwriting fonts like Kalam (the screening said it broke the mood); switched to IMFellEnglish.

**Pitfalls**
- After displacing the whole picture by rows and columns, dark gaps show at the left and right edges. `KIT.warpRows/warpCols` got a margin parameter: each row is stretched by an extra 2×margin pixels; margin must be ≥ the maximum displacement.
- In line mode the cup-raising arm gets crossed by the torso line; cover it again with `KIT.nearArm`.
