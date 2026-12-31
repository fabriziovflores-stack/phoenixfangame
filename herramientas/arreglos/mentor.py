"""Arreglos de Clint Magnum (hoja «mentor»). Cada dibujo se arma de nuevo en capas: el dibujo quieto + los párpados + la boca, y fuera de
esas zonas no cambia nada: así no quedan las rayitas pálidas en el borde de cada pedazo ni titila la cara al hablar.
Se veía mal: en el ¡Protesto! asomaba la barbilla cerrada detrás de la boca abierta; al cerrar los ojos (y durante toda la risa y el suspiro)
la ceja salía doble o partida; había manchas de piel dentro de la barba, fosas nasales dobles en la sorpresa y puntitos sueltos."""
import sys
import numpy as np, cv2
from PIL import Image
f = sys._getframe()                     # arreglos_hd.arregla: de ahí salen la hoja y el índice
while f and not ("hoja" in f.f_locals and "P" in f.f_locals): f = f.f_back
HOJA, C = f.f_locals["hoja"], f.f_locals["P"]["cuadros"]; AIRE = 200
AN, AL = (max(q[4 + k] + q[2 + k] for q in C.values()) + 2 * AIRE for k in (0, 1))
X0, Y0, X1, Y1 = 800, 330, 1240, 720; ALTO, ANCHO = Y1 - Y0, X1 - X0      # la cara: lo único que se rehace (coordenadas de «saca»)
CARA = np.s_[Y0:Y1, X0:X1]
corta = lambda r: np.array(HOJA.crop((r[0], r[1], r[0] + r[2], r[1] + r[3])))
zona = lambda r: np.s_[r[5] + AIRE:r[5] + AIRE + r[3], r[4] + AIRE:r[4] + AIRE + r[2]]
def entero(i):                          # el dibujo tal como era: el pedazo reemplaza (no tapa) lo que hay debajo
    r = C[i]; v = entero(r[6]).copy() if len(r) > 6 else np.zeros((AL, AN, 4), np.uint8); v[zona(r)] = corta(r); return v
def pol(p, s=0): m = np.zeros((ALTO, ANCHO), np.uint8); cv2.fillPoly(m, [np.round((np.array(p) - (X0, Y0)) * 16).astype(np.int32)], 255, cv2.LINE_AA, 4); return (cv2.GaussianBlur(m, (0, 0), s) if s else m).astype(np.float32) / 255
crece = lambda m, n: cv2.dilate(m.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * n + 1,) * 2)) > 0
def pre(a): a = a.astype(np.float32); return np.dstack([a[..., :3] * a[..., 3:] / 255, a[..., 3]])
def mezcla(a, b, m):                    # b sobre a donde m vale 1
    m = m[..., None]; q = pre(a) * (1 - m) + pre(b) * m; al = q[..., 3:]; o = np.dstack([q[..., :3] * 255 / np.maximum(al, 1), al]).clip(0, 255).round().astype(np.uint8); return np.where(m > 0, o, a)
# ---------- ¡Protesto!: el dibujo de la boca abierta pasa a ser el entero, y las otras bocas van encima de él ----------
G = "tribunal_protesto"
if len(C.get(G + "_a", [0] * 6)) > 6:
    V = {k: entero(f"{G}_{k}") for k in ("a", "m", "pa", "pm")}; r = C[G + "_c"]; fila = max(q[1] for q in C.values()); x = max(q[0] + q[2] for q in C.values() if q[1] == fila) + 2
    assert x + r[2] + 200 < HOJA.width and fila + r[3] <= HOJA.height, "no cabe la boca abierta de Magnum en la hoja"
    y = fila; HOJA.paste(Image.fromarray(V["a"][zona(r)]), (x, y)); C[G + "_a"][:] = [x, y] + r[2:6]; x += r[2] + 2
    for k in ("m", "pm", "pa"):
        ys, xs = np.nonzero(np.abs(pre(V[k]) - pre(V["a"])).max(-1) > 24); q = [xs.min() - 5, ys.min() - 5, xs.max() - xs.min() + 11, ys.max() - ys.min() + 11]
        C[f"{G}_{k}"][:] = [x, y, int(q[2]), int(q[3]), int(q[0]) - AIRE, int(q[1]) - AIRE, G + "_a"]; HOJA.paste(Image.fromarray(V[k][zona(C[f"{G}_{k}"])]), (x, y)); y += int(q[3]) + 2
