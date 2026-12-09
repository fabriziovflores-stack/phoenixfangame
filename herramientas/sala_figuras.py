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
        a = np.array(f).astype(int); m = np.pad(a[..., 3] > 128, 1)[1:-1, 1:-1]
        # sin píxeles sueltos: un punto con menos de 2 vecinos llenos se borra (si no, el borde queda como dientes de sierra)
        for _ in range(1):
            v = sum(np.roll(np.roll(m, dy, 0), dx, 1) for dy in (-1, 0, 1) for dx in (-1, 0, 1) if dy or dx)
            m = m & (v >= 2)
        # contorno oscuro de 1 píxel por fuera (como las figuritas de la DS): el dibujo grande lo pierde al achicarse
        a = np.pad(a, ((1, 1), (1, 1), (0, 0))); m = np.pad(m, 1); borde = np.zeros_like(m)
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)): borde |= np.roll(np.roll(m, dy, 0), dx, 1)
        borde &= ~m
        a[..., 3] = np.where(m | borde, 255, 0); a[borde, :3] = (40, 24, 32)
        a[..., :3] &= 0xF8; a[a[..., 3] == 0] = 0
        os.makedirs(base, exist_ok=True); Image.fromarray(a.astype(np.uint8)).save(f"{base}/fig-{quien}.png", optimize=True)
    print(quien, "listo")
