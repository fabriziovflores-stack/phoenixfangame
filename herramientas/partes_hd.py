"""Reparte la hoja de cada personaje en láminas chicas por gesto -> assets-hd/personajes/<quien>/partes/N.webp + "pag" en indice.js.
La hoja entera (4096x13000) congelaba el juego cada vez que salía un personaje; el juego carga solo las láminas de los gestos que vienen.
hoja.webp queda para las herramientas. personaje_hd.py lo llama solo; a mano: python3 herramientas/partes_hd.py <quien> [<quien>…]"""
import sys, os, json, glob
from PIL import Image
W, TOPE = 2048, 4.2e6          # ancho y tamaño máximo de una lámina, en píxeles
def familias(P):
    """gestos en orden -> dibujos que usa cada uno (con los dibujos enteros que van debajo de los pedazos)"""
    C = P["cuadros"]
    for g in P["gestos"].values():
        ids = [str(x[0]) for k in ("base", "final") if k in g for x in [g[k]]] + [str(x[0]) for k in ("entrada", "habla", "parpadeo", "quieto", "salida") for x in g.get(k, [])] + [str(v) for v in g.get("ojos", {}).values()]
        ids += [str(C[i][6]) for i in ids if len(C[i]) > 6]
        yield list(dict.fromkeys(ids))
def parte(quien, hoja=None):
    d = f"assets-hd/personajes/{quien}"; t = open(d + "/indice.js").read(); a = t.index("]=") + 2; P = json.loads(t[a:t.rindex(";")]); C = P["cuadros"]
    hoja = hoja or Image.open(d + "/hoja.webp").convert("RGBA"); hechos = set(); lam = [[]]; area = 0
    for ids in list(familias(P)) + [list(C)]:
        n = [i for i in ids if i not in hechos]; s = sum((C[i][2] + 2) * (C[i][3] + 2) for i in n)
        if lam[-1] and area + s > TOPE: lam.append([]); area = 0
        for i in n:
            q = (C[i][2] + 2) * (C[i][3] + 2)
            if lam[-1] and area + q > TOPE * 1.3: lam.append([]); area = 0
            lam[-1].append(i); area += q; hechos.add(i)
    lam = [l for l in lam if l]; os.makedirs(d + "/partes", exist_ok=True); [os.remove(f) for f in glob.glob(d + "/partes/*.webp")]; pag = {}
    for n, l in enumerate(lam):
        x = y = fila = 0
        for i in sorted(l, key=lambda i: -C[i][3]):
            w, h = C[i][2:4]
            if x + w > W: x = 0; y += fila + 2; fila = 0
            pag[i] = [n, x, y]; x += w + 2; fila = max(fila, h)
        im = Image.new("RGBA", (W, y + fila))
        for i in l: r = C[i]; im.paste(hoja.crop((r[0], r[1], r[0] + r[2], r[1] + r[3])), tuple(pag[i][1:]))
        im.save(f"{d}/partes/{n}.webp", quality=95, method=4)
    P["pag"] = pag; P["partes"] = len(lam); open(d + "/indice.js", "w").write(t[:a] + json.dumps(P, separators=(",", ":")) + ";\n")
    print(quien, len(lam), "láminas", sum(os.path.getsize(f) for f in glob.glob(d + "/partes/*")) // 1024, "KB")
if __name__ == "__main__":
    for q in sys.argv[1:]: parte(q)
