"""Oliver Luck HD: arte-original-hd/oliver/<gesto>/{Base,Boca_A,Boca_B,Parpadeo,Gorro}.webp (entrega del dueño, 1024x1536, por capas) -> hoja del juego
Uso: python3 herramientas/oliver_hd.py <carpeta de trabajo>
Nombres: _c boca en reposo, _m y _a bocas, _p _pm _pa lo mismo con los ojos cerrados. En el grito el reposo son los dientes apretados. llanto_1..7 = el gorro sale volando."""
import sys, os, json, subprocess
import numpy as np
from PIL import Image, ImageDraw
import scipy.ndimage as nd
A = "arte-original-hd/oliver/"; T = sys.argv[1]
C = {"normal": "01_Neutral", "pulgar": "02_Pulgar", "suplica": "03_Suplica", "duda": "04_Duda", "grito": "05_Grito", "llanto": "06_Llanto"}
capa = lambda g, n: Image.open(f"{A}{C[g]}/{n}.webp").convert("RGBA")
def sobre(b, *l):
    b = b.copy()
    for x in l: b.alpha_composite(x)
    return b
# ---- detalles de pegado de las bocas (los originales no se tocan) ----
SOBRA = {"normal": [(577, 512, 601, 532)], "pulgar": [(543, 488, 558, 508)], "suplica": [(597, 566, 613, 602)], "llanto": [(449, 685, 463, 712)]}   # puntitos de la boca en reposo que asomaban
QUIJADA = {("normal", "m"): [(440, 575, 482, 616), (552, 590, 602, 616)], ("normal", "a"): [(440, 575, 482, 616), (552, 590, 602, 616)]}   # aquí la mandíbula no se mueve: queda la del dibujo de base
def boca(g, n):                                          # fuera de la silueta la boca no pinta nada (dejaba una franja blanca junto al cuello)
    v = np.array(capa(g, n)); v[..., 3] = (v[..., 3].astype(float) * np.asarray(capa(g, "Base"))[..., 3] / 255).round(); return Image.fromarray(v)
def poli(v, p, color):                                   # pinta un polígono con el borde suave
    m = Image.new("L", (1024 * 4, 200 * 4)); ImageDraw.Draw(m).polygon([(x * 4, (y - 600) * 4) for x, y in p], fill=255)
    m = np.asarray(m.resize((1024, 200), Image.BOX)).astype(np.float32)[..., None] / 255; v[600:800, :, :3] = v[600:800, :, :3] * (1 - m) + np.array(color, np.float32) * m
def limpia(g, k, im, base):
    v = np.asarray(im).astype(np.float32).copy(); b = np.asarray(base).astype(np.float32)
    for z in QUIJADA.get((g, k), []):
        m = np.zeros(v.shape[:2], np.float32); m[z[1]:z[3], z[0]:z[2]] = 1; m = nd.gaussian_filter(m, 1.5)[..., None]; v = v * (1 - m) + b * m
    for x0, y0, x1, y1 in SOBRA.get(g, []):
        r = v[y0:y1, x0:x1, :3]; piel = np.median(r.reshape(-1, 3), 0); mal = r.sum(-1) < piel.sum() - 14
        if (r.sum(-1) < 330).any(): e, _ = nd.label(r.sum(-1) < piel.sum() - 14); fuera = set(e[r.sum(-1) < 330]); mal = mal & ~np.isin(e, list(fuera))     # la boca misma no se borra
        m = nd.gaussian_filter(nd.binary_dilation(mal, iterations=1).astype(np.float32), .6)[..., None]; r[:] = r * (1 - m) + piel * m
    if g == "grito":                                     # sombra del mentón abierto que quedaba en el cuello
        luz, media = v[704, 500, :3].copy(), v[718, 487, :3].copy()
        poli(v, [(483, 708), (490, 708), (497, 720), (494.5, 719.5), (490, 717), (484, 713)], media)
        poli(v, [(490, 707), (542, 709), (538, 713.6), (528, 720), (517, 724), (507, 724), (499, 721.6), (496.4, 719)], luz)
    if g == "pulgar":                        # la línea de la mandíbula abierta y la del cuerpo se juntaban corridas: se unen
        c = lambda y: min(x for x in range(544 if k == "a" else 530, 575) if v[y, x, :3].sum() < 220); y0, y1 = 580, 607; c0, c1 = c(y0), c(y1); o = np.arange(-5, 15); A0, B0 = v.copy(), v.copy()
        w = np.minimum(1, np.minimum(o + 6, 15 - o) / 3)[:, None]
        for y in range(y0 + 1, y1):
            t = (y - y0) / (y1 - y0); cy = c0 + (c1 - c0) * t; xs = np.round(cy).astype(int) + o; q = xs - cy
            f = lambda yy, cc: np.stack([np.interp(cc + q, np.arange(530, 590), A0[yy, 530:590, i]) for i in range(3)], -1)
            v[y, xs, :3] = v[y, xs, :3] * (1 - w) + (f(y0, c0) * (1 - t) + f(y1, c1) * t) * w
    return Image.fromarray(v.round().clip(0, 255).astype(np.uint8))
