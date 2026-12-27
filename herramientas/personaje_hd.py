"""Personaje HD: carpeta con frames/NNN.png (512x384) y clips/<gesto>.json (secuencia en ticks de 60/s)
-> assets-hd/personajes/<quien>/hoja.webp (todos los cuadros, recortados) + indice.js.
Cada gesto se reparte en: entrada (movimiento del cuerpo, se ve una vez), quieto (con parpadeo) y habla (bocas).
Uso: python3 herramientas/personaje_hd.py <carpeta> <quien>"""
import sys, os, glob, json
from PIL import Image, ImageChops
SRC, QUIEN = sys.argv[1], sys.argv[2]
OUT = f"assets-hd/personajes/{QUIEN}"; os.makedirs(OUT, exist_ok=True)
for f in glob.glob(OUT + "/*.webp"): os.remove(f)
MS = 1000 / 60
CARA = int(os.environ.get("CARA", 83))   # alto (desde la coronilla) que separa ojos de boca; Justo = 83
img = {}
def cuadro(i):
    if i not in img: img[i] = Image.open(f"{SRC}/frames/{i:03d}.png").convert("RGBA")
    return img[i]
def tipo(i, base):
    if i == base: return "quieto"
    m = ImageChops.difference(cuadro(i), cuadro(base)).convert("L").point(lambda v: 255 if v > 40 else 0)
    d = m.getbbox()
    if not d: return "quieto"
    if os.environ.get("VER"): print("   ", i, "vs", base, d)
    if d[3] - d[1] > 75 or d[2] - d[0] > 90: return "accion"      # cambia el cuerpo
    top = cuadro(base).getbbox()[1]
    boca = m.crop((0, top + CARA, 512, 384)).getbbox()  # de la boca hacia abajo
    return "habla" if boca else "parpadeo"
gestos = {}
for cf in sorted(glob.glob(SRC + "/clips/*.json")):
    g = os.path.basename(cf)[:-5].lower(); seq = [(f.get("id", int(os.path.basename(f.get("archivo", "0"))[:-4] or 0)), f["ticks"]) for f in json.load(open(cf))["frames"]]
    tot = {}
    for i, t in seq: tot[i] = tot.get(i, 0) + t
    base = max(tot, key=tot.get)                        # el cuadro donde más rato se queda = su pose de reposo
    k = next(n for n, (i, _) in enumerate(seq) if i == base)
    entrada = [[i, round(t * MS)] for i, t in seq[:k]]
    resto = seq[k:]
    tipos = {i: tipo(i, base) for i, _ in resto}
    quieto = [[i, round(t * MS)] for i, t in resto if tipos[i] in ("quieto", "parpadeo")]
    habla = [[i, round(t * MS)] for i, t in resto if tipos[i] in ("quieto", "habla")]
    # una vez en reposo, cortar lo que viene después de un nuevo movimiento (el clip de muestra vuelve al inicio)
    if any(tipos[i] == "accion" for i, _ in resto):
        corte = next(n for n, (i, _) in enumerate(resto) if tipos[i] == "accion")
        tramo = resto[:corte]
        quieto = [[i, round(t * MS)] for i, t in tramo if tipos[i] in ("quieto", "parpadeo")] or [[base, 1000]]
        hab = [[i, round(t * MS)] for i, t in resto if tipos[i] == "habla"]
        habla = [x for p in hab for x in ([base, 90], p)] if hab else []
    if not any(tipos.get(i) == "habla" for i, _ in habla): habla = []
    gestos[g] = {"base": base, "entrada": entrada, "quieto": quieto, "habla": habla}
    print(f"{g:14} reposo {base:3}  entrada {[i for i,_ in entrada]}  parpadeo {sorted({i for i,_ in quieto if i!=base})}  habla {sorted({i for i,_ in habla if i!=base})}")
# hoja con todos los cuadros usados, recortados a lo que se ve
usados = sorted({i for g in gestos.values() for k in ("entrada", "quieto", "habla") for i, _ in g[k]} | {g["base"] for g in gestos.values()})
W = 4096; x = y = fila = 0; rect = {}
for i in usados:
    b = cuadro(i).getbbox(); w, h = b[2] - b[0], b[3] - b[1]
    if x + w > W: x = 0; y += fila + 2; fila = 0
    rect[i] = [x, y, w, h, b[0], b[1]]; x += w + 2; fila = max(fila, h)
hoja = Image.new("RGBA", (W, y + fila))
for i in usados: hoja.paste(cuadro(i).crop(cuadro(i).getbbox()), tuple(rect[i][:2]))
hoja.save(f"{OUT}/hoja.webp", lossless=True, method=6)
open(f"{OUT}/indice.js", "w").write("/* Generado por herramientas/personaje_hd.py */\nPERSONAJES_HD[" + json.dumps(QUIEN) + "]="
    + json.dumps({"lienzo": [512, 384], "cuadros": rect, "gestos": gestos}, separators=(",", ":")) + ";\n")
print(len(usados), "cuadros, hoja", hoja.size)
