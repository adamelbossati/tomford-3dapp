3D MODEL FILES — TOM FORD PRIVATE BLEND
========================================

This folder holds the three bottle models in glTF binary (.glb) form,
which is the modern web-3D model format (replacement for VRML/X3D and
Blender source for distribution purposes).

Files expected here after export:
  - azure.glb       (Azure Lime)
  - cherry.glb      (Lost Cherry)
  - fabulous.glb    (F* Fabulous)

The geometry is generated procedurally inside js/main.js — these .glb
files are exported from that procedural definition using Three.js's
built-in GLTFExporter, so the JavaScript is the authoritative source
and the .glb files are a frozen snapshot.

HOW TO (RE)GENERATE THE .GLB FILES
----------------------------------
1. Serve the site locally (see HOW_TO_RUN.txt in the project root).
2. Open the home page (index.html) in your browser.
3. Open DevTools console (F12 -> Console tab).
4. Run:    exportAllModels()
5. Three downloads will appear: azure.glb, cherry.glb, fabulous.glb.
6. Move them from your Downloads folder into THIS folder:
       site/assets/models/
7. Commit and push.

You can open any of the .glb files in:
  - https://gltf-viewer.donmccurdy.com/  (online viewer)
  - Blender (File -> Import -> glTF 2.0)
  - Microsoft 3D Viewer (Windows built-in)
