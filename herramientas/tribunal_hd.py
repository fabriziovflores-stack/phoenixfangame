"""Tribunal HD: arte-original-hd/tribunal/ -> assets-hd/tribunal/ (todo a 1920x1080)
La fiscalía es el fondo de la defensa en espejo. panorama.webp (4800x1080) sirve para el barrido de cámara:
defensa en x=0, estrado en x=1440, fiscalía en x=2880; el tramo borroso es el dibujo del dueño, y termina calzado con el estrado."""
import os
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
P.paste(lado, (0, 0), mas); P.paste(ImageOps.mirror(lado), (3300, 0), ImageOps.mirror(mas))
P.save(B + "panorama.webp", quality=88, method=6)
for n in ("defensa", "fiscalia", "ayudante"):
    c = Image.new("RGBA", S); im = Image.open(A + f"mesa-{n}.png").convert("RGBA")
    c.paste(im, (8, 880) if n == "ayudante" else (0, 840)); c.save(B + f"mesa-{n}.webp", lossless=True)
