"""Pruebas del Caso 2 HD: la lámina del dueño (arte-original-hd/pruebas/lamina-caso2.webp, 6 dibujos, ya sin fondo) -> assets-hd/pruebas/a82-*.webp
La caja de la bodega viene aparte (equipaje-caso2.webp).
Uso: python3 herramientas/pruebas_caso2_hd.py"""
import numpy as np
from PIL import Image
from scipy import ndimage as nd
def dibujo(im,m,nombre):
    m=nd.binary_fill_holes(m); nuc=nd.binary_erosion(m,iterations=2); i=nd.distance_transform_edt(~nuc,return_distances=False,return_indices=True)
    v=np.where(nuc[...,None],im[...,:3],im[...,:3][i[0],i[1]]); a=nd.gaussian_filter(m.astype(float),.7)*255      # el borde toma el color de adentro: sin halo
    o=Image.fromarray(np.dstack([v,a]).round().clip(0,255).astype(np.uint8)); o=o.crop(o.getchannel("A").point(lambda t:255*(t>8)).getbbox())
    l=max(o.size)+24; q=Image.new("RGBA",(l,l)); q.paste(o,((l-o.width)//2,(l-o.height)//2)); q.resize((900,900),Image.LANCZOS).save(f"assets-hd/pruebas/a82-{nombre}.webp",quality=92,method=6); print(nombre,o.size)
def abre(r): return np.asarray(Image.open("arte-original-hd/pruebas/"+r).convert("RGBA")).astype(float)
im=abre("lamina-caso2.webp")
e,n=nd.label(im[...,3]>128); t=np.bincount(e.ravel()); t[0]=0; g=[(e==i) for i in np.argsort(t)[-6:]]      # los seis dibujos; lo demás son motas
g.sort(key=lambda m:(nd.center_of_mass(m)[0]>im.shape[0]/2,nd.center_of_mass(m)[1]))
for m,nombre in zip(g,["autopsia","plano","diario","grabadora","boina","pasajeros"]): dibujo(im,m,nombre)
im=abre("equipaje-caso2.webp"); dibujo(im,im[...,3]>128,"equipaje")
