"""Dibuja la mesa de defensa como en Phoenix: casi de canto, solo el borde (sin verla desde arriba).
Escribe arte-original/juzgado-v2/defensa-mesa-dibujada.png (1024×768, fondo transparente).
Uso: python3 herramientas/mesa_juzgado.py"""
from PIL import Image, ImageDraw
import numpy as np
W, H = 1024, 768
FIN = 0.80 * W                     # donde termina la mesa
def y_top(x): return H * (0.775 + 0.02 * x / FIN)   # el borde baja apenas hacia la derecha
img = np.zeros((H, W, 4), np.float32)
def col(c): return np.array([int(c[1:3], 16), int(c[3:5], 16), int(c[5:7], 16)], np.float32)
LABIO, LABIO_LUZ, RAYA, MOLD, CARA, CARA_OSC = map(col, ["#C8642E", "#F0A060", "#5A2410", "#A84E26", "#B85A2C", "#7A3418"])
for x in range(W):
    if x > FIN: continue
    t = y_top(x)
    for y in range(int(t), H):
        d = (y - t) / H
        if d < 0.030:                                    # canto de arriba (brillante, con reflejo)
            k = 1 - d / 0.030; c = LABIO + (LABIO_LUZ - LABIO) * (k ** 3) * (0.6 + 0.4 * np.sin(x / W * 9) ** 2)
        elif d < 0.036: c = RAYA                          # sombra bajo el canto
        elif d < 0.058: c = MOLD + (LABIO - MOLD) * 0.35 * (1 - (d - 0.036) / 0.022)   # moldura
        elif d < 0.063: c = RAYA
        else:                                             # cara de adelante, se oscurece hacia abajo
            k = min(1, (d - 0.063) / 0.16); c = CARA + (CARA_OSC - CARA) * k
        if abs(x - 0.40 * W) < 2 and d > 0.063: c = RAYA  # unión entre tablones
        if FIN - x < 6: c = c * 0.75                      # sombra del extremo
        img[y, x, :3] = c; img[y, x, 3] = 255
Image.fromarray(img.astype(np.uint8), "RGBA").save("arte-original/juzgado-v2/defensa-mesa-dibujada.png")
print("listo")
