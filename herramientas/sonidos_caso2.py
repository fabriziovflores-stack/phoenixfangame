"""Sonidos del vuelo A82 (Caso 2 HD), hechos con código: python3 herramientas/sonidos_caso2.py [solo estos…]
Son provisorios: para cambiar uno basta reemplazar el archivo en assets/sonidos/ con el mismo nombre.
Cada golpe se arma como en la realidad: un empujón muy corto (ruido) que hace sonar la cosa golpeada (sus «modos»: frecuencias que se apagan) dentro de una sala
(rebotes cortos y una cola que pierde lo agudo primero). guarda() deja cada uno al volumen que se le pide, parejo con los demás sonidos del juego (deskslam ≈ -10)."""
import numpy as np, subprocess, sys, os
SR=44100; OUT=os.environ.get("OUT","assets/sonidos"); R=np.random.default_rng(82)
T=lambda s:np.arange(int(s*SR))/SR
cae=lambda t,k:np.exp(-np.maximum(t,0)/k)*(t>=0)
def filtra(x,g): return np.fft.irfft(np.fft.rfft(x)*g(np.maximum(np.fft.rfftfreq(len(x),1/SR),1)),len(x))
def ruido(n,a,b,p=0,o=2):                      # ruido entre a y b Hz (calza consigo mismo: sirve para repetirlo sin corte); p = cuánto cae hacia lo agudo; o = qué tan brusco es el filtro
    x=filtra(R.standard_normal(n),lambda f:(1+(a/f)**(2*o))**-.5*(1+(f/b)**(2*o))**-.5*np.maximum(f,a)**-p); return x/x.std()
def conv(x,h): N=len(x)+len(h)-1; M=1<<int(np.ceil(np.log2(N))); return np.fft.irfft(np.fft.rfft(x,M)*np.fft.rfft(h,M),M)[:N]
def suma(largo,*g):                            # g = (segundo, onda, volumen)
    x=np.zeros(int(largo*SR))
    for s,y,v in g: i=int(s*SR); m=min(len(y),len(x)-i); x[i:i+m]+=y[:m]*v
    return x
def modos(fs,ks,vs=None,d=None):               # cómo suena una cosa al golpearla: frecuencias, cuánto dura cada una (s), volumen
    d=d or min(1.2,max(ks)*7); t=T(d); vs=vs or [1]*len(fs)
    return sum(v*np.sin(2*np.pi*f*t+R.uniform(0,.6))*cae(t,k) for f,k,v in zip(fs,ks,vs))/len(fs)
def empuja(ms,a,b,ch=.35): t=T(ms*8e-3); x=ruido(len(t),a,b)*cae(t,ms*1e-3); x[0]+=2; return x*ch   # el empujón: chasquido + ruido de ms milésimas
def pega(ms,a,b,fs,ks,vs=None,seco=.25,roza=0): # empujón sobre una cosa; roza = arenilla del contacto (lo agudo, que es lo que se oye en un parlante chico)
    e=empuja(ms,a,b); y=conv(e,modos(fs,ks,vs)); y/=np.abs(y).max(); y[:len(e)]+=e*seco
    if roza: n=min(len(y),int(.07*SR)); t=np.arange(n)/SR; y[:n]+=ruido(n,900,7000,.3)*cae(t,.011)*np.minimum(1,t/.0008)*roza
    return y
def sala(x,k,vol,rebotes=(4,26),agudo=1.0):    # k = cuánto dura la cola en lo medio (s); lo agudo se apaga antes
    n=int(k*7*SR); t=np.arange(n)/SR; h=sum(ruido(n,a,b)*cae(t,k*q)*v for a,b,q,v in((90,350,1.15,.8),(350,1400,1,1),(1400,4200,.6,.75*agudo),(4200,9000,.35,.4*agudo)))*np.minimum(1,t/.012)
    h/=np.sqrt((h**2).sum()); r=np.zeros(n)
    for i in range(7): r[int(R.uniform(*rebotes)*1e-3*SR)]+=R.choice([-1,1])*.75**i*.5
    r=filtra(r,lambda f:(1+(f/3800)**2)**-.5); y=conv(x,(h+r)*vol); y[:len(x)]+=x; return y
