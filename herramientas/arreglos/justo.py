"""Arreglos de Cross (hoja «justo») sobre sus dibujos ya terminados. Lo llama herramientas/arreglos_hd.py; coordenadas = las de "saca".
Lo mismo para toda la familia de un dibujo (madre, bocas y parpadeos), para que nada titile."""
import os, json
import numpy as np, cv2
from PIL import Image, ImageDraw
CIERRA = {"48": "0", "210": "10", "257": "57", "259": "59", "239": "39", "244": "43"}          # párpado a medias -> su dibujo
# iris: tipo -> (x, y, ancho, alto) del interior; en qué dibujos está ese mismo ojo, y su corrimiento
OJO = {"a": (690, 428, 4.9, 10.4), "b": (989, 437, 5.4, 10.4), "c": (1134.3, 479, 4.3, 10.4), "d": (1045, 448.5, 4.8, 10), "e": (1048, 447.3, 3.6, 4.4)}
DONDE = {**{i: ("a", 360, 6) for i in "0 2 3 10 11 5 7 4 36".split()}, **{i: ("a", 366, 6) for i in "59 86 31 95".split()}, "37": ("a", 360, -20), **{i: ("a", 0, 0) for i in "40 41 42 43 44 45 101".split()},
         **{i: ("b", 0, 0) for i in "12 13 14 15 57".split()}, **{i: ("c", 0, 0) for i in "39 60 88 97".split()}, "38": ("c", -28, -44), **{i: ("d", 0, 0) for i in "49 9 50".split()}, "32": ("e", 0, 0)}
MESA = set("39 60 88 97 239 339".split()); PROTESTA = set("44 45 244 344".split())
PIEL, NEGRO, GRIS = np.array((254, 214, 181), np.float32), np.array((18, 16, 23), np.float32), np.array((.3, .59, .11), np.float32)
try: _t = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../assets-hd/personajes/justo/indice.js")).read(); PEDAZOS = json.loads(_t[_t.index("]=") + 2:_t.rindex(";")])["cuadros"]
except (OSError, ValueError): PEDAZOS = {}
def poli(a, pts, color=None):
    """polígono de borde suave: de un color, o borrado (color None)"""
    p = np.array(pts, np.float32); x, y = (p.min(0) - 2).astype(int); w, h = (p.max(0) - p.min(0) + 5).astype(int); k = 8; m = Image.new("L", (w * k, h * k)); ImageDraw.Draw(m).polygon([(float(u - x) * k, float(v - y) * k) for u, v in p], fill=255)
    q = np.asarray(m.resize((w, h), Image.BOX)).astype(np.float32)[..., None] / 255; z = a[y:y + h, x:x + w]
    if color is None: z[..., 3:] *= 1 - q
    else: al = z[..., 3:] / 255; z[..., :3] = (z[..., :3] * al * (1 - q) + np.array(color, np.float32) * q) / np.maximum(al * (1 - q) + q, 1e-3); z[..., 3:] = 255 * (al * (1 - q) + q)
def piel(a, pts):
    """tapa una mancha con la piel de alrededor (sin tomar en cuenta líneas, pelo ni el blanco del ojo)"""
    p = np.array(pts, np.float32); x, y = p.min(0).astype(int) - 14; X, Y = p.max(0).astype(int) + 15; z = a[y:Y, x:X]; k = 8; m = Image.new("L", ((X - x) * k, (Y - y) * k)); ImageDraw.Draw(m).polygon([(float(u - x) * k, float(v - y) * k) for u, v in p], fill=255)
    q = np.asarray(m.resize((X - x, Y - y), Image.BOX)).astype(np.float32)[..., None] / 255; c = z[..., :3].clip(0, 255).astype(np.uint8); no = (z[..., 0] < 205) | (z[..., 0] - z[..., 2] < 40) | (q[..., 0] > 0); no = cv2.dilate(no.astype(np.uint8), np.ones((3, 3), np.uint8))
    n = cv2.GaussianBlur(cv2.inpaint(c, no, 6, cv2.INPAINT_TELEA).astype(np.float32), (0, 0), 1.5); z[..., :3] = z[..., :3] * (1 - q) + n * q
