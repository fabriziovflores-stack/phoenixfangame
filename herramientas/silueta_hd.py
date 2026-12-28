"""Silueta provisoria (assets-hd/personajes/silueta) para un personaje que todavía no tiene dibujos. Uso: python3 herramientas/silueta_hd.py"""
import json
from PIL import Image, ImageDraw, ImageFont
W, H, Z = 1440, 1080, 2
im = Image.new("RGBA", (W*Z, H*Z)); d = ImageDraw.Draw(im); s = lambda *p: [v*Z for v in p]
def cuerpo(g, c):                                  # g = cuánto se agranda (para el borde)
    d.ellipse(s(590-g, 95-g, 850+g, 420+g), fill=c)
    d.rounded_rectangle(s(628-g, 330, 812+g, 560), 30*Z, fill=c)
    d.rounded_rectangle(s(430-g, 462-g, 1010+g, 1400), (150+g)*Z, fill=c)
    for x, y, r in ((600, 170, 62), (660, 112, 66), (740, 100, 66), (815, 140, 62), (845, 205, 48)): d.ellipse(s(x-r-g, y-r-g, x+r+g, y+r+g), fill=c)
cuerpo(7, (22, 20, 34, 255)); cuerpo(0, (62, 66, 96, 255))
d.text((720*Z, 262*Z), "?", font=ImageFont.truetype("DejaVuSans-Bold.ttf", 170*Z), fill=(150, 156, 196, 255), anchor="mm")
im = im.resize((W, H), Image.LANCZOS); x0, y0, x1, y1 = im.getbbox(); im = im.crop((x0, y0, x1, y1))
im.save("assets-hd/personajes/silueta/hoja.webp", lossless=True)
q = {"lugar": [1.15, 0, 0], "tribunal": [1.1, 0, 0], "res": 2.8125, "cuadros": {"0": [0, 0, im.width, im.height, x0, y0]}, "gestos": {"normal": {"base": [0, 1, 0], "off": [0, 0]}}}
open("assets-hd/personajes/silueta/indice.js", "w").write('/* Generado por herramientas/silueta_hd.py */\nPERSONAJES_HD["silueta"]=' + json.dumps(q, separators=(",", ":")) + ";\n")
