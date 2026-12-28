"""Magnum HD: arte-original-hd/magnum/{Frente,Tribunal}/<gesto>/N.webp + clips.json (entrega del dueño)
-> arte-original-hd/magnum/listo/ (frames y clips con los nombres que pide personaje_hd.py; no se sube a git) y gestos.json
Uso: python3 herramientas/magnum_hd.py && python3 herramientas/personaje_hd.py arte-original-hd/magnum/listo arte-original-hd/magnum/gestos.json mentor
Dibujos: 0,1,2 = boca cerrada, a medias, abierta -> _c _m _a; 3,4,5 = lo mismo con los ojos cerrados -> _p _pm _pa; en protesto, 6 y 7 preparan el brazo."""
import glob, json, os
import numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
from scipy.ndimage import distance_transform_edt, label
A = "arte-original-hd/magnum/"; L = A + "listo/"; SUF = dict(enumerate(("c", "m", "a", "p", "pm", "pa")))
def limpia(im):                # fuera la basura casi transparente y las motas sueltas
    v = np.array(im); a = v[..., 3]; a[a < 40] = 0; q = a[400:560]; q[(q < 245) & (distance_transform_edt(q < 245) > 2.3)] = 0; e, _ = label(a > 0); k = np.bincount(e.ravel()); a[k[e] < 400] = 0; return Image.fromarray(v)
def nombre(vista, gesto, n):
    b = f"{vista.lower()}_{'normal' if gesto == 'reposo' else gesto}"
    return f"{b}{n - 5}_c" if n > 5 else f"{b}_{SUF[n]}"
def uno(p):
    v, g, f = p.split("/")[-3:]; limpia(Image.open(p).convert("RGBA")).save(f"{L}frames/{nombre(v, g, int(f[:-5]))}.png", compress_level=1)
# Partes de los clips originales que hacen de boca al hablar. Las pausas con la boca cerrada las pone el motor (comas y puntos)
# y el parpadeo al hablar también: cambia cada boca por la misma con los ojos cerrados.
HABLA = {"risa": "5:16 4:7 5:15", "suspiro": "4:7 5:8 4:6 3:18", "protesto": "2:8 1:6 0:8 1:5"}
BASE = {"risa": 5, "suspiro": 3}           # así se sostienen, según el LEEME
if __name__ == "__main__":
    os.makedirs(L + "frames", exist_ok=True); os.makedirs(L + "clips", exist_ok=True)
    with ProcessPoolExecutor(4) as ex: list(ex.map(uno, glob.glob(A + "*/*/*.webp")))
    import magnum_arreglos; magnum_arreglos.protesto(); magnum_arreglos.rulos()
    G = {"_lugar": [1.15, 0, -14], "_tribunal": [1.0, -87, 0], "_res": 2.8125, "_espera": [118, 198]}
    for v in ("Frente", "Tribunal"):
        for c in sorted(glob.glob(f"{A}{v}/*/clips.json")):
            g = c.split("/")[-2]; q = json.load(open(c))["clips"]; N = lambda n: nombre(v, g, int(n)); n = N(0)[:-2]
            sec = lambda t: " ".join(f"{N(p.split(':')[0])}:{p.split(':')[1]}" for p in t.split())
            json.dump({"frames": [{"id": N(x["id"]), "ticks": x["ticks"]} for x in q["protesto" if g == "protesto" else "hablar"]["seq"]]}, open(f"{L}clips/{n}.json", "w"))
            d = {"base": N(BASE.get(g, 0)), "habla": sec(HABLA.get(g, "1:5 2:8 1:5 0:9 1:5 2:9 1:6 0:12"))}
            d["parpadeo"] = N(3) + ":6"
            if g in BASE: d["final"] = N(0)          # al callar vuelve a su reposo («idle» del dueño): ojos abiertos y parpadeo
            if g == "protesto": d["entrada"] = "#0-3"
            G[n] = d
            if g == "reposo": G[v.lower() + "_relajado"] = {"clip": n, **d}      # «relajado» = el mismo reposo: su sonrisa ya viene ahí
    open(A + "gestos.json", "w").write("{\n" + ",\n".join(f" {json.dumps(k)}: {json.dumps(x)}" for k, x in G.items()) + "\n}\n")
