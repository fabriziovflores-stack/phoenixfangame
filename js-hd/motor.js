/* ACTA CERO HD — motor de pantalla ancha (1920×1080). Esqueleto: escena, personaje animado y diálogo. */
"use strict";
const $=id=>document.getElementById(id);
const ANCHO=1920, ALTO=1080, TICK=1000/60;
/* Ritmo del texto, medido en el Phoenix Wright de DS (docs/ritmo-nds.md, docs/auditoria-dialogos-arm9.md):
   una letra cada 3 cuadros (~50 ms), un blip letra por medio (~100 ms) y esperas de 10 y 20 cuadros dentro de las frases. */
const CUADRO_DS=1000/59.8261, LETRA=3*CUADRO_DS, PAUSA_COMA=10*CUADRO_DS, PAUSA_PUNTO=20*CUADRO_DS, BLIP_MS=2*LETRA;

/* ---------- Personajes: una hoja por personaje (herramientas/personaje_hd.py) ---------- */
const HOJAS={};
function hoja(quien){
  if(!HOJAS[quien]){ const im=new Image(); im.src=`assets-hd/personajes/${quien}/hoja.webp?v=24`; HOJAS[quien]=im; }
  return HOJAS[quien];
}
/* Un gesto (ver gestos.json): entrada (una vez, el texto la espera) -> quieto con parpadeo / habla -> salida.
   Cada cuadro es [dibujo, ticks de 1/60 s, corrimiento en x]: los tiempos son los de los clips originales. */
const actor={quien:null,gesto:null,g:null,fase:"nada",desde:0,golpe:null,alEntrar:null,cuadro:null,
  hablando:false,boca:-1,falta:0,cierra:0,parpadeo:0};
const proximoParpadeo=ahora=>ahora+2400+Math.random()*2600;
const largo=l=>l.reduce((n,f)=>n+f[1],0)*TICK;
function enSecuencia(l,t){ for(const f of l){ if(t<f[1]*TICK) return f; t-=f[1]*TICK; } return null; }
/* Un personaje puede traer el mismo gesto en dos vistas: "tribunal_x" detrás de una mesa, "frente_x" en lo demás */
function buscaGesto(quien,gesto,p){ const G=PERSONAJES_HD[quien]?.gestos||{}; return G[(PUESTOS[p]?.mesa?"tribunal_":"frente_")+gesto]||G[gesto]; }
/* listo() se llama cuando el texto puede empezar; golpe() en el cuadro exacto del impacto */
function ponGesto(quien,gesto,listo,golpe){
  const ahora=performance.now(), g=buscaGesto(quien,gesto,puesto), igual=actor.quien===quien&&actor.g===g;
  if(!g){ console.warn("Gesto no existe:",quien,gesto); golpe?.(); listo(); return; }
  hoja(quien);
  Object.assign(actor,{quien,gesto,g,desde:ahora,hablando:false,boca:-1,parpadeo:proximoParpadeo(ahora),alEntrar:null,golpe:null});
  if(igual||!g.entrada){ actor.fase="quieto"; golpe?.(); listo(); return; }
  actor.fase="entrada";
  actor.golpes=[].concat(g.impacto||[]);              // un gesto puede golpear más de una vez
  if(golpe){ if(g.impacto) actor.golpe=golpe; else golpe(); }
  if(g.junto) listo(); else actor.alEntrar=listo;
}
function terminaEntrada(ahora){
  actor.golpe?.(); actor.golpe=null; actor.fase="quieto"; actor.desde=ahora; actor.parpadeo=proximoParpadeo(ahora);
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
    actor.desde=ahora; actor.parpadeo=proximoParpadeo(ahora);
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
  if(actor.fase==="salida") return enSecuencia(g.salida||[],t)||g.final;
  if(actor.hablando) return actor.boca>=0?g.habla[actor.boca]:g.base;
  if(g.quieto) return enSecuencia(g.quieto,t%largo(g.quieto))||g.base;
  if(g.parpadeo&&ahora>=actor.parpadeo){
    const f=enSecuencia(g.parpadeo,ahora-actor.parpadeo); if(f) return f;
    actor.parpadeo=proximoParpadeo(ahora);
  }
  return g.base;
}
const lienzo=$("personaje"), ctx=lienzo.getContext("2d");
ctx.imageSmoothingEnabled=true; ctx.imageSmoothingQuality="high";
const ESC=ALTO/384;   // 384 px de dibujo = alto de la pantalla; cada personaje trae su escala y su puesto (lugar)
function pintaActor(c,quien,g,f,p,dx=0){     // f = [dibujo, ticks, corrimiento]; p = puesto; dx = cámara
  const im=hoja(quien), P=PERSONAJES_HD[quien], r=P.cuadros[f[0]], [z,px,py]=PUESTOS[p]?.mesa?P.tribunal:P.lugar, k=ESC*z, e=k/P.res;
  const pon=r=>c.drawImage(im,r[0],r[1],r[2],r[3],ANCHO/2+r[4]*e+(g.off[0]+f[2]-256)*k+px*ESC+dx,r[5]*e+g.off[1]*k+py*ESC,r[2]*e,r[3]*e);
  if(r[6]) pon(P.cuadros[r[6]]);             // r es solo el pedazo que cambia (boca, ojos): debajo va el dibujo entero
  pon(r);
}
function dibuja(ahora){
  requestAnimationFrame(dibuja);
  if(barrido&&!pintaBarrido(ahora)) return;
  avanzaEntrada(ahora); escribeHasta(ahora);
  const f=cuadroActual(ahora);
  if(f&&hoja(actor.quien).naturalWidth){      // si la hoja aún no llega, queda el cuadro anterior
    ctx.clearRect(0,0,ANCHO,ALTO); pintaActor(ctx,actor.quien,actor.g,f,puesto);
  }
}

