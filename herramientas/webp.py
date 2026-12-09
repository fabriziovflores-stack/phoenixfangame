"""Copia en WebP sin pérdida las hojas grandes de personajes (pesan ~37 % menos que en PNG, se ven idénticas).
El juego carga los .webp; los .png quedan para las herramientas.
Uso: python3 herramientas/webp.py   (después de cerca.py o peq_atlas.py; subir VER_GRANDE / VER_PEQ en engine.js)"""
import os, sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
CARPETAS = ["assets/juicio", "assets/cerca", "assets/personajes/atlas"]

def uno(f):
    Image.open(f).save(f[:-4] + ".webp", "WEBP", lossless=True, quality=100, method=6)
    return f

if __name__ == "__main__":
    fs = [os.path.join(d, n) for d in CARPETAS for n in sorted(os.listdir(d)) if n.endswith(".png")]
    with ProcessPoolExecutor() as ex:
        for f in ex.map(uno, fs): print(f)
