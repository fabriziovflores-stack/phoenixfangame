/* ACTA CERO HD — motor de pantalla ancha (1920×1080). Esqueleto: escena, personaje animado y diálogo. */
"use strict";
const ANCHO=1920, ALTO=1080, TICK=1000/60;
/* Ritmo del texto, medido en el Phoenix Wright de DS (docs/ritmo-nds.md, docs/auditoria-dialogos-arm9.md):
   una letra cada 3 cuadros (~50 ms), un blip letra por medio (~100 ms) y esperas de 10 y 20 cuadros dentro de las frases. */
const CUADRO_DS=1000/59.8261, LETRA=3*CUADRO_DS, PAUSA_COMA=10*CUADRO_DS, PAUSA_PUNTO=20*CUADRO_DS, BLIP_MS=2*LETRA, PAUSA_P=27*CUADRO_DS;

/* ---------- Personajes: láminas por gesto (herramientas/partes_hd.py) ----------
   El caso empieza con lo de sus primeros pasos y el resto se baja mientras se juega (ver «Descarga», al final); de a poco se abren las de los gestos que vienen (prepara) y se cierran las más viejas.
   Un paso del guion no empieza hasta que su dibujo está abierto: así la escena, la persona y el texto cambian a tiempo. */
const LAMINAS={}, ARCHIVO={}, MAX_LAMINAS=10;
/* Baja un archivo entero. Si la conexión se corta, lo intenta de nuevo; si el archivo no está, avisa en la consola y el juego sigue sin él */
const DEL_DISCO=location.protocol==="file:", pausa=ms=>new Promise(r=>setTimeout(r,ms));
const V="?v=103", conV=r=>/[?]v=|^data:/.test(r)?r:r+V;      // con otra versión, el navegador no muestra las imágenes ni los sonidos viejos
async function trae(ruta){
  for(let i=1;;i++) try{ const r=await fetch(conV(ruta),{signal:AbortSignal.timeout?.(120000)}); if(r.ok) return await r.blob(); console.warn("ERR_ no está",ruta); return null; }
  catch(_){ if(DEL_DISCO) return null; if(i>3){ console.warn("ERR_ no bajó",ruta); return null; } await pausa(1000*i); }
}
const archivo=k=>ARCHIVO[k]||(ARCHIVO[k]=trae(rutaLamina(k)).then(b=>{ if(!b&&!DEL_DISCO) delete ARCHIVO[k]; return b; })), rutaLamina=k=>`assets-hd/personajes/${k.replace("/","/partes/")}.webp?v=103`;
function abreLamina(k){                     // sin permiso para leer archivos (juego abierto desde el disco) se usa la imagen común
  const comun=()=>{ const im=new Image(); im.src=rutaLamina(k); return im.decode().then(()=>im); };
  return archivo(k).then(b=>b?createImageBitmap(b).catch(comun):comun()).catch(()=>{ console.warn("ERR_ lámina",k); return Object.assign(document.createElement("canvas"),{falla:true}); });
}
function lamina(k){                         // la lámina abierta, o null si todavía viene en camino
  const l=LAMINAS[k]=LAMINAS[k]||{}; l.usa=performance.now(); if(l.im) return l.im;
  if(!l.viene){ l.viene=true; abreLamina(k).then(im=>{ l.im=im; l.viene=false; pintado=null; if(im.falla) setTimeout(()=>{ if(LAMINAS[k]===l) delete LAMINAS[k]; },8000);      // si no llegó, más tarde se vuelve a pedir
    const abiertas=Object.entries(LAMINAS).filter(([,x])=>x.im).sort((a,b)=>a[1].usa-b[1].usa);
    for(const [n,x] of abiertas.slice(0,Math.max(0,abiertas.length-MAX_LAMINAS))) if(performance.now()-x.usa>1000){ x.im.close?.(); delete LAMINAS[n]; } }); }
  return null;
}
const laminaDe=(quien,id)=>`${quien}/${PERSONAJES_HD[quien].pag[id][0]}`;
function hayDibujo(quien,id){ const m=PERSONAJES_HD[quien].cuadros[id][6], a=lamina(laminaDe(quien,id)); return !!a&&(m===undefined||!!lamina(laminaDe(quien,m))); }
function laminasDe(quien,g){                // todas las que usa un gesto
  if(!g.laminas){ const C=PERSONAJES_HD[quien].cuadros, ids=[g.base,g.final,...["entrada","habla","parpadeo","quieto","salida"].flatMap(k=>g[k]||[])].filter(Boolean).map(f=>f[0]).concat(Object.values(g.ojos||{}));
    g.laminas=[...new Set(ids.flatMap(i=>C[i][6]===undefined?[i]:[i,C[i][6]]).map(i=>laminaDe(quien,i)))]; }
  return g.laminas;
}
const listoGesto=(quien,g)=>laminasDe(quien,g).map(lamina).every(Boolean);
const lugaresDe=p=>p.investiga?[p.investiga,...Object.values(p.investiga.lugares||{})]:[];      // una investigación puede tener varios lugares
function gestosDe(p){                       // los gestos que se ven en un paso del guion
  const r=[], ve=(quien,gesto,donde)=>{ const ch=CASO.personajes[quien]; if(!ch?.hoja||(ch.oculto&&!puesto&&!donde)) return; const g=buscaGesto(ch.hoja,gesto||ch.gesto||"normal",donde||(puesto?ch.puesto:null)); if(g) r.push([ch.hoja,g]); };
  const enTrib=p.lugar==="tribunal"?CASO.personajes[p.quien]?.puesto:null;
  if(p.quien&&!p.testimonio){ ve(p.quien,CASO.personajes[p.quien]&&gestoDe(p,CASO.personajes[p.quien]),p.puesto||enTrib); for(const m of (p.texto||"").matchAll(/\[m=([\w-]+)\]/g)) ve(p.quien,m[1],p.puesto||enTrib); }
  for(const [q,g] of p.reacciones||[]) ve(q,g);
  if(p.escena?.quien) ve(p.escena.quien,p.escena.gesto,p.escena.puesto||CASO.personajes[p.escena.quien].puesto);
  if(p.aparece) ve(p.aparece,p.gesto);
  for(const l of lugaresDe(p)) if(l.quien) ve(l.quien,l.gesto);
  if(p.testimonio){ for(const d of p.declaraciones.slice(0,3)) ve(p.quien,d.gesto,p.puesto); if(p.entre) r.push(...gestosDe(p.entre[0])); }
  for(const o of p.opciones||[]) (o.lineas||[]).slice(0,2).forEach(l=>r.push(...gestosDe(l)));
  return r;
}
function prepara(pasos){ const L=new Set(); for(const p of pasos) if(p) for(const [q,g] of gestosDe(p)) laminasDe(q,g).forEach(k=>L.size<8&&L.add(k)); for(const k of L) if(ARCHIVO[k]) lamina(k); adelanta(pasos.flatMap(p=>p?clavesDe(p):[])); }      // lo que aún no se ha pedido pasa al comienzo de la fila de descarga

/* Un gesto (ver gestos.json): entrada (una vez, el texto la espera) -> quieto con parpadeo / habla -> salida.
   Cada cuadro es [dibujo, ticks de 1/60 s, corrimiento en x]: los tiempos son los de los clips originales. */
const actor={quien:null,gesto:null,g:null,fase:"nada",desde:0,golpe:null,alEntrar:null,cuadro:null,
  hablando:false,boca:-1,falta:0,cierra:0,parpadeo:0};
