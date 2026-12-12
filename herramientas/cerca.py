"""Dibujos «de cerca» (fuera del juzgado: sala de espera, investigación), como en Phoenix: el personaje un 30 % más grande.
Se hacen desde los cuadros HD originales (assets/hd/atlas, el doble de resolución) achicados con buen filtro y color de
15 bits, así los píxeles salen parejos (agrandar el dibujo chico los deformaba). Cada cuadro ya queda en su lugar de la
pantalla de 256×192: centrado en el personaje y con la cabeza a la altura de ALTURA (más chico = más alto).
Escribe una hoja por personaje en assets/cerca/<quien>.png y el índice assets/cerca/atlas.js.
También hace los dibujos del JUICIO (defensa, fiscalía, estrado; juzgado nuevo como en Phoenix): mismo tamaño, centrados
en x=128 (el CSS los corre a su puesto) y con la cabeza en ALTURA_JUICIO; la cintura queda siempre bajo el borde del mueble.
Van en assets/juicio/<quien>.png + assets/juicio/atlas.js (JUICIO_ATLAS).
Los cuadros sin original HD (gestos y colapso de Llavín) se hacen desde el cuadro chico al doble (sin suavizar).
Uso: python3 herramientas/cerca.py [cerca|juicio|ambos]   (SOLO=fallas,telmo: solo esos, desde los cuadros grandes sueltos de hoja.py)
"""
import os, json, sys
from PIL import Image
import numpy as np

ESCALA = 1.3
# altura de la cabeza (y del borde de arriba del dibujo base en la pantalla de 256×192). Si el número no deja tapar
# el corte de la cintura con el borde de abajo, se baja lo justo. Bárbara es más alta que Chayo (pedido del dueño).
ALTURA = {"chayo": 40, "barbara": 12, "fiscal": 10, "ines": 20, "eduardo": 18, "testigo": 18,
          "malva": 30, "tadeo": 28, "aurelio": 30, "rocky": 32, "tomas": 40, "zoila": 42, "jueza": 50, "fallas": 22,
          "chispita": 30, "tito": 44, "plateado": 8, "toro": 8,
          "estrella": 30, "telmo": 8, "pio": 40, "atilio": 22, "rosa": 32, "fausto": 22}
# juicio: cabeza bien arriba (como Phoenix y Edgeworth). MESA = y del borde del mueble de cada personaje en su puesto
ALTURA_JUICIO = {"ines": 12, "fiscal": 10, "fallas": 12, "chayo": 22, "tadeo": 28, "chispita": 22}
MESA = {"ines": 160, "fiscal": 160, "fallas": 160, "chayo": 160, "chispita": 160, "tadeo": 168}   # Tadeo: sus cuadros de la carta suben; así no queda un hueco sobre el mesón del locutorio
MESA_ESTRADO = 159; ALTURA_ESTRADO = 20
# Justo en el juicio va dibujado 28 px más a la izquierda en su lienzo y el CSS lo devuelve a su lugar (style.css, «Justo en el juicio»):
# así el borde del lienzo coincide con el borde de la pantalla y el brazo al apuntar no se corta antes (herramientas/justo_brazo.py)
BOCA_ENTERA = {("ines", "pointTalk")}
CORRE_JUICIO = {"ines": 28}
ANCHO_MAX = 4096
CAMBIADOS = {"chayo": ["smug"], "fiscal": ["cross"]}
# boca de cada personaje en su dibujo chico (y, x), para que al hablar se mueva solo la boca
BOCA = {"aurelio": (64, 127), "barbara": (52, 128), "chayo": (81, 137), "eduardo": (51, 122), "ines": (61, 104), "jueza": (81, 130),
        "malva": (51, 129), "rocky": (48, 128), "tadeo": (54, 128), "testigo": (45, 120), "tomas": (64, 123), "zoila": (70, 129), "fallas": (56, 152),
        "chispita": (82, 130), "tito": (94, 137), "plateado": (47, 140), "toro": (60, 134),
        "estrella": (93, 129), "telmo": (78, 128), "pio": (87, 127), "atilio": (84, 128), "rosa": (95, 128), "fausto": (99, 135)}
