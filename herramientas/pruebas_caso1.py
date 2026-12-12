"""Pruebas del Caso 1 «Caída final» dibujadas por código (provisorias hasta que lleguen las ilustraciones del dueño).
Hace: plano del gimnasio grande (256×192, para tocar el lugar: cmd senalar) y chico (96×96), cinturón, martillo,
fotos de Chayo (ícono + versión grande con las dos fotos), foto de la escena (ícono + grande).
Las zonas del plano que se tocan en el juego usan estas mismas coordenadas (ver ZONAS).
Uso: python3 herramientas/pruebas_caso1.py"""
from PIL import Image, ImageDraw, ImageFont
import numpy as np
B = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"; R = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
F8, F7, F6 = ImageFont.truetype(B, 8), ImageFont.truetype(R, 7), ImageFont.truetype(R, 6)
def q(im): a = np.array(im.convert("RGBA")); a[..., :3] &= 0xF8; return Image.fromarray(a)
def txt(d, x, y, s, f=F8, c=(31, 58, 95)): w = d.textlength(s, font=f); d.text((x - w / 2, y), s, font=f, fill=c)

# ---------- plano grande ----------
W, H = 256, 192
PAPEL = (232, 236, 242); GRID = (205, 214, 228); MURO = (31, 58, 95)
im = Image.new("RGB", (W, H), PAPEL); d = ImageDraw.Draw(im)
for x in range(0, W, 8): d.line([(x, 0), (x, H)], fill=GRID)
for y in range(0, H, 8): d.line([(0, y), (W, y)], fill=GRID)
def muro(a, b): d.line([a, b], fill=MURO, width=3)
# edificio
muro((10, 10), (246, 10)); muro((10, 10), (10, 182)); muro((246, 10), (246, 182)); muro((10, 182), (246, 182))
# camarín de visita / duchas (izquierda)
muro((60, 10), (60, 100)); muro((10, 100), (60, 100))
d.line([(60, 70), (60, 84)], fill=PAPEL, width=3)
txt(d, 35, 30, "CAMARÍN"); txt(d, 35, 40, "DE VISITA", F7)
for x in range(18, 56, 10): d.ellipse([x, 70, x + 6, 76], outline=(110, 170, 230)); d.line([(x + 3, 76), (x + 3, 84)], fill=(110, 170, 230))
txt(d, 35, 88, "duchas", F7)
# pasillo del fondo y camarín principal + baño (arriba)
muro((60, 46), (246, 46)); muro((150, 10), (150, 46))
d.line([(110, 46), (124, 46)], fill=PAPEL, width=3); d.line([(190, 46), (204, 46)], fill=PAPEL, width=3)
txt(d, 105, 18, "CAMARÍN"); txt(d, 105, 28, "PRINCIPAL", F7)
d.rectangle([76, 36, 130, 40], fill=(160, 120, 70))                       # banca
txt(d, 198, 22, "BAÑO")
txt(d, 150, 52, "pasillo", F7)
muro((60, 60), (246, 60)); d.line([(140, 60), (160, 60)], fill=PAPEL, width=3)
# ring con faldón
d.rectangle([96, 76, 176, 140], fill=(70, 110, 200)); d.rectangle([102, 82, 170, 134], fill=(235, 235, 240), outline=(200, 60, 60))
for k, c in enumerate([(200, 60, 60), (240, 240, 240), (60, 90, 200)]):
    d.rectangle([104 + k * 2, 84 + k * 2, 168 - k * 2, 132 - k * 2], outline=c)
txt(d, 136, 104, "RING")
txt(d, 136, 142, "faldón hasta el suelo", F6, (60, 90, 200))
# mesa de la campana: esquina de abajo a la derecha del ring
d.rectangle([180, 132, 202, 146], fill=(170, 120, 70), outline=MURO); d.ellipse([186, 134, 194, 142], fill=(214, 170, 60))
txt(d, 214, 126, "CAMPANA", F7)
# caja de herramientas bajo el faldón, junto a la silla del campanero (línea punteada = escondida)
for x in range(168, 182, 3): d.line([(x, 121), (x + 1, 121)], fill=(120, 80, 40)); d.line([(x, 129), (x + 1, 129)], fill=(120, 80, 40))
d.line([(168, 121), (168, 129)], fill=(120, 80, 40)); d.line([(181, 121), (181, 129)], fill=(120, 80, 40))
txt(d, 214, 150, "(caja bajo el faldón)", F6, (120, 80, 40))
# graderías y entrada
for y in (156, 164): d.rectangle([40, y, 230, y + 5], fill=(190, 160, 120))
txt(d, 136, 171, "PÚBLICO", F7)
d.line([(120, 182), (152, 182)], fill=PAPEL, width=3); txt(d, 136, 184, "ENTRADA", F6)
txt(d, 35, 118, "GIMNASIO", F7); txt(d, 35, 127, "LOS HALCONES", F6)
q(im).save("assets/pruebas/plano-gimnasio-grande.png")
q(im.resize((96, 72), Image.LANCZOS).crop((0, 0, 96, 72))).save("assets/pruebas/plano-gimnasio.png")