/* Cada personaje parpadea al ritmo de su propio clip de reposo ("espera" = ticks con los ojos abiertos: la primera vez y las que siguen) */
function proximoParpadeo(ahora,quien,sigue){
  const e=PERSONAJES_HD[quien]?.espera||[118,198]; actor.vez=sigue?(actor.vez||0)+1:0;
  return ahora+e[actor.vez<e.length?actor.vez:1+(actor.vez-1)%Math.max(1,e.length-1)]*TICK;
}
const largo=l=>l.reduce((n,f)=>n+f[1],0)*TICK;
function enSecuencia(l,t){ for(const f of l){ if(t<f[1]*TICK) return f; t-=f[1]*TICK; } return null; }
/* Un personaje puede traer el mismo gesto en dos vistas: "tribunal_x" detrás de una mesa, "frente_x" en lo demás */
function buscaGesto(quien,gesto,p){ const G=PERSONAJES_HD[quien]?.gestos||{}; return G[(PUESTOS[p]?.mesa?"tribunal_":"frente_")+gesto]||G[gesto]; }
/* listo() se llama cuando el texto puede empezar; golpe() en el cuadro exacto del impacto */
function ponGesto(quien,gesto,listo,golpe){
  const ahora=performance.now(), g=buscaGesto(quien,gesto,puesto), igual=actor.quien===quien&&actor.g===g;
  if(!g){ console.warn("Gesto no existe:",quien,gesto); golpe?.(); listo(); return; }
  laminasDe(quien,g).forEach(lamina);
  Object.assign(actor,{quien,gesto,g,desde:ahora,hablando:false,boca:-1,parpadeo:proximoParpadeo(ahora,quien),alEntrar:null,golpe:null});
  if(igual||!g.entrada){ actor.fase="quieto"; golpe?.(); listo(); return; }
  actor.fase="entrada";
  actor.golpes=[].concat(g.impacto||[]);              // un gesto puede golpear más de una vez
  if(golpe){ if(g.impacto) actor.golpe=golpe; else golpe(); }
  if(g.junto) listo(); else actor.alEntrar=listo;
}
function terminaEntrada(ahora){
  actor.golpe?.(); actor.golpe=null; actor.fase="quieto"; actor.desde=ahora; actor.parpadeo=proximoParpadeo(ahora,actor.quien);
  const f=actor.alEntrar; actor.alEntrar=null; f?.();
}
/* Boca pegada al blip: solo cambia cuando suena uno, y cada dibujo dura los blips que pide su tiempo original */
function bocaBlip(){
  const h=actor.g?.habla; if(!h||actor.fase!=="quieto") return;
  actor.cierra=0;
  if(--actor.falta>0) return;
  actor.boca=(actor.boca+1)%h.length; actor.falta=Math.max(1,Math.round(h[actor.boca][1]*TICK/BLIP_MS));
}
function bocaCierra(){ actor.boca=-1; actor.falta=0; actor.cierra=0; }
function habla(si){
  const ahora=performance.now(); bocaCierra();
  if(actor.hablando&&!si&&actor.g&&actor.fase==="quieto"){
    if(actor.g.final) actor.fase="salida";
    actor.desde=ahora; actor.parpadeo=proximoParpadeo(ahora,actor.quien);
  }
  actor.hablando=si;
}
function avanzaEntrada(ahora){
  if(actor.fase!=="entrada") return;
  const g=actor.g, t=ahora-actor.desde;
  if(actor.golpe&&t>=actor.golpes[0]*TICK){ actor.golpe(); actor.golpes.shift(); if(!actor.golpes.length) actor.golpe=null; }
  if(t>=largo(g.entrada)) terminaEntrada(ahora);
}
function cuadroActual(ahora){
  const g=actor.g; if(!g) return null;
  const t=ahora-actor.desde;
  if(actor.fase==="entrada") return enSecuencia(g.entrada,t)||g.base;
  if(actor.cierra&&ahora>=actor.cierra) bocaCierra();
  if(actor.fase==="salida") return enSecuencia(g.salida||[],t)||parpadea(g,ahora)||g.final;
  if(actor.hablando){
    const f=actor.boca>=0?g.habla[actor.boca]:g.base;
    if(g.ojos&&ahora>=actor.parpadeo){       // parpadea sin dejar de hablar: la misma boca con los ojos cerrados
      if(ahora-actor.parpadeo<6*TICK) return [g.ojos[f[0]],f[1],f[2]];
      actor.parpadeo=proximoParpadeo(ahora,actor.quien,true);
    }
    return f;
  }
  if(g.quieto) return enSecuencia(g.quieto,t%largo(g.quieto))||g.base;
  return !g.final&&parpadea(g,ahora)||g.base;
}
function parpadea(g,ahora){
  if(!g.parpadeo||ahora<actor.parpadeo) return null;
  const f=enSecuencia(g.parpadeo,ahora-actor.parpadeo); if(!f) actor.parpadeo=proximoParpadeo(ahora,actor.quien,true);
  return f;
}
const lienzo=$("personaje"), ctx=lienzo.getContext("2d");
ctx.imageSmoothingEnabled=true; ctx.imageSmoothingQuality="high";
const ESC=ALTO/384;   // 384 px de dibujo = alto de la pantalla; cada personaje trae su escala y su puesto (lugar)
function pintaActor(c,quien,g,f,p,dx=0){     // f = [dibujo, ticks, corrimiento]; p = puesto; dx = cámara
  if(!hayDibujo(quien,f[0])) return;
  const P=PERSONAJES_HD[quien], r=P.cuadros[f[0]], [z,px,py]=PUESTOS[p]?.mesa?P.tribunal:P.lugar, k=ESC*z, e=k/P.res;
  const pon=(r,id)=>c.drawImage(lamina(laminaDe(quien,id)),P.pag[id][1],P.pag[id][2],r[2],r[3],ANCHO/2+r[4]*e+(g.off[0]+f[2]-256)*k+px*ESC+dx,r[5]*e+g.off[1]*k+py*ESC,r[2]*e,r[3]*e);
  if(r.length>6) pon(P.cuadros[r[6]],r[6]);             // r es solo el pedazo que cambia (boca, ojos): debajo va el dibujo entero
  pon(r,f[0]);
  if(!p&&CASO?.sobreCuadro){
    const base=r.length>6?P.cuadros[r[6]]:r;
    c.save();
    c.translate(ANCHO/2+base[4]*e+(g.off[0]+f[2]-256)*k+px*ESC+dx, base[5]*e+g.off[1]*k+py*ESC);
    c.scale(e,e);
    CASO.sobreCuadro(c,quien,g.base[0],marcas);
    c.restore();
  }
}
let pintado=null;                           // lo que hay hoy en el lienzo del personaje; null = hay que pintarlo de nuevo
lienzo.addEventListener("contextrestored",()=>pintado=null); for(const id of ["fondo","mesa"]) $(id).addEventListener("contextrestored",()=>imagen(id,PUESTA[id]));      // el teléfono puede botar los lienzos si le falta memoria
function dibuja(ahora){
  requestAnimationFrame(dibuja);
  if(barrido&&!pintaBarrido(ahora)) return;
  avanzaEntrada(ahora); escribeHasta(ahora);
  const f=cuadroActual(ahora);
  if(f&&hayDibujo(actor.quien,f[0])){      // si el dibujo aún no llega, queda el cuadro anterior
    if(capaDe!==fondo+actor.quien) capa();
    const v=pintado; if(!cerca&&v&&v.id===f[0]&&v.dx===f[2]&&v.g===actor.g&&v.quien===actor.quien&&v.puesto===puesto) return;      // nada cambió: no se vuelve a pintar (el primer plano se mueve solo: ese sí, siempre)
    pintado=cerca?null:{id:f[0],dx:f[2],g:actor.g,quien:actor.quien,puesto};
    ctx.clearRect(0,0,ANCHO,ALTO); if(cerca) lentePrimerPlano(ahora);
    const t0=performance.now(); pintaActor(ctx,actor.quien,actor.g,f,puesto); ctx.setTransform(1,0,0,1,0,0);
    const demora=performance.now()-t0; if(demora>50) actor.desde+=demora;      // si el dibujo tardó en cargar, el gesto no se come sus primeros cuadros
  }
}

/* ---------- Escena: un fondo suelto, o el tribunal con sus puestos (herramientas/tribunal_hd.py) ---------- */
const TRIB="assets-hd/tribunal/"; let fondo=null;
const PUESTOS={ defensa:{mesa:true,x:0}, estrado:{x:3360}, fiscalia:{mesa:true,x:6720}, ayudante:{mesa:true, delante:true}, juez:{mesa:true, delante:true} };   // x = dónde está en el recorrido de la cámara; delante = el personaje va por delante de la mesa
const BARRIDO=26*TICK;                    // 26 cuadros, medido en el video del dueño (fragmento_nuevo.mp4)
let puesto=null, barrido=null;          // puesto=null: fuera del tribunal
const IMG={};
function img(ruta){                         // .lista = ya se puede pintar (o no hubo caso: se avisa y el juego sigue)
  let im=IMG[ruta]; if(im) return im; im=IMG[ruta]=new Image(); let n=0;
  const va=()=>{ im.src=conV(ruta); return im.decode().catch(()=>{ if(im.naturalWidth) return; if(DEL_DISCO||++n>2){ console.warn("ERR_ imagen",ruta); return; } return pausa(800*n).then(va); }); };
  im.llega=va().then(()=>{ im.lista=true; }); return im;
}
const estampa=(c,ruta,...a)=>{ const im=img(ruta); if(im.naturalWidth) c.drawImage(im,...a); };      // una imagen que falló no detiene la escena
/* El fondo y la mesa se pintan en un lienzo, en el mismo cuadro que el personaje (como fondo de página llegaban tarde, después del diálogo) */
const PUESTA={};
function imagen(id,ruta){
  const l=$(id), x=l.getContext("2d"); PUESTA[id]=ruta; x.clearRect(0,0,ANCHO,ALTO); if(!ruta) return; if(ruta==="negro"){ x.fillStyle="#000"; x.fillRect(0,0,ANCHO,ALTO); return; }
  const im=img(ruta); if(!im.naturalWidth){ im.addEventListener("load",()=>{ if(PUESTA[id]===ruta) imagen(id,ruta); },{once:true}); return; }
  const k=Math.max(ANCHO/im.naturalWidth,ALTO/im.naturalHeight), w=im.naturalWidth*k, h=im.naturalHeight*k; x.drawImage(im,(ANCHO-w)/2,(ALTO-h)/2,w,h);
}
/* Cambio de puesto al hablar otra persona: corte seco, como en Trilogy (sin mezclar las escenas: el dueño no lo quiere).
   Se va el cuadro de texto y vuelve TRAS_CORTE después, cuando la escena nueva ya se ve */
const TRAS_CORTE=150; let corteHasta=0;
function corta(a){
  if(!puesto||a===puesto){ enPuesto(a); return; }
  cuadroVe(false); corteHasta=Infinity;
  requestAnimationFrame(()=>requestAnimationFrame(()=>corteHasta=performance.now()+TRAS_CORTE));
  enPuesto(a);
}
function borraActor(){ actor.quien=actor.gesto=actor.g=null; actor.fase="nada"; pintado=null; ctx.clearRect(0,0,ANCHO,ALTO); }
/* Un fondo puede tener algo por delante (hoy, el marco del vidrio del centro de detención): CASO.delante={"ruta del fondo":{img:"ruta", tras:[hojas que quedan detrás]}}. Los demás se paran de este lado. */
function enFondo(ruta){ fondo=ruta; $("fondo").classList.remove("apagado"); puesto=null; imagen("fondo",ruta); imagen("mesa",CASO?.delante?.[ruta]?.img||null); capa(); }
let capaDe=null; function capa(){ capaDe=fondo+actor.quien; const v=!puesto&&CASO?.delante?.[fondo]; if(v) lienzo[v.tras.includes(actor.quien)?"after":"before"]($("mesa")); }   // se mueve el marco y no a la persona, para no cortarle el fundido
function enPuesto(p){ $("fondo").classList.remove("apagado"); if(p===puesto) return; puesto=p; $("personaje")[PUESTOS[p].delante?"before":"after"]($("mesa")); imagen("fondo",`${TRIB}${p}.webp`); imagen("mesa",PUESTOS[p].mesa?`${TRIB}mesa-${p}.webp`:null); }
/* Barrido de cámara (cuando alguien interrumpe): la escena sale con su personaje, la sala pasa borrosa y entra la otra
   escena con el suyo ya en pose. Parte y llega suave; lo borroso depende de la velocidad. El resto de los cambios es corte. */
function barre(a,llega,fin,banco){       // banco = barrido:"banco": la única vez que la cámara barre hasta la mesa de al lado (queda a la izquierda de la defensa)
  if(banco){ PUESTOS.ayudante.x=-ANCHO; const f=fin; fin=()=>{ delete PUESTOS.ayudante.x; f(); }; }
  const de=puesto, x0=PUESTOS[de]?.x, x1=PUESTOS[a].x;
  if(x0===undefined||x1===undefined||a===de){ enPuesto(a); fin(); return; }
  const ahora=performance.now(), f=actor.quien&&cuadroActual(ahora);
  const gente={[a]:llega}; if(f) gente[de]={quien:actor.quien,g:actor.g,f};
  barrido={desde:ahora,x0,x1,gente,fin,ms:BARRIDO*(Math.abs(x1-x0)>4000?1.3:1)};
  pintaBarrido(ahora); $("barrido").style.display="block"; cuadroVe(false);
  borraActor(); enPuesto(a);
}
const bctx=$("barrido").getContext("2d");
const mctx=document.createElement("canvas").getContext("2d"); mctx.canvas.width=ANCHO/2; mctx.canvas.height=ALTO/2;
function movido(ancho,pinta){                // foto movida: promedio de varias copias repartidas a lo ancho
  if(ancho<12){ pinta(bctx,0); return; }
  const n=Math.min(16,Math.ceil(ancho/12));
  mctx.setTransform(1,0,0,1,0,0); mctx.clearRect(0,0,ANCHO/2,ALTO/2); mctx.setTransform(.5,0,0,.5,0,0);
  mctx.globalCompositeOperation="lighter"; mctx.globalAlpha=1/n;
  for(let i=0;i<n;i++) pinta(mctx,((i+.5)/n-.5)*ancho);
  mctx.globalCompositeOperation="source-over"; bctx.drawImage(mctx.canvas,0,0,ANCHO,ALTO);
}
function pintaBarrido(ahora){                // devuelve true al llegar
  const b=barrido, t=Math.min(1,(ahora-b.desde)/b.ms);
  if(t>=1){ barrido=null; b.fin(); $("barrido").style.display="none"; return true; }
  const cam=Math.round(b.x0+(b.x1-b.x0)*(1-Math.cos(Math.PI*t))/2), borroso=Math.min(1,Math.max(0,(Math.sin(Math.PI*t)-.2)/.45));
  const estela=Math.min(260,Math.abs(b.x1-b.x0)*Math.PI/2*Math.sin(Math.PI*t)*TICK/b.ms);   // cuánto avanza la cámara en un cuadro
  const cerca=Object.keys(PUESTOS).filter(n=>PUESTOS[n].x!==undefined&&Math.abs(PUESTOS[n].x-cam)<ANCHO+estela).map(n=>({n,mesa:PUESTOS[n].mesa,dx:PUESTOS[n].x-cam,g:b.gente[n]}));
  const sala=(c,m)=>{ estampa(c,TRIB+"panorama.webp",ANCHO-cam+m,0); for(const q of cerca) if(q.mesa) estampa(c,`${TRIB}${q.n}.webp`,q.dx+m,0); };
  if(cam<0) movido(estela,sala);            // barrido:"banco": la mesa de Magnum queda a la izquierda de la defensa y no está en barrido.webp
  else if(borroso<1) sala(bctx,0);
  if(borroso>0&&cam>=0){ bctx.globalAlpha=borroso; estampa(bctx,TRIB+"barrido.webp",cam/8,0,ANCHO/8,ALTO,0,0,ANCHO,ALTO); bctx.globalAlpha=1; }
  for(const q of cerca){                      // la gente y las mesas, movidas igual que el fondo
    const capas=[()=>q.g&&movido(estela,(c,m)=>pintaActor(c,q.g.quien,q.g.g,q.g.f,q.n,q.dx+m)), ()=>q.mesa&&movido(estela,(c,m)=>estampa(c,`${TRIB}mesa-${q.n}.webp`,q.dx+m,0))];
    (PUESTOS[q.n].delante?capas.reverse():capas).forEach(f=>f());
  }
  return false;
}