def iris(a, x, y, w, h):
    """el iris se veía manchado de color piel: café parejo (el de los dibujos chicos del dueño), con pupila y brillo, dentro del mismo borde negro"""
    b = a[int(y) - 3:int(y) + 6, int(x - w) - 11:int(x - w) - 3, :3]
    if (b.min(-1) > 190).mean() < .6: return                       # ojo cerrado: no hay blanco al lado
    k = 8; X, Y = int(x) - 12, int(y) - 16; n = (24, 32); im = Image.new("RGB", (n[0] * k, n[1] * k)); g = ImageDraw.Draw(im); u, v = x - X, y - Y
    for f in range(n[1] * k):
        t = np.clip((f / k - (v - h * .62)) / (h * 1.5), 0, 1); g.line((0, f, n[0] * k, f), fill=tuple(int(p + (q - p) * t) for p, q in zip((22, 14, 11), (138, 90, 60))))
    E = lambda cx, cy, r, s, c: g.ellipse([(cx - r) * k, (cy - s) * k, (cx + r) * k, (cy + s) * k], fill=c)
    E(u + .1, v - h * .08, w * .43, h * .47, (12, 8, 8)); E(u - w * .5, v - h * .34, w * .3, h * .21, (250, 250, 255)); E(u + w * .52, v + h * .34, w * .14, h * .13, (196, 150, 116))
    m = Image.new("L", im.size); ImageDraw.Draw(m).ellipse([(u - w) * k, (v - h) * k, (u + w) * k, (v + h) * k], fill=255); s = lambda q: np.asarray(q.resize(n, Image.LANCZOS)).astype(np.float32)
    q = s(m)[..., None] / 255; z = a[Y:Y + n[1], X:X + n[0], :3]; z[:] = z * (1 - q) + s(im) * q
def tine(a, x0, y0, x1, y1, sube=0.):
    """iris gris liso (párpado a medias, primer cuadro del impacto): el mismo café"""
    z = a[y0:y1, x0:x1, :3]; L = z @ GRIS; m = (L > 38) & (L < 150) & (np.ptp(z, axis=-1) < 34); f = 1 + sube * np.linspace(0, 1, y1 - y0)[:, None]; z[m] = np.clip((L * f)[m][:, None] * np.array((1.24, .93, .74), np.float32), 0, 255)
def huecos(a, hasta=170):
    """agujeritos en el pelo de la nuca, por donde se veía el fondo"""
    n, e, st, _ = cv2.connectedComponentsWithStats((a[..., 3] < 128).astype(np.uint8), connectivity=4)
    for i in range(1, n):
        x, y, w, h, s = st[i]
        if s > hasta or y < 6 or x < 6: continue
        q = np.s_[y - 6:y + h + 6, x - 6:x + w + 6]; d = cv2.distanceTransform((e[q] != i).astype(np.uint8), cv2.DIST_L2, 5); z = a[q]; L = z[..., :3] @ GRIS
        if (L[(d <= 4) & (d > 0) & (z[..., 3] > 128)] < 100).mean() < .55: continue                      # solo si está rodeado de pelo
        cer = (d > 4) & (d < 7) & (L < 70) & (z[..., 3] > 250); pelo = np.median(z[cer][:, :3], 0) if cer.sum() > 8 else NEGRO; r = 5 if s > 25 else 3
        al = z[..., 3:] / 255; z[..., :3] = z[..., :3] * al + pelo * (1 - al); z[..., 3] = np.where(d < r, 255, z[..., 3]); z[(d < r) & (L < 110) | (d == 0), :3] = pelo
