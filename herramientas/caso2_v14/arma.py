import os; RAIZ=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from lib import *; import a1,a2,a3,sys
G=[]; w=lambda s:G.append(s)
def com(t): w(f'\n    /* ---------- {t} ---------- */')
def li(xs,ind=4):
    for x in xs: w(' '*ind+x+',')
def req(r): return '' if not r else ', req:'+json.dumps(r,ensure_ascii=False)
def arr(xs,ind): return '[]' if not xs else '[\n'+blk(xs,ind)+']'
def inv(d):
    o=[]; 
    if d.get('examinar'):
        o.append('      examinar:[\n'+',\n'.join('        {id:"%s"%s, %s, lineas:%s%s%s}'%(e[0],req(e[4]) if len(e)>4 else '',e[1],arr(e[2],10),', otra:'+arr(e[3],10) if len(e)>3 and isinstance(e[3],list) else '',', termina:true' if len(e)>3 and e[3]=='fin' else '') for e in d['examinar'])+']')
    if d.get('hablar'):
        o.append('      hablar:[\n'+',\n'.join('        {id:"%s", tema:"%s"%s%s, lineas:%s}'%(h[0],h[1],req(h[2]),', termina:true' if len(h)>4 else '',arr(h[3],10)) for h in d['hablar'])+']')
    if d.get('presentar'):
        P=[]
        for p in d['presentar']:
            if isinstance(p[2],tuple): P.append('        %s:[{no:"%s", lineas:%s},\n          {si:"%s", enSeco:true, lineas:%s}]'%(p[0],p[1],arr(p[2][0],12),p[1],arr(p[2][1],12)))
            elif len(p)>3: P.append('        %s:{termina:true, enSeco:true, lineas:%s}'%(p[0],arr(p[2],10)))
            else:
                P.append('        %s:%s'%(p[0],arr(p[2],10)))
        o.append('      presentar:{\n'+',\n'.join(P)+'}')
        o.append('      nada:'+(arr(d['nada'],8) if d.get('nada') else 'NADA'))
    if d.get('ir'): o.append('      ir:['+', '.join('{lugar:"%s"%s, lineas:%s}'%(i[0],req(i[1]),arr(i[2],8)) for i in d['ir'])+']')
    w('    {%sinvestiga:{fondo:%s, quien:"%s", gesto:"%s"%s%s,\n%s}},'%('punto:"%s", '%d['punto'] if d.get('punto') else '',d['fondo'],d['quien'],d['gesto'],', musica:'+json.dumps(d['musica']) if 'musica' in d else '',', todo:'+json.dumps(d['todo']) if d.get('todo') else '',',\n'.join(o)))
def resp(R,ind):
    return '{\n'+',\n'.join(' '*ind+'%s:%s'%(k,arr(v,ind+2)) for k,v in R.items())+'}'
def test(t,pre=''):
    D=[]
    for d in t['declaraciones']:
        h=', '.join(f'{k}:{json.dumps(d[k],ensure_ascii=False)}' for k in('texto','gesto','oculta','hasta','contra','antes') if k in d)
        s='        {'+h+',\n          presionar:'+arr(d['presionar'],12)
        if 'prematura' in d: s+=',\n          prematura:'+arr(d['prematura'],12)
        if 'contraLineas' in d: s+=',\n          contraLineas:'+(d['contraLineas'] if isinstance(d['contraLineas'],str) else arr(d['contraLineas'],12))
        if 'responde' in d: s+=',\n          responde:'+resp(d['responde'],12)
        D.append(s+'}')
    h=', '.join(f'{k}:{json.dumps(t[k],ensure_ascii=False)}' for k in('punto','testimonio','quien','musica','cierraCon') if k in t)
    s='    {'+h+', error:ERROR_PRESENTAR'
    if 'entre' in t: s+=',\n      entre:'+arr(t['entre'],8)
    if 'pista' in t: s+=',\n      pista:'+arr(t['pista'],8)
    if 'responde' in t: s+=',\n      responde:'+resp(t['responde'],8)
    w(s+',\n      declaraciones:[\n'+',\n'.join(D)+']},')
