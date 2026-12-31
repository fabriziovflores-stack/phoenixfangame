"""Arreglos de Oliver Luck (los originales no se tocan). Coordenadas: las del dibujo + 200 (ver arreglos_hd.py)."""
import os, sys, functools
import numpy as np, cv2
from PIL import Image
import scipy.ndimage as nd
RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."); sys.path.insert(0, os.path.join(RAIZ, "herramientas"))
CARPETA = {"normal": "01_Neutral", "pulgar": "02_Pulgar", "suplica": "03_Suplica", "duda": "04_Duda", "grito": "05_Grito", "llanto": "06_Llanto"}
AIRE = 200; borroso = lambda m, s: cv2.GaussianBlur(m.astype(np.float32), (0, 0), s)
@functools.lru_cache(None)
def capa(g, *n):                                         # capas del dueño, una sobre otra
    b = Image.open(f"{RAIZ}/arte-original-hd/oliver/{CARPETA[g]}/{n[0]}.webp").convert("RGBA")
    for x in n[1:]: b.alpha_composite(Image.open(f"{RAIZ}/arte-original-hd/oliver/{CARPETA[g]}/{x}.webp").convert("RGBA"))
    return b
def trozo(im, z): return np.asarray(im)[z[1] - AIRE:z[3] - AIRE, z[0] - AIRE:z[2] - AIRE, :3].astype(np.float32)      # z = x0, y0, x1, y1
def parejo(c, m, s):                                     # color de alrededor, tomado solo de donde m vale
    return np.stack([borroso(c[..., i] * m, s) for i in range(3)], -1) / np.maximum(borroso(m, s), 1e-4)[..., None]

