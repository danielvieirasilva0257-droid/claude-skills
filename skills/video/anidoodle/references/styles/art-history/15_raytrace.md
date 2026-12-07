# 15_raytrace · 1993 early ray-traced CGI

No 3D engine; 2D Canvas "shading conventions" fake a renderer's output.

## Plastic shading (every part goes through it)
`plastic(c, path, base, hx, hy, R)`:
1. Fill with the base colour;
2. A radial gradient centred on the highlight point (hx, hy) with radius R: 0 → white .55, 0.28 → white .06, 0.62 → transparent, 1 → dark purple `rgba(10,0,30,.42)` (darkened edges = volume);
3. Environment bounce: a stroke of `rgba(70,150,150,.28)` laid with `lighter`, width 0.18R, offset 0.04R to the left — the wall is teal, so the bounce light is teal;
4. A hard-edged white elliptical specular highlight (0.16R × 0.09R, opacity .85). This one stroke is the most '90s-Phong thing about it.

Limbs use `cyl()`: a gradient across the limb's normal direction (dark .25 → a narrow white .5 band at 22% → dark .45), plus a thin white highlight line along 20%–75%.
The girl uses RIG.girl's Path2D (long hair), with the skirt replaced by blue plastic cylinder legs + ball-joint knees, and ball joints added at the shoulders — the "toy figure" feel of joints.
RIG's cat body is a polyline, and plastic shading exposes its corners: `RIG.smooth(K.bodyPts)` first, then shade. Tabby stripes drawn with `filter: blur(2px)` as soft stripes "printed under the plastic".

## Scene
- Wall: radial gradient `#7dbcb9 → #64a6a6 → #3f8285`, light source at the window; the window's cast shadow `blur(10px)` offset to the lower right.
- Outside: a pink-purple gradient sky (`#a24cc4 → #df62ae → #f5a08a → #f8c070`), two layers of mountains with a 28×26 pink wireframe grid laid over them (early-CG wireframe terrain), snow caps as jagged triangles.
- **Floor**: a per-pixel perspective checkerboard, vanishing point (960, 480), `X=(x-960)/dy, Z=1/dy`, cells TX = 0.27, TZ = 0.00029, 2×2 supersampled antialiasing, 35% fog within 140 px of the wall. Cached; cold start for the whole scene 53 ms.
- **Reflections**: the object layer (chair / table / girl / cat) is drawn in an offscreen layer, mirrored with `translate(0, 2*906); scale(1,-1)`, `globalAlpha .34`, into the floor's clip region; props are each mirrored about their own ground line (cone 780, purple ring 846, chrome ball 800), and **drawn to their own layer first, then made translucent as a whole** — otherwise the purple ring's 140 small balls each at .34 stack up to opaque.
- Glass table: a translucent green ellipse + thick edge + white stroke, with one diagonal reflection sliding 260 px per second.

## Small loops (must be visible within 0.23 s)
- Purple ring: 140 balls arranged around a torus, spinning around the vertical axis at 7 rad/s, tilted 0.35, drawn depth-sorted (first a dark purple base layer to join the balls into a tube, then a radial highlight on each). In 0.23 s it turns 1.6 rad, from front-on to side-on, very visible.
- Chrome ball: per-pixel environment mapping every frame (reflection vector pointing down → checkerboard, up → pink-purple sky + a strip of window light); the checkerboard's u coordinate shifts with `t*4.5` = it's spinning; Fresnel brightening at the edge. Diameter 104 px, < 2 ms per frame.
- Lens flare (`lighter`): a 170 px sun-core glow pulsing ±8% at 23 rad/s; 12 star rays rotating at 1.6 rad/s; a 960 px horizontal streak; 5 ghosts (circles + hexagons) arranged along the "sun → picture centre" line, sliding with `sin(t*5)*0.03`.
- Green glow in the cat's eyes: a `lighter` radial gradient of radius 46 px, pulsing ±25% at 18 rad/s.
- Holding the cup (choreo.cup), tail flick, blink, steam as usual.

## Pitfalls
- The transition's wireframe computes edges from the frame where the new picture first appears and caches them (`once('edges')`), so the lt ≈ 0 frame must be complete — don't leave lt = 0 blank or fading in.
- Performance: warm frames 23 ms, cold start 53 ms.
