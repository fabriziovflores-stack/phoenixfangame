"""Arreglos de Raskolnikov (se aplican con herramientas/arreglos_hd.py sobre la hoja ya terminada; los originales no se tocan).
Al hablar o parpadear, cada dibujo venía con la cabeza corrida unos píxeles, otro iris y restos del pegado: aquí cada boca y cada parpadeo se arma
sobre el dibujo quieto de su gesto (BOCA, OJO), así que solo cambian la boca y el ojo. El iris se dibuja de nuevo, igual en todos (IRIS)."""
import sys
import numpy as np, cv2
from PIL import Image, ImageDraw
A = np.array
def _hoja():      # la hoja y el índice con que trabaja arregla(), para poder tomar pedazos de otro dibujo
    f = sys._getframe()
    while not ("hoja" in f.f_locals and "C" in f.f_locals): f = f.f_back
    return f.f_locals["hoja"], f.f_locals["C"]
_c, _l = {}, {}
def trae(i):
    if i not in _c:
        from arreglos_hd import entero
        _c[i] = np.asarray(entero(*_hoja(), i)).astype(np.float32)
    return _c[i]
def mascara(forma, poli, s):
    m = Image.new("L", (forma[1], forma[0])); ImageDraw.Draw(m).polygon([tuple(map(float, p)) for p in poli], fill=255)
    return cv2.GaussianBlur(np.asarray(m).astype(np.float32) / 255, (0, 0), s)
def mueve(a, W):  # W lleva un punto del dibujo de destino al de origen
    p = a.copy(); p[..., :3] *= p[..., 3:] / 255; p = cv2.warpAffine(p, A(W, np.float32), (a.shape[1], a.shape[0]), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP).clip(0, 255)
    p[..., :3] = np.where(p[..., 3:] > 0, p[..., :3] * 255 / np.maximum(p[..., 3:], 1), 0).clip(0, 255); return p
def pon(c, src, W, poli, s=1.3):
    """pega sobre c el pedazo poli (coordenadas de c) de src"""
    p = src if W is None else mueve(src, W); m = mascara(c.shape, poli, s)[..., None]; c[..., :3] = c[..., :3] * (1 - m) + p[..., :3] * m; return c
def calza(a, b):  # semejanza que lleva los puntos a (destino) a los puntos b (origen)
    (x0, y0), (x1, y1) = a; (u0, v0), (u1, v1) = b; z = complex(u1 - u0, v1 - v0) / complex(x1 - x0, y1 - y0); t = complex(u0, v0) - z * complex(x0, y0)
    return [[z.real, -z.imag, t.real], [z.imag, z.real, t.imag]]
corre = lambda dx, dy: [[1, 0, dx], [0, 1, dy]]

# --- ojos: centro del iris de cada dibujo quieto y de las entradas
IRIS = {"0": (818.6, 433.6), "3": (818.7, 434.4), "6": (812.3, 432.8), "7": (819.7, 430.4), "30": (832.2, 436.4), "10": (842, 423.2), "12": (851.6, 421.4), "28": (837.3, 436.4), "27": (829.9, 440.1),
        "15": (786.7, 428.6), "17": (767.2, 425), "31": (832.4, 436.1), "32": (819.7, 436.1), "35": (810.3, 434.8), "22": (741.6, 477.1), "24": (913.2, 419.3), "25": (641.7, 594.7)}