/* ---------- Escena: un fondo suelto, o el tribunal con sus puestos (herramientas/tribunal_hd.py) ---------- */
const TRIB="assets-hd/tribunal/";
const PUESTOS={ defensa:{mesa:true,x:0}, estrado:{x:3360}, fiscalia:{mesa:true,x:6720}, ayudante:{mesa:true, delante:true}, juez:{mesa:true, delante:true} };   // x = dónde está en el recorrido de la cámara; delante = el personaje va por delante de la mesa
const BARRIDO=30*CUADRO_DS;               // 30 cuadros, como en la DS (docs/camara-nds.md)
let puesto=null, barrido=null;          // puesto=null: fuera del tribunal
const IMG={};
function img(ruta){ if(!IMG[ruta]){ IMG[ruta]=new Image(); IMG[ruta].src=ruta; } return IMG[ruta]; }
function imagen(id,ruta){ $(id).style.backgroundImage=ruta?`url(${ruta})`:"none"; }
function enFondo(ruta){ puesto=null; imagen("fondo",ruta); imagen("mesa",null); }
function enPuesto(p){ if(p===puesto) return; puesto=p; $("personaje")[PUESTOS[p].delante?"before":"after"]($("mesa")); imagen("fondo",`${TRIB}${p}.webp`); imagen("mesa",PUESTOS[p].mesa?`${TRIB}mesa-${p}.webp`:null); }
/* Barrido de cámara (cuando alguien interrumpe): la escena sale con su personaje, la sala pasa borrosa y entra la otra
   escena con el suyo ya en pose. Parte y llega suave; lo borroso depende de la velocidad. El resto de los cambios es corte. */