# el gorro que sale volando: una línea invisible lo cortaba arriba y a la derecha, y en el último cuadro desaparecía. Se vuelve a poner entero, en el mismo lugar y giro
VUELO = [(-390, -20, 75), (-250, -110, 45), (-110, -70, 20), (0, 0, 0), (120, 150, -30), (230, 390, -65), (320, 720, -100)]      # los de oliver_hd.py
def gorro(im, n):
    from contorno_hd import fino
    G = capa("llanto", "Gorro"); q = G.getbbox(); x, y, r = VUELO[n - 1]; s = G.crop(q).rotate(r, Image.BICUBIC, expand=True); L = Image.new("RGBA", im.size)
    L.paste(s, ((q[0] + q[2] - s.width) // 2 + x + AIRE, (q[1] + q[3] - s.height) // 2 + y + AIRE)); im.alpha_composite(fino(L, 1.4)); return im

# el blanco de los ojos tenía manchas color piel y el borde de abajo mordido: vuelve el del dibujo original, con la piel de ahora alrededor
OJOS = {"normal": [(596, 600, 702, 640), (734, 600, 842, 640)], "duda": [(604, 590, 706, 644), (740, 552, 826, 597)], "pulgar": [(536, 622, 626, 668)]}
def blancos(v, g):
    for z in OJOS[g]:
        o = trozo(capa(g, "Base"), z); a = v[z[1]:z[3], z[0]:z[2], :3].astype(np.float32); L = o @ np.array((.3, .59, .11), np.float32); sat = (o[..., 0] - o[..., 2]) / np.maximum(o[..., 0], 1)
        e, n = nd.label((L > 105) & (sat < .2)); q = np.bincount(e.ravel()); q[0] = 0; puro = (q > 90)[e]; libre = L > 150      # el blanco con su sombra gris; hacia la piel, sin cruzar las líneas negras
        cerca = nd.binary_dilation(puro, iterations=5, mask=libre | puro); piel = (L > 185) & (sat > .34) & ~cerca; t = np.where(puro, 1, np.clip((.38 - sat) / .2, 0, 1) * nd.binary_dilation(puro, iterations=2, mask=libre | puro))
        nuevo = parejo(a, piel, 4) * (1 - t[..., None]) + np.where(puro[..., None], o, parejo(o, puro & (L > 185), 1.5)) * t[..., None]
        m = (cerca * np.where(puro, 1, np.clip((L - 165) / 25, 0, 1)))[..., None]; v[z[1]:z[3], z[0]:z[2], :3] = (a * (1 - m) + nuevo * m).round().clip(0, 255)

# el grito con la boca más abierta traía otra luz que los demás: una mancha naranja como hocico alrededor de la nariz, otra cortada en la mejilla y el mentón pálido. Lleva la misma luz que la boca del medio
@functools.lru_cache(None)
def luz_grito(z):
    from sombras_hd import varios
    o = capa("grito", "Base", "Boca_B"); a = trozo(o, z); luz = trozo(varios({"c": capa("grito", "Base", "Boca_A"), "m": o}, "oliver", {"m": "c"})["m"], z); liso = np.array(PIEL, np.float32); sat = (a[..., 0] - a[..., 2]) / np.maximum(a[..., 0], 1); e, n = nd.label(((a / liso).min(-1) > .8) & (sat > .1)); cara = e == e[CARA[1] - z[1], CARA[0] - z[0]]
    m = nd.binary_erosion(cara & ((a / liso).min(-1) > .92), iterations=1); f = parejo(luz, m, 3); p = np.clip(borroso(m, 3) * 4, 0, 1)[..., None]; return luz, f * p + parejo(luz, m, 14) * (1 - p)
PIEL, CARA, MENTON, NARIZ = (254, 195, 155), (690, 690), (713, 893), (684, 640, 748, 709)
def grito(v):
    z = (600, 640, 830, 912); o = trozo(capa("grito", "Base"), z); liso = np.array(PIEL, np.float32); luz, f = luz_grito(z); q = np.clip(o / liso / .86, 0, 1); e, n = nd.label((o / liso).min(-1) > .8)
    cara = np.isin(e, [e[y - z[1], x - z[0]] for x, y in (CARA, MENTON)]); e, n = nd.label(~cara); cara |= (np.bincount(e.ravel()) < 500)[e]; cara = nd.binary_dilation(cara, iterations=2); m = np.zeros(cara.shape, np.float32); m[NARIZ[1] - z[1]:NARIZ[3] - z[1], NARIZ[0] - z[0]:NARIZ[2] - z[0]] = 1; m = borroso(m, 2)[..., None]
    nuevo = f * q * (1 - m) + luz * m; w = (borroso(cara, .6) * np.clip((np.arange(z[1], z[3]) - 668) / 5, 0, 1)[:, None])[..., None]; r = v[z[1]:z[3], z[0]:z[2], :3]; r[:] = (r * (1 - w) + nuevo * w).round().clip(0, 255)

# donde un pedazo (boca, parpadeo) no debe cambiar nada se deja transparente y se ve el dibujo madre: así no titila
def deja(v, pol, s=1.5):
    m = np.zeros(v.shape[:2], np.uint8); cv2.fillPoly(m, [np.array(pol, np.int32)], 1); v[..., 3] = (v[..., 3] * (1 - np.clip(borroso(m, s) * 2, 0, 1))).round()
MANOS = [(560, 810), (605, 810), (620, 811), (634, 818), (641, 816), (651, 820), (658, 830), (665, 829), (675, 836), (683, 847), (690, 847), (702, 858), (710, 874), (724, 854), (736, 846), (742, 847), (754, 830), (764, 828), (770, 829), (781, 815), (790, 815), (796, 818), (808, 809), (821, 810), (860, 812), (860, 960), (560, 960)]
@functools.lru_cache(None)
def cajas():
    from arreglos_hd import lee
    return lee(f"{RAIZ}/assets-hd/personajes/oliver")[1]["cuadros"]
def orla(v, id):                                         # cada pedazo dejaba ver su recuadro como una rayita gris: sus bordes se desvanecen sobre el dibujo madre
    r = cajas().get(id, ())
    if len(r) < 7: return
    d = lambda n: np.minimum(np.arange(n), np.arange(n)[::-1]); y = d(r[3]) if r[5] else np.arange(r[3])[::-1]; w = np.clip((np.minimum(d(r[2])[None], y[:, None]) - .5) / 4, 0, 1)
    a = v[r[5] + AIRE:r[5] + AIRE + r[3], r[4] + AIRE:r[4] + AIRE + r[2], 3]; a[:] = (a * w).round()

def despues(im, id):
    g, k = id.rsplit("_", 1)
    if g == "llanto" and k.isdigit(): im = gorro(im, int(k))
    v = np.array(im)
    if g in OJOS and k[0] != "p": blancos(v, g)
    if id in ("grito_a", "grito_pa"): grito(v)
    if g == "suplica" and k != "c": deja(v, MANOS)       # la luz de los puños cambiaba con cada boca
    if g == "normal" and k != "c": deja(v, [(850, 710), (822, 754), (740, 832), (850, 832)])      # la mandíbula derecha no se mueve: queda la línea limpia
    if g == "pulgar" and k[0] == "p": deja(v, [(668, 500), (668, 640), (900, 640), (900, 500)], 3)      # el ojo del guiño ya está cerrado: al parpadear cambiaba de forma y la punta quedaba borrosa
    orla(v, id); return Image.fromarray(v)
