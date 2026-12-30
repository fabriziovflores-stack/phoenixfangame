"""Contorno de afuera de los personajes HD: lo deja de un grosor parejo (en píxeles de pantalla) sin tocar las líneas de adentro.
fino(im, px, grueso, tinte): px = píxeles del dibujo por píxel de pantalla; grueso = grosor final en pantalla; tinte 0 = negro, 1 = del color oscurecido de lo que rodea.
Lo aplica personaje_hd.py a cada dibujo. Elegido por el dueño (30 de diciembre de 2026) entre negro grueso, fino y «fino y de color» (este).
Suelto, sobre una hoja ya armada: python3 herramientas/contorno_hd.py <quien>  (volver a pasarlo casi no cambia nada: ya está fino)"""
import sys, os, json
import numpy as np, cv2
from PIL import Image
import scipy.ndimage as nd
def fino(im, px, grueso=1.4, tinte=1., tope=3.5):
    v = np.asarray(im).astype(np.float32); al = v[..., 3]; L = v[..., 0]*.3+v[..., 1]*.59+v[..., 2]*.11
    y, x = np.where(al > 0)
    if not len(y): return im
    m = 12; H, W = al.shape; z = np.s_[max(y.min()-m, 0):y.max()+m, max(x.min()-m, 0):x.max()+m]; a = np.pad(al[z], m); l = np.pad(L[z], m, constant_values=255)
    c = np.pad(v[z][..., :3], ((m, m), (m, m), (0, 0)))
    if y.max() >= H-3: a[-m:] = a[-m-1]; l[-m:] = l[-m-1]                                                    # el corte de abajo no es contorno
    dentro = a > 127; dist, ind = nd.distance_transform_edt(dentro, return_indices=True)
    relleno = nd.binary_opening(dentro & (l > 52), iterations=1); dr, ir = nd.distance_transform_edt(~relleno, return_indices=True)      # hasta dónde llega la línea
    e, n = nd.label(dentro, np.ones((3, 3))); suelto = np.bincount(e.ravel(), relleno.ravel(), n+1) < .35*np.bincount(e.ravel(), minlength=n+1); suelto = suelto[e]      # rayitas de movimiento: son solo línea, no se tocan
    r = int(6*px+.5); cu = cv2.morphologyEx(dentro.astype(np.uint8), cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2*r+1, 2*r+1))).astype(bool); fl = dentro & ~cu      # un puente delgado y oscuro entre dos partes del cuerpo (el cable de Milo) tampoco: se cortaría
    e, n = nd.label(fl, np.ones((3, 3))); luz = np.bincount(e.ravel(), (l > 60).ravel(), n+1); A = np.bincount(e.ravel(), minlength=n+1); hilo = np.zeros_like(dentro)
    for i, q in enumerate(nd.find_objects(e), 1):
        if max(q[0].stop-q[0].start, q[1].stop-q[1].start) > 20*px and A[i] > 120*px and luz[i] < .35*A[i]:
            w = tuple(slice(max(k.start-4, 0), k.stop+4) for k in q); u = e[w] == i
            if nd.label(nd.binary_dilation(u, iterations=3) & cu[w], np.ones((3, 3)))[1] > 1: hilo[w] |= u
    hilo = nd.binary_dilation(hilo, iterations=int(9*px)) if hilo.any() else hilo; suelto = suelto | hilo
    borde = dentro & ~suelto & (dist <= 1.5); t = np.where(borde, dr, 0); E = np.clip(t-grueso*px, 0, tope*px)*borde
    g = lambda q, s: cv2.GaussianBlur(q.astype(np.float32), (0, 0), s); s = 3*px; E = g(E, s)/np.maximum(g(borde, s), 1e-4)      # parejo a lo largo del borde
    if hilo.any(): E = E*np.clip(1-1.6*g(hilo, 3), 0, 1)
    sub = np.where(dentro, dist-.5+(a-255)/255*(dist <= 1.5), -1)                             # distancia al borde con fracción de píxel
    na = np.minimum(a, np.clip((g(sub, .6)-E)/1.2+.5, 0, 1)*255); na = np.where(E < .15, a, na)
    if tinte:
        k = np.clip((52-l)/20, 0, 1)*np.clip((grueso*px+1.5-(dist-E))/1.5, 0, 1)*tinte*~suelto; f = nd.median_filter(c, (5, 5, 1))[ir[0], ir[1]]; f = np.stack([g(f[..., i], 2) for i in range(3)], -1)
        c = c*(1-k[..., None])+np.minimum(f*.33, 80)*k[..., None]
    o = v.copy(); o[z][..., 3] = na[m:-m, m:-m]; o[z][..., :3] = c[m:-m, m:-m]; return Image.fromarray(o.clip(0, 255).round().astype(np.uint8))
def escala(P): return 1/(2.8125*P["lugar"][0]/P["res"])                                     # píxeles del dibujo por píxel de pantalla
def _uno(a): cv2.setNumThreads(1); return fino(*a)
def hoja(quien):
    from concurrent.futures import ProcessPoolExecutor
    d = f"assets-hd/personajes/{quien}/"; t = open(d+"indice.js").read(); P = json.loads(t[t.index("]=")+2:t.rindex(";")]); H = Image.open(d+"hoja.webp").convert("RGBA"); C = P["cuadros"]; px = escala(P); m = 40
    def arma(r):                                                                             # el dibujo entero, con aire alrededor; de una boca o un parpadeo, sobre su dibujo madre
        b = C[str(r[6])] if len(r) > 6 else r; x0, y0 = b[4]-m, b[5]-m; im = Image.new("RGBA", (b[2]+2*m, b[3]+2*m)); im.paste(H.crop((b[0], b[1], b[0]+b[2], b[1]+b[3])), (m, m))
        if len(r) > 6: im.alpha_composite(H.crop((r[0], r[1], r[0]+r[2], r[1]+r[3])), (r[4]-x0, r[5]-y0))      # encima, igual que lo pinta el juego
        return im.crop((0, 0, im.width, b[3]+m)), r[4]-x0, r[5]-y0
    N = Image.new("RGBA", H.size); K = list(C.values())
    with ProcessPoolExecutor(2) as e:
        A = [arma(r) for r in K]
        for r, (_, x, y), z in zip(K, A, e.map(_uno, [(a[0], px) for a in A], chunksize=4)): 
            z = np.array(z.crop((x, y, x+r[2], y+r[3]))); z[np.asarray(H.crop((r[0], r[1], r[0]+r[2], r[1]+r[3])))[..., 3] == 0] = 0; N.paste(Image.fromarray(z), (r[0], r[1]))      # lo que el pedazo dejaba ver, sigue igual
    N.save(d+"hoja.webp", method=4, quality=92); from partes_hd import parte; parte(quien, N); print(quien, len(K), "dibujos")
if __name__ == "__main__":
    for q in sys.argv[1:]: hoja(q)