/* ---------- Sonido: los mismos archivos del juego (assets/sonidos, assets/musica) ---------- */
let AC=null, callado=false; const BUF={};       // callado = pestaña escondida o teléfono bloqueado (ver calla)
function audio(){ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); if(AC.state!=="running"&&!callado) AC.resume()?.catch?.(()=>{}); return AC; }
function carga(ruta){
  if(!BUF[ruta]){ const q=BUF[ruta]=trae(ruta).then(b=>b&&b.arrayBuffer()).then(d=>d&&audio().decodeAudioData(d)).catch(()=>null); q.then(()=>q.lista=true); }
  return BUF[ruta];
}
/* Sin permiso para leer archivos (juego abierto desde el disco) los efectos suenan con <audio>; cada sonido reusa los reproductores que ya terminaron */
const SUELTOS={};
function suelto(ruta,vol=1,vel=1){
  const l=SUELTOS[ruta]=SUELTOS[ruta]||[]; let a=l.find(x=>x.paused||x.ended)||(l.length>5?l.shift():new Audio(conV(ruta))); if(!l.includes(a)) l.push(a);
  a.stop=()=>a.pause(); a.loop=false; a.volume=Math.min(1,vol); a.preservesPitch=false; a.playbackRate=vel; a.currentTime=0; a.play().catch(()=>{}); return a;
}
function suena(ruta,vol=1,vel=1){
  if(callado) return; const pedido=performance.now();                       // con la pestaña escondida no se juntan sonidos para la vuelta; uno que llegó muy tarde ya no suena
  carga(ruta).then(b=>{ if(callado||performance.now()-pedido>1200) return; if(!b){ suelto(ruta,vol,vel); return; } const s=AC.createBufferSource(),g=AC.createGain(); s.buffer=b; s.playbackRate.value=vel; g.gain.value=vol; s.connect(g).connect(AC.destination); s.start(); });
}
/* Todos los hombres usan el mismo blip y todas las mujeres el suyo */
function blip(fem=false){ fem?suena("assets/sonidos/blip_f.wav",.55):suena("assets/sonidos/blip.mp3",.55,1.08); }
let bulla=null;                             // el bullicio de la sala: lo calla el mazo
function bullicio(nombre){ callaBulla(); const mia=bulla={nombre}; carga(`assets/sonidos/${nombre}.mp3`).then(b=>{ if(bulla!==mia) return; if(!b){ mia.el=suelto(`assets/sonidos/${nombre}.mp3`,.9); mia.el.loop=true; if(callado) mia.el.pause(); return; }
  const s=AC.createBufferSource(), g=AC.createGain(); s.buffer=b; s.loop=true; if(nombre==="avion"){ s.loopStart=.2; s.loopEnd=6.2; } g.gain.value=.9; s.connect(g).connect(AC.destination); s.start(); mia.s=s; mia.g=g; }); }
function callaBulla(){ if(bulla?.s){ bulla.g.gain.setTargetAtTime(0,AC.currentTime,.08); bulla.s.stop(AC.currentTime+.6); } if(bulla?.el){ const a=bulla.el; fundido(a,0,250,()=>a.pause()); } bulla=null; }
function tecla(){ if(callado) return; const a=audio(), n=Math.round(a.sampleRate*.018), b=a.createBuffer(1,n,a.sampleRate), d=b.getChannelData(0);   // tecleo del letrero, hecho con código
  for(let i=0;i<n;i++) d[i]=(Math.random()*2-1)*(1-i/n)**3;
  const s=a.createBufferSource(), f=a.createBiquadFilter(), g=a.createGain(); s.buffer=b; f.type="bandpass"; f.frequency.value=2300; g.gain.value=.5; s.connect(f).connect(g).connect(a.destination); s.start(); }
const rutaSon=n=>`assets/sonidos/${n}${n==="objecion"||n==="testimonio"?".wav":".mp3"}`;
function sfx(nombre){ if(nombre==="mazo") callaBulla(); suena(rutaSon(nombre)); }
/* Música: dos reproductores para pasar de una canción a otra con fundido */
const MUS=[new Audio(),new Audio()]; let musAct=0, musNombre=null;
MUS.forEach(m=>{ m.loop=true; m.volume=0; });
function fundido(el,hasta,ms,fin){ const de=el.volume,t0=performance.now(), yo=el.va={};      // un fundido nuevo reemplaza al que venía: si no, el viejo apagaba la canción siguiente
  const f=()=>{ if(el.va!==yo) return; const k=Math.min(1,(performance.now()-t0)/ms); el.volume=de+(hasta-de)*k; k<1?requestAnimationFrame(f):fin&&fin(); }; f(); }
/* Tema de Cross (a prueba, pedido del dueño): en HD, musica:"objecion" suena con su tema. El tema anterior era "cross-objecion"; para volver al Objection! de antes, vaciar CANCION. Parte con un golpe: entra sin fundido (DE_GOLPE). */
const CANCION={objecion:"cross-protesto"}, DE_GOLPE=["objecion"], rutaMusica=n=>`assets/musica/${CANCION[n]||n}.mp3`;
function musica(nombre,seco=false,degolpe=DE_GOLPE.includes(nombre)){      // degolpe = entra al volumen completo, sin fundido
  if(nombre===musNombre) return; musNombre=nombre;
  const vieja=MUS[musAct]; if(seco) MUS.forEach(m=>{ m.va=null; m.pause(); m.volume=0; }); else fundido(vieja,0,600,()=>vieja.pause());
  if(!nombre) return;
  musAct=1-musAct; const nueva=MUS[musAct]; nueva.va=null; nueva.src=rutaMusica(nombre); nueva.currentTime=0; nueva.volume=degolpe?.7:0;
  if(callado) return;                       // empezará a sonar al volver
  nueva.play().catch(()=>{}); if(!degolpe) fundido(nueva,.7,400);
}
/* Pestaña escondida o teléfono bloqueado: todo se calla. Al volver, la canción sigue donde iba y entra de a poco, igual que el ruido de fondo */
function calla(si){
  if(si===callado) return; callado=si;
  if(si){ MUS.forEach(m=>{ m.va=null; m.pause(); }); bulla?.el?.pause(); AC?.suspend()?.catch?.(()=>{}); return; }
  pintado=null; if(AC) audio(); if(bulla?.g){ const g=bulla.g.gain, t=AC.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(0,t); g.linearRampToValueAtTime(.9,t+.8); }
  bulla?.el?.play().catch(()=>{}); retomaMusica();
}
function retomaMusica(){ const m=MUS[musAct]; if(!musNombre||callado||!m.paused) return; m.volume=0; m.play().then(()=>fundido(m,.7,800)).catch(()=>{}); }
document.addEventListener("visibilitychange",()=>calla(document.hidden)); addEventListener("pagehide",()=>calla(true)); addEventListener("pageshow",()=>calla(document.hidden));
/* Si el navegador suspendió el audio (llamada, ahorro de batería, o no dejaba sonar sin un toque), vuelve con el primer toque o tecla */
for(const e of ["pointerdown","touchend","keydown"]) addEventListener(e,()=>{ calla(document.hidden); if(AC) audio(); retomaMusica(); },true);

/* ---------- Diálogo ---------- */
let tx=null, alSeguir=null;
function pausaTras(t,i){                   // espera después de la letra i
  const c=t[i], sig=t[i+1];
  if(/[.!?…]/.test(c)&&/[.!?…]/.test(sig||"")) return c==="."?PAUSA_COMA:LETRA;   // «...» lento, «¡¿Qué?!» seguido
  if(sig===undefined) return LETRA;
  if(/[.!?…]/.test(c)) return PAUSA_PUNTO;
  if(/[,;:]/.test(c)&&sig===" ") return PAUSA_COMA;
  return LETRA;
}
/* Velocidad según la situación (estudiada en la versión DS): cuadros por letra. Las proporciones son las de la pauta del dueño. */
const VEL={rapido:2,normal:3,nervioso:4,pausado:4,drama:6};
const GESTO_NERVIOSO=/^(nervios|sudor|desesperacion|retroceso|desconcierto|goteo)$/, GESTO_RAPIDO=/^(orden|grito)$/;
function velocidadDe(p,gesto){             // lo que diga la línea manda; si no dice nada, se nota por la situación
  if(p.velocidad) return VEL[p.velocidad]||+p.velocidad||VEL.normal;
  const t=p.texto.replace(MARCA,"");
  if(p.lento||/^(badum|drama)$/.test(p.sfx||"")) return VEL.drama;                         // revelación
  if(p.clase) return VEL.normal;                                                           // un testimonio se lee parejo
  if(/(^|[^\p{L}-])(\p{L})-\2/iu.test(t)||GESTO_NERVIOSO.test(gesto||"")) return VEL.nervioso;   // tartamudea («¡S-sí!») o cara de nervios
  if(GESTO_RAPIDO.test(gesto||"")||(t.length<=32&&/^¡[^¡!]+!$/.test(t))) return VEL.rapido;       // grito corto
  return VEL.normal;
}
/* Marcas dentro del texto: [r]…[/r] = rojo, [v]…[/v] = verde · [rapido]…[/rapido], [nervioso]…, [pausado]…, [drama]… = velocidad de ese pedazo · [p] o [p=800] = pausa (ms)
   · [m=gesto] = cambia de gesto a mitad de la frase, sin que se vaya el cuadro · [s], [s=0|1|2] = temblor · [f] = destello · [x=sonido] */
