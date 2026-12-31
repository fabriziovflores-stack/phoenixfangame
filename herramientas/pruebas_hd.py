"""Pruebas del Caso 1 HD: la lámina del dueño (arte-original-hd/pruebas/lamina.png, 5 dibujos de 240 px sobre azul liso)
-> assets-hd/pruebas/*.webp, sin fondo y agrandados x4 redibujando las líneas.
Uso: python3 herramientas/pruebas_hd.py <x4.onnx> [carpeta]   (el modelo se prepara como dice agranda.py; en la carpeta queda lo agrandado, para no repetirlo)
Lo de arriba (agrandador, encuadra) lo usa también pruebas_caso2_hd.py."""
import os, random, sys, cv2, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
SALIDA = os.environ.get("SALIDA", "assets-hd/pruebas")
def agrandador(modelo, carpeta=None):
    ses = []
    def x4(v, nombre):
        r = carpeta and f"{carpeta}/x4_{nombre}.png"
        if r and os.path.exists(r): return np.asarray(Image.open(r)).astype(np.float32)
        if not ses:
            import onnxruntime as ort
            o = ort.SessionOptions(); o.intra_op_num_threads = 2; ses.append(ort.InferenceSession(modelo, o, providers=["CPUExecutionProvider"]))
        v = np.pad(v, ((8, 8), (8, 8), (0, 0)), "edge"); g = ses[0].run(None, {"x": v.transpose(2, 0, 1)[None].astype(np.float32) / 255})[0][0].transpose(1, 2, 0)
        g = (g.clip(0, 1) * 255).round()[32:-32, 32:-32]
        if r: Image.fromarray(g.round().astype(np.uint8)).save(r)
        return g
    return x4
