"""La Oficial (Nora Vesper): arreglos después de la luz y el contorno. Lo usa herramientas/arreglos_hd.py (ver ahí cómo)."""
import os, sys
import numpy as np, scipy.ndimage as nd
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from contorno_hd import fino
AIRE = 200; ORIG = os.path.dirname(os.path.abspath(__file__)) + "/../../arte-original-hd/oficial/"
ARCHIVO = {g: f"{n:02d}_{f}.webp" for n, (g, f) in enumerate((("serenidad", "Serenidad"), ("burla", "Burla"), ("saludo", "Saludo"), ("carcajada", "Carcajada"), ("sorpresa", "Sorpresa"), ("acusacion", "Acusacion"), ("quiebre", "Quiebre"), ("derrota", "Derrota"), ("gorra", "Retirada_de_la_gorra")), 1)}
def original(g, k):
    """el dibujo del dueño, puesto en las mismas coordenadas: k = c, m, a (boca cerrada, a medias, abierta) o p (parpadeo)"""
    im = Image.open(ORIG + ("Parpadeos/" if k == "p" else "Tiras/") + ARCHIVO[g]).convert("RGBA"); n = 0 if k == "p" else "cma".index(k); e = Image.new("RGBA", (1386, 1386)); e.paste(im.crop((896 * n, 0, 896 * n + 896, im.height)), (AIRE, AIRE)); return np.array(e)

def borde(a, g):
    """La capa, la gorra y la sombra del pelo son tan oscuras que el afinado del contorno las tomó por línea: les comió hasta 4 píxeles, dejó el borde
    ondulado y sin línea y cortó puntas del pelo. Se afina de nuevo desde el dibujo del dueño, contando la tela y el pelo como relleno."""
    e = original(g, "c")[:a.shape[0], :a.shape[1]]; v = e[..., :3].astype(int); L = (v * (.3, .59, .11)).sum(-1); dentro = e[..., 3] > 127; ra = v[..., 0] - v[..., 2]
    osc = nd.binary_opening(dentro & (L > 24) & (L < 85) & ((ra < -8) | (ra > 20) & (v[..., 0] > 52)))
    c = e.copy(); c[..., :3] = np.where(osc[..., None], np.minimum(v + 70, 255), v); f = np.asarray(fino(Image.fromarray(c), 1 / (2.8125 * .7 / 1.75)))
    d, (y, x) = nd.distance_transform_edt(~nd.binary_opening(dentro & (osc | (L > 52))), return_indices=True); suyo = osc[y, x] & (d < 9)      # la tela o el pelo con su línea; lo dorado, la piel y la camisa ya estaban bien
    falta = f[..., 3].astype(int) - a[..., 3]; cerca = nd.binary_dilation(falta > 40, iterations=5); t = cerca & suyo; o = cerca & ~suyo & (falta > 8)
    k = (np.clip((30 - L) / 14, 0, 1) * suyo)[..., None]; w = e[..., :3] * (1 - k) + nd.median_filter(v, (5, 5, 1))[y, x] * .33 * k      # la línea, del color oscurecido de lo que rodea
    a[..., :3][t] = w[t]; a[..., :3][o] = f[..., :3][o]; a[..., 3] = np.where(cerca, np.maximum(a[..., 3], f[..., 3]), a[..., 3]); return a

def despues(im, id):
    g, k = id.rsplit("_", 1); a = np.array(im)
    if k == "c": a = borde(a, g)
    return Image.fromarray(a)
