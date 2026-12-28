"""Burbujas del dueño a tamaño HD: assets/burbujas/ (502 px) -> assets-hd/burbujas/ (1500 px).
Son de colores planos: se agranda cada color por separado y gana el más fuerte en cada punto, así el borde queda limpio.
Las líneas negras se quitan antes (al agrandarlas quedaban cortadas) y se vuelven a trazar parejas alrededor de cada forma."""
import os
import numpy as np
from PIL import Image, ImageFilter
from scipy.ndimage import distance_transform_edt as dist
os.makedirs("assets-hd/burbujas", exist_ok=True)
P = np.array([[255, 255, 255], [250, 5, 8], [125, 0, 8], [15, 8, 10]], np.float32); W = 1500; K = 2     # blanco, rojo, sombra, negro
for n in ("protesto", "un-momento", "toma-ya"):
    a = np.asarray(Image.open(f"assets/burbujas/{n}.png").convert("RGBA")).astype(np.float32); a = np.pad(a, ((6, 6), (6, 6), (0, 0)))
    c = ((a[..., None, :3] - P) ** 2).sum(-1).argmin(-1); c[(a[..., 0] - a[..., 1] < 60) & (a[..., :3].max(-1) < 215)] = 3; c[a[..., 3] < 128] = 4
    i = dist(c == 3, return_distances=False, return_indices=True); c = c[i[0], i[1]]
    t = (W * K, round(a.shape[0] * W / a.shape[1]) * K); clases = (0, 1, 2, 4)
    m = np.stack([np.asarray(Image.fromarray(((c == q) * 255).astype(np.uint8)).resize(t, Image.BICUBIC).filter(ImageFilter.GaussianBlur(9))).astype(np.int16) for q in clases], -1)
    g = np.array(clases)[m.argmax(-1)]; v = g < 4; letra = (g == 1) | (g == 2); o = np.zeros(g.shape + (4,), np.uint8); o[..., :3] = P[3]; o[v, :3] = P[g[v]]
    linea = ((dist(~v) < 8) & ~v) | ((dist(~letra) < 6) & ~letra); o[linea, :3] = P[3]; o[..., 3] = (v | linea) * 255
    Image.fromarray(o).resize((W, t[1] // K), Image.LANCZOS).save(f"assets-hd/burbujas/{n}.webp", quality=92, method=6)
