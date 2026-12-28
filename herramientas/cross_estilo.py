"""Cross HD a partir de sus dibujos chicos (arte-original-hd/justo/frames, 512x384): ya agrandados x4 y con las líneas redibujadas
(Real-ESRGAN anime 6B, código abierto), aquí se les ponen los colores, las sombras de borde duro y el contorno de Magnum y Blunder.
Uso: python3 herramientas/cross_estilo.py <carpeta de los x4> <carpeta de salida> [archivos]      (salida: 1440x1080)
Con QUIEN=raskolnikov delante, los colores de Raskolnikov."""
import sys, os, glob
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from concurrent.futures import ProcessPoolExecutor
# por material: claridad (0-255) -> color; lo de entremedio se interpola
PIEL = [(0,(8,4,4)),(28,(30,14,10)),(125,(196,122,84)),(175,(246,178,132)),(192,(252,190,146)),(222,(253,216,186)),(255,(255,246,238))]
CLARO = [(0,(8,7,10)),(60,(70,66,92)),(112,(118,113,148)),(178,(163,157,193)),(212,(205,199,223)),(240,(234,230,244)),(255,(248,246,252))]
PELO = [(0,(6,5,8)),(12,(14,12,17)),(24,(38,35,44)),(38,(64,60,74)),(52,(88,83,102)),(66,(138,132,158)),(90,(170,164,188)),(140,(190,186,205))]
TELA = [(0,(6,5,8)),(16,(12,10,14)),(27,(30,27,36)),(33,(57,53,65)),(60,(57,53,65)),(80,(84,79,95)),(130,(140,135,160))]
def tinte(t, L): x = [a for a, _ in t]; return np.dstack([np.interp(L, x, [c[k] for _, c in t]) for k in range(3)])
def suave(m, r): return nd.gaussian_filter(m.astype(np.float32), r)
def estilo(im, cerca=False):
    v = np.asarray(im).astype(np.float32).copy()
    if cerca: v[..., 3] = ((nd.gaussian_filter(v[..., 3], 5) - 104)*5.3).clip(0, 255)       # primer plano: el borde venía mordido (dientes de sierra), se empareja
    al = v[..., 3]; r, g, b = v[..., 0], v[..., 1], v[..., 2]
    L = .3*r + .59*g + .11*b; mx, mn = v[..., :3].max(-1), v[..., :3].min(-1); sat = (mx-mn)/np.maximum(mx, 1); dentro = al > 128
    loza = dentro & (r > b+8) & (sat < .185) & (L > 150); calido = dentro & (r > b+18) & (sat > .1) & ~(nd.binary_opening(loza, iterations=5) & (loza.sum() > 9000)); roja = calido & (g < r*.42) & (mx > 60)
    oscuro = dentro & (L < 82) & (sat < .4) & ~calido; medio = oscuro & (L > 26)
    # pelo (gris neutro) o chaleco (gris azulado): decide el vecindario
    p = suave(medio & (b-r < 9.5), 9); c = suave(medio & (b-r >= 9.5), 9); pelo = p > c
    e, n = nd.label((oscuro & pelo)[::4, ::4])                                               # manchas grises bajo la cabeza = chaleco
    if n > 1:
        k = np.bincount(e.ravel()); k[0] = 0; h = k.argmax(); fin = np.where((e == h).any(1))[0][-1]
        baja = [i+1 for i, o in enumerate(nd.find_objects(e)) if i+1 != h and o[0].start > fin-8]
        if baja: pelo &= ~nd.zoom(nd.binary_dilation(np.isin(e, baja), iterations=3), 4, order=0)[:L.shape[0], :L.shape[1]]
    claro = dentro & ~calido & ~oscuro
    w = {"piel": calido & ~roja, "roja": roja, "pelo": oscuro & pelo, "tela": oscuro & ~pelo, "claro": claro}
    out = np.zeros_like(v[..., :3]); tot = np.zeros(L.shape, np.float32)
    tela = tinte(TELA, L)
    # sombra del chaleco: recorte duro del lado de la espalda y abajo del brazo, como en el traje de Blunder
    m = nd.binary_opening(w["tela"][::4, ::4] & (L[::4, ::4] > 24), iterations=2); m = nd.binary_closing(np.pad(m, 20), iterations=14)[20:-20, 20:-20]; e, n = nd.label(m)
    som = np.zeros_like(L)
    if n:
        k = np.bincount(e.ravel()); k[0] = 0; m = e == k.argmax(); ys = np.where(m.any(1))[0]
        if k.max() > 6000 and len(ys) > 120:                                                # se ve bastante chaleco: una sola sombra, de corte recto
            xl = nd.gaussian_filter1d(m[ys].argmax(1).astype(float), 45, mode="nearest"); xr = nd.gaussian_filter1d(m.shape[1]-1-m[ys][:, ::-1].argmax(1).astype(float), 45, mode="nearest")
            t = (ys-ys[0])/(ys[-1]-ys[0]); c = xl+(xr-xl)*np.interp(t, [0, .3, .47, .72, 1], [-.2, -.2, .36, .27, .36]); X = np.arange(m.shape[1])[None]
            chica = np.zeros(m.shape, np.float32); chica[ys] = np.clip(c[:, None]-X+.5, 0, 1); som = np.clip((nd.zoom(chica, 4, order=1)[:L.shape[0], :L.shape[1]]-.5)*3+.5, 0, 1)
    tela = tela*(1-.27*som[..., None])
    lisa = v[..., :3].copy(); ys, xs = np.where(roja)                                        # corbata lisa, como la de Magnum: fuera los cuadritos claros
    if len(ys): z = (slice(ys.min(), ys.max()+1), slice(xs.min(), xs.max()+1)); lisa[z] = np.dstack([nd.gaussian_filter(nd.grey_opening(lisa[z][..., i], size=(13, 13)), 1) for i in range(3)])
    if cerca: k = ((L[..., None]-14)/22).clip(0, 1); k[:1000] = 0; lisa = lisa*(1-k) + np.median(v[1000:][(roja & (L > 36))[1000:]][:, :3], 0)*k if roja[1000:].any() else lisa
    w["loza"] = dentro & ~calido & (r > b+8) & (L > 90) & ~w["roja"]; w["claro"] &= ~w["loza"]
    for q, t in (("loza", v[..., :3]), ("piel", tinte(PIEL, L)), ("claro", tinte(CLARO, L)), ("pelo", tinte(PELO, L)), ("tela", tela), ("roja", lisa*(.98, 1.05, .92))):
        s = suave(w[q], 1.1); out += t*s[..., None]; tot += s
    # ojos y boca: lo que está rodeado de piel conserva su color (el iris es café), apenas más claro para que no se funda con la ceja
    cara = np.clip((nd.grey_closing(suave(calido & ~roja, 6)[::4, ::4], size=(17, 17))-.45)*5, 0, 1); cara = nd.zoom(cara, 4, order=1)[:L.shape[0], :L.shape[1]]*(~calido)
    ojo = v[..., :3]*1.0; iris = (r-b > 5) & (L > 22) & (L < 110); ojo += suave(iris, 1.2)[..., None]*np.array([46, 20, 8])
    s_ = suave((cara > .5) & ((L > 70) | (r-b > 5)), 1.2)[..., None]; out = np.where(tot[..., None] > .05, out/np.maximum(tot, .05)[..., None], v[..., :3])
    out = out*(1-s_)+ojo*s_
    # contorno: 0 = el del dibujo, sin engrosar (así calza con el de Magnum; más grueso no le gustó al dueño)
    a2 = nd.grey_dilation(al, footprint=np.hypot(*np.mgrid[-4:5, -4:5]) <= 0); f = (al/255)[..., None]; out = out*f + np.array([7, 5, 8])*(1-f)
    im2 = Image.fromarray(np.dstack([out, a2]).clip(0, 255).round().astype(np.uint8))
    P = np.asarray(im2).astype(np.float32); P[..., :3] *= P[..., 3:]/255                   # achicar sin borde claro
    ch = [np.asarray(Image.fromarray(P[..., i]).resize((1440, 1080), Image.LANCZOS)) for i in range(4)]; A = np.clip(ch[3], 0, 255)
    return Image.fromarray(np.dstack([np.clip(c*255/np.maximum(A, 1), 0, 255) for c in ch[:3]] + [A]).round().astype(np.uint8))
