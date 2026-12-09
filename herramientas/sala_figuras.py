"""Figuritas de cuerpo entero para la vista general del juzgado (dibujos del dueño en arte-original/sala-figuras/<quien>.jpg|png,
sobre verde croma). Quita el verde, recorta y achica a la altura de ALTO (píxeles de la pantalla 256×192), color de 15 bits.
Sale assets/sala/fig-<quien>.png (y el doble en assets/hd/sala/). Dónde se paran: SALA_FIG en js/engine.js.
Uso: python3 herramientas/sala_figuras.py"""
import glob, os
from PIL import Image
import numpy as np
ALTO = {"ines": 54}
NOMBRE = {"justo": "ines", "penna": "fiscal"}  # nombre del archivo → clave del juego
for ruta in glob.glob("arte-original/sala-figuras/*.*"):
    quien = os.path.splitext(os.path.basename(ruta))[0]
    quien = NOMBRE.get(quien, quien)
    if quien not in ALTO: continue
    im = np.array(Image.open(ruta).convert("RGB")).astype(int)
    r, g, b = im[..., 0], im[..., 1], im[..., 2]
    verde = (g > 150) & (g - r > 70) & (g - b > 70)
    fig = Image.fromarray(np.dstack([im.astype(np.uint8), np.where(verde, 0, 255).astype(np.uint8)]), "RGBA")
    fig = fig.crop(fig.getbbox())
    for k, base in [(1, "assets/sala"), (2, "assets/hd/sala")]:
        h = ALTO[quien] * k; f = fig.resize((round(fig.width * h / fig.height), h), Image.LANCZOS)
        a = np.array(f).astype(int); a[..., 3] = np.where(a[..., 3] > 128, 255, 0); a[..., :3] &= 0xF8; a[a[..., 3] == 0] = 0
        os.makedirs(base, exist_ok=True); Image.fromarray(a.astype(np.uint8)).save(f"{base}/fig-{quien}.png", optimize=True)
    print(quien, "listo")
