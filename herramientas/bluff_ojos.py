"""Los ojos de Bluff: al agrandar sus dibujos el iris quedaba como una mancha y de distinto color según la pose (azul, verdoso, negro).
Aquí se dibujan de nuevo dentro de la misma abertura: iris gris azulado, pupila, brillo y sombra del párpado; no cambian ni la mirada ni la forma. Lo usa bluff_hd.py.
OJOS: {dibujo: [(x, y, radio) del iris]} en el dibujo x4 (2048x1536). Los demás dibujos con esa misma cara se calzan solos."""
import numpy as np, cv2
from PIL import Image, ImageDraw
OJOS = {}      # caja de 120x80 alrededor de (x, y); el iris va en décimas de ese recuadro
def _t(q, x, y, cx, cy, r): OJOS.setdefault(q, []).append((x - 60 + cx / 4, y - 40 + cy / 4, r / 4))
for a in (("000", 911, 418, 260, 145, 57), ("000", 1055, 390, 254, 140, 64), ("004", 904, 403, 266, 140, 60), ("004", 1056, 392, 247, 138, 62), ("009", 841, 435, 398, 160, 62), ("011", 897, 405, 266, 192, 57),
          ("011", 1048, 373, 218, 200, 60), ("014", 903, 410, 257, 187, 58), ("014", 1048, 383, 248, 187, 64), ("016", 735, 440, 206, 187, 36), ("016", 872, 400, 139, 192, 37), ("017", 738, 424, 270, 190, 38),
          ("017", 860, 384, 284, 180, 46), ("019", 765, 422, 298, 196, 37), ("019", 896, 382, 290, 185, 50), ("023", 890, 396, 247, 188, 60), ("023", 1030, 366, 243, 202, 63), ("026", 910, 407, 238, 180, 60), ("026", 1048, 377, 240, 198, 64),
          ("027", 880, 414, 295, 146, 57), ("027", 1026, 388, 297, 140, 58), ("028", 905, 418, 241, 159, 40), ("028", 1046, 387, 238, 159, 42), ("029", 1000, 425, 242, 163, 37), ("029", 1140, 391, 242, 160, 38), ("030", 883, 410, 240, 161, 41), ("030", 1025, 380, 232, 158, 42),
          ("032", 900, 445, 252, 140, 56), ("032", 1065, 428, 213, 155, 58), ("033", 900, 572, 247, 148, 60), ("033", 1063, 555, 233, 148, 53), ("035", 898, 402, 243, 145, 60), ("035", 1045, 385, 243, 145, 64)): _t(*a)
