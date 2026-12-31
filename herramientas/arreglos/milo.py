"""Gean Hertz (hoja milo): lo que se veía mal en el juego. Coordenadas de «saca» (ver arreglos_hd.py)."""
import numpy as np, cv2
from scipy.interpolate import CubicSpline
from PIL import Image
# Lo que de verdad cambia al hablar y al parpadear. El resto del pedazo se hace transparente: ahí manda el dibujo madre.
BOCA = {"firme": [(606, 484), (640, 483), (653, 491), (653, 503), (645, 505), (620, 509), (606, 502)],
        "alza": [(605, 486), (639, 486), (650, 494), (650, 502), (642, 506), (620, 511), (606, 502)],
        "saludo": [(613, 499), (682, 469), (690, 470), (687, 480), (669, 501), (642, 517), (629, 516), (613, 510)],
        "entusiasmo": [(599, 494), (684, 460), (690, 460), (690, 468), (677, 489), (662, 502), (632, 514), (606, 504), (599, 503)],
        "cabizbajo": [(594, 563), (598, 549), (619, 546), (635, 547), (649, 559), (646, 565), (612, 569)],
        "nervioso": [(604, 547), (608, 533), (648, 525), (663, 527), (673, 539), (669, 547), (625, 555), (610, 553)],
        "suplica": [(608, 528), (610, 507), (623, 498), (647, 499), (658, 506), (665, 515), (665, 525)],
        "presumido": [(620, 497), (621, 487), (698, 458), (703, 458), (703, 464), (688, 480), (665, 496), (646, 504)]}
OJOS = {"firme": ([(563, 418), (567, 410), (600, 418), (606, 421), (606, 441), (570, 437)], [(626, 416), (627, 411), (654, 398), (668, 399), (680, 407), (680, 412), (672, 425), (655, 430), (639, 431), (629, 426)]),
        "alza": ([(566, 418), (571, 409), (585, 405), (597, 407), (607, 416), (607, 434), (577, 438), (571, 434)], [(627, 408), (629, 401), (671, 398), (680, 410), (673, 421), (659, 427), (636, 428), (630, 423)]),
        "saludo": ([(568, 421), (577, 414), (598, 412), (616, 420), (616, 439), (610, 441), (587, 446), (577, 439)], [(636, 418), (640, 403), (680, 399), (690, 405), (691, 412), (681, 429), (644, 435), (637, 428)]),
        "nervioso": ([(553, 447), (561, 436), (576, 431), (588, 432), (602, 441), (602, 464), (589, 472), (568, 470), (560, 467)], [(621, 446), (622, 436), (628, 427), (660, 426), (679, 442), (668, 458), (651, 463), (637, 462), (623, 457)]),
        "suplica": ([(562, 438), (574, 416), (590, 411), (606, 417), (613, 428), (613, 435), (603, 445), (582, 451), (568, 449)], [(632, 413), (635, 405), (643, 400), (674, 406), (688, 421), (685, 427), (665, 437), (643, 439), (633, 433)])}
# La línea del puente de la nariz (y, x), al lado del ojo: siempre la del dibujo madre, para que no salte al parpadear.
NARIZ = {"firme": [(405, 595), (410, 595), (414, 597.5), (418, 601), (420, 602), (426, 602), (430, 601), (434, 600.7), (440, 599.7), (446, 598.5)],
         "alza": [(404, 595), (407, 598), (410, 600), (413, 601.5), (416, 603), (419, 603), (424, 602.2), (430, 601.7), (437, 601), (443, 600)],
         "saludo": [(413, 606), (416, 608), (419, 610), (423, 611.4), (426, 612), (434, 612), (440, 612), (449, 611)],
         "nervioso": [(429, 586), (435, 590), (438, 592), (441, 594), (444, 596), (447, 597), (450, 598), (462, 598), (468, 597), (474, 596)],
         "suplica": [(410, 599), (413, 601), (416, 603), (422, 606), (428, 608), (431, 609), (434, 609), (437, 608), (443, 607), (449, 606), (455, 604.5)]}
def zona(forma, poli, crece=1.5, rampa=2.5):
    """1 dentro del polígono, 0 afuera, con el borde suave"""
    m = np.ones(forma, np.uint8); cv2.fillPoly(m, [np.array(poli, np.int32)], 0); return np.clip(1-(cv2.distanceTransform(m, cv2.DIST_L2, 5)-crece)/rampa, 0, 1)
def cable(v):
    """entusiasmo: al resorte del cable le faltaba una vuelta (quedaba cortado, con puntas sueltas): se pinta la chaqueta detrás y se une con una vuelta igual a las otras"""
    x0, y0 = 505, 655; z = v[y0:y0+75, x0:x0+65, :3].astype(float); y, x = np.mgrid[y0:y0+75, x0:x0+65].astype(float)
    sombra, luz = [np.median(v[c][..., :3].reshape(-1, 3), 0) for c in (np.s_[695:705, 516:523], np.s_[692:700, 550:553])]
    k = np.clip((x-522-(y-677)*.74+5)/10, 0, 1)[..., None]; tela = sombra*(1-k)+luz*k; S = z.shape[:2]
    m = zona(S, [(p-x0, q-y0) for p, q in [(522, 684), (528, 680), (545, 684), (548, 687), (548, 702), (546, 712), (536, 714), (527, 707), (523, 697)]], 0, 1.5)[..., None]; z = z*(1-m)+tela*m
    P = np.array([(534.6, 671.2), (539.8, 674.6), (541.6, 677.8), (539, 681.7), (532.7, 687), (530.4, 692), (533.4, 696.6), (541, 702.2), (546.2, 706.6), (547.5, 711), (545, 715.4), (540, 719.5)])
    c = CubicSpline(np.arange(len(P)), P)
    for a, b, ancho, color in ((1.4, 9.6, 8.6, (18, 13, 8)), (.6, 10.4, 5.2, (43, 42, 40))):              # borde y cuerpo, como el resto del cable
        g = np.zeros((S[0]*8, S[1]*8), np.uint8); cv2.polylines(g, [((c(np.linspace(a, b, 120))-(x0, y0)+.5)*8).round().astype(np.int32)], False, 255, int(ancho*8), cv2.LINE_AA)
        q = cv2.resize(g, S[::-1], interpolation=cv2.INTER_AREA)[..., None]/255.; z = z*(1-q)+np.array(color)*q
    v[y0:y0+75, x0:x0+65, :3] = z.round().clip(0, 255)
def despues(im, id):
    g, _, k = id.partition("_"); v = np.array(im); S = v.shape[:2]
    if k == "c":
        if g == "entusiasmo": cable(v)
        return Image.fromarray(v)
    m = np.zeros(S)
    if "p" in k:                                                                          # ojos cerrados
        iz, de = OJOS[g]; y, x = np.mgrid[:S[0], :S[1]]; xl = np.interp(np.arange(S[0]), *zip(*NARIZ[g]))[:, None]
        if g == "firme":                                                                  # traía la línea de la nariz dos veces, con un escalón: se borra la de más
            o = v.copy()
            for f in range(420, 443):
                c = int(round(xl[f, 0]))-6; 
                for j in range(1, 6): v[f, c+j] = o[f+round(.36*j), c]
        m = np.maximum(zona(S, iz)*np.clip(xl-1-x, 0, 1), zona(S, de))
    if k != "p": m = np.maximum(m, zona(S, BOCA[g]))
    v[..., 3] = (v[..., 3]*m).round(); return Image.fromarray(v)
