"""Remi Colt con los colores del resto del elenco (misma idea que cross_estilo.py): camisa blanca fría, piel de Cross/Magnum y pelo con luces y sombras más marcadas.
No toca la línea, las formas ni los tiempos. arte-original-hd/remi/ (entrega del dueño) -> visores/remi/
Uso: python3 herramientas/remi_estilo.py [filtro...]   (solo lo que usa el visor; con «todo», también las capas sueltas, para cuando entre al motor)"""
import sys, os, glob, json
import numpy as np
from PIL import Image
import scipy.ndimage as nd
A, V = "arte-original-hd/remi/", "visores/remi/"; W, H = 896, 1024
# claridad -> (color de ella, color del elenco). Se cambia la proporción entre los dos: así quedan las pecas, el rubor y las líneas
PIEL = [(0, (10, 6, 6), (10, 6, 6)), (60, (92, 50, 40), (92, 50, 36)), (161, (216, 143, 113), (217, 145, 104)), (212, (253, 199, 167), (254, 195, 153)), (232, (253, 226, 210), (255, 222, 196))]
CAMISA = [(0, (8, 5, 5), (7, 6, 10)), (60, (76, 55, 48), (64, 60, 80)), (137, (163, 128, 115), (165, 160, 194)), (172, (196, 166, 150), (196, 190, 218)), (218, (244, 211, 193), (236, 232, 245)), (232, (250, 228, 214), (246, 244, 251))]
CASTANO = [(0, (8, 5, 5), (8, 5, 5)), (45, (64, 38, 34), (56, 32, 30)), (62, (88, 53, 46), (80, 47, 42)), (74, (106, 63, 54), (106, 61, 49)), (84, (120, 72, 60), (127, 74, 57)), (96, (136, 84, 69), (150, 92, 70)), (112, (156, 98, 82), (178, 116, 89))]
PAPEL = [(0, (8, 5, 5), (8, 6, 6)), (100, (118, 95, 85), (120, 106, 92)), (214, (238, 208, 187), (243, 231, 208)), (232, (253, 229, 207), (251, 241, 221))]
# dónde está el papel de la libreta (x0, y0, x1, y1) en cada pose que lo muestra: es casi del color de la camisa
LIBRETA = {'09': (460, 525, 650, 800), '11': (485, 490, 700, 850), '12': (425, 600, 655, 910)}
def pasa(v, L, t): x = [a for a, _, _ in t]; return np.dstack([v[..., k]*np.interp(L, x, [f[k]/d[k] for _, d, f in t]) for k in range(3)])
# dónde están los ojos en cada cabeza: (x, y, medio alto del ojo, medio ancho del triángulo) de cada uno; 0 = sin triángulo (tapado por la mano o el pelo)
OJOS = {'01': ((402, 272, 24, 24), (502, 272, 24, 24)), '02': ((435, 242, 24, 24), (534, 230, 24, 13)), '03': ((416, 242, 12, 24), (532, 226, 12, 12)), '04': ((442, 318, 14, 24), (546, 285, 20, 13)),
  '05': ((417, 279, 26, 24), (508, 278, 26, 20)), '06': ((443, 351, 22, 24), (549, 351, 22, 20)), '07': ((437, 350, 10, 24), (550, 352, 10, 17)), '08': ((432, 242, 28, 24), (533, 232, 28, 14)),
  '09': ((432, 232, 10, 24), (536, 232, 10, 13)), '10': ((443, 322, 22, 24), (538, 324, 22, 18)), '11': ((384, 279, 26, 24), (500, 322, 10, 17)), '12': ((398, 335, 24, 16), (487, 335, 24, 24)),
  '13': ((527, 279, 22, 24), (612, 295, 22, 11)), '14': ((253, 342, 22, 24), (180, 335, 20, 0)), '15': ((426, 335, 20, 0), (522, 297, 22, 24)), '16': ((455, 339, 34, 22), (578, 335, 34, 20)),
  's0': ((410, 291, 27, 24), (502, 289, 27, 22)), 's1': ((399, 272, 28, 24), (490, 264, 28, 18)), 'd0': ((405, 272, 24, 24), (512, 272, 24, 22)), 'd1': ((426, 458, 10, 0), (507, 451, 10, 0))}
