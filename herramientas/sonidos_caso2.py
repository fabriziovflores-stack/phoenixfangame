"""Sonidos del vuelo A82 (Caso 2 HD), hechos con código: python3 herramientas/sonidos_caso2.py
Son provisorios: para cambiar uno basta reemplazar el archivo en assets/sonidos/ con el mismo nombre."""
import numpy as np, subprocess
SR=44100; R=np.random.default_rng(82)
def banda(n,a,b,p=0):                       # ruido entre a y b Hz (periódico: sirve para repetirlo sin corte); p = cuánto cae hacia lo agudo
    F=np.fft.rfft(R.standard_normal(n)); f=np.fft.rfftfreq(n,1/SR); g=1/(1+(a/np.maximum(f,1))**6)/(1+(f/b)**6)*np.maximum(f,20)**-p
    x=np.fft.irfft(F*g,n); return x/np.abs(x).max()
T=lambda s:np.arange(int(s*SR))/SR
cae=lambda t,k:np.exp(-t/k)
def suma(largo,*golpes):                    # golpes = (segundo, onda, volumen)
    x=np.zeros(int(largo*SR))
    for s,y,v in golpes: i=int(s*SR); m=min(len(y),len(x)-i); x[i:i+m]+=y[:m]*v
    return x
def eco(x,seg,vol,cola=.5):                 # sala: cola de ruido que se apaga
    n=int(cola*SR*3); h=banda(n,150,3500)*cae(np.arange(n)/SR,seg); h/=np.sqrt((h**2).sum()); N=len(x)+n
    return np.fft.irfft(np.fft.rfft(x,N)*np.fft.rfft(h,N),N)*vol+np.pad(x,(0,n))
def metal(d,fs,k):
    t=T(d); return sum(np.sin(2*np.pi*f*t+i)*cae(t,k/(1+i*.35)) for i,f in enumerate(fs))/len(fs)
def paso(peso=1,tono=95):
    t=T(.22); return (np.sin(2*np.pi*tono*t*(1-t*.9))*cae(t,.035)*peso+banda(len(t),300,2600)*cae(t,.014)*.55+banda(len(t),1200,5000)*cae(np.abs(t-.055),.01)*.16)
def guarda(n,x,vol=.8,kb=96):
    x=np.tanh(x/np.abs(x).max()*1.15)*vol; f=min(200,len(x)//50); x[-f:]*=np.linspace(1,0,f) if n!="avion" else 1
    subprocess.run(["ffmpeg","-y","-loglevel","error","-f","f32le","-ar",str(SR),"-ac","1","-i","-","-b:a",f"{kb}k",f"assets/sonidos/{n}.mp3"],input=x.astype("f4").tobytes(),check=True)
# Motor: 6 s que calzan consigo mismos, más un pedazo repetido (el juego repite de 0,2 a 6,2 s)
n=6*SR; t=np.arange(n)/SR; m=banda(n,40,420,.7)*.8+banda(n,500,2200,.8)*.12+sum(np.sin(2*np.pi*f*t)*v for f,v in((78,.16),(81,.13),(156,.07),(234,.04)))*(1+.18*np.sin(2*np.pi*t/3))
guarda("avion",np.concatenate([m,m[:SR//2]]),.42)
t=T(3.6); tr=banda(len(t),30,300,.8)*(np.minimum(1,t/.05)*cae(t,1.0))*(1+.6*banda(len(t),1,9))+banda(len(t),300,5000,.5)*cae(t,.13)*.8; guarda("trueno",tr,.85)
clic=lambda k,fs:metal(.12,fs,.018)+banda(int(.12*SR),1500,8000)*cae(T(.12),k)
guarda("amartilla",eco(suma(.6,(.02,clic(.006,(2100,3370,4900)),.7),(.05,banda(int(.12*SR),2000,7000)*np.hanning(int(.12*SR)),.12),(.2,clic(.01,(1450,2600,4100)),1)),.09,.25,.2),.7)
t=T(1.2); d=banda(len(t),200,9000,.2)*cae(t,.035)*1.3+np.sin(2*np.pi*(150*cae(t,.05)+42)*t)*cae(t,.14)+banda(len(t),60,900,.5)*cae(t,.2)*.7; x=eco(d*1.6,.38,.5,.7)[:int(1.3*SR)]; guarda("disparo",x*np.minimum(1,(1.3-np.arange(len(x))/SR)/.6),.97)
guarda("pasos",eco(suma(2.1,*[(.05+i*.5,paso(1,95+(i%2)*9),.9-.1*(i%2)) for i in range(4)]),.12,.3,.2),.6)
guarda("pasosprisa",eco(suma(1.7,*[(.03+i*.21,paso(.9,110+(i%2)*12),.55+.06*i) for i in range(7)]),.1,.3,.2),.65)
guarda("pasoslejos",eco(suma(3,*[(.05+i*.46,paso(1,92+(i%2)*8),.8*.68**i) for i in range(6)]),.16,.45,.25),.55)
bota=lambda k:paso(1.5,74+k)+np.pad(metal(.05,(3100,4300),.01)*.1,(int(.05*SR),int(.12*SR)+5))[:int(.22*SR)]
guarda("botas",eco(suma(3.6,*[(.05+i*.66,bota((i%2)*6),1) for i in range(5)]),.2,.5,.3),.75)
t=T(1.0); chirrido=np.sin(2*np.pi*np.cumsum(330+90*np.sin(2*np.pi*1.3*t)+25*banda(len(t),3,20))/SR)*np.sin(np.pi*t)**1.5*(.5+.5*np.sign(np.sin(2*np.pi*46*t)))
guarda("puerta",eco(suma(1.9,(.0,metal(.4,(310,742,1190,2230),.07),1),(.0,banda(int(.1*SR),400,4000)*cae(T(.1),.02),.6),(.22,chirrido,.22),(1.25,metal(.6,(142,371,633),.16),.9)),.25,.5,.35),.7)
roce=lambda d:banda(int(d*SR),500,2800)*np.hanning(int(d*SR))
guarda("objetos",eco(suma(2.1,(.0,roce(.45),.45),(.42,paso(1.2,130),.8),(.75,roce(.3),.4),(1.02,paso(.8,190),.7),(1.12,metal(.2,(820,1530),.05),.25),(1.3,roce(.5),.5),(1.75,paso(1.1,115),.7)),.08,.25,.2),.6)
hoja=lambda d:banda(int(d*SR),1400,8500)*np.hanning(int(d*SR))**.6*(1+.7*banda(int(d*SR),30,90))
guarda("paginas",suma(2.0,*[(.02+i*.165+R.uniform(0,.03),hoja(R.uniform(.11,.17)),R.uniform(.6,1)) for i in range(11)]),.5)
t=T(2.6); tu=banda(len(t),22,170,.5)*np.hanning(len(t))**.5*(1+.8*banda(len(t),4,14))
guarda("turbulencia",suma(2.6,(0,tu,1),*[(.25+i*.23+R.uniform(0,.06),metal(.12,(R.uniform(500,900),R.uniform(1300,2100)),.02),.13) for i in range(9)]),.85)
guarda("choque",eco(suma(.6,(.0,paso(1.7,82),1),(.02,roce(.16),.7),(.17,paso(.9,120),.4)),.07,.2,.15),.85)