R = 7.4
TAPA = {"28": (829, 437.6, 859.5, 429.6)}      # el párpado a medio bajar de «lectura»: por encima de esta línea no se pinta
def iris(c, x, y, tapa=None, r=R):
    X, Y = int(x) - 50, int(y) - 32; b = c[Y:Y+64, X:X+100, :3].copy(); L = b @ A((.3, .59, .11), np.float32); mx, mn = b.max(-1), b.min(-1); yy, xx = np.mgrid[:64, :100]; x, y = x - X, y - Y; d = np.hypot(xx - x, yy - y)
    blanco = (L > 176) & (mx - mn < .17 * mx); n, e = cv2.connectedComponents(blanco.astype(np.uint8)); toca = [i for i in np.unique(e[(d < r + 5) & blanco]) if i and (e == i).sum() > 8]
    gris = (d < r + .8) & (mx - mn < .3 * mx + 8) & (L > 44); m = np.isin(e, toca) | gris
    if tapa: m &= yy + Y > tapa[1] + (xx + X - tapa[0]) * (tapa[3] - tapa[1]) / (tapa[2] - tapa[0])
    p = cv2.convexHull(np.argwhere(m)[:, ::-1].astype(np.int32))[:, 0].astype(np.float32)
    k = 8; im = Image.new("RGB", (100 * k, 64 * k), (246, 245, 252)); g = ImageDraw.Draw(im); caja = lambda cx, cy, a, h: [(cx - a) * k, (cy - h) * k, (cx + a) * k, (cy + h) * k]; arr = lambda dy: [(float(u + .5) * k, float(v + .5 + dy) * k) for u, v in p]
    def capa(dib, col): z = Image.new("L", im.size, 0); dib(ImageDraw.Draw(z)); im.paste(col, (0, 0), z)
    som = Image.new("L", im.size, 255); ImageDraw.Draw(som).polygon(arr(2.2), fill=0); im.paste((200, 197, 222), (0, 0), som)                      # sombra del párpado en el blanco
    a = r * .95; capa(lambda q: q.ellipse(caja(x, y, a, r), fill=255), (20, 22, 32)); capa(lambda q: q.ellipse(caja(x, y, a - 1.3, r - 1.3), fill=255), (66, 76, 101))
    capa(lambda q: q.ellipse(caja(x, y + r * .22, a * .7, r * .62), fill=255), (112, 124, 150)); capa(lambda q: q.ellipse(caja(x, y - r * .06, a * .44, r * .47), fill=255), (12, 12, 19))
    disco = Image.new("L", im.size, 0); ImageDraw.Draw(disco).ellipse(caja(x, y, a - .6, r - .6), fill=255); baja = Image.new("L", im.size, 0); ImageDraw.Draw(baja).polygon(arr(2.6), fill=255)
    im.paste((22, 23, 34), (0, 0), Image.fromarray(np.minimum(np.asarray(disco), 255 - np.asarray(baja))))                                            # y sobre el iris
    capa(lambda q: q.ellipse(caja(x + r * .3, y + r * .02, r * .24, r * .27), fill=255), (250, 250, 255)); capa(lambda q: q.ellipse(caja(x - r * .36, y + r * .46, r * .13, r * .12), fill=255), (190, 206, 226))
    al = Image.new("L", im.size, 0); ImageDraw.Draw(al).polygon(arr(0), fill=255); s = lambda t: np.asarray(t.resize((100, 64), Image.LANCZOS)).astype(np.float32); al = (s(al) / 255)[..., None]
    c[Y:Y+64, X:X+100, :3] = b * (1 - al) + s(im) * al; return c

# --- cada boca abierta y cada ojo cerrado, puestos sobre el dibujo quieto de su gesto: (quieto, de dónde sale, cómo se calza, qué pedazo)
B0, B3 = [(783, 516), (799, 498), (828, 488), (850, 487), (859, 492), (860, 512), (853, 530), (838, 545), (820, 549), (803, 548), (792, 533)], [(783, 520), (795, 507), (830, 499), (855, 507), (855, 525), (845, 545), (806, 550), (799, 543), (789, 528)]
O0 = [(774, 435), (812, 394), (835, 389), (866, 391), (868, 440), (845, 456), (800, 457), (777, 448)]
L0, L3 = ((788.6, 524), (854, 499.3)), ((790, 523.6), (840, 519.3))                 # puntas de la boca cerrada: sonrisa (0) y seria (3)
L10, L12, L28 = ((797.6, 517.2), (869.6, 494)), ((814, 517), (880, 492.2)), ((805.7, 523.6), (852.8, 520))
def lleva(p, a, b): return [tuple(A(calza(a, b)) @ (x, y, 1)) for x, y in p]        # el mismo pedazo, visto en el otro dibujo
BOCA = {"2": ("0", "2", None, B0), "5": ("3", "5", None, B3), "11": ("10", "2", calza(L10, L0), lleva(B0, L0, L10)), "14": ("12", "2", calza(L12, L0), lleva(B0, L0, L12)), "29": ("28", "5", calza(L28, L3), lleva(B3, L3, L28)),
        "16": ("15", "16", None, [(751, 519), (757, 508), (790, 499), (812, 497), (826, 506), (827, 524), (815, 540), (799, 556), (776, 556), (768, 543)]),
        "33": ("35", "33", corre(3.9, -1.6), [(777, 526), (783, 514), (812, 503), (838, 494), (853, 496), (851, 518), (845, 535), (830, 552), (832, 562), (804, 562), (799, 550)]), "34": ("35", "34", corre(3.2, 0), [(777, 526), (783, 514), (812, 503), (838, 494), (853, 496), (850, 518), (838, 533), (820, 546), (795, 546), (790, 535)]),
        "26": ("25", "26", [[.9999, .0138, -14.35], [-.0138, .9999, 1.4996]], [(602, 682), (610, 668), (638, 657), (661, 654), (682, 661), (694, 676), (698, 690), (691, 706), (675, 719), (655, 726), (640, 726), (628, 714)])}
OJO = {"1": ("0", "1", None, O0), "4": ("3", "4", None, O0), "36": ("6", "4", corre(5.08, 1.08), [(x - 5, y - 1) for x, y in O0]), "39": ("7", "39", None, O0), "37": ("28", "37", None, [(793, 438), (830, 398), (850, 392), (880, 394), (880, 440), (858, 456), (815, 458), (794, 449)]),
       "13": ("12", "13", None, [(809, 427), (850, 384), (870, 379), (894, 383), (894, 430), (866, 446), (826, 448), (808, 439)]), "9": ("10", "9", [[.99993, -.01198, 9.42677], [.01198, .99993, -10.91767]], [(803, 425), (843, 385), (862, 379), (893, 383), (893, 430), (860, 446), (822, 448), (803, 437)])}
OJO["38"] = ("11", "9") + OJO["9"][2:]