def chaleco(a):
    """golpe en la mesa: abajo del chaleco había barras negras (el último botón estirado), le faltaba el costado, y al parpadear se cortaba: se alarga siguiendo sus propias líneas"""
    y0 = 1106; fila = a[y0].copy(); xs = np.arange(a.shape[1], dtype=np.float32); boton = a[1055:1083, 947:988].copy()
    for y in range(y0 + 1, 1190):
        d = y - y0; o = np.interp(xs, [660 - .28 * d, 705 - .28 * d, 737 - .24 * d, 940 - .02 * d, 1000, 1072 + .28 * d, 1110 + .28 * d], [660, 705, 737, 940, 1000, 1072, 1110]); i = o.astype(int); f = (o - i)[:, None]
        n = fila[i] * (1 - f) + fila[np.minimum(i + 1, len(xs) - 1)] * f; z = a[y]; m = (xs > 672) & (xs < 1108) & ~((z[:, 0] > 120) & (z[:, 3] > 100) & (xs < 740)); m &= (n[:, 3] > 0) | (z[:, 3] > 0); z[m] = n[m]
    b = a[1109:1137, 946:987]; w = np.clip((np.abs(boton[..., :3] - boton[0, 0, :3]).max(-1, keepdims=True) - 4) / 10, 0, 1); b[..., :3] = b[..., :3] * (1 - w) + boton[..., :3] * w
def mejilla(a):
    """protesto: al cerrar la boca quedaba un moretón naranja en la mejilla"""
    ys = np.arange(498, 553); c = a[498:553, 629:633, :3].mean(1); buena = c.min(-1) > 100; c[~buena] = c[buena][-1]; c = cv2.GaussianBlur(c, (1, 9), 0)
    for x in range(633, 676):
        z = a[498:553, x, :3]; n = PIEL + (c - PIEL) * np.exp(-(x - 632) / 9); k = np.clip((676 - x) / 6, 0, 1) * np.clip((ys - 497) / 6, 0, 1) * np.clip((z.min(-1) - 95) / 20, 0, 1) * buena; z[:] = z * (1 - k[:, None]) + n * k[:, None]
def dedos(a):
    """protesto: rayas fantasma a la mitad de los dos dedos"""
    for y0, y1 in ((481, 501), (509, 531)):
        p, q = a[y0:y1, 1481:1485, :3].mean(1), a[y0:y1, 1505:1509, :3].mean(1)
        for x in range(1485, 1505): t = (x - 1484) / 21; a[y0:y1, x, :3] = p * (1 - t) + q * t
def cuello(a):
    """pensativo: un trozo negro cuadrado y una marca roja pegados al cuello de la camisa"""
    poli(a, [(858, 540), (874.5, 540), (874.5, 547.5), (872, 553), (866.5, 563.5), (861.5, 575), (858, 578)])
    poli(a, [(877.3, 542), (885, 542), (885, 560.5), (882, 560.5), (880.6, 557), (878.4, 552.5), (876.9, 548.5)], (234, 161, 116))
    z = a[543:562, 877:885, :3]; z[(z[..., 0] > 90) & (z[..., 1] < 150) & (z[..., 0] - z[..., 1] > 45)] = (234, 161, 116)
def cerca(a, id):
    """primer plano: puntitos cafés bajo el ojo, sombra sucia en el lagrimal; al cerrar los ojos quedaba parado el borde del ojo"""
    if id == "46":
        piel(a, [(1051, 634.3), (1056, 635.2), (1060, 637.4), (1060, 641), (1051, 641)]); piel(a, [(1068.5, 638.2), (1071, 635.6), (1077, 635.6), (1078, 642), (1068.5, 642)])
        piel(a, [(1088.8, 602.5), (1094, 600.3), (1101, 599), (1108, 597.8), (1114, 596.5), (1117, 597), (1117, 604), (1112, 612), (1104, 618), (1096, 617), (1088.8, 612)])
    else: piel(a, [(1085, 600), (1089, 599.5), (1094, 600.8), (1101, 599.3), (1108, 597.8), (1114, 596.5), (1117, 597), (1117, 604), (1112, 612), (1104, 618), (1092, 630), (1083.5, 630), (1083.5, 606)])
