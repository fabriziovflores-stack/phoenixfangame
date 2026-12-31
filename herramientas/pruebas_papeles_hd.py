"""Los dos papeles dibujados con código (la nota de Reaper y la carpeta de Oliver), a la manera de los dibujos del dueño:
hoja inclinada, línea fina oscura, luz desde arriba a la izquierda. Solo renglones: ningún texto que se lea.
Uso: python3 herramientas/pruebas_papeles_hd.py  -> assets-hd/pruebas/nota-reaper.svg y expediente-luck.svg"""
import math, random, sys
L="#3f342d"                                                                     # la línea de contorno
f=lambda p:f"{p[0]:.1f} {p[1]:.1f}"
mez=lambda a,b,t:(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)
def hoja(filas):
    """Papel en perspectiva: filas = [(v, izquierda, derecha)…]; devuelve P(u,v) -> punto del dibujo"""
    def P(u,v):
        for (v0,a,b),(v1,c,d) in zip(filas,filas[1:]):
            if v<=v1 or v1==filas[-1][0]: t=(v-v0)/(v1-v0); return mez(mez(a,b,u),mez(c,d,u),t)
    return P
def poli(ps,r=0):
    """Contorno cerrado con las esquinas redondeadas (r en píxeles, uno para todas o una lista)"""
    n=len(ps); r=r if isinstance(r,list) else [r]*n; o=[]
    for i,p in enumerate(ps):
        a,b=ps[i-1],ps[(i+1)%n]
        if not r[i]: o.append(f"{'L' if o else 'M'}{f(p)}"); continue
        q=[mez(p,s,min(.5,r[i]/math.dist(p,s))) for s in (a,b)]; o.append(f"{'L' if o else 'M'}{f(q[0])}Q{f(p)} {f(q[1])}")
    return "".join(o)+"z"
def curva(ps):
    """Línea suave que pasa por todos los puntos"""
    o=f"M{f(ps[0])}"
    for i in range(len(ps)-1):
        a,b,c,d=ps[max(i-1,0)],ps[i],ps[i+1],ps[min(i+2,len(ps)-1)]
        o+=f"C{f((b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6))} {f((c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6))} {f(c)}"
    return o
def luz(i,a,b,cs): return f'<linearGradient id="{i}" gradientUnits="userSpaceOnUse" x1="{a[0]:.0f}" y1="{a[1]:.0f}" x2="{b[0]:.0f}" y2="{b[1]:.0f}">'+"".join(f'<stop offset="{t}" stop-color="{c}"'+(f' stop-opacity="{o}"' if o<1 else '')+'/>' for t,c,o in cs)+'</linearGradient>'
def raya(d,c,w,o=1): return f'<path fill="none" stroke="{c}" stroke-width="{w}"'+(f' opacity="{o}"' if o<1 else '')+f' d="{d}"/>'
def lleno(d,c,o=1): return f'<path fill="{c}"'+(f' opacity="{o}"' if o<1 else '')+f' d="{d}"/>'
def fibras(P,n,c,az,u=(.03,.97),v=(.03,.97)):
    """Textura leve del papel"""
    d=""
    for _ in range(n):
        a,b=az.uniform(*u),az.uniform(*v); t=az.uniform(0,6.3); l=az.uniform(.008,.022); d+=f"M{f(P(a,b))}L{f(P(min(max(a+l*math.cos(t),u[0]),u[1]),min(max(b+l*math.sin(t),v[0]),v[1])))}"
    return raya(d,c,1.6,.12)
def letra(P,u,v,ancho,alto,az):
    """Una palabra a mano que no dice nada: lazos parecidos a los de la letra corrida"""
    n=max(2,round(ancho/.021)); ps=[(u,v-alto*.2)]
    for k in range(n):
        x=u+ancho*(k+.15)/n; g=az.random(); h=alto*(2.0 if g<.2 else 1.0*az.uniform(.8,1.1)); b=alto*(.9 if g>.88 else 0); s=ancho/n
        ps+=[(x+s*.32,v-h),(x+s*.12,v-h*.92) if g<.2 else (x+s*.2,v-h*.55),(x+s*.22,v+b),(x+s*.62,v-alto*.08)]
    ps.append((u+ancho+.012,v-alto*.35)); return curva([P(a+(v-b)*.32,b) for a,b in ps])

def marco(ps):
    """Encuadre centrado, con el dibujo del mismo tamaño que los demás (872 de 900)"""
    x,y=[p[0] for p in ps],[p[1] for p in ps]; l=(max(max(x)-min(x),max(y)-min(y))+5)*900/872
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{(min(x)+max(x)-l)/2:.0f} {(min(y)+max(y)-l)/2:.0f} {l:.0f} {l:.0f}"><defs>'