const MARCA=/(\[\/?(?:r|v|p|rapido|normal|nervioso|pausado|drama|s|f)\]|\[(?:p|m|s|x)=[\w-]+\])/g;
function leeMarcas(t){
  const rojo=[], ritmo=[], pausas={}, eventos={}; let limpio="", ini=0, vel=null, desde=0;
  for(const parte of t.split(MARCA)){
    const m=parte.match(/^\[(\/?)(\w+)(?:=([\w-]+))?\]$/), n=limpio.length;
    if(!m) limpio+=parte;
    else if(m[2]==="p") pausas[n]=+m[3]||PAUSA_P;
    else if("msfx".includes(m[2])) (eventos[n]=eventos[n]||[]).push([m[2],m[3]]);
    else if(m[2]==="r"||m[2]==="v"){ if(m[1]) rojo.push([ini,n,m[2]==="v"?"verde":"rojo"]); else ini=n; }
    else if(m[1]) ritmo.push([desde,n,VEL[vel]]); else { vel=m[2]; desde=n; }
  }
  return {limpio,rojo,ritmo,pausas,eventos};
}
function pinta(el,t,rojo,n=t.length){
  if(!rojo.length){ el.textContent=t.slice(0,n); return; }
  const trozos=[]; let i=0;
  for(const [a,b,color] of rojo){ if(a>=n) break; const s=document.createElement("span"); s.className=color||"rojo"; s.textContent=t.slice(a,Math.min(b,n)); trozos.push(t.slice(i,a),s); i=Math.min(b,n); }
  el.replaceChildren(...trozos,t.slice(i,n));
}
/* El cuadro aparece de golpe y la barra de botones sube deslizándose (18 cuadros); al esconderse, las dos se van de una vez (video del dueño) */
let ocultoDesde=0;
function cuadroVe(si){ const c=$("cuadro"); if(si===c.classList.contains("ve")) return; c.classList.toggle("ve",si); if(!si) ocultoDesde=performance.now(); else if(performance.now()-ocultoDesde>60) subeBarra(); }
function subeBarra(){ document.querySelector("#riel .atajos").animate([{transform:"translateY(100%)"},{transform:"none"}],{duration:18*TICK}); }
function preparaCuadro(nombre,clase){
  $("nombre").textContent=nombre||""; $("nombre").style.visibility=nombre?"":"hidden";
  $("texto").textContent=""; $("texto").className=clase; $("sigue").classList.remove("ve"); $("atras").classList.remove("ve"); $("sigue").classList.toggle("medio",!!examen);
  $("b-presionar").hidden=!examen?.presiona; $("b-historial").hidden=!conHistorial; $("b-expediente").hidden=!inventario().length; $("t-expediente").textContent=examen||pedido?"Presentar":"Expediente";
}
function escribe(nombre,texto,fem,fin,clase="",{vel=VEL.normal,oculto}={}){   // clase: "declaracion" (verde) o "titulo" (naranja, al centro)
  const pensar=texto.startsWith("(")||clase==="titulo"||clase==="acotacion"; preparaCuadro(clase==="titulo"?"":nombre,clase||(pensar?"pensamiento":"")); cuadroVe(true);
  const {limpio,rojo,ritmo,pausas,eventos}=leeMarcas(texto); texto=limpio; if(clase!=="titulo") anota(nombre,texto,rojo,clase||(pensar?"pensamiento":""));
  tx={mudo:clase==="acotacion",texto,rojo,i:0,toca:performance.now(),suena:true,fem,habla:!pensar&&!oculto,vel,ritmo,pausas,eventos}; alSeguir=fin; habla(tx.habla); if(quitaVida){ quitaVida=false; luego(24*TICK,()=>{ if(!examen){ enContra=false; muestraVida(); } }); }   // oculto: habla alguien que no se ve; la boca del que está en pantalla queda quieta
}
function escribeHasta(ahora){              // lo llama cada cuadro de pantalla: así el ritmo no se atrasa
  if(!tx) return;
  if(ahora-tx.toca>250) tx.toca=ahora;     // volvió de otra pestaña: seguir desde aquí, sin apurarse
  while(tx&&ahora>=tx.toca){
    const ev=tx.eventos[tx.i]; if(ev){ delete tx.eventos[tx.i]; ev.forEach(evento); if(ahora<tx.toca) return; }
    const i=tx.i, c=tx.texto[i], v=tx.ritmo.find(([a,b])=>i>=a&&i<b)?.[2]??tx.vel, corte=pausaTras(tx.texto,i);
    const p=(corte>LETRA?corte*(v>=6?1.5:v<3?.7:1):v*CUADRO_DS)+(tx.pausas[i+1]||0);   // la velocidad cambia las letras; las pausas, apenas
    if(c!==" "){ if(tx.suena){ if(!tx.mudo) blip(tx.fem); if(tx.habla&&!/[.,;:!?¡¿…«»]/.test(c)) bocaBlip(); } tx.suena=v>=5||!tx.suena; }
    if(p>8*CUADRO_DS){ actor.cierra=ahora+LETRA; tx.suena=true; }                                     // en las pausas, boca cerrada
    tx.i++; tx.toca+=p; pinta($("texto"),tx.texto,tx.rojo,tx.i);
    if(tx.i>=tx.texto.length) terminaTexto();
  }
}
function evento([que,v]){
  if(que==="s") temblor(+(v??1)); else if(que==="f") destello(); else if(que==="x"){ sfx(v); efectoDe(v); }
  else { const t=tx; t.toca=Infinity; ponGesto(actor.quien,v,()=>{ if(tx!==t) return; actor.hablando=t.habla; t.toca=performance.now(); }); }   // el texto espera a que termine el movimiento
}
function terminaTexto(){
  const m=Object.values(tx.eventos).flat().filter(e=>e[0]==="m").pop(); if(m) poneQuieto(actor.quien,m[1]);     // si se saltó la frase, queda en el último gesto
  pinta($("texto"),tx.texto,tx.rojo); tx=null; habla(false); $("sigue").classList.add("ve"); $("atras").classList.toggle("ve",examen?.i>0); }
function avanza(){
  if(cartel){ cartel(); return; }
  if(barrido||ocupado||exp||hist||senal||inv) return;
  if(actor.fase==="entrada"&&actor.alEntrar){ terminaEntrada(performance.now()); return; }   // saltar el movimiento
  if(tx){ terminaTexto(); return; }
  const f=alSeguir; alSeguir=null; f&&f();
}
$("pantalla").addEventListener("click",avanza);
const enPortada=()=>$("portada").style.display!=="none";
const TECLAS={" ":avanza, Enter:avanza, ArrowRight:avanza, ArrowLeft:()=>retrocede(), w:()=>presiona(), q:()=>abreExpediente(), Tab:()=>abreExpediente(), h:()=>abreHistorial(), Escape:()=>portada()};
const TECLAS_EXP={ArrowRight:()=>elige(exp.sel+1), ArrowLeft:()=>elige(exp.sel-1), e:()=>presenta(), Enter:()=>presenta(), q:()=>cierraExpediente(), Tab:()=>cierraExpediente(), Backspace:()=>cierraExpediente(), Escape:()=>cierraExpediente()};
const TECLAS_OPC={ArrowDown:()=>marca(opc.sel+1), ArrowUp:()=>marca(opc.sel<0?-1:opc.sel-1), Enter:()=>opc.elige(opc.sel), " ":()=>opc.elige(opc.sel), q:()=>abreExpediente(), Tab:()=>abreExpediente(), h:()=>abreHistorial(), Escape:()=>portada()};
const TECLAS_HIST={h:()=>cierraHistorial(), Escape:()=>cierraHistorial(), Backspace:()=>cierraHistorial(), ArrowUp:()=>$("h-lista").scrollBy({top:-160,behavior:"smooth"}), ArrowDown:()=>$("h-lista").scrollBy({top:160,behavior:"smooth"})};
addEventListener("keydown",e=>{ const f=(senal?{Escape:()=>portada()}:hist?TECLAS_HIST:exp?TECLAS_EXP:inv?TECLAS_INV:opc?TECLAS_OPC:TECLAS)[e.key.length===1?e.key.toLowerCase():e.key]; if(!f||enPortada()) return; e.preventDefault(); if(!e.repeat||hist||inv?.mira&&e.key.startsWith("Arrow")) f(); });
for(const [id,f] of [["atras",()=>retrocede()],["sigue",avanza],["b-presionar",()=>presiona()],["b-expediente",()=>abreExpediente()],["b-salir",()=>portada()],["b-volver",()=>cierraExpediente()],["b-presentar",()=>presenta()],["b-historial",()=>abreHistorial()],["b-cerrar",()=>cierraHistorial()],["historial",()=>{}],["velo",()=>{}]])
  $(id).addEventListener("click",e=>{ e.stopPropagation(); f(); });

/* ---------- Historial (la libreta de Cross): todo lo dicho hasta ahora. Un caso con sinHistorial:true lo recibe recién en la línea con historial:true ---------- */
let hist=false, conHistorial=true, dichos=[];
function anota(nombre,texto,rojo,clase){ if(/^[.\s]*$/.test(texto)||clase==="declaracion"&&dichos.some(d=>d.clase===clase&&d.texto===texto)) return; dichos.push({nombre,texto,rojo,clase}); }
function abreHistorial(){
  if(hist||exp||barrido||ocupado||!conHistorial||!$("cuadro").classList.contains("ve")) return;
  if(tx) terminaTexto(); hist=true;
  $("h-lista").replaceChildren(...dichos.map(d=>{ const f=document.createElement("div"), n=document.createElement("b"), t=document.createElement("p"); n.textContent=d.nombre; t.className=d.clase; pinta(t,d.texto,d.rojo); f.append(n,t); return f; }));
  $("historial").classList.add("ve"); $("h-lista").scrollTop=$("h-lista").scrollHeight;
}
function cierraHistorial(){ hist=false; $("historial").classList.remove("ve"); }
{ const l=$("h-lista"), va=n=>()=>l.scrollBy({top:n*l.clientHeight,behavior:event?.repeat?"auto":"smooth"}); Object.assign(TECLAS_HIST,{ArrowUp:va(-.18),ArrowDown:va(.18),PageUp:va(-.85),PageDown:va(.85),Home:()=>l.scrollTop=0,End:()=>l.scrollTop=l.scrollHeight,Enter:()=>cierraHistorial(),h:()=>{ if(!event?.repeat) cierraHistorial(); }}); }

