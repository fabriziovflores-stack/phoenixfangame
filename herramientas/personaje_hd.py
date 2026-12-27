"""Personaje HD (Trilogy): una carpeta con un GIF por gesto (1440x1080, fondo transparente)
-> assets-hd/personajes/<quien>/<gesto>.webp (tira de cuadros recortados) + <quien>.js (índice).
Separa solo cada cuadro en: quieto, parpadeo (cambian los ojos) o habla (cambia la boca).
Uso: python3 herramientas/personaje_hd.py <carpeta_gifs> <quien>"""
import sys, os, glob, json
from PIL import Image, ImageChops
SRC, QUIEN = sys.argv[1], sys.argv[2]
OUT = f"assets-hd/personajes/{QUIEN}"; os.makedirs(OUT, exist_ok=True)
indice = {}
for f in sorted(glob.glob(SRC + "/*.gif")):
    g = os.path.basename(f)[:-4]; im = Image.open(f)
    cuadros = []
    for i in range(im.n_frames):
        im.seek(i); cuadros.append((im.convert("RGBA"), im.info.get("duration", 100)))
    caja = None
    for c, _ in cuadros:
        b = c.getbbox(); caja = b if not caja else (min(caja[0],b[0]),min(caja[1],b[1]),max(caja[2],b[2]),max(caja[3],b[3]))
    base = cuadros[0][0]
    # cabeza: franja de arriba del personaje (los primeros ~40 % de su alto)
    alto = caja[3] - caja[1]; corte = caja[1] + int(alto * .22)
    lista = []
    for i, (c, ms) in enumerate(cuadros):
        d = ImageChops.difference(c, base).convert("L").point(lambda v: 255 if v > 40 else 0).getbbox()
        if not d or i == 0: tipo = "quieto"
        elif d[3] - d[1] > alto * .25 or d[2] - d[0] > 500: tipo = "accion"   # cambia el cuerpo
        elif (d[1] + d[3]) / 2 < corte: tipo = "parpadeo"
        else: tipo = "habla"
        lista.append({"tipo": tipo, "ms": ms})
    w, h = caja[2] - caja[0], caja[3] - caja[1]
    cols = max(1, min(len(cuadros), 16000 // w)); filas = -(-len(cuadros) // cols)
    tira = Image.new("RGBA", (w * cols, h * filas))
    for i, (c, _) in enumerate(cuadros): tira.paste(c.crop(caja), ((i % cols) * w, (i // cols) * h))
    tira.save(f"{OUT}/{g}.webp", quality=92, method=6)
    indice[g] = {"x": caja[0], "y": caja[1], "w": w, "h": h, "cols": cols, "cuadros": lista}
    print(g, len(cuadros), "cuadros:", " ".join(x["tipo"][0] for x in lista))
open(f"{OUT}/indice.js", "w").write(f"/* Generado por herramientas/personaje_hd.py */\nPERSONAJES_HD[{json.dumps(QUIEN)}]=" + json.dumps(indice, separators=(",", ":")) + ";\n")
