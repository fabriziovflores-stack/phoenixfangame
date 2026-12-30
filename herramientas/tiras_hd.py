"""Policía, Vera March, Milo Hertz y la Oficial: arte-original-hd/<quien>/{Tiras,Capas,poses.json} (entrega del dueño, 896x1024, tres cuadros por pose) -> hoja del juego
Uso: python3 herramientas/tiras_hd.py <policia|vera|milo|oficial> <carpeta de trabajo>
Cada tira: base, Boca_A (abierta), Boca_B (a medias). _c = el cuadro que poses.json marca de reposo, _m y _a las otras dos bocas, _p _pm _pa lo mismo con los ojos cerrados.
Los tiempos de boca, parpadeo y gestos son los de poses.json (milisegundos). Sirve de modelo si llega otro personaje en este formato."""
import sys, os, json, subprocess
import numpy as np, scipy.ndimage as nd
from PIL import Image
QUIEN, T = sys.argv[1:3]; A = f"arte-original-hd/{QUIEN}/"; W = 896; R = json.load(open(A + "poses.json"))
N = {"policia": "firme alza saludo entusiasmo cabizbajo nervioso suplica presumido", "vera": "firme cuenta acusacion sorpresa contrarreloj frustracion", "milo": "firme alza saludo entusiasmo cabizbajo nervioso suplica presumido", "oficial": "serenidad burla saludo carcajada sorpresa acusacion quiebre derrota gorra"}[QUIEN].split()
# espera = ojos abiertos antes del primer parpadeo y entre los siguientes, según la animación «Firme» (policía) y «Muestra» (testigos)
ESPERA = {"policia": [48, 148], "vera": [47, 211], "milo": [151, 354], "oficial": [38, 119]}[QUIEN]
def abre(f):
    im = Image.open(A + f).convert("RGBA")
    if QUIEN != "policia": return im
    # el uniforme del policía viene morado: azul marino, como en su primera entrega (blancos, piel, cuero y dorado quedan igual); fuera los puntitos casi invisibles del recorte
    v = np.asarray(im).astype(np.float32); r, g, b = v[..., 0], v[..., 1], v[..., 2]; t = lambda x: np.clip(x, 0, 1); w = (t((b - r - 3) / 9) * t((150 - .3 * r - .59 * g - .11 * b) / 40))[..., None]
    v[..., :3] = v[..., :3] * (1 - w) + v[..., :3] * np.array((.84, 1, 1.08), np.float32) * w; v[v[..., 3] < 8] = 0; return Image.fromarray(v.clip(0, 255).round().astype(np.uint8))
for d in ("frames", "clips"): os.makedirs(f"{T}/{d}", exist_ok=True)
tk = lambda ms: f"{round(ms * 60 / 1000, 2):g}"; F = {}
AN = {a["nombre"]: a["pasos"] for a in R["animaciones"]}
def boca_de(i):
    """la conversación más larga de esa pose en las animaciones del dueño: desde la primera boca que cambia hasta la última (sin parpadeos). Sin una propia, la de la pose firme"""
    mejor = []
    for nombre, pasos in AN.items():
        if nombre == "Muestra": continue
        r = R["poses"][i]["reposo"]; t = [p for p in pasos if p["pose"] == i and p["cuadro"] != 3 and p["ms"] <= ({3: 350, 5: 250}.get(i, 200) if QUIEN == "oficial" else 200)]; k = [n for n, p in enumerate(t) if p["cuadro"] != r]      # la carcajada y el grito son más lentos, no son pausas
        t = t[k[0]:k[-1] + 1] if k else []
        if len(t) > len(mejor): mejor = t
    return mejor if len(mejor) > (2 if QUIEN == "oficial" else 3) else None
G = {"_lugar": [.7 if QUIEN in ("oficial", "policia", "milo") else .675, 0, 0], "_res": 1.75, "_espera": ESPERA}
for i, (g, p) in enumerate(zip(N, R["poses"])):
    im = abre(p["tira"].rsplit(".", 1)[0] + ".webp"); c = [im.crop((W * k, 0, W * (k + 1), im.height)) for k in range(3)]; r = p["reposo"]
    L = dict(enumerate(R["orden"])) if "orden" in R else {0: "c", 1: "a", 2: "m"} if r == 0 else {2: "c", 1: "a", 0: "m"}; F[i] = {k: f"{g}_{x}" for k, x in L.items()}
    b = {x: c[k] for k, x in L.items()}
    if p["parpadeo"]:
        if "orden" in R:      # el parpadeo llega como dibujo entero: se usa solo donde cambia (los ojos)
            e = abre(p["parpadeo"]); d = np.abs(np.asarray(e).astype(int) - np.asarray(b["c"])).max(-1) > 6; ojo = Image.fromarray(np.where(nd.binary_dilation(nd.binary_opening(d) , iterations=5)[..., None], np.asarray(e), 0).astype(np.uint8))
        else: ojo = abre(p["capas"] + "Parpadeo.webp")
        for x, z in list(b.items()): z = z.copy(); z.alpha_composite(ojo); b["p" + x.replace("c", "")] = z
    for x, z in b.items(): z.save(f"{T}/frames/{g}_{x}.png", compress_level=1)
    habla = boca_de(i) or boca_de(0); cierra = {"cuadro": r, "ms": 120}
    ms_p = next((s["ms"] for a in AN.values() for s in a if s["pose"] == i and s["cuadro"] == 3), 100)
    G[g] = {"base": g + "_c", "habla": " ".join(f"{F[i][s['cuadro']]}:{tk(s['ms'])}" for s in habla + ([cierra] if habla[-1]["cuadro"] != r else [])), **({"parpadeo": f"{g}_p:{tk(ms_p)}"} if p["parpadeo"] else {})}
    json.dump({"frames": [{"id": g + "_c", "ticks": 1}]}, open(f"{T}/clips/{g}.json", "w"))
if QUIEN == "policia":      # cómo llega a cada gesto (los «gestos» de su guía)
    G["saludo"]["entrada"] = f"alza_c:{tk(90)}"; G["nervioso"]["entrada"] = f"cabizbajo_c:{tk(320)}"; G["suplica"]["entrada"] = f"nervioso_c:{tk(380)}"
if QUIEN == "oficial":      # se saca la gorra (un dibujo de paso, los mismos 270 ms de antes) y queda un momento callada; la carcajada parte de la burla
    G["derrota"]["entrada"] = f"gorra_c:{tk(270)} derrota_c:{tk(410)}"; G["carcajada"]["entrada"] = f"burla_c:{tk(370)} carcajada_c:{tk(160)}"
open(A + "gestos.json", "w").write("{\n" + ",\n".join(f" {json.dumps(k)}: {json.dumps(x, ensure_ascii=False)}" for k, x in G.items()) + "\n}\n")
subprocess.run([sys.executable, "herramientas/personaje_hd.py", T, A + "gestos.json", QUIEN], check=True)
