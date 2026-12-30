/* ACTA CERO HD — cinemáticas e investigación. Se carga antes de motor.js.
   La distribución de la investigación (cuatro botones abajo; lista de temas sobre la escena oscurecida; lupa) sale de las capturas de Trilogy del dueño; el dibujo es propio. */
"use strict";

/* ---------- Toma de una cinemática ----------
   {toma:{img:"ruta"|"negro", sale:ms, entra:ms, motor:"avion"|null, sfx:"son"|[["son",ms de espera],…], temblor:[fuerza,ms], destello:cuadros, ms:cuánto se mira}}
   sale = se va a negro antes de cambiar; entra = la imagen nueva aparece desde negro (sin entra es corte seco); motor = sonido de fondo que se repite (null lo calla).
   No lleva texto: lo que se dice va en las líneas que siguen, sobre la misma imagen. */
function toma(m,fin){
  ocupado=true; cuadroVe(false);
  const va=()=>{
    if(m.img){ borraActor(); vistos.clear(); enFondo(m.img); }
    if(m.motor===null) callaBulla(); else if(m.motor) bullicio(m.motor);
    negro(false,m.entra||0);
    for(const [s,d] of typeof m.sfx==="string"?[[m.sfx,0]]:m.sfx||[]) d?luego(d,()=>sfx(s)):sfx(s);
    if(m.temblor) temblor(...m.temblor); if(m.destello) destello("#fff",m.destello);
    luego(m.ms||0,()=>{ ocupado=false; fin(); });
  };
  m.sale?negro(true,m.sale,va):va();
}

/* ---------- Investigación ----------
   {investiga:{fondo, quien, gesto, musica,
      examinar:[{id, area:[x,y,ancho,alto] en % de la pantalla (o areas:[…] si está en varias partes), lineas}],
      hablar:[{id, tema, lineas}],
      presentar:{idPrueba:[líneas] | {lineas, termina:true}}, nada:[líneas para cualquier otra prueba],
      ir:[{lugar, req:"id", lineas}],
      todo:["id","id"] }}      = el paso termina solo al haber visto todos esos, en cualquier orden
   Todo se puede repetir; lo ya visto lleva ✔. "req" = ese lugar (o ese tema de Hablar) no aparece hasta haber visto ese id. El paso termina al irse,
   o al terminar un tema o un objeto que lleve termina:true (sus líneas pueden faltar: el guion sigue en el paso que viene).
   Un botón sin nada adentro se ve apagado. */
