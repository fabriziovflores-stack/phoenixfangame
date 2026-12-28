"""Oliver Luck HD: entrega del dueño (arte-original-hd/oliver/entrega: capas de 512x512) -> arte-original-hd/oliver/dibujos/*.webp (1440 de ancho)
1) python3 herramientas/oliver_hd.py sube <x4.onnx> <carpeta de trabajo> 0 1 2      (y en otra ventana 3 4 5; ~1 min; ver agranda.py)
2) python3 herramientas/oliver_hd.py arma <carpeta de trabajo>                      (el cuerpo sigue hacia abajo: venía cortado en la cintura)
3) python3 herramientas/oliver_hd.py hoja <carpeta de trabajo>                      (hoja del juego)
Nombres: _c quieto, _m y _a bocas, _p _pm _pa lo mismo con los ojos cerrados. grito: c = grito, m = dientes, a = boca chica, p = ojos y dientes apretados. llanto: g = el gorro sale volando."""
import sys, os, json, glob, subprocess
import numpy as np
from PIL import Image, ImageDraw
A = "arte-original-hd/oliver/"; D = A + "entrega/"
C = ["01_Neutral", "02_Pulgar", "03_Suplica", "04_Duda", "05_Grito", "06_Llanto"]; N = ["normal", "pulgar", "suplica", "duda", "grito", "llanto"]
def sube(modelo, T, sel):
    import onnxruntime as ort
    o = ort.SessionOptions(); o.intra_op_num_threads = 2; s = ort.InferenceSession(modelo, o, providers=["CPUExecutionProvider"]); os.makedirs(T, exist_ok=True)
    def x4(v): v = np.pad(v, ((8, 8), (8, 8), (0, 0)), "edge"); r = s.run(None, {"x": v.transpose(2, 0, 1)[None].astype(np.float32) / 255})[0][0].transpose(1, 2, 0); return (r.clip(0, 1) * 255)[32:-32, 32:-32]
    def agranda(im):                                   # por franjas: el dibujo entero no cabe en la memoria
        if im.height > 200: return np.concatenate([agranda(im.crop((0, max(y - 16, 0), im.width, min(y + 144, im.height))))[(y - max(y - 16, 0)) * 4:][:(min(y + 128, im.height) - y) * 4] for y in range(0, im.height, 128)])
        v = np.asarray(im).astype(np.float32); a = v[..., 3:] / 255; return np.dstack([x4(v[..., :3] * a), x4(np.repeat(a * 255, 3, 2)).mean(-1)])      # sobre negro
    H = Image.open(D + "Oliver_Luck.png").convert("RGBA")
    for i in map(int, sel):
        cel = [H.crop((j * 512, i * 512, j * 512 + 512, i * 512 + 512)) for j in range(4)]; n = N[i]
        if i < 4:
            p = Image.open(f"{D}{C[i]}/Parpadeo.png").convert("RGBA"); F = {"c": cel[0], "m": cel[1], "a": cel[2]}
            for k, q in (("p", "c"), ("pm", "m"), ("pa", "a")): z = F[q].copy(); z.alpha_composite(p); F[k] = z
        else: F = dict(zip("cmap", cel)) if i == 4 else {"c": cel[3], "m": cel[1], "a": cel[2], "g": cel[0]}
        b = np.asarray(F["c"]).astype(int); B = agranda(F["c"])
        for k, z in F.items():
            R = B.copy()
            if k != "c":                                 # solo se rehace el pedazo que cambia: el resto queda idéntico y no tiembla
                v = np.asarray(z).astype(int); ys, xs = np.where(np.abs(v - b).max(-1) > 3); y0, y1, x0, x1 = max(ys.min() - 6, 0), min(ys.max() + 7, 512), max(xs.min() - 6, 0), min(xs.max() + 7, 512); M = 14
                Y0, Y1, X0, X1 = max(y0 - M, 0), min(y1 + M, 512), max(x0 - M, 0), min(x1 + M, 512); r = agranda(z.crop((X0, Y0, X1, Y1))); R[y0*4:y1*4, x0*4:x1*4] = r[(y0-Y0)*4:(y1-Y0)*4, (x0-X0)*4:(x1-X0)*4]
            np.save(f"{T}/{n}_{k}.npy", R.round().astype(np.uint8))
        print(n, flush=True)
# El dibujo termina en la fila 510 y en la pantalla se vería el corte: cada línea que llega abajo sigue con su inclinación, [x, inclinación] en píxeles del original
BAJA = {"normal": [(50, .3), (125, .3), (187, 0), (245, .03), (318, -.02), (373, 0), (417, -.3), (490, -.3)], "pulgar": [(58, .35), (129, .35), (145, 0), (181, -.03), (238, 0), (353, .05)],
        "suplica": [(138, .2), (235, 0), (293, 0), (382, -.2)], "grito": [(115, .2), (235, 0), (299, 0), (418, -.2)], "llanto": [(108, .2), (229, 0), (285, 0), (396, -.2)], "duda": [(92, .15), (416, -.15)]}
