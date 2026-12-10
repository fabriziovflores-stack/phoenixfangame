"""Cinemática de apertura del Caso 3 (dibujos del dueño en arte-original/cine-caso3/).
Escribe assets/cine/caso3/ a 512 de ancho (.jpg), igual que la del Caso 1.
Uso: python3 herramientas/cine_caso3.py
"""
from PIL import Image
import os
SRC, OUT = "arte-original/cine-caso3/", "assets/cine/caso3/"
os.makedirs(OUT, exist_ok=True)
for n, s in [("01_Exterior_teatro.png", "teatro.jpg"), ("02_Tuyeta_dormida.png", "tuyeta.jpg"),
             ("03_Danza_de_Romio.png", "danza.jpg"), ("04_Beso_en_la_frente.png", "beso.jpg"),
             ("05_Daga_de_utileria.png", "daga.jpg"), ("06_Telon_y_aplausos.png", "telon.jpg"),
             ("07_Hallazgo_de_Romio.png", "hallazgo.jpg")]:
    im = Image.open(SRC + n).convert("RGB")
    im = im.resize((512, round(im.height * 512 / im.width)), Image.LANCZOS)
    im.save(OUT + s, quality=86, optimize=True)
    print(s, im.size)