VUELO = [(-390, -20, 75), (-250, -110, 45), (-110, -70, 20), (0, 0, 0), (120, 150, -30), (230, 390, -65), (320, 720, -100)]      # corrimiento y giro del gorro respecto de su capa
os.makedirs(T + "/frames", exist_ok=True); os.makedirs(T + "/clips", exist_ok=True); F = {}
for g in C:
    b, m, a = capa(g, "Base"), boca(g, "Boca_A"), boca(g, "Boca_B")
    d = {"c": b, "m": sobre(b, m), "a": sobre(b, a)}
    if g == "grito": d = {"c": d["m"], "m": d["a"], "a": b}
    d = {k: x if k == ("a" if g == "grito" else "c") else limpia(g, k, x, b) for k, x in d.items()}
    if g != "llanto":
        p = capa(g, "Parpadeo"); d.update({"p": sobre(d["c"], p), "pm": sobre(d["m"], p), "pa": sobre(d["a"], p)})
    else:
        ancho = lambda im: im.crop((0, 0, 1500, 1536)); gorro = capa(g, "Gorro"); q = gorro.getbbox(); s = gorro.crop(q); d = {k: ancho(x) for k, x in d.items()}
        for i, (x, y, r) in enumerate(VUELO):
            z = s.rotate(r, Image.BICUBIC, expand=True); L = Image.new("RGBA", (1500, 1536)); L.paste(z, ((q[0] + q[2] - z.width) // 2 + x, (q[1] + q[3] - z.height) // 2 + y)); d[str(i + 1)] = sobre(d["c"], L)
    for k, x in d.items(): F[f"{g}_{k}"] = x; x.save(f"{T}/frames/{g}_{k}.png", compress_level=1)
    json.dump({"frames": [{"id": g + "_c", "ticks": 1}]}, open(f"{T}/clips/{g}.json", "w"))
s = lambda n, t: " ".join(f"{n}_{p}" for p in t.split())
G = {"_lugar": [.507, 0, 0], "_res": 2, "_espera": [118, 198]}      # encuadre de la guía del dueño: 290 de 723 de ancho, desde arriba. La entrega no trae tiempos: boca y parpadeo de Magnum
for g in C: G[g] = {"base": g + "_c", "habla": s(g, "m:5 a:8 m:5 c:9 m:5 a:9 m:6 c:12"), **({"parpadeo": g + "_p:6"} if g != "llanto" else {})}
G["grito"].update(entrada=s("grito", "c:4 m:4 a:16"), junto=True)     # «pasar de 2 a 3 y después a 1»
G["llanto"]["entrada"] = s("llanto", " ".join(f"{i}:4" for i in range(1, 8)))
open(A + "gestos.json", "w").write("{\n" + ",\n".join(f" {json.dumps(k)}: {json.dumps(x, ensure_ascii=False)}" for k, x in G.items()) + "\n}\n")
subprocess.run([sys.executable, "herramientas/personaje_hd.py", T, A + "gestos.json", "oliver"], check=True)
