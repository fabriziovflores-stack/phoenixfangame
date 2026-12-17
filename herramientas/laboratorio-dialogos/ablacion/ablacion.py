#!/usr/bin/env python3
"""Estudio de ablación del Laboratorio de diálogos (C0–C3 × encargos I–IV).

  python3 ablacion.py preparar --model claude-opus-5-5   # arma los 16 prompts y el sorteo (cuadrado latino)
  python3 ablacion.py generar  [--paralelo 4]             # una generación por prompt, cada una en su propio directorio temporal
  python3 ablacion.py armar                               # junta las 16 respuestas en 4 documentos comparativos

Cada generación es una sesión aislada de `claude -p` sin herramientas: ninguna configuración ve las
instrucciones, respuestas o resultados de otra. Se genera UNA vez por prompt y no se elige entre varias.
"""
import argparse, json, random, subprocess, tempfile, hashlib, shutil, sys
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path

AQUI = Path(__file__).resolve().parent
COMP = AQUI / 'componentes'
ENC = AQUI / 'encargos'
RES = AQUI / 'resultados'
PRIV = RES / 'privado'          # prompts y clave: el evaluador no debe abrir esta carpeta
PRUEBAS = ['I', 'II', 'III', 'IV']
CONFIGS = ['C0', 'C1', 'C2', 'C3']
LETRAS = 'ABCD'
NOMBRES = {'I': 'Investigación: la lavandería «La Espuma»', 'II': 'Juicio: contrainterrogatorio «Lo que oí»',
           'III': 'Conversación cotidiana: la sala de fotocopias', 'IV': 'Escena emocional: la oferta'}
# Cuadrado latino base: fila = prueba, columna = posición de lectura (A–D). Cada configuración
# aparece una vez en cada fila y una vez en cada columna. Se baraja (filas, columnas y etiquetas) con la semilla.
CUADRADO = [[0, 1, 2, 3], [1, 3, 0, 2], [2, 0, 3, 1], [3, 2, 1, 0]]


def leer(p): return Path(p).read_text(encoding='utf-8')
def escribir(p, s): p.parent.mkdir(parents=True, exist_ok=True); p.write_text(s, encoding='utf-8')
def sha(s): return hashlib.sha256(s.encode('utf-8')).hexdigest()


def prompt(prueba, config):
    t = leer(COMP / 'contexto-comun.md')
    t += '\n\nInstrucciones generales de la Skill v9 (solo su archivo principal, sin acceso al resto del corpus):\n' + leer(COMP / 'skill-v9-contexto.md')
    if config in ('C1', 'C3'):
        t += ('\n\nMaterial adicional de aprendizaje: analiza la función de estas escenas de referencia, '
              'sin copiar sus expresiones, su secuencia de chistes ni sus soluciones.\n' + leer(COMP / 'corpus' / f'{prueba}.md'))
    if config in ('C2', 'C3'):
        t += '\n\nObservaciones del director (no son reglas fijas; úsalas con criterio):\n' + leer(COMP / 'criterio.md')
        t += ('\n\nBiblioteca de ejemplos editoriales CANDIDATOS (seleccionados de pruebas anteriores, todavía NO aprobados '
              'por el director; sirven como orientación, no como modelo para copiar; vienen de otro caso, no los reutilices):\n'
              + leer(COMP / 'biblioteca-candidatos.md'))
    t += ('\n\nENCARGO FINAL (prioridad sobre la documentación anterior):\n' + leer(ENC / 'comun.md') + '\n' + leer(ENC / f'{prueba}.md')
          + '\nNo escribas un plan, análisis ni evaluación: entrega solo la escena. No solicites herramientas ni archivos.')
    return t


