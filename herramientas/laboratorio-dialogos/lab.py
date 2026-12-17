"""Local dialogue evaluation runner. Python 3.10+, no dependencies."""
from pathlib import Path
import argparse, json, random, subprocess, tempfile, shutil, hashlib, sys
from datetime import datetime, timezone
ROOT=Path(__file__).resolve().parent

def read(p): return p.read_text(encoding='utf-8')
def write(p,s): p.parent.mkdir(parents=True,exist_ok=True); p.write_text(s,encoding='utf-8')
def jd(obj): return json.dumps(obj,ensure_ascii=False,indent=2)
def records(): return [json.loads(s) for s in read(ROOT/'preferencias/aprobadas.jsonl').splitlines() if s.strip()]
def make_prompt(i,variant):
    task=read(ROOT/'prueba'/f'{i}.md')
    base=read(ROOT/'contexto-comun.md')+'\n\nInstrucciones generales de la Skill v9 (solo su archivo principal, sin acceso al resto del corpus):\n'+read(ROOT/'skill-v9-contexto.md')
    if variant=='aprendizajes':
        base+='\n\nObservaciones del director (no son reglas fijas; úsalas con criterio):\n'+read(ROOT/'preferencias/criterio.md')
    if variant=='calibrada':
        base+='\n\nMaterial adicional de aprendizaje: analiza la función de esta escena de referencia, sin copiar sus expresiones ni su secuencia de chistes.\n'+read(ROOT/'referencias'/f'{i}.md')
        base+='\n\nPreferencias aprobadas:\n'+read(ROOT/'preferencias/criterio.md')
        for r in records()[-8:]:
            base+='\n\nEncargo previo: '+r['prompt']+'\nVersión elegida: '+r['chosen']+'\nMotivo del director: '+r['reason']
    return base+'\n\nENCARGO FINAL (prioridad sobre la documentación anterior):\n'+task+'\nNo escribas un plan, análisis ni evaluación: entrega solo el diálogo. No solicites herramientas ni archivos.'

def run(args):
    i=args.id; runid=args.run; d=ROOT/'resultados'/runid/i
    if d.exists(): raise SystemExit('Esa ejecución ya existe. Usa otro --run.')
    seed=args.seed if args.seed is not None else random.SystemRandom().randrange(10**9); args.seed=seed; rng=random.Random(seed+int(i)); order=['base','aprendizajes' if args.sin_referencia else 'calibrada'];rng.shuffle(order)
    mp={letter:v for letter,v in zip('AB',order)}
    prompts={a:make_prompt(i,v) for a,v in mp.items()}
    d.mkdir(parents=True); write(d/'clave-privada.json',jd({'id':i,'mapping':mp,'model':args.model,'seed':args.seed,'timestamp':datetime.now(timezone.utc).isoformat(),'mode':'mock' if args.mock else 'manual' if args.manual else 'claude-cli','sha256':{a:hashlib.sha256(t.encode()).hexdigest() for a,t in prompts.items()}}))
    if args.manual:
        for a,t in prompts.items(): write(d/f'prompt-{a}.txt',t)
        print(f'Prompts listos en {d}. Ejecuta cada uno en sesiones independientes del mismo modelo y guarda A.md y B.md ahí. El evaluador no debe leer los prompts ni la clave.');return
    if not args.mock and not shutil.which('claude'): raise SystemExit('No se encontró Claude CLI. Usa --manual o instala Claude Code. Ejecuta con un nuevo --run.')
    for a,t in prompts.items():
        if args.mock: out='SIMULACIÓN DE PRUEBA DEL PROGRAMA — NO ES UNA RESPUESTA DE CLAUDE '+a
        else:
            # Bare can require API-key authentication on some installations; manual mode remains available.
            cmd=['claude','--restricted','-p','--model',args.model,'--tools','','--disallowedTools','mcp__*','--strict-mcp-config','--output-format','text','Escribe la escena solicitada en el texto recibido por stdin.']
            with tempfile.TemporaryDirectory() as tmp:
                r=subprocess.run(cmd,input=t,text=True,encoding='utf-8',capture_output=True,cwd=tmp,timeout=600)
            if r.returncode or not r.stdout.strip(): raise SystemExit(f'Claude falló en {a}: {r.stderr[:1200]}. Conserva los resultados parciales, usa otro --run para reintentar.')
            out=r.stdout
        write(d/f'{a}.md',out)
    print(f'Resultados en {d}. Abre A.md y B.md sin consultar la clave. No uses los resultados mock para evaluar.')

