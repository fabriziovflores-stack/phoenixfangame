"""Arreglos de Remi (ver herramientas/arreglos_hd.py). Coordenadas de "saca" (con 200 de aire).
Los parpadeos y las bocas son pedazos que el juego pinta sobre su dibujo madre (_c): aquí se limpian y se les deja solo lo que de verdad cambia."""
import sys
import numpy as np, cv2
from PIL import Image, ImageDraw
import scipy.ndimage as nd, scipy.sparse as sp
from scipy.sparse.linalg import spsolve
_listos = {}
def _otro(i):      # otro dibujo de la misma hoja, ya arreglado (arregla() tiene a mano la hoja y su tabla)
    if i not in _listos:
        f = sys._getframe(1)
        while "hoja" not in f.f_locals or "C" not in f.f_locals: f = f.f_back
        from arreglos_hd import entero
        _listos[i] = _cuerpo(np.asarray(entero(f.f_locals["hoja"], f.f_locals["C"], i)).astype(np.float32), i)
    return _listos[i]
def _zona(p, H, W):      # polígono con borde suave (0 a 1)
    k = 4; im = Image.new("L", (W, H)); x0, y0 = int(min(q[0] for q in p)) - 2, int(min(q[1] for q in p)) - 2; w, h = int(max(q[0] for q in p)) + 3 - x0, int(max(q[1] for q in p)) + 3 - y0
    g = Image.new("L", (w * k, h * k)); ImageDraw.Draw(g).polygon([((x - x0 + .5) * k, (y - y0 + .5) * k) for x, y in p], fill=255); im.paste(g.resize((w, h), Image.BOX), (x0, y0)); return np.asarray(im).astype(np.float32) / 255
def _es_piel(a): r, g, b = a[..., 0], a[..., 1], a[..., 2]; return (r > 218) & (g > 138) & (b > 92) & (r - b > 45) & (a[..., 3] > 250)
def piel(a, *zonas):      # borra lo que haya en la zona y sigue la piel de alrededor (con su sombra)
    for p in zonas:
        m = _zona(p, *a.shape[:2]) > .5; ys, xs = np.where(m); z = np.s_[ys.min() - 4:ys.max() + 5, xs.min() - 4:xs.max() + 5]; m = m[z]; v = a[z]; sabe = nd.binary_dilation(m, iterations=2) & ~m & _es_piel(v); n = int(m.sum()); num = -np.ones(m.shape, int); num[m] = np.arange(n)
        fil, col, dat, B = [], [], [], np.zeros((n, 3)); dia = np.full(n, 1e-6); yy, xx = np.where(m)
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            j = num[yy + dy, xx + dx]; d = j >= 0; fil.append(np.where(d)[0]); col.append(j[d]); dat.append(-np.ones(d.sum())); dia += d; s = sabe[yy + dy, xx + dx]; dia += s; B[s] += v[yy + dy, xx + dx][s][:, :3]
        M = sp.csr_matrix((np.concatenate(dat + [dia]), (np.concatenate(fil + [np.arange(n)]), np.concatenate(col + [np.arange(n)]))), (n, n))
        v[m, :3] = np.stack([spsolve(M, B[:, k]) for k in range(3)], -1); v[m, 3] = 255
def copia(a, b, *zonas):      # esa zona, igual que en el dibujo b
    for p in zonas: m = _zona(p, *a.shape[:2])[..., None]; a[:] = a * (1 - m) + b * m
def trazo(a, p, grueso=2., color=(48, 14, 10)):      # sigue una línea cortada
    k = 8; x0, y0 = int(min(q[0] for q in p)) - 4, int(min(q[1] for q in p)) - 4; w, h = int(max(q[0] for q in p)) + 5 - x0, int(max(q[1] for q in p)) + 5 - y0
    t = np.linspace(0, 1, 40)[:, None]; P = np.array(p, float); c = P[0] * (1 - t) ** 2 + (4 * P[1] - P[0] - P[2]) / 2 * 2 * t * (1 - t) + P[2] * t ** 2; g = Image.new("L", (w * k, h * k)); d = ImageDraw.Draw(g)      # curva que pasa por los tres puntos
    for x, y in c: X, Y, r = (x - x0) * k, (y - y0) * k, grueso * k / 2; d.ellipse([X - r, Y - r, X + r, Y + r], fill=255)
    m = (np.asarray(g.resize((w, h), Image.BOX)).astype(np.float32) / 255)[..., None]; v = a[y0:y0 + h, x0:x0 + w]; v[..., :3] = v[..., :3] * (1 - m) + np.array(color) * m
