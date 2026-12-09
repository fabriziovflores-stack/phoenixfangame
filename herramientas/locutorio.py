"""Locutorio nuevo (arte-original/fondos-v2/locutorio.jpg + locutorio-vidrio.jpg).
Fondo = la pieza con el mesón. Mueble = el vidrio (lo blanco queda transparente; los reflejos y el marco, semitransparentes)
y encima el mesón y la silla de adelante, recortados del mismo fondo, para que tapen al personaje.
Uso: python3 herramientas/locutorio.py"""
from PIL import Image
import numpy as np
MESON = 0.822          # borde de arriba del mesón (fracción del alto)
FUERZA = 2.2           # cuánto se notan los reflejos del vidrio
fondo = Image.open("arte-original/fondos-v2/locutorio.jpg").convert("RGB")
vidrio = Image.open("arte-original/fondos-v2/locutorio-vidrio.jpg").convert("RGB")
for size, base in [((256, 192), "assets"), ((512, 384), "assets/hd")]:
    f = np.array(fondo.resize(size, Image.LANCZOS)).astype(np.int32)
    v = np.array(vidrio.resize(size, Image.LANCZOS)).astype(np.int32)
    a = np.clip((255 - v.mean(2)) * FUERZA, 0, 255)
    capa = np.dstack([np.full(v.shape[:2] + (3,), 0), a]).astype(np.int32)
    capa[..., :3] = np.clip(255 - (255 - v) * 0.3, 0, 255)       # reflejo claro sobre la pieza oscura
    y = round(size[1] * MESON)
    capa[y:, :, :3] = f[y:]; capa[y:, :, 3] = 255
    capa[..., :3] &= 0xF8
    Image.fromarray(capa.astype(np.uint8), "RGBA").save(f"{base}/muebles/locutorio.png", optimize=True)
    g = f.copy(); g &= 0xF8
    Image.fromarray(g.astype(np.uint8)).save(f"{base}/fondos/locutorio.png", optimize=True)
print("listo")
