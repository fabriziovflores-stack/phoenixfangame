"""Arreglos de Blunder (hoja fiscal-tutorial). Coordenadas de "saca". Qué se veía mal:
 - alrededor de cada boca y parpadeo quedaba un rectángulo de línea clara: ahora solo se pega la boca o el ojo, con borde suave (el resto es la cara madre)
 - al parpadear quedaban restos del ojo abierto (puntitos, la punta de la pestaña flotando) y en «protesto» la ceja salía mordida: párpados rehechos
 - bocas prestadas de otra cara, borrosas al lado de las líneas del dibujo; la gota de «sudor» cortaba la punta del pelo
 - manchas y restos sueltos: nariz de «retroceso» y «sudor», mano de «pelo», manga de «ultimo_intento», corbata de «protesto», brazos cruzados"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
# ojos: polígono del ojo de acá y del de allá (abierto), y las dos rayas del ojo cerrado: (punta izquierda, medio arriba, medio abajo, punta derecha)
OJOS = {
 "A": ([(849,405),(852,401),(858,397),(870,393),(885,391.8),(900,393.3),(911,395.8),(919,398.3),(918.5,401),(911,406),(902,413),(895,417.5),(888,420),(872,423),(860,424.3),(853,420.5),(848.5,413)],
       [(789.5,408),(797,406.3),(803.5,404.5),(811.5,410.3),(814,410.3),(813.5,414),(810,421),(804,430),(799,435),(795,433.4),(790,431),(790.5,425),(789.6,418),(788.3,411.5)],
       ((853,411),(880,411.6),(880,415.4),(914.5,404.8)), ((791,421.3),(798,422.6),(798,425.2),(809.5,415))),
 "B": ([(858,401),(861,397.5),(867,393.5),(880,390.3),(895,390),(908,391.4),(916,393.2),(924,395.5),(923,398.5),(916,404),(908,411),(898,416),(885,419),(870,420.7),(863,419.3),(859,414.5),(857,407)],
       [(796.5,406),(804,402.8),(812,401),(819.5,406),(823,406),(822,410),(817,419),(811,427),(806,431.8),(802,430.6),(798.8,428.5),(800.3,420),(798.5,413),(796,409)],
       ((860.5,406),(886,406.6),(886,410.6),(919,399.8)), ((800,415.4),(807,416.8),(807,419.4),(818,409.6))),
 "D": ([(858,400),(861,396),(868,391.5),(880,388.8),(895,388.3),(910,389.8),(918,391.6),(927,394),(926,397),(918,402.5),(908,410),(898,414.7),(885,417.7),(870,419.2),(863,417.7),(859,411.5),(857,405)],
       [(798,405),(805,402.5),(812.5,400),(820.5,406.3),(825,406.5),(823,411),(818,420),(812,428),(807,432.3),(803,431),(801,428.5),(802,420),(800.3,413),(798,409)],
       ((861,404.6),(886,404.8),(886,409),(919,399)), ((801.5,414.4),(808,415.8),(808,418.4),(819,408.8))),
 "M": ([(876.2,402),(881,397),(890,392.8),(905,389.3),(920,388.8),(934,390.3),(946,393.3),(945,396),(937,401.5),(928,408.5),(918,414),(905,417.5),(890,419),(883,417.7),(878.5,412),(876,407)],
       [(816.5,408.5),(824,406),(831,402.8),(838.5,408),(843,408.5),(842,413),(837,422),(831,430),(826,434.3),(822,432.5),(820,429.5),(821.2,421),(818.6,413.5),(816.5,411)],
       ((880,406),(902,407.4),(902,411.8),(936.5,400.8)), ((822,419.8),(829,421.3),(829,424),(840,413.8))),
 "H": ([(844,402),(847,395),(852,390.3),(860,387.7),(870,387.2),(881,389.2),(893,393.8),(906,399.5),(906,403),(900,408),(896,415),(888,422),(877,426),(862,427),(853,424.7),(847,418),(843.5,410)],
       [(782.5,404),(787,400),(794,397.8),(800,398.5),(808.3,407.5),(811,409),(810.5,418),(805,427),(798,434.5),(793,437),(789,435.5),(784.6,433),(784.6,425),(784,415),(782.6,409)],
       ((847.5,407.6),(870,411),(870,416.6),(901,398.8)), ((786.5,420),(793.5,421.8),(793.5,424.8),(806,412.6))),
 "K": ([(879.5,404.8),(885,400.2),(889.5,395.7),(893,391),(899,387.8),(908,385),(918,384),(930,384.5),(944,388),(943.5,391),(937,395.5),(928,403),(918,410),(905,415),(892,418),(885,416.7),(880.5,411.5)],
       [(821,411.5),(826,409.5),(833,408),(841.5,416.5),(846,417.5),(844,422),(839,430),(834,436),(830,438.8),(827,437.5),(825,435),(826,427),(824,418),(821.5,413.5)],
       ((885,404.8),(906,404.6),(906,408.6),(938.5,396.4)), ((825.5,421),(832,422.4),(832,425),(843.5,416.4))),
}
# bocas: el recuadro de cada una (de la hoja); se pega 2 píxeles más adentro y con borde suave
BOCAS = {"A_a": (775,478,900,539), "A_b": (780,478,899,543), "A_d": (772,470,903,538), "B_a": (787,471,907,532), "B_b": (793,471,908,546), "C_d": (825,423,950,533), "D_a": (794,485,880,538),
 "D_b": (799,481,880,548), "E_a": (821,464,942,533), "F_d": (784,485,850,555), "G_b": (872,478,1002,551), "H_b": (782,493,876,561), "K_a": (839,464,946,578), "K_c": (839,464,946,578), "K_d": (837,464,946,578),
 "K_e": (830,463,946,578), "L_a": (725,538,828,646), "L_d": (725,538,828,646), "L_e": (721,538,829,646), "M_a": (810,481,930,538), "M_b": (816,476,930,554)}
GOTAS = {"s": (383,480), "b": (383,480), "t": (400,489), "u": (417,499), "v": (433,508), "w": (450,517)}      # altura de las dos gotas de sudor, que bajan por la cara
PUNTOS = {"A_b": (788,485,795,492), "B_a": (799,482,806,488), "B_b": (799,481,806,489), "H_b": (789,491,797,498), "F_d": (791,484,798,491), "K_e": (832,477,841,490)}   # restos sueltos de la boca de abajo
SKIN = np.array([254., 214., 181.])
def zona(tam, pts, suave=.6):                    # polígono con el borde suave (0..1)
    S = 4; m = Image.new("L", (tam[0]*S, tam[1]*S), 0); ImageDraw.Draw(m).polygon([(x*S + S/2, y*S + S/2) for x, y in pts], fill=255)
    return np.asarray(m.resize(tam, Image.BOX).filter(ImageFilter.GaussianBlur(suave))).astype(np.float32)/255
def rellena(v, a, quita, oscuro=168, vueltas=600):     # lo de alrededor se extiende hacia adentro; las líneas oscuras no manchan
    osc = v @ np.array([.3, .59, .11]) < oscuro; o = osc.copy()
    o[1:] |= osc[:-1]; o[:-1] |= osc[1:]; o[:, 1:] |= osc[:, :-1]; o[:, :-1] |= osc[:, 1:]
    u = quita | o | (a < 250); k = ~u; s = np.where(k[..., None], v, np.median(v[k], 0)).astype(np.float32)
    for _ in range(vueltas):
        p = np.pad(s, ((1, 1), (1, 1), (0, 0)), "edge"); s[u] = ((p[:-2, 1:-1] + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:])/4)[u]
    return s
def raya(tam, p):                                # la raya del ojo cerrado: dos curvas que se juntan en las puntas
    (x0, y0), (xa, ya), (xb, yb), (x1, y1) = p
    f = lambda x, xm, ym: y0*(x-xm)*(x-x1)/((x0-xm)*(x0-x1)) + ym*(x-x0)*(x-x1)/((xm-x0)*(xm-x1)) + y1*(x-x0)*(x-xm)/((x1-x0)*(x1-xm))
    X = np.linspace(x0, x1, 40); return zona(tam, [(x, f(x, xa, ya)) for x in X] + [(x, f(x, xb, yb)) for x in X[::-1]], .35)
def pedazo(im, x0, y0, x1, y1): return np.asarray(im.crop((x0, y0, x1, y1))).astype(np.float32)
def pon(im, v, x0, y0): im.paste(Image.fromarray(v.clip(0, 255).round().astype(np.uint8)), (x0, y0))
def limpia(im, x0, y0, x1, y1, pts=None, oscuro=168, m=8):      # tapa una mancha con lo que la rodea
    v = pedazo(im, x0-m, y0-m, x1+m, y1+m); t = v.shape[1::-1]; a = zona(t, [(x-x0+m, y-y0+m) for x, y in pts or [(x0,y0),(x1,y0),(x1,y1),(x0,y1)]], .8)
    s = rellena(v[..., :3], v[..., 3], a > .02, oscuro); v[..., :3] += (s-v[..., :3])*np.minimum(1, a*1.6)[..., None]; pon(im, v, x0-m, y0-m)
def borra(im, pts):                              # quita un resto que quedó fuera de la silueta
    xs, ys = zip(*pts); x0, y0, x1, y1 = int(min(xs))-3, int(min(ys))-3, int(max(xs))+4, int(max(ys))+4
    v = pedazo(im, x0, y0, x1, y1); v[..., 3] *= 1-zona(v.shape[1::-1], [(x-x0, y-y0) for x, y in pts], .3); pon(im, v, x0, y0)
def linea(im, pts, ancho=1.6, color=(30, 16, 12)):      # repasa un tramo de contorno
    xs, ys = zip(*pts); x0, y0, x1, y1 = int(min(xs))-4, int(min(ys))-4, int(max(xs))+5, int(max(ys))+5; v = pedazo(im, x0, y0, x1, y1); S = 4; m = Image.new("L", ((x1-x0)*S, (y1-y0)*S), 0)
    ImageDraw.Draw(m).line([((x-x0)*S + S/2, (y-y0)*S + S/2) for x, y in pts], fill=255, width=round(ancho*S), joint="curve"); a = np.asarray(m.resize((x1-x0, y1-y0), Image.BOX)).astype(np.float32)[..., None]/255
    v[..., :3] = v[..., :3]*(1-a) + np.array(color)*a; v[..., 3:] = np.maximum(v[..., 3:], a*255); pon(im, v, x0, y0)
def cuerpo(im, id):
    if id in ("G_c", "G1_c", "G2_c"):            # raya gris doble por fuera de la nariz
        d = {"G": 0, "G1": 7, "G2": -4}[id[:-2]]
        borra(im, [(x+d, y) for x, y in [(878,421),(892.6,423.3),(892.3,425),(891.5,427),(890.6,429),(889.9,431),(889.5,434),(889.4,438),(889,440.3),(887.5,442),(885.6,444),(882,447),(878,447)]])
    if id == "E_c": borra(im, [(770,282),(770,290),(774.5,292.8),(777,291.6),(780,289.8),(783,288.2),(786,286.4),(789,285.2),(790,283),(790,282)]); linea(im, [(773.5,294.4),(776,293),(778,292),(780.5,291),(782.5,290),(785.5,288.4),(789,286.5),(792,285)])      # bultito gris sobre los nudillos
    if id == "L_c":                              # dos manchas claras en la manga
        limpia(im, 645, 896, 672, 916, [(645,912),(652,900),(664,896),(672,899),(666,908),(654,916)], 0); limpia(im, 666, 999, 726, 1040, [(666,1020),(677,1005),(697,999),(717,1004),(726,1017),(717,1033),(698,1040),(678,1035)], 0)
    if id == "K_c": limpia(im, 886, 811, 890, 819, None, 0, 3)                                 # punto blanco al lado de la corbata
    return im
def despues(im, id):
    c, p = id.split("_")
    if p == "c": return cuerpo(im, id)
    alfa = np.zeros((im.size[1], im.size[0]), np.float32); boca = c + "_" + (p[1:] or ("c" if c == "K" else "")) if p[0] == "p" else id
    for x0, y0, x1, y1 in ([BOCAS[boca]] if boca in BOCAS else []) + ([(1055,GOTAS[p][0],1079,GOTAS[p][0]+35), (1016,GOTAS[p][1],1039,GOTAS[p][1]+35)] if c == "G" else []):
        Y, X = np.mgrid[y0:y1, x0:x1].astype(np.float32); d = np.minimum(np.minimum(X-x0, x1-1-X), np.minimum(Y-y0, y1-1-Y)); alfa[y0:y1, x0:x1] = np.maximum(alfa[y0:y1, x0:x1], np.clip((d-1)/3, 0, 1))
    if boca in PUNTOS: limpia(im, *PUNTOS[boca], m=5)
    if boca in BOCAS:                            # el borde de la boca vieja se adivinaba en la piel
        x0, y0, x1, y1 = BOCAS[boca]; v = pedazo(im, x0, y0, x1, y1); Y, X = np.mgrid[0:y1-y0, 0:x1-x0]; d = np.minimum(np.minimum(X, x1-x0-1-X), np.minimum(Y, y1-y0-1-Y))
        k = np.clip((d-3)/12, 0, 1)*np.clip((7-np.abs(v[..., :3]-SKIN).max(-1))/4, 0, 1); v[..., :3] += (SKIN-v[..., :3])*k[..., None]      # se va apagando hacia el borde: sin escalón
        if boca != "K_c":                        # las bocas prestadas venían borrosas: se afinan sin pasarse de los colores vecinos (no deja halo)
            g = Image.fromarray(v[..., :3].astype(np.uint8)); b, lo, hi = (np.asarray(g.filter(q)).astype(np.float32) for q in (ImageFilter.GaussianBlur(1.1), ImageFilter.MinFilter(3), ImageFilter.MaxFilter(3)))
            v[..., :3] = np.clip(v[..., :3] + (v[..., :3]-b)*1.2, lo, hi)
        pon(im, v, x0, y0)
    if p[0] == "p" and c in OJOS:                # ojos cerrados
        q = OJOS[c]
        for pol, r in ((q[0], q[2]), (q[1], q[3])):
            xs, ys = zip(*pol); x0, x1, y0, y1 = int(min(xs))-9, int(max(xs))+10, int(min(ys))-9, int(max(ys))+10; v = pedazo(im, x0, y0, x1, y1); t = v.shape[1::-1]; mueve = lambda P: [(x-x0, y-y0) for x, y in P]
            a = zona(t, mueve(pol)); s = rellena(v[..., :3], v[..., 3], a > 0); l = raya(t, mueve(r))[..., None]
            v[..., :3] = np.where(a[..., None] > 0, s*(1-l) + np.array([30, 15, 14])*l, v[..., :3]); pon(im, v, x0, y0); alfa[y0:y1, x0:x1] = np.maximum(alfa[y0:y1, x0:x1], a)
    if p in ("s", "b") and c == "G":             # la gota de arriba cortaba la punta del pelo: ahora el pelo va por delante
        alfa *= 1-zona(im.size, [(1061.3,386),(1063.6,389.8),(1067.6,397.8),(1074,410),(1079.6,423),(1092,423),(1092,378),(1073,378),(1071,386)], .3)
    im.putalpha(Image.fromarray(np.minimum(np.asarray(im)[..., 3], (alfa*255).round()).astype(np.uint8))); return im
