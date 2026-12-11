"""Íconos del expediente del Caso 3 (96×96, color de 15 bits), recortados de la hoja del dueño
arte-original/caso3/pruebas.jpg (3 columnas: paramédico, programa, daga / cuchillo, cuaderno, libreto / traje).
Las fotos de Chayo todavía no tienen dibujo: se arma un ícono provisorio con dos fotos (cálida y azul).
v12: daga86 (= cuchillo, provisorio), grabadora, hoja12 y flash son dibujos provisorios hechos con código.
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
# --- v12 (provisorios) ---
Image.open(P + "cuchillo.png").save(P + "daga86.png")
# grabadora
i = Image.new("RGBA", (96, 96), (0, 0, 0, 0)); d = ImageDraw.Draw(i)
d.rounded_rectangle((22, 10, 74, 86), 8, fill=(40, 40, 48), outline=(12, 12, 16), width=2)
d.rectangle((30, 18, 66, 38), fill=(120, 180, 150)); d.text((33, 22), "21:58", fill=(20, 40, 30))
for k in range(5): d.line((30, 46 + k * 4, 66, 46 + k * 4), fill=(90, 90, 100), width=2)
d.ellipse((30, 68, 42, 80), fill=(200, 40, 40)); d.rectangle((48, 70, 66, 78), fill=(150, 150, 160))
q(i).save(P + "grabadora.png")
# hoja del 12 de junio (hoja suelta con agujeros de costura)
i = Image.new("RGBA", (96, 96), (0, 0, 0, 0)); d = ImageDraw.Draw(i)
d.polygon([(16, 8), (80, 6), (82, 88), (18, 90)], fill=(240, 232, 205), outline=(120, 100, 70))
for y in range(14, 86, 9): d.ellipse((20, y, 23, y + 3), fill=(90, 70, 50))
d.text((30, 10), "12/6", fill=(60, 40, 30))
for k in range(8): d.line((30, 24 + k * 8, 74 - (k % 3) * 6, 24 + k * 8), fill=(70, 70, 110), width=1)
q(i).save(P + "hoja12.png")
# foto del flash (Estrella al frente, pasillo al fondo con la bufanda morada)
i = Image.new("RGBA", (96, 96), (0, 0, 0, 0)); d = ImageDraw.Draw(i)
d.rectangle((8, 14, 88, 82), fill=(250, 250, 250)); d.rectangle((12, 18, 84, 70), fill=(70, 110, 80))
d.rectangle((54, 22, 76, 68), fill=(30, 28, 36)); d.rectangle((60, 32, 66, 60), fill=(40, 50, 110))
d.line((70, 30, 74, 58), fill=(150, 70, 170), width=3)
d.ellipse((20, 30, 44, 54), fill=(240, 220, 200)); d.rectangle((18, 52, 46, 70), fill=(110, 30, 50))
d.ellipse((24, 22, 40, 34), fill=(250, 250, 255)); d.text((14, 72), "22:03", fill=(40, 40, 40))
q(i).save(P + "flash.png")
print("ok")
