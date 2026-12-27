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
# Ajustes a mano por gesto (opcional): <carpeta>/../ajustes.json o AJUSTES=ruta
#   {"gesto": {"bucle": true}}  = estando quieto repite el clip completo (risa, soberbia...)
#   {"gesto": {"reposo": id}}   = pose donde se queda
#   {"gesto": {"habla": [ids], "parpadeo": [ids]}} = bocas y parpadeos de esa pose, a mano
#   {"gesto": {"entrada_completa": true}} = al ponerse, se ve el clip entero y queda en su último cuadro
AJ = {}
for ruta in [os.environ.get("AJUSTES", ""), SRC + "/../ajustes.json"]:
    if ruta and os.path.exists(ruta): AJ = json.load(open(ruta)); break
clips = {}
for cf in sorted(glob.glob(SRC + "/clips/*.json")):
    g = os.path.basename(cf)[:-5].lower()
    clips[g] = [(f.get("id", int(os.path.basename(f.get("archivo", "0"))[:-4] or 0)), f["ticks"]) for f in json.load(open(cf))["frames"]]
# 1) caras: para cada pose, qué cuadros son solo parpadeo o solo boca (se juntan de todos los clips)
caras = {}
for seq in clips.values():
    for n in range(1, len(seq)):
        a, b = seq[n - 1][0], seq[n][0]
        for p, v in ((a, b), (b, a)):
            if p != v:
                t = tipo(v, p)
                if t in ("parpadeo", "habla"): caras.setdefault(p, {"parpadeo": [], "habla": []})[t].append(v)
def variantes(p, t):   # también las caras de las caras (0 -> 48 -> 1), clasificadas contra la pose p
    vistos, cola, out = {p}, [p], []
    while cola:
        q = cola.pop(0)
        for v in caras.get(q, {}).get("parpadeo", []) + caras.get(q, {}).get("habla", []):
            if v not in vistos:
                vistos.add(v); cola.append(v)
                if tipo(v, p) == t: out.append(v)
    return out
def cuerpo(seq):   # la secuencia sin los cambios de cara: solo los movimientos del cuerpo
    out = []
    for i, t in seq:
        if out and (i == out[-1][0] or i in variantes(out[-1][0], "parpadeo") + variantes(out[-1][0], "habla")):
            out[-1][1] += t
        else: out.append([i, t])
    return out
gestos = {}
for g, seq in clips.items():
    aj = AJ.get(g, {}); cu = cuerpo(seq)
    if aj.get("entrada_completa"): base = seq[-1][0]
    elif aj.get("reposo") is not None: base = aj["reposo"]
    elif len(cu) > 1 and cu[0][0] == cu[-1][0]:            # el clip vuelve al inicio: es una muestra en bucle
        tot = {}
        for i, t in seq: tot[i] = tot.get(i, 0) + t
        base = max(tot, key=tot.get)
    else: base = seq[-1][0]                                # el clip termina en otra pose: ahí se queda
    if aj.get("entrada_completa"): entrada = [[i, round(t * MS)] for i, t in seq[:-1]]
    else:
        grupo = lambda i: i == base or base in variantes(i, "parpadeo") + variantes(i, "habla")
        k = next((n for n, (i, _) in enumerate(cu) if grupo(i)), len(cu) - 1)
        entrada = [[i, round(t * MS)] for i, t in cu[:k]]
    if aj.get("bucle"):
        quieto = [[i, round(t * MS)] for i, t in seq]
    else:
        pb = aj.get("parpadeo", variantes(base, "parpadeo"))
        quieto = [[base, 2500]] + ([[pb[0], 70], [pb[-1], 90], [pb[0], 70]] if pb else [])
    habla = aj.get("habla", variantes(base, "habla"))   # bocas: avanzan una por cada letra que suena
    gestos[g] = {"base": base, "entrada": entrada, "quieto": quieto, "habla": habla}
    print(f"{g:14} reposo {base:3}  entrada {[i for i,_ in entrada]}  parpadeo {aj.get('parpadeo', variantes(base,'parpadeo'))}  habla {habla}{'  (bucle)' if aj.get('bucle') else ''}")
# hoja con todos los cuadros usados, recortados a lo que se ve
usados = sorted({i for g in gestos.values() for k in ("entrada", "quieto") for i, _ in g[k]} | {i for g in gestos.values() for i in g["habla"]} | {g["base"] for g in gestos.values()})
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
