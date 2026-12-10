"""Íconos del expediente del Caso 3 (96×96, color de 15 bits), recortados de la hoja del dueño
arte-original/caso3/pruebas.jpg (3 columnas: paramédico, programa, daga / cuchillo, cuaderno, libreto / traje).
Las fotos de Chayo todavía no tienen dibujo: se arma un ícono provisorio con dos fotos (cálida y azul).
Uso: python3 herramientas/pruebas_caso3.py"""
import numpy as np
from PIL import Image, ImageDraw
P = "assets/pruebas/"
def q(im): a = np.array(im.convert("RGBA")); a[..., :3] &= 0xF8; return Image.fromarray(a)
H = Image.open("arte-original/caso3/pruebas.jpg").convert("RGB"); W = H.width / 3; A = H.height / 3
nombres = ["paramedico", "programa", "daga", "cuchillo", "cuaderno", "libreto", "traje"]
for k, n in enumerate(nombres):
    x0, y0 = (k % 3) * W, (k // 3) * A
    c = H.crop((round(x0 + 14), round(y0 + 14), round(x0 + W - 14), round(y0 + A - 14)))
    q(c.resize((96, 96), Image.LANCZOS)).save(P + n + ".png")
# fotos de Chayo (provisorio)
i = Image.new("RGB", (96, 96), (226, 222, 210)); d = ImageDraw.Draw(i)
def foto(x, y, cielo, fig):
    d.rectangle((x, y, x + 52, y + 40), fill=(250, 250, 250)); d.rectangle((x + 3, y + 3, x + 49, y + 31), fill=cielo)
    d.rectangle((x + 22, y + 10, x + 30, y + 31), fill=fig); d.ellipse((x + 22, y + 5, x + 30, y + 13), fill=fig)
foto(6, 8, (150, 90, 70), (40, 40, 90)); foto(38, 46, (40, 70, 140), (30, 30, 70))
d.rectangle((60 + 4, 54, 60 + 12, 59), fill=(240, 240, 240))  # máscara blanca
q(i).save(P + "fotos3.png")
print("ok")
