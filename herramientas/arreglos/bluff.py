"""Inspector Bluff: arreglos sobre sus dibujos ya terminados (ver herramientas/arreglos_hd.py). Venía de dibujos chicos agrandados y quedaron manchas de color en la piel, bocas cortadas y la carta del sombrero sin su letra."""
import numpy as np, cv2, scipy.ndimage as nd
from PIL import Image, ImageDraw
LUZ = np.array((.3, .59, .11), np.float32); NEGRO, DIENTE = (9, 3, 5), (248, 248, 253)
def pon(c, puntos, color, grueso=0, k=8):
    """polígono (o trazo de ese grueso) de borde suave sobre c; los puntos van en píxeles del dibujo"""
    p = np.array(puntos, np.float32); x, y = np.floor(p.min(0) - grueso - 2).astype(int); w, h = np.ceil(p.max(0) + grueso + 2).astype(int) - (x, y); m = Image.new("L", (w * k, h * k)); g = ImageDraw.Draw(m); q = [((a - x) * k, (b - y) * k) for a, b in p]
    if grueso:
        g.line(q, fill=255, width=round(grueso * k), joint="curve"); [g.ellipse([a - grueso * k / 2, b - grueso * k / 2, a + grueso * k / 2, b + grueso * k / 2], fill=255) for a, b in q]
    else: g.polygon(q, fill=255)
    m = np.asarray(m.resize((w, h), Image.BOX)).astype(np.float32)[..., None] / 255; z = c[y:y + h, x:x + w]; z[:] = z * (1 - m) + np.array(color, np.float32) * m
# ---- piel: quedaron manchas amarillas (frente, nariz, orejas, mentón) y naranjas (nariz, dedos) que no se emparejaron con el resto de la piel
def piel(c, a):
    r, g, b = c[..., 0], c[..., 1], c[..., 2]; L = c @ LUZ; gau = lambda x, s: cv2.GaussianBlur(x, (0, 0), s); mas = lambda m, n: cv2.dilate(m.astype(np.uint8), np.ones((n, n), np.uint8)) > 0
    be = np.interp(g, (104, 160, 195, 214, 230), (70, 115, 156, 182, 203)); re = np.interp(g, (60, 104, 160, 195, 214), (110, 176, 234, 251, 254))
    buena = (a > 250) & (abs(b - be) < 9) & (abs(r - re) < 12) & (g > 145); zona = cv2.morphologyEx(buena.astype(np.uint8), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (35, 35))) > 0
    ama = zona & (r > 205) & (g > 158) & (be - b > 9) & (r - b < 160); nar = zona & (r > 175) & (r - re > 14) & (g < 158) & (g > 62) & (g - b > 28)
    e, n = nd.label(mas(ama | nar, 3)); t = np.bincount(e.ravel()); t[0] = 0; tela = np.bincount(e[mas((r > 195) & (g < 162) & (g > 135) & (b < 78) & (a > 250), 5)].ravel(), minlength=n + 1); no = (t > 1800) | (tela > .25 * t); no[0] = True; vale = ~no[e]      # ni el sobre ni la chaqueta
    B = buena.astype(np.float32); cer = lambda s: (gau(B, s) + 1e-4, cv2.GaussianBlur(c * B[..., None], (0, 0), s)); (p, x), (q, y) = cer(9), cer(3); w = np.clip(q / .3, 0, 1)[..., None]; vec = x / p[..., None] * (1 - w) + y / q[..., None] * w; vec *= np.clip(L / np.maximum(vec @ LUZ, 1), .55, 1)[..., None] ** .35
    som = np.dstack([np.interp(L, (60, 92, 126, 197), v) for v in ((110, 176, 234, 254), (60, 104, 160, 195), (36, 70, 115, 153))]).astype(np.float32)
    for m, f in ((ama & vale, vec), (nar & vale, som)): c += (f - c) * (np.clip(gau(mas(m, 3).astype(np.float32), 1) * 1.4, 0, 1) * (L > 70))[..., None]
# ---- la carta del sombrero: en vez de la «A» había un manchón distinto en cada dibujo, y el rojo cambiaba de tono. Esquinas del blanco: arriba izq., arriba der., abajo der., abajo izq.
CARTA = {0: ((970, 283), (1019, 318), (1021, 373), (970, 350)), 9: ((919, 281), (975, 309), (982, 363), (927, 347)), 11: ((959, 284), (1012, 317), (1016, 371), (961, 349)), 14: ((962, 283), (1012, 317), (1014, 373), (962, 350)),
    16: ((864, 285), (921, 314), (924, 371), (866, 352)), 17: ((877, 288), (942, 320), (944, 380), (879, 357)), 19: ((886, 285), (954, 316), (958, 377), (889, 354)), 21: ((914, 276), (968, 307), (970, 358), (917, 338)),
    23: ((936, 277), (991, 308), (996, 362), (940, 341)), 29: ((1020, 299), (1070, 328), (1078, 376), (1025, 357)), 30: ((940, 272), (994, 301), (999, 358), (944, 336)), 32: ((966, 298), (1014, 328), (1017, 385), (969, 363)),
    33: ((958, 357), (1007, 383), (1015, 448), (966, 432)), 36: ((964, 338), (1014, 350), (1022, 419), (972, 416)), 37: ((1009, 517), (1059, 493), (1062, 571), (1011, 593))}
