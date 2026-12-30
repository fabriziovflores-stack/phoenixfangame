"""Luz y sombra de todos los personajes HD (pedido del dueño, 29 de diciembre de 2026, con láminas de Trilogy como referencia de estilo):
piel con una zona amplia de luz pálida al frente y sombra anaranjada hacia la oreja, bajo la mandíbula y en el cuello, con paso suave; sin triángulos ni manchas
geométricas en la cara; brillos del pelo y pliegues de la ropa también de borde suave. No toca las líneas ni la forma. Lo aplica personaje_hd.py a cada dibujo.
Prueba suelta: python3 herramientas/sombras_hd.py <quien> <dibujo> <salida.png>"""
import sys
import numpy as np
import cv2
from PIL import Image
import scipy.ndimage as nd
LUZ, MEDIO, SOMBRA, HONDA = (np.array(c, np.float32) for c in ((254, 214, 181), (252, 199, 158), (234, 160, 115), (212, 138, 98)))
# hacia dónde mira cada uno (de ahí le llega la luz): -1 izquierda, 1 derecha, 0 de frente
MIRA = {"justo": 1, "mentor": -.8, "fiscal-tutorial": -1, "raskolnikov": -1, "juez": -.15, "oliver": -.25, "warren": -.3, "remi": .4, "policia": -.2, "vera": -.15, "milo": -.5, "oficial": .2, "bluff": -.35}
g = lambda m, s: cv2.GaussianBlur(m.astype(np.float32), (0, 0), float(s), borderType=cv2.BORDER_REPLICATE)
def paso(x, a, b): t = np.clip((x-a)/(b-a), 0, 1); return t*t*(3-2*t)
def rampa(s): return np.stack([np.interp(s, (0, .33, .72, 1), [c[k] for c in (LUZ, MEDIO, SOMBRA, HONDA)]) for k in range(3)], -1)
def zonas_piel(v, L, dentro):
    r, gr, b = v[..., 0], v[..., 1], v[..., 2]; sat = (r-b)/np.maximum(r, 1); tono = (r-gr)/np.maximum(r-b, 1)
    fijo = dentro & (L > 118) & (sat > .27) & (sat < .66) & (tono > .5) & (tono < .8)
    claro = dentro & (L > 200) & (sat > .13) & (sat <= .3) & (tono > .42) & (tono < .72)                       # brillos pintados: solo si están pegados a la piel
    e, n = nd.label(fijo | claro); k = np.arange(n+1); tot = np.maximum(np.bincount(e.ravel(), minlength=n+1), 1)
    luz = np.bincount(e[fijo & (L > 180)], minlength=n+1)/tot; ok = (luz > .25) & (tot > 40); ok[0] = False; piel = ok[e]
    e, n = nd.label(dentro & ~piel & (L > 185) & (sat > .045))      # manchas casi blancas metidas en la piel y sin línea alrededor (triángulos, puntitos): también son piel. Los ojos tienen línea; gotas y lágrimas son frías
    for i, z in enumerate(nd.find_objects(e), 1):
        if max(z[0].stop-z[0].start, z[1].stop-z[1].start) > 90: continue
        z = tuple(slice(max(a.start-5, 0), a.stop+5) for a in z); m = e[z] == i; a = nd.binary_dilation(m, iterations=4) & ~m
        if (piel[z] & (L[z] > 165))[a].mean() > .72: piel[z] |= nd.binary_dilation(m, iterations=2) & (L[z] > 165)
    return piel