# ---------- Piel, barba y copias ----------
LUZ, SOMBRA = np.array([253, 213, 181], np.float32), np.array([234, 160, 115], np.float32)      # la piel va de un color al otro (sombras_hd.py)
def piel(v, margen, tol=9):             # dónde hay piel limpia: ni línea, ni mancha gris, ni su borde suave
    q = v[..., :3].astype(np.float32); e = SOMBRA - LUZ; t = ((q - LUZ) @ e / (e @ e)).clip(-.2, 1.4)[..., None]; malo = (np.linalg.norm(q - LUZ - t * e, axis=-1) > tol) | (v[..., 3] < 250)
    return ~(crece(malo, margen) if margen else malo)
def rellena(v, ok, m):                  # pinta m solo con lo limpio de alrededor (ok) y lo deja liso
    q = v[..., :3].astype(np.float32); o = q.copy(); falta = m.copy(); k = ok.astype(np.float32); ok_ = ok & ~m; k = ok_.astype(np.float32)
    for s in (1.5, 3, 6, 12, 24):
        w = cv2.GaussianBlur(k, (0, 0), s); z = falta & (w > .05); o[z] = (cv2.GaussianBlur(q * k[..., None], (0, 0), s) / np.maximum(w, 1e-4)[..., None])[z]; falta &= ~z
    b = np.where((m | ok_)[..., None], o, 0); w = (m | ok_).astype(np.float32)
    for _ in range(25): b = np.where(m[..., None], cv2.blur(b, (3, 3)) / np.maximum(cv2.blur(w, (3, 3)), 1e-3)[..., None], b)
    r = v.copy(); r[..., :3][m] = b[m].clip(0, 255).round(); return r
caja = lambda x0, y0, x1, y1: pol([(x0, y0), (x1, y0), (x1, y1), (x0, y1)]) > .5
def barba(v, z): q = v[..., :3].astype(int); d = (q.max(-1) > 84) | (q[..., 0] - q[..., 2] > 7); return rellena(v, ~crece(d, 1) & (v[..., 3] > 250) & (q.max(-1) > 40), z & crece(d, 2))      # piel metida dentro de la barba
def quita(v, z, n=9, claro=False, u=5):   # borra una marca fina (oscura, o clara) con el tono que la rodea
    q = np.ascontiguousarray(v[..., :3]); f = cv2.morphologyEx(q, cv2.MORPH_OPEN if claro else cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n))); d = (np.abs(f.astype(int) - q).max(-1) > u) & z
    w = (np.clip(cv2.GaussianBlur(crece(d, 2).astype(np.float32), (0, 0), .8), 0, 1) * cv2.GaussianBlur(z.astype(np.float32), (0, 0), .8))[..., None]; r = v.copy(); r[..., :3] = (cv2.GaussianBlur(f, (0, 0), 1.5) * w + q * (1 - w)).round(); return r
