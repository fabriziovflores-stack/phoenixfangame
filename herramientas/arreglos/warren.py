"""Arreglos de Warren Peeker sobre los dibujos ya terminados (ver herramientas/arreglos_hd.py). Coordenadas de "saca"."""
import sys
import numpy as np, cv2, scipy.ndimage as nd
from PIL import Image
AIRE, FIN = 200, 1206                                    # FIN = última fila que se ve en pantalla (el borde de abajo)
lum = lambda v: v[..., :3].astype(np.float32) @ np.float32([.3, .59, .11])
_hechos, _pelo, H, C = {}, {}, None, None                          # H = la hoja que se está arreglando, C = sus cuadros (los pone despues)
def entera(id):                                          # el dibujo entero de un gesto, ya arreglado
    from arreglos_hd import entero
    if id not in _hechos: _hechos[id] = cuerpo(np.array(entero(H, C, id)), id[:-2])
    return _hechos[id]
def mezcla(a, b, m): m = m[..., None]; return (a * (1 - m) + b * m).round().clip(0, 255).astype(np.uint8)
def zona(forma, puntos, s=1.2):                          # máscara suave de un polígono
    m = np.zeros(forma[:2], np.uint8); cv2.fillPoly(m, [np.int32(puntos)], 1); return cv2.GaussianBlur(m.astype(np.float32), (0, 0), s)
def borra(v, cajas):                                     # tapa una manchita con la piel de alrededor (con su degradado: un plano de color ajustado a la orilla)
    for x0, y0, x1, y1 in cajas:
        w = v[y0 - 7:y1 + 7, x0 - 7:x1 + 7, :3].astype(np.float32); h = w.shape[:2]; y, x = np.mgrid[:h[0], :h[1]]; dentro = (x >= 6) & (x < h[1] - 6) & (y >= 6) & (y < h[0] - 6)
        A = np.stack([x, y, np.ones(h)], -1).reshape(-1, 3).astype(np.float32); ok = (~dentro & (lum(w) > 150)).ravel()
        for _ in range(3): c = np.linalg.lstsq(A[ok], w.reshape(-1, 3)[ok], rcond=None)[0]; p = (A @ c).reshape(w.shape); ok &= np.abs(p - w).max(-1).ravel() < 14
        m = np.zeros(h, np.float32); m[7:-7, 7:-7] = 1; v[y0 - 7:y1 + 7, x0 - 7:x1 + 7, :3] = mezcla(w, p, np.clip(cv2.GaussianBlur(cv2.dilate(m, np.ones((3, 3))), (0, 0), .8) * 1.3, 0, 1))
    return v
# restos de pelo y rayitas que quedaron en la frente al mover las cejas (dibujo entero de cada gesto)
RESTOS = {"impacto": [(584, 365, 590, 376)], "silencio": [(590, 388, 600, 406), (667, 381, 687, 391)], "desesperado": [(619, 343, 633, 351), (737, 342, 747, 348)]}
# lo mismo en bocas y ojos cerrados: punta de la ceja vieja, rabillo del ojo abierto, comisuras de la boca grande
RESTOS_P = {"furioso": [(587, 407, 598, 418), (594, 429, 600, 435)], "desesperado": [(755, 397, 762, 409)], "irritado": [(734, 413, 753, 422)]}
RESTOS_B = {"nervioso": [(716, 494, 727, 504)], "revelacion": [(636, 544, 644, 554), (712, 546, 719, 555), (666, 555, 691, 560)]}
# al parpadear, las cejas bajaban y quedaban las viejas encima (cuatro cejas): se quedan quietas las del dibujo y solo se cierran los ojos.
# zona de cada ojo que se toma del parpadeo, y la fila de piel limpia sobre las pestañas con que se rellena el párpado hacia arriba
OJOS = {"impacto": [([(586, 392), (598, 388), (612, 381), (630, 378), (648, 378), (657, 381), (661, 398), (664, 414), (666, 446), (586, 446)], 414),
                    ([(695, 374), (712, 374), (722, 377), (735, 383), (745, 390), (751, 393), (755, 396), (755, 446), (690, 446), (691, 420), (693, 400)], 408)],
        "panico": [([(586, 414), (598, 411), (612, 405), (640, 401), (652, 399), (660, 401), (665, 414), (668, 430), (670, 462), (586, 462)], 428),
                   ([(699, 390), (712, 390), (727, 390), (745, 395), (757, 397), (760, 400), (760, 462), (697, 462), (697, 430), (698, 410)], 418)]}
