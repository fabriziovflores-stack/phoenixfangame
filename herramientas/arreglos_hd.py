"""Arreglos puntuales de los dibujos ya terminados de un personaje HD (después de la luz y el contorno), sin tocar los originales.
herramientas/arreglos/<hoja>.py:
  def despues(im, id): ...; return im      im = el dibujo entero (RGBA; una boca o un parpadeo llega ya puesto sobre su dibujo madre); id = texto, como en indice.js
  GESTOS = {"nombre": {...}}               (opcional) gestos nuevos o cambiados, con dibujos que ya existen, en el formato de indice.js
Las coordenadas son las de "saca": el dibujo con 200 píxeles de aire a la izquierda y arriba. Devolver el mismo im si no hay nada que arreglar.
personaje_hd.py lo aplica solo al armar la hoja. Suelto:
  python3 herramientas/arreglos_hd.py <hoja> saca <id> <salida.png> [--de carpeta]      un dibujo entero, para mirarlo
  python3 herramientas/arreglos_hd.py <hoja> aplica --de <carpeta con la hoja sin arreglar>      vuelve a armar la hoja y las láminas (segundos)
  python3 herramientas/arreglos_hd.py <hoja> suma      agrega los dibujos de nuevos() y los GESTOS a la hoja ya terminada"""
import sys, os, json, importlib.util
import numpy as np
from PIL import Image
AIRE = 200
def lee(d):
    t = open(d + "/indice.js").read(); a = t.index("]=") + 2; return t[:a], json.loads(t[a:t.rindex(";")])
def entero(hoja, C, i):
    r = C[i]; W = max(q[4] + q[2] for q in C.values()) + 2 * AIRE; H = max(q[5] + q[3] for q in C.values()) + 2 * AIRE; im = Image.new("RGBA", (W, H))
    for q in ([C[str(r[6])]] if len(r) > 6 else []) + [r]: im.alpha_composite(hoja.crop((q[0], q[1], q[0] + q[2], q[1] + q[3])), (q[4] + AIRE, q[5] + AIRE))
    return im
def suma(m, hoja, P):
    """dibujos que no venían, hechos con pedazos de otros: nuevos(trae) -> {id: (madre, dibujo entero)}; se guarda solo lo que cambia, al pie de la hoja"""
    C = P["cuadros"]
    for i, (madre, o) in m.nuevos(lambda k: entero(hoja, C, k)).items():
        a, b = np.asarray(entero(hoja, C, madre)), np.asarray(o); d = np.argwhere((a != b).any(-1)); (y0, x0), (y1, x1) = d.min(0), d.max(0) + 1
        if i in C: x, y = C[i][:2]; assert C[i][2:4] == [int(x1 - x0), int(y1 - y0)], "cambió de tamaño: rehacer la hoja"
        else: x, y = 0, hoja.height + 2; h = Image.new("RGBA", (hoja.width, y + int(y1 - y0))); h.paste(hoja, (0, 0)); hoja = h
        hoja.paste(o.crop((int(x0), int(y0), int(x1), int(y1))), (x, y)); C[i] = [x, y, int(x1 - x0), int(y1 - y0), int(x0) - AIRE, int(y0) - AIRE, madre]
    return hoja
def arregla(quien, hoja, P):
    f = os.path.join(os.path.dirname(os.path.abspath(__file__)), "arreglos", quien + ".py")
    if not os.path.exists(f): return hoja
    e = importlib.util.spec_from_file_location("arreglo", f); m = importlib.util.module_from_spec(e); e.loader.exec_module(m); C = P["cuadros"]; nueva = hoja.copy(); n = 0
    for i, r in C.items():
        if not hasattr(m, "despues"): break
        im = entero(hoja, C, i); o = m.despues(im.copy(), i); z = np.s_[r[5] + AIRE:r[5] + AIRE + r[3], r[4] + AIRE:r[4] + AIRE + r[2]]; a, b = np.asarray(im)[z], np.asarray(o)[z]; d = (a != b).any(-1)
        if not d.any(): continue
        q = (r[0], r[1], r[0] + r[2], r[1] + r[3]); v = np.array(hoja.crop(q)); v[d] = b[d]; nueva.paste(Image.fromarray(v), q[:2]); n += 1
    if hasattr(m, "nuevos"): nueva = suma(m, nueva, P)
    P["gestos"].update(getattr(m, "GESTOS", {})); print(quien, "dibujos arreglados:", n); return nueva
if __name__ == "__main__":
    A = sys.argv[1:]; de = A.pop(A.index("--de") + 1) if "--de" in A else None; A = [x for x in A if x != "--de"]; quien = A[0]; d = f"assets-hd/personajes/{quien}"; src = de or d
    t, P = lee(src); hoja = Image.open(src + "/hoja.webp").convert("RGBA")
    if A[1] == "suma":      # agrega a la hoja ya terminada los dibujos y gestos nuevos del archivo de arreglos
        e = importlib.util.spec_from_file_location("arreglo", f"herramientas/arreglos/{quien}.py"); m = importlib.util.module_from_spec(e); e.loader.exec_module(m); hoja = suma(m, hoja, P); P["gestos"].update(getattr(m, "GESTOS", {}))
        hoja.save(d + "/hoja.webp", method=4, quality=95); P.pop("pag", None); open(d + "/indice.js", "w").write(t + json.dumps(P, separators=(",", ":")) + ";\n"); from partes_hd import parte; parte(quien, hoja)
    elif A[1] == "saca": entero(hoja, P["cuadros"], A[2]).save(A[3])
    else:
        if not de: sys.exit("falta --de <carpeta con la hoja sin arreglar>: aplicarlo dos veces sobre la misma hoja la estropea")
        hoja = arregla(quien, hoja, P); hoja.save(d + "/hoja.webp", method=4, quality=95); P.pop("pag", None); open(d + "/indice.js", "w").write(t + json.dumps(P, separators=(",", ":")) + ";\n")
        from partes_hd import parte; parte(quien, hoja)
