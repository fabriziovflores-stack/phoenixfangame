"""La piel de todos queda del mismo tono que la de Cross (254,195,153). La usan warren_hd.py (la traía rosada) y entrega_hd.py (la del juez venía anaranjada)."""
import numpy as np
from PIL import Image
import scipy.ndimage as nd
def empareja(im, luz):                                   # luz = el tono iluminado que trae el dibujo; sombras y brillos cambian en la misma proporción
    v = np.asarray(im).astype(np.float32).copy(); r, g, b = v[..., 0], v[..., 1], v[..., 2]; s = (r-b)/np.maximum(r, 1); t = (r-g)/np.maximum(r-b, 1)
    m = (v[..., 3] > 0) & (r > 70) & (s > .17) & (s < .57) & (t > .5) & (t < .82); m = nd.gaussian_filter(nd.binary_opening(m, iterations=2).astype(np.float32), 1.2)[..., None]
    v[..., :3] *= 1+m*(np.array((254, 195, 153), np.float32)/np.array(luz, np.float32)-1); return Image.fromarray(v.clip(0, 255).round().astype(np.uint8))