/* ---------- Expediente: CASO.pruebas = {id:{nombre, texto, img}}; CASO.expediente = ids del comienzo; una línea con prueba:"id" agrega otra ---------- */
let exp=null, tengo=[], mirada=null;       // exp = {sel} mientras está abierto; mirada = la última prueba que se miró: ahí se abre la próxima vez
const inventario=()=>tengo, POR_PAGINA=10, pagina=()=>Math.floor(exp.sel/POR_PAGINA);
function elige(n,mudo){
  if(n<0||n>=tengo.length||exp.sel===n) return; if(!mudo) menu("elige"); const antes=exp.sel===undefined?-1:pagina(); exp.sel=n; mirada=tengo[n]; const p=CASO.pruebas[mirada];
  $("f-img").src=conV(p.img); $("f-nombre").textContent=p.nombre; achica($("f-nombre"),2.35); $("f-texto").textContent=p.texto; ajusta($("f-texto"));
  if(pagina()!==antes) llenaFila();
  [...$("fila").children].forEach((b,i)=>b.classList.toggle("sel",i===n%POR_PAGINA));
}
/* Las pruebas van de a diez: con más de diez hay páginas (flechas a los lados de la fila; con el teclado, arriba y abajo, o seguir de largo) */
function llenaFila(){
  const de=pagina()*POR_PAGINA, hojas=Math.ceil(tengo.length/POR_PAGINA);
  $("fila").replaceChildren(...Array.from({length:POR_PAGINA},(_,i)=>{ const b=document.createElement("button"), id=tengo[de+i]; b.tabIndex=-1;
    if(id){ const m=new Image(); m.src=conV(CASO.pruebas[id].img); m.alt=CASO.pruebas[id].nombre; b.append(m); b.addEventListener("click",e=>{ e.stopPropagation(); elige(de+i); }); } else b.disabled=true; return b; }));
  $("e-antes").classList.toggle("ve",de>0); $("e-despues").classList.toggle("ve",pagina()<hojas-1); $("e-hoja").textContent=hojas>1?`${pagina()+1} / ${hojas}`:"";
}
function pasaPagina(p){ const n=pagina()+p; if(n>=0&&n*POR_PAGINA<tengo.length) elige(Math.min(exp.sel+p*POR_PAGINA,tengo.length-1)); }
for(const [id,p,d] of [["e-antes",-1,"M15 3 4 16l11 13"],["e-despues",1,"M5 3 16 16 5 29"]]){ const b=document.createElement("button"); b.id=id; b.tabIndex=-1; b.className="e-pagina"; b.setAttribute("aria-label",p<0?"Pruebas anteriores":"Más pruebas"); b.innerHTML=`<svg viewBox="0 0 20 32"><path d="${d}"/></svg>`; b.addEventListener("click",e=>{ e.stopPropagation(); if(exp) pasaPagina(p); }); $("expediente").append(b); }
{ const s=document.createElement("span"); s.id="e-hoja"; document.querySelector("#expediente>h2").append(s); }
Object.assign(TECLAS_EXP,{ArrowUp:()=>pasaPagina(-1), ArrowDown:()=>pasaPagina(1), PageUp:()=>pasaPagina(-1), PageDown:()=>pasaPagina(1), Home:()=>elige(0), End:()=>elige(tengo.length-1)});
/* Texto largo de una prueba: la letra baja en dos pasos hasta que cabe; si ni así, se desliza */
function ajusta(t){ const pasa=()=>t.scrollHeight>t.clientHeight+3; t.classList.remove("larga","muylarga"); t.scrollTop=0; if(pasa()) t.classList.add("larga"); if(pasa()) t.classList.add("muylarga"); }
function abreExpediente(){
  if(exp||hist||barrido||ocupado||!tengo.length||!$("cuadro").classList.contains("ve")) return;
  if(tx) terminaTexto();
  exp={}; $("velo").classList.add("ve"); elige(Math.max(0,tengo.indexOf(mirada)),true); $("b-presentar").hidden=!(examen||pedido); $("cuadro").classList.add("quieto"); menu("abre");
  $("velo").animate([{opacity:0},{opacity:1}],{duration:4*TICK});
  $("expediente").animate([{transform:"scale(.82)"},{transform:"none"}],{duration:5*TICK});
}
function cierraExpediente(fin){
  if(!exp) return; const exp0=exp; exp=null; ocupado=true; if(!fin) menu("cierra");
  $("expediente").animate([{transform:"none"},{transform:"scale(.4)"}],{duration:8*TICK});
  const alCerrar=exp0?.alCerrar; luego(8*TICK,()=>{ ocupado=false; $("velo").classList.remove("ve"); $("cuadro").classList.remove("quieto"); fin?fin():alCerrar?alCerrar():subeBarra(); });
}
/* Ficha de la prueba recién recibida (como en el juego DS): sale sola después de la línea que trae prueba:"id" y espera al jugador.
   Si la línea no es de nadie (nombre:""), la ficha sale con ella y se lee su texto; callada:true = entra al expediente sin ficha */
function muestraFicha(id){
  const p=CASO.pruebas[id], v=$("nueva"); $("n-img").src=conV(p.img); $("n-nombre").textContent=p.nombre; $("n-texto").textContent=p.texto; sfx("prueba"); mirada=id;
  v.classList.add("ve"); achica($("n-nombre"),2.6); ajusta($("n-texto"));      // cuatro renglones o más: letra un poco más chica
  v.animate([{opacity:0},{opacity:1}],{duration:5*TICK}); $("n-hoja").animate([{transform:"scale(.82)"},{transform:"none"}],{duration:5*TICK});
}
function escondeFicha(fin){ ocupado=true; $("nueva").animate([{opacity:1},{opacity:0}],{duration:8*TICK,fill:"forwards",id:"cierra"}); luego(8*TICK,()=>{ ocupado=false; $("nueva").classList.remove("ve"); $("nueva").getAnimations().forEach(a=>a.cancel()); fin(); }); }
function presenta(){ if(!exp||!(examen||pedido)) return; const id=tengo[exp.sel], ex=examen||pedido; cierraExpediente(()=>ex.presenta(id)); }

/* ---------- Burbuja (¡Protesto!, ¡Un momento!, ¡Toma ya!): tiempos medidos en el video del dueño, a 60 cuadros por segundo ----------
   destello que se apaga en 4 cuadros, otro igual a los 11, tiembla del 10 al 31, se va a los 60 */
let ocupado=false, turno=0;
function luego(ms,f){ const t=turno; setTimeout(()=>{ if(t===turno) f(); },ms); }
const VOZ={justo:{protesto:"justo-protesto-mix","un-momento":"justo-momento-mix","toma-ya":"justo-tomaya-mix"}, raskolnikov:{protesto:"raskolnikov-protesto-mix","un-momento":"raskolnikov-momento-mix"}};      // por hoja; sin voz propia suena «objecion»
/* Tema propio al protestar (pedido del dueño, Raskolnikov): su «¡Protesto!» deja todo en silencio, la cámara llega a él ya apuntando, un instante mudo, entra su tema de golpe y recién después habla.
   Sale solo en cualquier caso; con musica:"otra" en la línea manda la línea. TEMA_MS = [silencio desde que llega la cámara, música sola antes de hablar] */
const TEMA={raskolnikov:"raskolnikov-contraataque"}, TEMA_MS=[450,1300];
const temaDe=p=>p.burbuja==="protesto"&&typeof p.musica!=="string"?TEMA[CASO.personajes[p.quien]?.hoja]:null;
function burbuja(cual,quien,fin){
  ocupado=true; cuadroVe(false); $("burbuja").src=conV(`assets-hd/burbujas/${cual}.webp`); $("burbuja").style.display="block";
  sfx(VOZ[CASO.personajes[quien]?.hoja]?.[cual]||"objecion");
  const c=n=>n/60, azar=()=>`translate(${(Math.random()*3-1.5).toFixed(2)}%,${(Math.random()*5-2.5).toFixed(2)}%)`;
  $("destello").animate([[0,1],[4,0],[10.99,0],[11,1],[15,0],[60,0]].map(([n,o])=>({offset:c(n),opacity:o})),{duration:60*TICK});
  const pasos=[{offset:0,transform:"none"}]; for(let n=10;n<31;n+=3) pasos.push({offset:c(n),transform:azar()}); pasos.push({offset:c(31),transform:"none"},{offset:1,transform:"none"});
  $("burbuja").animate(pasos.map(p=>({...p,easing:"steps(1,end)"})),{duration:60*TICK});
  luego(60*TICK,()=>{ ocupado=false; $("burbuja").style.display="none"; fin(); });
}

/* ---------- Elegir: {opciones:[{texto, lineas:[líneas], mal:true}, …]} — cada opción muestra sus líneas y el guion sigue; con "mal" vuelve a la pregunta ---------- */
let opc=null;                              // {sel, n, elige} mientras se elige; el cuadro queda con la frase anterior
function elegirOpcion(lista,fin){
  $("sigue").classList.remove("ve");
  $("opciones").replaceChildren(...lista.map((o,i)=>{ const b=document.createElement("button"); b.tabIndex=-1; b.textContent=o.texto; b.addEventListener("click",e=>{ e.stopPropagation(); opc?.elige(i); }); b.addEventListener("pointerenter",()=>marca(i)); return b; }));
  opc={sel:-1,n:lista.length,elige(i){ if(i<0){ marca(0); return; } opc=null; menu("ok"); $("opciones").classList.remove("ve"); enFila(lista[i].lineas,lista[i].mal?()=>elegirOpcion(lista,fin):fin); }};
  $("opciones").classList.add("ve");
}
function marca(i){ if(!opc||opc.sel===i) return; menu("elige"); opc.sel=(i+opc.n)%opc.n; [...$("opciones").children].forEach((b,j)=>b.classList.toggle("sel",j===opc.sel)); }

/* ---------- Pasos sin diálogo ----------
   {letrero:[líneas]}      fecha y lugar, letra por letra sobre negro (tocar lo completa; después sigue solo)
   {escena:{fondo, sonido, espera, corte}}  funde a negro, cambia de lugar y vuelve; con "corte" vuelve de golpe con la línea que sigue.
                           Con quien/puesto/gesto vuelve al tribunal con esa persona a la vista; queda:ms = cuánto se la mira antes de seguir
   {apaga:true, vacio}     se oscurece el fondo y solo queda la persona; con "vacio" no queda nadie
   {aparece:"quien", gesto}  esa persona aparece de a poco, sin decir nada; con sale:true, quien estaba se desvanece antes; ms = cuánto demora (900)
   {vacia:"fiscalia", ms}  corte a un puesto del tribunal donde no hay nadie
   {seva:true}             quien está a la vista se desvanece y no queda nadie */
const llenaLienzo=()=>lienzo.getAnimations().forEach(a=>{ if(a.id==="vacio") a.cancel(); });
let cartel=null;
function negro(si,ms,fin){ const n=$("negro"), de=getComputedStyle(n).opacity; n.style.opacity=si?1:0; if(!ms||+de===(si?1:0)){ fin?.(); return; }
  n.animate([{opacity:de},{opacity:si?1:0}],{duration:ms}); luego(ms,()=>fin?.()); }
function letrero(lineas,fin){
  const todo=lineas.join("\n"), t=turno, el=$("letrero"); let i=0, listo=false; negro(true); cuadroVe(false); el.textContent="";
  const cierra=()=>{ if(!cartel||t!==turno) return; cartel=null; el.textContent=""; fin(); };
  const acaba=()=>{ if(listo) return; listo=true; el.textContent=todo; luego(1500,cierra); };
  cartel=()=>listo?cierra():acaba();
  const tic=()=>{ if(listo||t!==turno) return; const c=todo[i++]; el.textContent=todo.slice(0,i); if(c.trim()) tecla(); if(i<todo.length) setTimeout(tic,c==="\n"?420:75); else acaba(); };
  luego(500,tic);
}
function escena(e,fin){
  ocupado=true; primerPlano({}); cuadroVe(false); if(e.sonido) bullicio(e.sonido);
  negro(true,600,()=>luego(e.espera||250,()=>{
    borraActor(); vistos.clear(); if(e.fondo) enFondo(e.fondo);
    if(e.quien){ const c=CASO.personajes[e.quien]; enPuesto(e.puesto||c.puesto); vistos.add(c.hoja); poneQuieto(c.hoja,e.gesto||c.gesto); }
    if(e.corte){ ocupado=false; negro(false); fin(); } else negro(false,750,()=>luego(e.queda||0,()=>{ ocupado=false; fin(); }));
  }));
}

