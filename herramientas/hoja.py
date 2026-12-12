"""Hoja de personaje en cuadrícula pareja sobre verde croma (como las de Chispita, Don Tito y El Plateado).
Cada celda se recorta igual y se pone en el MISMO lugar de la pantalla (la hoja ya trae el encuadre parejo), así que
solo se elige una escala y dónde cae la celda. Hablar = cuadro de boca cerrada + solo la boca del cuadro de boca
abierta, calzado por la cara (el cuerpo no se mueve).
Escribe los cuadros chicos (256×192) en assets/personajes/<quien>/ y los HD (512×384) en assets/hd/personajes/<quien>/.

Uso: python3 herramientas/hoja.py <hoja> <quien> <GX>x<GY> <escala> <x_centro> <y_arriba> "nombre:cerrado/abierto,…"
  escala   = de píxeles de la hoja a pantalla de 256×192
  x_centro = dónde queda el centro de la celda en la pantalla; y_arriba = dónde queda el borde de arriba de la celda
  nombres  = cuadros numerados desde 1, de izquierda a derecha y de arriba abajo; «nombre:5» = sin boca que mover;
             el que tiene boca abierta crea también nombreTalk (o talk para base).
  BOCA=grande = toma la mancha que más cambia en la mitad delantera de la cara (si el hablar sale igual al cerrado).
  BOCA=entero = usa el cuadro de boca abierta completo (calzado), cuando la mano u otra cosa también cambia.
  ALFA=1 = la hoja ya trae fondo transparente (PNG con alfa): no se usa el croma.
  FACE=1 hace face.png (la carita del expediente) desde el cuadro base.
Ej.: python3 herramientas/hoja.py arte-original/tito.jpg tito 4x4 .45 128 51 "base:1/2,happy:3/4"
"""
import sys, os, numpy as np, cv2
from PIL import Image

hoja, quien, grid, esc, xc, ytop, spec = sys.argv[1:8]
GX, GY = map(int, grid.split("x")); ESC = float(esc); XC = float(xc); YT = float(ytop)
if os.environ.get("ALFA") == "1":     # la hoja ya trae fondo transparente (Estrella): se usa su transparencia, sin croma
    im4 = np.array(Image.open(hoja).convert("RGBA")); H0, W0 = im4.shape[:2]
    A = np.where(im4[..., 3] > 128, 255, 0).astype(np.uint8); RGB = im4[..., :3].copy()
else:
    im = np.array(Image.open(hoja).convert("RGB")).astype(int)
    H0, W0 = im.shape[:2]; r, g, b = im[..., 0], im[..., 1], im[..., 2]
    key = (g > 140) & (g > r * 1.45) & (g > b * 1.45)
    spill = (g > r * 1.15) & (g > b * 1.15) & ~key
    im[..., 1] = np.where(spill, np.maximum(r, b), g)
    A = np.where(key, 0, 255).astype(np.uint8); RGB = im.clip(0, 255).astype(np.uint8)
cw, ch = W0 / GX, H0 / GY

