"""Blunder y Juez HD (entregas del dueño del 28 de diciembre de 2026: dibujos de 1440x1080 + clips.json en milisegundos)
-> arte-original-hd/<carpeta>/listo/ (no se sube a git) y gestos.json, con los nombres y tiempos que pide personaje_hd.py
Uso: python3 herramientas/entrega_hd.py blunder && python3 herramientas/personaje_hd.py arte-original-hd/blunder/listo arte-original-hd/blunder/gestos.json fiscal-tutorial
     python3 herramientas/entrega_hd.py juez-v2 && python3 herramientas/personaje_hd.py arte-original-hd/juez-v2/listo arte-original-hd/juez-v2/gestos.json juez
Aquí los tiempos van en ms, tal como los mandó el dueño (tabla G); los nombres son los de sus dibujos. De las caras quietas se guarda el dibujo
entero y de las demás solo el pedazo que cambia: X_c quieto, X_<letra> otra boca, X_p ojos cerrados, X_p<letra> esa boca con los ojos cerrados."""
import sys, os, re, json, glob
from PIL import Image
Q = sys.argv[1]; A = f"arte-original-hd/{Q}/"; L = A + "listo/"; abre = lambda n: Image.open(f"{A}dibujos/{n}.webp").convert("RGBA")
os.makedirs(L + "frames", exist_ok=True); os.makedirs(L + "clips", exist_ok=True)
for f in glob.glob(L + "*/*"): os.remove(f)
q = json.load(open(A + "clips.json")); clips = {re.sub(r"^\d+_", "", k).lower(): v for k, v in q.get("clips", q).items()}
if Q == "blunder":
    from blunder_bocas import arregla                       # bocas y párpados arreglados
    im = {os.path.basename(f)[:-5]: None for f in glob.glob(A + "dibujos/*")}; im = {n: abre(n) for n in im}; im.update(arregla(abre))
    def nombre(n):
        if n in ("G1", "G2", "H1", "H2", "I1", "I2"): return n + "_c"      # se mueve el cuerpo entero
        s = n[1:]; return n[0] + "_" + ("c" if not s else "p" if s == "x" else ("p" if s[0] == "x" else "") + {"c": "d"}.get(s[-1], s[-1]))
    ALEGATO = "Aa:80 Ab:120 Aa:80 A:100 Ab:120 A:230 Aa:120 Ab:80 Aa:120 A:80 Ab:220"; LECCION = "Ba:80 Bb:120 Ba:80 B:140 Bb:100 B:200 Ba:120 Bb:80 Ba:150 Bb:100"
    REPLICA = "Ma:80 Mb:120 Ma:80 M:200 Mb:150 Ma:100 Mb:90"
    G = {"_lugar": [1.08, 50, 0], "_tribunal": [1.0, 50, 0], "_espera": [55.2, 73.2, 82.2],
     "reposo": dict(clip="reposo", base="A", parpadeo="Ax:80", habla=ALEGATO), "alegato": dict(clip="alegato_inicial", base="A", parpadeo="Ax:80", habla=ALEGATO),
     "suficiencia": dict(entrada="#0-1", base="A", parpadeo="Ax:110", habla="Aa:320 Ac:130 Aa:100 A:100"),
     "seriedad": dict(base="M", parpadeo="Mx:90", habla=REPLICA), "replica": dict(base="M", parpadeo="Mx:100", habla=REPLICA),
     "indice": dict(clip="levanta_el_indice", entrada="#0-1", base="B", parpadeo="Bx:100", habla=LECCION), "leccion": dict(base="B", parpadeo="Bx:60", habla=LECCION),
     "carcajada": dict(entrada="#0-1", base="C", habla="Cc:180 C:100 Cc:150 C:100 Cc:150 C:280 Cc:120 C:180", salida="#11-11", final="B", parpadeo="Bx:100"),
     "brazos": dict(clip="brazos_cruzados", base="D", parpadeo="Dx:100", habla="Da:100 Db:110 Da:70 D:150 Db:100"),
     "pelo": dict(clip="se_alisa_el_pelo", entrada="#0-1", base="E", habla="Ea:130 E:120 Ea:150 E:430", salida="#7-7", final="D", parpadeo="Dx:100"),
     "protesto": dict(entrada="#0-1", base="Ke", parpadeo="Kxe:80", habla="K:50 Kc:250 Ka:100 K:150 Kc:350", impacto=350),
     "sorpresa": dict(entrada="#0-1", base="F", habla="Fc:150 F:260", impacto=370),
     "retroceso": dict(entrada="#0-5", base="Gs", habla="Gb:180 Gs:100 Gb:240 Gs:200", impacto=170),
     "sudor": dict(clip="sudor_frio", entrada="#0-0", base="Gs", quieto="#1-6", habla="Gb:180 Gs:100 Gb:240 Gs:200"),
     "corbata": dict(clip="se_afloja_la_corbata", entrada="#0-9", base="H", parpadeo="Hx:150", habla="Hb:150 H:260"),
     "ultimo_intento": dict(entrada="#0-1", base="Le", habla="L:100 La:200 Lc:80 L:150 La:180 Lc:140", impacto=270),
     "derrota": dict(entrada="#0-3", base="I2"), "recuperacion": dict(entrada="#0-9", base="A", parpadeo="Ax:100", habla=ALEGATO)}
