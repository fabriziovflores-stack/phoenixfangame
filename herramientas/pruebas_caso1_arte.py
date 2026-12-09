"""Pruebas del Caso 1 con las ilustraciones del dueño (arte-original/pruebas-caso1/).
Hace los íconos del expediente (96×96, color de 15 bits como el resto) y las versiones «Ver en grande»
(1024×768 en .webp: tienen letras y detalles finos; el juego las muestra suavizadas).
Las que aún no tienen ilustración siguen saliendo de herramientas/pruebas_caso1.py (que llama a este al final).
Uso: python3 herramientas/pruebas_caso1_arte.py"""
import os
from PIL import Image
import numpy as np
A = "arte-original/pruebas-caso1/"; P = "assets/pruebas/"
def q(im): a = np.array(im.convert("RGBA")); a[..., :3] &= 0xF8; return Image.fromarray(a)
def grande(src, dst):
    im = Image.open(A + src).convert("RGB")
    im = im.resize((1024, 768), Image.LANCZOS) if abs(im.width / im.height - 4 / 3) < .02 else ajustar(im, 1024, 768, (20, 20, 26))
    im.save(P + dst, "WEBP", quality=90, method=6)
def ajustar(im, w, h, fondo):
    k = min(w / im.width, h / im.height); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    o = Image.new("RGB", (w, h), fondo); o.paste(im, ((w - im.width) // 2, (h - im.height) // 2)); return o
def icono(src, dst, recorte=None, fondo=(226, 222, 210)):
    im = Image.open(A + src).convert("RGB")
    if recorte: im = im.crop(recorte)
    q(ajustar(im, 96, 96, fondo)).save(P + dst)
def esta(f): return os.path.exists(A + f)

if esta("martillo.png"): icono("martillo.png", "martillo.png", (60, 380, 1200, 880), (204, 204, 204))
if esta("cinturon.png"): icono("cinturon.png", "cinturon.png", (0, 220, 1448, 900), (204, 204, 204))
if esta("cinturon-reverso.png"): grande("cinturon-reverso.png", "cinturon-grande.webp")
if esta("escena.png"):
    grande("escena.png", "escena-grande.webp"); icono("escena.png", "escena.png", (280, 380, 1448, 1086), (210, 214, 222))
if esta("fotochayo-1.png") and esta("fotochayo-2.png"):
    grande("fotochayo-1.png", "fotochayo-1.webp"); grande("fotochayo-2.png", "fotochayo-2.webp")
    i = Image.new("RGB", (96, 96), (210, 214, 222))
    for f, ang, pos in (("fotochayo-1.png", 6, (2, 4)), ("fotochayo-2.png", -5, (28, 36))):
        m = Image.open(A + f).convert("RGB").resize((60, 45), Image.LANCZOS)
        m2 = Image.new("RGB", (64, 49), (250, 250, 250)); m2.paste(m, (2, 2))
        m2 = m2.rotate(ang, expand=True, fillcolor=(210, 214, 222), resample=Image.BICUBIC); i.paste(m2, pos)
    q(i).save(P + "fotochayo.png")
print("ok")
