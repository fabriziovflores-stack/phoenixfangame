#!/usr/bin/env python3
"""Portada HD: fondo.webp (el tribunal del juego con luz, Cross a la izquierda y Raskolnikov a la derecha) y las franjas de los casos (caso1.webp, caso2.webp).
   python3 herramientas/portada_hd.py [salida.webp]      (unos segundos; volver a correrlo si cambian las hojas de los dos)
   Todo sale de los dibujos que ya usa el juego: assets-hd/tribunal/estrado.webp y assets-hd/personajes/<quien>/partes/. """
import json, sys, os
import numpy as np, cv2
from PIL import Image

RAIZ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+"/assets-hd/"
W,H=1920,1080
# quien: hoja, gesto, tamaño (1 = como en el juego), dónde queda la cara en la pantalla (x, y)
GENTE=[("justo","firme",1.0,(236,282),310),("raskolnikov","soberbia",1.0,(1672,300),9)]      # el último número = su dibujo con los ojos cerrados

def dibujo(quien,gesto,tam,cara,otro=None):
    s=open(f"{RAIZ}personajes/{quien}/indice.js",encoding="utf8").read(); P=json.loads(s[s.index("]=")+2:s.rindex("}")+1])
    c=open(f"{RAIZ}personajes/caras.js",encoding="utf8").read(); C=json.loads(c[c.index("=")+1:c.rindex("}")+1])[quien][gesto]
    g=P["gestos"][gesto]; i=str(otro if otro is not None else g["base"][0]); k=tam*H/384*P["lugar"][0]/P["res"]
    lienzo=np.zeros((H,W,4),np.float32)
    def pon(i):
        x,y,w,h,ox,oy=P["cuadros"][i][:6]; n,px,py=P["pag"][i]
        im=np.asarray(Image.open(f"{RAIZ}personajes/{quien}/partes/{n}.webp").convert("RGBA").crop((px,py,px+w,py+h))).astype(np.float32)/255
        im[...,:3]*=im[...,3:]                                   # con el color ya multiplicado, el borde no se mancha al achicar o agrandar
        M=np.float32([[k,0,cara[0]+(ox-r[4]-C[0])*k],[0,k,cara[1]+(oy-r[5]-C[1])*k]])
        capa=cv2.warpAffine(im,M,(W,H),flags=cv2.INTER_CUBIC if k>=1 else cv2.INTER_AREA,borderMode=cv2.BORDER_CONSTANT); np.clip(capa,0,1,capa)
        lienzo[...]=capa+lienzo*(1-capa[...,3:])
    r=P["cuadros"][i]
    if len(r)>6: madre=str(r[6]); r=P["cuadros"][madre]; pon(madre)
    pon(i); return lienzo

def bola(cx,cy,rx,ry):                                           # 1 en el centro y 0 al borde, suave
    y,x=np.mgrid[0:H,0:W].astype(np.float32); d=np.sqrt(((x-cx)/rx)**2+((y-cy)/ry)**2); return np.clip(1-d,0,1)**1.4

y,x=np.mgrid[0:H,0:W].astype(np.float32)
f=np.asarray(Image.open(RAIZ+"tribunal/estrado.webp").convert("RGB").resize((W,H),Image.LANCZOS)).astype(np.float32)/255
f=cv2.GaussianBlur(f,(0,0),5)                                    # el fondo queda atrás, un poco desenfocado
# Luz: noche azul en los bordes y una luz cálida que baja desde arriba al centro
luz=bola(960,120,1300,1060)[...,None]
f=f*(np.float32([.13,.18,.36])*(1-luz)+np.float32([1.2,1.06,.8])*luz)
rayos=np.zeros((H,W),np.float32)
for x0,x1,a in [(700,120,.5),(830,520,.75),(960,960,.55),(1090,1400,.75),(1220,1800,.5)]:      # haces que se abren hacia abajo
    eje=x0+(x1-x0)*(y+160)/1240; ancho=46+.115*(y+160); rayos+=a*np.exp(-((x-eje)/ancho)**2)*np.clip(1-y/1000,0,1)
