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

# --- Segunda tanda del dueño: cortes rápidos y tiras animadas sobre verde (como el chorro del Caso 1) ---
import numpy as np
for n, s in [("08_mascara.jpg", "mascara.jpg"), ("09_ojos.jpg", "ojos.jpg"), ("12_mano.jpg", "mano.jpg")]:
    im = Image.open(SRC + n).convert("RGB")
    im = im.resize((512, round(im.height * 512 / im.width)), Image.LANCZOS)
    im.save(OUT + s, quality=86, optimize=True)
    print(s, im.size)

def sin_verde(im):
    a = np.array(im.convert("RGB")).astype(int)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    verde = (g > 150) & (g > r + 60) & (g > b + 60)
    borde = (g > r + 25) & (g > b + 25) & ~verde
    alpha = np.where(verde, 0, 255); alpha = np.where(borde, 140, alpha)
    a[..., 1] = np.where(borde, np.maximum(r, b), g)
    return Image.fromarray(np.dstack([a, alpha]).astype(np.uint8), "RGBA")

def tira(cuadros, salida, alto):
    """Recorta todos los cuadros con la misma caja (unión) para que no salten, y los pone lado a lado."""
    cajas = [c.getbbox() for c in cuadros]
    u = (min(b[0] for b in cajas), min(b[1] for b in cajas), max(b[2] for b in cajas), max(b[3] for b in cajas))
    cs = [c.crop(u) for c in cuadros]
    w = round(cs[0].width * alto / cs[0].height)
    t = Image.new("RGBA", (w * len(cs), alto))
    for i, c in enumerate(cs): t.paste(c.resize((w, alto), Image.LANCZOS), (i * w, 0))
    t.save(OUT + salida, optimize=True); print(salida, t.size, "cuadro", (w, alto), "proporción", round(w / alto, 3))

# Velas: solo la llama (lo que está sobre la mecha), para ponerla encima de las velas de cada dibujo.
hoja = sin_verde(Image.open(SRC + "10_velas.jpg"))
llamas = []
for i in range(4):
    c = hoja.crop((i * 500, 0, (i + 1) * 500, 667))
    a = np.array(c); r, g, b, al = [a[..., k].astype(int) for k in range(4)]
    fuego = (al > 0) & (r > 200) & (r - b > 60)
    a[..., 3] = np.where(fuego, a[..., 3], 0); a[235:, :, 3] = 0           # bajo la mecha no va nada
    llamas.append(Image.fromarray(a, "RGBA"))
tira(llamas, "llama.png", 64)
# Mancha de sangre: crece (se queda en el último cuadro). Se aplasta al ponerla en el suelo.
hoja = sin_verde(Image.open(SRC + "11_mancha.jpg"))
tira([hoja.crop((i * 500, 0, (i + 1) * 500, 667)) for i in range(4)], "mancha.png", 120)
