"""Puesto del juez, hecho con el decorado del dueño: arte-original-hd/tribunal/estrado.webp -> assets-hd/tribunal/{juez,mesa-juez}.webp
La pared es la de la puerta del estrado, subida 300 px; en vez de la puerta va un panel de madera; la silla y el mesón se dibujan aquí."""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
B = "assets-hd/tribunal/"; W, H = 1920, 1080; K = 2; SUBE = 300
o = np.asarray(Image.open("arte-original-hd/tribunal/estrado.webp").convert("RGB").resize((W, H), Image.LANCZOS)); f = np.empty_like(o)
f[:H - SUBE] = o[SUBE:]; f[H - SUBE:] = o[-1]
yy, xx = np.mgrid[:H, :W].astype(np.float32); luz = np.exp(-((xx - 960) / 420) ** 2 - ((yy - 480) / 380) ** 2)[..., None]
madera = np.array([112, 58, 14]) * (1 - luz) + np.array([176, 100, 30]) * luz
y0 = 545 - SUBE; f[y0:, 592:1336] = madera[y0:, 592:1336]; f = Image.fromarray(f)
s = Image.new("L", (W, H), 0); ImageDraw.Draw(s).rectangle((560, y0 - 20, 1366, y0 + 22), fill=190); ImageDraw.Draw(s).rectangle((560, y0, 606, H), fill=150); ImageDraw.Draw(s).rectangle((1322, y0, 1366, H), fill=150)
m = Image.new("L", (W, H), 0); ImageDraw.Draw(m).rectangle((592, y0, 1335, H), fill=255); s = s.filter(ImageFilter.GaussianBlur(14)); s = Image.composite(s, Image.new("L", (W, H), 0), m)
f.paste((40, 18, 4), (0, 0), s)
def capa(): c = Image.new("RGBA", (W * K, H * K), (0, 0, 0, 0)); return c, ImageDraw.Draw(c)
def pon(base, c): base.paste(c.resize((W, H), Image.LANCZOS), (0, 0), c.resize((W, H), Image.LANCZOS))
def marco(a, q=30):                                                    # el mismo marco de esquinas cortadas de sus paneles
    x0, y0, x1, y1 = a; return [(x * K, y * K) for x, y in ((x0 + q, y0), (x1 - q, y0), (x1, y0 + q), (x1, y1), (x0, y1), (x0, y0 + q))]
c, d = capa(); p = marco((622, y0 + 34, 1306, 1100)); d.line([(x + 4, y + 6) for x, y in p + p[:1]], fill=(70, 34, 6, 255), width=8); d.line(p + p[:1], fill=(214, 156, 58, 255), width=7); pon(f, c)
# silla: respaldo alto, arco arriba
def silla(g):                                                          # g = cuánto se achica hacia adentro
    P = []
    for t in np.linspace(0, np.pi, 80): P.append((960 - np.cos(t) * (270 - g), 232 - np.sin(t) * (118 - g)))
    ancho = lambda y: 270 - g + (y - 232) * .03
    return [(x * K, y * K) for x, y in P + [(960 + ancho(900), 900), (960 - ancho(900), 900)]]
sm = Image.new("L", (W * K, H * K), 0); ImageDraw.Draw(sm).polygon([(x + 16, y + 14) for x, y in silla(-6)], fill=150); sm = sm.resize((W, H)).filter(ImageFilter.GaussianBlur(16)); f.paste((30, 14, 4), (0, 0), sm)
def rellena(g, dentro, fuera, cx, cy, rx, ry):
    q = Image.new("L", (W * K, H * K), 0); ImageDraw.Draw(q).polygon(silla(g), fill=255); q = q.resize((W, H), Image.LANCZOS)
    l = np.exp(-((xx - cx) / rx) ** 2 - ((yy - cy) / ry) ** 2)[..., None]; f.paste(Image.fromarray((np.array(fuera) * (1 - l) + np.array(dentro) * l).astype(np.uint8)), (0, 0), q)
rellena(-3, (60, 40, 8), (52, 34, 6), 960, 300, 300, 300); rellena(0, (232, 196, 92), (150, 116, 36), 860, 170, 260, 190); rellena(20, (92, 66, 16), (70, 48, 10), 960, 300, 300, 300)
rellena(24, (52, 112, 46), (22, 58, 22), 900, 260, 230, 330)
c, d = capa(); p = silla(50); d.line([(x + 3, y + 4) for x, y in p + p[:1]], fill=(14, 38, 14, 255), width=8); d.line(p + p[:1], fill=(74, 136, 62, 255), width=4)
for i, j in ((-110, 270), (110, 270), (0, 200), (-190, 330), (190, 330), (-190, 480), (190, 480)):      # botones del tapizado
    x, y = (960 + i) * K, j * K; d.ellipse((x - 16, y - 14, x + 16, y + 18), fill=(14, 38, 14, 255)); d.ellipse((x - 13, y - 14, x + 13, y + 12), fill=(190, 150, 60, 255)); d.ellipse((x - 8, y - 11, x + 2, y - 2), fill=(240, 212, 130, 255))
pon(f, c); f.save(B + "juez.webp", quality=92, method=6)
# mesón
M = np.zeros((H, W, 4), np.uint8); luz = np.exp(-((xx[0] - 960) / 560) ** 2)[:, None]
def franja(a, b, arriba, abajo):
    t = np.linspace(0, 1, b - a)[:, None, None]; col = np.array(arriba) * (1 - t) + np.array(abajo) * t
    M[a:b, :, :3] = (col * (.72 + .36 * luz[None])).clip(0, 255); M[a:b, :, 3] = 255
for a in ((806, 809, (60, 28, 6), (60, 28, 6)), (809, 812, (255, 214, 120), (255, 214, 120)), (812, 852, (226, 142, 52), (196, 112, 34)), (852, 856, (255, 206, 112), (240, 180, 84)), (856, 884, (150, 78, 22), (112, 54, 14)),
          (884, 890, (52, 22, 6), (52, 22, 6)), (890, 914, (164, 90, 28), (132, 66, 18)), (914, 920, (52, 22, 6), (52, 22, 6)), (920, 1080, (138, 72, 20), (112, 56, 14))): franja(*a)
mesa = Image.fromarray(M); c, d = capa()
for a in ((-120, 500), (540, 1380), (1420, 2040)):
    p = marco((a[0], 944, a[1], 1120), 26); d.line([(x + 4, y + 5) for x, y in p + p[:1]], fill=(66, 30, 6, 255), width=7); d.line(p + p[:1], fill=(206, 146, 54, 255), width=6)
mesa.alpha_composite(c.resize((W, H), Image.LANCZOS)); mesa.save(B + "mesa-juez.webp", lossless=True)