def copia(a, b, z, u=12): return mezcla(a, b, cambia(a, b, z, u))
# ---------- Cejas: los dibujos de ojos cerrados traían la ceja más abajo y, al pegarlos, quedaba doble, partida o con un borrón debajo.
# Ahora la ceja es la del dibujo quieto: por encima de la línea manda él; en la franja de abajo (alto) también, donde ahí tiene piel; más abajo, el párpado. ----------
CEJA = {          # (alto de la franja, línea justo debajo de la ceja buena)
 "frente_consejo": [(12, [(934.5,467),(940,464),(949,464.2),(957,461.9),(971,453),(983,442.4),(991,437.8),(1003,439.5),(1012,440)])],
 "frente_determinacion": [(12, [(935,485),(941,483.5),(945,480.5),(950,481),(959,479.2),(965,475.8),(971,472.4),(983,465.6),(995,457),(1009,457.6),(1015,459)])],
 "frente_pensativo": [(11, [(933,465),(941,461.5),(949,462),(957,460.4),(971,451.3),(983,443.4),(993,438),(1004,438.5),(1013,440)])],
 "frente_sorpresa": [(9, [(938.5,432),(942,431),(949,426),(963,415),(971,412.5),(983,415),(997,424),(1005,428)])],
 "frente_suspiro": [(16, [(934,474),(941,470),(950,470.5),(959,470),(975,466.5),(991,460.7),(1003,460),(1012,462)])],
 "tribunal_normal": [(12, [(1090,446),(1102,444),(1120,434),(1135,428.5),(1149,426.5),(1161,426),(1173,428),(1180,430)])],
 "tribunal_consejo": [(16, [(1103,455),(1114,452),(1121,448),(1135,439.5),(1147,430.6),(1159,424.2),(1171,424),(1183,428.5),(1190,430)])],
 "tribunal_determinacion": [(12, [(1114,487),(1122,484),(1130,481.4),(1140,479.4),(1147,475),(1152,471.6),(1162,465.6),(1174,457.2),(1188,451),(1201,451),(1206,453)])],
 "tribunal_suspiro": [(9, [(1118,487,5),(1124,486,7),(1131,483.6),(1141,484),(1157,481),(1175,474.2),(1193,465.4),(1198,466)])],
 "tribunal_pensativo": [(15, [(1100,457),(1106,456.5),(1114,455.5),(1125,450),(1137,440.5),(1151,430.5),(1163,427.5),(1178,428),(1186,429)])],
 "tribunal_risa": [(16, [(1106,421),(1117,420),(1121,418.4),(1137,409.5),(1151,403.7),(1163,402),(1175,404.2),(1186,409.5),(1190,411)])],
}
RESTO = {"frente_suspiro": [(948,482,968,492.5)], "tribunal_suspiro": [(1142,489.5,1158,499)], "frente_risa": [(987,413.5,1002,422)]}      # trocitos de las pestañas abiertas que quedaban
FAM = [f"{v}_{g}" for v, G_ in (("frente", "normal consejo determinacion pensativo sorpresa suspiro risa"), ("tribunal", "normal consejo determinacion pensativo sorpresa suspiro risa")) for g in G_.split()]
MANDIBULA = {"frente_risa": ("pa", [(880,545),(895,547),(912,562),(922,574),(926,588),(905,585),(880,562)], [(1005,537),(1005,556),(975,590),(960,588),(968,574),(990,550)])}      # borde de la barba con púas borrosas: se toma el de la boca abierta
def limpia(fam, k, O):                  # lo que estaba mal en el dibujo mismo
    v = O[k]; P_ = lambda *p: pol(p) > .5
    if fam == "frente_consejo":
        if k in ("c", "p"): v = barba(v, caja(925, 589, 951, 600))
    if fam in MANDIBULA and k in ("c", "p"): de, *zz = MANDIBULA[fam]; v = copia(v, O[de], P_(*zz[0]) | P_(*zz[1]))
    if fam == "frente_risa":
        if k in ("c", "p"): v = barba(v, caja(923, 560.5, 949, 575))
        if k == "pm": v = barba(v, caja(928, 564.8, 942, 575))
        if k == "c": v = rellena(v, piel(v, 2, 14), caja(948, 419, 959, 431) & ~piel(v, 1, 14))
    if fam == "frente_sorpresa" and k in ("c", "p"): v = quita(v, caja(921, 513, 952, 522)); v = copia(v, O["m"], caja(916, 506, 957, 513.8))
    if fam == "tribunal_sorpresa" and k in ("c", "p"): v = copia(v, O["m"], caja(1080, 504, 1121, 514.5) | P_((1166,574),(1182,571),(1182,594),(1162,594)))
    if fam == "tribunal_consejo":
        if k == "c": v = quita(v, caja(1164, 472, 1189, 489), 9, True, 2)
        if k in ("c", "p", "m"): v = barba(v, caja(1117, 593.5 if k == "m" else 589, 1138, 602)); v = copia(v, O["a"], P_((1180,580),(1196,574),(1196,606),(1174,606),(1176,590)))
    if fam == "tribunal_risa":
        if k in ("c", "p"): v = barba(v, caja(1109.5, 556, 1129, 568)); v = copia(v, O["pa"], P_((1176,556),(1193,549),(1193,570),(1168,573),(1170,562)))
        if k == "c": v = rellena(v, piel(v, 2, 14), caja(1129, 419, 1138, 429) & ~piel(v, 1, 14))
    return v
def cambia(a, b, z, u=12):              # dónde b es distinto de a, dentro de z, con el borde suave
    d = np.abs(pre(a) - pre(b)).max(-1) > u; d &= z; d = cv2.morphologyEx(d.astype(np.uint8), cv2.MORPH_OPEN, np.ones((2, 2), np.uint8)) > 0
    return np.clip(cv2.GaussianBlur(crece(d, 5).astype(np.float32), (0, 0), 1.6) * 1.25, 0, 1) * cv2.GaussianBlur(z.astype(np.float32), (0, 0), .8)
