import os; RAIZ=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import re,json
M=[""]+open(RAIZ+'/docs/caso2-hd-la-muerte-blanca-v14.md').read().split('\n')
# Montaje HD: retirar las réplicas que dependían de los cuatro gags
# sin renumerar el original ni contarlas como omisiones en arma.py.
for n in (459, 475, 2612, 2614, 2740, 2742, 3161):
    M[n] = ''
for n, final in [(2610, ' Ponte ahí un momento. ¿Voy bien?'),
                 (3157, ' Voy a ir buscando las gafas.')]:
    if not M[n].endswith(final):
        raise ValueError(f'Revisar el corte de la línea {n}')
    M[n] = M[n][:-len(final)]
IDS='nota tarjeta libreta pilas diario plano carta estuche apunte fosforo equipaje telefono gastadas carpeta autopsia planobodega foto rifle parte'.split()
EX={}
for i,l in enumerate(M):
    m=re.match(r'> \*\*Expediente (\d+) · (.+?)\*\*',l)
    if m and int(m[1])<=19:
        t=[]; j=i+1
        while M[j].startswith('> ') and not M[j].startswith('> **'): t.append(M[j][2:].strip()); j+=1
        EX[IDS[int(m[1])-1]]=(m[2],' '.join(t))
limpia=lambda t:t.replace('…','...').replace('... ...','...').strip()
NOM={'Cross':'justo','Remi':'remi','Bluff':'bluff','Reaper':'reaper','Hertz':'hertz','Bertha':'bertha','Nora':'comandante','Juez':'juez','Raskolnikov':'fiscal'}
FEM={'Remi','Bertha','Nora'}
def auto(q,t,pre):
    e=t=='...'; ex='¡' in t; pr='¿' in t; gr='¡¿' in t or '¿¡' in t
    if q=='remi': return 'susurrando' if 'baj' in pre.lower() else 'reojo' if e else 'sorprendida' if gr else 'entusiasmada' if ex else 'normal'
    if q in('bluff','desconocido'): return 'nervios' if e else 'risa' if ex else 'normal'
    if q in('reaper','recluso'): return 'cabizbajo' if e else 'saludo' if ex else 'firme'
    if q in('hertz','audifonos'): return 'nervioso' if e else 'entusiasmo' if ex else 'firme'
    if q in('bertha','instructora'): return 'sorpresa' if e else 'risa' if 'JA.' in t else 'firme'
    if q=='comandante': return 'serenidad'
    if q=='juez': return 'preocupacion' if e else 'sorpresa' if ex else 'pregunta' if pr else 'reposo'
    if q in('fiscal','rival'): return 'pensativo' if e else 'acusacion' if ex else 'habla'
    if q=='justo': return 'nervios' if e else 'pensativo' if t.startswith('(') else 'grito' if gr else 'firme' if ex else 'normal'
from direccion import PLANOS, FRASES

def dirigir(d):
    if d.get('clase') != 'acotacion':
        t = d.get('texto')
        cambio = FRASES.get((d.get('quien'), t))
        if cambio:
            if re.sub(r'\[(?:m|p)=[\w-]+\]', '', cambio) != t:
                raise ValueError('La actuación altera el diálogo: ' + t)
            return {**d, 'texto':cambio}
        return d
    plano = dict(d)
    texto = plano.pop('texto')
    del plano['nombre'], plano['clase']
    if texto not in PLANOS:
        raise ValueError('Falta dirigir esta acotación: ' + texto)
    plano.update(PLANOS[texto])
    objeto = plano.pop('objeto', None)
    if objeto:
        if objeto in ('PERFILES', 'LAM'):
            plano['muestra'] = objeto
        else:
            imagen = {'nota':'nota-reaper.svg', 'diario':'a82-diario.webp',
                      'plano':'a82-plano.webp'}.get(objeto, 'v14-'+objeto+'.svg')
            plano['muestra'] = Raw('P+'+json.dumps(imagen))
    if 'esperaMuda' in plano:
        toma = {'ms':plano.pop('esperaMuda')}
        if 'sfx' in plano:
            sonido = plano.pop('sfx')
            toma['sfx'] = [[sonido,0],[sonido,plano.pop('eco')]] if 'eco' in plano else sonido
        plano['toma'] = toma
    return plano

