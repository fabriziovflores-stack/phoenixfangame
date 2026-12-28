"""Pruebas del Caso 1 HD: la lámina del dueño (arte-original-hd/pruebas/lamina.png, 5 dibujos de 240 px sobre azul liso)
-> assets-hd/pruebas/*.webp, sin fondo y agrandados x4 redibujando las líneas.
Uso: python3 herramientas/pruebas_hd.py <x4.onnx> (el modelo se prepara como dice agranda.py)"""
import sys, numpy as np, onnxruntime as ort
from PIL import Image
from scipy import ndimage as nd
s = ort.InferenceSession(sys.argv[1], providers=["CPUExecutionProvider"])
def x4(v):
    v = np.pad(v, ((8, 8), (8, 8), (0, 0)), "edge"); r = s.run(None, {"x": v.transpose(2, 0, 1)[None].astype(np.float32) / 255})[0][0].transpose(1, 2, 0)
    return (r.clip(0, 1) * 255)[32:-32, 32:-32]
im = np.asarray(Image.open("arte-original-hd/pruebas/lamina.png").convert("RGB")).astype(np.float32); FONDO = im[2, 2].copy()
# nombre: dónde está en la lámina
for n, (a, b) in {"torta": (0, 240), "torta-atras": (240, 480), "cuchillo": (490, 720), "autopsia": (720, 970), "corbata": (970, 1200)}.items():
    v = im[:, a:b]; g = x4(v); suave = np.asarray(Image.fromarray(v.astype(np.uint8)).resize((v.shape[1] * 4, v.shape[0] * 4), Image.LANCZOS)).astype(np.float32)
    d = np.abs(suave - FONDO).max(-1); et, k = nd.label(d < 7); borde = np.unique(np.r_[et[0], et[-1], et[:, 0], et[:, -1]]); fuera = np.isin(et, borde[borde > 0])      # solo el azul que toca el borde
    dentro = nd.binary_fill_holes(~fuera); et, k = nd.label(dentro); dentro = et == 1 + np.argmax(np.bincount(et.ravel())[1:])
    if n == "autopsia": g = suave                      # el redibujado convertía las letras en rayas
    dentro = nd.gaussian_filter(nd.binary_erosion(dentro, iterations=3).astype(np.float32), 3 if n.startswith("torta") else 6) > .5                                   # silueta pareja
    if n.startswith("torta"): dentro |= nd.binary_erosion(~fuera, iterations=2) & (np.arange(960)[:, None] < 180)                    # las mechas, que son finitas
    nucleo = nd.binary_erosion(dentro, iterations=2); i = nd.distance_transform_edt(~nucleo, return_distances=False, return_indices=True); g = np.where(nucleo[..., None], g, g[i[0], i[1]])
    linea = nd.gaussian_filter((nd.distance_transform_edt(~dentro) <= 3.5).astype(np.float32), .9); lleno = nd.gaussian_filter(dentro.astype(np.float32), .9)[..., None]   # contorno oscuro, como el de los personajes
    g = g * lleno + np.array([30, 20, 24]) * (1 - lleno); al = linea
    o = Image.fromarray(np.dstack([g, al * 255]).round().clip(0, 255).astype(np.uint8)); q = o.getchannel("A").point(lambda v: 255 * (v > 8)).getbbox(); o = o.crop(q)
    m = max(o.size) + 24; c = Image.new("RGBA", (m, m)); c.paste(o, ((m - o.width) // 2, (m - o.height) // 2)); c.save(f"assets-hd/pruebas/{n}.webp", quality=92, method=6); print(n, c.size)
