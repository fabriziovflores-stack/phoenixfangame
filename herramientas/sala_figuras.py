"""Figuritas de cuerpo entero para la vista general del juzgado (dibujos del dueño en arte-original/sala-figuras/<quien>.jpg|png,
sobre verde croma). Quita el verde con borde suave (sin tinte verde), recorta y achica promediando (caja, premultiplicado) a la
altura de ALTO (píxeles de la pantalla 256×192), color de 15 bits. Sin contorno agregado: con contorno se veía tosco (dueño).
Sale assets/sala/fig-<quien>.png (y el doble en assets/hd/sala/). Dónde se paran: SALA_FIG en js/engine.js.
Uso: python3 herramientas/sala_figuras.py"""
import glob, os
from PIL import Image
import numpy as np
ALTO = {"ines": 62}
NOMBRE = {"justo": "ines", "penna": "fiscal"}  # nombre del archivo → clave del juego
for ruta in glob.glob("arte-original/sala-figuras/*.*"):
    quien = os.path.splitext(os.path.basename(ruta))[0]
    quien = NOMBRE.get(quien, quien)
    if quien not in ALTO: continue
    im = np.array(Image.open(ruta).convert("RGB")).astype(float)
    r, g, b = im[..., 0], im[..., 1], im[..., 2]
    al = 1 - np.clip(((g - np.maximum(r, b)) - 40) / 60, 0, 1)
    im[..., 1] = np.minimum(g, np.maximum(r, b) + 10)
    ys, xs = np.where(al > 0.5)
    im = im[ys.min():ys.max() + 1, xs.min():xs.max() + 1]; al = al[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    for k, base in [(1, "assets/sala"), (2, "assets/hd/sala")]:
        H = ALTO[quien] * k; W = round(al.shape[1] * H / al.shape[0])
        rgb = np.array(Image.fromarray(np.uint8((im * al[..., None]).clip(0, 255))).resize((W, H), Image.BOX)).astype(float)
        a = np.array(Image.fromarray(np.uint8(al * 255)).resize((W, H), Image.BOX)).astype(float) / 255
        col = rgb / np.maximum(a, 1e-3)[..., None]
        out = np.zeros((H, W, 4), int); m = a > 0.45
        out[..., :3] = np.clip(col, 0, 255).astype(int) & 0xF8; out[..., 3] = np.where(m, 255, 0); out[~m] = 0
        os.makedirs(base, exist_ok=True); Image.fromarray(out.astype(np.uint8)).save(f"{base}/fig-{quien}.png", optimize=True)
    print(quien, "listo")