def limpia(c, *polis):
    """borra rayitas sueltas sobre la piel (restos de pestañas y sombras que dejó el agrandado)"""
    for p in polis:
        x0, y0 = [int(min(v)) - 5 for v in zip(*p)]; x1, y1 = [int(max(v)) + 6 for v in zip(*p)]; m = Image.new("L", (x1 - x0, y1 - y0)); ImageDraw.Draw(m).polygon([(x - x0, y - y0) for x, y in p], fill=255)
        z = c[y0:y1, x0:x1, :3]; z[:] = cv2.inpaint(z.round().clip(0, 255).astype(np.uint8), np.asarray(m), 3, cv2.INPAINT_TELEA)
LIMPIA = {"1": [[(804, 442), (804, 438), (810, 433), (813, 433), (813, 437), (808, 442)]], "4": [[(804, 439), (804, 437), (807, 431), (811, 431), (811, 435), (808, 439)]], "13": [[(833, 435), (836, 425), (838, 423), (841, 423), (840, 430), (837, 435)]],
          "37": [[(824, 442), (824, 440), (827, 434), (831, 434), (831, 438), (828, 442)], [(793, 433), (804, 433), (804, 441), (800, 441), (793, 437)]], "39": [[(804, 442), (804, 438), (810, 433), (814, 433), (814, 437), (809, 442)]], "28": [[(825, 445), (832, 445), (832, 448), (825, 448)]]}
def lengua(c, p):
    """la lengua salía anaranjada en algunas bocas: del mismo rojo que las demás"""
    m = mascara(c.shape, p, .6)[..., None]; v = c[..., :3]; L = v @ A((.3, .59, .11), np.float32); s = (v[..., 0] - v[..., 2] > 12) & (v[..., 0] - v[..., 1] > 14) & (L < 175); t = ((L - 42) / 88).clip(0, 1)[..., None]
    n = (A((88, 10, 36), np.float32) * (1 - t) + A((184, 52, 82), np.float32) * t) * (L[..., None] / 42).clip(0, 1); m = m * cv2.GaussianBlur(s.astype(np.float32), (0, 0), .6)[..., None]; c[..., :3] = v * (1 - m) + n * m
LENGUA = {"16": [(757, 517), (790, 508), (812, 503), (823, 508), (823, 520), (813, 534), (797, 543), (775, 543)], "33": [(784, 524), (812, 512), (838, 506), (847, 512), (848, 528), (842, 543), (838, 549), (809, 550), (806, 548)]}

def crudo(i):
    """el dibujo de origen, ya sin rayitas ni lengua naranja"""
    if "+" + i not in _c:
        c = trae(i).copy(); limpia(c, *LIMPIA.get(i, ()))
        if i in LENGUA: lengua(c, LENGUA[i])
        if i == "37": z = mascara(c.shape, [(797, 431.4), (802, 427.6), (808.5, 424.9), (808.5, 430.2), (803.5, 431.4)], .5)[..., None]; c[..., :3] = c[..., :3] * (1 - z) + A((9, 6, 6)) * z     # la ceja venía cortada
        if i == "15":      # de la nariz para arriba, la cabeza del 16: la del 15 tenía una mancha verde en la cinta de la boina
            m = ((502 - np.arange(c.shape[0])) / 12 + .5).clip(0, 1)[:, None, None]; m = m * (np.arange(c.shape[1]) > 660)[None, :, None]; c = c * (1 - m) + trae("16") * m
        _c["+" + i] = c.astype(np.float32)
    return _c["+" + i]
def listo(i):
    if i not in _l:
        q = BOCA.get(i) or OJO.get(i); c = (listo(q[0]) if q else crudo(i)).copy()
        if q: pon(c, crudo(q[1]), *q[2:])
        if i in IRIS: iris(c, *IRIS[i], TAPA.get(i))
        _l[i] = c
    return _l[i]
def despues(im, id):
    return Image.fromarray(listo(id).round().clip(0, 255).astype(np.uint8), "RGBA")

# --- «presión» no traía boca para hablar (pedido del dueño: tras el daño, habla en presión). La boca cerrada es la de dientes apretados del 25, calzada en el 22;
#     los tiempos de la boca son los de su golpe en la mesa (26:12 25:6 26:9 25:6)
def nuevos(trae):
    c, b = (np.asarray(trae(i)).astype(np.float32) for i in ("22", "25"))
    pon(c, b, [[.97586, -.03402, -70.3], [.03402, .97586, 100.1]], [(717, 561), (724, 551), (752, 546), (778, 549), (793, 566), (793, 585), (778, 602), (756, 611), (745, 606), (732, 590), (724, 573)], 1)
    return {"40": ("22", Image.fromarray(c.round().clip(0, 255).astype(np.uint8), "RGBA"))}
GESTOS = {"presion": {"entrada": [[15, 14, 0], [17, 7, 0], [21, 22, 0], [22, 10, 0], [21, 13, 0]], "habla": [[22, 12, 0], [40, 6, 0], [22, 9, 0], [40, 6, 0]], "base": [40, 1, 0], "impacto": 21, "off": [0, 0]}}
