# 18_klimt · Klimt's Golden Period (1907)

> Source: transfer test A (done by an independent agent that only read the skill, 2026-10-04). The scene code was ported after integration to `scripts/engine/scenes/18_klimt.js`.

File name during the experiment `scenes/02_klimt.js` (223 lines). 0.45 ↔ 0.9 s is 32.9% (mostly from the light sweep), adjacent-frame median 0.40%, but 14 of 48 pairs were almost still.

**Pipeline**
Gold-leaf wall (cached) → four-pointed gold-dust stars twinkling (lighter) → *Birch Forest* stippled in the window → black-and-white checkered gold frame → flower-carpet floor → Hoffmann black-and-white checkered table → diagonal light sweep (drawn before the characters, so they naturally block it) → cat → girl's golden robe (pattern layer source-in to the silhouette) → realistic face and hands → flower wreath → gold sleeves, gold cup → golden steam.

**Gold leaf**
- Per pixel: `f = 0.5 + fbm(x·.004)·0.55 + noise(x·.003, y·.08)·0.5 ± 0.05`, interpolated across `[120,78,18]→[196,148,52]→[246,216,128]`.
- A very faint square seam every 96 px, showing leaf laid piece by piece.
- Wall: gold leaf × a 480×270 fbm thumbnail scaled up with multiply (brown-gold mottling, like the ground of *The Kiss*), then 9,000 gold-dust and dark specks sprinkled.

**Pattern (golden robe)**
- 150 random points in four kinds:
  - three-colour concentric circles (30%): red-white-blue, blue-gold-red, purple-white-gold;
  - gold spirals on dark brown (32%), each turning at ±3 rad/s;
  - Horus-style eye motifs (22%), blinking in turn: closed when `sin(2.2t+φ)>0.86`;
  - white dot clusters + red centre (16%).
- The hem also has 60 black-and-white vertical rectangles with gold edges — the language of the man's robe in *The Kiss*.
- **Flat ornament against a realistic face**: face and hands get volume from radial gradients (highlight `#fbe8da` → `#f0cfb8` → `#d8a88c` → edge `#b88068`), soft blush and eye-socket shadows, only a 1.2 px pale outline. The golden robe has a 3 px dark outline. That contrast is Klimt.

**Other**
- *Birch Forest* in the window: 2,600 elliptical dots in autumn-leaf colours, 6 white birch trunks with black marks; 14 leaves falling and flipping.
- Flower carpet: 260 concentric-circle flowers, larger when nearer (6 → 20 px), nodding `sin(4.2t+φ)·0.18r`.
- Light sweep: a bright band 520 px wide at α .24, sheared with `transform(1,0,−0.45,1)`, lighter, sweeping **at constant speed** from −200 to 2300 within 1.15 s.
- Gold dust: 420 specks, showing a four-pointed star when `sin(t·sp+φ)>0.55`. The first version's stars were too big, like Christmas decorations; the radius went from `s·(1+2.2a)` to `s·(0.6+1.1a)`.

**Pitfalls**
- Doing `source-in` motif by motif clears the others: draw all motifs into one layer first, then clip that layer once.
- At α .38 the light sweep looked like lens flare; pushed down to .24.
- The first version had still stretches between adjacent frames: the blinking is intermittent and the sweep is a soft gradient. After adding three things, still frame pairs dropped from 20/36 to 0/36:
  - 34 gold-leaf flakes flipping and drifting down (150 px/s, square and round pieces, gold gradient);
  - gold dust rising at 26 px/s;
  - flower nod amplitude raised from 0.18 to 0.35.
- In the first version the cat's gold spirals were on its face too, and the screening said "it looks like a rash"; changed to the body only, reduced to 46.
