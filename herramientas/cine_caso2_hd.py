"""Imágenes de la cinemática del Caso 2 HD (vuelo A82): python3 herramientas/cine_caso2_hd.py [solo estas…]
arte-original-hd/cine-caso2/ -> assets-hd/cine/caso2/, al mismo tamaño y sin tocar el dibujo.
Son en blanco y negro y muy oscuras: comprimidas como foto, las sombras quedaban en cuadritos y se perdían las líneas finas. Aquí se guardan sin compresión de foto
(webp sin pérdida, en grises) y solo se quita lo que el ojo no ve: grano de un nivel en lo liso y diferencias de uno o dos niveles pegadas a los bordes.
Se prueba de menos a más hasta que cada una pese 350 KB o menos. Para agregar otra (04, 09), ponerla en la tabla."""
import cv2, io, os, sys, numpy as np
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); DE=R+"/arte-original-hd/cine-caso2/"; A=os.environ.get("OUT",R+"/assets-hd/cine/caso2"); TOPE=350*1024
TABLA={"vuelo_a82":"01_Vuelo_A82","sombras_en_la_bodega":"02_Sombras_en_la_bodega","disparo":"03_Disparo","diario_de_campana":"05_Diario_de_campana","paginas_arrancadas":"06_Paginas_arrancadas","la_senal_de_stone":"07_La_senal_de_Stone","nora_vesper":"08_Nora_Vesper"}
def limpia(g,k,borde):                         # k = cuánto grano se quita en lo liso; borde = si se redondea junto a las líneas
    m=cv2.blur(g,(5,5)); dv=np.sqrt(np.maximum(cv2.blur(g*g,(5,5))-m*m,0)); liso=cv2.blur(np.clip((1.6-dv)/.7,0,1),(3,3)); s=g+(cv2.GaussianBlur(g,(0,0),1.6)-g)*liso*k
    s=np.rint(s)
    if borde: s=np.where(dv>14,np.rint(s/4)*4,np.where(dv>4.5,np.rint(s/2)*2,s))
    return np.clip(s,0,255).astype("u1")
for n in sys.argv[1:] or TABLA:
    g=np.asarray(Image.open(DE+TABLA[n]+".webp").convert("RGB")).astype("f4")@np.array([.299,.587,.114],"f4")
    for k,b in ((.5,0),(.6,1),(.75,1),(.9,1),(1,1)):
        G=limpia(g,k,b); s=io.BytesIO(); Image.fromarray(np.repeat(G[...,None],3,2)).save(s,"WEBP",lossless=True,quality=70,method=4)
        if len(s.getvalue())<=TOPE: break
    open(f"{A}/{n}.webp","wb").write(s.getvalue()); e=G-g
    print(f"{n:22s} {len(s.getvalue())//1024} KB  grano {k} borde {b}  diferencia media {np.abs(e).mean():.2f} niveles, máxima {np.abs(e).max():.1f}",flush=True)
