"""Fondos y tribunal HD más nítidos y limpios: arte-original-hd/{fondos,tribunal}/ (1672x941) -> assets-hd/{fondos,tribunal}/ (1920x1080)
Uso: python3 herramientas/fondos_hd.py <carpeta de trabajo> [nombres...]      (sin nombres: todo; cada fondo ~30 s, queda guardado en la carpeta de trabajo)
Antes solo se estiraban, y quedaban algo borrosos y con un eco fino junto a los bordes. nitido(): agranda x3, promedia A LO LARGO de cada borde
(nunca a través: se van el serrucho, el eco y el grano) y después acerca cada píxel del borde al lado que le toca. No inventa líneas, no
oscurece contornos ni toca los degradados: el estilo sigue suave. Nada se mueve de lugar (hay zonas para tocar y personajes parados encima)."""
import os, sys
import numpy as np, cv2
from PIL import Image, ImageOps
S = (1920, 1080); O = "arte-original-hd/"; J = "assets-hd/"; L = Image.LANCZOS

def alisa(g, c, s, peso, largo, paso):
    h, w = g.shape[:2]; yy, xx = np.mgrid[:h, :w].astype(np.float32); suma = g.copy(); W = 1.
    for i in range(1, largo + 1):
        k = float(np.exp(-(i / largo) ** 2 * 1.5)); W += 2 * k
        for d in (-i * paso, i * paso): suma += k * cv2.remap(g, xx - s * d, yy + c * d, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    return g + (suma / W - g) * peso[..., None]
def nitido(a, tam=S, z=3, pasos=6, b=.5):
    h, w = a.shape[:2]; g = cv2.resize(a.astype(np.float32), (w * z, h * z), interpolation=cv2.INTER_CUBIC).clip(0, 255)
    gris = lambda im, s: cv2.GaussianBlur(cv2.cvtColor(im, cv2.COLOR_RGB2GRAY), (0, 0), s); D = lambda q, x, y, k: cv2.Sobel(q, cv2.CV_32F, x, y, ksize=k)
    q = gris(g, 1.2); gx, gy = D(q, 1, 0, 3) / 8, D(q, 0, 1, 3) / 8; xx, yy, xy = (cv2.GaussianBlur(m, (0, 0), 3.2) for m in (gx * gx, gy * gy, gx * gy))
    t = .5 * np.arctan2(2 * xy, xx - yy); c, s = np.cos(t), np.sin(t)                          # hacia dónde cruza el borde
    peso = ((np.sqrt((xx - yy) ** 2 + 4 * xy * xy) / (xx + yy + 1e-3) - .55) / .3).clip(0, 1) * ((np.sqrt(xx + yy) - .35) / 1.2).clip(0, 1)   # solo bordes claros
    g = alisa(g, c, s, peso, 10, 1.6); K = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
    for i in range(pasos):
        q = gris(g, 1.); v = c * c * D(q, 2, 0, 5) + 2 * c * s * D(q, 1, 1, 5) + s * s * D(q, 0, 2, 5); p = (v / (np.abs(v) + 72))[..., None]
        g += b * (np.maximum(-p, 0) * (cv2.dilate(g, K) - g) + np.maximum(p, 0) * (cv2.erode(g, K) - g))
        if i % 3 == 2: g = alisa(g, c, s, peso * .6, 3, 1.5)
    return perfila(cv2.resize(g, tam, interpolation=cv2.INTER_AREA), a)
def perfila(r, a, k=.5):
    """devuelve la fuerza a las líneas finas, sin pasarse nunca de lo más claro ni de lo más oscuro que ya había al lado (así no hay eco)"""
    r = r.astype(np.float32); o = cv2.resize(a.astype(np.float32), r.shape[1::-1], interpolation=cv2.INTER_CUBIC).clip(0, 255); K = np.ones((3, 3), np.uint8)
    return np.clip(r + k * (r - cv2.GaussianBlur(r, (0, 0), 1.)), np.minimum(cv2.erode(o, K), r), np.maximum(cv2.dilate(o, K), r)).round().clip(0, 255).astype(np.uint8)
def listo(T, n):
    """el dibujo del dueño ya nítido, a 1920x1080 (se guarda en la carpeta de trabajo)"""
    r = os.path.join(T, n.replace("/", "_") + ".png")
    if not os.path.exists(r): Image.fromarray(nitido(np.asarray(Image.open(O + n + ".webp").convert("RGB")))).save(r + ".tmp", "PNG"); os.replace(r + ".tmp", r); print("nítido", n, flush=True)
    return Image.open(r).convert("RGB")
def guarda(im, r, q=92): im.save(J + r + ".webp", quality=q, method=6)

def detencion(T):
    """la sala y el marco del vidrio: el marco sale de la misma sala (calza justo) y su borde queda derecho (venía con puntitos a medio borrar)"""
    s = listo(T, "fondos/centro-detencion"); a = np.array(Image.open(O + "fondos/centro-detencion-marco.webp").convert("RGBA"))[..., 3]
    a[:4] = a[4]; a[-10:] = a[-12]; a[:, :6] = a[:, 6:7]; a[:, -8:] = a[:, -10:-9]; a = np.where(a < 20, 0, np.where(a > 200, 255, a)).astype(np.uint8)
    a = np.asarray(Image.fromarray(a).resize(S, L)).astype(np.float32); W = S[0] // 2
    izq, der, aba = np.median(a[:700, :W], 0), np.median(a[:700, W:], 0), np.median(a[:, 300:-300], 1)      # el hueco es un rectángulo: un solo perfil por lado
    r = np.maximum(np.concatenate([izq, der])[None], aba[:, None]); m = s.convert("RGBA"); m.putalpha(Image.fromarray(r.round().astype(np.uint8)))
    guarda(s, "fondos/centro-detencion"); guarda(m, "fondos/centro-detencion-marco")

def mesa(n):
    """la mesa suelta, sin serrucho en sus líneas; el recorte no cambia"""
    im = np.array(Image.open(O + f"tribunal/mesa-{n}.png").convert("RGBA")); a = im[..., 3]; h, w = a.shape
    lleno = cv2.inpaint(im[..., :3], (a < 250).astype(np.uint8), 3, cv2.INPAINT_TELEA) if (a < 250).any() else im[..., :3]
    r = nitido(lleno, (w, h), pasos=3); d = np.abs(r.astype(int) - im[..., :3]).max(2) > 10; r = np.where(cv2.dilate(d.astype(np.uint8), np.ones((3, 3)))[..., None] > 0, r, im[..., :3]).astype(np.uint8)   # lo liso queda igual (y pesa menos)
    c = Image.new("RGBA", S); c.paste(Image.fromarray(np.dstack([r, a])), (8, 880) if n == "ayudante" else (0, 840)); return c

def sin_banco(f, m):
    """el banco pintado en el fondo asomaba por el borde de la mesa del ayudante (doble filo a la derecha): ahí sigue la pared"""
    f = np.asarray(f).astype(np.float32).copy(); a = np.asarray(m)[..., 3]; y = np.arange(1080)
    for x0, x1, y0 in ((700, 742, 872), (742, 1380, 886)):
        luz = cv2.GaussianBlur(f[:, 1384:1400].mean((1, 2))[:, None], (1, 61), 0)[:, 0]; pared = f[y0 - 6:y0 + 1, x0:x1].mean(0)[None] * (luz / luz[y0])[:, None, None]
        k = ((y - y0) / 4).clip(0, 1)[:, None, None] * ((x1 - np.arange(x0, x1)) / 6 if x1 == 1380 else np.ones(x1 - x0)).clip(0, 1)[None, :, None]
        f[:, x0:x1] += (pared - f[:, x0:x1]) * k
    return Image.fromarray(f.clip(0, 255).round().astype(np.uint8))

def movido(im, w):                                                         # borroso solo de lado
    a = np.asarray(im).astype(np.float64)
    for _ in range(2):
        q = np.cumsum(np.pad(a, ((0, 0), (w // 2 + 1, w // 2), (0, 0)), mode="edge"), axis=1); a = (q[:, w:] - q[:, :-w])[:, :im.width] / w
    return Image.fromarray(a.clip(0, 255).astype(np.uint8))
def tribunal(T):
    """lo mismo que tribunal_hd.py, con los dibujos nítidos y con la unión del panorama POR FUERA del estrado: antes los 60 px de cada
    lado llegaban borrosos y saltaban al terminar el barrido"""
    f = {n: listo(T, "tribunal/" + n) for n in ("defensa", "estrado", "ayudante")}; M = {n: mesa(n) for n in ("defensa", "fiscalia", "ayudante")}
    f["ayudante"] = sin_banco(f["ayudante"], M["ayudante"]); f["fiscalia"] = ImageOps.mirror(f["defensa"])
    for n in f: guarda(f[n], "tribunal/" + n)
    for n in M: M[n].save(J + f"tribunal/mesa-{n}.webp", lossless=True, method=6)
    b = Image.open(O + "tribunal/barrido.webp").convert("RGB"); b = b.resize((round(b.width * 1080 / b.height), 1080), L).crop((0, 0, 1440, 1080)); lado = np.asarray(b).astype(np.float64).copy()
    sigue = ImageOps.mirror(f["defensa"].crop((1920 - 700, 0, 1920, 1080))); lejos = movido(sigue, 160)     # la defensa sigue más allá del borde
    x = np.arange(700) / 700.0; paso = lambda a, b: np.clip((x - a) / (b - a), 0, 1)[None, :, None]
    t = np.asarray(sigue) * (1 - paso(0, .3)) + np.asarray(lejos) * paso(0, .3); lado[:, :700] = t * (1 - paso(.15, 1)) + lado[:, :700] * paso(.15, 1)
    e = np.asarray(f["estrado"]); P = np.empty((1080, 4800, 3), np.float64); P[:, 1440:3360] = e; k = np.linspace(0, 1, 60)[None, :, None]
    for izq in (True, False):
        q = lado.copy(); borde = (e if izq else e[:, ::-1])[:, 59::-1]; q[:, -60:] = q[:, -60:] * (1 - k) + borde * k           # la pared del estrado sigue 60 px, en espejo
        if izq: P[:, :1440] = q
        else: P[:, 3360:] = q[:, ::-1]
    P = Image.fromarray(P.clip(0, 255).astype(np.uint8)); guarda(P, "tribunal/panorama", 90)
    G = Image.new("RGB", (8640, 1080)); G.paste(P, (1920, 0))
    for n, x0 in (("defensa", 0), ("fiscalia", 6720)): c = f[n].copy(); c.paste(M[n], (0, 0), M[n]); G.paste(c, (x0, 0))
    guarda(movido(G, 260).resize((1080, 1080), Image.BOX), "tribunal/barrido", 90)
    r = os.path.join(T, "tribunal_estrado.png"); exec(compile(open("herramientas/juez_puesto.py").read().replace("arte-original-hd/tribunal/estrado.webp", r), "juez_puesto", "exec"), {"__name__": "juez"})

FONDOS = ("sala-espera", "oficina-magnum", "aeropuerto", "cabina-a82", "bodega-a82")
if __name__ == "__main__":
    T = sys.argv[1]; que = sys.argv[2:] or [*FONDOS, "centro-detencion", "tribunal"]; os.makedirs(T, exist_ok=True)
    for n in que: tribunal(T) if n == "tribunal" else detencion(T) if n == "centro-detencion" else guarda(listo(T, "fondos/" + n), "fondos/" + n); print("listo", n, flush=True)
