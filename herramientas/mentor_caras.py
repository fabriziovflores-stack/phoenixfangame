"""Pone las cabezas nuevas del Mentor (3 láminas 4x4 del dueño: boca abierta, boca a medias, ojos y boca cerrados) sobre los cuerpos originales.
Uso: python3 herramientas/mentor_caras.py   (lee arte-original-hd/mentor/{caras,cuerpos}, escribe arte-original-hd/mentor/frames)
Por gesto salen: _c quieto, _m boca a medias, _a boca abierta, _p parpadeo. Los ojos y el pelo son siempre los de «media» (así no tiemblan):
de las otras láminas sale solo lo que está debajo del corte (la boca) o encima (los ojos).
La costura con el cuerpo se busca sola, por donde los dos dibujos se parecen más (cuello de la chaqueta)."""
import os, numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image, ImageFilter
from scipy.ndimage import label, binary_opening
A = "arte-original-hd/mentor/"
F, T = (1.39, 507, 48), (1.39, 751, 49)   # escala y lugar de la celda en el lienzo de 1440x1080 (de frente, de lado)
# celda, cuerpo, nombre, calce, corte entre ojos y boca (px de la celda)
P = [(0, "frente_000", "frente_normal", F, 178), (1, "frente_005", "frente_pensativo", F, 178), (4, "frente_006", "frente_consejo", F, 185), (5, "frente_007", "frente_risa", F, 158),
     (8, "frente_008", "frente_sorpresa", F, 182), (9, "frente_009", "frente_determinacion", F, 188), (12, "frente_010", "frente_suspiro", F, 199), (13, "frente_000", "frente_relajado", F, 180),
     (2, "tribunal_000", "tribunal_normal", T, 178), (3, "tribunal_005", "tribunal_pensativo", T, 178), (6, "tribunal_006", "tribunal_consejo", T, 180), (7, "tribunal_007", "tribunal_risa", T, 160),
     (10, "tribunal_008", "tribunal_sorpresa", T, 182), (11, "tribunal_009", "tribunal_determinacion", T, 190), (14, "tribunal_010", "tribunal_suspiro", T, 194), (15, "tribunal_000", "tribunal_relajado", T, 178)]
W = 1254 / 4
def limpia(im):           # fuera la basura casi transparente y las motas sueltas
    v = np.array(im); a = v[..., 3]; a[a < 40] = 0; L, n = label(a > 0); k = np.bincount(L.ravel()); a[k[L] < 400] = 0; return Image.fromarray(v)
def celda(l, j):
    x, y = (j % 4) * W, (j // 4) * W
    return limpia(Image.open(f"{A}caras/{l}.webp").convert("RGBA").crop([round(v) for v in (x + 4, y + 4, x + W - 4, y + W - 6)]))
def pre(im): v = np.asarray(im.convert("RGBA")).astype(np.float32); v = v.copy(); v[..., :3] *= v[..., 3:] / 255; return v
def oscuro(v): r, g, b, a = (v[..., i] for i in range(4)); return binary_opening((a > 200) & (r < 175) & (abs(r - g) < 30) & (b > g - 12), iterations=4)
def costura(vie, nue):    # por columna: arriba lo nuevo, abajo el cuerpo; el camino más parecido de izquierda a derecha
    H, Wd = nue.shape[:2]; c = np.abs(vie - nue).sum(2) + 1.0
    osc = oscuro(vie) | oscuro(nue); ys = np.arange(H)[:, None]; tope = np.where(osc.any(0), (ys * osc).max(0) + 7, 0)
    c[ys < tope[None]] += 1e5; D = c.copy(); R = np.zeros((H, Wd), np.int16); paso = 7
    for x in range(1, Wd):
        ops = np.stack([np.pad(D[:, x - 1], paso, constant_values=1e9)[paso + d:paso + d + H] + abs(d) * 9 for d in range(-paso, paso + 1)])
        i = ops.argmin(0); D[:, x] += ops[i, np.arange(H)]; R[:, x] = i - paso
    y = int(D[:, -1].argmin()); cam = np.zeros(Wd, int)
    for x in range(Wd - 1, -1, -1): cam[x] = y; y = min(max(y + R[y, x], 0), H - 1)
    return cam
def caras(j, corte):
    C = {l: celda(l, j) for l in ("media", "abierta", "cerrada")}
    def une(arr, aba): k = arr.copy(); k.paste(aba.crop((0, corte, aba.width, aba.height)), (0, corte)); return k
    return {"c": une(C["media"], C["cerrada"]), "m": C["media"], "a": une(C["media"], C["abierta"]), "p": C["cerrada"]}
def arma(p):
    j, cuerpo, nombre, (e, X, Y), corte = p; B = Image.open(f"{A}cuerpos/{cuerpo}.png").convert("RGBA"); V = caras(j, corte)
    b = pre(B); n = (round(V["m"].width * e), round(V["m"].height * e)); cam = None; r = []
    for s in ("a", "c", "m", "p"):
        g = Image.fromarray(np.dstack([pre(V[s])[..., :3], pre(V[s])[..., 3]]).astype(np.uint8)).resize(n, Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6, 70, 2)); g = np.asarray(g).astype(np.float32)
        h, w = min(g.shape[0], 1080 - Y), min(g.shape[1], 1440 - X); g = g[:h, :w]; z = b[Y:Y + h, X:X + w]
        if cam is None: cam = costura(z, g)      # la misma para los cuatro dibujos (con la boca abierta, que baja más)
        m = np.clip((cam[None] - np.arange(h)[:, None]) / 3 + .5, 0, 1)[..., None]
        o = b.copy(); o[Y:Y + h, X:X + w] = g * m + z * (1 - m); o[:Y, max(0, X):X + w] = 0
        al = o[..., 3:].clip(0, 255); o[..., :3] = np.where(al > 0, o[..., :3] * 255 / np.maximum(al, 1), 0); o[..., 3:] = al
        limpia(Image.fromarray(o.clip(0, 255).astype(np.uint8))).save(f"{A}frames/{nombre}_{s}.png")
    return nombre, X, Y, cam.tolist()
