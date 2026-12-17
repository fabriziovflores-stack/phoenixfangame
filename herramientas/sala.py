"""Vista general del juzgado (capas del dueño en arte-original/sala/): se achican a 256×192 con color de 15 bits y se juntan en
tres capas: fondo (con la sala), mesa de la jueza, y lo de adelante (mesas, estrado y cuerdas). Entre medio el juego dibuja
a los personajes chiquitos (jueza detrás de su mesa; Justo, Penna y el testigo detrás de las suyas).
Uso: python3 herramientas/sala.py"""
import os
from PIL import Image
import numpy as np
SRC = "arte-original/sala/"
def capa(nombres, size):
    out = Image.new("RGBA", (1024, 768))
    for n in nombres: out.alpha_composite(Image.open(SRC + n).convert("RGBA"))
    a = np.array(out.resize(size, Image.LANCZOS)).astype(np.int32)
    a[..., 3] = np.where(a[..., 3] > 128, 255, 0); a[..., :3] &= 0xF8; a[a[..., 3] == 0] = 0
    return Image.fromarray(a.astype(np.uint8), "RGBA")
for size, base in [((256, 192), "assets/sala"), ((512, 384), "assets/hd/sala")]:
    os.makedirs(base, exist_ok=True)
    capa(["01_fondo.png"], size).save(f"{base}/fondo.png", optimize=True)
    capa(["02_mesa_jueza.png"], size).save(f"{base}/jueza.png", optimize=True)
    capa(["03_mesa_defensa.png", "04_mesa_fiscalia.png", "05_estrado_testigo.png", "06_cuerdas_izquierda.png", "07_cuerdas_derecha.png"], size).save(f"{base}/delante.png", optimize=True)
print("listo")