f=1-(1-f)*(1-cv2.GaussianBlur(rayos,(0,0),9)[...,None]*np.float32([1,.86,.55])*.34)
def cuadro(f,duermen):                                           # pinta a los dos sobre el fondo; con duermen, con los ojos cerrados
  for q,gesto,tam,cara,ojos in GENTE:
    d=dibujo(q,gesto,tam,cara,ojos if duermen else None); a=d[...,3:]; lado=1 if cara[0]<W/2 else -1      # lado = hacia dónde está la luz
    halo=cv2.GaussianBlur(a[...,0],(0,0),34)[...,None]; f=f*(1-.55*halo)         # sombra blanda detrás, para que se despegue del fondo
    col=d[...,:3]/np.maximum(a,1e-4)
    # más oscuro hacia fuera y hacia abajo; el filo que mira a la luz se enciende
    s=np.clip(((x-cara[0])*lado+420)/900,0,1); v=np.clip(1.1-(y-cara[1])/1500,0,1); m=(.72+.46*s)*v
    col=col*(np.float32([.80,.86,1.0])*(1-s)[...,None]+np.float32([1.03,1.0,.95])*s[...,None])*np.clip(m,0,1.05)[...,None]
    corrida=cv2.warpAffine(a[...,0],np.float32([[1,0,-lado*5],[0,1,3]]),(W,H)); filo=cv2.GaussianBlur(np.clip(a[...,0]-corrida,0,1),(0,0),1.6)
    col=1-(1-col)*(1-filo[...,None]*np.float32([1,.84,.5])*.32)
    f=np.clip(col,0,1)*a+f*(1-a)
  f=f*(1-.62*np.clip((y-640)/440,0,1)**1.3)[...,None]            # abajo se apaga: ahí van los botones chicos
  f=np.clip(f,0,1)+np.random.default_rng(7).normal(0,.0035,(H,W,1))      # un grano mínimo, para que los degradados no hagan escalones
  return (np.clip(f,0,1)*255+.5).astype(np.uint8)
fondo,f=f,cuadro(f,False)
# Franjas de los dos casos: la primera vista de cada uno
def franja(ruta,y0,tono,sal):
    im=Image.open(RAIZ+ruta).convert("RGB"); k=im.width/1920; im=im.crop((0,round(y0*k),im.width,round((y0+430)*k))).resize((760,170),Image.LANCZOS)
    a=np.asarray(im).astype(np.float32)/255*np.float32(tono); Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8)).save(sal,quality=84,method=6)
sal=sys.argv[1] if len(sys.argv)>1 else RAIZ+"portada/fondo.webp"; os.makedirs(os.path.dirname(os.path.abspath(sal)),exist_ok=True)
Image.fromarray(f).save(sal,quality=88,method=6); print(sal,os.path.getsize(sal)//1024,"KB")
d=os.path.dirname(os.path.abspath(sal))
c=cuadro(fondo,True); dif=(np.abs(c.astype(int)-f).max(2)>22).astype(np.uint8)
for q,_,_,(cx,cy),_ in GENTE:                                    # los ojos cerrados: solo lo que cambia alrededor de los ojos, con el borde esfumado
    m=np.zeros((H,W),np.uint8); m[cy-90:cy+15,cx-135:cx+135]=dif[cy-90:cy+15,cx-135:cx+135]; m=cv2.dilate(cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((2,2),np.uint8)),np.ones((9,9),np.uint8))
    m=cv2.GaussianBlur(m.astype(np.float32),(0,0),2); a,b,l,r=cy-100,cy+25,cx-150,cx+150      # la ventana es fija: depende solo de dónde está la cara
    Image.fromarray(np.dstack([c,(m*255+.5).astype(np.uint8)])[a:b,l:r]).save(f"{d}/ojos-{q}.webp",quality=92,method=6)
    print(f"ojos-{q} (hd.html): left:{l*100/W:.3f}%;top:{a*100/H:.3f}%;width:{(r-l)*100/W:.3f}%;height:{(b-a)*100/H:.3f}%")
franja("fondos/sala-espera.webp",190,[.86,.80,.74],d+"/caso1.webp"); franja("cine/caso2/vuelo_a82.webp",110,[1.5,1.62,2.0],d+"/caso2.webp")