def cerca(v, ok): i = nd.distance_transform_edt(~ok, return_distances=False, return_indices=True); return v[i[0], i[1]]      # cada punto toma el valor del más cercano que sirve
def encuadra(v, a, nombre, lado=900):
    """Centrado en un cuadrado de 900 y del mismo tamaño aparente que los demás (los que ocupan mucho van un poco más chicos)"""
    o = Image.fromarray(np.dstack([v, a * 255]).round().clip(0, 255).astype(np.uint8)); o = o.crop(o.getchannel("A").point(lambda t: 255 * (t > 8)).getbbox())
    k = min(872 / max(o.size), 680 / (np.asarray(o)[..., 3] / 255).sum() ** .5); o = o.resize((round(o.width * k), round(o.height * k)), Image.LANCZOS)
    q = Image.new("RGBA", (lado, lado)); q.paste(o, ((lado - o.width) // 2, (lado - o.height) // 2))
    z = np.asarray(q); z = np.dstack([cerca(z[..., :3], z[..., 3] > 60), z[..., 3]])      # bajo lo transparente sigue el color del borde: sin halo al achicar
    Image.fromarray(z).save(f"{SALIDA}/{nombre}.webp", quality=94, method=6, exact=True); print(nombre, o.size, round(k, 2))

# Informe de autopsia: en la lámina las letras son puntos de un píxel (agrandadas quedaban borrosas o como un laberinto). Se dibujan de nuevo como renglones, donde estaban:
# altura de cada renglón al empezar y dónde termina, sobre la hoja vista de frente (900x1200)
ESQUINAS = [(476.5, 236.9), (932.3, 282.1), (594.8, 773.7), (70, 671.3)]
RENGLONES = [(170, 820), (197, 820), (222, 820), (249, 820), (276, 820), (303, 820), (329, 345), (354, 820), (380, 820), (407, 750), (435, 820), (520, 645), (545, 575), (569, 645), (594, 520), (619, 460), (644, 480), (670, 485),
             (734, 805), (760, 805), (784, 660), (809, 705), (834, 800), (859, 620), (884, 450), (940, 820), (964, 820), (988, 820), (1012, 515), (1036, 515), (1060, 300)]
def informe(g, suave):
    M = cv2.getPerspectiveTransform(np.float32([[0, 0], [900, 0], [900, 1200], [0, 1200]]), np.float32(ESQUINAS)); alto, ancho = g.shape[:2]
    def pinta(cajas, k):
        im = Image.new("L", (ancho * k, alto * k)); d = ImageDraw.Draw(im)
        for c in cajas: d.polygon([tuple(p * k) for p in cv2.perspectiveTransform(np.float32([c]), M)[0]], fill=255)
        return np.asarray(im.resize((ancho, alto), Image.BOX)).astype(np.float32)[..., None] / 255
    tapa = pinta([[(45, 135), (850, 145), (850, 470), (45, 460)], [(45, 485), (680, 510), (680, 700), (45, 700)], [(45, 700), (850, 710), (850, 1090), (45, 1090)]], 1)[..., 0] > 0
    hoja = pinta([[(12, 14), (888, 14), (888, 1186), (12, 1186)]], 1)[..., 0] > .99; sirve = (hoja & ~tapa).astype(np.float32)
    n = nd.gaussian_filter(sirve, 34); papel = np.dstack([nd.gaussian_filter(suave[..., i] * sirve, 34) / np.maximum(n, 1e-4) for i in range(3)])
    w = nd.gaussian_filter(nd.binary_dilation(tapa, iterations=6).astype(np.float32), 5)[..., None]; g = g * (1 - w) + papel * w
    az = random.Random(5); cajas = []
    for y, fin in RENGLONES:
        x = 68; baja = 13 * (1 - y / 1100) / 752                                   # los de arriba bajan un poco hacia la derecha, como en la lámina
        while x < fin - 24:
            b = min(x + az.choice((34, 52, 60, 78, 96, 118)), fin); b = fin if fin - b < 30 else b; cajas.append([(x, y - 5 + (x - 68) * baja), (b, y - 5 + (b - 68) * baja), (b, y + 5 + (b - 68) * baja), (x, y + 5 + (x - 68) * baja)]); x = b + 15
    t = pinta(cajas, 4) * .8; return g * (1 - t) + np.array([112, 104, 97]) * t

if __name__ == "__main__":
    x4 = agrandador(*sys.argv[1:3]); im = np.asarray(Image.open("arte-original-hd/pruebas/lamina.png").convert("RGB")).astype(np.float32); FONDO = im[2, 2].copy()
    # nombre: dónde está en la lámina
    for n, (a, b) in {"torta": (0, 240), "torta-atras": (240, 480), "cuchillo": (490, 720), "autopsia": (720, 970), "corbata": (970, 1200)}.items():
        v = im[:, a:b]; g = x4(v, n)
        if n == "autopsia":
            p = Image.new("L", (g.shape[1] * 4, g.shape[0] * 4)); ImageDraw.Draw(p).polygon([(x * 4, y * 4) for x, y in ESQUINAS], fill=255); s = nd.gaussian_filter(np.asarray(p.resize((g.shape[1], g.shape[0]), Image.BOX)).astype(np.float32) / 255, .7)      # los cuatro lados, derechos
            g = informe(g, np.asarray(Image.fromarray(v.astype(np.uint8)).resize((g.shape[1], g.shape[0]), Image.LANCZOS)).astype(np.float32))
        else:
            e, k = nd.label(np.abs(g - FONDO).max(-1) < 22); orilla = np.unique(np.r_[e[0], e[-1], e[:, 0], e[:, -1]]); m = ~np.isin(e, orilla[orilla > 0])      # se quita solo el azul que llega hasta la orilla
            e, k = nd.label(m); m = nd.binary_fill_holes(e == 1 + np.argmax(np.bincount(e.ravel())[1:]))
            if n.startswith("torta"): m |= nd.binary_dilation(m, iterations=1) & (np.arange(960)[:, None] < 168)      # las mechas son finitas: el alisado las adelgaza
            s = ((nd.gaussian_filter(m.astype(np.float32), 1.5) - .5) * 2.4 + .5).clip(0, 1)
        # línea del borde pareja, del color oscurecido de lo que tiene al lado (como el contorno de los personajes); donde el dibujo ya la traía no se nota. Se mide al doble, para que no salga con escalones
        dentro = nd.distance_transform_edt(s > .5) > 6.5; base = np.dstack([nd.gaussian_filter(cerca(g, dentro)[..., i], 3) for i in range(3)]); linea = base * .2 + np.array([20, 13, 14])
        g, linea, s = (cv2.resize(q.astype(np.float32), None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC) for q in (g, linea, s))
        if n != "autopsia": s = ((nd.gaussian_filter((s > .5).astype(np.float32), 2.6) - .5) * 2.2 + .5).clip(0, 1)
        d = nd.gaussian_filter(nd.distance_transform_edt(s > .5), 1); w = (1 - ((d - 4.6) / 2.6).clip(0, 1))[..., None]; encuadra(g * (1 - w) + linea * w, s, n)
