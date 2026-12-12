"""Juzgado nuevo (arte-original/juzgado-v2): fondos y muebles a 256×192 con color de 15 bits.
Muebles: se quita el verde croma (y el reflejo verde de los bordes). La fiscalía = la defensa en espejo.
Uso: python3 herramientas/juzgado_v2.py [carpeta_salida]   (por defecto escribe en assets/)"""
import sys, os
from PIL import Image
import numpy as np
OUT = sys.argv[1] if len(sys.argv) > 1 else "assets"
SRC = "arte-original/juzgado-v2/"
BAJA_MESA, BAJA_ESTRADO = 0.0, 0.02      # mesa de la defensa: a lo ancho de toda la pantalla (pedido del dueño)
ANCHO_MESA = 0.995
def q15(a): a = a.copy(); a[..., :3] &= 0xF8; return a
def fondo(f, size):
    return np.array(Image.open(SRC + f).convert("RGB").resize(size, Image.LANCZOS).convert("RGBA")).astype(np.int32)
def mueble(f, size, bajar=0.0, ancho=None):   # ancho = estirarla a lo largo hasta esa fracción de la pantalla        # bajar = cuánto se corre hacia abajo (fracción del alto): en Phoenix la mesa queda baja
    im = np.array(Image.open(SRC + f).convert("RGB")).astype(np.int32)
    r, g, b = im[..., 0], im[..., 1], im[..., 2]
    verde = (g > 120) & (g > r * 1.25) & (g > b * 1.25)
    im[..., 1] = np.minimum(g, np.maximum(r, b))           # quita el reflejo verde de los bordes
    rgba = np.dstack([im, np.where(verde, 0, 255)]).astype(np.uint8)
    if ancho:                                               # la mesa atraviesa la pantalla, como en Phoenix
        H, W = rgba.shape[:2]; fin = np.where((rgba[..., 3] > 0).any(0))[0].max() + 1
        larga = Image.fromarray(rgba[:, :fin], "RGBA").resize((round(W * ancho), H), Image.LANCZOS)
        lienzo = Image.new("RGBA", (W, H)); lienzo.paste(larga.crop((0, 0, W, H)), (0, 0)); rgba = np.array(lienzo)
    small = np.array(Image.fromarray(rgba, "RGBA").resize(size, Image.LANCZOS)).astype(np.int32)
    small[..., 3] = np.where(small[..., 3] > 128, 255, 0)
    d = round(size[1] * bajar)
    if d: small = np.concatenate([np.zeros((d,) + small.shape[1:], small.dtype), small[:-d]])
    return small
def guarda(a, ruta, espejo=False):
    im = Image.fromarray(q15(a).astype(np.uint8), "RGBA")
    if espejo: im = im.transpose(Image.FLIP_LEFT_RIGHT)
    os.makedirs(os.path.dirname(ruta), exist_ok=True); im.save(ruta, optimize=True)
for size, base in [((256, 192), OUT), ((512, 384), OUT + "/hd")]:
    if os.path.exists(SRC + "defensa-fondo.jpg"):
        d = fondo("defensa-fondo.jpg", size); guarda(d, f"{base}/fondos/defensa.png"); guarda(d, f"{base}/fondos/fiscalia.png", True)
    if os.path.exists(SRC + "defensa-mesa.jpg"):                 # la del dueño (solo el borde, como en Phoenix)
        m = mueble("defensa-mesa.jpg", size, BAJA_MESA, ANCHO_MESA); guarda(m, f"{base}/muebles/defensa.png"); guarda(m, f"{base}/muebles/fiscalia.png", True)
    elif os.path.exists(SRC + "defensa-mesa-dibujada.png"):        # dibujada con herramientas/mesa_juzgado.py (solo el borde, como en Phoenix)
        m = np.array(Image.open(SRC + "defensa-mesa-dibujada.png").resize(size, Image.LANCZOS)).astype(np.int32); m[..., 3] = np.where(m[..., 3] > 128, 255, 0); guarda(m, f"{base}/muebles/defensa.png"); guarda(m, f"{base}/muebles/fiscalia.png", True)
    if os.path.exists(SRC + "estrado-fondo.jpg"): guarda(fondo("estrado-fondo.jpg", size), f"{base}/fondos/estrado.png")
    if os.path.exists(SRC + "estrado-mueble.jpg"): guarda(mueble("estrado-mueble.jpg", size, BAJA_ESTRADO), f"{base}/muebles/estrado.png")
# Jueza (fondo y mesa del dueño, 2026-12-12): solo a 256×192 (la versión HD está apagada)
if os.path.exists(SRC + "jueza-fondo.webp"):
    guarda(fondo("jueza-fondo.webp", (256, 192)), f"{OUT}/fondos/juez.png")
    guarda(mueble("jueza-mesa.webp", (256, 192)), f"{OUT}/muebles/juez.png")
print("listo:", OUT)
