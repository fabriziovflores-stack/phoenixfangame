"""Caso 3 v4: ícono del plato de queque (96×96) y la planilla de lecturas en grande (256×192, para tocar con `senalar`).
Dibujos provisorios por código, color de 15 bits, letra Igiari. Uso: python3 herramientas/pruebas_caso3_v4.py"""
import numpy as np
from PIL import Image, ImageDraw, ImageFont
P = "assets/pruebas/"
def q(im): a = np.array(im.convert("RGBA")); a[..., :3] &= 0xF8; return Image.fromarray(a)
F = ImageFont.truetype("assets/fuentes/igiari/Igiari.ttf", 16)
# --- plato ---
i = Image.new("RGBA", (96, 96), (0, 0, 0, 0)); d = ImageDraw.Draw(i)
d.ellipse((6, 34, 90, 82), fill=(90, 80, 70)); d.ellipse((6, 30, 90, 78), fill=(238, 234, 224))
d.ellipse((18, 38, 78, 70), fill=(214, 208, 196))
d.polygon([(28, 52), (64, 40), (70, 56), (34, 66)], fill=(200, 150, 80))      # trozo de queque
d.polygon([(28, 52), (64, 40), (64, 36), (28, 47)], fill=(232, 190, 110))     # tapa
d.line([(30, 57), (67, 47)], fill=(120, 70, 30), width=3)                     # capa de manjar
q(i).save(P + "plato.png")
# --- planilla en grande ---
W, H = 256, 192
i = Image.new("RGB", (W, H), (40, 30, 26)); d = ImageDraw.Draw(i)
d.rectangle((10, 8, 246, 184), fill=(236, 226, 200)); d.rectangle((10, 8, 246, 184), outline=(120, 100, 70))
d.text((20, 12), "LECTURAS · ESCENA FINAL", font=F, fill=(60, 40, 30))
d.text((20, 28), "Septiembre", font=F, fill=(110, 80, 60))
filas = [("Tuyeta", "E. Fugaz", set(range(1, 31))),
         ("Romío", "T. Espina", set(range(1, 31)) - {9, 21, 30}),
         ("Romío", "R. Espina", {9, 21}),
         ("Romío", "T. Bambalina", {30})]
y0, alto = 46, 29
for k, (papel, quien, dias) in enumerate(filas):
    y = y0 + k * alto
    d.line([(14, y), (242, y)], fill=(170, 150, 120))
    d.text((18, y + 2), papel, font=F, fill=(90, 60, 40)); d.text((18, y + 14), quien, font=F, fill=(30, 30, 60))
    for dia in range(1, 31):
        x = 112 + (dia - 1) * 4.4
        if dia in dias: d.line([(x, y + 17), (x + 2, y + 26)], fill=(40, 40, 90), width=1)
    if len(dias) < 5:
        d.text((112, y + 1), "días " + " y ".join(str(n) for n in sorted(dias)) if len(dias) > 1 else "día %d" % min(dias), font=F, fill=(150, 40, 40))
d.line([(14, y0 + 4 * alto), (242, y0 + 4 * alto)], fill=(170, 150, 120))
d.text((20, 165), "Apuntador: P. Susurro", font=F, fill=(110, 80, 60))
q(i).save(P + "planilla-grande.png")
print("ok", y0, alto)
