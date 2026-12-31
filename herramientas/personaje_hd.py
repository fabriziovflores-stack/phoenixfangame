"""Personaje HD: frames/NNN.png (512x384) + clips/<gesto>.json (originales, en ticks de 60/s) + gestos.json (a mano)
-> assets-hd/personajes/<quien>/hoja.webp + indice.js
Uso: python3 herramientas/personaje_hd.py <carpeta con frames y clips> <gestos.json> <quien>

gestos.json dice qué parte del clip original es cada cosa (nada se adivina):
  entrada  movimiento al cambiar a este gesto, una vez; el texto espera a que termine ("junto": true = no espera)
  base     dibujo quieto      parpadeo  se ve cada tanto      quieto  secuencia que se repite callado (en vez de base)
  habla    bocas              salida/final  lo que hace al terminar de hablar y dónde queda      impacto  tick del golpe
  clip  de qué clip sale, si el gesto se llama distinto
"_lugar": [escala, x, y] = tamaño y puesto del personaje, para que todos tengan la cabeza igual y el corte no se vea
"_tribunal" = lo mismo, detrás de una mesa del tribunal
"_res" = píxeles del dibujo por cada píxel de un lienzo de 512x384 (los de 1440x1080: 2.8125)
"frente_x" y "tribunal_x" = el mismo gesto x en dos vistas: el motor usa la de tribunal detrás de una mesa y la de frente en lo demás
"_tono" = {"color": [r,g,b], "borde": n}: cambia el naranja de la ropa por ese color y le quita n px al contorno de afuera (sin tocar los originales)
"_rellena" = en esos dibujos el cuerpo sigue hacia abajo hasta esa altura (queda tras la mesa: tapa el hueco del corte)
"_espera" = [primera, siguientes…] ticks con los ojos abiertos entre parpadeo y parpadeo, tomados de su clip de reposo
"parpadeo" con "final" = parpadea en el dibujo final (ya calló), no en el base
"_listo": true = los dibujos ya traen la luz y la sombra comunes (Remi): no se las vuelve a poner
"#0-3" = cuadros 0 a 3 del clip original con sus tiempos; "2:7 0:5" = dibujo 2 por 7 ticks, luego el 0 por 5."""
import sys, os, glob, json
from PIL import Image
SRC, GES, QUIEN = sys.argv[1:4]
OUT = f"assets-hd/personajes/{QUIEN}"; os.makedirs(OUT, exist_ok=True)
num = lambda t: int(t) if t.isdigit() else t      # "012" o "Frente_12"
ident = lambda f: f["id"] if "id" in f else num(os.path.basename(f["archivo"])[:-4])
gestos = {}; usados = set(); todos = {num(os.path.basename(f)[:-4]) for f in glob.glob(SRC + "/frames/*.png")}
defs = json.load(open(GES)); lugar = defs.pop("_lugar", [1, 0, 0]); trib = defs.pop("_tribunal", lugar); res = defs.pop("_res", 1); ton = defs.pop("_tono", None); rel = defs.pop("_rellena", {"dibujos": []}); comparte = defs.pop("_comparte", False); espera = defs.pop("_espera", None); listo = defs.pop("_listo", False)
clips = {os.path.basename(c)[:-5].lower(): json.load(open(c)) for c in glob.glob(SRC + "/clips/*.json")}
print("clips sin gesto propio:", sorted(set(clips) - {d.get("clip", g) for g, d in defs.items()}) or "ninguno")
for g, d in defs.items():
    c = clips[d.get("clip", g)]; fr = [[ident(f), f["ticks"], f.get("dx", 0)] for f in c["frames"]]
    dxs = {}
    for i, _, x in fr: dxs[i] = x
    def sec(t):
        out = []
        for p in (t or "").split():
            if p[0] == "#": a, b = map(int, p[1:].split("-")); out += [list(x) for x in fr[a:b + 1]]
            else: i, n = p.split(":"); i = num(i); n = float(n); n = int(n) if n == int(n) else n; out.append([i, n, dxs.get(i, 0)])
        return out
    r = {k: sec(d.get(k)) for k in ("entrada", "quieto", "parpadeo", "habla", "salida")}
    r["base"] = [d["base"], 1, dxs[d["base"]] if d["base"] in dxs else 0]
    if "final" in d: r["final"] = [d["final"], 1, dxs.get(d["final"], 0)]
    for k in ("impacto", "junto"):
        if k in d: r[k] = d[k]
    r["off"] = c.get("offset", [0, 0])
    ids = {x[0] for k in ("entrada", "quieto", "parpadeo", "habla", "salida") for x in r[k]} | {r["base"][0]} | ({r["final"][0]} if "final" in r else set())
    usados |= ids
    print(f"{g:14} entrada {sum(x[1] for x in r['entrada'])*1000//60:5} ms  off {r['off']}  dx {sorted({x[2] for x in fr})}")
    gestos[g] = {k: v for k, v in r.items() if v != []}
