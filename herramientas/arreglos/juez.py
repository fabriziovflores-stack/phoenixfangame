"""Juez: arreglos de los dibujos ya terminados (cómo funciona: herramientas/arreglos_hd.py). Coordenadas = las del dibujo; K les suma los 200 px de aire.
La boca y los ojos cerrados quedan como pedazos chicos de borde suave sobre su dibujo madre: alrededor no cambia nada al hablar ni al parpadear."""
import sys
import numpy as np, cv2
from PIL import Image
from scipy import ndimage as nd
X0, Y0 = 560, 150; CARA = np.s_[Y0 + 200:Y0 + 520, X0 + 200:X0 + 530]          # la cara: con eso basta para boca y ojos
visto, hecho = {}, {}
def otro(i):
    """la cara de otro dibujo de la hoja (arreglos_hd.py pasa de a uno; aquí hacen falta los de toda la familia); la madre, ya limpia"""
    if i not in visto:
        f = sys._getframe()
        while f.f_code.co_name != "arregla": f = f.f_back
        q = np.array(f.f_globals["entero"](f.f_locals["hoja"], f.f_locals["C"], i))[CARA].astype(np.float32); visto[i] = limpia(q, i[:-2]) if i.endswith("_c") else q
    return visto[i]
def disco(r): return cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))
def zona(*ps):
    """máscara en la cara; cada p = polígono [(x, y), …] o caja (x, y, ancho, alto)"""
    m = np.zeros((320, 330), np.uint8)
    for p in ps:
        if len(p) == 4 and not isinstance(p[0], tuple): x, y, w, h = p; p = [(x, y), (x + w, y), (x + w, y + h), (x, y + h)]
        cv2.fillPoly(m, [np.array(p, np.int32) - (X0, Y0)], 1)
    return m > 0
def suave(m, s): return cv2.GaussianBlur(m.astype(np.float32), (0, 0), s)
def rellena(q, m, s=6):
    """tapa m con la piel de alrededor (promedio de los vecinos que no son línea ni mancha)"""
    g = cv2.dilate(m.astype(np.uint8), disco(1)) > 0; ok = (~g & (q[..., 0] > 212) & (q[..., 2] < 212)).astype(np.float32); n = suave(ok, s) + 1e-5
    f = np.dstack([suave(q[..., k] * ok, s) / n for k in range(3)]); w = suave(g, .8)[..., None]; q[..., :3] = q[..., :3] * (1 - w) + f * w; return q

# 1. manchas claras en las mejillas (restos del brillo triangular borrado) y rayitas sueltas al lado de las cejas, en los dibujos quietos
MANCHAS = {"derecha": [(671, 276, 24, 24), (706, 289, 21, 22)], "izquierda": [(713, 288, 21, 23), (743, 276, 26, 25)], "sonrisa": [(626, 276, 44, 21), (789, 276, 27, 23)], "piensa": [(683, 313, 12, 13)]}
def limpia(q, fam):
    for c in MANCHAS.get(fam, []):
        f = rellena(q.copy(), zona(c), 8); m = zona(c) & (np.abs(q - f)[..., :3].max(-1) > 6); w = suave(cv2.dilate(m.astype(np.uint8), disco(2)), 1.2)[..., None]; q = q * (1 - w) + f * w
    if fam in ("asombro", "preocupado", "sonrisa"):
        z = zona((613, 228, 13, 13), (815, 228, 11, 13)); q = rellena(q, z & (q[..., 0] < 225), 4)
    return q

# 2. qué pedazo de cada dibujo es boca y cuál es ojo
FRENTE = dict(boca=[[(626, 330), (815, 330), (815, 385), (770, 392), (770, 434), (670, 434), (670, 392), (626, 385)]], ojos=[(622, 232, 92, 40), (726, 232, 92, 40)], lim=(616, 290, 208, 144), corte=34)
ZONA = {"derecha": dict(boca=[[(672, 335), (850, 335), (850, 385), (822, 392), (815, 432), (740, 432), (730, 392), (672, 385)]], ojos=[(668, 232, 90, 42), (772, 232, 66, 42)], lim=(664, 300, 214, 145), corte=62, fondo_a=424),
        "izquierda": dict(boca=[[(590, 335), (766, 335), (766, 385), (708, 392), (698, 432), (624, 432), (616, 392), (590, 385)]], ojos=[(602, 232, 66, 42), (682, 232, 90, 42)], lim=(568, 302, 204, 140), corte=62, fondo_a=424),
        "piensa": dict(boca=[[(735, 350), (826, 350), (826, 404), (735, 404)]], ojos=[(640, 236, 104, 48), (756, 205, 90, 52)], lim=(731, 343, 99, 62), corte=34)}