def nota():
    az=random.Random(7)
    F=[(0,(300,58),(800,112)),(1/3,(228,287),(748,349)),(2/3,(170,528),(690,592)),(1,(88,748),(618,836))]; P=hoja(F)
    borde=poli([P(0,0),P(.87,0),P(1,.1),P(1,1/3),P(1,2/3),P(1,1),P(0,1),P(0,2/3),P(0,1/3)],[7,0,0,0,0,8,7,0,0])
    s=[marco([P(0,0),P(1,.1),P(0,1),P(1,1),(P(1,1)[0]+5,P(1,1)[1]+9)]),
       luz("a",P(.35,0),P(.45,1/3),[(0,"#f4eddc",1),(.6,"#efe7d5",1),(1,"#ddd2bb",1)]),
       luz("b",P(.4,1/3),P(.5,2/3),[(0,"#fbf6e8",1),(.45,"#f1e9d8",1),(1,"#e9e0cc",1)]),
       luz("c",P(.45,2/3),P(.55,1),[(0,"#d6cab2",1),(.3,"#e6dcc7",1),(1,"#eee6d4",1)]),
       luz("d",P(0,.5),P(1,.55),[(0,"#fff",.35),(.25,"#fff",0),(.7,"#8a7450",0),(1,"#8a7450",.2)]),
       luz("e",P(.87,0),P(.9,.12),[(0,"#cdbf9f",1),(1,"#efe6d2",1)]),
       f'<clipPath id="p"><path d="{borde}"/></clipPath></defs>',
       f'<path transform="translate(5 9)" fill="#b9ab8d" stroke="{L}" stroke-width="3.5" stroke-linejoin="round" d="{borde}"/>',        # el grosor de la hoja, que venía doblada
       '<g clip-path="url(#p)">']
    for i,(a,b) in zip("abc",((0,1/3),(1/3,2/3),(2/3,1))): s.append(lleno(poli([P(-.05,a-.002),P(1.05,a-.002),P(1.05,b),P(-.05,b)]),f"url(#{i})"))
    s.append(fibras(P,120,"#8b7650",az))
    s.append(raya("".join(f"M{f(P(0,v))}L{f(P(1,v))}" for v in [.2+.052*k for k in range(14)]),"#8ea6c4",2,.6)); s.append(raya(f"M{f(P(.115,0))}L{f(P(.115,1/3))}L{f(P(.115,2/3))}L{f(P(.115,1))}","#c9777a",2.4,.6))
    # lo escrito: un título subrayado, el cuerpo y la firma
    t=letra(P,.27,.118,.17,.021,az)+letra(P,.475,.118,.06,.021,az)+letra(P,.57,.118,.16,.021,az)
    for k,(ini,fin) in ((0,(.2,.9)),(1,(.155,.93)),(2,(.155,.62)),(4,(.2,.92)),(5,(.155,.9)),(6,(.155,.94)),(7,(.155,.91)),(8,(.155,.58))):
        u=ini; v=.2+.052*k-.004
        while u<fin-.03: w=min(az.uniform(.05,.15),fin-u); t+=letra(P,u,v,w,.0165,az); u+=w+.034
    s.append(raya(t,"#2b3a6e",3.4)); s.append(raya(f"M{f(P(.25,.142))}C{f(P(.4,.137))} {f(P(.6,.15))} {f(P(.76,.139))}","#2b3a6e",3.4))
    fi=[(.5,.86),(.535,.775),(.555,.80),(.52,.875),(.575,.83),(.6,.845),(.615,.825),(.635,.85),(.66,.822),(.675,.85),(.70,.77),(.715,.80),(.70,.86),(.735,.835),(.75,.852),(.775,.828),(.80,.85),(.86,.825),(.91,.832)]
    s.append(raya(curva([P(*q) for q in fi])+curva([P(*q) for q in [(.47,.905),(.62,.885),(.8,.888),(.87,.877),(.7,.905),(.62,.915)]]),"#2b3a6e",4.2))
    # pliegues: sombra a un lado y luz al otro
    for v,w in ((1/3,1),(2/3,-1)):
        s.append(raya(f"M{f(P(0,v))}L{f(P(1,v))}","#7d6b4c",3,.55)); s.append(raya(f"M{f(P(0,v+.006*w))}L{f(P(1,v+.006*w))}","#fffaf0",3.5,.85))
    s.append(lleno(borde,"url(#d)"))
    e=[P(.87,0),P(1,.1),P(.885,.108)]; s.append(lleno(poli([e[0],e[1],P(.862,.128)]),"#6d5a3c",.22)); s.append("</g>")
    s.append(f'<g stroke="{L}" stroke-linejoin="round"><path fill="none" stroke-width="3.6" d="{borde}"/><path fill="url(#e)" stroke-width="3" d="{poli(e,[0,0,9])}"/></g></svg>')
    return "".join(s)