FILA, HASTA = 2022, 2320                                  # en el dibujo x4
def alarga(v, n):
    o = np.zeros((HASTA, 2048, 4), np.float32); o[:FILA] = v[:FILA]; fila = v[FILA-6:FILA].mean(0); fila[:, 3] = v[FILA-6:FILA, :, 3].min(0); P = np.array(BAJA[n]); x = np.arange(2048)
    if n == "normal":                                    # el puño doblado termina aquí; hacia abajo sigue solo el antebrazo
        for z in (np.s_[:298], np.s_[1764:]): puno = (fila[z][:, 3] > 200)[None, :, None]; fila[z] = 0; o[FILA-13:FILA, z] = np.where(puno, [8, 6, 10, 255], o[FILA-13:FILA, z])
    if n == "duda": manga, fila = fila, chaqueta(fila)
    for y in range(FILA, HASTA):
        t = y - FILA; q = P[:, 0] * 4 + P[:, 1] * t * (1 - t / 900); X = np.interp(x, np.r_[-400, q, 2448], np.r_[-400, P[:, 0] * 4, 2448]); o[y] = np.stack([np.interp(X, x, fila[:, k]) for k in range(4)], 1)
    if n == "duda":                                      # el borde de abajo de los brazos cruzados: una curva con su línea, encima de la chaqueta
        Y = np.arange(FILA, HASTA)[:, None]; d = FILA + 62 * np.clip(np.sin(np.pi * (x - 588) / 924), 0, 1) ** .6 * ((x > 588) & (x < 1512)); dentro = np.clip(d[None] - Y, 0, 1)[..., None]; linea = np.clip(9 - np.abs(Y - d[None]), 0, 1)[..., None] * ((x > 588) & (x < 1512))[None, :, None]
        z = o[FILA:]; z[:] = z * (1 - dentro) + manga[None] * dentro; z[:] = z * (1 - linea) + np.array([8, 6, 10, 255]) * linea
    return o
def chaqueta(f):                                          # bajo los brazos cruzados sigue la chaqueta abierta con la polera, no la manga ni la mano
    g = f.copy(); g[560:1530] = f[1580]; g[560:760] = g[560:760] * .62; g[560:760, 3] = 255; g[914:1206] = [178, 160, 142, 255]
    for x in (902, 1206): g[x:x+13] = [8, 6, 10, 255]
    return g
def uno(f):
    n = os.path.basename(f)[:-4]; v = alarga(np.load(f).astype(np.float32), n.split("_")[0]); a = v[..., 3]; a[a < 20] = 0      # el color ya viene multiplicado (se agrandó sobre negro)
    t = (1440, round(HASTA * 1440 / 2048)); ch = [np.asarray(Image.fromarray(v[..., i]).resize(t, Image.LANCZOS)) for i in range(4)]; al = np.clip(ch[3], 0, 255)
    import scipy.ndimage as nd                          # contorno de afuera: 4 px menos, para que calce con el de Magnum y Blunder (las líneas sueltas del gorro no se tocan)
    disco = np.hypot(*np.mgrid[-4:5, -4:5]) <= 4.2; fino = nd.grey_erosion(np.pad(al, 6, mode="edge"), footprint=disco)[6:-6, 6:-6]; fino = np.where((nd.maximum_filter(fino, 15) > 60) | (n != "llanto_g"), fino, al)
    Image.fromarray(np.dstack([np.clip(c * 255 / np.maximum(al, 1), 0, 255) for c in ch[:3]] + [fino]).round().astype(np.uint8)).save(f"{A}dibujos/{n}.webp", quality=95, method=4)
def arma(T):
    from concurrent.futures import ProcessPoolExecutor
    os.makedirs(A + "dibujos", exist_ok=True)
    with ProcessPoolExecutor(3) as e: list(e.map(uno, sorted(glob.glob(T + "/*.npy"))))
HABLA = "m:5 a:8 m:5 c:9 m:5 a:9 m:6 c:12"               # 1-2-3-2-1 de la guía del dueño, con los tiempos de la boca de Magnum
def hoja(T):
    os.makedirs(T + "/frames", exist_ok=True); os.makedirs(T + "/clips", exist_ok=True)
    for f in glob.glob(A + "dibujos/*.webp"): Image.open(f).save(f"{T}/frames/{os.path.basename(f)[:-5]}.png", compress_level=1)
    G = {"_lugar": LUGAR, "_res": 2.8125, "_espera": [118, 198]}; s = lambda n, t: " ".join(f"{n}_{p}" for p in t.split())
    for n in N[:4]: G[n] = {"base": n + "_c", "habla": s(n, HABLA), "parpadeo": n + "_p:6"}
    G["grito"] = {"entrada": "grito_c:18", "junto": True, "base": "grito_m", "habla": s("grito", "m:6 a:6 c:10 p:7"), "parpadeo": "grito_p:6"}                    # «prueba 2-3-1-4»
    G["llanto"] = {"entrada": "llanto_g:24", "base": "llanto_c", "habla": s("llanto", "m:7 a:9 m:7 c:10")}                                                          # «entra por 1 y alterna 2-3-2-4»
    for n in N: json.dump({"frames": [{"id": n + "_c", "ticks": 1}]}, open(f"{T}/clips/{n}.json", "w"))
    open(A + "gestos.json", "w").write("{\n" + ",\n".join(f" {json.dumps(k)}: {json.dumps(x, ensure_ascii=False)}" for k, x in G.items()) + "\n}\n")
    subprocess.run([sys.executable, "herramientas/personaje_hd.py", T, A + "gestos.json", "oliver"], check=True)
LUGAR = [.76, 0, -2]                                   # encuadre cerrado: abajo termina donde termina el dibujo del dueño (más chico se veía «demasiado torso»)
if __name__ == "__main__": {"sube": lambda: sube(sys.argv[2], sys.argv[3], sys.argv[4:]), "arma": lambda: arma(sys.argv[2]), "hoja": lambda: hoja(sys.argv[2])}[sys.argv[1]]()