# Raskolnikov: ropa y guantes oscuros (una sola escala gris-lila, con más diferencia entre luz y sombra), boina y corbata verdes
ROPA = [(0,(6,5,8)),(9,(9,8,11)),(17,(25,23,28)),(24,(34,31,39)),(36,(48,45,58)),(52,(77,74,93)),(73,(118,114,144)),(100,(150,148,172)),(140,(180,177,197)),(200,(214,211,225)),(255,(252,250,254))]
VERDE = [(0,(5,6,7)),(12,(10,13,14)),(26,(20,36,36)),(37,(30,57,55)),(54,(44,80,74)),(63,(54,97,88)),(95,(98,148,136))]
def estilo_rask(im, n=""):
    v = np.asarray(im).astype(np.float32); al = v[..., 3]; r, g, b = v[..., 0], v[..., 1], v[..., 2]; L = .3*r+.59*g+.11*b; mx, mn = v[..., :3].max(-1), v[..., :3].min(-1)
    calido = (r > b+18) & ((mx-mn)/np.maximum(mx, 1) > .1); roja = calido & (g < r*.45) & (mx > 60)
    verde = (g-r > 8) & (g > b-5) & (L > 22) & (L < 110)
    if n[:3] in ("021", "022", "025", "026"):                                                 # golpes a la mesa: el pantalón venía verde, y en los demás dibujos es negro
        l, k = nd.label(nd.binary_opening(verde, iterations=3)); pant = np.zeros_like(verde)
        for i, o in enumerate(nd.find_objects(l)):
            if o[0].start > 1080: pant |= l == i+1
        verde &= ~nd.binary_dilation(pant, iterations=8)
    verde = suave(verde, 5) > .4
    w = {"piel": calido & ~roja, "roja": roja, "verde": verde & ~calido, "ropa": ~verde & ~calido}
    T = {"piel": tinte(PIEL, L), "roja": v[..., :3], "verde": tinte(VERDE, L), "ropa": tinte(ROPA, L)}; out = 0; tot = 0
    for q in w: s = suave(w[q], 1.1)[..., None]; out = out+T[q]*s; tot = tot+s
    P = np.dstack([out/np.maximum(tot, .01), al]).clip(0, 255); P[..., :3] *= P[..., 3:]/255
    ch = [np.asarray(Image.fromarray(P[..., i].astype(np.float32)).resize((1440, 1080), Image.LANCZOS)) for i in range(4)]; A = np.clip(ch[3], 0, 255)
    return Image.fromarray(np.dstack([np.clip(c*255/np.maximum(A, 1), 0, 255) for c in ch[:3]] + [A]).round().astype(np.uint8))