def preparar(a):
    if (PRIV / 'clave-privada.json').exists(): raise SystemExit('Ya está preparado. No se vuelve a sortear.')
    semilla = a.seed if a.seed is not None else random.SystemRandom().randrange(10**9)
    rng = random.Random(semilla)
    filas = list(range(4)); cols = list(range(4)); etiq = CONFIGS[:]
    rng.shuffle(filas); rng.shuffle(cols); rng.shuffle(etiq)
    asign = {}
    for i, p in enumerate(PRUEBAS):
        asign[p] = {LETRAS[j]: etiq[CUADRADO[filas[i]][cols[j]]] for j in range(4)}
    for j in range(4):  # comprobación del cuadrado latino
        assert sorted(asign[p][LETRAS[j]] for p in PRUEBAS) == CONFIGS
    for p in PRUEBAS: assert sorted(asign[p].values()) == CONFIGS
    hashes = {}
    for p in PRUEBAS:
        for letra, c in asign[p].items():
            t = prompt(p, c); escribir(PRIV / 'prompts' / f'{p}-{letra}.txt', t); hashes[f'{p}-{letra}'] = sha(t)
    comps = {str(f.relative_to(AQUI)): sha(leer(f)) for f in sorted(list(COMP.rglob('*.md')) + list(ENC.glob('*.md')))}
    escribir(PRIV / 'clave-privada.json', json.dumps({
        'modelo': a.model, 'semilla': semilla, 'preparado': datetime.now(timezone.utc).isoformat(),
        'asignacion': asign, 'sha256_prompts': hashes, 'sha256_componentes': comps,
        'comando': ['claude', '--restricted', '-p', '--model', a.model, '--tools', '', '--disallowedTools', 'mcp__*',
                    '--strict-mcp-config', '--output-format', 'text', 'Escribe la escena solicitada en el texto recibido por stdin.'],
        'nota': 'Una generación por prompt, cada una en un directorio temporal nuevo. Sin selección entre varias.'},
        ensure_ascii=False, indent=2))
    print('Preparado: 16 prompts y clave en resultados/privado/. No abras esa carpeta antes de evaluar.')


def una(clave, cmd):
    destino = RES / 'respuestas' / f'{clave}.md'
    if destino.exists(): return clave, 'ya existía'
    t = leer(PRIV / 'prompts' / f'{clave}.txt')
    with tempfile.TemporaryDirectory() as tmp:
        r = subprocess.run(cmd, input=t, text=True, encoding='utf-8', capture_output=True, cwd=tmp, timeout=900)
    if r.returncode or not r.stdout.strip():
        escribir(RES / 'errores' / f'{clave}.txt', r.stderr[:4000]); return clave, 'ERROR'
    escribir(destino, r.stdout); return clave, 'ok'


def generar(a):
    k = json.loads(leer(PRIV / 'clave-privada.json'))
    if not shutil.which('claude'): raise SystemExit('No se encontró Claude CLI.')
    claves = [f'{p}-{l}' for p in PRUEBAS for l in LETRAS]
    with ThreadPoolExecutor(a.paralelo) as ex:
        for clave, estado in ex.map(lambda c: una(c, k['comando']), claves): print(clave, estado, flush=True)


def armar(a):
    plantilla = leer(AQUI / 'plantilla-evaluacion.md')
    for n, p in enumerate(PRUEBAS, 1):
        s = (f'# Comparación {p} — {NOMBRES[p]}\n\nCuatro versiones del mismo encargo (`encargos/{p}.md`), escritas por separado. '
             'Las letras no dicen qué configuración escribió cada una; el orden de lectura cambia de una prueba a otra. '
             'Los textos van tal como salieron, sin corregir.\n')
        for l in LETRAS:
            s += f'\n---\n\n## Versión {p}-{l}\n\n' + leer(RES / 'respuestas' / f'{p}-{l}.md').strip() + '\n'
        s += '\n---\n\n' + plantilla.replace('{PRUEBA}', p)
        escribir(RES / f'comparacion-{n}-{p}.md', s)
    print('Listo: resultados/comparacion-*.md')


if __name__ == '__main__':
    ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest='cmd', required=True)
    x = sp.add_parser('preparar'); x.add_argument('--model', required=True); x.add_argument('--seed', type=int)
    x = sp.add_parser('generar'); x.add_argument('--paralelo', type=int, default=4)
    sp.add_parser('armar')
    a = ap.parse_args(); {'preparar': preparar, 'generar': generar, 'armar': armar}[a.cmd](a)
