"""Centro de detención (Caso 2 HD), dibujos del dueño en arte-original-hd/fondos/: la sala entera y el marco del vidrio suelto.
El marco del juego sale de la misma sala (así calza justo) usando la silueta del marco: se pinta encima de quien está detenido.
Uso: python3 herramientas/fondo_detencion.py"""
from PIL import Image
import numpy as np
O='arte-original-hd/fondos/centro-detencion'; J='assets-hd/fondos/centro-detencion'
s=Image.open(O+'.webp').convert('RGB'); a=np.array(Image.open(O+'-marco.webp').convert('RGBA'))[...,3]
a[:4]=a[4]; a[-10:]=a[-12]; a[:,:6]=a[:,6:7]; a[:,-8:]=a[:,-10:-9]           # el dibujo no llega hasta el borde de la imagen
a=np.where(a<20,0,np.where(a>200,255,a)).astype('uint8')
m=s.convert('RGBA'); m.putalpha(Image.fromarray(a))
g=lambda im:im.resize((1920,1080),Image.LANCZOS)
g(s).save(J+'.webp',quality=90,method=6); g(m).save(J+'-marco.webp',quality=92,method=6)
