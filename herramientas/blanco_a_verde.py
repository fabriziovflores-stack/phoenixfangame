"""Pasa a verde croma el fondo BLANCO de una hoja en cuadrícula (para usarla después con hoja.py).
En cada celda se rellena desde los bordes de arriba, izquierda y derecha (no el de abajo: ahí está el cuerpo cortado)
todo lo que es blanco o gris claro y está unido al borde; lo blanco encerrado por la línea del dibujo (ojos, pelo cano)
no se toca. Las líneas grises de la cuadrícula también quedan verdes.
Uso: python3 herramientas/blanco_a_verde.py <hoja> <GX>x<GY> <salida.png>"""
import sys, numpy as np, cv2
from PIL import Image
hoja, grid, sal = sys.argv[1:4]
GX, GY = map(int, grid.split("x"))
im = np.array(Image.open(hoja).convert("RGB")).astype(int); H, W = im.shape[:2]
mx, mn = im.max(2), im.min(2)
claro = (mn > 185) & (mx - mn < 30)
fondo = np.zeros((H, W), bool)
cw, ch = W / GX, H / GY
for j in range(GY):
    for i in range(GX):
        x0, y0, x1, y1 = round(i * cw), round(j * ch), round((i + 1) * cw), round((j + 1) * ch)
        c = claro[y0:y1, x0:x1].copy()
        n, lab = cv2.connectedComponents(c.astype(np.uint8), connectivity=4)
        bordes = set(np.unique(lab[:5])) | set(np.unique(lab[:, :5])) | set(np.unique(lab[:, -5:]))
        bordes.discard(0)
        f = np.isin(lab, list(bordes))
        f[:4] = True; f[:, :4] = True; f[:, -4:] = True            # líneas de la cuadrícula
        if j < GY - 1: f[-4:] |= claro[y1 - 4:y1, x0:x1]
        fondo[y0:y1, x0:x1] = f
# el halo claro del borde del dibujo (jpg) también pasa a fondo
casi = (mn > 165) & (mx - mn < 45)
for _ in range(2):
    fondo |= cv2.dilate(fondo.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool) & casi
o = im.copy(); o[fondo] = (0, 255, 0)
Image.fromarray(o.astype(np.uint8)).save(sal)
print("listo", sal, round(fondo.mean() * 100), "% fondo")