# posición propia de cada dibujo (manifest "stage.registration"): sin esto el cuerpo salta de lado entre cuadros
man = SRC + "/manifest_original.json"; reg = (json.load(open(man)).get("stage", {}).get("registration", []) if os.path.exists(man) else [])
def corre(i):
    if reg and isinstance(i, int) and i >= len(reg): i %= 100          # 2NN y 3NN = la pose NN con los ojos cerrados (cross_parpadeo.py)
    return (round((reg[i]["x"] - reg[0]["x"]) * res + 256 * res - centro), round(reg[i]["y"] * res)) if reg else (0, 0)
if reg: b0 = Image.open(f"{SRC}/frames/000.png").getbbox(); centro = (b0[0] + b0[2]) // 2
def tono(im):
    import numpy as np
    from scipy.ndimage import label
    from PIL import ImageFilter
    v = np.asarray(im)[..., :3].astype(np.float32) / 255; r, g, b = v[..., 0], v[..., 1], v[..., 2]
    mx, c = v.max(2), v.max(2) - v.min(2); sat = c / np.maximum(mx, 1e-3)
    hue = np.where((mx == r) & (c > .02), 60 * (g - b) / np.maximum(c, 1e-3), 999)
    rampa = lambda t: np.clip(t, 0, 1)
    m = rampa((sat - .6) / .1) * rampa((hue - 5) / 4) * rampa((25.5 - hue) / 3) * rampa((mx - .16) / .1)
    et, _ = label(m > .05); q = et.ravel(); area = np.maximum(np.bincount(q), 1)     # por trozos: la sombra de la piel es más amarilla que la tela
    m *= (np.bincount(q, np.where(hue.ravel() < 360, hue.ravel(), 0)) / area < 20.9)[et]
    nuevo = np.array(ton["color"]) / 255 * (mx / .88)[..., None] ** .9
    o = Image.fromarray(((v * (1 - m[..., None]) + nuevo * m[..., None]).clip(0, 1) * 255).astype(np.uint8)); al = im.getchannel("A"); n = ton["borde"]
    fino = al.filter(ImageFilter.MinFilter(2 * n + 1)).filter(ImageFilter.GaussianBlur(.8)); o.putalpha(Image.fromarray(np.minimum(np.asarray(al), np.asarray(fino)))); return o
def rellena(im):
    px = im.load(); y1 = min(round(rel["hasta"] * res), im.height - 1); n = round(5 * res)      # medidas dadas para un dibujo de 512x384
    for x in range(*(round(t * res) for t in rel["x"])):
        y = next((y for y in range(y1, 0, -1) if px[x, y][3] > 200), 0)
        if y > y1 - 40 * res and y < y1:                   # el corte del cuerpo, no las manos ni el aire
            c = px[x, y - n]
            for k in range(y - n + 1, y1 + 1): px[x, k] = c
    return im
# variantes de un mismo dibujo (x_c quieto, x_m/_a bocas, x_p parpadeo): se guarda x_c entero y de las otras solo el pedazo que cambia
madre = lambda i: i.rsplit("_", 1)[0] + "_c"
es_var = lambda i: isinstance(i, str) and len(i.rsplit("_", 1)[-1]) <= 2 and i[-2:] != "_c" and os.path.exists(f"{SRC}/frames/{madre(i)}.png")
# si hay bocas con los ojos cerrados (_p, _pm, _pa), el gesto puede parpadear mientras habla: ojos = {dibujo: el mismo con los ojos cerrados}
for g in gestos.values():
    usa = {x[0] for x in g.get("habla", [])} | {g["base"][0]}
    if any(not isinstance(i, str) or "_" not in i or i.rsplit("_", 1)[1][0] == "p" for i in usa): continue
    pares = {i: i.rsplit("_", 1)[0] + "_p" + i.rsplit("_", 1)[1].replace("c", "") for i in usa}
    if all(os.path.exists(f"{SRC}/frames/{p}.png") for p in pares.values()): g["ojos"] = pares; usados |= set(pares.values())