/* Un inserto usa la misma imagen que precarga fotosDe. La espera es solo de
   reproducción. enSeco procesa la toma o la reacción y sigue sin registrar texto. */
function inserto(p,fin){
  const objeto=$("objeto"), avanzar=$("continuar-objeto");
  objeto.classList.add("amplia");
  if(p.esperaToque) objeto.classList.add("pista");
  const cerrar=()=>{
    objeto.classList.remove("ve","amplia","pista");
    avanzar.classList.remove("ve");
    fin();
  };
  return ()=>{
    if(!p.esperaToque){ cerrar(); return; }
    // La toma ya terminó. La misma acción que avanza los letreros sirve
    // tanto al pulsar la pantalla como al usar Enter, espacio o flecha.
    avanzar.classList.add("ve");
    cartel=()=>{ cartel=null; cerrar(); };
  };
}

/* ---------- Guion ----------
   Caminos que se recuerdan: marca:"x" en una línea (o sola: {marca:"x"}) deja anotado algo; si:"x" / no:"x" (o listas) = esa línea solo sale si eso está / no está.
   Sirve cualquier marca, una prueba que se tenga o algo ya visto en la investigación. {saca:"id"} quita una prueba del expediente. {pausa:ms} = espera que se puede saltar tocando. */
let marcas=new Set();
const hay=id=>marcas.has(id)||tengo.includes(id)||invHechos.includes(id), cumple=p=>!p||[].concat(p.si||[]).every(hay)&&![].concat(p.no||[]).some(hay);
let CASO=null, pc=0, cargando=false;
function portada(){ lienzo.classList.remove("leyendo"); turno++; opc=pedido=null; quitaVida=danada=false; limpiaJuicio(); $("opciones").classList.remove("ve"); $("nueva").classList.remove("ve"); cierraHistorial(); llenaLienzo(); ocupado=enContra=false; cartel=null; callaBulla(); $("letrero").textContent=""; $("objeto").classList.remove("ve","amplia","pista"); $("continuar-objeto").classList.remove("ve"); negro(false); for(const e of [$("negro"),$("nueva"),lienzo]) e.getAnimations().forEach(a=>a.cancel()); delete PUESTOS.ayudante.x; faltaAlgo=false; avisa(false); sigueCola(); exp=null; muestraVida(); $("velo").classList.remove("ve"); $("burbuja").style.display="none"; examen=barrido=tx=alSeguir=null; actor.alEntrar=actor.golpe=null; $("barrido").style.display="none"; cuadroVe(false); musica(null); borraActor(); $("portada").style.display=""; pintaPortada(); }
function corre(){ enContra=false; muestraVida(); while(pc<CASO.guion.length&&!cumple(CASO.guion[pc])) pc++; guarda(); const p=CASO.guion[pc++]; prepara(CASO.guion.slice(pc-1,pc+6)); if(!p){ borraGuardado(); portada(); } else if(p.testimonio) cuandoEste(p,()=>testimonio(p)); else paso(p,corre); }
function paso(p,fin,ya){
  if(p.marca) marcas.add(p.marca); if(p.saca) tengo=tengo.filter(id=>id!==p.saca);
  if(Object.keys(p).every(k=>/^(marca|saca|si|no)$/.test(k))){ fin(); return; }
  if(p.pausa){ preparaCuadro("",""); cuadroVe(true); habla(false); $("sigue").classList.add("ve"); const t=turno; let ya=false; const va=()=>{ if(ya||t!==turno) return; ya=true; if(alSeguir===va) alSeguir=null; fin(); }; alSeguir=va; setTimeout(()=>{ if(alSeguir===va&&!exp&&!hist) va(); },p.pausa); return; }
  if(!ya&&!listoPaso(p)){ cuandoEste(p,()=>paso(p,fin,true)); return; }      // espera los dibujos, el fondo y los objetos de este paso (casi siempre ya están)
  if(p.presentar){ const {presentar,lineas,error,...q}=p; paso(q,()=>pide(p,fin)); return; }
  if(p.senalar){ const {senalar,lineas,error,...q}=p; q.texto?paso(q,()=>senala(p,fin)):senala(p,fin); return; }
  if(p.tarjeta){ tarjeta(p.tarjeta,fin); return; }
  if(p.texto&&(!p.clase||p.clase==="acotacion")){ const t=parteFrase(p.texto); if(t){ const {quien,nombre,clase,fem,gesto,puesto:u,muestra,velocidad,primerPlano,prueba}=p; enFila([{...p,texto:t[0],prueba:undefined},{prueba,quien,nombre,clase,fem,gesto,puesto:u,muestra,velocidad,primerPlano,texto:t[1]}],fin); return; } }
  if(danada){ danada=false; quitaVida=true; }
  const tema=temaDe(p);
  if(tema){ const {burbuja:b,musica:_,...q}=p; musica(null,true); callaBulla(); const lista=new Audio(`assets/musica/${tema}.mp3`); lista.preload="auto";
    burbuja(b,p.quien,()=>paso({barrido:true,enPose:true,...q,tema,espera:TEMA_MS[0]+TEMA_MS[1]},fin)); return; }
  if(p.burbuja){ const {burbuja:b,...q}=p; if(q.musica===null){ musica(null,true); delete q.musica; } burbuja(b,p.voz||p.quien,()=>paso({barrido:true,...q},fin)); return; }      // voz:"justo" = el grito es suyo, pero la frase que sigue la dice otro
  for(const id of [].concat(p.prueba||[])) if(!tengo.includes(id)){ tengo.push(id); if(p.callada) continue;      // prueba nueva: el juego se detiene y muestra su ficha
    if(p.quien||p.nombre||!p.texto){ const sigue=fin; fin=()=>paso({nombre:"",clase:"pensamiento",ficha:id,texto:`Se ha añadido «${CASO.pruebas[id].nombre}» al expediente judicial.`},sigue); } else p={...p,clase:"pensamiento",ficha:id}; }
  if(p.ficha){ const sigue=fin; muestraFicha(p.ficha); fin=()=>escondeFicha(sigue); }
  if(p.historial) conHistorial=true;
  for(const b of ["historial","expediente"]) $("b-"+b).classList.toggle("pulsa",p.pulsa===b);   // pulsa:"historial"|"expediente" = ese botón parpadea
  if(p.dano){ vida=Math.max(0,vida-1); sfx("dano1"); destello("#e0261c",14); temblor(2,450); enContra=danada=true; quitaVida=false; muestraVida(); if(!vida) fin=()=>enFila(CASO.derrota||DERROTA,()=>{ llenaVida(); portada(); }); }
  const sonaba=musNombre, trasGolpe=p.sfx==="deskslam"&&typeof p.musica==="string"&&p.musica!==musNombre;      // la canción espera el golpe en la mesa
  if(p.musica!==undefined&&!trasGolpe&&!(p.aparece&&p.sale)) musica(p.musica,p.seco);
  if(p.veredicto){ veredicto(p,fin); return; }
  $("objeto").classList.toggle("ve",!!p.muestra); if(p.muestra) $("objeto").src=conV(p.muestra);   // un objeto a la vista mientras se habla de él
  if(p.muestra&&(p.amplia||p.esperaToque)) fin=inserto(p,fin);
  $("objeto").classList.toggle("acerca",!!p.acerca);
  if(p.acerca){
    const sigue=fin;
    lienzo.classList.add("leyendo");
    fin=()=>{ lienzo.classList.remove("leyendo"); $("objeto").classList.remove("ve","acerca"); sigue(); };
  }
  // Una toma muda también puede entregar una prueba o mostrarla sin añadirla.
  if(p.detalle){
    const detalle=$("detalle"), sigue=fin;
    detalle.className=p.detalle;
    fin=()=>{ detalle.className=""; sigue(); };
  }
  if(lienzo.style.transform||p.sentado||p.escena?.sentado)
    lienzo.style.transform=p.sentado||p.escena?.sentado?"translateY(9%)":"";
  if(p.reacciones){ reacciones(p,fin); return; }
  if(p.letrero){ letrero(p.letrero,fin); return; }
  if(p.escena){ escena(p.escena,fin); return; }
  if(p.toma){ toma(p.toma,fin); return; }
  if(p.investiga){ investiga(p.investiga,fin); return; }
  if(p.opciones){ elegirOpcion(p.opciones,fin); return; }
  if(p.apaga){ ocupado=true; cuadroVe(false); $("fondo").classList.add("apagado"); if(p.vacio) lienzo.animate([{opacity:1},{opacity:0}],{duration:1000,fill:"forwards",id:"vacio"});
    luego(1100,()=>{ if(p.vacio){ borraActor(); vistos.clear(); llenaLienzo(); } ocupado=false; fin(); }); return; }
  if(p.vacia){ ocupado=true; cuadroVe(false); borraActor(); enPuesto(p.vacia); luego(p.ms||1500,()=>{ ocupado=false; fin(); }); return; }
  if(p.seva){ ocupado=true; cuadroVe(false); lienzo.animate([{opacity:1},{opacity:0}],{duration:900,fill:"forwards",id:"vacio"}); luego(1300,()=>{ borraActor(); vistos.clear(); llenaLienzo(); ocupado=false; fin(); }); return; }
  if(p.aparece&&p.sale&&actor.quien){ ocupado=true; cuadroVe(false); lienzo.animate([{opacity:1},{opacity:0}],{duration:400,fill:"forwards",id:"vacio"}); luego(500,()=>{ borraActor(); llenaLienzo(); paso({...p,sale:false},fin); }); return; }
  if(p.aparece){ const c=CASO.personajes[p.aparece]; ocupado=true; cuadroVe(false); vistos.add(c.hoja); poneQuieto(c.hoja,p.gesto||c.gesto);
    lienzo.animate([{opacity:0},{opacity:1}],{duration:p.ms||900}); luego((p.ms||900)+100,()=>{ ocupado=false; fin(); }); return; }
  let sono=false; $("escena").classList.toggle("oscuro",!!p.oscuro);      // oscuro:true = la sala en negro: solo la persona y su mesa
  const golpe=p.sfx||p.tiembla!==undefined||p.destello?()=>{ if(p.sfx) sfx(p.sfx); efectoDe(p.sfx,p); if(trasGolpe&&!sono) luego(380,()=>{ if(musNombre===sonaba) musica(p.musica); }); sono=true; }:null, ch=CASO.personajes[p.quien];
  const antes=puesto; const sigue=()=>{ cortado=puesto!==antes; primerPlano(p,ch); dice(p,ch,golpe,fin); }, a=p.puesto||(puesto||p.lugar==="tribunal"?ch?.puesto:null);
  if(p.fondo!==undefined){ enFondo(p.fondo); sigue(); }
  else if(a&&p.barrido&&ch){
    const g=buscaGesto(ch.hoja,gestoDe(p,ch),a);
    barre(a,{quien:ch.hoja,g,f:!p.enPose&&g.entrada?.[0]||g.base},sigue,p.barrido==="banco");
  }
  else { if(a) corta(a); sigue(); }
}
/* Testimonio: {testimonio:"Título", quien, musica, musicaExamen, pista:[líneas], declaraciones:[{texto, gesto, presionar:[líneas], termina, contra:"prueba", contraLineas:[líneas], error, oculta:"id"}]}
   entre:[líneas] = lo que se dice entre el testimonio y el contrainterrogatorio (con silencio:ms antes de ir a negro)
   Letrero «Testimonio» → se lee completo → letrero «Contrainterrogatorio» → se recorre con « » y se presiona.
   "termina" = presionar esa declaración cierra el testimonio; "contra" = la prueba que la contradice; "oculta" = no está hasta que una línea trae revela:"id";
   "hasta":"id" = la declaración que se va cuando aparece la oculta "id" (así una declaración se modifica); termina:"id" = cierra solo si ya apareció "id", y una línea de presionar con tras:"id" se dice solo desde entonces;
   responde:{idPrueba:[líneas]} en una declaración o en el testimonio = esa prueba tiene su respuesta, sin castigo, y se vuelve a la declaración;
   cierraCon:["a","b"] = el testimonio se cierra solo cuando ya salieron esos revela, en cualquier orden; antes:["a"] junto a "contra" = si falta esa precisión, se muestra prematura y se vuelve sin daño. Si no hay prematura, se hacen las preguntas automáticamente;
   "pista" = lo que se comenta al completar la primera vuelta (pistaVuelta:N para otra). */
