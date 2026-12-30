"""Remi Colt al motor HD: visores/remi/ (ya con los colores y la luz del elenco, remi_estilo.py) -> hoja del juego
Uso: python3 herramientas/remi_hd.py <carpeta de trabajo>
Nombres: _c dibujo en reposo (el que marca remi.json), _m y _a bocas, _p _pm _pa lo mismo con los ojos cerrados. dibujando_1.. = la mano sobre el papel.
Los tiempos son los de remi.json y los del visor del dueño (la boca cambia cada 105 ms)."""
import sys, os, json, subprocess
from PIL import Image
from remi_ojos import achica      # ojos más chicos, elegidos por el dueño
A, V, T = "arte-original-hd/remi/", "visores/remi/", sys.argv[1]; W = 896
R = json.load(open(A + "remi.json")); GE = {g["nombre"]: g for g in R["gestos"]}
C = {"01_Neutral": "normal", "02_Pensativa": "pensativa", "03_Entusiasmada": "entusiasmada", "04_Burlona": "burlona", "05_Sorprendida": "sorprendida", "06_Enfadada": "enfadada", "07_Decepcionada": "decepcionada", "08_Inspirada": "inspirada",
     "09_Orgullosa": "orgullosa", "10_Dibujando": "dibujando", "11_Senalando": "senalando", "12_Susurrando": "susurrando", "13_Complice": "complice", "14_Tension": "tension", "15_Impaciente": "impaciente"}
abre = lambda f: Image.open(V + f + ".webp").convert("RGBA")
celda = lambda im, i: im.crop((W * i, 0, W * (i + 1), im.height))
def sobre(b, *l):
    b = b.copy()
    for x in l: b.alpha_composite(x)
    return b
for d in ("frames", "clips"): os.makedirs(f"{T}/{d}", exist_ok=True)
guarda = lambda n, im: achica(im, n).save(f"{T}/frames/{n}.png", compress_level=1)
tk = lambda ms: f"{ms * 60 / 1000:g}"
G = {"_lugar": [1.0257, 74.2, 0], "_res": 2.6667, "_espera": [147, 201], "_listo": True}      # encuadre de su guía: 385x440 desde [162,0] en 723x429
ORDEN = "m a m c a m a c m a m c"                      # el mismo orden del visor, empezando por la primera boca
for d in R["dialogo"]:
    t = d["tira"][:-4]; g = C[t]; r = d["reposo"]; im = abre(t); m, a = (1, 0) if r == 2 and g not in ("sorprendida", "susurrando") else (0, 1) if r == 2 else (2, 1)
    b = {"c": celda(im, r), "m": celda(im, m), "a": celda(im, a)}
    if d["parpadeo"]: p = abre(d["capas"] + "Parpadeo"); b.update({"p" + k.replace("c", ""): sobre(x, p) for k, x in list(b.items())})
    for k, x in b.items(): guarda(f"{g}_{k}", x)
    G[g] = {"base": g + "_c", "habla": " ".join(f"{g}_{k}:{tk(105)}" for k in ORDEN.split()), **({"parpadeo": f"{g}_p:{tk(105)}"} if d["parpadeo"] else {})}
# dibujando: callada, la mano sigue sobre el papel (ciclo de su guía, con sus tiempos); al hablar, mano y boca como en el visor
bo = abre("Gestos/Boceto"); boca = {k: abre("Capas/10_Dibujando/Boca_" + k.upper().replace("M", "B")) for k in "am"}
for i in range(10): guarda("dibujando_c" if not i else f"dibujando_{i}", celda(bo, i))
q = lambda n: "dibujando_c" if n in (0, "0") else f"dibujando_{n}"
habla = [(1, "m"), (0, "a"), (2, "m"), (3, ""), (4, "a"), (3, "m"), (0, "a"), (0, ""), (1, "m"), (2, "a"), (3, "m"), (0, "")]
for i, k in set(habla):
    if k: guarda(f"dibujando_{i or ''}{k}", sobre(celda(bo, i), boca[k]))
c, ms = GE["Boceto"]["cuadros"], GE["Boceto"]["ms"]
G["dibujando"] = {"base": "dibujando_c", "quieto": " ".join(f"{q(x)}:{tk(y)}" for x, y in zip(c[:10], ms[:10])), "habla": " ".join(f"{q(f'{i or str()}{k}' or 0)}:{tk(105)}" for i, k in habla)}
for g, i in (("atenta", 6), ("sospecha", 7), ("satisfecha", 8)): G[g] = {"clip": "dibujando", "base": f"dibujando_{i}"}
# escuchando (sin boca), escondida tras la libreta, sobresalto y reverencia
es = abre("Gestos/Escucha")
for g, i in (("reojo", 1), ("incredula", 2), ("preocupada", 3)): guarda(f"normal_{i}", celda(es, i)); G[g] = {"clip": "normal", "base": f"normal_{i}"}
def gesto(n, x, base, extra={}):
    e = GE[n]; im = abre("Gestos/" + n)
    for i in set(e["cuadros"]): guarda(f"{x}_c" if not i else f"{x}s_{i}", celda(im, i))
    return " ".join(f"{x}_c:{tk(y)}" if not i else f"{x}s_{i}:{tk(y)}" for i, y in zip(e["cuadros"], e["ms"]))
G["escondida"] = {"base": "escondida_c", "quieto": gesto("Escondida", "escondida", 0)}
G["reverencia"] = {"base": "reverencia_c", "entrada": gesto("Disculpa", "reverencia", 0)}
s = gesto("Sobresalto", "salto", 0).split(); G["sobresalto"] = {**G["sorprendida"], "clip": "sorprendida", "entrada": " ".join(s[:2])}      # termina en la pose 05, que ya tiene boca
os.remove(f"{T}/frames/salto" + "s_2.png")
for g in G:
    if g[0] != "_" and "clip" not in G[g]: json.dump({"frames": [{"id": G[g]["base"], "ticks": 1}]}, open(f"{T}/clips/{g}.json", "w"))
json.dump(G, open(A + "gestos.json", "w"), ensure_ascii=False, indent=1)
subprocess.run([sys.executable, "herramientas/personaje_hd.py", T, A + "gestos.json", "remi"], check=True)
