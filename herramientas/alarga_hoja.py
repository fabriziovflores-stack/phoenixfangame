"""Alarga hacia abajo cada celda de una hoja sobre verde, repitiendo su última fila de dibujo (el cuerpo sigue derecho).
Sirve cuando el dueño dibuja el personaje cortado más arriba que su base.png: así el corte queda escondido bajo el mueble.
Uso: python3 herramientas/alarga_hoja.py <hoja> <GX>x<GY> <px_a_agregar> <salida> [celdas_sin_alargar, ej. 12]"""
import sys, numpy as np
from PIL import Image
hoja, grid, extra, sal = sys.argv[1:5]; quietas = {int(k) for k in sys.argv[5].split(",")} if len(sys.argv) > 5 else set()
GX, GY = map(int, grid.split("x")); E = int(extra)
im = np.array(Image.open(hoja).convert("RGB")); H, W = im.shape[:2]; cw, ch = W / GX, H / GY
nch = round(ch) + E; out = np.zeros((nch * GY, W, 3), np.uint8); out[...] = (0, 255, 0)
for k in range(GX * GY):
    x0, y0 = round(k % GX * cw), round(k // GX * ch); x1, y1 = round(x0 + cw), round(y0 + ch)
    c = im[y0:y1, x0:x1]; oy = k // GX * nch
    out[oy:oy + c.shape[0], x0:x1] = c
    if k + 1 not in quietas:
        ci = c.astype(int); r, g, b = ci[..., 0], ci[..., 1], ci[..., 2]
        fg = ~((g > 140) & (g > r * 1.45) & (g > b * 1.45)); fg[:, :4] = 0; fg[:, -4:] = 0
        n = fg.sum(1); abajo = n[-40:]; fin = len(n) - 40 + np.where(abajo >= abajo.max() * .8)[0].max() - 2   # última fila con cuerpo
        fila = c[fin].copy(); fi = fila.astype(int)
        piel = (fi[:, 0] > 170) & (fi[:, 0] - fi[:, 2] > 45) & (fi[:, 1] > 110) & ~((fi[:, 1] > 140) & (fi[:, 1] > fi[:, 0] * 1.45))
        if piel.any() and (~piel & fg[fin]).any():     # las manos no se estiran: ahí sigue la ropa del lado
            buenas = np.where(~piel & fg[fin])[0]
            for x in np.where(piel)[0]: fila[x] = fila[buenas[np.abs(buenas - x).argmin()]]
        tela = fg[fin].copy()                              # se suaviza a lo ancho: si no, cada manchita se vuelve una raya
        if tela.any():
            ks = 15; f = fila.astype(float); suave = f.copy()
            for x in np.where(tela)[0]:
                v = [x2 for x2 in range(max(0, x - ks // 2), min(len(fila), x + ks // 2 + 1)) if tela[x2]]
                suave[x] = f[v].mean(0)
            fila = suave.astype(np.uint8)
        out[oy + fin:oy + nch, x0:x1] = fila
Image.fromarray(out).save(sal); print(sal, out.shape)
