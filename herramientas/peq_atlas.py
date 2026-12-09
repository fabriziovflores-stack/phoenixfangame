"""Junta los cuadros chicos de cada personaje (assets/personajes/<quien>/*.png, 256×192) en UNA hoja por personaje
(assets/personajes/atlas/<quien>.png) + índice assets/personajes/atlas.js (PEQ_ATLAS). Así el juego publicado tiene
~25 archivos de personajes en vez de ~340 (tope de 512 archivos). Las caras chicas (face.png) siguen sueltas.
Cada cuadro se recorta a lo que tiene dibujo: [x, y, ancho, alto, x_en_pantalla, y_en_pantalla].
Correr cada vez que cambie un cuadro chico: python3 herramientas/peq_atlas.py"""
import glob, json, os
from PIL import Image
ANCHO = 2048
os.makedirs("assets/personajes/atlas", exist_ok=True)
indice = {}
for d in sorted(glob.glob("assets/personajes/*/")):
    quien = os.path.basename(d.rstrip("/"))
    if quien == "atlas": continue
    cuadros = []
    for f in sorted(glob.glob(d + "*.png")):
        k = os.path.splitext(os.path.basename(f))[0]
        if k == "face": continue
        im = Image.open(f).convert("RGBA"); caja = im.getbbox() or (0, 0, 1, 1)
        cuadros.append((k, im.crop(caja), caja))
    cuadros.sort(key=lambda c: -c[1].height)
    x = y = alto_fila = 0; pos = {}
    for k, im, caja in cuadros:
        if x + im.width > ANCHO: x, y, alto_fila = 0, y + alto_fila + 1, 0
        pos[k] = (x, y); x += im.width + 1; alto_fila = max(alto_fila, im.height)
    hoja = Image.new("RGBA", (ANCHO, y + alto_fila))
    indice[quien] = {}
    for k, im, caja in cuadros:
        px, py = pos[k]; hoja.paste(im, (px, py))
        indice[quien][k] = [px, py, im.width, im.height, caja[0], caja[1]]
    hoja = hoja.crop((0, 0, max(p[0] + c[1].width for c, p in zip(cuadros, [pos[c[0]] for c in cuadros])), hoja.height))
    hoja.save(f"assets/personajes/atlas/{quien}.png", optimize=True)
    print(quien, len(cuadros), hoja.size)
with open("assets/personajes/atlas.js", "w") as f:
    f.write("/* Generado por herramientas/peq_atlas.py: cuadros chicos, una hoja por personaje.\n"
            "   [x, y, ancho, alto, x_en_pantalla, y_en_pantalla] — la pantalla mide 256×192. */\n")
    f.write("const PEQ_ATLAS = " + json.dumps(indice, separators=(",", ":")) + ";\n")
