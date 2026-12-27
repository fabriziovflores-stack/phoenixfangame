"""Tribunal HD: arte-original-hd/tribunal/ -> assets-hd/tribunal/ (todo a 1920x1080)
La fiscalía es el fondo de la defensa en espejo. la cámara recorre 8640 px: defensa en x=0, estrado en 3360, fiscalía en 6720.
panorama.webp (4800x1080) = lo que hay entre defensa y fiscalía: el tramo borroso del dueño a cada lado del estrado; sus puntas
nacen del borde de la defensa / fiscalía para que no se vea la unión. barrido.webp = todo el recorrido con las mesas, borroso
hacia el lado (como en una foto movida); el motor lo mezcla según la velocidad."""
import os
import numpy as np
from PIL import Image, ImageOps
A, B = "arte-original-hd/tribunal/", "assets-hd/tribunal/"; os.makedirs(B, exist_ok=True)
S = (1920, 1080); L = Image.LANCZOS
f = {n: Image.open(A + n + ".webp").convert("RGB").resize(S, L) for n in ("defensa", "estrado", "ayudante")}
f["fiscalia"] = ImageOps.mirror(f["defensa"])
for n, im in f.items(): im.save(B + n + ".webp", quality=92, method=6)
b = Image.open(A + "barrido.webp").convert("RGB"); k = 1080 / b.height; b = b.resize((round(b.width * k), 1080), L).crop((0, 0, 1500, 1080))
lado = Image.new("RGB", (1500, 1080)); lado.paste(b)
P = Image.new("RGB", (4800, 1080)); P.paste(f["estrado"], (1440, 0))
m = Image.linear_gradient("L").rotate(90).resize((60, 1080))            # 60 px de unión suave
m = m if m.getpixel((0, 0)) > 128 else ImageOps.mirror(m)
mas = Image.new("L", (1500, 1080), 255); mas.paste(m, (1440, 0))
def movido(im, w):                                                       # borroso solo de lado
    a = np.asarray(im).astype(np.float64)
    for _ in range(2):
        q = np.cumsum(np.pad(a, ((0, 0), (w // 2 + 1, w // 2), (0, 0)), mode="edge"), axis=1); a = (q[:, w:] - q[:, :-w])[:, :im.width] / w
    return Image.fromarray(a.clip(0, 255).astype(np.uint8))
sigue = ImageOps.mirror(f["defensa"].crop((1920 - 700, 0, 1920, 1080))); lejos = movido(sigue, 160)     # la defensa sigue más allá del borde
x = np.arange(700) / 700.0; paso = lambda a, b: np.clip((x - a) / (b - a), 0, 1)[None, :, None]
t = np.asarray(sigue) * (1 - paso(0, .3)) + np.asarray(lejos) * paso(0, .3)
t = t * (1 - paso(.15, 1)) + np.asarray(lado.crop((0, 0, 700, 1080))) * paso(.15, 1); lado.paste(Image.fromarray(t.astype(np.uint8)), (0, 0))
P.paste(lado, (0, 0), mas); P.paste(ImageOps.mirror(lado), (3300, 0), ImageOps.mirror(mas))
P.save(B + "panorama.webp", quality=88, method=6)
for n in ("defensa", "fiscalia", "ayudante"):
    c = Image.new("RGBA", S); im = Image.open(A + f"mesa-{n}.png").convert("RGBA")
    c.paste(im, (8, 880) if n == "ayudante" else (0, 840)); c.save(B + f"mesa-{n}.webp", lossless=True)
T = Image.new("RGB", (8640, 1080)); T.paste(P, (1920, 0))
for n, x0 in (("defensa", 0), ("fiscalia", 6720)):
    c = f[n].copy(); m = Image.open(B + f"mesa-{n}.webp"); c.paste(m, (0, 0), m); T.paste(c, (x0, 0))
movido(T, 260).resize((1080, 1080), Image.BOX).save(B + "barrido.webp", quality=90, method=6)
