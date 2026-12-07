# How 04-3d-render is made

The picture is rendered by Blender (5.1, Cycles) as an image sequence; `index.html` then composites the frames, type and grain, and the film is rendered with the same script as the others. Run, in this folder, in order:

```bash
python3 blender/make_letters.py                          # glyphs → inflated letter meshes assets/mesh/*.ply (included)
python3 blender/sim.py                                   # all motion → work/anim.npz, collision times → out/events.json (included)
blender -b --factory-startup -P blender/scene.py         # build the scene → work/scene.blend
blender -b work/scene.blend -P blender/render.py -- --range 0:239   # 240 frames → out/frames/ (Metal on macOS; on NVIDIA set MG_DEVICE=OPTIX)
python3 audio.py                                         # soundtrack → out/audio.wav
cd ../.. && node harness/render.mjs demos/04-3d-render   # composite → out/video.mp4
```
