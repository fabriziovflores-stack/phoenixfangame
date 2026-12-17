"""Víctor Fallas, fiscal del Caso 1 (hoja del dueño arte-original/fallas.jpg: 3 filas de 6 + 1 fila de 8 con la corbata).
Paso 1: recorta cada figura sobre transparente (cuadros sueltos, numerados de izquierda a derecha y de arriba abajo).
Uso: python3 herramientas/fallas.py CARPETA"""
import sys, os, numpy as np, cv2
from PIL import Image
OUT=sys.argv[1]; os.makedirs(OUT,exist_ok=True)
im=np.array(Image.open('arte-original/fallas.jpg').convert('RGB')).astype(int)
r,g,b=im[...,0],im[...,1],im[...,2]
key=(g>140)&(g>r*1.45)&(g>b*1.45); spill=(g>r*1.15)&(g>b*1.15)&~key; im[...,1]=np.where(spill,np.maximum(r,b),g)
A=np.where(key,0,255).astype(np.uint8); RGB=im.clip(0,255).astype(np.uint8)
A[788:808,:]=0; A[1050:,:]=0; A[785:,:8]=0; A[785:,1438:]=0      # el marco blanco de la fila de abajo
fig=cv2.dilate((A>0).astype(np.uint8),np.ones((5,5),np.uint8))
n,lab,st,cen=cv2.connectedComponentsWithStats(fig,8)
big=[i for i in range(1,n) if st[i,4]>8000 and cen[i][1]<785]
big.sort(key=lambda i:(round(cen[i][1]/200),cen[i][0]))
def save(k,x,y,w,h,a):
    sub=Image.fromarray(np.dstack([RGB[y:y+h,x:x+w],a]),'RGBA'); bb=sub.getbbox(); sub.crop(bb).save(f'{OUT}/r{k:02d}.png')
for k,i in enumerate(big,1):
    x,y,w,h=st[i,:4]; a=A[y:y+h,x:x+w].copy(); a[lab[y:y+h,x:x+w]!=i]=0; save(k,x,y,w,h,a)
# fila de abajo: 8 figuras que se tocan; se corta por la columna más vacía cerca de cada división
col=(A[808:1050]>0).sum(0); cuts=[8]
for gx in [190,369,546,720,900,1079,1258]:
    rng=range(gx-25,gx+25); cuts.append(min(rng,key=lambda x:col[x]))
cuts.append(1438)
for j in range(8):
    x0,x1=cuts[j],cuts[j+1]; save(19+j,x0,808,x1-x0,242,A[808:1050,x0:x1].copy())

# Paso 2: igualar el tamaño de la cabeza (las filas de la hoja vienen a escalas distintas) y ubicar cada cuadro
# en la pantalla (256×192) y en HD (512×384). La cabeza del cuadro 1 es la referencia.
def g8(a):
    g=a[...,:3].mean(2); g[a[...,3]==0]=128; return g.astype(np.uint8)
fr={k:np.array(Image.open(f'{OUT}/r{k:02d}.png')) for k in range(1,27)}
ref=fr[1]; T=g8(ref)[0:100,50:190]                         # cabeza y cuello del cuadro 1
pos={}
# escala de cada fila (medida con esta misma comparación: la mediana de su fila)
FILA={k:(1.0 if k<=6 else .95 if k<=12 else .94 if k<=18 else .72) for k in range(1,27)}
for k,a in fr.items():
    if k==17: continue
    g=g8(a); best=(-1,1,0,0)
    fil=FILA[k]
    for f in ([fil] if fil else np.arange(.65,1.3,.01)):
        t=cv2.resize(T,None,fx=f,fy=f,interpolation=cv2.INTER_AREA)
        if t.shape[0]>g.shape[0] or t.shape[1]>g.shape[1]: continue
        rr=cv2.matchTemplate(g,t,cv2.TM_CCOEFF_NORMED); _,mv,_,ml=cv2.minMaxLoc(rr)
        if mv>best[0]: best=(mv,f,ml[0],ml[1])
    mv,f,mx,my=best; pos[k]=(1/f, mx/f-50, my/f)            # escala y posición respecto del cuadro 1
    print(k,round(mv,2),round(f,2),mx,my)
