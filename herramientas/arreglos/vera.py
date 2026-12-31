"""Bertha Cannon (hoja «vera»). Arreglos sobre sus dibujos ya terminados, con pedazos de ella misma:
1. Costuras: cada boca y cada parpadeo se funde con el dibujo de abajo (el borde del recorte dejaba una raya gris y, en «firme», la mandíbula mordida).
2. Parpadeos: la ceja cambiaba de grosor y de color a la mitad, y quedaban puntas de la pestaña del ojo abierto. Ahora la ceja es siempre la misma.
3. «sorpresa»: la boca a medias era una mancha; se hace con la boca abierta del mismo gesto, más chica.
4. Gesto nuevo «risa»: firme_pa y firme_pm (los parpadeos de «firme» con la boca abierta) pasan a ser las dos bocas de la carcajada. «firme» parpadea hablando con firme_p."""
import json
import numpy as np, cv2, scipy.ndimage as nd
from PIL import Image
_t = open("assets-hd/personajes/vera/indice.js").read(); CAJA = {i: (r[4] + 200, r[5] + 200, r[4] + r[2] + 200, r[5] + r[3] + 200) for i, r in json.loads(_t[_t.index("]=") + 2:_t.rindex(";")])["cuadros"].items()}
# ceja y ojo de cada lado (en «frustracion», del derecho solo la ceja: el ojo se junta con la mano)
OJOS = {"firme": [(556, 378, 632, 428), (650, 378, 731, 427)], "cuenta": [(556, 370, 618, 430), (638, 398, 724, 449)], "acusacion": [(546, 407, 627, 460), (648, 407, 734, 457)],
        "sorpresa": [(616, 370, 681, 436), (706, 370, 781, 444)], "frustracion": [(598, 444, 678, 505), (697, 478, 752, 499)]}
V = {}                                  # dibujos ya arreglados que usan los siguientes (llegan en orden: _a, _c, _m, _p, _pa, _pm)
luz = lambda v: v[..., 0] * .3 + v[..., 1] * .59 + v[..., 2] * .11
crece = lambda m, n: nd.binary_dilation(m, iterations=n)
def partes(d, minimo=60): e, n = nd.label(d); return [e == k + 1 for k in range(n) if (e == k + 1).sum() >= minimo]
def piel(w, m):                         # rellena m con la piel de alrededor
    r = cv2.inpaint(w[..., :3].astype(np.uint8), m.astype(np.uint8) * 255, 4, cv2.INPAINT_TELEA).astype(np.float32); s = crece(m, 1)[..., None]
    return np.where(s, cv2.GaussianBlur(r, (0, 0), 1.2), w[..., :3])
def borde(id, n=3.5):                   # 1 al centro del recorte, 0 en el borde
    x0, y0, x1, y1 = CAJA[id]; Y, X = np.mgrid[0:F[0], 0:F[1]]; return np.clip(np.minimum(np.minimum(X - x0, x1 - 1 - X), np.minimum(Y - y0, y1 - 1 - Y)) / n, 0, 1)
def pestana(w):                         # (pestaña cerrada, ceja) de un recorte con el ojo cerrado
    p = partes(luz(w) < 70); r = [np.median(w[k][:, 0]) for k in p]; return (sum((k for k, x in zip(p, r) if x < 26), np.zeros(w.shape[:2], bool)), sum((k for k, x in zip(p, r) if x >= 26), np.zeros(w.shape[:2], bool)))
def parpado(v, M, g):
    for x0, y0, x1, y1 in OJOS[g]:
        z = np.s_[y0:y1, x0:x1]; w, m = v[z], M[z]; cerr, ceja = pestana(w); osc = luz(m) < 75; cm = osc & crece(ceja, 1)
        if g == "acusacion": Y, X = np.mgrid[y0:y1, x0:x1]; cm &= Y < 416.8 + .69 * np.maximum(X - 575, 0) if x0 < 600 else Y < 416.8 + .71 * np.maximum(703 - X, 0)      # aquí la ceja toca la pestaña
        abierto = sum(partes(osc & ~crece(cm, 1), 100), np.zeros(osc.shape, bool)); cm &= (m[..., 0] - m[..., 2] < 42) | ~crece(abierto, 6)      # sin las arrugas del párpado abierto
        l = luz(w); resto = (nd.grey_closing(l, 9) - l > 13) & crece(abierto, 3) & ~crece(cerr, 3) & ~crece(ceja, 2)      # puntas de la pestaña del ojo abierto
        q = piel(w, crece(ceja, 2) | crece(resto, 1)); a = cv2.GaussianBlur(crece(cm, 1).astype(np.float32), (0, 0), .6)[..., None]; w[..., :3] = q * (1 - a) + m[..., :3] * a
def boca(v, x0, y0, x1, y1):            # solo la boca (labios, dientes, lengua), sin la piel
    w = v[y0:y1, x0:x1]; r, g, b = w[..., 0], w[..., 1], w[..., 2]; o = np.zeros(v.shape[:2], bool)
    o[y0:y1, x0:x1] = nd.binary_fill_holes(max(partes(nd.binary_opening((g < .5 * r) | (b > .85 * g) | (r < 110)), 20), key=np.sum)); return o
