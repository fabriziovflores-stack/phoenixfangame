"""Arreglos de Weasley Reaper (hoja «policia»). Cómo se usa: ver herramientas/arreglos_hd.py"""
import os, json
import numpy as np, cv2
import scipy.ndimage as nd
from scipy.special import ndtri
from PIL import Image
AIRE = 200; GRUESO = 1.4 / 1.125          # el contorno elegido por el dueño: 1,4 píxeles de pantalla (cada píxel del dibujo son 1,125 en pantalla)
g_ = lambda q, s: cv2.GaussianBlur(q, (0, 0), s)
paso = lambda x: np.clip(x, 0, 1).astype(np.float32)
gris = lambda c: c[..., 0] * .3 + c[..., 1] * .59 + c[..., 2] * .11

# La corbata es negra en los dibujos del dueño, pero al pasar el uniforme de morado a azul marino quedó azulada en estos tres gestos
# (y al venir de «firme» cambiaba de color): vuelve al mismo negro. Puntos = dentro del nudo y a los dos lados de la caída.
CORBATA = {"cabizbajo": [(645, 675), (640, 730), (655, 730)], "nervioso": [(645, 665), (640, 725), (655, 725)], "presumido": [(645, 680), (640, 730), (655, 730)]}
NEGRO = np.array((56, 48, 53), np.float32)
def corbata(v, g):
    if g not in CORBATA: return
    L = gris(v); e, _ = nd.label((L > 24) & (L < 95) & (v[..., 3] > 250)); m = np.isin(e, [e[y, x] for x, y in CORBATA[g] if e[y, x]])
    k = (NEGRO / np.median(v[m][:, :3], 0) - 1); m = nd.binary_dilation(m, iterations=2) & (L < 95); v[..., :3] *= 1 + k * m[..., None]

# El contorno de afuera salía a guiones en los bordes casi verticales (mangas, costados, gorra): el grosor subía y bajaba de una fila a otra.
# Se pinta de nuevo en el mismo lugar, con el mismo grosor y color, pero parejo. Las puntas finas (pelo) conservan su forma.
def contorno(v):
    y, x = np.where(v[..., 3] > 0); m = 14; z = np.s_[y.min() - m:y.max() + 1, x.min() - m:x.max() + m]; o = v[z]; n = len(o); c = np.pad(o, ((0, m), (0, 0), (0, 0)), "edge")      # el corte de abajo no es contorno
    a = c[..., 3] / 255; d = lambda s, k: (k * ndtri(np.clip(g_(a, s), 1e-4, 1 - 1e-4))).astype(np.float32)      # distancia al borde, con fracción de píxel
    fina, lisa = d(.7, .757), d(1.7, 1.72); u = paso((np.abs(fina - lisa) - .35) / .3); sd = lisa * (1 - u) + fina * u
    hondo = nd.distance_transform_edt(a > .98) > GRUESO + 1.6; ir = nd.distance_transform_edt(~hondo, return_distances=False, return_indices=True)
    relleno = np.where(hondo[..., None], c[..., :3], np.stack([g_(c[..., i][ir[0], ir[1]], .6) for i in range(3)], -1)); L = gris(c); Lr = g_(L[ir[0], ir[1]], 1.5)
    banda = (a > .35) & (sd < 2.4); mejor = np.where(banda, L, 999.); linea = c[..., :3].copy(); B = mejor.copy(); C = linea.copy()      # el color de la línea que ya está: lo más oscuro de alrededor
    for dy in range(-2, 3):
        for dx in range(-2, 3): q = np.roll(B, (dy, dx), (0, 1)); k = q < mejor; mejor[k] = q[k]; linea[k] = np.roll(C, (dy, dx), (0, 1))[k]
    vale = (mejor < 900).astype(np.float32); linea = np.stack([g_(linea[..., i] * vale, 1.5) for i in range(3)], -1) / np.maximum(g_(vale, 1.5), 1e-3)[..., None]; Ll = gris(linea)
    otra = nd.binary_opening((a > .5) & (L < (Ll + Lr) / 2), np.ones((3, 3))) | (hondo & (c[..., 0] - c[..., 2] > 55) & (L > 110)) & (nd.distance_transform_edt(a > .98) < 6)
    otra = paso(1.6 * g_(nd.binary_dilation(otra, iterations=3).astype(np.float32), .8))      # no se tocan las líneas gruesas o de adentro que llegan al borde (visera) ni la piel (oreja, mandíbula, cuello), que ya estaban bien
    na = paso(sd + .5); den = paso(sd - GRUESO + .5); col = (linea * (na - den)[..., None] + relleno * den[..., None]) / np.maximum(na, 1e-3)[..., None]
    w = paso((GRUESO + 1.6 - sd) / .8) * (1 - otra) * paso((.8 * Lr + 4 - Ll) / 6); w[sd < -3] = 0      # donde no había línea, igual
    pa = a * (1 - w) + na * w; rgb = (c[..., :3] * (a * (1 - w))[..., None] + col * (na * w)[..., None]) / np.maximum(pa, 1e-3)[..., None]
    o[..., :3] = np.where((pa > .004)[..., None], rgb, 0)[:n]; o[..., 3] = np.where(pa > .004, pa * 255, 0)[:n]

# Al hablar o parpadear se veía un recuadro finito alrededor de la boca y de los ojos: el pedazo terminaba de golpe. Ahora su orilla se desvanece.
def orilla(v, id):
    x, y, w, h = CAJAS[id]; r = lambda n: np.minimum(np.arange(n), np.arange(n)[::-1]); v[y:y + h, x:x + w, 3] *= paso(np.minimum.outer(r(h), r(w)) / 4)

f = "assets-hd/personajes/policia/indice.js"; t = open(f).read() if os.path.exists(f) else "]={\"cuadros\":{}};"
CAJAS = {i: (q[4] + AIRE, q[5] + AIRE, q[2], q[3]) for i, q in json.loads(t[t.index("]=") + 2:t.rindex(";")])["cuadros"].items() if len(q) > 6}
def despues(im, id):
    v = np.array(im).astype(np.float32); corbata(v, id.split("_")[0]); x, y, w, h = CAJAS.get(id, (0, 0, *im.size))
    if (v[max(y - 3, 0):y + h + 3, max(x - 3, 0):x + w + 3, 3] < 250).any(): contorno(v)
    if id in CAJAS: orilla(v, id)
    return Image.fromarray(v.clip(0, 255).round().astype(np.uint8))