def pinta(a, pts, color, brillo=0):
    """recolorea lo claro que hay dentro del polígono (brillo > 0: conserva su luz)"""
    p = np.array(pts, np.float32); x, y = p.min(0).astype(int) - 1; X, Y = p.max(0).astype(int) + 2; k = 8; m = Image.new("L", ((X - x) * k, (Y - y) * k)); ImageDraw.Draw(m).polygon([(float(u - x) * k, float(v - y) * k) for u, v in p], fill=255)
    z = a[y:Y, x:X, :3]; w = np.asarray(m.resize((X - x, Y - y), Image.BOX)).astype(np.float32)[..., None] / 255 * np.clip((z[..., 1:2] - 45) / 60, 0, 1); c = np.array(color, np.float32) * (np.clip(z.max(-1, keepdims=True) / 255 * brillo, 0, 1) if brillo else 1); z[:] = z * (1 - w) + c * w
BLANCO = (242, 238, 246)
def boca(a, id):
    """bocas: dientes de color piel al entreabrirla, lengua hecha un cuadradito rosado al gritar"""
    if id in ("2", "86", "45"):
        x, y = {"2": (360, 6), "86": (366, 6), "45": (0, 0)}[id]; c = lambda l: [(u + x, v + y) for u, v in l]
        pinta(a, c([(677.5, 511), (682, 510.6), (696, 511.2), (708, 512.6), (711.5, 513.6), (710, 516.4), (696, 515.8), (680, 515.3)]), BLANCO, 1.1); pinta(a, c([(696, 522.5), (707, 522.5), (706, 527), (696, 527)]), (88, 18, 40))
    if id == "60": pinta(a, [(1115.5, 559.5), (1120, 558.8), (1132, 560.2), (1142, 562.4), (1150, 564.6), (1149, 567.4), (1136, 567.2), (1124, 565.4), (1116, 561.5)], BLANCO, 1.1)
    if id == "88": pinta(a, [(1101, 571.5), (1112, 575.5), (1122, 580.5), (1138, 581.5), (1138, 586.5), (1126, 585.5), (1112, 581), (1101, 576)], BLANCO, 1.05)
    if id == "50": pinta(a, [(1013, 538.5), (1019, 538.5), (1026, 544.5), (1037, 548.5), (1039, 553.5), (1028, 552), (1018, 548), (1013, 543.5)], (196, 74, 92))
    if id in ("43", "31", "87"):
        x, y = (0, 0) if id == "43" else (366, 6); c = lambda l: [(u + x, v + y) for u, v in l]; z = a[523 + y:536 + y, 652 + x:682 + x, :3]; m = np.clip((z[..., 0:1] - 78) / 25, 0, 1) * (np.arange(523, 536) < 535.5)[:, None, None]; z[:] = z * (1 - m) + np.array((72, 9, 31), np.float32) * m
        poli(a, c([(650, 535.2), (650.5, 531), (655, 527), (662, 524.4), (670, 523.8), (678, 525.4), (686, 529), (693, 534.5), (698.5, 541), (700, 544.6), (690, 540.6), (680, 537.2), (670, 535.2), (660, 534.8)]), (160, 40, 64))
        poli(a, c([(654.5, 531), (660.5, 527.6), (669, 526.7), (677, 528.2), (684, 532), (689.5, 537), (682, 534.4), (674, 532), (665, 531), (658, 531.6)]), (208, 84, 100))