# bocas en que el mentón no se mueve: la línea de la mandíbula es la del dibujo entero (el pegado la dejaba mordida o partida)
QUIETO = "normal testimonio incomodo irritado desesperado botones revelacion silencio panico derrotado".split()
# el pelo es el mismo dibujo en todos los gestos, solo girado; al mover las cejas quedaron puntas del flequillo rotas. Se copian de "revelacion", que está sana.
# grados, y dónde cae en este gesto el punto (680, 335) del dibujo sano; zonas en coordenadas del dibujo sano
GIRO = {'nervioso': (15, 636.0, 347.3),
    'normal': (-1, 678.3, 338.2),
    'testimonio': (13, 650.5, 344.8),
    'incomodo': (-1, 676.3, 337.2),
    'irritado': (7, 664.1, 361.0),
    'impacto': (1, 673.7, 329.8),
    'furioso': (5, 674.6, 361.8),
    'desesperado': (0, 692.0, 332.0),
    'tension': (2, 673.5, 359.9),
    'botones': (2, 691.3, 331.8),
    'silencio': (-2, 685.5, 366.3),
    'panico': (6, 670.4, 344.9),
    'derrotado': (5, 667.6, 360.8)}
PUNTA = [(738, 336), (764, 340), (764, 370), (754, 372), (744, 368), (738, 354)]
PELO = {g: [PUNTA] for g in "nervioso testimonio irritado furioso tension derrotado normal".split()} | {
    "impacto": [[(655, 322), (742, 330), (764, 340), (764, 370), (757, 371), (751, 364), (744, 357), (736, 352), (728, 348), (722, 346), (716, 345), (710, 346), (703, 348), (655, 350)], [(576, 345), (600, 345), (599, 362), (592, 371), (576, 374)]],
    "desesperado": [[(733, 332), (764, 340), (764, 372), (755, 370), (746, 356), (733, 352)]], "botones": [[(722, 328), (764, 340), (764, 364), (752, 361), (746, 353), (722, 353)]],
    "incomodo": [[(700, 326), (764, 340), (764, 372), (752, 372), (750, 355), (700, 355)]],
    "panico": [[(640, 322), (742, 330), (764, 340), (764, 370), (754, 370), (742, 361), (700, 357), (640, 356)], [(584, 322), (602, 322), (602, 352), (590, 368), (580, 368)]]}
def pelo(v, g):
    q = np.s_[280:440, 530:810]
    if g not in _pelo:
        a, x, y = GIRO[g]; c, s = np.cos(np.radians(a)), np.sin(np.radians(a)); m = np.float32([[c, -s, 680 - c * x + s * y], [s, c, 335 - s * x - c * y]]); D = entera("revelacion_c")
        o = lambda k: cv2.warpAffine(k.astype(np.float32), m, (v.shape[1], v.shape[0]), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP)[q]; _pelo[g] = o(D[..., :3]), np.clip(o(np.maximum.reduce([zona(v.shape, p) for p in PELO[g]])), 0, 1)
    v[..., :3][q] = mezcla(v[..., :3][q], *_pelo[g]); return v
# la línea de la cara se cortaba donde el pelo se junta con ella, y la de arriba de la oreja no estaba
LINEAS = {"tension": [((760.5, 400), (767.5, 406), 3)], "furioso": [((764.5, 395.5), (769.8, 402), 3)], "desesperado": [((789, 408.8), (795.5, 413.5), 2)],
    "incomodo": [((578, 383), (569.5, 404), 2.6), ((774.5, 408.5), (780.5, 410.2), 2.2), ((780.5, 410.2), (788.5, 413.8), 2)],
    "silencio": [((778, 419.5), (784, 421.8), 2.2), ((784, 421.8), (791, 427), 2)], "panico": [((777, 410.5), (783, 412.6), 2.2), ((783, 412.6), (790, 416.8), 2)]}
def raya(forma, p, q, g):                                # línea suave de p a q, de grosor g
    m = np.zeros(forma[:2], np.uint8); x, y = int(min(p[0], q[0])) - 12, int(min(p[1], q[1])) - 12; t = np.zeros((64 * 8, 64 * 8), np.uint8)
    k = lambda c: (round((c[0] - x + .5) * 8), round((c[1] - y + .5) * 8)); cv2.line(t, k(p), k(q), 255, round(g * 8)); m[y:y + 64, x:x + 64] = cv2.resize(t, (64, 64), interpolation=cv2.INTER_AREA); return m.astype(np.float32) / 255
def cuerpo(v, g):                                        # vale igual para todos los dibujos del gesto
    if g in PELO: v = pelo(v, g)
    v[FIN - 7:FIN] = v[FIN - 8]                          # el corte de abajo tenía una raya negra, y en dos gestos se veía el fondo por debajo
    if g == "silencio": v[418:429, 542:550, 3] = 0       # puntito suelto al lado del pelo
    if g == "impacto":                                   # resto del mechón viejo pegado a la ceja: piel limpia, sin tocar la línea de la ceja
        m = v[335:339, 699:704, :3].mean((0, 1)); v[339, 703:712, :3] = v[340, 703:714, :3] = v[341, 702:716, :3] = m; v[342, 704:715, :3] = v[342, 705:708, :3].mean(0)
    for l in LINEAS.get(g, []): v[..., :3] = mezcla(v[..., :3], np.float32([14, 8, 4]), raya(v.shape, *l))
    if g == "panico":                                    # la orilla del ojal de la solapa eran puntitos: una línea fina entera, como en los otros gestos
        e, _ = nd.label(lum(v) < 108, np.ones((3, 3))); ojal = np.isin(e, [i for i in np.unique(e[644:648, 754:758]) if i]); q = ((746.5, 640.3), (767.6, 652.4)); f = raya(v.shape, *q, 11) * ~nd.binary_dilation(ojal)
        v[..., :3] = mezcla(v[..., :3], np.median(v[634:640, 752:758, :3].reshape(-1, 3), 0), f); v[..., :3] = mezcla(v[..., :3], np.float32([30, 26, 14]), np.clip(raya(v.shape, *q, 7.8) - raya(v.shape, *q, 5.6), 0, 1) * .85)
    return borra(v, RESTOS.get(g, []))
