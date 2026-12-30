"""Contorno de afuera de los personajes HD: lo deja de un grosor parejo (en píxeles de pantalla) sin tocar las líneas de adentro.
fino(im, px, grueso, tinte): px = píxeles del dibujo por píxel de pantalla; grueso = grosor final en pantalla; tinte 0 = negro, 1 = del color oscurecido de lo que rodea."""
import numpy as np, cv2
from PIL import Image
import scipy.ndimage as nd
def fino(im, px, grueso=1.5, tinte=0., tope=3.5):
    v = np.asarray(im).astype(np.float32); al = v[..., 3]; L = v[..., 0]*.3+v[..., 1]*.59+v[..., 2]*.11
    y, x = np.where(al > 0)
    if not len(y): return im
    m = 12; H, W = al.shape; z = np.s_[max(y.min()-m, 0):y.max()+m, max(x.min()-m, 0):x.max()+m]; a = np.pad(al[z], m); l = np.pad(L[z], m, constant_values=255)
    c = np.pad(v[z][..., :3], ((m, m), (m, m), (0, 0)))
    if y.max() >= H-3: a[-m:] = a[-m-1]                                                    # el corte de abajo no es contorno
    dentro = a > 127; dist, ind = nd.distance_transform_edt(dentro, return_indices=True)
    relleno = nd.binary_opening(dentro & (l > 52), iterations=1); dr, ir = nd.distance_transform_edt(~relleno, return_indices=True)      # hasta dónde llega la línea
    borde = dentro & (dist <= 1.5); t = np.where(borde, dr, 0); E = np.clip(t-grueso*px, 0, tope*px)*borde
    g = lambda q, s: cv2.GaussianBlur(q.astype(np.float32), (0, 0), s); s = 3*px; E = g(E, s)/np.maximum(g(borde, s), 1e-4)      # parejo a lo largo del borde
    sub = np.where(dentro, dist-.5+(a-255)/255*(dist <= 1.5), -1)                             # distancia al borde con fracción de píxel
    na = np.minimum(a, np.clip((g(sub, .6)-E)/1.2+.5, 0, 1)*255); na = np.where(E < .15, a, na)
    if tinte:
        k = np.clip((52-l)/20, 0, 1)*np.clip((grueso*px+1.5-(dist-E))/1.5, 0, 1)*tinte; f = nd.median_filter(c, (5, 5, 1))[ir[0], ir[1]]; f = np.stack([g(f[..., i], 2) for i in range(3)], -1)
        c = c*(1-k[..., None])+np.minimum(f*.33, 80)*k[..., None]
    o = v.copy(); o[z][..., 3] = na[m:-m, m:-m]; o[z][..., :3] = c[m:-m, m:-m]; return Image.fromarray(o.clip(0, 255).round().astype(np.uint8))
