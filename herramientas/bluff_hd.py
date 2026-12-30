"""Inspector Bluff: sus 42 dibujos chicos (512x384) ya agrandados x4 (agranda.py) -> arte-original-hd/bluff/dibujos/*.webp (1440x1080) y hoja del juego.
Uso: python3 herramientas/bluff_hd.py <carpeta de los x4> <carpeta de trabajo>      (sin los x4: «-» = usa los .webp ya hechos)
Se le empareja la piel (venía más amarilla) y el blanco (frío, como el del resto), se ablandan las sombras de la chaqueta y se dibujan de nuevo los ojos (bluff_ojos.py). Los tiempos son los de sus clips; gestos.json dice qué parte es cada cosa."""
import sys, os, glob, shutil, subprocess
import numpy as np, scipy.ndimage as nd
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from bluff_ojos import ojos, dientes
A = "arte-original-hd/bluff/"; X, T = sys.argv[1:3]
def uno(f):
    im = Image.open(f).convert("RGBA"); v = np.array(im).astype(np.float32); c = v[..., :3]; n = os.path.basename(f)[:3]
    ojos(c, lambda q: np.asarray(Image.open(f.replace(n + ".png", q + ".png")).convert("RGB")), n)      # antes que nada: los ojos, dibujados de nuevo
    if n not in ("033", "034"): dientes(c)
    L = c @ np.array((.3, .59, .11), np.float32); r, b = c[..., 0], c[..., 2]
    # piel: por claridad, a los mismos tonos del resto (sus sombras venían muy naranjas). El sombrero es más oscuro y la chaqueta más amarilla: no se tocan
    st = (r - b) / np.maximum(r, 1); to = (r - c[..., 1]) / np.maximum(r - b, 1); p = (v[..., 3] > 0) & (r > 165) & (to > .5) & (to < .82) & (st < .61 + (to - .5) * .8) & (st > np.where(r > 215, .27, .42))
    if n in ("014", "015", "038", "039", "040", "041"):                                      # el sobre es casi del color de la piel: se aparta y se deja apenas más amarillo
        so = nd.gaussian_filter(((r > 200) & (st > .3) & (st < .56) & (to > .3) & (to < .51)).astype(np.float32), 7) > .5; so = nd.binary_dilation(nd.binary_opening(so, iterations=8), iterations=8); p &= ~so; c[..., 1] += 7 * nd.gaussian_filter((so & (r > 150)).astype(np.float32), 1)
    p = nd.gaussian_filter(nd.binary_opening(p, iterations=2).astype(np.float32), 1)[..., None]
    T = ((92, (176, 104, 70)), (126, (234, 160, 115)), (197, (254, 195, 153)), (235, (255, 228, 200))); c[:] = c * (1 - p) + np.dstack([np.interp(L, [t for t, _ in T], [t[i] for _, t in T]) for i in range(3)]) * p
    w = nd.gaussian_filter(((c.max(-1) - c.min(-1) < 22) & (c.min(-1) > 200)).astype(np.float32), 1)[..., None]; c *= 1 + w * (np.array((.985, .985, 1.035), np.float32) - 1)
    # chaqueta: fuera la rayita fina que bordea cada sombra (las líneas de verdad son más gruesas) y el paso de luz a sombra, suave como en la ropa del resto
    tono = lambda c: (v[..., 3] > 200) & (c[..., 0] - c[..., 2] > .66 * c[..., 0]) & (c[..., 0] > 95)
    ce = np.dstack([nd.grey_closing(c[..., i], size=(7, 7)) for i in range(3)]); tinta = (c @ np.array((.3, .59, .11), np.float32) < 34) & (v[..., 3] > 200); l, n = nd.label(tinta); q = np.bincount(l.ravel()) > 160; q[0] = False; z = nd.binary_opening(tono(ce), iterations=3) & ~nd.binary_dilation(q[l], iterations=4); z = nd.gaussian_filter(z.astype(np.float32), .8)[..., None]; c[:] = c * (1 - z) + ce * z
    t = nd.binary_opening(tono(c), iterations=1); d = np.maximum(nd.gaussian_filter(t.astype(np.float32), 2.6), 1e-3); sua = np.dstack([nd.gaussian_filter(np.where(t, c[..., i], 0), 2.6) / d for i in range(3)])
    m = nd.gaussian_filter(nd.binary_erosion(t, iterations=1).astype(np.float32), 1)[..., None]; c[:] = c * (1 - m) + sua * m
    v[v[..., 3] < 40] = 0; l, n = nd.label(v[..., 3] > 0); k = np.bincount(l.ravel()); v[k[l] < 500] = 0      # velo y motas del agrandado
    v = v.clip(0, 255); v[..., :3] *= v[..., 3:] / 255; ch = [np.asarray(Image.fromarray(v[..., i]).resize((1440, 1080), Image.LANCZOS)) for i in range(4)]; a = np.clip(ch[3], 0, 255)
    o = Image.fromarray(np.dstack([np.clip(q * 255 / np.maximum(a, 1), 0, 255) for q in ch[:3]] + [a]).round().astype(np.uint8)); o.save(A + "dibujos/" + os.path.basename(f)[:-4] + ".webp", quality=95, method=4)
if __name__ == "__main__":
    os.makedirs(A + "dibujos", exist_ok=True); os.makedirs(T + "/frames", exist_ok=True)
    if X != "-":
        with ProcessPoolExecutor(3) as e: list(e.map(uno, sorted(glob.glob(X + "/*.png"))))
    for f in glob.glob(A + "dibujos/*.webp"): Image.open(f).convert("RGBA").save(f"{T}/frames/{os.path.basename(f)[:-5]}.png", compress_level=1)
    shutil.copytree(A + "02_ANIMACIONES_CORREGIDAS/clips", T + "/clips", dirs_exist_ok=True)
    subprocess.run([sys.executable, "herramientas/personaje_hd.py", T, A + "gestos.json", "bluff"], check=True)