function barre(a,llega,fin){
  const de=puesto, x0=PUESTOS[de]?.x, x1=PUESTOS[a].x;
  if(x0===undefined||x1===undefined||a===de||!hoja(llega.quien).naturalWidth){ enPuesto(a); fin(); return; }
  const ahora=performance.now(), f=actor.quien&&cuadroActual(ahora);
  const gente={[a]:llega}; if(f) gente[de]={quien:actor.quien,g:actor.g,f};
  barrido={desde:ahora,x0,x1,gente,fin,ms:BARRIDO*(Math.abs(x1-x0)>4000?1.3:1)};
  pintaBarrido(ahora); $("barrido").style.display="block"; $("cuadro").classList.remove("ve");
  actor.quien=actor.gesto=actor.g=null; actor.fase="nada"; ctx.clearRect(0,0,ANCHO,ALTO); enPuesto(a);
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
  if(borroso<1){
    bctx.drawImage(img(TRIB+"panorama.webp"),ANCHO-cam,0);
    for(const q of cerca) if(q.mesa) bctx.drawImage(img(`${TRIB}${q.n}.webp`),q.dx,0);
  }
  if(borroso>0){ bctx.globalAlpha=borroso; bctx.drawImage(img(TRIB+"barrido.webp"),cam/8,0,ANCHO/8,ALTO,0,0,ANCHO,ALTO); bctx.globalAlpha=1; }
  for(const q of cerca){                      // la gente y las mesas, movidas igual que el fondo
    if(q.g) movido(estela,(c,m)=>pintaActor(c,q.g.quien,q.g.g,q.g.f,q.n,q.dx+m));
    if(q.mesa) movido(estela,(c,m)=>c.drawImage(img(`${TRIB}mesa-${q.n}.webp`),q.dx+m,0));
  }
  return false;
}

/* ---------- Sonido: los mismos archivos del juego (assets/sonidos, assets/musica) ---------- */
let AC=null; const BUF={};
function audio(){ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); if(AC.state==="suspended")AC.resume(); return AC; }
function carga(ruta){
  if(!BUF[ruta]) BUF[ruta]=fetch(ruta).then(r=>r.arrayBuffer()).then(d=>audio().decodeAudioData(d)).catch(()=>null);
  return BUF[ruta];
}
function suena(ruta,vol=1,vel=1){
  carga(ruta).then(b=>{ if(!b)return; const s=AC.createBufferSource(),g=AC.createGain(); s.buffer=b; s.playbackRate.value=vel; g.gain.value=vol; s.connect(g).connect(AC.destination); s.start(); });
}
/* Todos los hombres usan el mismo blip y todas las mujeres el suyo */
function blip(fem=false){ fem?suena("assets/sonidos/blip_f.wav",.55):suena("assets/sonidos/blip.mp3",.55,1.08); }
function sfx(nombre){ suena(`assets/sonidos/${nombre}${nombre==="objecion"||nombre==="testimonio"?".wav":".mp3"}`); }
/* Música: dos reproductores para pasar de una canción a otra con fundido */
const MUS=[new Audio(),new Audio()]; let musAct=0, musNombre=null;
MUS.forEach(m=>{ m.loop=true; m.volume=0; });
function fundido(el,hasta,ms,fin){ const de=el.volume,t0=performance.now();
  const f=()=>{ const k=Math.min(1,(performance.now()-t0)/ms); el.volume=de+(hasta-de)*k; k<1?requestAnimationFrame(f):fin&&fin(); }; f(); }