K = {"justo": .91, "mentor": .87, "fiscal-tutorial": .93, "raskolnikov": .83, "juez": 1.29, "oliver": 1.4, "warren": .93, "remi": .88, "policia": 1, "vera": 1, "milo": 1, "oficial": 1, "bluff": .91}      # píxeles del dibujo por píxel de pantalla
def forma_piel(piel, quien, k):
    """cada trozo de piel (cara, cuello, mano) como un volumen: la luz le llega de adelante y un poco de arriba. Devuelve 0 luz .. 1 sombra"""
    lx = MIRA.get(quien, 0); e, n = nd.label(piel); f = np.zeros(piel.shape, np.float32); T = []; p = int(70*k); q = int(5*k)
    for i, z in enumerate(nd.find_objects(e), 1):
        m0 = e[z] == i; A = int(m0.sum())
        if A < 250*k*k: continue
        T.append((A, z, i)); m = nd.binary_fill_holes(nd.binary_closing(np.pad(m0, p), iterations=q)); sg = float(np.clip(.17*np.sqrt(A), 6*k, 38*k)); gy, gx = np.gradient(g(m, sg)); gx *= sg*2.5; gy *= sg*2.5
        s = gx*lx+gy*-.42+.42*(1-abs(lx))*np.hypot(gx, gy); f[z] = np.where(m0, (paso(s, .12, .54)*np.clip(A/(5000*k*k), .4, 1))[p:-p, p:-p], f[z])
    if T:                                                                                      # la cara (el trozo más grande de arriba) le hace sombra al cuello
        alto = min(z[0].start for _, z, _ in T); A, z, i = max((t for t in T if t[1][0].start < alto+260*k), key=lambda t: t[0]); cara = nd.binary_fill_holes(nd.binary_closing(e == i, iterations=q))
        s = np.zeros_like(f); d = int(34*k); s[d:] = cara[:-d]; y0 = z[0].start+(z[0].stop-z[0].start)*.55
        yy = np.arange(f.shape[0])[:, None]; f = np.maximum(f, g(s, 4*k)*.9*(piel & (e != i) & (yy > y0)))
    return f
# dibujos que llegan con colores planos: el pelo, la gorra, la capa y el dorado también reciben volumen, y se cuidan sus costuras finas y sus lágrimas
PLANO = set()      # la Oficial estuvo aquí hasta su tercera entrega, que ya trae sus sombras
def lagrimas(v, L, dentro):
    """gotas y lágrimas dibujadas con borde casi blanco sobre la piel (los triángulos son más rosados)"""
    e, n = nd.label(dentro & (L > 185) & (v[..., 2] > 170), np.ones((3, 3))); r = np.zeros(L.shape, bool)
    for i, z in enumerate(nd.find_objects(e), 1):
        if z[0].stop-z[0].start > 40 or z[1].stop-z[1].start > 24: continue
        z = tuple(slice(max(a.start-4, 0), a.stop+4) for a in z); m = e[z] == i; c = v[z][..., :3]; al = nd.binary_dilation(m, iterations=4) & ~nd.binary_dilation(m, iterations=2)
        if (m & (c.min(-1) > 226)).sum() >= 8 and ((c[..., 0]-c[..., 2] > 60) & (L[z] > 150))[al].mean() > .7: r[z] |= nd.binary_dilation(nd.binary_fill_holes(nd.binary_closing(np.pad(m, 4), iterations=2))[4:-4, 4:-4], iterations=1)
    return r
def volumen(o, v, dentro, piel, quien, k):
    """luz de arriba y de frente, sombra suave hacia abajo y hacia el lado contrario, en cada zona grande de un mismo material"""
    r, gr, b = v[..., 0], v[..., 1], v[..., 2]; lx = MIRA.get(quien, 0); libre = dentro & ~nd.binary_dilation(piel, iterations=2); q = int(4*k); p = int(60*k)
    for m, sombra, brillo in ((libre & (r > 1.7*gr) & (r > 60) & (gr < 100), .30, .17), (libre & (b > r+8) & (b < 130), .34, .16), (libre & (r > gr+20) & (gr > b+40) & (r > 130), .24, .10)):      # pelo, tela azul, dorado
        e, n = nd.label(nd.binary_closing(np.pad(m, p), iterations=q)); f = np.zeros(e.shape, np.float32)
        for i, z in enumerate(nd.find_objects(e), 1):
            t = e[z] == i; A = int(t.sum())
            if A < 900*k*k: continue
            t = np.pad(t, p); sg = float(np.clip(.13*np.sqrt(A), 7*k, 26*k)); gy, gx = np.gradient(g(nd.binary_fill_holes(t), sg)); s = (gx*lx-gy*.55)*sg*2.5; f[z] = np.where(t, s, 0)[p:-p, p:-p]+f[z]
        s = g(f, 3*k)[p:-p, p:-p]; w = np.where(m, 1., 0.); w = g(w, .7)*nd.binary_dilation(m)      # + abajo (sombra), - arriba (luz)
        o = o*(1-w*sombra*paso(s, .05, .6))[..., None]; o = o+(255-o)*(w*brillo*paso(-s, .1, .75))[..., None]*np.array((1, .86, .84) if brillo == .17 else (.8, .85, 1) if brillo == .16 else (1, .9, .6))
    return o.astype(np.float32)
