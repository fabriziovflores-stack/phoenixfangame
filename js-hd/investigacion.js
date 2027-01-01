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
   "req" puede ser una lista, y mira también las marcas y las pruebas que se tienen; si/no funcionan igual que en una línea. otra:[líneas] = lo que se dice al repetirlo.
   En presentar, una lista [{si, no, lineas}, …] = la misma prueba responde distinto según el momento.
   Un botón sin nada adentro se ve apagado.

   Varios lugares entre los que se va y se vuelve (cada uno recuerda lo ya visto; la partida guarda dónde se quedó):
   {investiga:{ empieza:"cabina", termina:["compartimiento","sangre"], musica:"investigacion",
      lugares:{
        cabina:{nombre:"Cabina del A82", fondo:CABINA, quien:"remi", examinar:[{id:"compartimiento", area:[25,0,15,20], lineas:[…]}]},
        bodega:{nombre:"Bodega", req:"compartimiento", fondo:BODEGA, quien:"remi", llega:[líneas de la primera vez que se entra], examinar:[{id:"sangre", area:[39,53,43,30], lineas:[…]}]} } }}
   Cada lugar lleva lo mismo que un {investiga} de un solo lugar. «Ir a» se arma solo con el nombre de los demás; con "req", ese lugar no aparece hasta haber visto ese id (que puede ser de otro lugar).
   Los id no se repiten entre lugares. termina = el paso termina al haber visto todos esos; un tema u objeto con termina:true también lo termina, y un ir:[…] escrito al lado de "lugares" agrega una salida que sigue con el guion.

   Con el dedo: se arrastra (la lupa va un poco más arriba, para que no la tape) y al soltar sobre algo dorado se examina; un toque lleva la lupa a ese punto, y otro toque sobre la lupa dorada examina. */
