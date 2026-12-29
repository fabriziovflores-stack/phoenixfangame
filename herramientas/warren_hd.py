"""Warren Peeker HD: arte-original-hd/warren/<pose>/{Base,Boca_A,Boca_B,Parpadeo}.webp (entrega del dueño, 960x1024, por capas) -> hoja del juego
Uso: python3 herramientas/warren_hd.py <carpeta de trabajo>
Nombres: _c dibujo principal, _m y _a bocas, _p _pm _pa lo mismo con los ojos cerrados. botones_1.. y revelacion_1.. = los botones volando (quiebre)."""
import sys, os, json, subprocess
import numpy as np
from PIL import Image
import scipy.ndimage as nd
from piel_comun import empareja
A = "arte-original-hd/warren/"; T = sys.argv[1]
C = {"normal": "01_Idle", "testimonio": "02_Testimonio", "nervioso": "03_Nervioso", "incomodo": "04_Incomodo", "irritado": "05_Irritado", "impacto": "06_Impacto", "furioso": "07_Furioso", "desesperado": "08_Desesperado",
     "tension": "09_Tension", "botones": "10_Botones", "revelacion": "11_Revelacion", "silencio": "12_Silencio", "panico": "13_Ocultamiento", "derrotado": "14_Derrotado"}
capa = lambda g, n: Image.open(f"{A}{C[g]}/{n}.webp").convert("RGBA")
tiene = lambda g, n: os.path.exists(f"{A}{C[g]}/{n}.webp")
def sobre(b, *l):
    b = b.copy()
    for x in l: b.alpha_composite(x)
    return b
def boca(g, n):                                          # ni fuera de la silueta ni sobre su borde la boca pinta nada (dejaba puntitos blancos)
    v = np.array(capa(g, n)); al = np.asarray(capa(g, "Base"))[..., 3]
    borde = nd.gaussian_filter(nd.binary_dilation(al < 200, iterations=5).astype(np.float32), 1); v[..., 3] = (v[..., 3] * (1 - borde)).round(); return Image.fromarray(v)
# zonas donde la mandíbula no se mueve: queda la del dibujo de base (la boca la dejaba cortada)
QUIJADA = {("desesperado", "a"): [(440, 335, 466, 380), (521, 335, 545, 380), (440, 365, 545, 380)],
    ("silencio", "a"): [(430, 360, 457, 405), (532, 360, 550, 405), (430, 387, 550, 405)],
    **{("revelacion", k): [(418, 325, 439, 380), (418, 351, 453, 380), (516, 325, 534, 380), (506, 353, 534, 380), (418, 360, 534, 380)] for k in "ma"}}
def limpia(g, k, im, base):
    v = np.asarray(im).astype(np.float32).copy(); b = np.asarray(base).astype(np.float32); m = np.zeros(v.shape[:2], np.float32)
    for z in QUIJADA.get((g, k), []): m[z[1]:z[3], z[0]:z[2]] = 1
    m = nd.gaussian_filter(m, 1.2)[..., None]; v = v * (1 - m) + b * m
    if (g, k) == ("nervioso", "m"): v[291:305, 511:529, :3] = np.median(v[285:310, 505:535, :3].reshape(-1, 3), 0)      # puntito de la sonrisa que asomaba
    return Image.fromarray(v.round().clip(0, 255).astype(np.uint8))
os.makedirs(T + "/frames", exist_ok=True); os.makedirs(T + "/clips", exist_ok=True); usa = {}
def guarda(n, im): empareja(im, (253, 198, 163)).save(f"{T}/frames/{n}.png", compress_level=1)
for g in C:
    b = capa(g, "Base"); d = {"c": b, "m": limpia(g, "m", sobre(b, boca(g, "Boca_A")), b), "a": limpia(g, "a", sobre(b, boca(g, "Boca_B")), b)}
    if tiene(g, "Parpadeo"): p = boca(g, "Parpadeo"); d.update({"p" + k.replace("c", ""): sobre(x, p) for k, x in list(d.items())})
    for k, x in d.items(): guarda(f"{g}_{k}", x)
    json.dump({"frames": [{"id": g + "_c", "ticks": 1}]}, open(f"{T}/clips/{g}.json", "w"))
# los botones salen volando: los tres de la capa "Botones", cada uno por su lado, desde el estallido (10) y durante la revelación (11)
sin, bot = capa("botones", "Sin_botones"), capa("botones", "Botones"); e, n = nd.label(nd.binary_dilation(np.asarray(bot)[..., 3] > 0, iterations=9)); s = []
for i in range(1, n + 1):
    q = np.array(bot); q[e != i] = 0; q = Image.fromarray(q); s.append((q.crop(q.getbbox()), q.getbbox()))
print("botones sueltos:", [x[1] for x in s])
def vuela(base, t):
    o = base.copy()
    for im, (x0, y0, x1, y1) in s:
        r = im.rotate(t * 55, Image.BICUBIC, expand=True); cx, cy = (x0 + x1) / 2 - 62 * t, (y0 + y1) / 2 - 34 * t + 17 * t * t; L = Image.new("RGBA", o.size); L.paste(r, (round(cx - r.width / 2), round(cy - r.height / 2))); o.alpha_composite(L)
    return o
guarda("botones_1", vuela(sin, -1)); guarda("botones_2", vuela(sin, 0))
for i in range(3): guarda(f"revelacion_{i+1}", vuela(capa("revelacion", "Base"), i + 1))
s_ = lambda n, t: " ".join(f"{n}_{p}" for p in t.split())
G = {"_lugar": [.716, 0, 0], "_res": 1.875, "_espera": [118, 198]}     # encuadre de la guía: 410x437 en 723x429. No trae tiempos de boca: van los de Magnum
for g in C: G[g] = {"base": g + "_c", "habla": s_(g, "m:5 a:8 m:5 c:9 m:5 a:9 m:6 c:12"), **({"parpadeo": g + "_p:6"} if tiene(g, "Parpadeo") else {})}
# quiebre: tiempos de la guía del dueño (08·18, 09·10, 10·5, 11·16, 12·54, 13·10, 14 mantener)
G["quiebre"] = {"clip": "derrotado", "entrada": "desesperado_c:18 tension_c:10 botones_1:2 botones_2:3 revelacion_1:3 revelacion_2:3 revelacion_3:3 revelacion_c:7 silencio_c:54 panico_c:10", "impacto": 28, **{k: v for k, v in G["derrotado"].items()}}
open(A + "gestos.json", "w").write("{\n" + ",\n".join(f" {json.dumps(k)}: {json.dumps(x, ensure_ascii=False)}" for k, x in G.items()) + "\n}\n")
subprocess.run([sys.executable, "herramientas/personaje_hd.py", T, A + "gestos.json", "warren"], check=True)
