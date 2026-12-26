"""Justo nuevo (92 cuadros 512x384 del dueño) -> hoja de prueba assets/justo92/ines.webp + js/justo92-atlas.js.
Uso: python3 herramientas/justo92.py <carpeta con N.png>"""
import sys, json
from PIL import Image
SRC = sys.argv[1]
# Revisado cuadro por cuadro (grupos de 4 = quieto, parpadeo, boca a medias, boca abierta)
M = {"base":0,"talk":3,"think":4,"thinkTalk":7,"cruzado":4,"cruzadoTalk":7,
 "smug":9,"smugTalk":11,"farol":10,"farolTalk":11,"idea":10,"ideaTalk":11,
 "papel":12,"papelTalk":15,"papelThink":13,"papelThinkTalk":14,
 "relieved":49,"relievedTalk":50,"sweat":103,"sweatTalk":99,"shock":30,"shockTalk":102,"hit":29,"hitTalk":29,
 "confused":48,"confusedTalk":61,"nuca":62,"nucaTalk":85,"serious":59,"seriousTalk":95,"decidido":86,"decididoTalk":31,
 "angry2":21,"angry2Talk":87,"sad":84,"sadTalk":84,"sombra":27,"sombraTalk":28,"desesperado":63,"desesperadoTalk":64,
 "conmovido":83,"conmovidoTalk":98,"frente":81,"frenteTalk":82,"point":44,"pointTalk":45,"slam":97,"slamTalk":88,
 "ld1":12,"ld2":12,"ld3":13,"ld4":13}
ap = {1:44,2:40,3:40,4:41,5:41,6:42,7:42,8:43,9:44,10:44,11:44,12:42,13:41,14:41,15:40,16:40}
for i, n in ap.items(): M["ap%d" % i] = n
import glob, os
for f in glob.glob(SRC + "/*.png"):
    n = int(os.path.basename(f)[:-4]); M["n%d" % n] = n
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