def J(d):
    d = dirigir(d)
    def v(x):
        if isinstance(x,Raw): return str(x)
        return json.dumps(x,ensure_ascii=False)
    return '{'+', '.join(f'{k}:{v(x)}' for k,x in d.items())+'}'
class Raw(str): pass
IMG={}
def linea(n,g='',kv=None,sala=False,alias=None,voz=()):
    l=M[n].rstrip(); kv=dict(kv or {})
    m=re.match(r'\*\*(.+?)\*\* — (.*)',l)
    if not m:
        m=re.match(r'\*\((.*)\)\*$',l); assert m,(n,l)
        d={'nombre':'','clase':'acotacion','texto':limpia(kv.pop('t',m[1]))}; d.update(kv); return orden(d)
    who,t=m[1],m[2]; pre=''
    if re.match(r'\*\(.*\)\*$',t): t=t[1:-1]
    else:
        ps=re.findall(r'\((?:[^)]*)\.\)\s*',t); pre=' '.join(ps); t=re.sub(r'\((?:[^)]*)\.\)\s*','',t)
    t=limpia(kv.pop('t',t)); q=NOM.get(who)
    if who=='¿??': q=alias if alias and alias!='x' and not alias.startswith('~') else None; fem=alias=='~f'
    else: fem=who in FEM
    if g.startswith('~') or who in voz or q is None:
        d={'nombre':who}; 
        if fem or g=='~f': d['fem']=True
    else:
        d={'quien':q}
        if q!='justo' or sala: d['gesto']=g or auto(q,t,pre)
    d.update(kv); d['texto']=t
    if t.startswith('¡AAAA'): d['velocidad']='rapido'
    return orden(d)
ORD='punto si no marca saca nombre quien fem puesto lugar gesto enPose burbuja musica sfx espera velocidad destello tiembla muestra clase prueba callada revela tras voz'.split()
def orden(d):
    t=d.pop('texto'); o={k:d[k] for k in ORD if k in d}; o.update({k:x for k,x in d.items() if k not in o}); o['texto']=t; return o
def val(x):
    if x=='null': return None
    if x in('true','false'): return x=='true'
    if re.match(r'^\d+$',x): return int(x)
    if x.startswith('['): return [val(y) for y in x[1:-1].split(';')]
    return x
def L(spec,sala=False,alias=None,voz=(),**base):
    """filas: «@k=v a-b n:gesto,k=v n* n*,k=v n- » o una línea que empieza con { (JS tal cual)"""
    out=[]
    for fila in spec.strip().split('\n'):
        fila=fila.strip()
        if not fila or fila.startswith('#'): continue
        if fila[0]=='{': out.append(Raw(fila.rstrip(','))); continue
        if fila[:2]=='A ':
            d=dict(base); t=fila[2:]
            while t[0]=='@': w,t=t.split(' ',1); k,x=w[1:].split('='); d[k]=val(x)
            out.append(Raw(J(orden({'nombre':'','clase':'acotacion',**d,'texto':limpia(t)})))); continue
        if fila[:2]=='P ': out.append(Raw('{pausa:%s}'%fila[2:])); continue
        b=dict(base); al=alias; r=[]; tok={}
        for w in fila.split():
            if w[0]=='@':
                k,x=w[1:].split('='); 
                if k=='alias': al=x
                else: b[k]=val(x)
                continue
            m=re.match(r'^(\d+)-(\d+)$',w)
            if m: r+=range(int(m[1]),int(m[2])+1); continue
            m=re.match(r'^(\d+)([*:\-]?)(.*)$',w); assert m,w
            n=int(m[1]); kv={}; g=''
            if n not in r: r.append(n)
            for i,x in enumerate(m[3].split(',')):
                if '=' in x: k,y=x.split('=',1); kv[k]=val(y.replace('_',' ') if k=='t' else y)
                elif x: g=x
            tok[n]=(m[2],g,kv)
        for n in r:
            s=tok.get(n)
            if s and s[0]=='-': continue
            h=M[n].startswith('**')
            if not h and not (s and s[0]=='*'): continue
            kv=dict(b); 
            if s: kv.update(s[2])
            out.append(Raw(J(linea(n,s[1] if s else '',kv,sala,al,voz))))
    return out
def blk(xs,ind): return ',\n'.join(' '*ind+x for x in xs)