def pedazo(fam, de, que):
    """(dibujo, máscara 0..1) de lo que de verdad cambia en la boca o los ojos"""
    if (de, que) not in hecho:
        M, D = otro(fam + "_c"), otro(de); Z = ZONA.get(fam, FRENTE); d = np.abs(M[..., :3] - D[..., :3]).max(-1)
        m = nd.binary_fill_holes(cv2.morphologyEx((d > (Z["corte"] if que == "boca" else 34)).astype(np.uint8), cv2.MORPH_CLOSE, disco(3)))
        l, n = nd.label(m); z = zona(*Z[que]); t = np.bincount(l.ravel(), minlength=n + 1); u = np.bincount(l[z], minlength=n + 1); ok = (u > 12) & (u > .3 * t); ok[0] = False; m = ok[l]
        if que == "boca": m &= zona(Z["lim"])
        if de.endswith("_a") and "fondo_a" in Z: m[Z["fondo_a"] - Y0:] = False                      # de perfil, el mentón se queda como en el dibujo quieto
        if fam == "piensa" and que == "boca":                                                      # la boca pegada cortaba el bigote: el bigote va entero, por delante
            b = (M[..., :3].min(-1) > 140) & (np.ptp(M[..., :3], axis=-1) < 45) & zona((640, 290, 210, 110)); m &= ~(cv2.dilate(cv2.morphologyEx(b.astype(np.uint8), cv2.MORPH_OPEN, disco(2)), disco(5)) > 0)
        hecho[de, que] = D, suave(cv2.dilate(m.astype(np.uint8), disco(3 if fam != "piensa" else 1)), 1.3 if fam != "piensa" else .8)
    return hecho[de, que]

# 3. sonriendo, la boca a medias era la seria (el bigote bajaba y subía de golpe): se arma con la boca sonriente abierta, a media altura
def media_sonrisa():
    D, m = pedazo("sonrisa", "sonrisa_a", "boca"); y = np.arange(320, dtype=np.float32) + Y0; s = np.where(y < 349, y, np.where(y < 387, 349 + (y - 349) * 2, 425 + (y - 387))) - Y0
    X, Y = np.meshgrid(np.arange(330, dtype=np.float32), s); w = lambda q: cv2.remap(q, X, Y.astype(np.float32), cv2.INTER_LINEAR)
    a = m.copy(); a[360 - Y0:] = 0; return w(cv2.GaussianBlur(D, (1, 3), 0, sigmaY=.6)), np.maximum(a, w(m))
# 4. asombrado, al parpadear ponía ojos de risa: lleva los párpados cerrados de su cara normal
def parpado_asombro():
    D, m = pedazo("asombro", "asombro_p", "ojos"); D = D.copy(); L = lambda q: q[..., :3].mean(-1); z = zona((624, 236, 78, 31), (742, 236, 79, 31)); D = rellena(D, z & (L(D) < 188), 5)
    N = otro("normal_p"); a = np.clip((196 - L(N)) / 170, 0, 1) * suave(zona((622, 252, 79, 26), (741, 252, 81, 26)), 1); D[..., :3] = D[..., :3] * (1 - a[..., None]) + N[..., :3] * a[..., None]; return D, np.maximum(m, a)
def capa(fam, t, que):
    if (fam, t) == ("sonrisa", "m"): return media_sonrisa()
    if (fam, t) == ("asombro", "p"): return parpado_asombro()
    return pedazo(fam, f"{fam}_{t}", que)

def despues(im, id):
    o = np.array(im).astype(np.float32); fam, t = id.rsplit("_", 1); q = o[CARA]
    if t == "c": o[CARA] = limpia(q, fam)
    else:
        capas = ([capa(fam, t[-1], "boca")] if t[-1] in "ma" else []) + ([capa(fam, "p", "ojos")] if t[0] == "p" else []); al = np.zeros(q.shape[:2], np.float32)
        for c, m in capas: q[..., :3] = np.where((m > al)[..., None], c[..., :3], q[..., :3]); al = np.maximum(al, m)
        o[..., 3] = 0; o[CARA + (3,)] = al * 255
    return Image.fromarray(o.round().clip(0, 255).astype(np.uint8))