def tinta(a, p, color): m = _zona(p, *a.shape[:2])[..., None]; a[..., :3] = a[..., :3] * (1 - m) + np.array(color) * m
def lengua(a, x, y, u=72):      # la lengua había quedado del color de la piel (al hablar pasaba de roja a beige): del mismo rojo que las demás
    z = np.s_[y - 55:y + 56, x - 55:x + 56]; v = a[z]; L = v[..., 0] * .3 + v[..., 1] * .59 + v[..., 2] * .11; e, _ = nd.label(L > u); m = e == e[55, 55]
    if not 60 < m.sum() < 2600: print("  ojo: lengua abierta en", x, y, m.sum()); return
    m = nd.binary_dilation(m, iterations=1); r, g, b = v[..., 0], v[..., 1], v[..., 2]; t = np.clip((r - 130) / 70, 0, 1); w = m * np.clip(((r - b) / np.maximum(r, 1) - .2) / .15, 0, 1) * np.clip((r - 60) / 50, 0, 1)
    n = np.stack([r * (1 - .045 * t), r * (.577 - .077 * t), r * (.46 - .045 * t)], -1); v[..., :3] = v[..., :3] * (1 - w[..., None]) + np.minimum(n, v[..., :3] * 1.02) * w[..., None]
def _cuerpo(a, i):
    g, k = i.rsplit("_", 1); cierra = k[0] == "p"; mad = _otro(g + "_c") if cierra else None
    # parpadeos: quedaban pedazos de la ceja y de las pestañas del ojo abierto, cejas dobles o partidas y cuadros de sombra en la mejilla
    if cierra and g == "normal":
        piel(a, [(674, 451), (680, 449), (689, 445), (694, 447), (685, 458), (676, 461)], [(690, 449), (727, 449), (727, 455), (690, 455)], [(676, 464), (691, 464), (688, 471), (680, 473), (676, 473)])
        copia(a, mad, [(673.5, 457), (676, 447), (680, 441), (690, 435), (701, 431), (704, 437), (693, 444), (683, 451), (676, 457)])
    if cierra and g == "pensativa":
        piel(a, [(632, 402), (650, 402), (662, 406), (666.5, 418), (664, 425), (655, 424), (640, 418), (627, 413)], [(706, 410.5), (712, 408.5), (716, 402), (745, 402), (745, 416), (707, 419)], [(709, 425), (721, 425), (716, 431), (711, 435), (709, 435)], [(645, 436), (661, 436), (661, 442), (652, 443)])
        copia(a, mad, [(629, 399), (640, 398), (652, 401), (662, 408), (668, 418.5), (661, 416.5), (650, 413), (639, 409.5), (627, 408)])
    if cierra and g == "inspirada":
        piel(a, [(628, 404.5), (645, 403.5), (658, 405), (664, 408), (667, 420), (663, 424.5), (655, 422), (645, 418), (634, 412.5), (624.5, 412)], [(706, 400), (724, 399), (724, 409), (715, 416), (706, 416)])
    if cierra and g == "sorprendida":
        piel(a, [(609, 444), (622, 443), (631, 455), (622, 456), (610, 449)], [(694, 444), (712, 442), (725, 446), (727, 456), (695, 456)], [(738, 466), (746, 466), (746.5, 474), (738, 475)])
    if cierra and g == "enfadada":
        piel(a, [(623, 529), (629, 522), (636, 519), (645, 524), (662, 538), (683, 550), (684.5, 556.5), (678, 561), (664, 560.5), (648, 555), (634, 543), (622, 533)],
             [(721, 549), (730, 547), (745, 535), (757, 522), (770, 510), (783, 505), (784, 512), (787, 524), (785, 530), (776, 531), (768, 538), (750, 550), (738, 557), (728, 561), (721, 561)], [(594, 537), (601, 538), (601, 554), (595.5, 554)], [(596.5, 566), (603, 566), (603, 586), (600.5, 586), (598, 578)])
        copia(a, mad, [(624, 519), (632, 522), (645, 530), (660, 539), (672, 546), (684, 551), (684, 556.5), (676, 556.5), (665, 552.5), (652, 546.5), (640, 539.5), (630, 531), (623, 525)],
              [(721, 553), (727, 549), (740, 542), (750, 533), (760, 522), (772, 512), (788, 505), (788, 511), (778, 514.5), (768, 522), (760, 530.5), (752, 538.5), (742, 546.5), (732, 553.5), (725, 557.5), (721, 557.5)])
    if cierra and g == "susurrando": piel(a, [(576, 513.5), (583, 511), (594, 516), (594, 521), (572, 521.5), (570, 518.5)], [(690, 513), (724, 513), (724, 521), (690, 521)])
    if cierra and g == "senalando":
        copia(a, mad, [(604, 434), (613, 432), (623, 436), (632, 445), (638, 457), (640, 470), (633, 468), (625, 460), (618, 450), (610, 441)]); piel(a, [(547, 487), (560, 487.5), (582, 487), (582, 514), (546, 514)])
    if cierra and g == "complice": piel(a, [(674, 490), (700, 491), (706, 500), (706, 530), (690, 532), (676, 524)])
    if cierra and g == "burlona": piel(a, [(660, 494), (668, 494.5), (677, 503), (678, 508), (671, 507)], [(721, 489), (726, 484), (736, 480), (737, 486), (728, 499), (720, 500)])
    # mentón enojado: la línea venía rayada donde se borró la boca; se toma de la boca a medias, que lo trae limpio
    if i in ("enfadada_c", "enfadada_p"): copia(a, _otro("enfadada_m"), [(651, 672), (662, 674), (674, 681), (690, 682), (708, 681), (722, 674), (731, 664), (745, 660), (745, 680), (731, 700), (700, 703), (670, 700), (651, 690)])
    # bocas: contorno cortado por abajo y lengua del color de la piel
    if k in ("a", "pa") and g == "complice": trazo(a, [(731, 598.6), (739, 601), (747, 599.4)], 1.6); lengua(a, 735, 585)
    if k in ("a", "pa") and g == "senalando": trazo(a, [(601, 616.4), (606, 618), (611, 617.4)], 1.6); lengua(a, 610, 595)
    if k in ("m", "pm") and g == "susurrando": trazo(a, [(645, 646.8), (650, 647.8), (655, 646.6)], 1.6); lengua(a, 648, 638)
    if k in ("m", "pm") and g == "sorprendida": lengua(a, 667, 580)
    if k in ("a", "pa") and g == "enfadada": lengua(a, 695, 665)
    if k in ("a", "pa") and g == "inspirada": lengua(a, 700, 550)
    if k in ("m", "pm") and g == "impaciente": lengua(a, 700, 611, 125)
    if k == "a" and g == "entusiasmada": tinta(a, [(695, 565), (697, 561), (703, 557), (708, 555.5), (707, 561), (702, 564.5)], (204, 108, 84)); trazo(a, [(693, 564.8), (699, 565.2), (705, 563)], 1.6)
    # manchitas de la línea borrada junto a la mandíbula
    if i == "entusiasmada_c": piel(a, [(727, 560), (735, 560), (732.5, 567), (729.5, 574), (726, 574)])
    if i == "inspirada_c": piel(a, [(734, 574), (742, 574), (740.5, 581), (738, 586), (734, 586)])
    return a