# ---------- íconos 96×96 ----------
def icono(fondo=(226, 222, 210)):
    i = Image.new("RGB", (96, 96), fondo); return i, ImageDraw.Draw(i)
# cinturón: correa negra y placa RECTANGULAR dorada de esquinas rectas
i, d = icono()
d.rounded_rectangle([4, 40, 92, 58], 6, fill=(30, 26, 26))
for x in range(10, 90, 8): d.point((x, 49), fill=(90, 80, 70))
d.rectangle([26, 28, 70, 70], fill=(214, 172, 60), outline=(120, 90, 30), width=2)
d.rectangle([32, 34, 64, 64], outline=(150, 110, 40))
d.ellipse([40, 41, 56, 57], outline=(150, 110, 40), width=2)
d.polygon([(62, 60), (68, 62), (66, 68), (60, 66)], fill=(110, 20, 20))      # mancha
q(i).save("assets/pruebas/cinturon.png")
# martillo: cabeza REDONDA de bronce y mango corto
i, d = icono()
d.rounded_rectangle([44, 40, 52, 90], 3, fill=(130, 90, 50), outline=(80, 50, 30))
d.ellipse([28, 10, 68, 50], fill=(196, 140, 60), outline=(110, 70, 30), width=2)
d.ellipse([36, 16, 50, 28], fill=(232, 190, 110))
d.ellipse([52, 34, 60, 42], fill=(110, 20, 20))
q(i).save("assets/pruebas/martillo.png")
# foto de la campana (dibujo simple): mesa, campana y una mano con martillo o llave
def foto(llave, w=120, h=96, hora=""):
    """llave=False: foto 1 (martillo; termo tapado y taza roja). llave=True: foto 2 (llave inglesa; termo destapado, sin taza)."""
    f = Image.new("RGB", (w, h), (250, 250, 250)); d = ImageDraw.Draw(f)
    d.rectangle([5, 5, w - 6, h - 18], fill=(70, 60, 80))
    d.rectangle([8, 8, w - 9, 30], fill=(200, 170, 90))                         # focos
    d.rectangle([5, 50, w - 6, h - 18], fill=(60, 90, 170))                      # faldón
    d.rectangle([20, 52, w - 30, 60], fill=(150, 100, 60))                       # mesa
    d.pieslice([30, 26, 60, 56], 180, 360, fill=(214, 170, 60)); d.rectangle([44, 40, 46, 52], fill=(110, 80, 40))
    d.rectangle([70, 30, 100, 78], fill=(60, 80, 140))                           # delantal azul
    d.ellipse([74, 14, 96, 36], fill=(230, 190, 150)); d.arc([76, 14, 94, 26], 180, 360, fill=(240, 240, 240), width=3)
    d.rectangle([w - 26, 36, w - 18, 52], fill=(170, 40, 40), outline=(90, 20, 20))      # termo rojo
    if not llave:
        d.rectangle([w - 27, 32, w - 17, 36], fill=(150, 30, 30))                       # tapa puesta
        d.rectangle([w - 15, 42, w - 7, 52], fill=(220, 50, 50), outline=(110, 20, 20)) # taza roja al lado
    else:
        d.rectangle([w - 24, 34, w - 20, 36], fill=(60, 60, 60))                        # boca abierta, sin taza
    if llave:
        d.line([(60, 36), (78, 50)], fill=(170, 175, 185), width=4); d.ellipse([54, 30, 64, 40], outline=(170, 175, 185), width=3)
    else:
        d.line([(62, 40), (78, 50)], fill=(120, 80, 40), width=3); d.ellipse([54, 32, 66, 44], fill=(196, 140, 60))
    d.text((w - 34, h - 15), hora, font=F8, fill=(40, 40, 120))
    return f
