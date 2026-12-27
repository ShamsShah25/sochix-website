# 3D renders

The still images and camera angles on the site come from these Blender scenes. You only need this to change a visual.

1. `pip install bpy playwright` (Blender 5 as a Python module). In `kit.py`, `scenes.py` and `screens.html`, change `/home/claude/render` and the font path to your own folders.
2. Screenshot the seven blocks of `screens.html` (`site`, `wire`, `code`, `app1`, `app2`, `dash`, `pop`) into `tex/`. They are the interfaces shown on the 3D screens.
3. One still: `python3 scenes.py cybersecurity 1560 1040 40 out.png` (scene, width, height, samples, file). Save it as WebP in `src/art`.
4. The 11 angles a visitor can turn through: `python3 scenes.py cybersecurity 900 600 18 folder 11 14`. Save them as `public/orbit/cybersecurity/00.webp` to `10.webp`.
5. Share images: `python3 scripts/render/share-images.py`, from the project folder.

The live sculpture on the home page (`src/components/three`) uses the same shape, camera and light positions as the `hero` scene.
