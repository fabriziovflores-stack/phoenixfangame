"""Justo apuntando en el juicio: el brazo estirado, al tamaño del juicio (×1.3), es más ancho que la pantalla y la mano quedaba
fuera. Este script toma los cuadros grandes (512×384, de justo_apunta2.py con X2=1) y, en los que el brazo se pasa, hace dos cosas:
  · corre a Justo un poco hacia atrás (la mitad de lo que falta), y
  · acorta la manga (solo entre el hombro y la muñeca; la mano no se toca) lo que falta.
Así la mano queda completa dentro de la pantalla. Escribe los cuadros corregidos en la misma carpeta.
Uso: python3 herramientas/justo_brazo.py <carpeta_cuadros_grandes>"""
import sys, os, numpy as np
from PIL import Image
D = sys.argv[1]
LIMITE = 199 * 2      # x máxima (en el cuadro grande) para que la punta del dedo quede dentro de la pantalla del juicio
HOMBRO = 112 * 2      # desde aquí empieza el brazo
MANO = 46 * 2         # largo de la mano (no se achica)
for f in sorted(os.listdir(D)):
    if not (f.startswith("ap") or f.startswith("point")): continue
    im = np.array(Image.open(f"{D}/{f}").convert("RGBA")); al = im[..., 3] > 0
    xs = np.where(al.any(0))[0]
    if not len(xs) or xs.max() <= LIMITE: continue
    R = xs.max(); falta = R - LIMITE; corre = falta // 2; acorta = falta - corre
    muneca = R - MANO; largo = muneca - HOMBRO
    if largo <= acorta + 10: continue
    f_ = (largo - acorta) / largo
    W = im.shape[1]; nuevo = np.zeros_like(im)
    # para cada columna de salida, de qué columna viene (hombro igual, manga achicada, mano corrida)
    for xo in range(W):
        if xo < HOMBRO: xi = xo
        elif xo < HOMBRO + (largo - acorta): xi = HOMBRO + (xo - HOMBRO) / f_
        else: xi = xo + acorta
        xi = int(round(xi))
        if 0 <= xi < W: nuevo[:, xo] = im[:, xi]
    nuevo = np.roll(nuevo, -corre, axis=1); nuevo[:, W - corre:] = 0
    Image.fromarray(nuevo).save(f"{D}/{f}"); print(f, "punta", R, "→ corre", corre, "acorta", acorta)
