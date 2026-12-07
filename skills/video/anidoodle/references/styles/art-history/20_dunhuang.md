# 20_dunhuang · Dunhuang murals (Mogao Caves, High Tang)

> Source: transfer test A (done by an independent agent that only read the skill, 2026-10-04). The scene code was ported after integration to `scripts/engine/scenes/20_dunhuang.js`.

File name during the experiment `scenes/04_dunhuang.js` (215 lines). 0.45 ↔ 0.9 s is 6.6%, adjacent-frame median 1.98%.

**Pipeline**
Earth-red plaster ground (cached): `P.texture #a5452f`, dark `#7a3020`, plus sparse faded medallions, a scrolling-vine border at the top + triangular valance (alternating blue-green-white-red + gold beads) → window = azurite sky: auspicious clouds, a flying apsara → scrolling-vine window frame → lotus-tile floor (cached) → low table with kunmen arches, oil lamp → cat → girl (Tang-dynasty donor) → steam as curling clouds → heavenly flowers → overlay layer.

**Line and colour**
- Iron-wire line: uniform 2.6 px, colour `#5a2414`. The face uses a redder `#8a3a24`.
- Mineral colours: earth red `#a5452f`, malachite `#3f8f6e / #6ab08e`, azurite `#2f5f8f / #5a86b0`, white `#ecdfc4`, gold `#d8b05a`.

**Tang dress**
- Striped skirt: red ground, slanted trapezoidal green stripes every 44 px, diverging with x toward the bottom.
- Azurite short jacket, white crossed collar, high-waisted red sash.
- High chignon: two ellipses stacked above headTop, with gold hairpins and three hair flowers.
- Face makeup: huadian (four-petal red flower on the forehead), xiehong (a red arc at the temple), dotted lips, moth brows.
- The tea bowl is Yue-ware celadon.

**Shawl `shawl(pts,w)`**
- Travelling-wave point list → ribbon, with white dashed embroidery and red dots.
- The back section: `x = back + 230q + 64q·sin(4.2q − 5.5t)`, the last 30% lifting upward.
- The front section wraps the arm and hangs down.
- Pitfall: the first version's sideways swing was only 18–34 px and nearly vertical, so it looked like a chair's upright. The sideways displacement needs to exceed 200 px, plus the lifting end, to read as floating silk.

**Flying apsara**
- Lying horizontally facing left, 1.35×, flying across the window at 300 px/s.
- Three streamers as travelling waves, one arcing from the shoulder over the head and flung behind — this big arc is the apsara's most recognisable shape.
- Halo, topknot, a tray of flowers.
- Auspicious clouds are round puffs + tapering cloud tails, drifting at 40–76 px/s.

**Overlay (ageing)**
- Overall `saturation` blend at α .3 for fading, then a light earth texture multiplied at α .5.
- Per-pixel flaking: where `fbm(x·.0032)+0.12·noise(x·.03) > 0.3`, the white-grey plaster ground `#d8c6a2` shows; 0.28–0.3 is a dark line at the flaking edge.
- The areas near the two faces are protected from flaking.
- 500 random-walk cracks, a 380 px smoke-darkening gradient at the top.
- Pitfalls:
  - With flaking noise at frequency .006, the result was sesame-seed specks all over the screen, like stains. Lowered to .0032 with a higher threshold, it became patches of flaking.
  - The final version protects both the cat (380–720, 530–920) and the girl (1070–1530, 240–950), flaking only the background.
  - xiehong α lowered to .32, or it looks like a scar.
  - The apsara's halo was at first a solid green disc, read as a "swim ring"; changed to α .28 translucent plus a thin line.
  - With `#c8843a` the cat turned brownish yellow under the fading; changed to `#e08a3a`; also added `look: sin(2.6t)` to turn the head and breathing ×2.5, or only the tail moved in the whole segment.

**Motif animation**
- Heavenly flowers: 30 four-petal flowers spinning and flipping as they fall.
- Oil lamp: flame jumping `1+0.12sin(17t)+0.08sin(29t)`, with a glow.
- Paint flakes: 10 peeling off the flaking edges, flipping and falling on parabolas.
- The little bell on the cat's collar swinging.