CABEZA = {'01_Neutral': '01', 'Escucha': '01', 'Boceto': '10', 'Escondida': '16', 'Sobresalto': ('s0', 's1', '05'), 'Disculpa': ('d0', 'd1')}
YY, XX = np.mgrid[:H, :W].astype(np.float32)
def triangulos(pose):                                    # luz de corte duro bajo cada ojo, como en Cross, Magnum, Oliver...
    from PIL import ImageDraw
    im = Image.new("L", (W*2, H*2)); d = ImageDraw.Draw(im); (ax, ay, _, _), (bx, by, _, _) = OJOS[pose]; k = np.arctan2(by-ay, bx-ax)*.6 if bx > ax else 0
    for (x, y, h, w), lado in zip(OJOS[pose], (1, -1)):
        if w: P = [(-w, h+8), (w, h+5), (lado*w*.12, h+8+max(w, 15)*1.25)]; d.polygon([((x+u*np.cos(k)-q*np.sin(k))*2, (y+u*np.sin(k)+q*np.cos(k))*2) for u, q in P], fill=255)
    return np.asarray(im.resize((W, H), Image.BOX))/255.
def brillo(pose):                                        # brillos en punta alrededor de la coronilla (siempre los mismos para cada pose: no titilan al hablar)
    (ax, ay, _, _), (bx, by, _, _) = OJOS[pose]; cx, cy = (ax+bx)/2-14, (ay+by)/2-8; giro = np.degrees(np.arctan2(by-ay, bx-ax))*.6 if bx > ax else 8
    if pose == 'd1': cy -= 40
    a = np.degrees(np.arctan2(XX-cx, cy-YY))-giro; r = np.hypot((XX-cx)/.98, (YY-cy)/1.05); R = np.random.RandomState(7); x, y = [-80.], [0.]
    while x[-1] < 80: x += [x[-1]+R.uniform(4, 9), x[-1]+R.uniform(11, 17)]; y += [R.uniform(26, 50), R.uniform(-9, 2)]
    f = np.clip((58-np.abs(a))/26, 0, 1); x = np.maximum.accumulate(x); alto = np.interp(a, x, y)*f; bajo = np.interp(a+4, x, y)*f*.8-2     # pocas puntas, largas y disparejas: siguen los mechones
    return np.clip(np.minimum(r-(126-bajo), 126+alto-r)*.9, 0, 1)*(f > 0)
g = lambda m, r: nd.gaussian_filter(m.astype(np.float32), r)
def grandes(m, n):
    e, _ = nd.label(m); k = np.bincount(e.ravel()); k[0] = 0; return (k >= n)[e]
def pelo_de(osc, pose):
    e, n = nd.label(osc); cy = nd.center_of_mass(osc, e, range(1, n+1)); lim = (OJOS[pose][0][1]+OJOS[pose][1][1])/2+(160 if pose != 'd1' else -15); return np.r_[False, [c[0] < lim for c in cy]][e]