def uno(a):
    e, s = a; im = Image.open(e).convert("RGBA"); n = os.path.basename(e)
    if os.environ.get("QUIEN") != "raskolnikov": estilo(im, n[:3] in ("046", "051", "052", "081", "082")).save(s, compress_level=1); return
    o = estilo_rask(im, n)
    if n[:3] == "029":                                                                        # el papel y el hombro venían cortados: cuerpo del 028 y cabeza del 029
        b = estilo_rask(Image.open(e.replace("029", "028")).convert("RGBA")); m = Image.new("L", o.size, 0)
        m.paste(255, (464, 0, 1440, 314)); m.paste(255, (506, 314, 1440, 386)); b.paste(o, (0, 0), m); o = b
    if n[:3] == "016":                                                                        # corbata, cuello y tirante partidos: cuerpo del 015 y cabeza del 016
        b = estilo_rask(Image.open(e.replace("016", "015")).convert("RGBA")); m = Image.new("L", o.size, 0); m.paste(255, (440, 0, 1440, 370))
        b.paste(o.transform(o.size, Image.AFFINE, (1, 0, -8, 0, 1, -1)), (0, 0), m); o = b
    v = np.array(o); l, k = nd.label(v[..., 3] > 0); c = np.bincount(l.ravel()); v[c[l] < 400] = 0; Image.fromarray(v).save(s, compress_level=1)   # sin motas sueltas
if __name__ == "__main__":
    E, O = sys.argv[1:3]; os.makedirs(O, exist_ok=True); l = sys.argv[3:] or [os.path.basename(f) for f in sorted(glob.glob(E+"/*.png"))]
    with ProcessPoolExecutor(3) as ex: list(ex.map(uno, [(f"{E}/{n}", f"{O}/{n}") for n in l]))