i, d = icono((210, 214, 222))
i.paste(foto(False, 120, 96, "21:30").resize((60, 48), Image.LANCZOS).rotate(6, expand=True, fillcolor=(210, 214, 222)), (4, 6))
i.paste(foto(True, 120, 96, "22:31").resize((60, 48), Image.LANCZOS).rotate(-5, expand=True, fillcolor=(210, 214, 222)), (30, 38))
q(i).save("assets/pruebas/fotochayo.png")
g = Image.new("RGB", (256, 192), (40, 40, 52)); g.paste(foto(False, 120, 96, "21:30"), (6, 48)); g.paste(foto(True, 120, 96, "22:31"), (130, 48))
dg = ImageDraw.Draw(g); txt(dg, 66, 150, "Foto 1", F8, (240, 240, 240)); txt(dg, 190, 150, "Foto 2", F8, (240, 240, 240))
q(g).save("assets/pruebas/fotochayo-grande.png")
# foto de la escena: camarín con casilleros, banca, manta y la taza roja volcada junto a la banca
def escena(w, h):
    f = Image.new("RGB", (w, h), (250, 250, 250)); d = ImageDraw.Draw(f); s = w / 256
    d.rectangle([6 * s, 6 * s, w - 7 * s, h - 7 * s], fill=(160, 170, 160))
    for k in range(6): d.rectangle([(14 + k * 26) * s, 14 * s, (36 + k * 26) * s, 100 * s], fill=(80, 130, 90), outline=(40, 70, 50))
    d.rectangle([6 * s, 100 * s, w - 7 * s, h - 7 * s], fill=(120, 110, 100))
    d.rectangle([30 * s, 112 * s, 150 * s, 120 * s], fill=(160, 120, 70))      # banca
    d.ellipse([40 * s, 130 * s, 170 * s, 168 * s], fill=(100, 80, 110))         # manta
    # botas que asoman bajo la manta: una amarrada, la otra con los cordones sueltos
    d.rounded_rectangle([18 * s, 140 * s, 40 * s, 152 * s], 3 * s, fill=(40, 30, 30))
    d.rounded_rectangle([20 * s, 154 * s, 42 * s, 166 * s], 3 * s, fill=(40, 30, 30))
    for k in range(3): d.line([(24 * s + k * 5 * s, 142 * s), (27 * s + k * 5 * s, 150 * s)], fill=(230, 230, 230))
    d.line([(26 * s, 160 * s), (12 * s, 170 * s)], fill=(230, 230, 230), width=max(1, round(s))); d.line([(30 * s, 160 * s), (22 * s, 176 * s)], fill=(230, 230, 230), width=max(1, round(s)))
    d.ellipse([150 * s, 120 * s, 176 * s, 128 * s], fill=(90, 50, 30))         # café derramado
    d.polygon([(152 * s, 114 * s), (162 * s, 112 * s), (164 * s, 122 * s), (154 * s, 124 * s)], fill=(220, 50, 50), outline=(110, 20, 20))  # taza roja volcada
    return f
i, d = icono((210, 214, 222)); i.paste(escena(84, 64), (6, 16)); q(i).save("assets/pruebas/escena.png")
q(escena(256, 192)).save("assets/pruebas/escena-grande.png")
# reverso del cinturón en grande: placas con los campeones
g = Image.new("RGB", (256, 192), (40, 36, 34)); dg = ImageDraw.Draw(g)
dg.rounded_rectangle([8, 70, 248, 122], 10, fill=(24, 20, 20))
dg.rectangle([58, 30, 198, 162], fill=(150, 116, 46), outline=(90, 66, 24), width=3)
txt(dg, 128, 36, "CAMPEONES DE LA LIGA", F8, (40, 28, 10))
PL = [("1979–1991", "«El Cóndor» Ramírez"), ("1991–2·XI·1999", "Héctor «El Badajo» Badajo"), ("2·XI·1999–", "Rubén «El Toro» Bustos")]
for k, (a, n) in enumerate(PL):
    y = 54 + k * 34
    dg.rectangle([66, y, 190, y + 28], fill=(200, 162, 74), outline=(110, 80, 30))
    txt(dg, 128, y + 3, a, F7, (60, 40, 10)); txt(dg, 128, y + 14, n, F7, (40, 26, 6))
txt(dg, 128, 176, "Reverso del cinturón", F8, (230, 220, 200))
q(g).save("assets/pruebas/cinturon-grande.png")
# las que ya tienen ilustración del dueño se rehacen desde ella (y sus versiones provisorias grandes sobran)
import runpy, os
runpy.run_path("herramientas/pruebas_caso1_arte.py")
for f, hecho in (("fotochayo-grande.png", "fotochayo-1.webp"), ("cinturon-grande.png", "cinturon-grande.webp"), ("escena-grande.png", "escena-grande.webp")):
    if os.path.exists("assets/pruebas/" + hecho) and os.path.exists("assets/pruebas/" + f): os.remove("assets/pruebas/" + f)
print("ok")