def nivelK(x,seg=.4):                          # volumen percibido (filtro K de la norma BS.1770), el trozo más fuerte de seg segundos
    z=lambda f:np.exp(-2j*np.pi*f/48000)
    k=lambda f:np.abs((1.53512485958697-2.69169618940638*z(f)+1.19839281085285*z(f)**2)/(1-1.69065929318241*z(f)+.73248077421585*z(f)**2)*(1-z(f))**2/(1-1.99004745483398*z(f)+.99007225036621*z(f)**2))
    c=np.concatenate([[0],np.cumsum(filtra(x,k)**2)]); m=min(int(seg*SR),len(x)); return -.691+10*np.log10((c[m:]-c[:-m]).max()/m+1e-12)
def guarda(n,x,nivel,tope=.89,ini=.001,fin=.03,kb=112):   # nivel = volumen percibido que debe quedar; lo que se pasa del tope se redondea, no se corta
    x=filtra(x,lambda f:(1+(32/f)**6)**-.5) if n!="avion" else x; lim=lambda y:np.where(np.abs(y)<.6*tope,y,np.sign(y)*(.6*tope+.4*tope*np.tanh((np.abs(y)-.6*tope)/(.4*tope)))); y=x/np.abs(x).max()
    for _ in range(6): y=y*10**((nivel-nivelK(lim(y)))/20)
    y=lim(y); a=int(ini*SR); y[:a]*=np.linspace(0,1,a)
    if n!="avion": f=int(fin*SR); y[-f:]*=np.linspace(1,0,f)**1.5
    subprocess.run(["ffmpeg","-y","-loglevel","error","-f","f32le","-ar",str(SR),"-ac","1","-i","-","-b:a",f"{kb}k",f"{OUT}/{n}.mp3"],input=y.astype("f4").tobytes(),check=True)