def suaviza(o, dentro, piel, k, plano=False):
    """pelo y ropa: el paso entre dos tonos del mismo color deja de ser un corte; las líneas y los cambios de color (rayas, corbata, números) quedan igual"""
    if not dentro.any(): return o
    ys, xs = np.where(dentro); z = np.s_[ys.min():ys.max()+1, xs.min():xs.max()+1]; c = o[z].copy(); L = c@np.array((.3, .59, .11), np.float32); n = int(6*k)|1
    C = cv2.morphologyEx(L.astype(np.float32), cv2.MORPH_CLOSE, np.ones((n, n), np.uint8)); linea = (L < 20) | (L < .46*C) | ((C > 130) & (C-L > 60)) | ~dentro[z]
    if plano: linea |= (C-L > 9) & (L < .8*C) & (cv2.morphologyEx(L.astype(np.float32), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))-L > 9)      # costuras oscuras sobre tela oscura
    e, m = nd.label(linea, np.ones((3, 3))); q = np.bincount(e.ravel()) < 90*k*k; q[0] = False; linea &= ~(q[e] & ~nd.binary_dilation(piel[z], iterations=round(7*k)))      # rayitas sueltas del pelo
    linea = nd.binary_dilation(linea, np.ones((3, 3)), iterations=2); linea |= nd.binary_dilation(piel[z], iterations=2); croma = c/(c.sum(-1, keepdims=True)+12); R = round(5*k); sg = 2.7*k
    for eje in (0, 1, 0, 1):
        num = c.copy(); den = np.ones(L.shape, np.float32); T = lambda x, i, j: x[i:j] if eje == 0 else x[:, i:j]; N = L.shape[eje]
        for d in range(1, R+1):                                                               # cada par de píxeles a distancia d: se comparten color si son de la misma tela
            A, B = (0, N-d), (d, N); dc = np.abs(T(croma, *A)-T(croma, *B)).sum(-1)/.07
            w = np.exp(-dc*dc-.5*(d/sg)**2)*(np.abs(T(L, *A)-T(L, *B)) < 90); wa = w*~T(linea, *B); wb = w*~T(linea, *A)
            T(num, *A)[...] += T(c, *B)*wa[..., None]; T(den, *A)[...] += wa; T(num, *B)[...] += T(c, *A)*wb[..., None]; T(den, *B)[...] += wb
        c = np.where(linea[..., None], c, num/den[..., None])
    o[z] = c; return o
# quien no tiene la piel del resto: su tono iluminado. Se lleva a la piel común, se le pone la luz y se devuelve a su color
TEZ = {"vera": (212, 133, 86)}
def tez(v, quien):
    r, gr, b = v[..., 0], v[..., 1], v[..., 2]; sat = (r-b)/np.maximum(r, 1); t = (r-gr)/np.maximum(r-b, 1)
    m = nd.binary_opening((v[..., 3] > 0) & (r > 75) & (sat > .3) & (sat < .74) & (t > .46) & (t < .78), iterations=2); c = np.array(TEZ[quien], np.float32)
    q = g(m & (.3*r+.59*gr+.11*b > c@np.array((.3, .59, .11), np.float32)+5), .8)[..., None]; v[..., :3] = v[..., :3]*(1-q)+c*q      # triángulos: más claros que su piel iluminada
    return 1+g(m, 1.2)[..., None]*(np.array((254, 195, 153), np.float32)/c-1)