# personajes hechos con herramientas/hoja.py (BOCA=entero): NO se les recorta la boca aquí; el recorte fijo dejaba la mandíbula quieta
HOJA_PY = {"fallas", "chispita", "tito", "plateado", "toro", "estrella", "telmo", "pio", "atilio", "rosa", "fausto"}
def contorno(a, vis):
    """Borde limpio como el de Justo (personajes de HOJA_PY): se saca el pixel del borde (restos del fondo verde,
    grisáceos y sueltos) y se dibuja un contorno de 1 pixel con el color de adentro oscurecido."""
    import cv2
    m = vis.astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((2, 2), np.uint8))      # quita pelitos sueltos
    dentro = cv2.erode(m, np.ones((3, 3), np.uint8)).astype(bool)
    borde = cv2.dilate(dentro.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool) & ~dentro
    col = a[..., :3].copy(); col[~dentro] = 0
    suma = cv2.blur(col.astype(np.float32), (3, 3)); n = cv2.blur(dentro.astype(np.float32), (3, 3))[..., None]
    vecino = suma / np.maximum(n, 1e-3)
    a = a.copy(); a[borde, :3] = (vecino[borde] * .28).astype(np.int32)
    return a, dentro | borde
MODO = sys.argv[1] if len(sys.argv) > 1 else "cerca"
if MODO == "ambos":
    import subprocess
    for m in ("cerca", "juicio"): subprocess.run([sys.executable, __file__, m], check=True)
    sys.exit()
CARPETA, VAR = ("assets/cerca", "CERCA_ATLAS") if MODO == "cerca" else ("assets/juicio", "JUICIO_ATLAS")
s = open("assets/hd/atlas.js").read(); HD = json.loads(s[s.index("{"):s.rindex("}") + 1])
os.makedirs(CARPETA, exist_ok=True)
indice = {}
SOLO = [q for q in os.environ.get("SOLO", "").split(",") if q]   # SOLO=fallas,telmo rehace solo esos (los demás quedan como estaban)
if SOLO:
    t = open(f"{CARPETA}/atlas.js").read(); indice = json.loads(t[t.index("{"):t.rindex("}") + 1])
    for q in SOLO: HD.setdefault(q, {})