function musica(nombre,seco=false){
  if(nombre===musNombre) return; musNombre=nombre;
  const vieja=MUS[musAct]; if(seco){ vieja.pause(); vieja.volume=0; } else fundido(vieja,0,600,()=>vieja.pause());
  if(!nombre) return;
  musAct=1-musAct; const nueva=MUS[musAct]; nueva.src=`assets/musica/${nombre}.mp3`; nueva.currentTime=0; nueva.volume=0;
  nueva.play().catch(()=>{}); fundido(nueva,.7,400);
}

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
function preparaCuadro(nombre,clase){
  $("nombre").textContent=nombre||""; $("nombre").style.visibility=nombre?"visible":"hidden";
  $("texto").textContent=""; $("texto").className=clase; $("sigue").classList.toggle("ve",!!examen); $("atras").classList.toggle("ve",examen?.i>0);
  $("b-presionar").hidden=!examen; $("b-seguir").hidden=!!examen;
}
function escribe(nombre,texto,fem,fin,clase=""){   // clase: "declaracion" (verde) o "titulo" (naranja, al centro)
  const pensar=texto.startsWith("(")||clase==="titulo"; preparaCuadro(clase==="titulo"?"":nombre,clase||(pensar?"pensamiento":"")); $("cuadro").classList.add("ve");
  tx={texto,i:0,toca:performance.now(),suena:true,fem,habla:!pensar}; alSeguir=fin; habla(!pensar);
}
function escribeHasta(ahora){              // lo llama cada cuadro de pantalla: así el ritmo no se atrasa
  if(!tx) return;
  if(ahora-tx.toca>250) tx.toca=ahora;     // volvió de otra pestaña: seguir desde aquí, sin apurarse
  while(tx&&ahora>=tx.toca){
    const c=tx.texto[tx.i], p=pausaTras(tx.texto,tx.i);
    if(c!==" "){ if(tx.suena){ blip(tx.fem); if(tx.habla&&!/[.,;:!?¡¿…«»]/.test(c)) bocaBlip(); } tx.suena=!tx.suena; }
    if(p>LETRA){ actor.cierra=ahora+LETRA; tx.suena=true; }                                     // en las pausas, boca cerrada
    tx.i++; tx.toca+=p; $("texto").textContent=tx.texto.slice(0,tx.i);
    if(tx.i>=tx.texto.length) terminaTexto();
  }
}
function terminaTexto(){ $("texto").textContent=tx.texto; tx=null; habla(false); $("sigue").classList.add("ve"); }
function avanza(){
  if(barrido) return;
  if(actor.fase==="entrada"&&actor.alEntrar){ terminaEntrada(performance.now()); return; }   // saltar el movimiento
  if(tx){ terminaTexto(); return; }
  const f=alSeguir; alSeguir=null; f&&f();
}
$("pantalla").addEventListener("click",avanza);
const enPortada=()=>$("portada").style.display!=="none";
const TECLAS={" ":avanza, Enter:avanza, ArrowRight:avanza, ArrowLeft:()=>retrocede(), q:()=>presiona(), Q:()=>presiona(), Escape:()=>portada()};
addEventListener("keydown",e=>{ const f=TECLAS[e.key]; if(!f||enPortada()) return; e.preventDefault(); if(!e.repeat) f(); });
for(const [id,f] of [["atras",()=>retrocede()],["sigue",avanza],["b-seguir",avanza],["b-presionar",()=>presiona()],["b-salir",()=>portada()]]) $(id).addEventListener("click",e=>{ e.stopPropagation(); f(); });

/* ---------- Guion ---------- */
let CASO=null, pc=0, cargando=false;
function portada(){ examen=barrido=tx=alSeguir=null; actor.alEntrar=actor.golpe=null; $("barrido").style.display="none"; $("cuadro").classList.remove("ve"); musica(null); $("portada").style.display=""; }
function corre(){ const p=CASO.guion[pc++]; if(!p) portada(); else if(p.testimonio) testimonio(p); else paso(p,corre); }
function paso(p,fin){
  if(p.musica!==undefined) musica(p.musica,p.seco);
  const golpe=p.sfx?()=>sfx(p.sfx):null, ch=CASO.personajes[p.quien];
  const sigue=()=>dice(p,ch,golpe,fin), a=p.puesto||(puesto||p.lugar==="tribunal"?ch?.puesto:null);
  if(p.fondo!==undefined){ enFondo(p.fondo); sigue(); }
  else if(a&&p.barrido&&ch){
    const g=buscaGesto(ch.hoja,gestoDe(p,ch),a);
    barre(a,{quien:ch.hoja,g,f:g.entrada?.[0]||g.base},sigue);
  }
  else { if(a) enPuesto(a); sigue(); }
}
/* Testimonio: {testimonio:"Título", quien, musica, musicaExamen, declaraciones:[{texto, gesto, presionar:[líneas], termina}]}
   Primero se lee completo; después se recorre con « » y se presiona. "termina" = presionar esa declaración cierra el testimonio. */