def quijada(M):                                          # la línea oscura que pasa por la punta del mentón (sin la boca)
    o = lum(M) < 95; o[:500] = o[625:] = False; o[:, :600] = o[:, 765:] = False; e, _ = nd.label(o, np.ones((3, 3)))
    y = next(y for y in range(612, 540, -1) if o[y, 665:705].sum() >= 18); return cv2.GaussianBlur(cv2.dilate((e == e[y, 665:705][o[y, 665:705]][0]).astype(np.float32), np.ones((5, 5))), (0, 0), .8)
def despues(im, id):
    global H, C
    L = sys._getframe(1).f_locals
    if L["hoja"] is not H: H, C = L["hoja"], L["C"]; _hechos.clear(); _pelo.clear()
    g, k = id.rsplit("_", 1); v = cuerpo(np.array(im), g)
    if id == "revelacion_3": v[1055:1115, 236:285, 3] = 0      # botón cortado por el borde del dibujo, con sus rayitas
    if k == "c" or k.isdigit(): return Image.fromarray(v)
    M = entera(g + "_c"); r = C[id]
    if k[0] == "p":
        v = borra(v, RESTOS_P.get(g, [])); w = v
        for i, (p, f) in enumerate(OJOS.get(g, [])):
            x0, x1 = min(q[0] for q in p), max(q[0] for q in p); B = w.copy(); B[f - 45:f, x0:x1, :3] = cv2.GaussianBlur(w[f - 1:f + 2, x0:x1, :3].astype(np.float32).mean(0)[None], (0, 0), 3)
            v = np.concatenate([mezcla((v if i else M)[:470], B[:470], zona(v.shape, p, 1.6)[:470]), w[470:]])
    if k[-1] in "ma":
        v = borra(v, RESTOS_B.get(g, []))
        if g == "impacto":                               # al cerrar la boca, la línea del cuello quedaba doble: piel hasta la orilla y una sola línea
            for y in range(556 if k[-1] == "m" else 568, 592): x = 699 + int(np.argmin(v[y, 700:760, 3] > 128)); v[y, 730:x - 1, :3] = v[max(y, 572 if k[-1] == "m" else 584), 725:729, :3].mean(0); v[y, x - 1:x + 1, :3] = 36, 20, 10
        if g in QUIETO: v = mezcla(v, M, quijada(M))
    # el pedazo pinta solo donde de verdad cambia, y se apaga hacia sus orillas: sin rectángulo a la vista ni titileo
    x0, y0, w, h = r[4] + AIRE, r[5] + AIRE, r[2], r[3]; q = np.s_[y0:y0 + h, x0:x0 + w]; dif = np.abs(v[q].astype(int) - M[q]).max(-1)
    d = dif > 9; e, n = nd.label(nd.binary_closing(d, iterations=2)); s = nd.sum(d, e, range(n + 1)); d &= s[e] >= 14
    a = cv2.GaussianBlur(cv2.dilate(d.astype(np.float32), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9))), (0, 0), 1.5); y, x = np.mgrid[:h, :w]
    a *= np.clip(np.minimum(np.minimum(x, w - 1 - x), np.minimum(y, h - 1 - y)) / 5, 0, 1)
    a = np.maximum(a, np.clip(cv2.GaussianBlur(cv2.dilate((dif > 40).astype(np.float32), np.ones((5, 5))), (0, 0), .8) * 1.2, 0, 1)); v[..., 3][q] = (v[..., 3][q] * a).round(); return Image.fromarray(v)
# quiebre: el primer cuadro del estallido pintaba los botones dos veces (los que ya vuelan y los del dibujo de abajo: seis). Van los 5 cuadros de la guía con los tres botones
_boca = lambda g: [[f"{g}_{k}", t, 0] for k, t in zip("mamcmamc", (5, 8, 5, 9, 5, 9, 6, 12))]
GESTOS = {"quiebre": {"entrada": [["desesperado_c", 18, 0], ["tension_c", 10, 0], ["botones_2", 5, 0], ["revelacion_1", 3, 0], ["revelacion_2", 3, 0], ["revelacion_3", 3, 0], ["revelacion_c", 7, 0], ["silencio_c", 54, 0], ["panico_c", 10, 0]],
    "parpadeo": [["derrotado_p", 6, 0]], "habla": _boca("derrotado"), "base": ["derrotado_c", 1, 0], "impacto": 28, "off": [0, 0], "ojos": {"derrotado_c": "derrotado_p", "derrotado_a": "derrotado_pa", "derrotado_m": "derrotado_pm"}}}