def avion():      # motor lejano y aire de cabina: 6 s que calzan consigo mismos, más un pedazo repetido (el juego repite de 0,2 a 6,2 s)
    n=6*SR; t=np.arange(n)/SR; o=lambda k,f=0:np.sin(2*np.pi*k*t/6+f)
    def zumbido(f0,ancho):                     # el zumbido no es una nota pura: tiembla un poco, como un motor de verdad
        F=np.zeros(n//2+1,complex); f=np.fft.rfftfreq(n,1/SR); z=np.exp(-((f-f0)/ancho)**2/2); F[:]=z*(R.standard_normal(len(f))+1j*R.standard_normal(len(f))); x=np.fft.irfft(F,n); return x/x.std()
    grave=ruido(n,42,190,.35,1); medio=ruido(n,150,900,.75,1); aire=ruido(n,500,2600,.6,1)
    return grave*.62*(1+.10*o(1)+.05*o(3,1))+medio*.46*(1+.09*o(2,2))+aire*.115*(1+.14*o(1,3.6)+.06*o(4,.5))+sum(zumbido(f,a)*v for f,a,v in((86,.9,.34),(129,1.2,.17),(172,1.6,.13),(258,2.4,.06)))*(1+.12*o(2,.7))
def trueno():     # chasquidos seguidos del rayo y después el cielo que rueda, cada vez más oscuro
    t=T(3.6); n=len(t); x=np.zeros(n)
    for s,v in((0,.9),(.035,.5),(.085,1),(.15,.55),(.21,.7),(.33,.4),(.46,.3)): u=t-s; x+=(ruido(n,400,8000,.25)*cae(u,.030)*1.35+ruido(n,90,900,.3)*cae(u,.07)*.9)*v
    olas=sum(v*np.exp(-((t-s)/a)**2) for s,a,v in((.22,.2,1),(.62,.22,.7),(1.05,.25,.85),(1.6,.3,.55),(2.25,.4,.35),(2.9,.4,.16)))
    r=ruido(n,36,120,.3)*olas*.62+ruido(n,95,480,.5)*olas*cae(t,1.6)*.85+ruido(n,350,2200,.7)*olas*cae(t,.7)*.42
    return np.tanh((x*.85+r*.72)*.7)*np.minimum(1,(3.6-t)/.7)
def amartilla():  # dos golpes de metal chico: el seguro y el martillo que queda trabado
    c=lambda k:pega(.5*k,700,11000,(240*k**.2,655,1190,1880,2710,3950,5600),(.012,.013,.014,.013,.011,.009,.006),(.6,1.2,1.1,1.1,1.3,1.7,1.6),.7,.30)
    t=T(.13); resorte=ruido(len(t),1800,6500)*(t/.13)**1.7*(.6+.4*np.sign(np.sin(2*np.pi*105*t)))
    return sala(suma(.62,(.015,c(.8),.45),(.055,resorte,.035),(.19,c(1.3),1),(.212,c(.7),.35)),.085,.5,(3,16))
def disparo():    # estallido seco; la bodega metálica responde y se apaga rápido
    t=T(.5); n=len(t); golpe=np.sin(2*np.pi*(58*t+95*.045*(1-cae(t,.045))))*cae(t,.085)
    x=ruido(n,900,15000)*cae(t,.006)*1.9+ruido(n,250,6000,.15)*cae(t,.026)*1.25+ruido(n,90,900,.3)*cae(t,.055)*.55+golpe*.95; k=int(.0004*SR); x[:k]+=2.6; x[k:2*k]-=1.6
    x=np.tanh(x*1.05); chapa=conv(x,modos((171,263,407,588,853,1230,1710,2390),(.17,.15,.13,.11,.085,.06,.045,.03),(1,1,1.1,.9,.7,.5,.35,.22)))
    y=sala(x,.095,.50,(2.5,21),1.3); m=min(len(y),len(chapa)); y[:m]+=chapa[:m]*(.20/np.abs(chapa).max()); return y
def paso(peso=1,tono=1,duro=.5,punta=.075):    # taco, piso que suena hueco y la punta del zapato
    q=lambda:R.uniform(.95,1.05); taco=pega(2.2,150,3200+2500*duro,[f*tono*q() for f in(88,141,226,352,515,790,1240)],(.036,.030,.022,.017,.013,.010,.007),(1.35*peso,1.35*peso,1.5,1.35,1.2,.9*duro*2,.7*duro*2),.28+.3*duro,.20+.22*duro)
    pie=pega(3.5,300,4200,[f*tono*q() for f in(180,310,560,980)],(.022,.018,.012,.008),(1,1,.9,.8),.45,.22); return suma(.3,(0,taco,1),(punta,pie,.30))
def pasos(): return sala(suma(2.1,*[(.05+i*.5+R.uniform(-.012,.012),paso(1,1+.06*(i%2),.45),.92-.1*(i%2)) for i in range(4)]),.08,.26)
def pasosprisa(): return sala(suma(1.7,*[(.03+i*.21+R.uniform(-.008,.008),paso(.8,1.12+.07*(i%2),.6,.055),.55+.065*i) for i in range(7)]),.075,.24)
def pasoslejos():                              # se va: cada paso más bajo, más opaco y con más sala
    x=np.zeros(int(3*SR)); lejos=np.zeros_like(x)
    for i in range(6): p=paso(1,1+.05*(i%2),.45); c=4200*.62**i+350; y=suma(3,(.05+i*.46+R.uniform(-.01,.01),filtra(p,lambda f:(1+(f/c)**2)**-.5),.86*.70**i)); x+=y; lejos+=y*(.35+.16*i)
    y=sala(lejos,.13,1.0); y=y-np.pad(lejos,(0,len(y)-len(x))); y[:len(x)]+=x; return y[:int(3.75*SR)]
def botas():                                   # taco firme y sin apuro, con el roce de la capa
    q=lambda:R.uniform(.97,1.03)
    def bota(i): b=pega(1.2,250,7500,[f*q()*(1+.05*(i%2)) for f in(78,124,205,415,680,1060,1620,2450)],(.052,.040,.026,.019,.015,.011,.008,.006),(1.7,1.5,1.5,1.4,1.4,1.25,1.0,.7),.6,.36); return suma(.3,(0,b,1),(.105,pega(3,300,5000,(230,470,860,1500),(.02,.016,.011,.007),None,.4,.2),.26))
    capa=lambda:ruido(int(.42*SR),350,2600,.4)*np.hanning(int(.42*SR))**1.5
    return sala(suma(3.6,*[(.05+i*.66,bota(i),1) for i in range(5)],*[(.22+i*.66,capa(),.020) for i in range(5)]),.12,.34)[:int(4.5*SR)]
def puerta():     # manilla, bisagra que rechina a tirones y la hoja que topa
    manilla=pega(1,300,8000,(212,318,742,1190,1830,2730),(.05,.06,.045,.032,.02,.012),(.9,1.2,1.2,1.2,1,.8),.45,.10); t=T(1.0); n=len(t); vel=np.cumsum(46+26*np.sin(2*np.pi*(.9*t+.1))+9*ruido(n,1,7))/SR
    imp=np.zeros(n); k=np.flatnonzero(np.diff(np.floor(vel))>0); imp[k]=R.uniform(.45,1,len(k)); rech=conv(imp,modos((365,590,905,1370,2060,2980),(.018,.016,.013,.009,.006,.004),(1.3,1.1,1,.8,.5,.3)))[:n]; rech/=np.abs(rech).max()
    tope=pega(3,60,2200,(64,97,143,229,371,540,812),(.13,.12,.11,.09,.07,.05,.035),(.8,1.1,1.2,1.3,1.4,1.3,1.1),.4,.20)
    return sala(suma(1.9,(.004,manilla,.75),(.07,pega(1,400,7000,(420,980,1650),(.03,.02,.012),None,.4),.3),(.26,rech*np.sin(np.pi*t)**.8*(.6+.4*np.abs(np.sin(2*np.pi*1.7*t))),.72),(1.27,tope,.85),(1.33,manilla,.2)),.15,.55)[:int(2.95*SR)]
def objetos():    # busca entre cajas: telas, cartón, una hebilla
    def roce(d,v=1): n=int(d*SR); return ruido(n,260,3600,.35)*np.hanning(n)**.8*(.55+.45*np.clip(ruido(n,3,16),-1,1))*v
    caja=lambda k:pega(3,120,3000,[f*k for f in(118,176,262,405,640,1010)],(.036,.032,.026,.019,.013,.008),(1.3,1.4,1.3,1.1,.9,.7),.45,.10)
    hebilla=pega(.6,1200,9000,(1530,2310,3380,4700),(.03,.024,.016,.01),None,.3)
    return sala(suma(2.1,(0,roce(.45),.19),(.41,caja(1),.85),(.52,roce(.2),.14),(.76,roce(.32),.17),(1.03,caja(1.35),.7),(1.10,hebilla,.10),(1.16,hebilla,.05),(1.28,roce(.5),.21),(1.74,caja(.9),.9),(1.80,caja(1.5),.25)),.075,.38)[:int(2.7*SR)]
def paginas():    # cada hoja: se levanta, cruje y cae
    def hoja(d):
        n=int(d*SR); t=np.arange(n)/SR; arr=np.zeros(n); k=R.integers(0,n,int(d*620)); arr[k]=R.uniform(-1,1,len(k)); cruje=filtra(arr,lambda f:(1+(900/f)**4)**-.5*(1+(f/7000)**2)**-.5); cruje/=np.abs(cruje).max()
        e=np.sin(np.pi*np.minimum(1,t/d)**.75)**1.3; return (ruido(n,750,7500,.45)*.25+cruje*.75)*e
    cae_=lambda:ruido(int(.09*SR),220,1700,.4)*cae(T(.09),.014)*np.minimum(1,T(.09)/.003)*.5
    g=[]
    for i in range(11): s=.02+i*.165+R.uniform(0,.03); d=R.uniform(.11,.16); v=R.uniform(.65,1); g+=[(s,hoja(d),v),(s+d*.86,cae_(),.42*v)]
    return sala(suma(1.95,*g),.03,.25)[:int(2*SR)]
def turbulencia():# el avión cae y golpea: sacudones con cuerpo, fuselaje que cruje y compartimientos que tiritan
    t=T(2.6); n=len(t); g=((.10,1),(.42,.5),(.80,.85),(1.18,.45),(1.55,.62),(2.02,.3)); fuerza=sum(v*np.where(t<s,np.exp(-((t-s)/.05)**2),cae(t-s,.26)) for s,v in g); fuerza=np.minimum(fuerza,1.15)
    bajon=lambda:(lambda u:(ruido(len(u),42,150,.2)*.62+np.sin(2*np.pi*(54*u+22*.07*(1-cae(u,.07))))*.38)*cae(u,.17)*np.minimum(1,u/.012))(T(.9)); chapa=lambda:pega(6,50,900,(83,127,188,274,402,610,930),(.12,.11,.09,.07,.05,.035,.02),(1.0,1.4,1.6,1.5,1.2,.9,.6),.3,.06)
    x=suma(2.6,*[(s,bajon(),v*.62) for s,v in g],*[(s+.012,chapa(),v) for s,v in g])+(ruido(n,45,230,.3)*.17+ruido(n,170,1600,.6)*.16)*fuerza
    s=.09
    while s<2.45: v=float(fuerza[int(s*SR)])*R.uniform(.4,1); x+=suma(2.6,(s,pega(.8,500,6000,[f*R.uniform(.93,1.07) for f in(510,860,1340,2080,3100)],(.018,.015,.011,.007,.004),(1.1,1.2,1.2,1,.7),.5,.16),v*.30)); s+=R.uniform(.022,.055)
    return np.tanh(x*1.1)*np.minimum(1,(2.6-t)/.35)
def choque():     # dos cuerpos con uniforme que se topan: golpe sordo, tela y un paso atrás
    tela=lambda d:ruido(int(d*SR),280,3200,.4)*np.hanning(int(d*SR))**.7; n=int(.16*SR); u=np.arange(n)/SR
    cuerpo=pega(7,70,1500,(86,128,187,268,395,620),(.036,.033,.027,.020,.014,.010),(1.7,1.8,1.6,1.2,.8,.5),.3)
    return sala(suma(.6,(0,cuerpo,1),(.004,ruido(n,350,4000,.3)*cae(u,.028),.20),(.05,tela(.22),.06),(.21,paso(.7,1.1,.4),.20),(.27,tela(.26),.035)),.05,.22)[:int(1.05*SR)]

#        volumen percibido, y ajustes
# --- Caso 2 v14 (también provisorios) ---
def junta(largo,*g): return sala(suma(largo,*g),.07,.3,(3,14))
def clic(): return junta(.35,(.01,pega(.6,900,9000,(820,1650,2900,4700),(.012,.01,.008,.006),None,.6,.2),1))
def cronometro(): x=pega(.4,1500,12000,(2100,3400,5200,7300),(.02,.018,.012,.008),None,.6,.15); return junta(.4,(.01,x,.55),(.085,x,1))
def clac(): return junta(.4,(.01,pega(1.5,300,5000,(210,430,900,1700),(.03,.022,.014,.008),None,.5,.3),1))
def pasador(): x=pega(1,600,9000,(520,1100,2300,3900),(.02,.018,.012,.008),None,.5,.3); return junta(.75,(.01,x,.7),(.17,x,.75),(.36,pega(2,250,6000,(260,700,1500),(.04,.02,.012),None,.5,.3),1))      # dos saltos y el tope
def tazas():
    y=lambda f:pega(.5,1500,11000,(f,f*2.32,f*3.9,f*5.1),(.11,.07,.04,.03),(1,.6,.4,.3),.3); return junta(1.3,*[(s,y(f),v) for s,f,v in((.02,1450,1),(.12,1820,.7),(.2,1300,.9),(.36,2050,.6),(.55,1610,.5),(.8,1900,.25))])
def fosforo():
    n=int(1.5*SR); t=np.arange(n)/SR; r=ruido(n,1800,9000,.2); return junta(1.6,(.01,r*((t<.17)*np.minimum(1,t/.03)*.5+cae(t-.17,.16)*1.3+cae(t-.17,.6)*.18),1))
def lapiz():
    n=int(1.5*SR); t=np.arange(n)/SR; x=ruido(n,1500,7000,.3); e=sum(np.exp(-((t-s)/a)**2) for s,a in((.08,.05),(.2,.04),(.33,.06),(.52,.04),(.63,.05),(.8,.07),(1.02,.04),(1.15,.05),(1.3,.05))); return junta(1.6,(0,x*e*(.7+.3*np.sin(2*np.pi*70*t)),1))
def apagon():     # un chasquido y todo lo eléctrico que se cae
    t=T(1.3); f=170*np.exp(-t/.5)+28; z=np.sin(2*np.pi*np.cumsum(f)/SR); return junta(1.6,(.01,pega(1,300,8000,(190,460,1200),(.05,.03,.012),None,.6,.3),1),(.03,(z+.4*np.sign(z))*cae(t,.38)*.5,1))
def timbre():     # teléfono antiguo: dos toques
    t=T(.75); k=(np.sin(2*np.pi*11*t)>0)*1.; x=(np.sin(2*np.pi*1320*t)+.7*np.sin(2*np.pi*1660*t)+.3*np.sin(2*np.pi*3300*t))*(.35+.65*k)*np.minimum(1,t/.01)*np.minimum(1,(.75-t)/.12); return junta(1.9,(.02,x,1),(1.0,x,1))
TODOS={"clic":(clic,-20,{}),"cronometro":(cronometro,-17.5,{}),"clac":(clac,-18,{}),"pasador":(pasador,-18.5,{}),"tazas":(tazas,-17,{}),"fosforo":(fosforo,-20,{}),"lapiz":(lapiz,-23,{}),"apagon":(apagon,-15.5,{}),"timbre":(timbre,-20,{}),"avion":(avion,-21,dict(ini=.12)),"trueno":(trueno,-12.5,dict(ini=.0015,fin=.05)),"amartilla":(amartilla,-18.5,{}),"disparo":(disparo,-10.5,dict(ini=.0002,tope=.72,fin=.08)),"pasos":(pasos,-18.5,{}),"pasosprisa":(pasosprisa,-17.5,{}),
 "pasoslejos":(pasoslejos,-19,{}),"botas":(botas,-16.5,{}),"puerta":(puerta,-15,{}),"objetos":(objetos,-18.5,{}),"paginas":(paginas,-20,{}),"turbulencia":(turbulencia,-12.5,{}),"choque":(choque,-14.5,{})}
if __name__=="__main__":
    for i,(n,(f,v,k)) in enumerate(TODOS.items()):
        R=np.random.default_rng([82,i])            # cada sonido con su propio azar: rehacer uno no cambia los demás
        if len(sys.argv)<2 or n in sys.argv[1:]:
            x=f(); guarda(n,np.concatenate([x,x[:SR//2]]) if n=="avion" else x,v,**k)
