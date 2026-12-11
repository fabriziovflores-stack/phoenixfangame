"""Dibuja el plano del escenario del Caso 3 v11 (Teatro El Telón de Aquiles):
assets/pruebas/plano-teatro-grande.png (256×192) y la miniatura assets/pruebas/plano-teatro.png (96×96).
Las zonas que se tocan en el juego (cmd senalar, Día 4) usan estas mismas coordenadas:
  concha [112,140,32,16] · escotillón [114,120,28,20] · sepulcro [96,38,64,34] · patas [40,22,24,128] y [192,22,24,128]."""
from PIL import Image, ImageDraw, ImageFont
W,H=256,192
PAPEL=(232,236,242); GRID=(205,214,228); TXT=(31,58,95); MADERA=(214,188,150); TELON=(150,40,50)
im=Image.new("RGB",(W,H),PAPEL); d=ImageDraw.Draw(im)
for x in range(0,W,8): d.line([(x,0),(x,H)],fill=GRID)
for y in range(0,H,8): d.line([(0,y),(W,y)],fill=GRID)
F=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",8)
f7=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",7)
def txt(x,y,s,f=F,c=TXT): w=d.textlength(s,font=f); d.text((x-w/2,y),s,font=f,fill=c)
txt(128,4,"ESCENARIO · 12 de junio, 22:41",F)
# escenario
d.rectangle([40,22,216,150],fill=MADERA,outline=TXT,width=2)
for y in range(30,150,10): d.line([(64,y),(192,y)],fill=(196,168,128))
# patas (telones laterales)
d.rectangle([40,22,63,150],fill=TELON); d.rectangle([193,22,216,150],fill=TELON)
for i,ch in enumerate("ATILIO"): txt(51,50+i*9,ch,F,(250,230,230))
for i,ch in enumerate("ROSA"): txt(205,60+i*9,ch,F,(250,230,230))
txt(20,70,"pata",f7); txt(20,78,"izq.",f7); txt(20,90,"niebla",f7)
txt(236,70,"pata",f7); txt(236,78,"der.",f7)
# sepulcro
d.rectangle([98,40,158,70],fill=(170,170,180),outline=TXT,width=2); txt(128,46,"SEPULCRO",F); txt(128,57,"Tuyeta",f7)
# Romío (silueta de tiza): pies hacia el sepulcro, cabeza hacia el público
B=(255,255,255)
d.line([(124,76),(126,104)],fill=B,width=2); d.line([(132,76),(130,104)],fill=B,width=2)   # piernas
d.rectangle([122,100,134,114],outline=B,width=2)                                            # tronco
d.line([(122,104),(114,96)],fill=B,width=2); d.line([(134,104),(142,96)],fill=B,width=2)   # brazos
d.ellipse([123,113,133,121],outline=B,width=2)                                              # cabeza
txt(152,96,"Romío",f7)
# escotillón (delante de la cabeza)
for x in range(116,140,4): d.line([(x,124),(x+2,124)],fill=TXT); d.line([(x,136),(x+2,136)],fill=TXT)
for y in range(124,136,4): d.line([(116,y),(116,y+2)],fill=TXT); d.line([(140,y),(140,y+2)],fill=TXT)
txt(166,126,"escotillón",f7)
# concha al borde
d.pieslice([114,140,142,160],180,360,fill=(120,90,60),outline=TXT,width=2)
d.ellipse([125,144,131,150],fill=(255,220,90))
txt(170,141,"concha (Pío)",f7)
# platea
d.rectangle([0,156,W,H],fill=(200,190,200))
for x in range(8,W,14):
    for y in (160,170): d.rectangle([x,y,x+9,y+6],fill=(150,60,70))
txt(128,181,"PLATEA · al fondo: cabina de luces (Telmo), 20 m",f7)
im.save("assets/pruebas/plano-teatro-grande.png")
im.resize((96,72),Image.LANCZOS).crop((0,0,96,72))
m=Image.new("RGB",(96,96),PAPEL); m.paste(im.resize((96,72),Image.LANCZOS),(0,12)); m.save("assets/pruebas/plano-teatro.png")
print("ok")