def costura(a, id):
    """rayita clara en el borde de cada boca y párpado pegados: el borde del pedazo se funde con el dibujo de abajo"""
    r = PEDAZOS.get(id)
    if not r or len(r) < 7 or str(r[6]) in ("67", "89") or r[2] < 20: return
    x, y, w, h = r[4] + 200, r[5] + 200, r[2], r[3]; d = np.minimum(np.minimum(np.arange(w), np.arange(w)[::-1])[None], np.minimum(np.arange(h), np.arange(h)[::-1])[:, None]); a[y:y + h, x:x + w, 3] *= np.clip(d / 3, 0, 1)
NUCA = {"10": (0, 0), "36": (0, 0), "37": (0, -26), "59": (6, 0), "31": (6, 0)}
def despues(im, id):
    a = np.array(im).astype(np.float32)
    if id in DONDE: t, x, y = DONDE[id]; o = OJO[t]; iris(a, o[0] + x, o[1] + y, *o[2:])
    if id in CIERRA: t, x, y = DONDE[CIERRA[id]]; b = (680, 428) if t == "a" else (979, 434) if t == "b" else (1124, 477); tine(a, b[0] + x, b[1] + y, b[0] + x + 15, b[1] + y + 14)
    if id == "58": tine(a, 968, 429, 984, 451, .6)
    if id in ("46", "51", "52"): cerca(a, id)
    boca(a, id)
    if id == "5": poli(a, [(1012.3 + 3.6 * np.cos(t), 593.4 + 3.6 * np.sin(t)) for t in np.linspace(0, 6.28, 16)], (13, 6, 8))      # pensativo: punto de piel entre los dedos
    if id in MESA: chaleco(a)
    if id in PROTESTA: mejilla(a)
    if id in ("43", "44", "45", "244", "344"): dedos(a)
    if id in ("4", "5"): cuello(a)
    if id in NUCA:                                  # agujero entre la oreja y la nuca: arriba pelo, abajo piel, como en «normal»
        x, y = NUCA[id]; poli(a, [(902.5 + x, 480 + y), (893 + x, 489.5 + y), (893 + x, 491.5 + y), (909 + x, 491.5 + y), (909.5 + x, 487.5 + y), (904 + x, 481.5 + y)], (238, 169, 127)); poli(a, [(890 + x, 480 + y), (902.8 + x, 480 + y), (893 + x, 489.8 + y), (889 + x, 489.8 + y)], NEGRO)
    if id in ("39", "239"): poli(a, [(983.5, 514), (976.5, 523.5), (986, 523.5), (986, 516)], (240, 173, 131)); poli(a, [(968, 513.5), (984, 513), (976.5, 523.8), (968, 524)], NEGRO)
    if id == "29": z = a[490:532, 696:740]; m = np.zeros(z.shape[:2], np.uint8); cv2.ellipse(m, (21, 21), (10, 12), 0, 0, 360, 1, -1); z[..., :3] = cv2.inpaint(z[..., :3].clip(0, 255).astype(np.uint8), m, 4, cv2.INPAINT_TELEA)      # gota hecha una mancha
    if id == "16":                                  # taza: la franja de luz del borde estaba mordida
        for y in range(586, 706): c = a[y, 1152:1157, :3].mean(0); t = np.clip((1180.5 - np.arange(1158, 1183)) / 1.5, 0, 1)[:, None]; a[y, 1158:1183, :3] = a[y, 1158:1183, :3] * (1 - t) + c * t
    if id in ("24", "83", "84", "98"):              # trocitos sueltos alrededor de la cola al negar con la cabeza
        n, e, st, _ = cv2.connectedComponentsWithStats((a[..., 3] > 8).astype(np.uint8)); a[np.isin(e, [i for i in range(1, n) if st[i][4] < 600]), 3] = 0
    if id.isdigit() and not (67 <= int(id) <= 80 or 89 <= int(id) <= 94 or id == "100"): huecos(a)
    costura(a, id)
    return Image.fromarray(np.clip(a + .5, 0, 255).astype(np.uint8))