let inv=null, invHechos=[];                 // inv = {sel, botones, atras} mientras hay un menú a la vista; invHechos = lo ya visto (se guarda; con varios lugares, "@bodega" = dónde se está y ">bodega" = ya se entró)
const LUPA=`<svg viewBox="0 0 64 64"><path class="b" d="M41 41 57 57"/><circle class="b" cx="26" cy="26" r="17"/><path d="M41 41 57 57"/><circle cx="26" cy="26" r="17"/><path class="v" d="m17 26 7 7 12-14"/></svg>`;
function investiga(d,fin){
  if(d.lugares){ recorre(d,fin); return; }
  investiga.x=investiga.y=null;      // en cada lugar la lupa parte del centro
  const ch=CASO.personajes[d.quien], ve=id=>invHechos.includes(id), puede=x=>[].concat(x.req||[]).every(hay)&&cumple(x), respuesta=x=>Array.isArray(x)&&x[0]?.lineas?x.find(cumple):x, hecho=id=>{ if(id&&!ve(id)) invHechos.push(id); };
  const sitios=()=>(d.ir||[]).filter(puede), charlas=()=>(d.hablar||[]).filter(puede);
  if(fondo!==d.fondo||puesto) enFondo(d.fondo); if(d.musica!==undefined) musica(d.musica);
  $("negro").style.opacity=0; $("objeto").classList.remove("ve");
  const persona=si=>{ if(!ch) return; if(si){ if(actor.quien!==ch.hoja) lienzo.animate([{opacity:0},{opacity:1}],{duration:200}); vistos.add(ch.hoja); poneQuieto(ch.hoja,d.gesto||ch.gesto||"normal"); } else borraActor(); };
  const guardaYa=()=>{ pc--; guarda(); pc++; };
  const conversa=(x,vuelve)=>{ cierraInv(); menu("ok"); if(ch&&!actor.quien) persona(true); enFila(ve(x.id)&&x.otra||x.lineas||[],()=>{ hecho(x.id); if(x.termina||d.todo?.every(ve)){ invHechos=[]; fin(); return; } guardaYa(); cuadroVe(false); vuelve(); }); };
  const abre=(clase,lista,atras,sel=0)=>{          // lista = [{texto, apagado, visto, elige}]
    cuadroVe(false); const caja=$("investiga"); caja.className="ve "+clase;
    const f=$("i-lista"); f.replaceChildren(...lista.map((o,i)=>{ const b=document.createElement("button"); b.tabIndex=-1; b.textContent=o.texto; b.disabled=!!o.apagado; b.classList.toggle("visto",!!o.visto);
      b.addEventListener("click",e=>{ e.stopPropagation(); if(inv){ marcaInv(i,true); inv.elige(); } }); b.addEventListener("pointermove",()=>inv&&marcaInv(i)); return b; }));
    f.className=lista.length>7?"muchos":""; for(const b of f.children) achica(b,2.45); $("i-atajos").hidden=!atras;
    inv={sel:-1,n:lista.length,lista,fila:clase==="menu",atras:atras&&(()=>{ menu("cierra"); cierraInv(); atras(); }),elige(){ const o=lista[inv.sel]; if(o&&!o.apagado){ cierraInv(); menu("ok"); o.elige(); } }};
    marcaInv(lista[sel]&&!lista[sel].apagado?sel:lista.findIndex(o=>!o.apagado),true);
    f.animate([{transform:clase==="menu"?"translateY(100%)":"translateX(-3%)",opacity:clase==="menu"?1:0},{transform:"none",opacity:1}],{duration:10*TICK});
  };
  const inicio=(sel=0)=>{ persona(true);
    const cuatro=[{texto:"Examinar",apagado:!d.examinar?.some(puede),elige:mira},{texto:"Ir a",apagado:!sitios().length,elige:ir},{texto:"Hablar",apagado:!charlas().length,elige:()=>temas()},
      {texto:"Presentar",apagado:!d.presentar||!tengo.length,elige:muestra}];
    if(cuatro.every(o=>o.apagado)){ console.warn("Investigación sin nada que hacer: sigue el guion"); invHechos=[]; fin(); return; }      // para no quedar atascado
    abre("menu",cuatro,null,sel); };
  const temas=x0=>{ persona(true); const T=charlas(); abre("temas",T.map(x=>({texto:x.tema,visto:ve(x.id),elige:()=>conversa(x,()=>temas(x))})),()=>inicio(2),Math.max(0,T.indexOf(x0))); };
  const ir=()=>abre("temas",sitios().map(x=>({texto:x.lugar,elige:()=>{ const f=x.va||fin; if(!x.va) invHechos=[]; x.lineas?enFila(x.lineas,f):f(); }})),()=>inicio(1));
  const muestra=()=>{ pedido={presenta(id){ pedido=null; const x=respuesta(d.presentar[id]), sigue=x?.termina; enFila(x?.lineas||x||d.nada||[],()=>{ if(sigue){ invHechos=[]; fin(); return; } cuadroVe(false); inicio(3); }); }}; preparaCuadro("",""); cuadroVe(true); abreExpediente(); inv=null; exp.alCerrar=()=>{ pedido=null; cuadroVe(false); inicio(3); }; };
  const mira=()=>{                              // la persona se aparta y se recorre el lugar con la lupa
    borraActor(); cuadroVe(false); $("investiga").className="ve mira"; $("i-lista").replaceChildren(); $("i-atajos").hidden=false; $("lupa").innerHTML=LUPA;
    const en=()=>d.examinar.find(o=>puede(o)&&(o.areas||[o.area]).some(([x,y,w,h])=>inv.x>=x&&inv.x<=x+w&&inv.y>=y&&inv.y<=y+h));
    inv={x:investiga.x??50,y:investiga.y??50,mira:true,
      pon(x,y){ inv.x=investiga.x=Math.min(97.1,Math.max(2.9,x)); inv.y=investiga.y=Math.min(94.8,Math.max(5.2,y)); const l=$("lupa"), o=en(); inv.hay=!!o; $("i-examina").classList.toggle("no",!o);      // el vidrio nunca sale de la pantalla
        if(o&&!l.classList.contains("hay")) menu("elige");
        l.style.left=inv.x+"%"; l.style.top=inv.y+"%"; l.classList.toggle("hay",!!o); l.classList.toggle("visto",!!o&&ve(o.id)); },
      atras(){ menu("cierra"); cierraInv(); inicio(0); }, elige(){ const o=en(); if(o) conversa(o,mira); }};
    inv.pon(inv.x,inv.y);
  };
  inicio();
}
/* Varios lugares: cada uno se abre como una investigación común, con los demás en su «Ir a» */
function recorre(d,fin){
  const L=d.lugares, donde=()=>invHechos.find(x=>x[0]==="@")?.slice(1), pasa=()=>{ pc--; guarda(); pc++; };
  for(const l of Object.values(L)) if(l.fondo) img(l.fondo); prepara(Object.values(L).map(l=>({investiga:l})));      // los fondos y las personas de todos, listos antes de ir
  const llega=id=>{ const l=L[id], abre=()=>{ if(!invHechos.includes(">"+id)) invHechos.push(">"+id); pasa();
      investiga({musica:d.musica,...l,todo:d.termina,ir:[...Object.keys(L).filter(k=>k!==id).map(k=>({lugar:L[k].nombre||k,req:L[k].req,va:()=>escena({fondo:L[k].fondo},()=>llega(k))})),...(d.ir||[])]},fin); };
    invHechos=[...invHechos.filter(x=>x[0]!=="@"),"@"+id];
    if(!l.llega||invHechos.includes(">"+id)){ abre(); return; }
    if(fondo!==l.fondo||puesto) enFondo(l.fondo); const m=l.musica!==undefined?l.musica:d.musica; if(m!==undefined) musica(m); $("negro").style.opacity=0; enFila(l.llega,abre); };
  llega(L[donde()]?donde():d.empieza||Object.keys(L)[0]);
}
/* Un nombre largo no se sale de su botón ni de su franja: la letra se achica lo justo (hasta tres cuartos); si ni así, va en dos renglones */
function achica(el,talla){
  const r=document.createRange(), c=getComputedStyle(el), ancho=x=>x.getBoundingClientRect().width, sobra=()=>ancho(r)*el.offsetWidth/ancho(el)>el.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)+1; r.selectNodeContents(el);      // offsetWidth/ancho: el expediente puede venir creciendo al abrirse
  let t=talla; el.style.fontSize=""; el.style.whiteSpace="nowrap"; while(sobra()&&t>talla*.75) el.style.fontSize=(t-=.1).toFixed(2)+"cqw"; if(sobra()) el.style.whiteSpace="normal";
}
function marcaInv(i,mudo){ if(!inv?.n||inv.sel===i||inv.lista[i]?.apagado) return; if(!mudo) menu("elige"); inv.sel=i; [...$("i-lista").children].forEach((b,j)=>b.classList.toggle("sel",j===i)); }
function mueveInv(p,vertical){
  if(inv.mira) return;      // la lupa la llevan las flechas apretadas (anda)
  if(vertical===inv.fila) return;
  for(let k=1,i=inv.sel;k<=inv.n;k++){ i=(i+p+inv.n)%inv.n; if(!inv.lista[i].apagado){ marcaInv(i); return; } }
}
function cierraInv(){ inv=null; $("investiga").className=""; $("i-lista").getAnimations().forEach(a=>a.cancel()); $("lupa").className=""; }
const TECLAS_INV={ArrowRight:()=>mueveInv(1,false), ArrowLeft:()=>mueveInv(-1,false), ArrowDown:()=>mueveInv(1,true), ArrowUp:()=>mueveInv(-1,true), Enter:()=>inv.elige(), " ":()=>inv.elige(), Backspace:()=>inv.atras?.(), Escape:()=>inv.atras?inv.atras():portada()};
/* Las flechas llevan la lupa pareja mientras se mantienen apretadas (dos a la vez = en diagonal); un toque corto la mueve apenas */
{ const quedan=new Set(); let ultimo=0, desde=0, andando=false; const D={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowUp:[0,-1]};
  const mueve=(k,n)=>inv.pon(inv.x+D[k][0]*n,inv.y+D[k][1]*n*16/9);
  const anda=t=>{ if(!inv?.mira||!quedan.size){ andando=false; return; } const s=Math.min(50,t-ultimo); ultimo=t; if(t-desde>140) for(const k of quedan) mueve(k,s*.045); requestAnimationFrame(anda); };
  addEventListener("keydown",e=>{ if(!inv?.mira||!D[e.key]||enPortada()) return; if(!quedan.has(e.key)){ quedan.add(e.key); mueve(e.key,1.4); } if(!andando){ andando=true; ultimo=desde=performance.now(); requestAnimationFrame(anda); } });
  addEventListener("keyup",e=>quedan.delete(e.key)); addEventListener("blur",()=>quedan.clear()); }
