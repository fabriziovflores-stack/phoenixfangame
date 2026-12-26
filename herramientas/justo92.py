"""Justo nuevo (92 cuadros 512x384 del dueño) -> hoja de prueba assets/justo92/ines.webp + js/justo92-atlas.js.
Uso: python3 herramientas/justo92.py <carpeta con N.png>"""
import sys, json
from PIL import Image
SRC = sys.argv[1]
M = {"base":0,"talk":3,"smug":8,"smugTalk":11,"relieved":49,"relievedTalk":50,"sweat":20,"sweatTalk":99,
 "shock":102,"shockTalk":29,"hit":29,"hitTalk":29,"cruzado":4,"cruzadoTalk":7,"think":5,"thinkTalk":6,
 "confused":62,"confusedTalk":85,"nuca":32,"nucaTalk":85,"serious":58,"seriousTalk":59,"angry2":30,"angry2Talk":48,
 "sad":24,"sadTalk":83,"sombra":25,"sombraTalk":84,"desesperado":63,"desesperadoTalk":64,"decidido":31,"decididoTalk":86,
 "conmovido":87,"conmovidoTalk":95,"frente":46,"frenteTalk":52,"farol":9,"farolTalk":10,"idea":28,"ideaTalk":28,
 "point":44,"pointTalk":45,"papel":12,"papelTalk":15,"papelThink":13,"papelThinkTalk":14,"slam":38,"slamTalk":39,
 "ld1":12,"ld2":13,"ld3":14,"ld4":15}
seq = [40,40,41,41,41,42,42,42,43,43,43,44,44,44,44,44]
for i, n in enumerate(seq): M["ap%d" % (i+1)] = n
cuad = {}
for n in sorted(set(M.values())):
    im = Image.open(f"{SRC}/{n}.png").convert("RGBA").resize((256,192), Image.LANCZOS)
    r,g,b,a = im.split(); a = a.point(lambda v: 255 if v > 127 else 0); im.putalpha(a)
    bb = im.getbbox(); cuad[n] = (im.crop(bb), bb)
W = 2048; x = y = fila = 0; pos = {}
for n,(c,bb) in cuad.items():
    if x + c.width > W: x = 0; y += fila + 1; fila = 0
    pos[n] = (x, y); x += c.width + 1; fila = max(fila, c.height)
hoja = Image.new("RGBA", (W, y + fila))
for n,(c,bb) in cuad.items(): hoja.paste(c, pos[n])
hoja.save("assets/justo92/ines.png"); hoja.save("assets/justo92/ines.webp", lossless=True)
at = {k: [pos[n][0], pos[n][1], cuad[n][0].width, cuad[n][0].height, cuad[n][1][0], cuad[n][1][1]] for k,n in M.items()}
open("js/justo92-atlas.js","w").write("/* Generado por herramientas/justo92.py */\nconst JUSTO92_ATLAS=" + json.dumps(at, separators=(",",":")) + ";\n")
print(len(cuad), "cuadros", hoja.size)