let examen=null;                           // {i, ir, presiona} mientras se recorren las declaraciones
function enFila(lineas,fin){ let i=0; const s=()=>i<lineas.length?paso(lineas[i++],s):fin(); s(); }
function testimonio(t){
  const D=t.declaraciones, dec=d=>({quien:t.quien,puesto:t.puesto,gesto:d.gesto,texto:d.texto,clase:"declaracion"}), titulo=x=>({quien:t.quien,puesto:t.puesto,gesto:D[0].gesto,texto:x,clase:"titulo"});
  const ir=i=>{ examen={i,ir,presiona:()=>{ const d=D[i]; examen=null; tx=null;
    enFila([{quien:"justo",gesto:"protesto",barrido:true,sfx:"justo-momento-mix",texto:"¡Un momento!"},...d.presionar],d.termina?corre:()=>ir((i+1)%D.length)); }};
    tx=null; paso(dec(D[i]),()=>ir((i+1)%D.length)); };
  enFila([{...titulo(`— ${t.testimonio} —`),musica:t.musica},...D.map(dec),{...titulo("— Contrainterrogatorio —"),musica:t.musicaExamen}],()=>ir(0));
}
function retrocede(){ if(!barrido&&examen?.i>0) examen.ir(examen.i-1); }
function presiona(){ if(!barrido) examen?.presiona(); }
const gestoDe=(p,ch)=>p.gesto||(actor.quien===ch.hoja?actor.gesto:ch.gesto)||"normal";
function dice(p,ch,golpe,fin){
  if(ch){
    const gesto=gestoDe(p,ch);
    $("cuadro").classList.remove("ve");    // mientras se mueve no hay cuadro, como en la DS
    ponGesto(ch.hoja,gesto,()=>escribe(ch.nombre,p.texto,!!ch.fem,fin,p.clase),golpe);
  } else { golpe?.(); escribe(p.nombre||"",p.texto,false,fin,p.clase); }
}
function empieza(caso){ audio(); CASO=caso; pc=0; puesto=null; $("portada").style.display="none"; corre(); }
/* Precarga: todas las hojas de los personajes del caso se bajan antes de empezar, para que nada aparezca tarde */
function precarga(caso,avance){
  const ims=[...new Set(Object.values(caso.personajes).map(ch=>ch.hoja))].map(hoja);
  const fondos=caso.guion.map(p=>p.fondo).filter(Boolean);
  if(caso.guion.some(p=>p.lugar==="tribunal")) for(const [n,q] of Object.entries(PUESTOS)) fondos.push(TRIB+n+".webp",...(q.mesa?[`${TRIB}mesa-${n}.webp`]:[]),TRIB+"panorama.webp",TRIB+"barrido.webp");
  for(const f of new Set(fondos))ims.push(img(f));
  let listas=0; const una=()=>avance(++listas,ims.length);
  return Promise.all(ims.map(im=>(im.decode?im.decode():Promise.resolve()).catch(()=>{}).then(una)));
}
for(const b of document.querySelectorAll("#portada button")) b.addEventListener("click",e=>{ e.stopPropagation(); if(cargando) return; cargando=true;
  const caso=CASOS_HD[b.dataset.caso], dice=b.textContent;
  precarga(caso,(n,t)=>b.textContent=`Cargando ${Math.round(n*100/t)} %`).then(()=>{ cargando=false; b.textContent=dice; empieza(caso); }); });
requestAnimationFrame(dibuja);
