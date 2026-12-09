"""Dibujos «de cerca» (fuera del juzgado: sala de espera, investigación), como en Phoenix: el personaje un 30 % más grande.
Se hacen desde los cuadros HD originales (assets/hd/atlas, el doble de resolución) achicados con buen filtro y color de
15 bits, así los píxeles salen parejos (agrandar el dibujo chico los deformaba). Cada cuadro ya queda en su lugar de la
pantalla de 256×192: centrado en el personaje y con la cabeza a la altura de ALTURA (más chico = más alto).
Escribe una hoja por personaje en assets/cerca/<quien>.png y el índice assets/cerca/atlas.js.
Uso: python3 herramientas/cerca.py
"""
import os, json
from PIL import Image
import numpy as np

ESCALA = 1.3
# altura de la cabeza (y del borde de arriba del dibujo base en la pantalla de 256×192). Si el número no deja tapar
# el corte de la cintura con el borde de abajo, se baja lo justo. Bárbara es más alta que Chayo (pedido del dueño).
ALTURA = {"chayo": 40, "barbara": 12, "fiscal": 10, "ines": 20, "eduardo": 18, "testigo": 18,
          "malva": 30, "tadeo": 28, "aurelio": 30, "rocky": 32, "tomas": 40, "zoila": 42, "jueza": 50}
ANCHO_MAX = 4096
s = open("assets/hd/atlas.js").read(); HD = json.loads(s[s.index("{"):s.rindex("}") + 1])
os.makedirs("assets/cerca", exist_ok=True)
indice = {}
for quien, cuadros in sorted(HD.items()):
    base = Image.open(f"assets/personajes/{quien}/" + ("frente_base.png" if os.path.exists(f"assets/personajes/{quien}/frente_base.png") else "base.png")).convert("RGBA")
    bx0, top, bx1, bot = base.getbbox()
    cx = (bx0 + bx1) / 2                                     # se agranda alrededor del centro del personaje
    y_cab = max(ALTURA.get(quien, 20), round(192 - (bot - top) * ESCALA))   # el corte de la cintura nunca queda a la vista
    dy = y_cab - top * ESCALA
    hoja_src = Image.open(f"assets/hd/atlas/{quien}.png").convert("RGBA")
    W, H = round(256 * ESCALA), round(192 * ESCALA)
    lista = []
    for k, (x, y, w, h, ox, oy) in cuadros.items():
        grande = Image.new("RGBA", (512, 384)); grande.paste(hoja_src.crop((x, y, x + w, y + h)), (ox, oy))
        a = np.array(grande.resize((W, H), Image.LANCZOS)).astype(np.int32)
        a = np.clip(a, 0, 255)
        vis = a[..., 3] > 140
        a[..., :3] &= 0xF8; a[..., 3] = np.where(vis, 255, 0); a[~vis] = 0
        sp = Image.fromarray(a.astype(np.uint8), "RGBA")
        pant = Image.new("RGBA", (256, 192))
        pant.alpha_composite(sp, (0, 0)) if False else pant.paste(sp, (round(cx - cx * ESCALA), round(dy)), sp)
        bb = pant.getbbox() or (0, 0, 1, 1)
        lista.append((k, pant.crop(bb), bb[0], bb[1]))
    lista.sort(key=lambda c: -c[1].height)
    x = y = alto = 0; pos = {}
    for k, im, ox, oy in lista:
        if x + im.width > ANCHO_MAX: x = 0; y += alto + 1; alto = 0
        pos[k] = (x, y, im.width, im.height, ox, oy); x += im.width + 1; alto = max(alto, im.height)
    hoja = Image.new("RGBA", (max(p[0] + p[2] for p in pos.values()), max(p[1] + p[3] for p in pos.values())))
    for k, im, ox, oy in lista: hoja.paste(im, pos[k][:2])
    hoja.save(f"assets/cerca/{quien}.png", optimize=True)
    indice[quien] = pos
    print(quien, len(pos), "cuadros, cabeza en y =", y_cab, hoja.size)
with open("assets/cerca/atlas.js", "w") as f:
    f.write("/* Generado por herramientas/cerca.py: dibujos de cerca (fuera del juzgado), uno por cuadro.\n"
            "   [x, y, ancho, alto, x_en_pantalla, y_en_pantalla] — la pantalla mide 256×192. */\n")
    f.write("const CERCA_ATLAS = " + json.dumps(indice, separators=(",", ":")) + ";\n")
