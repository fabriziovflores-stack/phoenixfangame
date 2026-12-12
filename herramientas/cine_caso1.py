"""Cinemática de apertura del Caso 1 (dibujos del dueño en arte-original/cine-caso1/).
Escribe assets/cine/caso1/: fondos a 512 de ancho (.jpg) y tiras de animación sin fondo (.png, cuadros lado a lado).
Uso: python3 herramientas/cine_caso1.py
"""
from PIL import Image, ImageFilter
import numpy as np, os, json

SRC = "arte-original/cine-caso1/"
OUT = "assets/cine/caso1/"
os.makedirs(OUT, exist_ok=True)

def fondo(nombre, salida, caja=None, ancho=512, blur=0):
    im = Image.open(SRC + nombre).convert("RGB")
    if caja: im = im.crop(caja)
    alto = round(im.height * ancho / im.width)
    im = im.resize((ancho, alto), Image.LANCZOS)
    if blur: im = im.filter(ImageFilter.GaussianBlur(blur))
    im.save(OUT + salida, quality=86, optimize=True)
    print(salida, im.size)

for n, s in [("1-afuera.jpg", "afuera.jpg"), ("2-pasillo.jpg", "pasillo.jpg"), ("3-cafe.jpg", "cafe.jpg"),
             ("4-toro-banca.jpg", "toro.jpg"), ("5a-cara-risa.jpg", "cara1.jpg"), ("5b-cara-sorpresa.jpg", "cara2.jpg"),
             ("5c-cara-miedo.jpg", "cara3.jpg"), ("6-golpe-alto.jpg", "golpe.jpg"), ("8-bota.jpg", "bota.jpg")]:
    fondo(n, s)
# El suelo del camarín después del golpe: la bota sin amarrar, a ras de suelo (recorte de la toma 4)
fondo("4-toro-banca.jpg", "suelo.jpg", caja=(860, 645, 1448, 1086))

def sin_verde(im):
    a = np.array(im.convert("RGB")).astype(int)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    verde = (g > 150) & (g > r + 60) & (g > b + 60)
    borde = (g > r + 25) & (g > b + 25) & ~verde          # orilla verdosa: se baja el verde y se deja semitransparente
    alpha = np.where(verde, 0, 255)
    alpha = np.where(borde, 140, alpha)
    a[..., 1] = np.where(borde, np.maximum(r, b), g)
    out = np.dstack([a, alpha]).astype(np.uint8)
    return Image.fromarray(out, "RGBA")

def tira(nombre, salida, celdas, escala):
    """celdas = lista de cajas (x0,y0,x1,y1) en la hoja; se recortan con la misma caja (unión) para que no salten."""
    hoja = sin_verde(Image.open(SRC + nombre))
    cs = [hoja.crop(c) for c in celdas]
    cajas = [c.getbbox() for c in cs]
    u = (min(b[0] for b in cajas), min(b[1] for b in cajas), max(b[2] for b in cajas), max(b[3] for b in cajas))
    cs = [c.crop(u) for c in cs]
    w, h = round(cs[0].width * escala), round(cs[0].height * escala)
    t = Image.new("RGBA", (w * len(cs), h))
    for i, c in enumerate(cs): t.paste(c.resize((w, h), Image.LANCZOS), (i * w, 0))
    t.save(OUT + salida, optimize=True)
    print(salida, t.size, "cuadro", (w, h))

tira("3b-chorro.png", "chorro.png", [(i * 256, 0, (i + 1) * 256, 768) for i in range(4)], 0.6)
cw = 1774 / 4
tira("7b-taza-charco.jpg", "taza.png", [(round(i * cw), 0, round((i + 1) * cw), 443) for i in range(4)], 0.45)
tira("7b-taza-charco.jpg", "charco.png", [(round(i * cw), 443, round((i + 1) * cw), 887) for i in range(4)], 0.45)