def carpeta():
    az=random.Random(3); P=hoja([(0,(272,96),(812,152)),(1,(76,716),(668,804))])
    s=[marco([P(0,1.025),P(1.03,1.03),P(1.03,-.015),P(.535,-.085),P(.245,-.05)]),
       luz("a",P(.1,0),P(.9,1),[(0,"#edc88b",1),(.35,"#dfb576",1),(1,"#c59657",1)]), luz("b",P(0,0),P(1,1),[(0,"#cda062",1),(1,"#a97c42",1)]),
       luz("c",P(.2,0),P(.8,1),[(0,"#f7f1e3",1),(1,"#ddd3be",1)]), luz("e",P(.2,.3),P(.8,.55),[(0,"#fdf9ee",1),(1,"#e9e1ce",1)]),
       luz("d",P(0,.5),P(1,.62),[(0,"#5a3b14",.3),(.055,"#5a3b14",.05),(.07,"#fff",.3),(.16,"#fff",.06),(.6,"#fff",0),(1,"#5a3b14",.2)]),'</defs>',
       f'<g stroke="{L}" stroke-width="3.6" stroke-linejoin="round">']
    # tapa de atrás con su lengüeta
    s.append(f'<path fill="url(#b)" d="{poli([P(0,-.015),P(.5,-.015),P(.535,-.085),P(.87,-.085),P(.905,-.015),P(1.03,-.015),P(1.03,1.03),P(0,1.025)],[10,8,14,14,8,12,14,12])}"/>')
    # hojas que se asoman
    for a,b,c,d in ((.03,.0,1.016,1.012),(.03,.012,1.006,1.004)): s.append(f'<path fill="url(#c)" stroke-width="2.6" d="{poli([P(a,b),P(c-.012,b+.004),P(c,d),P(a,d)],[4,7,7,4])}"/>')
    tapa=poli([P(0,.05),P(.985,.05),P(.985,.992),P(0,1.0)],[10,20,22,12]); s.append(f'<path fill="url(#a)" d="{tapa}"/></g>')
    s.append(f'<clipPath id="p"><path d="{tapa}"/></clipPath><g clip-path="url(#p)">'); s.append(fibras(P,150,"#6b4617",az,(.02,.97),(.07,.98))); s.append(lleno(tapa,"url(#d)"))
    s.append(raya(f"M{f(P(.062,.05))}L{f(P(.062,1))}","#7a5423",3,.7)); s.append(raya(f"M{f(P(.071,.05))}L{f(P(.071,1))}","#ffe9bd",3,.7))                 # doblez del lomo
    s.append(raya(f"M{f(P(.02,.066))}L{f(P(.965,.066))}","#ffe9bd",3.5,.75)); s.append("</g>")
    # etiqueta: una franja y renglones
    et=[P(.2,.27),P(.84,.27),P(.84,.52),P(.2,.52)]; s.append(lleno(poli([(x+7,y+9) for x,y in et],8),"#5a3b14",.28)); s.append(f'<path fill="url(#e)" stroke="{L}" stroke-width="2.8" stroke-linejoin="round" d="{poli(et,8)}"/>')
    s.append(lleno(poli([P(.225,.295),P(.815,.295),P(.815,.345),P(.225,.345)],4),"#34406f"))
    def trazos(v,cs,c,w=.017): return "".join(lleno(poli([P(a,v-w),P(b,v-w),P(b,v+w),P(a,v+w)],2),c) for a,b in cs)
    s.append(trazos(.395,((.25,.40),(.42,.60)),"#8d857a")); s.append(trazos(.445,((.25,.33),(.35,.47),(.49,.56),(.58,.72)),"#a59d90",.012)); s.append(trazos(.485,((.25,.37),(.39,.45),(.47,.60)),"#a59d90",.012))
    # timbre del tribunal, sin letras, como el de los informes del dueño
    c=P(.76,.8); r=lambda k,w:f'<ellipse cx="{c[0]:.0f}" cy="{c[1]:.0f}" rx="{46*k:.1f}" ry="{43*k:.1f}" fill="none" stroke="#a8362f" stroke-width="{w}"/>'
    s.append('<g opacity=".8">'+r(1,5)+r(.76,3)+raya("".join(f"M{c[0]-a:.0f} {c[1]+b-a*.1:.0f}L{c[0]+a:.0f} {c[1]+b+a*.1:.0f}" for a,b in ((25,-13),(33,0),(25,13))),"#a8362f",5)+'</g>')
    # clip de metal
    k=lambda *q:curva([P(a,b) for a,b in q]); cl=k((.215,.135),(.215,.04),(.222,-.012),(.245,-.03),(.268,-.012),(.275,.04),(.275,.17),(.268,.2),(.25,.212),(.232,.2),(.2265,.16),(.2265,.07),(.233,.045),(.2455,.036),(.2575,.045),(.263,.07),(.263,.15))
    s.append(f'<g stroke-linecap="round">{raya(cl,"#5a3b14",15,.25).replace("<path","<path transform=%stranslate(5 6)%s"%(chr(34),chr(34)))}{raya(cl,L,13.5)}{raya(cl,"#a3a1a3",8)}{raya(cl,"#ecebec",3)}</g></svg>')
    return "".join(s)
D=sys.argv[1] if len(sys.argv)>1 else "assets-hd/pruebas"
for n,d in (("nota-reaper",nota()),("expediente-luck",carpeta())):
    open(f"{D}/{n}.svg","w").write(d+"\n"); print(n,len(d))