def pinta(c, x, y, r):
    """c = color (float) del dibujo x4; se repinta el ojo cuyo iris está en (x, y)"""
    X, Y = int(x) - 70, int(y) - 45; b = c[Y:Y+90, X:X+140].copy(); L = b @ np.array((.3, .59, .11), np.float32); mx, mn = b.max(-1), b.min(-1); yy, xx = np.mgrid[:90, :140]; d = np.hypot(xx - (x - X), yy - (y - Y))
    blanco = (L > 188) & (mx - mn < .24 * mx); n, e = cv2.connectedComponents(blanco.astype(np.uint8)); toca = np.unique(e[(d < r + 7) & blanco]); toca = [i for i in toca if i and (e == i).sum() > 25]
    m = np.isin(e, toca) | ((d < r + 1) & (b[..., 2] >= b[..., 0] - 2) & (L > 24)); p = cv2.convexHull(np.argwhere(m)[:, ::-1].astype(np.int32))[:, 0].astype(np.float32)
    k = 8; x, y = x - X, y - Y; im = Image.new("RGB", (140 * k, 90 * k), (246, 245, 252)); g = ImageDraw.Draw(im); E = lambda cx, cy, a, h, col: g.ellipse([(cx - a) * k, (cy - h) * k, (cx + a) * k, (cy + h) * k], fill=col)
    arr = lambda q, dy: [(float(u + .5) * k, float(v + .5 + dy) * k) for u, v in q]
    som = Image.new("L", im.size, 255); ImageDraw.Draw(som).polygon(arr(p, np.clip(np.ptp(p[:, 1]) * .2, 2.5, 5)), fill=0); im.paste((198, 194, 222), (0, 0), som); g = ImageDraw.Draw(im)      # sombra del párpado sobre el blanco
    E(x, y, r, r, (15, 17, 25)); q = r - max(1.5, r * .13); E(x, y, q, q, (46, 66, 84))
    luz = Image.new("L", im.size, 0); h = ImageDraw.Draw(luz); h.ellipse([(x - q * .86) * k, (y - q * .5) * k, (x + q * .86) * k, (y + q * .9) * k], fill=255); im.paste((104, 138, 158), (0, 0), luz)      # luz de abajo
    E(x, y - r * .06, r * .47, r * .5, (10, 11, 17)); som = Image.new("L", im.size, 0); h = ImageDraw.Draw(som); h.ellipse([(x - q) * k, (y - q) * k, (x + q) * k, (y + q) * k], fill=255); corte = Image.new("L", im.size, 0); ImageDraw.Draw(corte).polygon(arr(p, r * .42), fill=255)
    im.paste((17, 20, 30), (0, 0), Image.fromarray(np.minimum(np.asarray(som), 255 - np.asarray(corte))))                                                                     # el párpado oscurece la parte de arriba del iris
    bx = x - r * .36; en = [v for v in np.arange(0, 90, .25) if cv2.pointPolygonTest(p, (float(bx), float(v)), False) >= 0]; E(bx, max(y - r * .12, en[0] + r * .3) if en else y - r * .12, r * .23, r * .25, (250, 250, 255));      # el brillo, siempre bajo el párpado
    E(x + r * .36, y + r * .42, r * .11, r * .11, (196, 214, 226))
    a = Image.new("L", im.size, 0); ImageDraw.Draw(a).polygon(arr(p, 0), fill=255); s = lambda t: np.asarray(t.resize((140, 90), Image.LANCZOS)).astype(np.float32); a = (s(a) / 255)[..., None]
    b = b * (1 - a) + s(im) * a; roja = (b[..., 0] > 120) & (b[..., 0] - b[..., 1] > .62 * b[..., 0]) & (d > r + 3); b[roja] = b[roja] * .35 + np.array((168, 96, 66), np.float32) * .65      # la rayita roja del párpado, café como las demás
    c[Y:Y+90, X:X+140] = b
def ojos(c, trae, n):
    """todos los ojos del dibujo n; trae(q) = el x4 de otro dibujo, para buscar esa misma cara"""
    if n in OJOS:
        for o in OJOS[n]: pinta(c, *o)
        return len(OJOS[n])
    g = c.clip(0, 255).astype(np.uint8); hay = []
    for q, l in OJOS.items():
        R = trae(q)
        for x, y, r in l:
            X, Y = int(x) - 45, int(y) - 22; t = R[Y:Y+44, X:X+90]; z = g[max(Y - 40, 0):Y + 84, X - 90:X + 180]; _, v, _, (u, w) = cv2.minMaxLoc(cv2.matchTemplate(z, t, cv2.TM_CCOEFF_NORMED)); hay.append((v, x + u - 90, y + w - min(40, Y), r))
    hay.sort(reverse=True); pon = []
    for h in hay:
        if h[0] > .93 and all(abs(h[1] - o[1]) > 50 for o in pon): pon.append(h)
    for _, *o in pon: pinta(c, *o)
    return [round(h[0], 3) for h in pon] or round(hay[0][0], 3)
def dientes(c):
    """dientes parejos, sin las rayitas que dejó el agrandado (como en el resto de los personajes)"""
    b = c[480:645, 790:1130]; L = b @ np.array((.3, .59, .11), np.float32); w = ((L > 150) & (b.max(-1) - b.min(-1) < .2 * b.max(-1))).astype(np.uint8); n, e, st, _ = cv2.connectedComponentsWithStats(cv2.morphologyEx(w, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)))
    k = 0
    for i in range(1, n):
        x, y, a, h, ar = st[i]
        if not (60 < a < 170 and 12 < h < 75 and ar > 900 and x > 2 and y > 2 and x + a < 338 and y + h < 163): continue
        q = cv2.convexHull(np.argwhere(e == i)[:, ::-1].astype(np.int32)); m = np.zeros(L.shape, np.uint8); cv2.fillConvexPoly(m, q, 1); m = cv2.erode(m, np.ones((3, 3), np.uint8)).astype(np.float32); m = cv2.GaussianBlur(m, (0, 0), .8)[..., None]
        b[:] = b * (1 - m) + np.array((246, 245, 252), np.float32) * m; k += 1
    return k