for quien, cuadros in sorted(HD.items()):
    if SOLO and quien not in SOLO: continue
    base = Image.open(f"assets/personajes/{quien}/" + ("frente_base.png" if os.path.exists(f"assets/personajes/{quien}/frente_base.png") else "base.png")).convert("RGBA")
    bx0, top, bx1, bot = base.getbbox()
    cx = (bx0 + bx1) / 2                                     # se agranda alrededor del centro del personaje
    if MODO == "cerca":
        y_cab = max(ALTURA.get(quien, 20), round(192 - (bot - top) * ESCALA))   # el corte de la cintura nunca queda a la vista
        px = round(cx - cx * ESCALA)
    else:
        borde = MESA.get(quien, MESA_ESTRADO) + 3
        y_cab = max(ALTURA_JUICIO.get(quien, ALTURA_ESTRADO), round(borde - (bot - top) * ESCALA))
        px = round(128 - cx * ESCALA) - CORRE_JUICIO.get(quien, 0)   # centrado: el CSS lo pone en su puesto
    dy = y_cab - top * ESCALA
    hoja_src = Image.open(f"assets/hd/atlas/{quien}.png").convert("RGBA") if os.path.exists(f"assets/hd/atlas/{quien}.png") else None
    sueltos = f"assets/hd/personajes/{quien}/"                # cuadros grandes que deja herramientas/hoja.py (sin pasar por la hoja HD)
    W, H = round(256 * ESCALA), round(192 * ESCALA)
    lista = []
    todos = dict(cuadros)
    for f in sorted(os.listdir(f"assets/personajes/{quien}")):   # cuadros sin original HD: el chico al doble
        k = f[:-4]
        if f.endswith(".png") and k not in todos and k != "face": todos[k] = None
    for k, r in todos.items():
        if SOLO and os.environ.get("HD_EXTRA") and os.path.exists(os.environ["HD_EXTRA"] + f"/{k}.png"):   # cuadros grandes hechos aparte (penna4.py X2=1)
            grande = Image.open(os.environ["HD_EXTRA"] + f"/{k}.png").convert("RGBA")
        elif SOLO and quien in HOJA_PY and os.path.exists(sueltos + k + ".png"):
            grande = Image.open(sueltos + k + ".png").convert("RGBA")
        elif r:
            x, y, w, h, ox, oy = r
            grande = Image.new("RGBA", (512, 384)); grande.paste(hoja_src.crop((x, y, x + w, y + h)), (ox, oy))
        else:
            grande = Image.open(f"assets/personajes/{quien}/{k}.png").convert("RGBA").resize((512, 384), Image.NEAREST)
        a = np.array(grande.resize((W, H), Image.LANCZOS)).astype(np.int32)
        a = np.clip(a, 0, 255)
        vis = a[..., 3] > 140
        if quien in HOJA_PY: a, vis = contorno(a, vis)
        a[..., :3] &= 0xF8; a[..., 3] = np.where(vis, 255, 0); a[~vis] = 0
        sp = Image.fromarray(a.astype(np.uint8), "RGBA")
        pant = Image.new("RGBA", (256, 192))
        pant.alpha_composite(sp, (0, 0)) if False else pant.paste(sp, (px, round(dy)), sp)
        bb = pant.getbbox() or (0, 0, 1, 1)
        lista.append((k, pant.crop(bb), bb[0], bb[1]))
    # Al hablar solo se mueve la boca: los cuadros de boca abierta originales están redibujados enteros y el cuerpo
    # «saltaba». Se toma el cuadro de boca cerrada y se le pega solo la boca (la zona que más cambia, dentro de la cara).
    pant_de = {k: (im, ox, oy) for k, im, ox, oy in lista}
    def lleno(k):
        im, ox, oy = pant_de[k]; p = Image.new("RGBA", (256, 192)); p.paste(im, (ox, oy)); return np.array(p).astype(np.int32)
    for c in CAMBIADOS.get(quien, []):                         # pares dibujados al revés (boca abierta en el de boca cerrada)
        if c in pant_de and c + "Talk" in pant_de: pant_de[c], pant_de[c + "Talk"] = pant_de[c + "Talk"], pant_de[c]
    lista = [(k, im, ox, oy) for k, (im, ox, oy) in pant_de.items()]
    pares = {k: (k[:-4] if k.endswith("Talk") else {"talk": "base", "frente_talk": "frente_base"}.get(k)) for k in pant_de}
    def ref_boca(k):                                          # dónde está la boca en el dibujo chico (y, x)
        if quien == "fiscal": return (65, 130) if k.startswith("frente_") else (61, 136)
        return BOCA.get(quien, (60, 128))
    for t, c in pares.items():
        if quien in HOJA_PY: break                         # hechos con herramientas/hoja.py: el cuadro de boca abierta ya viene completo y calzado
        if not c or c not in pant_de: continue
        if (quien, t) in BOCA_ENTERA: continue                 # ya viene con la boca pegada a mano (justo_apunta2.py)
        A, B = lleno(c), lleno(t)
        ry, rx = ref_boca(c); ry, rx = round(dy + ry * ESCALA), round(px + rx * ESCALA)
        dif = np.abs(A - B).sum(2) > 90
        zona = np.zeros(dif.shape, bool); zona[max(0, ry - 22):ry + 23, max(0, rx - 22):rx + 23] = True
        ys, xs = np.where(dif & zona)
        if len(ys) < 4: continue
        my, mx = int(np.median(ys)), int(np.median(xs))
        caja = np.zeros(dif.shape, bool); caja[max(0, my - 10):my + 11, max(0, mx - 14):mx + 15] = True
        Cn = A.copy(); m = caja & (np.abs(A - B).sum(2) > 0); Cn[m] = B[m]
        im = Image.fromarray(Cn.astype(np.uint8), "RGBA"); bb = im.getbbox() or (0, 0, 1, 1)
        lista = [x for x in lista if x[0] != t] + [(t, im.crop(bb), bb[0], bb[1])]
    lista.sort(key=lambda c: -c[1].height)
    x = y = alto = 0; pos = {}
    for k, im, ox, oy in lista:
        if x + im.width > ANCHO_MAX: x = 0; y += alto + 1; alto = 0
        pos[k] = (x, y, im.width, im.height, ox, oy); x += im.width + 1; alto = max(alto, im.height)
    hoja = Image.new("RGBA", (max(p[0] + p[2] for p in pos.values()), max(p[1] + p[3] for p in pos.values())))
    for k, im, ox, oy in lista: hoja.paste(im, pos[k][:2])
    hoja.save(f"{CARPETA}/{quien}.png", optimize=True)
    indice[quien] = pos
    print(quien, len(pos), "cuadros, cabeza en y =", y_cab, hoja.size)
with open(f"{CARPETA}/atlas.js", "w") as f:
    f.write(f"/* Generado por herramientas/cerca.py {MODO}: dibujos grandes, uno por cuadro.\n"
            "   [x, y, ancho, alto, x_en_pantalla, y_en_pantalla] — la pantalla mide 256×192. */\n")
    f.write(f"const {VAR} = " + json.dumps(dict(sorted(indice.items())), separators=(",", ":")) + ";\n")
