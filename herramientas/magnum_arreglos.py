"""Arregla dibujos de Magnum que venían con la cabeza mal pegada (lo llama magnum_hd.py; los originales no se tocan).
protesto1 y protesto2 (el brazo que se prepara): cuello, pelo y solapas cortados. Se acomoda el cuerpo para que calce con el del
dibujo bueno (tribunal_protesto) y se le ponen su cabeza, su cuello y sus solapas en una sola pieza.
consejo: un rulo venía cortado; se completa con el mismo rulo del gesto «normal»."""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.interpolate import RBFInterpolator
from scipy.ndimage import map_coordinates
F = "arte-original-hd/magnum/listo/frames/"
QUIETO = [(840,760),(1000,820),(1100,840),(1200,820),(1330,760),(1400,900),(700,500),(700,800),(500,450),(420,700),(1060,1070),(1300,1070),(850,1070),(1000,200),(850,100),(1200,200),(1170,380)]
DER = [((1130,537),(1136,528)),((1166,562),(1171,554)),((1251,584),(1257,579)),((1140,459),(1142,458))]
PUNTOS = {
 "protesto1": [((993,538),(993,533)),((1002,533),(1002,532)),((1017,513),(1021,503)),((1043,501),(1043,488)),((1053,529),(1059,518)),((1074,541),(1083,529)),((1096,585),(1107,577)),((1112,648),(1127,629)),
   ((1176,584),(1186,577)),((1198,553),(1200,550)),((1200,519),(1200,515)),((967,526),(960,512)),((877,445),(893,457)),((873,480),(881,480)),((866,500),(873,500)),((905,508),(905,508)),((932,570),(932,570)),((840,512),(840,512)),((840,620),(840,620)),((920,605),(920,605))] + DER,
 "protesto2": [((980,538),(993,533)),((988,541),(1002,532)),((1007,515),(1021,503)),((1031,503),(1043,488)),((1044,533),(1059,518)),((1066,544),(1083,529)),((1095,592),(1107,577)),((1114,647),(1127,629)),
   ((1175,584),(1186,577)),((1195,549),(1200,550)),((1204,520),(1202,516)),((842,538),(863,530)),((942,517),(960,512)),((873,445),(893,457)),((860,490),(878,492)),((855,439),(855,449)),((997,625),(1011,620))] + DER}
PIEZA = [(700,0),(700,392),(866,392),(868,425),(871,440),(876,453),(881,460),(852,518),(847,532),(862,539),(900,535),(960,515),(984,531),(990,530),(1002,542),(1021,508),(1046,538),(1072,562),(1106,590),(1107,600),(1130,571),(1146,543),(1136,529),
         (1144,516),(1171,559),(1183,570),(1190,566),(1200,552),(1225,566),(1257,583),(1263,576),(1240,550),(1200,511),(1180,494),(1142,452),(1120,434),(1150,432),(1170,392),(1300,392),(1300,0)]