# ¡Protesto!: el cuerpo está girado distinto, así que va solo la cabeza de «determinación» (cortada por la mandíbula) y el cuello queda el original
PARES = [((147, 167), (914, 313)), ((225, 178), (1051, 322)), ((142, 262), (938, 480)), ((110, 203), (859, 370)), ((98, 24), (841, 106)), ((283, 98), (1107, 184)), ((30, 98), (748, 225))]
CORTE = [(0, 0), (306, 0), (306, 215), (262, 226), (250, 240), (228, 238), (221, 214), (211, 203), (209, 216), (196, 230), (176, 244), (158, 260), (140, 267), (121, 261), (112, 242), (106, 222), (96, 205), (0, 210)]
VIEJA = [(700, 40), (1240, 40), (1240, 370), (1140, 385), (1108, 422), (1062, 428), (1046, 398), (1042, 392), (1036, 424), (1002, 456), (968, 480), (938, 487), (906, 474), (888, 440), (872, 412), (840, 370), (700, 340)]
def protesto(a):
    from PIL import ImageDraw
    from scipy.ndimage import distance_transform_edt
    cuerpo, nombre, letras = a; B = Image.open(f"{A}cuerpos/{cuerpo}.png").convert("RGBA"); ref = Image.open(f"{A}cuerpos/tribunal_014.png").convert("RGBA")
    q = lambda im: pre(im)[60:330, 720:1180].sum(2); u, v = q(ref), q(B); z = np.fft.irfft2(np.fft.rfft2(v - v.mean()) * np.conj(np.fft.rfft2(u - u.mean())), u.shape)
    dy, dx = (int(k) - n if k > n / 2 else int(k) for k, n in zip(np.unravel_index(z.argmax(), z.shape), z.shape))      # cuánto se mueve la cabeza en este cuadro
    P1 = np.array([complex(*x) for x, _ in PARES]); P2 = np.array([complex(*y) for _, y in PARES]) + complex(dx, dy)
    m = ((P2 - P2.mean()) * np.conj(P1 - P1.mean())).sum() / (abs(P1 - P1.mean()) ** 2).sum();      # derecha: girada se veía ladeada
    m = complex(abs(m), 0); t = P2.mean() + 34 - m * P1.mean(); inv = 1 / m
    M = Image.new("L", B.size, 0); ImageDraw.Draw(M).polygon([(x + dx, y + dy) for x, y in VIEJA], fill=255); M = np.asarray(M) > 0
    from scipy.ndimage import binary_dilation; yy, xx = np.mgrid[:1080, :1440]; M |= binary_dilation(M, iterations=11) & (xx < 962 + dx) & (yy > 385)      # restos de la barba vieja
    # lo que tapaba la cabeza vieja se rellena con el color de al lado (sin estirar las líneas negras); a la derecha del cuello, nada
    b = pre(B)
    raya = binary_dilation((b[..., 3] > 30) & (b[..., :3].max(2) < 110), iterations=2) & binary_dilation(M, iterations=26)
    ii = distance_transform_edt(M | raya, return_distances=False, return_indices=True); r = b[ii[0], ii[1]]
    fila = np.where((b[438, 1070:1118, 3] > 200) & (b[438, 1070:1118, :3].max(1) < 90))[0]; xm = 1070 + (int(fila[fila < fila[0] + 7].mean()) if len(fila) else 20)      # la línea derecha del cuello
    r[(xx > xm - (438 - yy) * .1) & (yy < 432 + dy)] = 0; b[M] = r[M]
    L = Image.new("RGBA", (B.width * 2, B.height * 2)); d = ImageDraw.Draw(L); z = lambda *q: [(2 * x + 2 * dx, 2 * y + 2 * dy) for x, y in q]; n = (18, 12, 12, 255)
    d.polygon(z((922, 446), (940, 446), (953, 492), (942, 494)), fill=(232, 84, 78, 255)); d.polygon(z((938, 440), (966, 440), (979, 478), (951, 488)), fill=(226, 222, 232, 255)); d.line(z((938, 446), (953, 493)), fill=n, width=6); d.line(z((964, 450), (979, 478)), fill=n, width=5)
    d.line([(2 * xm - 14, 740), (2 * xm, 878)], fill=n, width=8); L = pre(L.resize(B.size, Image.LANCZOS)); L[~binary_dilation(M, iterations=5)] = 0; b = L + b * (1 - L[..., 3:] / 255)
    from scipy.ndimage import gaussian_filter      # el borde del cuello de la chaqueta que quedó a la vista lleva su línea
    lleno = gaussian_filter((b[..., 3] > 128).astype(np.float32), 2.5) > .5; borde = binary_dilation(lleno & ~binary_dilation(lleno, iterations=1, border_value=0) | (lleno & binary_dilation(~lleno)), iterations=1)
    zona = binary_dilation(M, iterations=4) & (xx < 950 + dx) & (yy > 385); b[zona & ~lleno & ~borde] = 0; b[zona & borde] = n
    for s in letras:
        k = caras(11, 190)[s]; w = Image.new("L", k.size, 0); ImageDraw.Draw(w).polygon(CORTE, fill=255); w = np.asarray(w.filter(ImageFilter.GaussianBlur(.6))).astype(np.float32)[..., None] / 255
        kk = pre(k); ropa = np.zeros(w.shape[:2], bool); ropa[222:, 90:184] = (kk[222:, 90:184, :3].max(2) > 112) | (kk[222:, 90:184, 0] - kk[222:, 90:184, 1] > 40); fuera = w[..., 0] < .5
        Z, _ = label(ropa); ids = set(Z[binary_dilation(fuera, iterations=3) & ropa]) - {0}; w[binary_dilation(np.isin(Z, list(ids)), iterations=1)] = 0      # bajo la mandíbula solo pasa la barba, no la ropa de la lámina
        Z, _ = label((w[..., 0] * kk[..., 3] > 90)); q = np.bincount(Z.ravel()); q[0] = 0; w[~binary_dilation(binary_opening(Z == q.argmax(), iterations=1), iterations=1)] *= (np.mgrid[:w.shape[0], :w.shape[1]][0] < 236)[~binary_dilation(binary_opening(Z == q.argmax(), iterations=1), iterations=1)][:, None]      # pelusas bajo la barba
        g = Image.fromarray((pre(k) * w).astype(np.uint8)); o0 = -t * inv
        g = g.transform(B.size, Image.AFFINE, (inv.real, -inv.imag, o0.real, inv.imag, inv.real, o0.imag), Image.BICUBIC).filter(ImageFilter.UnsharpMask(1.6, 70, 2)); g = np.asarray(g).astype(np.float32)
        o = g + b * (1 - g[..., 3:] / 255); al = o[..., 3:].clip(0, 255); o[..., :3] = np.where(al > 0, o[..., :3] * 255 / np.maximum(al, 1), 0); o[..., 3:] = al
        limpia(Image.fromarray(o.clip(0, 255).astype(np.uint8))).save(f"{A}frames/{nombre}_{s}.png")
    return cuerpo, "escala", round(abs(m), 3), "giro", round(float(np.degrees(np.angle(m))), 1), "mueve", dx, dy
if __name__ == "__main__":
    os.makedirs(A + "frames", exist_ok=True)
    with ProcessPoolExecutor(4) as ex: R = list(ex.map(arma, P)); Q = list(ex.map(protesto, [("tribunal_011", "tribunal_protesto1", "c"), ("tribunal_012", "tribunal_protesto2", "m"), ("tribunal_014", "tribunal_protesto", "cmap")]))
    print(len(R) * 4 + 6, "dibujos"); print(*Q, sep="\n")