def celda(k):
    x0, y0 = round((k - 1) % GX * cw), round((k - 1) // GX * ch)
    x1, y1 = round(x0 + cw), round(y0 + ch)
    a = A[y0:y1, x0:x1].copy()
    a[:3] = 0; a[:, :3] = 0; a[:, -3:] = 0                      # líneas de la cuadrícula o restos del vecino
    if y1 < H0: a[-3:] = 0
    n, lab, st, _ = cv2.connectedComponentsWithStats((a > 0).astype(np.uint8), 8)
    for i in range(1, n):
        if st[i, 4] < 30: a[lab == i] = 0                         # motas sueltas
    return np.dstack([RGB[y0:y1, x0:x1], a])

def poner(c, res):
    m = res / 256; s = ESC * m
    sm = Image.fromarray(c, "RGBA").resize((round(c.shape[1] * s), round(c.shape[0] * s)), Image.LANCZOS)
    out = Image.new("RGBA", (res, res * 3 // 4))
    out.paste(sm, (round(XC * m - sm.width / 2), round(YT * m)), sm)
    o = np.array(out); vis = o[..., 3] > 140
    if res == 256: o[..., :3] &= 0xF8
    o[..., 3] = np.where(vis, 255, 0); o[~vis] = 0
    return o

def hablar(a, b):
    """a = boca cerrada, b = boca abierta (los dos ya en pantalla). Se corre b hasta que la cara calce y se pega
    solo la mancha que cambia cerca del centro de la cara."""
    al = a[..., 3] > 0; rows = np.where(al.sum(1) > 4)[0]
    if not rows.size: return b
    t = rows[0]; hh = max(20, int((a.shape[0] - t) * .45))       # zona de la cabeza
    z = slice(t, t + hh); best = (1e18, 0, 0); R = a.shape[0] // 24
    for dy in range(-R, R + 1):
        for dx in range(-R, R + 1):
            bb = np.roll(np.roll(b, dy, 0), dx, 1)
            v = np.abs(a[z][..., :3].astype(int) - bb[z][..., :3].astype(int)).sum(2).mean()
            if v < best[0]: best = (v, dy, dx)
    b = np.roll(np.roll(b, best[1], 0), best[2], 1)
    d = (np.abs(a[..., :3].astype(int) - b[..., :3].astype(int)).sum(2) > 90) | ((a[..., 3] > 0) != (b[..., 3] > 0))
    d[:t + hh // 4] = 0; d[t + hh:] = 0
    d8 = cv2.dilate(d.astype(np.uint8), np.ones((3, 3), np.uint8))
    n, lab, st, cen = cv2.connectedComponentsWithStats(d8, 8)
    if n < 2: return a
    xs = np.where(al[t:t + hh].any(0))[0]; ex, ey = (xs.min() + xs.max()) / 2, t + hh * .62
    if os.environ.get("BOCA") == "entero": return b                 # el cuadro de boca abierta completo, ya calzado con el cerrado
    if os.environ.get("BOCA") == "grande":      # la mancha más grande en la mitad delantera de la cara (perfil mirando a la derecha)
        x0h, x1h = xs.min(), xs.max(); ok = [i for i in range(1, n) if cen[i][0] > x0h + (x1h - x0h) * .45 and cen[i][1] > t + hh * .2]
        if not ok: return a
        k = max(ok, key=lambda i: st[i, 4])
        x, y, w, h = st[k, :4]; box = np.zeros(d.shape, bool); box[max(y - 3, 0):y + h + 3, max(x - 3, 0):x + w + 3] = True
        o = a.copy(); o[box] = b[box]; return o
    k = min(range(1, n), key=lambda i: ((cen[i][0] - ex) ** 2 + (cen[i][1] - ey) ** 2) ** .5 / max(st[i, 4], 1) ** .5)
    x, y, w, h = st[k, :4]; u = a.shape[0] // 12
    box = np.zeros(d.shape, bool); box[max(y - 2, 0):y + h + 2, max(x - 2, 0):x + w + 2] = True
    box[:, :max(int(cen[k][0]) - 2 * u, 0)] = False; box[:, int(cen[k][0]) + 2 * u:] = False
    o = a.copy(); o[box] = b[box]
    return o

boca = None
for res, dst in ((256, f"assets/personajes/{quien}"), (512, f"assets/hd/personajes/{quien}")):
    os.makedirs(dst, exist_ok=True)
    for item in spec.split(","):
        nombre, cuadros = item.strip().split(":")
        cs = [int(v) for v in cuadros.split("/")]
        a = poner(celda(cs[0]), res)
        Image.fromarray(a).save(f"{dst}/{nombre}.png", optimize=True)
        if len(cs) > 1:
            o = hablar(a, poner(celda(cs[1]), res))
            Image.fromarray(o).save(f"{dst}/{'talk' if nombre == 'base' else nombre + 'Talk'}.png", optimize=True)
            if res == 256 and nombre == "base":
                dif = np.abs(o.astype(int) - a.astype(int)).sum(2) > 0
                ys, xs = np.where(dif)
                if ys.size: boca = (int(np.median(ys)), int(np.median(xs)))
if os.environ.get("FACE") == "1":
    b0 = Image.open(f"assets/personajes/{quien}/base.png"); l, t, r_, b_ = b0.getbbox()
    hb = b0.crop((0, t, 256, t + 40)).getbbox(); cx = (hb[0] + hb[2]) // 2
    b0.crop((cx - 33, t, cx + 33, t + 70)).save(f"assets/personajes/{quien}/face.png")
print(quien, "listo; boca (y, x) en el cuadro chico:", boca)
