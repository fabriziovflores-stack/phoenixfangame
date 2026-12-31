"""Pruebas del Caso 2 HD: la lámina del dueño (arte-original-hd/pruebas/lamina-caso2.webp, 6 dibujos, ya sin fondo) -> assets-hd/pruebas/a82-*.webp, agrandados x4 redibujando las líneas.
La caja de la bodega viene aparte y grande (equipaje-caso2.webp): esa no se agranda.
Uso: python3 herramientas/pruebas_caso2_hd.py <x4.onnx> [carpeta]   (igual que pruebas_hd.py)
La lámina ya trae la línea del borde con su medio tono: se respeta tal cual. (Antes se recortaba por la mitad y esa línea quedaba como serrucho.)"""
import sys, cv2, numpy as np
from PIL import Image
from scipy import ndimage as nd
from pruebas_hd import agrandador, cerca, encuadra
def abre(r): return np.asarray(Image.open("arte-original-hd/pruebas/" + r).convert("RGBA")).astype(np.float32)
def recorta(im, m):
    y, x = np.where(m); c = np.s_[max(y.min() - 8, 0):y.max() + 9, max(x.min() - 8, 0):x.max() + 9]
    a = np.where(nd.binary_dilation(m[c], iterations=4), ((im[c][..., 3] - 16) / 230).clip(0, 1), 0); return im[c][..., :3], a      # la transparencia de la lámina va de 0 a 250 y trae motas muy tenues alrededor
x4 = agrandador(*sys.argv[1:3]); im = abre("lamina-caso2.webp")
e, n = nd.label(im[..., 3] > 128); t = np.bincount(e.ravel()); t[0] = 0; g = [(e == i) for i in np.argsort(t)[-6:]]      # los seis dibujos; lo demás son motas
g.sort(key=lambda m: (nd.center_of_mass(m)[0] > im.shape[0] / 2, nd.center_of_mass(m)[1]))
for m, nombre in zip(g, ["autopsia", "plano", "diario", "grabadora", "boina", "pasajeros"]):
    v, a = recorta(im, m); linea = np.median(v[(a > .25) & (a < .85)], 0); v = x4(np.where(a[..., None] > .3, v, linea), "a82-" + nombre)      # por fuera, liso, el color de su propia línea
    a = cv2.resize(a.astype(np.float32), None, fx=4, fy=4, interpolation=cv2.INTER_CUBIC); encuadra(v, ((nd.gaussian_filter(a, 1.2) - .5) * 1.9 + .5).clip(0, 1), "a82-" + nombre)
im = abre("equipaje-caso2.webp"); e, n = nd.label(im[..., 3] > 128); v, a = recorta(im, e == 1 + np.argmax(np.bincount(e.ravel())[1:])); encuadra(cerca(v, a > .5), a, "a82-equipaje")