carga_ = {}
def carga(i):
    if i not in carga_:
        im = Image.open(f"{SRC}/frames/{i if isinstance(i, str) else format(i, '03d')}.png").convert("RGBA"); im = rellena(im) if i in rel["dibujos"] else im; carga_[i] = tono(im) if ton else im
    return carga_[i]
# "_comparte": true = si un dibujo es casi igual a otro (misma pose, otra boca o una gota), se guarda solo lo que cambia
pega = {}
if comparte:
    import numpy as np
    enteros = []; visto = lambda a: np.concatenate([a[..., :3]*(a[..., 3:]/255), a[..., 3:]], -1).astype(int)      # lo transparente no cuenta
    ch = {i: visto(np.asarray(carga(i).resize((512, 384), Image.BOX))) for i in sorted(usados)}
    for i in sorted(usados):
        for j in enteros:
            if corre(i) != corre(j): continue
            ys, xs = np.where(np.abs(ch[i] - ch[j]).max(-1) > 14); yy, xx = np.where(ch[i][..., 3] > 0)
            if not len(ys): pega[i] = j; break
            z = np.s_[ys.min():ys.max()+1, xs.min():xs.max()+1]
            if (np.ptp(ys)+1)*(np.ptp(xs)+1) < .4*np.ptp(yy)*np.ptp(xx) and not (ch[j][z][..., 3] > ch[i][z][..., 3] + 40).any(): pega[i] = j; break
        else: enteros.append(i)
    print(len(enteros), "enteros y", len(pega), "pedazos")
    madre_, var_ = madre, es_var; madre = lambda i: pega.get(i) if i in pega else madre_(i); es_var = lambda i: i in pega or var_(i)
usados |= {madre(i) for i in list(usados) if es_var(i)}
from sombras_hd import varios      # la luz y la sombra comunes a todos (sombras_hd.py)
if not listo: carga_.update(varios({i: carga(i) for i in sorted(usados, key=str)}, QUIEN, {i: madre(i) for i in usados if es_var(i)}))
from contorno_hd import fino      # el contorno de afuera, fino y del color de cada uno (contorno_hd.py)
carga_.update({i: fino(carga(i), 1 / (2.8125 * lugar[0] / res)) for i in sorted(usados, key=str)})
def parche(i, im):
    from PIL import ImageChops
    b = carga(madre(i)); d = ImageChops.difference(im, b); d = max_canal(d).point(lambda v: 255 if v > 24 else 0).getbbox() or (0, 0, 1, 1)
    return (max(d[0] - 4, 0), max(d[1] - 4, 0), min(d[2] + 4, im.width), min(d[3] + 4, im.height))
def max_canal(d):
    from PIL import ImageChops
    r, g, b, a = d.split(); return ImageChops.lighter(ImageChops.lighter(r, g), ImageChops.lighter(b, a))
W = 4096; x = y = fila = 0; rect = {}; img = {}; caja = {}
for i in sorted(usados):
    im = carga(i); b = parche(i, im) if es_var(i) else im.getbbox(); img[i] = im.crop(b); caja[i] = b
for i in (sorted(usados, key=lambda i: (-img[i].height, str(i))) if comparte else sorted(usados)):      # de alto a bajo: la hoja queda más chica
    w, h = img[i].size; b = caja[i]
    if x + w > W: x = 0; y += fila + 2; fila = 0
    rect[i] = [x, y, w, h, b[0] + corre(i)[0], b[1] + corre(i)[1]] + ([madre(i)] if es_var(i) else []); x += w + 2; fila = max(fila, h)
hoja = Image.new("RGBA", (W, y + fila))
for i, im in img.items(): hoja.paste(im, tuple(rect[i][:2]))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from arreglos_hd import arregla; Q = {"cuadros": {str(k): v for k, v in rect.items()}, "gestos": gestos}; hoja = arregla(QUIEN, hoja, Q)      # arreglos puntuales (herramientas/arreglos/<hoja>.py)
hoja.save(f"{OUT}/hoja.webp", method=4, **({"lossless": True} if res == 1 else {"quality": 92}))
open(f"{OUT}/indice.js", "w").write("/* Generado por herramientas/personaje_hd.py */\nPERSONAJES_HD[" + json.dumps(QUIEN) + "]="
    + json.dumps({"lugar": lugar, "tribunal": trib, "res": res, **({"espera": espera} if espera else {}), "cuadros": rect, "gestos": gestos}, separators=(",", ":")) + ";\n")
print(len(usados), "dibujos; sin usar:", sorted(todos - usados, key=str) or "ninguno")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from partes_hd import parte; parte(QUIEN, hoja)      # láminas por gesto: las que carga el juego