let examen=null;                           // {i, ir, presiona, presenta} mientras se recorren las declaraciones
let vida=5, enContra=false, danada=false, quitaVida=false;      // entra y sale por la derecha; se va 24 cuadros después de que empieza la frase siguiente
function muestraVida(){ $("vida").classList.toggle("ve",enContra); [...$("vida").children].forEach((e,i)=>e.classList.toggle("no",i<5-vida)); }
const DERROTA=[{quien:"juez",gesto:"veredicto",sfx:"mazo",musica:null,texto:"Este tribunal ya oyó suficiente. Se cierra la sesión."}];
const ERROR=[{quien:"justo",gesto:"protesto",texto:"¡Esta prueba contradice lo que acaba de decir!"},
  {quien:"juez",gesto:"incredulidad",dano:true,texto:"Yo no veo la contradicción, señor abogado. Y sospecho que usted tampoco."},
  {quien:"justo",gesto:"nervios",texto:"(Uf. Mejor miro bien las pruebas antes de gritar.)"}];
function enFila(lineas,fin){ let i=0; const s=()=>{ while(i<lineas.length&&!cumple(lineas[i])) i++; if(i>=lineas.length){ fin(); return; } prepara(lineas.slice(i,i+5)); paso(lineas[i++],s); }; s(); }
const grita=(cual,l,extra)=>(l=l.filter(cumple)).length===0?[]:[{...l[0],voz:"justo",burbuja:cual,...extra},...l.slice(1)];
function acierto(cual,l){                  // la música se corta en seco, la primera frase va en silencio y vuelve en la segunda
  const antes=musNombre, r=grita(cual,l,{enPose:true,espera:24*TICK,musica:null}); if(r[1]&&r[1].musica===undefined) r[1]={...r[1],musica:antes}; return r;
}
function testimonio(t){
  const ch=CASO.personajes[t.quien], lugar=t.puesto||ch.puesto, antes=musNombre, abiertas=new Set(), visibles=()=>t.declaraciones.filter(d=>(!d.oculta||abiertas.has(d.oculta))&&!abiertas.has(d.hasta));
  const dec=d=>({quien:t.quien,puesto:t.puesto,gesto:d.gesto,texto:d.texto,clase:"declaracion"});
  const pone=d=>{ primerPlano({}); enPuesto(lugar); vistos.add(ch.hoja); poneQuieto(ch.hoja,d.gesto||ch.gesto||"normal"); };
  let vueltas=0;
  const deja=()=>{ examen=tx=alSeguir=actor.alEntrar=actor.golpe=null; quitaVida=true; };      // si el testigo iba entrando en su gesto, su frase ya no sale
  const ir=(i,vuelve)=>{
    const D=visibles(), d=D[i]; prepara([dec(d),...(d.presionar||[]).slice(0,2),dec(D[i+1]||D[0]),{quien:"justo",gesto:"protesto"},...(d.prematura||[]),...(d.contraLineas||[]).slice(0,2)]);
    const va=()=>{
      guardaExamen(t,{i,abiertas:[...abiertas],vueltas});
      examen={i,ir,
        presiona:!d.presionar?null:()=>{ deja(); const L=d.presionar.filter(l=>!l.tras||abiertas.has(l.tras)), nueva=L.map(l=>l.revela).find(r=>r&&!abiertas.has(r)); if(nueva) abiertas.add(nueva); const cierra=d.termina===true||abiertas.has(d.termina)||t.cierraCon?.every(x=>abiertas.has(x));
          enFila(grita("un-momento",L),cierra?corre:()=>{ const V=visibles(); const o=nueva?V.findIndex(x=>x.oculta===nueva):-1; ir(o>=0?o:(V.indexOf(d)+1)%V.length,true); }); },
        presenta(id){ deja();
          const resp=d.responde?.[id]||t.responde?.[id]; if(resp&&![].concat(d.contra||[]).includes(id)){ enFila(resp,()=>ir(i,true)); return; }
          const faltan=[...new Set([].concat(d.antes||[]).filter(a=>!abiertas.has(a)).map(a=>t.declaraciones.find(x=>x.presionar?.some(l=>l.revela===a))))];
          if(faltan.length&&[].concat(d.contra||[]).includes(id)){
            if(d.prematura){ enFila(d.prematura,()=>ir(i,true)); return; }
            const L=faltan.flatMap(x=>x.presionar.filter(l=>!l.tras||abiertas.has(l.tras))); for(const a of d.antes) abiertas.add(a); enFila(grita("un-momento",L),()=>enFila(acierto("protesto",d.contraLineas),corre)); return; }
          if(![].concat(d.contra||[]).includes(id)){ enFila(grita("protesto",d.error||t.error||ERROR,{enPose:true,espera:24*TICK}),()=>ir(i,true)); return; }
          let sacude=true;                // la primera reacción del testigo recibe el golpe
          enFila(acierto("protesto",d.contraLineas.map(l=>{ if(!sacude||l.quien!==t.quien) return l; sacude=false; return {tiembla:1,destello:true,...l}; })),corre); }};
      tx=null; enContra=true; luego(3*TICK,muestraVida);
      paso(dec(d),()=>{ if(i+1<D.length) ir(i+1); else if(t.pista&&++vueltas===(t.pistaVuelta||1)){ deja(); enFila(t.pista,()=>ir(0,true)); } else ir(0); });
    };
    vuelve?porNegro(()=>pone(d),va):va();
  };
  if(retomado){ const r=retomado; retomado=null; r.abiertas.forEach(a=>abiertas.add(a)); vueltas=r.vueltas; const i=Math.min(r.i,visibles().length-1); pone(visibles()[i]); ir(i); return; }      // «Continuar» dentro del contrainterrogatorio (juicio.js)
  musica(null);
  tarjeta({tipo:"testimonio",debajo:()=>pone(t.declaraciones[0])},()=>{
    musica(t.musica||antes); $("etiqueta").classList.add("ve");
    enFila([{...dec(t.declaraciones[0]),texto:`— ${t.testimonio} —`,clase:"titulo"},...visibles().map(dec)],()=>{
      $("etiqueta").classList.remove("ve");
      const contra=()=>{ musica(null); porNegro(()=>pone(visibles()[0]),()=>tarjeta({tipo:"contra",frente:t.quien},()=>{ musica(t.musicaExamen||t.musica||antes); ir(0); }),0); };
      if(!t.entre){ contra(); return; }
      const c=CASO.personajes[t.entre[0].quien]; ocupado=true; cuadroVe(false); luego(t.silencio||0,()=>porNegro(()=>{ enPuesto(c.puesto); vistos.add(c.hoja); poneQuieto(c.hoja,t.entre[0].gesto||c.gesto); },()=>enFila(t.entre,contra)));
    });
  });
}
function retrocede(){ if(!barrido&&!ocupado&&!exp&&examen?.i>0){ menu("hoja"); examen.ir(examen.i-1); } }
function presiona(){ if(!barrido&&!ocupado&&!exp) examen?.presiona?.(); }
const gestoDe=(p,ch)=>p.gesto||(actor.quien===ch.hoja?actor.gesto:ch.gesto)||"normal";
/* Quien aparece por primera vez en un lugar entra con un fundido y después habla (sistema del dueño, igual que en la versión DS).
   Si la cámara cambió de puesto es corte directo, sin fundido. */
const poneQuieto=(quien,gesto)=>Object.assign(actor,{quien,gesto,g:buscaGesto(quien,gesto,puesto),fase:"quieto",desde:performance.now(),hablando:false,boca:-1,parpadeo:proximoParpadeo(performance.now(),quien)});
const ENTRADA_MS=300, TRAS_APARECER=120, vistos=new Set(); let cortado=false;
function dice(p,ch,golpe,fin){
  if(ch?.oculto&&!puesto){ golpe?.(); escribe(ch.nombre,p.texto,!!ch.fem,fin,p.clase,{vel:velocidadDe(p),oculto:true}); }   // no se le ve: sigue en pantalla la persona con la que habla (o nadie, si aún no llega)
  else if(ch){
    const gesto=gestoDe(p,ch), nuevo=!vistos.has(ch.hoja)&&!cortado; vistos.add(ch.hoja);
    cuadroVe(false);    // mientras se mueve no hay cuadro, como en la DS
    if(p.enPose||nuevo) poneQuieto(ch.hoja,gesto);    // llega ya en la pose, sin hacer el movimiento
    const di=()=>escribe(ch.nombre,p.texto,!!ch.fem,fin,p.clase,{vel:velocidadDe(p,gesto)});
    const habla=()=>{ const falta=corteHasta-performance.now(); ocupado=falta>0; if(ocupado) luego(Math.min(falta,40),habla); else di(); };   // tras un cambio de puesto, primero se ve la escena y después el texto
    const entra=()=>ponGesto(ch.hoja,gesto,p.espera?()=>{ ocupado=true; if(p.tema) luego(TEMA_MS[0],()=>musica(p.tema,true,true)); luego(p.espera,habla); }:habla,golpe);
    if(nuevo){ lienzo.animate([{opacity:0},{opacity:1}],{duration:ENTRADA_MS}); luego(ENTRADA_MS+TRAS_APARECER,entra); } else entra();
  } else { golpe?.(); escribe(p.nombre||"",p.texto,!!p.fem,fin,p.clase,{vel:velocidadDe(p),oculto:true}); }   // voz de alguien que no está a la vista: quien está en pantalla solo escucha
}
function empieza(caso,g,punto){ audio(); CASO=caso; pc=0; fondo=null; puesto=null; invHechos=[]; vistos.clear(); borraActor(); vida=5; dichos=[]; conHistorial=!caso.sinHistorial; marcas=new Set(); tengo=[...(caso.expediente||[])]; $("portada").style.display="none"; if(g) retoma(g); else if(punto) salta(punto); corre(); }
/* ---------- Descarga ----------
   Un caso empieza apenas llegan los archivos de sus primeros PRIMEROS pasos (o los que siguen al punto o a la partida guardada). El resto se baja mientras se juega,
   en el orden del guion y de a pocos (A_LA_VEZ). Un paso no se muestra hasta tener lo suyo (paso → listoPaso); mientras espera, la fila se detiene para dejarle la conexión. */
