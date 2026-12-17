"""Figuritas para la vista general del juzgado (hojas del dueño en arte-original/sala-figuras/, recortadas según PIEZAS;
sobre verde croma). Quita el verde con borde suave (sin tinte verde), recorta y achica promediando (caja, premultiplicado) a la
altura de ALTO (píxeles de la pantalla 256×192), color de 15 bits. Sin contorno agregado: con contorno se veía tosco (dueño).
Sale assets/sala/fig-<quien>.png (y el doble en assets/hd/sala/). Dónde se paran: SALA_FIG en js/engine.js.
Uso: python3 herramientas/sala_figuras.py"""
import glob, os
from PIL import Image
import numpy as np
# (archivo, recorte [x0,y0,x1,y1] en la hoja o None, nombre de salida, alto en píxeles de la pantalla 256×192)
PIEZAS = [
    ("justo.jpg", None, "ines", 62),
    ("penna.png", None, "fiscal", 64, True),
    ("jueza.png", None, "jueza", 30),   # con su sillón; la mesa de la jueza la tapa de la cintura para abajo   # dibujo propio del dueño; mira a la derecha: se voltea para que mire al centro
    # público: en los balcones de arriba, chiquito e inclinado como la baranda (BARANDA)
    ("hoja1.jpg", (20, 695, 680, 1000), "publico-izq", 27),
    ("hoja1.jpg", (860, 700, 1520, 1000), "publico-der", 27),
]
# brazo que va DELANTE de la mesa (zona del dibujo en fracciones: x0, y0, x1, y1) → fig-<quien>-brazo.png
BRAZO = {"ines": (0.62, 0.2, 1.0, 0.52)}
# baranda de los balcones del fondo: borde de arriba en y = 57 + PENDIENTE·x (izquierda) y en espejo a la derecha
PENDIENTE = 0.37
BARANDA = lambda x: 57 + PENDIENTE * (x if x < 128 else 256 - x)
PUBLICO = {"publico-izq": 4, "publico-der": 252}   # dónde empieza cada grupo (borde de afuera), en x
SESGO = PENDIENTE   # el grupo baja hacia adentro, igual que la baranda
ALZA = 13       # cuánto asoma el grupo sobre la baranda (en su borde de afuera), en píxeles
for archivo, caja, quien, alto, *voltear in PIEZAS:
    fuente = Image.open("arte-original/sala-figuras/" + archivo).convert("RGB")
    if caja: fuente = fuente.crop(caja)
    if voltear and voltear[0]: fuente = fuente.transpose(Image.FLIP_LEFT_RIGHT)
    if quien.startswith("publico") and SESGO:   # inclinar el grupo como la baranda del balcón (los de más adentro quedan más abajo)
        w, h = fuente.size; d = int(SESGO * w); izq = quien.endswith("izq")
        fuente = fuente.transform((w, h + d), Image.AFFINE, (1, 0, 0, -SESGO if izq else SESGO, 1, 0 if izq else -d),
                                  Image.BICUBIC, fillcolor=(0, 255, 0))
    im = np.array(fuente).astype(float)
    r, g, b = im[..., 0], im[..., 1], im[..., 2]
    al = 1 - np.clip(((g - np.maximum(r, b)) - 40) / 60, 0, 1)
    im[..., 1] = np.minimum(g, np.maximum(r, b) + 10)
    ys, xs = np.where(al > 0.5)
    im = im[ys.min():ys.max() + 1, xs.min():xs.max() + 1]; al = al[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    for k, base in [(1, "assets/sala"), (2, "assets/hd/sala")]:
        H = alto * k; W = round(al.shape[1] * H / al.shape[0])
        rgb = np.array(Image.fromarray(np.uint8((im * al[..., None]).clip(0, 255))).resize((W, H), Image.BOX)).astype(float)
        a = np.array(Image.fromarray(np.uint8(al * 255)).resize((W, H), Image.BOX)).astype(float) / 255
        col = rgb / np.maximum(a, 1e-3)[..., None]
        out = np.zeros((H, W, 4), int); m = a > 0.45
        out[..., :3] = np.clip(col, 0, 255).astype(int) & 0xF8; out[..., 3] = np.where(m, 255, 0); out[~m] = 0
        os.makedirs(base, exist_ok=True); Image.fromarray(out.astype(np.uint8)).save(f"{base}/fig-{quien}.png", optimize=True)
        if quien in BRAZO:
            x0, y0, x1, y1 = BRAZO[quien]; b = np.zeros_like(out)
            ys, xs = slice(int(y0 * H), int(y1 * H)), slice(int(x0 * W), int(x1 * W)); b[ys, xs] = out[ys, xs]
            Image.fromarray(b.astype(np.uint8)).save(f"{base}/fig-{quien}-brazo.png", optimize=True)
    print(quien, W, H)

# capa del público: cada grupo sobre su balcón, borrado lo que cae detrás de la baranda → assets/sala/publico.png
for k, base in [(1, "assets/sala"), (2, "assets/hd/sala")]:
    capa = Image.new("RGBA", (256 * k, 192 * k))
    for quien, x0 in PUBLICO.items():
        g = Image.open(f"{base}/fig-{quien}.png"); W, H = g.size; izq = quien.endswith("izq")
        x = x0 * k if izq else x0 * k - W
        y = round((BARANDA(x0) - ALZA) * k)
        capa.alpha_composite(g, (x, y))
    a = np.array(capa)
    for X in range(256 * k):
        a[int(BARANDA(X / k) * k):, X] = 0
    Image.fromarray(a).save(f"{base}/publico.png", optimize=True)
    for quien in PUBLICO: os.remove(f"{base}/fig-{quien}.png")
print("público listo")
