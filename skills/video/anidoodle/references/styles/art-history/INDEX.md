# Art-history style cards (from huashu-art-motion)

24 technique cards for drawing a whole art style **in code** (Canvas 2D, no images): how each one was built, with exact numbers, palettes, motion parameters and the pitfalls hit along the way. Translated to English from alchaincyf/huashu-art-motion (MIT, commit c1ec25f). The rest of that skill was not kept: it overlapped with anidoodle, mg-estilos, visual-explainer and the combos.

**How to read them.** The cards were written for huashu's own engine, so names like `RIG.girl`, `RIG.cat`, `P.strokes`, `P.texture`, `choreo`, `lt` (local time in the segment) and `t` (film time) belong to that engine and are not included here. Take the **technique** (the layering order, the formula, the numbers, the pitfall) and rebuild it in anidoodle's engine, Remotion or plain Canvas. All sample scenes share one composition (window top left, cat bottom left, a girl on the right holding a cup); that was the film's gimmick, not part of the style. Compose your own subject.

For measuring whether a scene moves enough, see `motion-check.md` in this folder.

| Card | Style | The trick worth stealing |
|---|---|---|
| [01_cave](01_cave.md) | Cave painting, 40,000 BC | Relief rock from a height field + normals; charcoal "boil" by shifting pattern transforms; negative handprints by spray + mask; firelight with overlay |
| [02_egypt](02_egypt.md) | Egyptian tomb painting | 24 hieroglyph functions with layout rules; profile face + frontal eye; glyphs "written" stroke by stroke with setLineDash |
| [03_greek](03_greek.md) | Greek black-figure vase | Silhouette + incision + added colour; scrolling friezes as pre-rendered strips; hand-made Greek letters |
| [04_roman](04_roman.md) | Pompeii mosaic | Tesserae laid along contours (distance field), L∞ Voronoi grout, colour flowing through fixed stones, conveyor-belt border |
| [05_gothic](05_gothic.md) | Illuminated manuscript | Automatic gold-leaf mask from colour; diagonal highlight sweep at constant speed |
| [06_renaissance](06_renaissance.md) | Leonardo / sfumato | Blur layer + sharp layer for sfumato; true-projection floor tiles; aerial perspective |
| [08_impressionism](08_impressionism.md) | Monet | Two stroke passes (coarse + fine); stable per-cell random so strokes don't reshuffle; flickering sun patches |
| [09_postimp](09_postimp.md) | Van Gogh | Flow-field strokes in three passes (wall / floor / rest) with regional palettes |
| [10_nouveau](10_nouveau.md) | Mucha poster | Variable-width ribbon lines; thick outer contour by offset silhouettes |
| [11_cubism](11_cubism.md) | Analytic Cubism | Translucent gradient planes; triangle "facetize" that spills past the outline; determinism fix with `g.reset()` |
| [12_bauhaus](12_bauhaus.md) | Bauhaus poster | Characters as pure geometry; Mondrian grid cycling with irregular rhythm |
| [13_pop](13_pop.md) | Lichtenstein / Warhol | Ben-Day dots as a pattern (zero cost); union outline by stroke-all-then-fill-all |
| [14_8bit](14_8bit.md) | 8-bit game | Draw at 240×135 and scale 8×; per-part sprite outlines; stepped loops |
| [15_raytrace](15_raytrace.md) | 1993 ray-traced CGI | Fake Phong plastic shading; floor reflections; chrome ball environment map |
| [16_2026](16_2026.md) | Flat vector + gag | Pose library with interpolation; squash and stretch around the feet; a full slapstick beat sheet |
| [17_ink](17_ink.md) | Chinese ink painting | Brush with bristles and flying white; spreading wash; reserved white with destination-out |
| [18_klimt](18_klimt.md) | Klimt golden period | Gold leaf per pixel; flat ornament against a realistic face |
| [19_munch](19_munch.md) | Munch, *The Scream* | Long flow lines without outlines; warping the whole picture by rows and columns |
| [20_dunhuang](20_dunhuang.md) | Dunhuang murals | Floating silk shawl as a travelling wave; mural ageing and flaking that protects faces |
| [21_kusama](21_kusama.md) | Kusama dots | One travelling wave from the subject makes every dot breathe; infinity mirror room |
| [22_constructivism](22_constructivism.md) | Russian Constructivism | Halftone photo collage; geometric Cyrillic letters drawn part by part |
| [23_dali](23_dali.md) | Dalí | Soft melting watches by mapping; long shear-projected shadows |
| [24_hopper](24_hopper.md) | Hopper | Two cached versions (lit and shadow) clipped by a moving light patch |