def dentro(i, n=3): r = C[i]; m = np.zeros((AL, AN), bool); m[r[5] + AIRE + n:r[5] + AIRE + r[3] - n, r[4] + AIRE + n:r[4] + AIRE + r[2] - n] = True; return m[CARA] & (caja(845, 390, 1022, 645) if i[0] == "f" else caja(1040, 370, 1220, 645))
# La ceja izquierda va medio tapada por el mechón: por encima de esta línea queda el dibujo quieto entero (ceja, pelo y su sombra); por debajo, el de ojos cerrados.
MECHON = {"frente_consejo": [(848,474),(853,473.5),(900,474),(905,474.5),(907.5,472.5)],
 "frente_sorpresa": [(847,453),(857,450),(860,447.5),(865,443),(870,439.5),(876,437.5),(886,437.8),(893,439.5),(900,442.5),(905,445.5),(909,445.5)],
 "frente_risa": [(847,454),(859,449.5),(866,442),(872,438.5),(880,435.5),(886,434.8),(896,435.5),(900,437),(910.5,437.3)]}
def cierra(fam, q, p):                  # q = quieto, p = ojos cerrados como venía
    F = p.copy(); limpio = piel(p, 3)
    for alto, L in CEJA.get(fam, []):
        L = [(*t, alto)[:3] for t in L]; x0, x1 = L[0][0], L[-1][0]; linea = [t[:2] for t in L]; ab = linea[::-1]; bajo = pol(linea + [(x1, L[-1][1] + 90), (x0, L[0][1] + 90)]) > .5
        arriba = (pol([(x0, Y0), (x1, Y0)] + ab) > .5) & ~bajo; franja = (pol(linea + [(a, b + h) for a, b, h in L[::-1]]) > .5) & bajo
        n, et = cv2.connectedComponents((bajo & (p[..., 0] < 150)).astype(np.uint8)); par = np.zeros_like(bajo)
        for k in range(1, n):
            c = et == k
            if (c & franja).sum() < .5 * c.sum(): par |= c           # el párpado, no la ceja vieja
        par = crece(par, 2); F = rellena(F, limpio & ~arriba & ~par, (franja & ~limpio & ~par) | (arriba & crece(franja, 3)))      # debajo de la ceja, la piel del dibujo de ojos cerrados
        w = cv2.GaussianBlur(arriba.astype(np.float32), (0, 0), .6)[..., None]; w[arriba & ~crece(bajo, 2)] = 1; w[:, :int(np.ceil(x0)) - X0] = 0; w[:, int(x1) + 1 - X0:] = 0; F = (q * w + F * (1 - w)).round().astype(np.uint8)
    for r in RESTO.get(fam, []): z = caja(*r); F = rellena(F, piel(F, 3, 14), z & ~piel(F, 2, 14))
    if fam in MECHON: L = MECHON[fam]; w = cv2.GaussianBlur((pol([(L[0][0], Y0), (L[-1][0], Y0)] + L[::-1]) > .5).astype(np.float32), (0, 0), 1)[..., None]; F = (q * w + F * (1 - w)).round().astype(np.uint8)
    return mezcla(q, F, cambia(q, F, dentro(fam + "_p")))
CACHE = {}
def familia(fam):
    if fam in CACHE: return CACHE[fam]
    CACHE.clear(); K = [k for k in ("c", "m", "a", "p", "pm", "pa") if f"{fam}_{k}" in C]; O = {k: entero(f"{fam}_{k}")[CARA].copy() for k in K}; O = {k: limpia(fam, k, O) for k in K}; S = {"c": O["c"]}; S["p"] = cierra(fam, O["c"], O["p"])
    for k in ("m", "a"):
        if k in O: m = cambia(O["c"], O[k], dentro(f"{fam}_{k}")); S[k] = mezcla(O["c"], O[k], m); S["p" + k] = mezcla(S["p"], O[k], m)
        elif "p" + k in O: z = dentro(f"{fam}_p{k}"); z[:BOCA[fam] - Y0] = False; S["p" + k] = mezcla(S["p"], O["p" + k], cambia(O["p"], O["p" + k], z))
    CACHE[fam] = S; return S
BOCA = {"frente_risa": 472, "frente_suspiro": 525, "tribunal_risa": 470, "tribunal_suspiro": 530}      # desde dónde empieza la boca
def despues(im, id):
    fam, k = id.rsplit("_", 1)
    if fam not in FAM: return im
    S = familia(fam); v = S[k].copy(); o = np.array(im)
    if k != "c": igual = np.abs(pre(v) - pre(S["c"])).max(-1) < 1.5; v[igual] = S["c"][igual]; v[igual, 3] = 0; o[..., 3] = 0      # donde no cambia nada, el pedazo queda transparente
    o[CARA] = v; return Image.fromarray(o)
