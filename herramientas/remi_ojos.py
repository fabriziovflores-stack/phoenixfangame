"""Remi con los ojos más chicos (elegido por el dueño, 30 de diciembre de 2026: opción C), para que se parezca más al resto del elenco.
No redibuja nada: baja el párpado, sube apenas la línea de abajo y la ceja acompaña; las pecas, el pelo y la boca quedan igual. Lo usa remi_hd.py.
OJOS: dibujo (o gesto) -> (cuánto queda del alto, inclinación de la cara en grados, [(izquierda, derecha, arriba, abajo) de cada ojo]) en píxeles del dibujo.
Los parpadeos llevan el mismo movimiento que su gesto, para que el flequillo no salte. Sin tocar, a propósito: las caras de ojos ya entrecerrados (burlona, impaciente, normal_2, dibujando_7)."""
import numpy as np, cv2
from PIL import Image
from scipy.interpolate import PchipInterpolator
OJOS = {
 "normal": (.76, 0, [(362, 426, 252, 293), (478, 540, 252, 293)]), "normal_1": (.76, 0, [(357, 423, 256, 300), (475, 540, 255, 300)]), "normal_3": (.78, 0, [(357, 427, 252, 301), (475, 541, 251, 301)]), "normal_2": None,
 "reverencia_c": (.76, 0, [(365, 429, 251, 295), (482, 546, 251, 295)]), "pensativa": (.76, -9, [(390, 457, 220, 270), (506, 552, 205, 252)]), "sorprendida": (.79, 0, [(368, 435, 248, 304), (489, 546, 248, 304)]),
 "salto_c": (.79, 0, [(370, 428, 259, 315), (483, 542, 254, 313)]), "saltos_1": (.79, -5, [(352, 419, 242, 302), (473, 528, 232, 295)]), "enfadada": (.86, 0, [(411, 481, 325, 374), (520, 590, 328, 372)]),
 "inspirada": (.76, -8, [(392, 458, 218, 273), (511, 549, 206, 258)]), "dibujando": (.78, 0, [(398, 470, 295, 338), (517, 573, 295, 339)]), "dibujando_6": (.78, 0, [(400, 468, 289, 340), (514, 576, 288, 339)]),
 "dibujando_7": None, "senalando": (.76, 6, [(342, 418, 251, 304)]), "susurrando": (.78, 0, [(346, 416, 309, 359), (469, 550, 310, 360)]),
 "complice": (.76, 12, [(475, 548, 250, 301), (588, 640, 279, 319)]), "tension": (.78, 4, [(178, 203, 305, 352), (237, 321, 318, 368)]), "escondida_c": (.82, 0, [(408, 504, 296, 366), (549, 620, 307, 370)]), "escondidas": (.82, 0, [(408, 504, 296, 366), (549, 620, 307, 370)])}
suave = lambda t: (lambda x: x * x * (3 - 2 * x))(np.clip(t, 0, 1))
def achica(im, nombre):
    d = OJOS.get(nombre, OJOS.get(nombre.rsplit("_", 1)[0]))
    if not d: return im
    q, ang, ojos = d; a = np.asarray(im).astype(np.float32); H, W = a.shape[:2]; yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); X, Y = xx.copy(), yy.copy(); c, s = np.cos(np.radians(ang)), np.sin(np.radians(ang))
    for x0, x1, t, b in ojos:
        cx, cy = (x0 + x1) / 2, (t + b) / 2; m, h = (x1 - x0) / 2, (b - t) / 2; u = (xx - cx) * c + (yy - cy) * s; v = -(xx - cx) * s + (yy - cy) * c
        baja = 2 * h * (1 - q) * .5; sube = 2 * h * (1 - q) * .5; ceja = baja * .5
        f = PchipInterpolator([-h - 66, -h - 62, -h - 32 + ceja, -h - 8 + ceja, -h + baja, h - sube, h + 34, h + 38], [-h - 66, -h - 62, -h - 32, -h - 8, -h, h, h + 34, h + 38])
        w = 1 - suave((np.abs(u) - m + 6) / 46); dv = np.where((v > -h - 66) & (v < h + 38), f(np.clip(v, -h - 66, h + 38)) - v, 0) * w
        du = u * .05 * (1 - suave((np.abs(u) / m - .8) / .8)) * (1 - suave((np.abs(v) / h - .8) / .8)); X += du * c - dv * s; Y += du * s + dv * c
    o = np.asarray(im); toca = (np.abs(X - xx) + np.abs(Y - yy) > .02)[..., None]
    a[..., :3] *= a[..., 3:] / 255; r = cv2.remap(a, X.astype(np.float32), Y.astype(np.float32), cv2.INTER_CUBIC); r[..., 3] = r[..., 3].clip(0, 255); r[..., :3] = r[..., :3] * 255 / np.maximum(r[..., 3:], 1)
    return Image.fromarray(np.where(toca, r.clip(0, 255).round(), o).astype(np.uint8))