let inv=null, invHechos=[];                 // inv = {sel, botones, atras} mientras hay un menú a la vista; invHechos = lo ya visto (se guarda)
const LUPA=`<svg viewBox="0 0 64 64"><path class="b" d="M41 41 57 57"/><circle class="b" cx="26" cy="26" r="17"/><path d="M41 41 57 57"/><circle cx="26" cy="26" r="17"/><path class="v" d="m17 26 7 7 12-14"/></svg>`;
function investiga(d,fin){
  const ch=CASO.personajes[d.quien], ve=id=>invHechos.includes(id), hecho=id=>{ if(id&&!ve(id)) invHechos.push(id); };
  const sitios=()=>(d.ir||[]).filter(x=>!x.req||ve(x.req));
  if(fondo!==d.fondo||puesto) enFondo(d.fondo); if(d.musica!==undefined) musica(d.musica);
  $("negro").style.opacity=0; $("objeto").classList.remove("ve");
  const persona=si=>{ if(!ch) return; if(si){ if(actor.quien!==ch.hoja) lienzo.animate([{opacity:0},{opacity:1}],{duration:200}); vistos.add(ch.hoja); poneQuieto(ch.hoja,d.gesto||ch.gesto||"normal"); } else borraActor(); };
  const guardaYa=()=>{ pc--; guarda(); pc++; };
  const conversa=(x,vuelve)=>{ cierraInv(); menu("ok"); if(ch&&!actor.quien) persona(true); enFila(x.lineas||[],()=>{ hecho(x.id); if(x.termina||d.todo?.every(ve)){ invHechos=[]; fin(); return; } guardaYa(); cuadroVe(false); vuelve(); }); };
  const abre=(clase,lista,atras,sel=0)=>{          // lista = [{texto, apagado, visto, elige}]
    cuadroVe(false); const caja=$("investiga"); caja.className="ve "+clase;
    const f=$("i-lista"); f.replaceChildren(...lista.map((o,i)=>{ const b=document.createElement("button"); b.tabIndex=-1; b.textContent=o.texto; b.disabled=!!o.apagado; b.classList.toggle("visto",!!o.visto);
      b.addEventListener("click",e=>{ e.stopPropagation(); if(inv){ marcaInv(i,true); inv.elige(); } }); b.addEventListener("pointerenter",()=>inv&&marcaInv(i)); return b; }));
    $("i-atajos").hidden=!atras;
    inv={sel:-1,n:lista.length,lista,fila:clase==="menu",atras:atras&&(()=>{ menu("cierra"); cierraInv(); atras(); }),elige(){ const o=lista[inv.sel]; if(o&&!o.apagado){ cierraInv(); menu("ok"); o.elige(); } }};
    marcaInv(lista[sel]?.apagado?lista.findIndex(o=>!o.apagado):sel,true);
    f.animate([{transform:clase==="menu"?"translateY(100%)":"translateX(-3%)",opacity:clase==="menu"?1:0},{transform:"none",opacity:1}],{duration:10*TICK});
  };
  const inicio=(sel=0)=>{ persona(true);
    abre("menu",[{texto:"Examinar",apagado:!d.examinar?.length,elige:mira},{texto:"Ir a",apagado:!sitios().length,elige:ir},{texto:"Hablar",apagado:!d.hablar?.length,elige:()=>temas()},
      {texto:"Presentar",apagado:!d.presentar||!tengo.length,elige:muestra}],null,sel); };
  const temas=(sel=0)=>{ persona(true); abre("temas",d.hablar.filter(x=>!x.req||ve(x.req)).map((x,i)=>({texto:x.tema,visto:ve(x.id),elige:()=>conversa(x,()=>temas(i))})),()=>inicio(2),sel); };
  const ir=()=>abre("temas",sitios().map(x=>({texto:x.lugar,elige:()=>{ invHechos=[]; x.lineas?enFila(x.lineas,fin):fin(); }})),()=>inicio(1));
  const muestra=()=>{ pedido={presenta(id){ pedido=null; const x=d.presentar[id], sigue=x?.termina; enFila(x?.lineas||x||d.nada||[],()=>{ if(sigue){ invHechos=[]; fin(); return; } cuadroVe(false); inicio(3); }); }}; $("texto").textContent=""; cuadroVe(true); abreExpediente(); inv=null; exp.alCerrar=()=>{ pedido=null; cuadroVe(false); inicio(3); }; };
  const mira=()=>{                              // la persona se aparta y se recorre el lugar con la lupa
    borraActor(); cuadroVe(false); $("investiga").className="ve mira"; $("i-lista").replaceChildren(); $("i-atajos").hidden=false; $("lupa").innerHTML=LUPA;
    const en=()=>d.examinar.find(o=>(o.areas||[o.area]).some(([x,y,w,h])=>inv.x>=x&&inv.x<=x+w&&inv.y>=y&&inv.y<=y+h));
    inv={x:investiga.x??50,y:investiga.y??50,mira:true,
      pon(x,y){ inv.x=investiga.x=Math.min(100,Math.max(0,x)); inv.y=investiga.y=Math.min(100,Math.max(0,y)); const l=$("lupa"), o=en(); if(o&&!l.classList.contains("hay")) menu("elige");
        l.style.left=inv.x+"%"; l.style.top=inv.y+"%"; l.classList.toggle("hay",!!o); l.classList.toggle("visto",!!o&&ve(o.id)); },
      atras(){ menu("cierra"); cierraInv(); inicio(0); }, elige(){ const o=en(); if(o) conversa(o,mira); }};
    inv.pon(inv.x,inv.y);
  };
  inicio();
}
function marcaInv(i,mudo){ if(!inv?.n||inv.sel===i||inv.lista[i]?.apagado) return; if(!mudo) menu("elige"); inv.sel=i; [...$("i-lista").children].forEach((b,j)=>b.classList.toggle("sel",j===i)); }
function mueveInv(p,vertical){
  if(inv.mira){ inv.pon(inv.x+(vertical?0:p*1.6),inv.y+(vertical?p*2.6:0)); return; }
  if(vertical===inv.fila) return;
  for(let k=1,i=inv.sel;k<=inv.n;k++){ i=(i+p+inv.n)%inv.n; if(!inv.lista[i].apagado){ marcaInv(i); return; } }
}
function cierraInv(){ inv=null; $("investiga").className=""; $("i-lista").getAnimations().forEach(a=>a.cancel()); $("lupa").className=""; }
const TECLAS_INV={ArrowRight:()=>mueveInv(1,false), ArrowLeft:()=>mueveInv(-1,false), ArrowDown:()=>mueveInv(1,true), ArrowUp:()=>mueveInv(-1,true), Enter:()=>inv.elige(), " ":()=>inv.elige(), Backspace:()=>inv.atras?.(), Escape:()=>inv.atras?inv.atras():portada()};
{ const punto=e=>{ const c=$("pantalla").getBoundingClientRect(); inv.pon((e.clientX-c.left)*100/c.width,(e.clientY-c.top)*100/c.height); };
  $("investiga").addEventListener("pointermove",e=>{ if(inv?.mira) punto(e); });
  $("investiga").addEventListener("click",e=>{ e.stopPropagation(); if(inv?.mira){ punto(e); inv.elige(); } });
  $("i-atras").addEventListener("click",e=>{ e.stopPropagation(); inv?.atras?.(); }); }