def review(args):
    d=ROOT/'resultados'/args.run/args.id; meta=json.loads(read(d/'clave-privada.json'))
    if meta['mode']=='mock': raise SystemExit('No se pueden aprobar respuestas simuladas.')
    a,b=read(d/'A.md'),read(d/'B.md'); pick=args.pick
    if (d/'evaluacion.json').exists(): raise SystemExit('Esta pareja ya fue evaluada.')
    if args.accept and pick=='empate': raise SystemExit('No se exporta un empate como preferencia.')
    if args.accept and not args.reason.strip(): raise SystemExit('La aprobación requiere un motivo concreto.')
    if args.accept and args.reject: raise SystemExit('No se puede aprobar una pareja con fallo crítico.')
    result={'id':args.id,'run':args.run,'pick':pick,'reason':args.reason,'critical_failure':args.reject,'approved':args.accept,'condition':meta['mapping'].get(pick,'empate')}
    if args.accept:
        chosen=a if pick=='A' else b; rejected=b if pick=='A' else a
        if args.revision: chosen=read(Path(args.revision))
        if not chosen.strip() or chosen==rejected: raise SystemExit('Las respuestas deben ser diferentes y no vacías.')
        item={'id':args.id,'run':args.run,'prompt':read(ROOT/'prueba'/f'{args.id}.md'),'chosen':chosen,'rejected':rejected,'reason':args.reason,'reviewer':'director humano','source':'ACTA CERO, ejercicio original','model':meta['model']}
        with (ROOT/'preferencias/aprobadas.jsonl').open('a',encoding='utf-8') as f:f.write(json.dumps(item,ensure_ascii=False)+'\n')
    write(d/'evaluacion.json',jd(result));print(jd(result))

def report(args):
    counts={'base':0,'calibrada':0,'aprendizajes':0,'empate':0,'fallo crítico':0}; n=0
    for path in sorted((ROOT/'resultados'/args.run).glob('*/evaluacion.json')):
        r=json.loads(read(path));n+=1;counts['fallo crítico' if r['critical_failure'] else r['condition']]+=1
    print(jd({'comparaciones':n,'preferencias':counts,'pares_aprobados_totales':len(records()),'nota':'Muestra descriptiva; no prueba estadística de mejora.'}))

if __name__=='__main__':
    ap=argparse.ArgumentParser(); s=ap.add_subparsers(dest='cmd',required=True)
    r=s.add_parser('run');r.add_argument('--id',required=True);r.add_argument('--sin-referencia',action='store_true',help='Condición «aprendizajes»: base + observaciones del director, sin escena de referencia');r.add_argument('--run',required=True);r.add_argument('--model',required=True);r.add_argument('--seed',type=int,default=None,help='Sin --seed, el sorteo de A/B es al azar en cada ronda');m=r.add_mutually_exclusive_group();m.add_argument('--manual',action='store_true');m.add_argument('--mock',action='store_true');r.set_defaults(fn=run)
    q=s.add_parser('review');q.add_argument('--id',required=True);q.add_argument('--run',required=True);q.add_argument('--pick',choices=['A','B','empate'],required=True);q.add_argument('--reason',required=True);q.add_argument('--accept',action='store_true');q.add_argument('--reject',action='store_true',help='Fallo de hechos, lógica o jugabilidad en la opción elegida');q.add_argument('--revision');q.set_defaults(fn=review)
    t=s.add_parser('report');t.add_argument('--run',required=True);t.set_defaults(fn=report)
    args=ap.parse_args()
    if not args.run.replace('-','').replace('_','').isalnum(): ap.error('--run debe ser alfanumérico, con guiones opcionales')
    if hasattr(args,'id') and not (args.id.isdigit() and len(args.id)==2 and (ROOT/'prueba'/f'{args.id}.md').exists()): ap.error('--id debe ser de dos cifras y tener su archivo en prueba/')
    args.fn(args)
