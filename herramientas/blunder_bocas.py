"""Rehace las bocas intermedias de Blunder (venían pegadas encima: sonrisas en caras serias, mentones estirados, parches) a partir de
las bocas buenas que ya están dibujadas en la misma entrega: H nervioso (entreabierta), K y L gritos, C carcajada, G dientes.
Cada boca se "despega" de su cara (se rellena la piel y se guarda la diferencia) y se dobla para seguir la línea de la boca de la otra cara.
Uso: from blunder_bocas import arregla;  arregla(abre) -> {nombre: imagen}   (abre(nombre) da el dibujo original en RGBA)"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
# contorno de la zona de la boca y curva del labio de arriba (izquierda, medio, derecha), en píxeles de 1440x1080
BOCA = {
 "H": ([(588,297),(612,295),(640,297),(680,309),(681,328),(660,350),(596,353),(588,330)], (597,311, 634,305, 671,319)),
 "F": ([(580,287),(603,289),(640,292),(655,310),(655,335),(635,352),(594,354),(580,330)], (595,304, 620,301, 645,320)),
 "K": ([(634,284),(652,276),(676,262),(706,260),(728,276),(746,300),(748,336),(722,362),(690,376),(660,380),(650,360),(644,325)], (642,291, 690,268, 738,305)),
 "L": ([(524,357),(542,349),(566,336),(596,336),(616,352),(630,374),(630,404),(606,430),(580,443),(546,444),(538,425),(533,395)], (532,362, 580,342, 622,375)),
 "C": ([(640,222),(690,221),(745,232),(752,240),(745,262),(722,300),(706,326),(646,334),(625,322),(625,300),(636,285),(636,250)], (642,228, 694,229, 745,240)),
 "G": ([(674,284),(745,276),(790,290),(803,316),(798,338),(760,342),(735,344),(690,342),(674,326)], (690,292, 745,285, 795,311)),
 "S": ([(640,222),(690,221),(745,232),(752,240),(745,262),(722,296),(698,310),(646,311),(634,300),(636,250)], (642,228, 694,229, 745,240)),   # C sin la raya de abajo
 "T": ([(634,284),(652,276),(676,263),(700,263),(713,266),(727,274),(738,287),(747,303),(748,336),(722,362),(690,376),(660,380),(650,360),(644,325)], (642,291, 690,268, 738,305)),   # K sin la arruga de la mejilla
 "J": ([(608,300),(640,280),(672,268),(698,269),(716,288),(722,322),(690,336),(640,340),(608,324)], (618,306, 665,281, 711,305)),
 "A": ([(583,290),(612,287),(660,284),(686,276),(697,280),(698,300),(676,314),(655,328),(592,328),(583,310)], (590,303, 645,299, 694,288)),
 "B": ([(595,287),(625,283),(668,279),(694,270),(704,274),(706,292),(684,308),(660,322),(602,322),(594,304)], (602,297, 655,291, 702,280)),
 "E": ([(628,288),(656,280),(698,274),(728,262),(738,266),(740,286),(718,302),(694,316),(640,320),(628,304)], (636,297, 690,287, 735,273)),
 "D": ([(598,290),(640,289),(680,296),(682,314),(660,328),(606,330),(598,312)], (606,302, 640,295, 674,307)),
 "M": ([(616,292),(640,283),(675,280),(712,284),(732,302),(732,320),(690,326),(640,328),(618,316)], (625,302, 674,287, 722,306)),
}
# dibujo nuevo: (cara, boca prestada, cuánto se abre, corrección del labio de arriba)
NUEVAS = {
 "Aa": ("A","H",.9,(0,0,0)), "Ab": ("A","S",.46,(-1,-2,-1)), "Ac": ("A","G",.72,(-4,-6,-5)),
 "Ba": ("B","H",.9,(0,0,0)), "Bb": ("B","S",.58,(-1,-2,-1)), "Ea": ("E","H",.95,(0,0,0)),
 "Da": ("D","H",1,(0,0,0)),  "Db": ("D","K",.5,(-1,-3,-1)),
 "Ma": ("M","H",1.1,(0,0,0)), "Mb": ("M","K",.62,(-1,-3,-1)),
 "Fc": ("F","H",.8,(3,3,-3)), "Cc": ("C","C",.62,(0,0,0)),
 "Ka": ("K","K",.8,(0,0,0)), "Kc": ("K","K",.58,(0,0,0)), "La": ("L","L",.8,(0,0,0)), "Lc": ("L","L",.58,(0,0,0)),
 # estas no venían: dientes apretados para quedarse callado apuntando o apoyado, y bocas para hablar en pánico y con la corbata
 "Ke": ("K","J",.85,(4,10,0)), "Le": ("L","J",.85,(4,10,0)), "Gb": ("Gs","T",.6,(0,0,0)), "Hb": ("H","F",1,(0,0,0)),
}
OJOS = "ABDHKM"                                 # las que traen parpadeo (x): también con cada boca
ARCHIVO = {"S": "C", "T": "K"}; BOCA["Gs"] = BOCA["G"]
def curva(p, x):                                # parábola por los tres puntos
    x0, y0, x1, y1, x2, y2 = p
    return y0*(x-x1)*(x-x2)/((x0-x1)*(x0-x2)) + y1*(x-x0)*(x-x2)/((x1-x0)*(x1-x2)) + y2*(x-x0)*(x-x1)/((x2-x0)*(x2-x1))
def piel(v, pol):                               # la cara sin boca: la piel del borde se extiende hacia adentro
    m = Image.new("L", (v.shape[1], v.shape[0]), 0); ImageDraw.Draw(m).polygon(pol, fill=255); m = np.asarray(m) > 0
    ys, xs = np.where(m); a, b, c, d = ys.min()-2, ys.max()+3, xs.min()-2, xs.max()+3; s = v[a:b, c:d].copy(); k = m[a:b, c:d]
    borde = np.zeros_like(k); borde[1:-1,1:-1] = (~k)[1:-1,1:-1] & (k[:-2,1:-1] | k[2:,1:-1] | k[1:-1,:-2] | k[1:-1,2:])
    tono = np.median(s[borde], 0); oscuro = np.abs(s - tono).sum(-1) > 60; s[~k & oscuro] = tono      # una línea que toca el borde no mancha la piel
    s[k] = tono
    for _ in range(1500):
        t = s.copy(); t[1:-1,1:-1] = (s[:-2,1:-1] + s[2:,1:-1] + s[1:-1,:-2] + s[1:-1,2:]) / 4; s[k] = t[k]
    o = v.copy(); o[a:b, c:d][k] = s[k]; return o, m
def muestra(im, x, y):                          # interpolación bilineal suave
    x0 = np.floor(x).astype(int); y0 = np.floor(y).astype(int); fx = (x-x0)[...,None]; fy = (y-y0)[...,None]; H, W = im.shape[:2]
    g = lambda yy, xx: im[np.clip(yy,0,H-1), np.clip(xx,0,W-1)]
    return (g(y0,x0)*(1-fx)+g(y0,x0+1)*fx)*(1-fy) + (g(y0+1,x0)*(1-fx)+g(y0+1,x0+1)*fx)*fy
def arregla(abre):
    cara, dif = {}, {}
    for n in {x for c, b, *_ in NUEVAS.values() for x in (c, b)}:
        v = np.asarray(abre(ARCHIVO.get(n, n))).astype(np.float32); p, m = piel(v[..., :3], BOCA[n][0]); cara[n] = (v, p)
        s = np.asarray(Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.5))).astype(np.float32)[..., None]/255
        dif[n] = (v[..., :3] - p) * np.where(m[..., None], np.minimum(1, s*2-1).clip(0, 1), 0)
    out = {}
    for n, (c, b, ab, co) in NUEVAS.items():
        v, p = cara[c]; q = BOCA[c][1]; o = BOCA[b][1]; d = (q[0], q[1]+co[0], q[2], q[3]+co[1], q[4], q[5]+co[2])
        x0, x1, y0, y1 = q[0]-30, q[4]+40, min(q[1::2])-45, max(q[1::2])+110; Y, X = np.mgrid[y0:y1, x0:x1].astype(np.float32); L = 0
        for sx in (-.25, .25):                  # dos muestras por lado: bordes suaves
            for sy in (-.25, .25):
                xs = o[0] + (X+sx-q[0])*(o[4]-o[0])/(q[4]-q[0]); k = lambda t: np.clip(t, -.06, 1.06)
                t = k((X+sx-q[0])/(q[4]-q[0])); yd = curva(d, q[0]+t*(q[4]-q[0])); yo = curva(o, o[0]+t*(o[4]-o[0]))
                r = Y+sy-yd; L = L + muestra(dif[b], xs, yo + np.where(r > 0, r/ab, r))/4
        w = v.copy(); w[..., :3] = p; w[y0:y1, x0:x1, :3] += L
        if c == b:                              # la misma boca más cerrada: del labio de arriba hacia arriba queda el dibujo tal cual
            t = np.clip((X-q[0])/(q[4]-q[0]), -.06, 1.06); a = np.clip((Y-curva(d, q[0]+t*(q[4]-q[0])))/3, 0, 1)[..., None]
            w[y0:y1, x0:x1, :3] = v[y0:y1, x0:x1, :3]*(1-a) + w[y0:y1, x0:x1, :3]*a
        if c != b and c in "KL":                # la nariz y la arruga de la mejilla quedan tal cual
            t = np.clip((X-q[0])/(q[4]-q[0]), -.06, 1.06); a = np.clip((Y-curva(q, q[0]+t*(q[4]-q[0]))+8)/3, 0, 1)[..., None]
            w[y0:y1, x0:x1, :3] = v[y0:y1, x0:x1, :3]*(1-a) + w[y0:y1, x0:x1, :3]*a
        out[n] = Image.fromarray(w.clip(0, 255).round().astype(np.uint8))
    from scipy.ndimage import binary_dilation, label
    for c in OJOS:                              # párpados: mismo tono que la piel y sin la punta de pestaña que quedaba suelta
        a = np.asarray(abre(c)).astype(np.float32); x = np.asarray(abre(c+"x")).astype(np.float32); camb = np.abs(a-x).sum(-1) > 12
        ys, xs = np.where(camb); Y0, Y1, X0, X1 = ys.min()-8, ys.max()+9, xs.min()-8, xs.max()+9; z = (slice(Y0,Y1), slice(X0,X1))
        k = camb[z]; v = x[z][..., :3].copy(); et, n = label(binary_dilation(k, iterations=2)); osc = v.sum(-1) < 330
        claro = ~k & (v[..., 0] > 235) & (v[..., 2] > 120) & (v[..., 2] < 190) & (x[z][..., 3] > 250); piel_ = np.median(v[claro], 0); tono = piel_*(.975, .93, .9)
        i = max(range(1, n+1), key=lambda j: (et == j).sum()); py, px = np.where(et == i); alto = np.ptp(py)
        lin, m = label(v.sum(-1) < 480); cierre = np.bincount(lin[k & osc & (et == i)], minlength=m+1)[1:].argmax()+1     # la raya del ojo cerrado
        caja = np.zeros_like(k); caja[max(py.min()-3,0):int(py.min()+alto*.55), px.max()-30:px.max()+10] = 1
        suelta = caja & binary_dilation(osc & (lin != cierre), iterations=2) & (lin != cierre)
        d = np.abs(v - (255,197,143)).sum(-1); parche = binary_dilation(k & (d < 40), iterations=2) & (v.sum(-1) > 480); f = v.copy(); f[parche | suelta] = tono
        w = x.copy(); w[z][..., :3] = f; out[c+"x"] = Image.fromarray(w.clip(0,255).round().astype(np.uint8))
        for b in [q for q in NUEVAS if q[0] == c]:
            u = np.asarray(out[b]).copy(); u[Y0:min(Y1,262), X0:X1] = np.asarray(out[c+"x"])[Y0:min(Y1,262), X0:X1]; out[c+"x"+b[1]] = Image.fromarray(u)
    return out