const PRIMEROS=12, A_LA_VEZ=3; let fila=[], bajando=0, faltaAlgo=false;
/* Imágenes sueltas que se ven en un paso: fondo (y lo que lleva por delante), puesto y su mesa, toma, objeto a la vista, prueba nueva, burbuja, recorrido de la cámara */
function fotosDe(p){
  const r=[], P=CASO.personajes, lugar=n=>{ if(PUESTOS[n]) r.push(`${TRIB}${n}.webp`,...(PUESTOS[n].mesa?[`${TRIB}mesa-${n}.webp`]:[])); };
  for(const f of [p.fondo,p.escena?.fondo,p.toma?.img,...lugaresDe(p).map(l=>l.fondo)]) if(f&&f!=="negro") r.push(f,CASO.delante?.[f]?.img);
  if(p.puesto||puesto||p.testimonio||p.lugar==="tribunal") lugar(p.puesto||P[p.quien]?.puesto);
  if(p.vacia) lugar(p.vacia);
  if(p.escena?.quien) lugar(p.escena.puesto||P[p.escena.quien].puesto);
  if(puesto) for(const [q] of p.reacciones||[]) lugar(P[q]?.puesto);
  if(p.burbuja) r.push(`assets-hd/burbujas/${p.burbuja}.webp`);
  if(puesto&&(p.burbuja||p.barrido)){ r.push(TRIB+"panorama.webp",TRIB+"barrido.webp"); ["defensa","estrado","fiscalia"].forEach(lugar); }
  r.push(p.muestra,p.senalar?.img,...[].concat(p.prueba||[]).map(id=>CASO.pruebas[id]?.img)); return [...new Set(r.filter(Boolean))];
}
function sonidosDe(p){
  const r=[p.sfx,...(p.reacciones||[]).map(r=>r[3]),p.escena?.sonido,p.toma?.motor,...[].concat(p.toma?.sfx||[]).map(s=>[].concat(s)[0]),...[...(p.texto||"").matchAll(/\[x=([\w-]+)\]/g)].map(m=>m[1])];
  if(p.burbuja) r.push(VOZ[CASO.personajes[p.quien]?.hoja]?.[p.burbuja]||"objecion"); if(p.prueba&&!p.callada) r.push("prueba"); if(p.dano) r.push("dano1"); if(p.testimonio||p.tarjeta) r.push("testimonio"); if(p.veredicto) r.push("golpe");
  return r.filter(Boolean).map(rutaSon);
}
const listoPaso=(p,ms=0)=>[...["fondo","mesa"].map(id=>!PUESTA[id]||PUESTA[id]==="negro"||!!img(PUESTA[id]).lista),...gestosDe(p).map(([q,g])=>listoGesto(q,g)),...fotosDe(p).map(r=>!!img(r).lista),...sonidosDe(p).map(r=>(carga(r),!!BUF[r].lista||ms>2500))].every(Boolean);      // a un sonido no se le espera tanto
function avisa(si){ let e=$("cargando"); if(si&&!e){ e=document.createElement("div"); e.id="cargando"; e.textContent="Cargando…"; e.style.cssText="position:absolute;right:2.6%;top:4%;font-size:1.9cqw;color:#f4f1ea;text-shadow:0 0 .5cqw #000;pointer-events:none"; $("portada").before(e); } if(e) e.hidden=!si; }      // solo si la conexión hace esperar casi un segundo a mitad del juego
function cuandoEste(p,f){
  if(listoPaso(p)){ f(); return; }
  ocupado=faltaAlgo=true; const t=turno, t0=performance.now();
  const mira=()=>{ if(t!==turno) return; const ms=performance.now()-t0, ya=listoPaso(p,ms); if(!ya&&ms<60000){ if(ms>900) avisa(true); requestAnimationFrame(mira); return; } avisa(false); if(!ya) console.warn("ERR_ no llegó todo lo de este paso",p); ocupado=faltaAlgo=false; sigueCola(); f(); }; requestAnimationFrame(mira);
}
/* Recorre el guion en el orden en que se juega, también lo que va adentro (declaraciones, presionar, elegir, investigar), sabiendo si se está o no en el tribunal */
function repasaGuion(pasos,ve,dentro=false){
  pasos.forEach((p,i)=>{ if(!p) return;
    if(p.fondo||p.escena?.fondo||p.toma?.img||p.investiga) puesto=null; else if(p.lugar==="tribunal"||p.escena?.quien||p.testimonio) puesto=puesto||"estrado";
    ve(p,i,dentro); const L=[], D=p.declaraciones||[], aqui=puesto;
    if(p.testimonio) L.push(D.map(d=>({quien:p.quien,puesto:p.puesto,gesto:d.gesto,texto:d.texto})),p.entre,[{quien:"justo",gesto:"firme"},{quien:"fiscal",gesto:"seriedad"}],...D.map(d=>d.presionar&&grita("un-momento",d.presionar)),...D.map(d=>d.contraLineas&&grita("protesto",d.contraLineas)),p.pista,grita("protesto",p.error||ERROR),...D.map(d=>d.error),...D.map(d=>d.prematura));
    else L.push(p.lineas&&(p.presentar||p.senalar)?grita("toma-ya",p.lineas):p.lineas,p.error,p.otra,...Object.values(p.casos||{}).map(x=>x.lineas),...(p.senalar?.zonas||[]).map(z=>z.error));
    // También hay respuestas al presentar pruebas durante un testimonio.
    L.push(...Object.values(p.responde||{}),...D.flatMap(d=>Object.values(d.responde||{})));
    L.push(...(p.opciones||[]).map(o=>o.lineas)); for(const v of lugaresDe(p)) L.push(v.llega,...[...(v.examinar||[]),...(v.hablar||[]),...Object.values(v.presentar||{}).flatMap(x=>Array.isArray(x)&&x[0]?.lineas?x:[x]),...(v.ir||[])].flatMap(x=>x.otra?[x.lineas,x.otra]:[x.lineas||x]),v.nada);
    for(const l of L) if(Array.isArray(l)&&l.length){ repasaGuion(l,ve,true); puesto=aqui; }
  });
}
/* Cada archivo lleva su tipo por delante: L lámina, I imagen, S sonido, M canción que debe entrar de golpe */
const LISTAS={}, baja=k=>(({L:archivo,I:r=>img(r).llega,S:carga,M:cancion})[k[0]](k.slice(1))||Promise.resolve()).catch(()=>{});
const cancion=r=>LISTAS[r]||(LISTAS[r]=new Promise(f=>{ const a=new Audio(); a.preload="auto"; a.oncanplaythrough=a.onerror=f; setTimeout(f,4000,a); a.src=r; }));
const clavesDe=p=>[...sonidosDe(p).map(r=>"S"+r),...fotosDe(p).map(r=>"I"+r),...gestosDe(p).flatMap(([q,g])=>laminasDe(q,g)).map(k=>"L"+k),...(temaDe(p)?[`Massets/musica/${temaDe(p)}.mp3`]:DE_GOLPE.includes(p.musica)?["M"+rutaMusica(p.musica)]:[])];
function sigueCola(){ while(bajando<A_LA_VEZ&&fila.length&&!faltaAlgo){ bajando++; baja(fila.shift()).then(()=>{ bajando--; sigueCola(); }); } }
const pedida=k=>!!{L:ARCHIVO,I:IMG,S:BUF,M:LISTAS}[k[0]][k.slice(1)];
function adelanta(claves){ const s=new Set(claves.filter(k=>!pedida(k))); if(s.size){ fila=[...s,...fila.filter(k=>!s.has(k))]; sigueCola(); } }
function precarga(caso,avance,g,punto){
  CASO=caso; const G=caso.guion, n=g?g.pc:punto?G.findIndex(p=>p.punto===punto):0, urge=new Set(["Sassets/sonidos/blip.mp3","Sassets/sonidos/blip_f.wav"]), resto=new Set(), tenia=new Set(caso.expediente||[]);
  puesto=g?g.puesto:punto&&caso.personajes[G[n].quien]?.puesto||null;      // desde dónde se retoma
  if(g){ clavesDe({fondo:g.puesto?null:g.fondo,puesto:g.puesto,escena:{sonido:g.motor}}).forEach(k=>urge.add(k)); if(g.actor){ const x=buscaGesto(...g.actor,puesto); if(x) laminasDe(g.actor[0],x).forEach(k=>urge.add("L"+k)); } g.tengo.forEach(id=>tenia.add(id)); }
  else if(puesto) clavesDe({puesto}).forEach(k=>urge.add(k));
  if(punto){ let f=null; puesto=null; repasaGuion(G.slice(0,n),p=>{ [].concat(p.prueba||[]).forEach(id=>tenia.add(id)); f=p.fondo||p.escena?.fondo||p.toma?.img||p.investiga?.fondo||(puesto?null:f); });
    puesto=caso.personajes[G[n].quien]?.puesto||null; if(G[n].texto&&f&&!puesto) clavesDe({fondo:f}).forEach(k=>urge.add(k)); }      // las pruebas que ya se tenían y el lugar donde se estaba
  for(const id of tenia) if(caso.pruebas?.[id]) resto.add("I"+caso.pruebas[id].img);
  repasaGuion(G.slice(n),(p,i,dentro)=>{ for(const k of clavesDe(p)) (i<PRIMEROS&&!dentro?urge:resto).add(k); });
  puesto=null; fila=[]; let listas=0; const L=[...urge];
  return Promise.all(L.map(k=>baja(k).then(()=>avance(++listas,L.length)))).then(()=>{ fila=[...resto].filter(k=>!urge.has(k)); sigueCola(); });
}
/* Visor de un personaje que todavía no está en el juego (data-visor en la portada): su propia página, encima de todo */
function visor(ruta){ menu("ok"); $("visor").classList.toggle("ve",!!ruta); $("visor").querySelector("iframe").src=ruta||"about:blank"; }
$("b-visor").addEventListener("click",e=>{ e.stopPropagation(); visor(null); });
$("portada").addEventListener("click",e=>{ e.stopPropagation(); const b=e.target.closest("button"); if(!b||cargando) return; if(b.dataset.visor){ visor(b.dataset.visor); return; } cargando=true; audio(); menu("ok");
  const caso=CASOS_HD[b.dataset.caso], dice=b.textContent, g=b.dataset.sigue?leeGuardado(caso):null, punto=b.dataset.punto;
  Promise.resolve().then(()=>precarga(caso,(n,t)=>b.textContent=`Cargando ${Math.round(n*100/t)} %`,g,punto)).catch(e=>console.warn("ERR_ precarga",e)).then(()=>{ cargando=false; b.textContent=dice; empieza(caso,g,punto); }); });
requestAnimationFrame(dibuja);
pintaPortada();
