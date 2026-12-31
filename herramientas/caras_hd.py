"""Dónde está la cara en cada gesto (para el primer plano y el enfrentamiento) -> assets-hd/personajes/caras.js
Mira la hoja ya armada: la cara es la mancha de color piel más grande de la parte de arriba. [x,y] desde la esquina del dibujo.
Uso (después de personaje_hd.py): python3 herramientas/caras_hd.py"""
import json, re, glob, os
import numpy as np
from PIL import Image
from scipy.ndimage import label, find_objects
sal = {}
for d in sorted(glob.glob("assets-hd/personajes/*/indice.js")):
    q = os.path.basename(os.path.dirname(d)); t = open(d).read(); P = json.loads(t[t.index("]=") + 2:].rstrip().rstrip(";"))
    h = np.asarray(Image.open(os.path.dirname(d) + "/hoja.webp").convert("RGBA")).astype(int); C = P["cuadros"]; hecho = {}; sal[q] = {}
    for g, G in P["gestos"].items():
        r = C[str(G["base"][0])]; r = C[str(r[6])] if len(r) > 6 else r; k = tuple(r)
        if k not in hecho:
            x, y, w, a = r[:4]; z = h[y:y + int(a * .62), x:x + w]; R, V, B, A = (z[..., i] for i in range(4))
            m = (A > 200) & (R > 205) & (R - B > 55) & (R - B < 138) & (R - V > 25) & (V > 130) & (V - B > 15); et, n = label(m); best = None
            for i, s in enumerate(find_objects(et), 1):
                n_ = (et[s] == i).sum(); arriba = A[max(s[0].start - 30, 0):s[0].start, s[1]]
                n_ *= .2 + (arriba > 200).mean() if arriba.size else .2      # sobre la cara hay pelo; sobre una mano, aire
                cy = (s[0].start + s[0].stop) / 2
                p = n_ * (1.6 if cy < a * .35 else 1)
                if best is None or p > best[0]: best = (p, (s[1].start + s[1].stop) // 2, int(cy))
            hecho[k] = [best[1], best[2]] if best and best[0] > 900 else [w // 2, int(a * .16)]
        sal[q][g] = hecho[k]
for q, g, p in [("justo", "inclinacion", [400, 215]), ("vera", "risa", [284, 221])]:      # a mano: en la reverencia y en la risa con los ojos cerrados no se detecta la cara
    if g in sal.get(q, {}): sal[q][g] = p
open("assets-hd/personajes/caras.js", "w").write("/* Generado por herramientas/caras_hd.py */\nconst CARAS_HD=" + json.dumps(sal, separators=(",", ":")) + ";\n")
for q in sal: print(q, sal[q])
