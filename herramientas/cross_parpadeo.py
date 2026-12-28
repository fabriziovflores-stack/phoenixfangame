"""Ojos cerrados para las poses de Cross que no los traían: salen de su propio dibujo «normal» (048 a medias, 001 cerrados).
Lee y escribe en arte-original-hd/cross/dibujos/: 2NN = pose NN a medio cerrar, 3NN = pose NN con los ojos cerrados.
Uso: python3 herramientas/cross_parpadeo.py"""
import numpy as np, cv2
from PIL import Image
A = "arte-original-hd/cross/dibujos/"
D = lambda n: np.array(Image.open(f"{A}{n:03d}.webp").convert("RGBA"))
PARPADO = [(811, 214), (816, 212), (832, 208), (846, 212), (858, 215), (870, 217), (872, 236), (866, 250), (850, 255), (832, 252), (822, 243), (812, 226)]
base = D(0); OJO = np.s_[196:264, 798:912]                 # zona de los ojos en el dibujo 000
def busca(p):                                              # dónde está ese mismo ojo en otra pose
    m = cv2.matchTemplate(p[..., :3], base[OJO][..., :3], cv2.TM_CCOEFF_NORMED); _, v, _, (x, y) = cv2.minMaxLoc(m); return v, x - 798, y - 196
def guarda(n, a): Image.fromarray(a).save(f"{A}{n:03d}.webp", quality=95, method=4)
def pega(n):
    p = D(n); v, dx, dy = busca(p); print(n, f"parecido {v:.3f}", dx, dy)
    if v < .85: return
    for pre, src in ((200, D(48)), (300, D(1))):
        d = (np.abs(src.astype(int) - base).max(-1) > 14).astype(np.uint8); d[264:] = 0; d[:196] = 0
        m = cv2.GaussianBlur(cv2.dilate(d, np.ones((7, 7))).astype(np.float32), (0, 0), 1.2)[..., None]
        M = np.float32([[1, 0, dx], [0, 1, dy]]); s = cv2.warpAffine(src, M, (1440, 1080)); m = cv2.warpAffine(m, M, (1440, 1080))[..., None]
        o = p.copy(); o[..., :3] = (p[..., :3] * (1 - m) + s[..., :3] * m).round(); guarda(pre + n, o)
def nervios():                                             # ojo muy abierto y ceja en alto: párpado nuevo con la línea del 001
    p = D(20); c = p[..., :3].copy(); z = np.zeros(c.shape[:2], np.uint8)
    cv2.fillPoly(z, [np.array(PARPADO)], 255)
    o = p.copy(); m = cv2.GaussianBlur(z.astype(np.float32) / 255, (0, 0), .8)[..., None]
    piel = np.median(c[228:240, 800:808].reshape(-1, 3), 0); o[..., :3] = c * (1 - m) + piel * m
    s = D(1)[..., :3].astype(np.float32); t = np.array([250, 190, 147], np.float32)
    k = np.clip((t.sum() - s.sum(-1)) / 480, 0, 1); k[:232] = 0; k[250:] = 0; k[:, :806] = 0; k[:, 857:] = 0; k[k < .3] = 0
    k = k[..., None]; o[..., :3] = o[..., :3] * (1 - k) + np.array([25, 15, 18]) * k; guarda(320, o)
for n in (10, 59, 57, 39, 44): pega(n)
nervios()
