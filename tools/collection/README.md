# Museum model processing

The published GLBs and posters are ready to use. To rebuild the nine CC BY 4.0 assets, run these commands from this directory using Node 24, Python 3 and Blender 4.3.2.

```sh
npm ci
python fetch.py
blender -b --factory-startup --disable-autoexec -t 2 -P model.py
node compress.mjs
blender -b --factory-startup --disable-autoexec -t 2 -P poster.py
node posters.mjs
```

Source links and attribution are in dist/divan/models/credits.json at the project root. Compare the rendered views before committing. The miniature from Thessaloniki has a rotation correction in the viewer and in the poster renderer. Intermediate files under prep and checkpost are reused if they already exist.