def carta(c, i):
    q = np.array(CARTA[i], np.float32); H = cv2.getPerspectiveTransform(np.array(((0, 0), (1, 0), (1, 1), (0, 1)), np.float32), q); en = lambda *p: cv2.perspectiveTransform(np.array([p], np.float32), H)[0]
    x, y = q.min(0).astype(int); w, h = np.ceil(q.max(0)).astype(int) - (x, y); z = c[y:y + h, x:x + w]; m = Image.new("L", (w, h)); ImageDraw.Draw(m).polygon([tuple(p - (x, y)) for p in q], fill=1); m = np.asarray(m) > 0; r, g, b = z[..., 0], z[..., 1], z[..., 2]
    k = np.clip((r - g) / np.percentile((r - g)[m], 97), 0, 1) * m; k[k < .08] = 0; tono = np.median(z[k > .95], 0); z += (np.array((232, 30, 44), np.float32) - tono) * k[..., None]; d = z.copy()
    if i in (36, 37):                                                     # aquí la carta venía mordida abajo y manchada: se rehace el blanco y su línea de abajo
        if i == 37: pon(c, ((1051, 494), (1052, 486), (1057, 485), (1061, 492)), (24, 13, 12)); pon(c, ((1010, 593), (1063, 571), (1063, 578), (1043, 592), (1012, 597)), (58, 40, 36))
        pon(c, q, (250, 250, 254)); k = nd.gaussian_filter((k > .5).astype(np.float32), .4)[..., None]; z[:] = z * (1 - k) + d * k; pon(c, (q[3] + (-1.5, 1.2), q[2] + (1.5, 1)), (12, 6, 6), 2.8)
    pon(c, en((.045, .05), (.27, .05), (.27, .30), (.045, .30)), (250, 250, 254))
    pon(c, en((.055, .285), (.135, .075), (.175, .075), (.255, .285), (.205, .285), (.19, .235), (.12, .235), (.105, .285)), (206, 24, 40)); pon(c, en((.133, .195), (.155, .125), (.177, .195)), (250, 250, 254))
# ---- bocas
def pega(c, x0, y0, x1, y1):
    """borra lo que hay en esa caja: cada columna pasa de la piel de arriba a la de abajo"""
    t = np.linspace(0, 1, y1 - y0)[:, None, None]; z = c[y0 - 3:y0, x0:x1].mean(0) * (1 - t) + c[y1:y1 + 3, x0:x1].mean(0) * t; z = nd.gaussian_filter(z, (0, 1.5, 0)); b = np.clip(np.minimum(np.arange(x1 - x0), np.arange(x1 - x0)[::-1]) / 4, 0, 1)[None, :, None]; c[y0:y1, x0:x1] += (z - c[y0:y1, x0:x1]) * b
def sonrisa(c, dx, dy, diente=None, x=None):
    """boca abierta sonriente: la lengua tenía una raya y un pedazo suelto a la izquierda, un diente partido a la derecha y el labio de arriba sin terminar"""
    pon(c, [(u + dx, v + dy) for u, v in ((884, 590), (890.5, 588), (891.5, 594), (893.5, 600), (897.5, 606.6), (890, 606.4), (885, 602))], NEGRO)
    if not diente: return
    pon(c, diente, DIENTE); u = np.arange(*x); y0 = int(min(q[1] for q in diente)) - 8; z = c[y0:y0 + 36, x[0]:x[1]]; v = (((z @ LUZ) < 150) | ((z[..., 2] > 214) & (z[..., 0] - z[..., 2] < 34))).argmax(0) + y0      # borde de arriba de la boca
    p = np.polyfit(u, v, 3); ok = abs(np.polyval(p, u) - v) < 2.5; p = np.polyfit(u[ok], v[ok], 3); w = np.linspace(x[0], x[1] - 1, 30); pon(c, np.c_[w, np.polyval(p, w) + .3], (30, 10, 8), 1.8)
def despues(im, id):
    i = int(id); v = np.array(im); a = v[..., 3]; c = v[..., :3].astype(np.float32); piel(c[180:1000], a[180:1000])
    if i in CARTA: carta(c, i)
    if i == 34: pega(c, 862, 738, 954, 757)                              # grito: bajo la boca apretada quedaba el labio de la boca abierta
    if i == 32: pega(c, 958, 521, 974, 535)                              # mota blanca en la mejilla
    if i == 29: pon(c, ((943, 595), (946, 593.6), (951, 593), (951, 600), (944, 600)), (24, 11, 16))      # diente suelto
    if i == 3: sonrisa(c, 0, 0, ((934, 566), (948.5, 562.6), (948.5, 566.5), (946, 568.8), (934, 571)), (868, 960))
    if i == 13: sonrisa(c, -13.5, -5.5, ((921, 559.5), (935.4, 555.6), (935.4, 559.5), (933, 561.4), (921, 564)), (854, 947))
    if i == 25: sonrisa(c, -17, 0, ((914, 566), (928, 563.4), (928, 567), (925.5, 569.8), (914, 571.8)), (853, 938))
    if i == 22: sonrisa(c, -34, 6.5)
    v[..., :3] = c.clip(0, 255).round(); return Image.fromarray(v)