else:
    im = {os.path.basename(f)[:-5]: abre(os.path.basename(f)[:-5]) for f in glob.glob(A + "dibujos/*")}
    def nombre(n):
        c, i = n[:-1], int(n[-1]); ojos = c.endswith("cerrado") or c in ("alegre", "triste")
        c = {"cerrado": "normal", "alegre": "sonrisa", "triste": "preocupado"}.get(c, c.replace("_cerrado", "")); return c + "_" + (("p", "pm", "pa") if ojos else ("c", "m", "a"))[i]
    H = lambda c: f"{c}1:80 {c}2:100 {c}1:80 {c}0:140 {c}1:80 {c}2:200 {c}1:70 {c}0:110"      # su clip «Habla», con cada cara
    PREG = "piensa1:100 piensa2:100 piensa1:60 piensa0:100 piensa2:170 piensa1:80 piensa0:140 piensa1:80"; ORDEN = "golpe2:200 golpe1:80 golpe0:180 golpe1:90 golpe2:150 golpe1:100 golpe0:330"
    N = dict(base="normal0", parpadeo="cerrado0:80", habla=H("normal"))
    G = {"_lugar": [0.773, 0, 10.5], "_espera": [61.2, 130.2],
     "reposo": dict(clip="habla", **N), "asentimiento": dict(entrada="#0-3", **N), "negacion": dict(entrada="#0-11", **N),
     "derecha": dict(clip="mira_a_la_derecha", entrada="#0-2", base="derecha0", parpadeo="derecha_cerrado0:80", habla=H("derecha")),
     "izquierda": dict(clip="mira_a_la_izquierda", entrada="#0-2", base="izquierda0", parpadeo="izquierda_cerrado0:80", habla=H("izquierda")),
     "pensativo": dict(entrada="#0-1", base="piensa0", parpadeo="piensa_cerrado0:150", habla=PREG), "pregunta": dict(base="piensa0", parpadeo="piensa_cerrado0:100", habla=PREG),
     "sorpresa": dict(entrada="#0-1", base="asombro1", parpadeo="asombro_cerrado1:120", habla="asombro1:380 asombro0:120 asombro1:350", impacto=330),
     "incredulidad": dict(base="asombro0", parpadeo="asombro_cerrado0:100", habla="asombro1:100 asombro2:130 asombro1:90 asombro0:330 asombro1:120 asombro0:80"),
     "preocupacion": dict(entrada="#0-1", base="preocupado0", parpadeo="triste0:80", habla=H("preocupado")),
     "comprension": dict(entrada="#0-1", base="sonrisa0", parpadeo="alegre0:70", habla="sonrisa1:80 sonrisa2:190 sonrisa1:80 sonrisa0:280"),
     "deliberacion": dict(entrada="#0-1", base="cerrado0", habla="cerrado1:100 cerrado2:100 cerrado1:80 cerrado0:170 cerrado1:100", final="normal0", parpadeo="cerrado0:80"),
     "carcajada": dict(entrada="#0-1", base="alegre0", habla="alegre1:120 alegre2:180 alegre1:100 alegre2:170 alegre0:100 alegre1:130 alegre2:250", salida="#9-9", final="sonrisa0", parpadeo="alegre0:70"),
     "advertencia": dict(entrada="#0-1", base="alza0", parpadeo="alza_cerrado0:100", habla="alza1:80 alza2:130 alza1:90 alza0:230"),
     "mazo": dict(clip="golpe_de_mazo", entrada="#0-6", base="golpe0", salida="#7-7", final="normal0", parpadeo="cerrado0:80", impacto=700),
     "orden": dict(clip="orden_en_la_sala", entrada="#0-8", base="golpe0", habla=ORDEN, salida="#16-16", final="normal0", parpadeo="cerrado0:80", impacto=[550, 1070]),
     "delibera_veredicto": dict(clip="veredicto", entrada="#0-3", base="normal0", parpadeo="cerrado0:80", habla="normal1:90 normal2:110 normal1:100 normal0:290 normal2:260 normal1:100 normal0:140"),
     "veredicto": dict(entrada="#13-16", base="golpe0", parpadeo="golpe_cerrado0:120", habla=ORDEN, impacto=520)}
T = lambda ms: round(ms * .06, 2)                            # ms -> cuadros de 60 por segundo
usa = set()
def nom(n): usa.add(n); return nombre(n)
def sec(t): return " ".join(p if p[0] == "#" else f"{nom(p.split(':')[0])}:{T(int(p.split(':')[1]))}" for p in t.split())
for c, l in clips.items(): json.dump({"frames": [{"id": nom(os.path.basename(x.get("png") or x["archivo"])[:-4]), "ticks": T(x["ms"])} for x in l]}, open(f"{L}clips/{c}.json", "w"))
for g, d in G.items():
    if g[0] == "_": continue
    for k in d:
        if k in ("base", "final"): d[k] = nom(d[k])
        elif k == "impacto": d[k] = [T(x) for x in d[k]] if isinstance(d[k], list) else T(d[k])
        elif k != "clip": d[k] = sec(d[k])
G["_res"] = 2.8125
open(A + "gestos.json", "w").write("{\n" + ",\n".join(f" {json.dumps(k)}: {json.dumps(x)}" for k, x in G.items()) + "\n}\n")
from concurrent.futures import ThreadPoolExecutor
from piel_comun import empareja
piel = (lambda x: empareja(x, (251, 188, 137))) if Q == "juez-v2" else (lambda x: x)
with ThreadPoolExecutor(4) as e: list(e.map(lambda n: piel(im[n]).save(f"{L}frames/{nombre(n)}.png", compress_level=1), im))