PUNO = [(800,512),(840,510),(888,504),(903,507),(912,519),(924,545),(934,570),(921,588),(924,604),(912,614),(890,619),(860,620),(800,622)]
def mascara(p, sz, n=1): return np.asarray(Image.fromarray(np.asarray(dib(p, sz))).filter(ImageFilter.GaussianBlur(n))).astype(float)[..., None]/255
def dib(p, sz): m = Image.new("L", sz, 0); ImageDraw.Draw(m).polygon(p, fill=255); return m
def lee(n): v = np.asarray(Image.open(F+n+".png").convert("RGBA")).astype(float); return np.dstack([v[..., :3]*v[..., 3:]/255, v[..., 3]])
def guarda(v, n): a = v[..., 3:]; Image.fromarray(np.dstack([v[..., :3]*255/np.maximum(a, 1), a]).clip(0, 255).round().astype(np.uint8)).save(F+n+".png", compress_level=1)
def protesto():
    for k in ("c", "m", "a", "p", "pm", "pa"):                        # manchita entre la barba y la solapa, en todas las bocas
        v = lee(f"tribunal_protesto_{k}"); q = v.copy()
        for x in range(876, 893):
            for y in range(452, 482):                                  # las franjas del hombro siguen derecho hasta la solapa, por detrás de la barba
                barba = y < 460 and q[y, x, 3] > 200 and q[y, x, :3].max() - q[y, x, :3].min() < 25 and q[y, x, :3].mean() < 100
                if x < 891 - (y-460)*.375 and not barba: t = y - (x-875)*.42; i = int(t); v[y, x] = q[i, 875]*(1-t+i) + q[i+1, 875]*(t-i)
        z = np.s_[370:384, 890:930]; w = v[z]; piel = np.median(w[:3].reshape(-1, 4), 0)   # rayita suelta sobre el bigote
        if k in ("m", "a", "pm", "pa"): w[:8][w[:8, :, :3].mean(-1) < piel[:3].mean() - 8] = piel
        guarda(v, f"tribunal_protesto_{k}")
    for n, bueno in (("protesto1", "tribunal_protesto_c"), ("protesto2", "tribunal_protesto_m")):
        b, d = lee(f"tribunal_{n}_c"), lee(bueno); h, w = b.shape[:2]; P = PUNTOS[n] + [(q, q) for q in QUIETO]
        de, a = (np.array([p[k] for p in P], float) for k in (0, 1)); f = RBFInterpolator(a, de - a, kernel="thin_plate_spline")
        yy, xx = np.mgrid[0:h:8, 0:w:8]; c = f(np.column_stack([xx.ravel(), yy.ravel()])).reshape(*xx.shape, 2)
        D = [np.asarray(Image.fromarray(c[..., k].astype(np.float32)).resize((w, h), Image.BILINEAR, box=(-.0, 0, w/8, h/8))) for k in (0, 1)]
        Y, X = np.mgrid[0:h, 0:w]; r = np.dstack([map_coordinates(b[..., k], [Y+D[1], X+D[0]], order=1) for k in range(4)])
        m = mascara(PIEZA, (w, h)); r = r*(1-m) + d*m
        if n == "protesto1": m = mascara(PUNO, (w, h)); r = r*(1-m) + b*m
        if n == "protesto2": r[394:425, 845:869] = 0                  # restos del mentón viejo
        guarda(r, f"tribunal_{n}_c")
def rulos():
    for v, c, ang, dy, dx in (("frente", (640, 262), -2, -10, 0), ("tribunal", (870, 262), 4, -10, -10)):
        for k in ("c", "m", "a", "p", "pm", "pa"):
            n = f"{F}{v}_consejo_{k}.png"; b = Image.open(n).convert("RGBA"); e = Image.open(f"{F}{v}_normal_c.png").convert("RGBA").rotate(ang, Image.BICUBIC, center=c).transform(b.size, Image.AFFINE, (1, 0, dx, 0, 1, dy), Image.BICUBIC)
            if v == "frente":
                z = (575, 272, 612, 332); u = e.crop(z); u.alpha_composite(b.crop(z)); b.paste(u, z[:2])
                a = np.array(b); q = a[371:384, 662:690]; q[q[..., 3] < 250] = 0; q[q[..., 0] < 90] = 0       # nuca: motas fuera y el mechón entero
                d = np.asarray(e.transform(b.size, Image.AFFINE, (1, 0, -7, 0, 1, 0)))[338:372, 640:692]; q = a[338:372, 640:692]
                pelo = (d[..., :3].max(-1) < 105) & (d[..., 3] > 60) & ((q[..., 3] < 250) | (q[..., 0] < 105)); q[pelo] = d[pelo]; b = Image.fromarray(a)
                g = Image.new("L", (200, 200), 0); ImageDraw.Draw(g).polygon([(62, 18), (70, 44), (98, 86), (133, 86), (133, 0), (90, 0)], fill=255)      # punta del mechón, hasta el cuello
                g = g.resize((50, 50), Image.LANCZOS); t = Image.new("RGBA", b.size, 0); t.paste((14, 12, 16, 255), (658, 364), g); t.alpha_composite(b); b = t
            else:
                m = Image.new("L", b.size, 0); m.paste(255, (812, 279, 866, 330)); b.paste(e, (0, 0), m.filter(ImageFilter.GaussianBlur(1)))
            b.save(n, compress_level=1)