def _capa(o, im, i):      # el pedazo traía casi todo el cuerpo repetido: su borde se pintaba dos veces y el contorno titilaba al hablar. Queda solo lo que cambia, con borde suave, y la caja se achica
    f = sys._getframe(1)
    while "hoja" not in f.f_locals or "C" not in f.f_locals: f = f.f_back
    H, C = f.f_locals["hoja"], f.f_locals["C"]; r = C[i]; b = C[str(r[6])]; n = np.zeros(o.shape, np.float32); m = n.copy()
    for q, z in ((r, n), (b, m)): z[q[5] + 200:q[5] + 200 + q[3], q[4] + 200:q[4] + 200 + q[2]] = np.asarray(H.crop((q[0], q[1], q[0] + q[2], q[1] + q[3])))
    pre = lambda v: np.concatenate([v[..., :3] * v[..., 3:] / 255, v[..., 3:]], -1); caja = np.zeros(o.shape[:2], bool); caja[r[5] + 200:r[5] + 200 + r[3], r[4] + 200:r[4] + 200 + r[2]] = True
    k = (np.abs(pre(n) - pre(m)).max(-1) > 20) & caja; e, t = nd.label(cv2.dilate(k.astype(np.uint8), np.ones((7, 7)))); s = np.bincount(e.ravel(), k.ravel(), t + 1); k &= (s >= 40)[e]; k |= (np.abs(o - im).max(-1) > 2) & caja
    a = cv2.GaussianBlur(cv2.dilate(k.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13))).astype(np.float32), (0, 0), 2.2) * caja; a[a < .02] = 0; o[..., 3] *= a; y, x = np.where(a > 0); x0, y0, x1, y1 = x.min() - 200, y.min() - 200, x.max() - 199, y.max() - 199
    r[:6] = [int(v) for v in (r[0] + x0 - r[4], r[1] + y0 - r[5], x1 - x0, y1 - y0, x0, y0)]
def _pedazo(i): g, k = i.rsplit("_", 1); return k != "c" and g + "s" not in ("reverencias",) and g in ("normal", "pensativa", "entusiasmada", "burlona", "sorprendida", "enfadada", "decepcionada", "inspirada", "orgullosa", "dibujando", "senalando", "susurrando", "complice", "tension", "impaciente")
def despues(im, i):
    v = np.array(im).astype(np.float32); o = _cuerpo(v.copy(), i)
    if _pedazo(i): _capa(o, v, i)
    return Image.fromarray(o.clip(0, 255).round().astype(np.uint8))