/* Ratón: la lupa va con el puntero y el clic examina. Dedo: ver la explicación de arriba */
{ const caja=$("investiga"), lugar=e=>{ const c=$("pantalla").getBoundingClientRect(); return [(e.clientX-c.left)*100/c.width,(e.clientY-c.top)*100/c.height,c.width]; };
  const punto=e=>{ const [x,y]=lugar(e); inv.pon(x,y); }, esDedo=e=>e.pointerType==="touch", enBarra=e=>!!e.target.closest?.(".atajos");
  let dedo=null, toque=-1e9, sinClic=0;      // dedo = {id, x, y, arrastra} mientras está apoyado; toque = la última vez que se levantó; sinClic = hasta cuándo se ignora el clic que manda el navegador después de soltar
  const sobre=e=>{ dedo.arrastra=true; $("lupa").classList.add("dedo"); const [x,y]=lugar(e); inv.pon(x,y-(y<80?14.2:14.2-(y-80)*.41)); };      // más arriba que el dedo; cerca del borde de abajo, menos, para que llegue hasta ahí
  caja.addEventListener("pointerdown",e=>{ if(!inv?.mira||!esDedo(e)||!e.isPrimary||enBarra(e)) return; const d=dedo={id:e.pointerId,x:e.clientX,y:e.clientY}; setTimeout(()=>{ if(dedo===d&&!d.arrastra&&inv?.mira) sobre(e); },260); });
  caja.addEventListener("pointermove",e=>{ if(!inv?.mira) return; if(!esDedo(e)){ if(performance.now()-toque>700){ $("lupa").classList.remove("dedo"); punto(e); } return; }
    if(dedo?.id===e.pointerId&&(dedo.arrastra||Math.hypot(e.clientX-dedo.x,e.clientY-dedo.y)>10)) sobre(e); });
  caja.addEventListener("pointerup",e=>{ if(dedo?.id!==e.pointerId) return; const a=dedo.arrastra; dedo=null; toque=performance.now(); if(a){ sinClic=toque+400; if(inv?.mira) inv.elige(); } });
  caja.addEventListener("pointercancel",()=>dedo=null);
  $("pantalla").addEventListener("click",e=>{ if(performance.now()<sinClic){ sinClic=0; e.stopPropagation(); e.preventDefault(); } },true);
  caja.addEventListener("click",e=>{ e.stopPropagation(); if(!inv?.mira||enBarra(e)) return;
    if(!esDedo(e)&&performance.now()-toque>700){ punto(e); inv.elige(); return; }
    const [x,y,w]=lugar(e); if(inv.hay&&Math.hypot(x-inv.x,(y-inv.y)*9/16)<5.5) inv.elige(); else { $("lupa").classList.add("dedo"); inv.pon(x,y); } });
  $("i-atras").addEventListener("click",e=>{ e.stopPropagation(); inv?.atras?.(); });
  const b=document.createElement("button"); b.id="i-examina"; b.tabIndex=-1; b.innerHTML="<kbd>Enter</kbd>Examinar"; $("i-atajos").prepend(b); b.addEventListener("click",e=>{ e.stopPropagation(); if(inv?.mira) inv.elige(); }); }      // en la barra, solo con la lupa; apagado si no hay nada debajo
