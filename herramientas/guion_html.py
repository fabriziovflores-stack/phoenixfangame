"""Convierte un guion .md (líneas «**Nombre:** texto») en una página fácil de leer: un color por personaje.
Uso: python3 herramientas/guion_html.py docs/guion.md docs/guion.html"""
import re,sys,html
COL={'Cross':'#2f6fd0','Remi':'#d0457f','Reaper':'#2a8a8a','Raskolnikov':'#4d7a35','Hertz':'#c26a10','Bertha':'#b3372d','Nora':'#7b4bb5','Bluff':'#9a7a10','Juez':'#6b5a4a','Abel Stone':'#5a6472','Policía':'#44618a','Capitán de vuelo':'#5a6472'}
src=open(sys.argv[1]).read().split('\n')
def inl(s):
    s=html.escape(s,quote=False); s=re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',s); return re.sub(r'\*(.+?)\*',r'<i>\1</i>',s)
out=[];nav=[];quien=None;tabla=False;n=0
def cierra():
    global quien
    if quien is not None: out.append('</div></div>')
    quien=None
def habla(w,t,nuevo,extra=''):
    global quien
    m=re.match(r'(¿\?\?|\?\?\?) \((.+)\)$',w); real=m.group(2) if m else w
    if quien!=w+extra:
        cierra(); quien=w+extra
        out.append(f'<div class="t {extra}" style="--c:{COL.get(real,"#666")}"><div class="q">{html.escape(real)}'+(f'<small>en pantalla: {m.group(1)}</small>' if m else '')+'</div><div class="d">')
    k='p' if t.startswith('(') else ('g' if re.match(r'¡(PROTESTO|UN MOMENTO|TOMA YA)!$',t) else '')
    out.append(f'<p class="{k}{" n" if nuevo else ""}">{inl(t)}</p>')
for l in src:
    if l.startswith('|'):
        cierra()
        if not tabla: out.append('<table>'); tabla=True
        if not re.match(r'\|[-|]+$',l): out.append('<tr>'+''.join(f'<td>{inl(c.strip())}</td>' for c in l.strip('|').split('|'))+'</tr>')
        continue
    if tabla: out.append('</table>'); tabla=False
    nuevo='🔹' in l and not l.startswith('**🔹'); s=l.replace('🔹 ','').rstrip() if nuevo else l.rstrip()
    if not s.strip() or s=='---' or s.startswith('<!--'): continue
    m=re.match(r'(#+) (.*)',s)
    if m:
        cierra(); n+=1; h=min(len(m[1]),3); out.append(f'<h{h} id="s{n}">{inl(m[2])}</h{h}>')
        if h==2: nav.append(f'<a href="#s{n}">{inl(m[2])}</a>')
        continue
    m=re.match(r'\s+- \*\*(.+?):\*\* (.*)',s)
    if m: habla(m[1],m[2],nuevo,'mal'); continue
    m=re.match(r'\*\*\[(.+?)\]\*\*(.*)',s)
    if m: cierra(); out.append(f'<div class="ev">📁 {inl(m[1])}{inl(m[2])}</div>'); continue
    m=re.match(r'\*\*([^*]+?):\*\* (.*)',s)
    if m and not s.startswith('**✔'): habla(m[1],m[2],nuevo); continue
    cierra()
    if re.match(r'- ',s): out.append(f'<div class="op{" ok" if "✔" in s else ""}">{inl(s[2:])}</div>')
    elif re.match(r'\d( \(nueva\))?\. ',s): out.append(f'<div class="de">{inl(s)}</div>')
    elif re.match(r'\*\*(✔|Presionar|Pista|Presentar|Señalar)',s): out.append(f'<div class="ac{" ok" if "✔" in s else ""}">{inl(s.replace("**",""))}</div>')
    elif re.match(r'\*\(.*\)\*$',s): out.append(f'<div class="ac0">{inl(s[2:-2])}</div>')
    else: out.append(f'<div class="nota">{inl(s)}</div>')
cierra()
css='''body{margin:0;background:#faf8f4;color:#222;font:17px/1.5 system-ui,sans-serif}main{max-width:820px;margin:auto;padding:16px}
nav{columns:2;font-size:14px;background:#fff;border:1px solid #ddd;border-radius:8px;padding:12px;margin:16px 0}nav a{display:block;color:#2f5fa8;padding:3px 0;break-inside:avoid}
h1{font-size:26px}h2{margin:48px 0 16px;padding:12px 16px;background:#23303f;color:#fff;border-radius:8px;font-size:20px}h3{margin:32px 0 12px;font-size:18px;border-bottom:2px solid #23303f}
.t{display:grid;grid-template-columns:130px 1fr;gap:14px;margin:12px 0}.q{color:var(--c);font-weight:700;text-align:right;padding-top:3px}.q small{display:block;font-weight:400;font-size:11px;color:#777}
.d{border-left:4px solid var(--c);padding-left:12px}.d p{margin:3px 0}.p{color:#3b6fb0;font-style:italic}.g{font-weight:800;color:#c2261c}
.d p.n{background:#fff0a8;padding:1px 6px;border-radius:4px}.mal{opacity:.75;margin-left:24px}.ac0{text-align:center;color:#777;font-style:italic;margin:16px 40px}
.ev{margin:12px 0 12px 144px;background:#e9f3e6;border:1px solid #a9cba0;border-radius:6px;padding:8px 12px}.de{margin:8px 0;background:#e8f5ea;border-left:4px solid #2c8a45;padding:8px 12px;color:#14602b}
.ac{margin:28px 0 8px;font-weight:700;background:#e8e4da;padding:6px 12px;border-radius:6px}.ac.ok,.op.ok{background:#fbe6b8}.op{margin:8px 0 8px 24px;border:1px solid #ccc;background:#fff;border-radius:6px;padding:6px 12px}
.nota{margin:12px 0;color:#444}table{border-collapse:collapse}td{border:1px solid #ddd;padding:6px 10px;vertical-align:top}
@media(max-width:560px){.t{grid-template-columns:1fr;gap:2px}.q{text-align:left}.q small{display:inline;margin-left:8px}.ev{margin-left:0}nav{columns:1}.ac0{margin:16px 8px}}'''
i=next(k for k,x in enumerate(out) if x.startswith('<h2'))
out.insert(i,'<nav>'+''.join(nav)+'</nav>')
open(sys.argv[2],'w').write(f'<!DOCTYPE html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Guion</title><style>{css}</style><main>'+'\n'.join(out)+'</main></html>')
