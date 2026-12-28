"""Revisa el acabado de los personajes HD tal como salen en el juego: grosor del contorno, piel, negro y nitidez.
Muestra la medida típica de cada uno (deben parecerse entre sí) y los dibujos que se salen de ella.
Uso: python3 herramientas/revisa_acabado.py [personajes...]   (~1 min; después mirar de cerca los dibujos: los cortes y pegados malos no los detecta)"""
import json,sys,numpy as np,scipy.ndimage as nd
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
Image.MAX_IMAGE_PIXELS=None
def carga(q):
    t=open(f'assets-hd/personajes/{q}/indice.js').read();P=json.loads(t[t.index(']=')+2:t.rindex(';')]);return P,Image.open(f'assets-hd/personajes/{q}/hoja.webp').convert('RGBA')
def arma(P,h,i):
    r=P['cuadros'][i]
    if len(r)>6:
        m=P['cuadros'][str(r[6])];o=h.crop((m[0],m[1],m[0]+m[2],m[1]+m[3]));a=h.crop((r[0],r[1],r[0]+r[2],r[1]+r[3]));o.paste(a,(int(r[4]-m[4]),int(r[5]-m[5])),None);return o
    return h.crop((r[0],r[1],r[0]+r[2],r[1]+r[3]))
def mide(im):
    v=np.asarray(im).astype(float);A=v[...,3]>200;r,g,b=v[...,0],v[...,1],v[...,2];L=.3*r+.59*g+.11*b
    A2=np.pad(A,1)[1:-1,1:-1];ed=A2&~nd.binary_erosion(A2,border_value=1)
    osc=(L<38)&A;d=nd.distance_transform_edt(A); 
    # grosor: avanzar desde el borde hacia adentro mientras siga oscuro
    ys,xs=np.where(nd.binary_dilation(ed,iterations=2)&osc);gy=nd.sobel(nd.gaussian_filter(d,2),0);gx=nd.sobel(nd.gaussian_filter(d,2),1);n=np.hypot(gx,gy)+1e-6
    ys,xs=np.where(ed);k=np.zeros(len(ys));viva=np.ones(len(ys),bool);visto=np.zeros(len(ys),bool)
    for t in range(0,24):
        y=np.clip((ys+gy[ys,xs]/n[ys,xs]*t).round().astype(int),0,A.shape[0]-1);x=np.clip((xs+gx[ys,xs]/n[ys,xs]*t).round().astype(int),0,A.shape[1]-1);o=L[y,x]<60
        visto|=o;viva&=~(visto&~o)&(visto|(t<4));k+=o&viva
    k=k[(k>0)&(k<22)]
    piel=A&(r>200)&(g>140)&(g<215)&(b>90)&(r-b>50)&(r-g>25)
    gm=nd.gaussian_gradient_magnitude(L,1);nit=np.percentile(gm[A&(gm>8)],90)
    return [float(np.median(k)) if len(k) else 0,*(np.median(v[piel][:,:3],0).tolist() if piel.sum()>500 else [0,0,0]),float(np.percentile(L[A],1)),float(nit)]
def todo(q):
    P,h=carga(q);es=P['lugar'][0];return q,es,P['res'],{i:mide(arma(P,h,i)) for i in P['cuadros']}
if __name__=='__main__':
    with ProcessPoolExecutor(4) as e:
        for q,es,res,R in e.map(todo,sys.argv[1:] or ['justo','mentor','fiscal-tutorial','juez','raskolnikov']):
            M=np.array(list(R.values()));m=np.median(M,0);print(f'{q:16} n={len(R)} escala {es}/{res}  contorno {m[0]*es/res*2.8125:.1f}  piel {m[1:4].round()}  negro {m[4]:.0f}  nitidez {m[5]:.1f}')
            for i,x in R.items():
                a=[]
                if abs(x[0]-m[0])>1.5:a.append(f'contorno {x[0]}')
                if x[1] and max(abs(np.array(x[1:4])-m[1:4]))>9:a.append(f'piel {np.round(x[1:4])}')
                if abs(x[5]-m[5])>.2*m[5]:a.append(f'nitidez {x[5]:.0f}')
                if a:print('    ',i,a)