pos[17]=(pos[15][0],0,0)
# la corbata al viento es una animación: misma posición en sus 8 cuadros
m=[np.median([pos[k][i] for k in range(19,27)]) for i in range(3)]
for k in range(19,27): pos[k]=tuple(m)
SC=float(os.environ.get('SC','0.63')); TOP=int(os.environ.get('TOP','14')); CX=128-ref.shape[1]*SC/2
for res,mult,dst in ((256,1,os.environ.get('PEQ')),(512,2,os.environ.get('HD'))):
    if not dst: continue
    os.makedirs(dst,exist_ok=True)
    for k,a in fr.items():
        sc,dx,dy=pos[k]; s=SC*mult*sc; im=Image.fromarray(a)
        sm=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
        if k==17:     # cae sobre la mesa: abajo y al centro
            x,y=round(res/2-sm.width/2),round(128*mult-sm.height)
        else:
            x,y=round((CX-dx*SC*sc*0+0)*mult - dx*SC*mult),round(TOP*mult - dy*SC*mult)
        out=Image.new('RGBA',(res,res*3//4)); out.paste(sm,(x,y),sm)
        o=np.array(out); m=o[...,3]>140
        if mult==1: o[...,:3]&=0xF8
        o[...,3]=np.where(m,255,0); o[~m]=0
        Image.fromarray(o).save(f'{dst}/f{k:02d}.png')

# Paso 3: nombres de cada cuadro (callado / hablando). Sin pareja = la misma cara (la boca no se mueve).
NOMBRES={'base':1,'talk':2,'angry':1,'angryTalk':3,'cross':4,'crossTalk':5,'laugh':6,'tie':7,'tieTalk':8,'lecture':9,
         'glare':10,'point':11,'stop':12,'think':13,'glasses':14,'serious':18,'seriousTalk':15,'shock':16,'down':17}
NOMBRES.update({f'corbata{j}':18+j for j in range(1,9)})
def fusionar(fc,ft,my,mx,s):
    """Hablar = cuadro callado + solo la boca y el mentón del cuadro con boca abierta, calzado por la nariz y la mejilla
    (la cabeza cambia un poco de ángulo entre cuadros de la hoja)."""
    a=np.array(Image.open(fc)).astype(int); b=np.array(Image.open(ft)).astype(int); best=(1e18,0,0)
    z=(slice(my-22*s,my-2*s),slice(mx-30*s,mx+4*s))
    for dy in range(-6*s,6*s+1):
        for dx in range(-6*s,6*s+1):
            bb=np.roll(np.roll(b,dy,0),dx,1); v=np.abs(a[z][...,:3]-bb[z][...,:3]).sum(2).mean()
            if v<best[0]: best=(v,dy,dx)
    b=np.roll(np.roll(b,best[1],0),best[2],1)
    o=a.copy(); box=np.zeros(a.shape[:2],bool); box[my-5*s:my+15*s, mx-12*s:mx+12*s]=True
    m=box&((b[...,3]>0)|(a[...,3]>0)); o[m]=b[m]; return o.astype(np.uint8)
if os.environ.get('INSTALAR'):
    import shutil
    q=os.environ['INSTALAR']
    for res,src,dst in (('peq',os.environ['PEQ'],f'assets/personajes/{q}'),('hd',os.environ['HD'],f'assets/hd/personajes/{q}')):
        os.makedirs(dst,exist_ok=True)
        sc=1 if res=='peq' else 2
        for n,k in NOMBRES.items():
            c=NOMBRES.get(n[:-4] if n.endswith('Talk') else {'talk':'base'}.get(n,''))
            if c and c!=k: Image.fromarray(fusionar(f'{src}/f{c:02d}.png',f'{src}/f{k:02d}.png',56*sc,152*sc,sc)).save(f'{dst}/{n}.png')
            else: shutil.copy(f'{src}/f{k:02d}.png',f'{dst}/{n}.png')
    b=Image.open(f'assets/personajes/{q}/base.png'); l,t,r_,b_=b.getbbox(); hb=b.crop((0,t,256,t+40)).getbbox(); cx=(hb[0]+hb[2])//2
    b.crop((cx-33,t,cx+33,t+70)).save(f'assets/personajes/{q}/face.png')
    print('instalado en', q)

# Paso 4 (opcional): franja de los ojos para el enfrentamiento con Justo (assets/hud/vs_fallas.png), mirando a la izquierda.
if os.environ.get('VS'):
    c=Image.open(f'{OUT}/r01.png'); box=tuple(int(v) for v in os.environ['VS'].split(','))
    s=c.crop(box).transpose(Image.FLIP_LEFT_RIGHT); W=512; s=s.resize((W,round(W*s.height/s.width)),Image.LANCZOS)
    a=np.array(s); a[...,:3]=(a[...,:3]//8)*8; a[...,3]=np.where(a[...,3]>128,255,0)
    Image.fromarray(a).save('assets/hud/vs_fallas.png'); print('vs', s.size)