def ops(O): w('    {opciones:[\n'+',\n'.join('      {texto:"%s"%s, lineas:%s}'%(t,', mal:true' if m else '',arr(l,8)) for t,m,l in O)+']},')
com('I · Una de las dos: el vuelo A82'); li(a1.VUELO)
com('II · El abogado de nadie: el despacho'); li(a1.OF); inv(a1.OFI)
com('Aeropuerto'); li(a1.AER); inv(a1.AERI); li(a1.AER2); inv(a1.AERB)
com('Centro de detención'); li(a1.DET); inv(a1.DETI)
com('De vuelta en el aeropuerto'); li(a1.VU); inv(a1.VUI); inv(a1.VU2)
com('III · Cinco cenas: la cabina'); li(a2.CAB); inv(a2.CABI); li(a2.CAB2); inv(a2.EXA)
com('La bodega'); li(a2.BOD); inv(a2.BODI); li(a2.BER); inv(a2.BERI); li(a2.NOR); inv(a2.NORI)
com('IV · El regreso de Magnum: sala de acusados'); li(a3.LOB)
com('El juicio, primer día'); li(a3.APE); test(a3.T1); test(a3.T2)
c=',\n'.join('        %s:{%slineas:%s}'%(k,'vuelve:true, ' if v else '',arr(l,10)) for k,v,l in a3.DOC['casos'])
w('    {quien:"justo", gesto:"pensativo", texto:"(¿Qué documento me sirve para poner a prueba el razonamiento de Bluff?)", presentar:["tarjeta","nota"], lineas:[], error:ERROR_PRESENTAR,\n      casos:{\n'+c+'}},')
w('    {quien:"justo", gesto:"pensativo", texto:"(¿Qué pasajero tenía también su equipaje en ese mismo compartimiento?)"},'); ops(a3.PAS)
li(a3.PRE3); test(a3.T3); li(a3.POS3); test(a3.T4); li(a3.POS4); ops(a3.ELI); li(a3.FIN)
g='\n'.join(G).rstrip(',')
g=g.replace('"TARJ"','TARJETA').replace('"LAM"','LAMINA').replace('"LAM2"','LAMINA_DORSO').replace('El_juicio','El juicio').replace('La_comandante','La comandante').replace('"PERFILES"','PERFILES')
# la copia del diario responde igual que el diario
def dobla(s):
    out=[]; i=0
    for m in re.finditer(r'(\n *)(diario):\[',s):
        k=m.end()-1; n=0; j=k
        while True:
            n+=(s[j]=='[')-(s[j]==']'); j+=1
            if n==0: break
        out.append((m.start(),m.start(2),k,j,m[1]))
    for a,b,k,j,sp in reversed(out):
        nom='SOBRE_EL_DIARIO'+str(out.index((a,b,k,j,sp))+1); consts[nom]=s[k:j]
        s=s[:b]+f'diario:{nom}, copia:{nom}'+s[j:]
    return s
consts={'DOS_FILAS':arr(a3.DOS_FILAS,2)}      # la misma escena responde en dos declaraciones de Hertz
g=dobla(g)
E2=EX; pr=[]
IMGS=dict(foto='v15-foto.svg',nota='v15-solicitud.svg',diario='a82-diario.webp',plano='a82-plano.webp',equipaje='a82-equipaje.webp',autopsia='a82-autopsia.webp')
TX={k:v for k,v in EX.items()}
TX['diario']=(TX['diario'][0],limpia(TX['diario'][1].replace(' Se puede girar la primera hoja en el expediente.','')))
TX['foto']=(TX['foto'][0],TX['foto'][1].replace(' Se puede ampliar.',''))
orden_p=['credencial']+IDS; TX['credencial']=('Credencial de abogado','Cross Hayes, abogado defensor. En la foto le pidieron que no sonriera.')
TX['copia']=('Copia del diario','Copia certificada del diario de campaña de W. Reaper, entregado a la policía. Faltan dos hojas. Título en letra fina, distinto del resto. Queda adherida una esquina con «...a».')
orden_p.insert(orden_p.index('diario')+1,'copia')
for k in orden_p: pr.append('    %s:{nombre:%s, texto:%s, img:P+"%s"}'%(k,json.dumps(TX[k][0],ensure_ascii=False),json.dumps(limpia(TX[k][1]),ensure_ascii=False),IMGS.get(k,'v14-'+k+'.svg')))
cab=open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cabeza.js')).read()
cs=''.join(f'const {k}={v};\n' for k,v in sorted(consts.items()))
js=cab.replace('/*PRUEBAS*/',',\n'.join(pr)).replace('/*CONST*/',cs).replace('/*GUION*/',g)
if 'clase:"acotacion"' in js:
    raise ValueError('Hay una acotación sin dirigir en el guion generado')
open(RAIZ+'/casos-hd/caso2.js','w').write(js)
print(len(js),list(consts))
# ¿quedó alguna frase del guion fuera?
usadas=re.sub(r'\[(?:m|p)=[\w-]+\]', '', js)
falt=[]
for n in range(13,M.index('## V · La primera edición')):
    m=re.match(r'\*\*(.+?)\*\* — (.*)',M[n]); 
    if m:
        t=m[2]
        if re.match(r'^\*\(.*\)\*$',t): t=t[1:-1]
        else: t=re.sub(r'\((?:[^)]*)\.\)\s*','',t)
        t=json.dumps(limpia(t),ensure_ascii=False)
        if t not in usadas: falt.append((n,M[n]))
print('fuera:',*falt,sep='\n')