def tuerce(a, m, xc, ancho, sube, abre, hueco, dy=0, S=4):
    """la boca m del dibujo a: ensanchada, con las comisuras hacia arriba (sube, en píxeles) y el hueco entre dientes y labio (hueco = de y a y) más o menos abierto. Devuelve color y transparencia"""
    h, w = a.shape[:2]; X, Y = np.meshgrid((np.arange(w * S, dtype=np.float32) + .5) / S - .5, (np.arange(h * S, dtype=np.float32) + .5) / S - .5); xs = np.where(m.any(0))[0]; r = (xs[-1] - xs[0]) / 2 * ancho; y1, y2 = hueco; k = (y2 - y1) * abre
    u = np.clip(np.abs(X - xc) / r, 0, 1.25); y = Y - dy + sube * u * u; sy = np.where(y < y1, y, np.where(y < y1 + k, y1 + (y - y1) / abre, y + (y2 - y1) - k)).astype(np.float32); sx = (xc + (X - xc) / ancho).astype(np.float32)
    f = lambda i: cv2.resize(cv2.remap(i, sx, sy, cv2.INTER_CUBIC), (w, h), interpolation=cv2.INTER_AREA)
    return np.clip(f(a[..., :3]), 0, 255), np.clip(f(cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.)) * 2.2 - .45, 0, 1)
def risa(v, abre):
    """sobre «firme» con los ojos cerrados: el párpado dado vuelta (arco hacia arriba) y su propia boca abierta, estirada en sonrisa"""
    z0 = np.s_[470:545, 590:702]
    for x0, y0, x1, y1 in OJOS["firme"]:
        y0 = 404; z = np.s_[y0:y1, x0:x1]; w = v[z]; c, ceja = pestana(w); c2 = (luz(w) < np.median(luz(w)) - 12) & crece(c, 7) & ~crece(ceja, 2) | c; t = np.where(crece(c, 2), np.clip((125 - luz(w)) / 110, 0, 1), 0).astype(np.float32); w[..., :3] = piel(w, crece(c, 3) | crece(c2, 1))
        T = np.zeros(F, np.float32); T[z] = t; Y, X = np.mgrid[0:F[0], 0:F[1]].astype(np.float32); T = cv2.remap(T, X, 835 - Y, cv2.INTER_LINEAR)[..., None]; v[..., :3] = v[..., :3] * (1 - T) + np.array((14, 6, 6), np.float32) * T
    a = V["firme_a"]; m = boca(a, 608, 480, 684, 536); c, t = tuerce(a[z0], m[z0], 645.5 - 590, 1.42, 20, abre, (503 - 470, 519 - 470)); v[z0][..., :3] = v[z0][..., :3] * (1 - t[..., None]) + c * t[..., None]
    k = boca(V["firme_c"], 604, 484, 686, 524); k[z0] |= t > .5; return cv2.GaussianBlur(crece(k, 6).astype(np.float32), (0, 0), 1.5)
def despues(im, id):
    global F
    v = np.array(im).astype(np.float32); F = v.shape[:2]; g, k = id.rsplit("_", 1)
    if k == "c": V[id] = v; return im
    Y, X = np.mgrid[0:F[0], 0:F[1]]; w = np.zeros(F, np.float32)
    if k[0] == "p": parpado(v, V[g + "_c"], g); w = borde(g + "_p")
    if g == "firme" and k in ("pa", "pm"): w = np.maximum(w, risa(v, {"pa": 1.12, "pm": .35}[k]))
    elif k != "p":
        if g == "sorpresa" and k[-1] == "m":
            a = V["sorpresa_a"]; m = boca(a, 655, 488, 709, 548); z = np.s_[480:550, 640:725]; b = boca(v, 660, 490, 704, 536); v[z][..., :3] = piel(v[z], crece(b[z], 4)); c, t = tuerce(a[z], m[z], 682 - 640, .64, 0, .5, (512 - 480, 532 - 480), dy=6); v[z][..., :3] = v[z][..., :3] * (1 - t[..., None]) + c * t[..., None]
        w = np.maximum(w, np.clip((1 - ((X - 645.5) / 47) ** 2 - ((Y - 509) / 27) ** 2) * 4, 0, 1) if g == "firme" else borde(f"{g}_{k[-1]}"))
    V[id] = v.copy(); v[..., 3] *= w; return Image.fromarray(v.clip(0, 255).round().astype(np.uint8))
_b = {"base": ["firme_c", 1, 0], "off": [0, 0], "parpadeo": [["firme_p", 6, 0]]}
GESTOS = {"firme": {**_b, "habla": [["firme_a", 7.8, 0], ["firme_m", 6, 0], ["firme_c", 7.2, 0], ["firme_a", 7.2, 0], ["firme_m", 6.6, 0], ["firme_c", 7.2, 0]], "ojos": {i: "firme_p" for i in ("firme_a", "firme_c", "firme_m")}},
          # los tiempos de boca son los de la carcajada de la Oficial (del dueño); al terminar vuelve a su cara firme
          "risa": {**_b, "base": ["firme_pm", 1, 0], "final": ["firme_c", 1, 0], "habla": [["firme_pa", 14.4, 0], ["firme_pm", 6, 0], ["firme_pa", 12.6, 0], ["firme_pm", 6.6, 0], ["firme_pa", 19.2, 0], ["firme_pm", 7.2, 0]]}}