def estilo(im, pose=''):
    v = np.asarray(im).astype(np.float32); r, gr, b, al = (v[..., i] for i in range(4)); L = .3*r+.59*gr+.11*b; dentro = al > 60
    sat = (r-b)/np.maximum(r, 1); tono = (r-gr)/np.maximum(r-b, 1)                        # tono: 1 = rojo, 0 = amarillo
    # zonas seguras de cada material, y el resto (líneas, bordes) se reparte por cercanía
    luz = dentro & (L > 150)
    piel = grandes(luz & (sat > .285) & (sat < .5) & (tono > .55), 60) | grandes(dentro & (L > 120) & (L < 190) & (sat > .42) & (sat < .56) & (tono > .6), 60)
    camisa = grandes((luz & (sat > .1) & (sat < .262)) | (dentro & (L > 95) & (L <= 175) & (sat > .1) & (sat < .345)), 60)
    camisa &= ~piel; camisa = nd.binary_opening(camisa, iterations=2); chica = grandes(camisa, 60); camisa = grandes(camisa, 500)
    if pose in OJOS: chica[:int((OJOS[pose][0][1]+OJOS[pose][1][1])/2+(125 if pose != 'd1' else 90))] = False; camisa |= chica       # trocitos del cuello de la camisa entre el pelo
    osc = dentro & (L > 26) & (L < 105) & (sat > .3) & (tono > .6)
    cerca = (g(camisa, 5) > .45) & dentro & (L > 90) & ~camisa; camisa |= cerca & ~grandes(cerca, 260); piel &= ~camisa; osc &= ~((g(camisa, 4) > .5) & ~grandes(nd.binary_opening(osc, iterations=3), 200))       # costuras y puntitos sueltos dentro de la camisa
    papel = np.zeros_like(camisa)
    if pose in LIBRETA:
        x0, y0, x1, y1 = LIBRETA[pose]; e, n = nd.label(camisa)
        for i, (cy, cx) in enumerate(nd.center_of_mass(camisa, e, range(1, n+1)), 1):
            m = e == i
            if x0 < cx < x1 and y0 < cy < y1 and (pose != '09' or np.median(sat[m]) < .1965): papel |= m
        camisa &= ~papel
    w = [g(m, 1.5) for m in (piel, camisa, osc, papel)]; ojo = grandes(dentro & ~piel & ~camisa & ~osc & ~papel & (L > 60), 40)   # lo que no es nada de eso (ojos, dientes, metales, falda) no se toca
    w = [x*(1-g(ojo, .8)) for x in w]; tot = np.maximum(sum(w), .35)
    Ls = nd.median_filter(L, 5); o = v[..., :3].copy(); w = [(x/tot)[..., None] for x in w]
    for x, t in zip(w, (PIEL, CAMISA, CASTANO, PAPEL)): o += (pasa(v, Ls if t is CASTANO else L, t)-v[..., :3])*x
    mezcla = lambda o, m, c: o*(1-m[..., None])+np.array(c, np.float32)*m[..., None]
    Lp = nd.gaussian_filter(nd.median_filter(L, 7), 1)
    # sombras de corte duro: lo que era difuminado queda o en luz o en sombra
    for x, luz_, som, medio, fin in ((w[0], (254, 195, 153), (217, 145, 104), 180, 193), (w[1], (236, 232, 245), (165, 160, 194), 180, 200)):
        k = np.clip((Lp-medio)/12+.5, 0, 1)[..., None]; m = np.clip((Lp-140)/6, 0, 1)*np.clip((L-140)/8, 0, 1)*np.clip((fin-Lp)/6, 0, 1); o = mezcla(o, m*x[..., 0], np.array(som)*(1-k)+np.array(luz_)*k)
    if pose in OJOS:
        pelo = pelo_de(osc, pose); q = g(pelo, 1.2)*np.clip((L-28)/14, 0, 1); cl = np.clip((g(L*pelo, 1.6)/np.maximum(g(pelo, 1.6), .05)-64)/7+.5, 0, 1)
        o = mezcla(o, q*np.clip((L-40)/10, 0, 1), (1-cl)[..., None]*np.array((60, 34, 32))+cl[..., None]*np.array((124, 71, 55)))   # pelo: dos tonos limpios, sin manchas
        o = mezcla(o, brillo(pose)*q*cl*np.clip((L-60)/10, 0, 1), (186, 118, 86))
        mass = grandes(nd.binary_opening(nd.binary_closing(pelo, iterations=4), iterations=4), 1500); s = np.roll(mass, (13, 5), (0, 1)); (ax, ay, _, _), (bx, by, _, _) = OJOS[pose]
        cara = np.hypot((XX-(ax+bx)/2)/175, (YY-(ay+by)/2-20)/150) < 1; plena = w[0][..., 0]*np.clip((L-188)/8, 0, 1)
        o = mezcla(o, np.clip((g(s, 2.2)-.5)*4+.5, 0, 1)*cara*plena, (217, 145, 104))                                            # sombra del pelo sobre la cara
        o = o*(1+(triangulos(pose)*plena)[..., None]*(np.array((255, 224, 196))/(254, 195, 153)-1))
    return Image.fromarray(np.dstack([o, al]).clip(0, 255).round().astype(np.uint8))
def capa(base, c, pose):                                  # una capa (boca, ojos, mano): se pinta sobre el dibujo entero y se recorta con su propia transparencia
    j = base.copy(); j.alpha_composite(c); r = np.array(estilo(j, pose)); r[..., 3] = np.asarray(c)[..., 3]; r[r[..., 3] == 0] = 0; return Image.fromarray(r)
def hace(f):
    im = Image.open(A+f).convert("RGBA"); d, n = os.path.split(f); pose = d.split("/")[1][:2] if d.startswith("Capas") else n[:2]; sal = V+f
    if d.startswith("Capas") and n != "Base.webp": o = capa(Image.open("/".join((A+d).split("/")[:4])+"/Base.webp").convert("RGBA"), im, pose)
    else:
        c = CABEZA.get(n[:-5], pose); o = Image.new("RGBA", im.size)
        for x in range(0, im.width, W): o.paste(estilo(im.crop((x, 0, x+W, H)), c if isinstance(c, str) else c[x//W]), (x, 0))
    os.makedirs(os.path.dirname(sal), exist_ok=True); o.save(sal, quality=93, method=4); return f
if __name__ == "__main__":
    from concurrent.futures import ProcessPoolExecutor
    F = [f[len(A):] for f in glob.glob(A+"**/*.webp", recursive=True)]; F = [f for f in F if not f.startswith(("Remi_", "Encuadre", "Gestos/Boceto/", "Gestos/1")) and (len(sys.argv) < 2 or sys.argv[1] == "todo" or any(k in f for k in sys.argv[1:]))]
    usa = lambda f: not f.startswith("Capas") or f.endswith("Parpadeo.webp") or f.startswith("Capas/10_Dibujando/Boca")
    F = F if len(sys.argv) > 1 else [f for f in F if usa(f)]
    F.sort(key=lambda f: -os.path.getsize(A+f))
    with ProcessPoolExecutor(4) as e: print(len(list(e.map(hace, F))), "imágenes listas")