def acaba(im, quien):
    k = K.get(quien, 1.); v = np.array(im).astype(np.float32); T = tez(v, quien) if quien in TEZ else None
    if T is not None: v[..., :3] = np.minimum(v[..., :3]*T, 255)
    al = v[..., 3]; dentro = al > 60; L = .3*v[..., 0]+.59*v[..., 1]+.11*v[..., 2]; o = v[..., :3].copy()
    piel = zonas_piel(v, L, dentro); plano = quien in PLANO
    if plano: piel &= ~lagrimas(v, L, dentro)
    if piel.sum() < 300: return im
    med = cv2.medianBlur(v[..., :3].astype(np.uint8), int(7*k)|1).astype(np.float32); Lm = .3*med[..., 0]+.59*med[..., 1]+.11*med[..., 2]
    limpio = piel & (L > 112) & (L > Lm-24); s0 = np.clip((198-Lm)/38, 0, 1.2)*.78                 # la sombra que ya trae el dibujo...
    pq = np.maximum(g(limpio, 2.6*k), 1e-3); s = g(np.where(limpio, s0, 0), 2.6*k)/pq                       # ...con el borde suave (sin pasar por encima de las líneas)
    f = g(np.where(piel, forma_piel(piel, quien, k), 0), 2*k)/np.maximum(g(piel, 2*k), 1e-3)
    s = 1-(1-np.clip(s, 0, 1))*(1-.72*np.clip(f, 0, 1)); nuevo = rampa(np.clip(s, 0, 1))
    # lo más claro que su alrededor (puntas de los triángulos) también se borra
    raz = np.where(limpio[..., None], nuevo/np.maximum(np.where((L > Lm+3)[..., None], v[..., :3], med), 1), 0)
    w = np.maximum(g(limpio, 1.3*k), 1e-4)[..., None]
    raz = np.where(limpio[..., None], raz, g(raz, 1.3*k)/w)      # los bordes contra las líneas siguen a la piel de al lado
    borde = nd.binary_dilation(piel, iterations=max(1, round(1.6*k))) & dentro; sat = (o[..., 0]-o[..., 2])/np.maximum(o[..., 0], 1); borde &= piel | ((sat > .2) & (sat < .7))
    m = g(borde, .7)[..., None]*np.clip(w*40, 0, 1); o = o*(1-m)+o*raz*m
    o = suaviza(o, dentro, piel, k, plano)
    if plano: o = volumen(o, v, dentro, piel, quien, k)
    if T is not None: o /= T
    return Image.fromarray(np.dstack([o, al]).clip(0, 255).round().astype(np.uint8))
def _uno(a): cv2.setNumThreads(1); return acaba(*a)
def varios(ims, quien, madre):
    """todos los dibujos de un personaje. Una boca o un parpadeo solo cambia donde su dibujo es distinto al entero (madre): el resto queda idéntico y no titila"""
    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(3) as e: R = dict(zip(ims, e.map(_uno, [(x, quien) for x in ims.values()])))
    for i, j in madre.items():
        a, b, x, y = (np.asarray(t).astype(np.float32) for t in (ims[i], ims[j], R[i], R[j])); a[..., :3] *= a[..., 3:]/255; b[..., :3] *= b[..., 3:]/255; m = nd.binary_dilation(np.abs(a-b).max(-1) > 24, iterations=9)
        w = np.maximum(paso(g(m, 4), .45, 1), nd.binary_erosion(m, iterations=6))[..., None]; al = y[..., 3:]*(1-w)+x[..., 3:]*w
        c = (y[..., :3]*y[..., 3:]*(1-w)+x[..., :3]*x[..., 3:]*w)/np.maximum(al, 1); c = np.where(w > 0, c, y[..., :3]); R[i] = Image.fromarray(np.concatenate([c, al], -1).clip(0, 255).round().astype(np.uint8))
    return R
if __name__ == "__main__":
    acaba(Image.open(sys.argv[2]).convert("RGBA"), sys.argv[1]).save(sys.argv[3])
