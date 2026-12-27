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
  if(!HOJAS[quien]){ const im=new Image(); im.src=`assets-hd/personajes/${quien}/hoja.webp?v=13`; HOJAS[quien]=im; }
  return HOJAS[quien];
}
/* Un gesto (ver gestos.json): entrada (una vez, el texto la espera) -> quieto con parpadeo / habla -> salida.
   Cada cuadro es [dibujo, ticks de 1/60 s, corrimiento en x]: los tiempos son los de los clips originales. */
const actor={quien:null,gesto:null,g:null,fase:"nada",desde:0,golpe:null,alEntrar:null,cuadro:null,
  hablando:false,boca:-1,falta:0,cierra:0,parpadeo:0};
const proximoParpadeo=ahora=>ahora+2400+Math.random()*2600;
const largo=l=>l.reduce((n,f)=>n+f[1],0)*TICK;
function enSecuencia(l,t){ for(const f of l){ if(t<f[1]*TICK) return f; t-=f[1]*TICK; } return null; }
/* listo() se llama cuando el texto puede empezar; golpe() en el cuadro exacto del impacto */
function ponGesto(quien,gesto,listo,golpe){
  const ahora=performance.now(), igual=actor.quien===quien&&actor.gesto===gesto;
  const g=PERSONAJES_HD[quien]?.gestos[gesto];
  if(!g){ console.warn("Gesto no existe:",quien,gesto); golpe?.(); listo(); return; }
  hoja(quien);
  Object.assign(actor,{quien,gesto,g,desde:ahora,hablando:false,boca:-1,parpadeo:proximoParpadeo(ahora),alEntrar:null,golpe:null});
  if(igual||!g.entrada){ actor.fase="quieto"; golpe?.(); listo(); return; }
  actor.fase="entrada";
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
  if(actor.golpe&&t>=g.impacto*TICK){ actor.golpe(); actor.golpe=null; }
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
function dibuja(ahora){
  avanzaEntrada(ahora); escribeHasta(ahora);
  const f=cuadroActual(ahora);
  if(f){
    const im=hoja(actor.quien), P=PERSONAJES_HD[actor.quien], r=P.cuadros[f[0]], off=actor.g.off, [z,px,py]=PUESTOS[puesto]?.mesa?P.tribunal:P.lugar, k=ESC*z;
    if(im.complete&&im.naturalWidth){      // si la hoja aún no llega, queda el cuadro anterior
      ctx.clearRect(0,0,ANCHO,ALTO);
      ctx.drawImage(im,r[0],r[1],r[2],r[3],ANCHO/2+(r[4]+off[0]+f[2]-256)*k+px*ESC,(r[5]+off[1])*k+py*ESC,r[2]*k,r[3]*k);
    }
  }
  requestAnimationFrame(dibuja);
}

/* ---------- Escena: un fondo suelto, o el tribunal con sus puestos (herramientas/tribunal_hd.py) ---------- */
const TRIB="assets-hd/tribunal/";
const PUESTOS={ defensa:{mesa:true,x:0}, estrado:{x:1440}, fiscalia:{mesa:true,x:2880}, ayudante:{mesa:true} };   // x = lugar en el panorama del barrido
const BARRIDO_MS=260;
let puesto=null, barriendo=false;          // puesto=null: fuera del tribunal
function imagen(id,ruta){ $(id).style.backgroundImage=ruta?`url(${ruta})`:"none"; }
function enFondo(ruta){ puesto=null; imagen("fondo",ruta); imagen("mesa",null); }
function enPuesto(p){ if(p===puesto) return; puesto=p; imagen("fondo",`${TRIB}${p}.webp`); imagen("mesa",PUESTOS[p].mesa?`${TRIB}mesa-${p}.webp`:null); }
/* Barrido rápido de cámara (cuando alguien interrumpe). El resto de los cambios son corte directo. */
function barre(a,fin){
  const de=PUESTOS[puesto]?.x, x=PUESTOS[a].x;
  if(de===undefined||x===undefined||de===x){ enPuesto(a); fin(); return; }
  barriendo=true; actor.quien=actor.gesto=actor.g=null; ctx.clearRect(0,0,ANCHO,ALTO); $("cuadro").classList.remove("ve");
  const b=$("barrido"), pos=v=>`translateX(${-v/4800*100}%)`; b.style.display="block";
  b.animate([{transform:pos(de)},{transform:pos(x)}],{duration:BARRIDO_MS*(Math.abs(x-de)>2000?1.5:1),easing:"cubic-bezier(.3,0,.3,1)",fill:"forwards"})
    .onfinish=()=>{ enPuesto(a); b.style.display="none"; barriendo=false; fin(); };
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
function preparaCuadro(nombre,pensar){
  $("nombre").textContent=nombre||""; $("nombre").style.visibility=nombre?"visible":"hidden";
  $("texto").textContent=""; $("texto").classList.toggle("pensamiento",pensar); $("sigue").classList.remove("ve");
}
function escribe(nombre,texto,fem,fin){
  const pensar=texto.startsWith("("); preparaCuadro(nombre,pensar); $("cuadro").classList.add("ve");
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
  if(barriendo) return;
  if(actor.fase==="entrada"&&actor.alEntrar){ terminaEntrada(performance.now()); return; }   // saltar el movimiento
  if(tx){ terminaTexto(); return; }
  const f=alSeguir; alSeguir=null; f&&f();
}
$("pantalla").addEventListener("click",avanza);
addEventListener("keydown",e=>{ if(e.key===" "||e.key==="Enter"){ e.preventDefault(); avanza(); } });

/* ---------- Guion ---------- */
let CASO=null, pc=0;
function corre(){
  const p=CASO.guion[pc++]; if(!p){ $("cuadro").classList.remove("ve"); return; }
  if(p.musica!==undefined) musica(p.musica,p.seco);
  const golpe=p.sfx?()=>sfx(p.sfx):null, ch=CASO.personajes[p.quien];
  const sigue=()=>dice(p,ch,golpe), a=p.puesto||(puesto||p.lugar==="tribunal"?ch?.puesto:null);
  if(p.fondo!==undefined){ enFondo(p.fondo); sigue(); }
  else if(a&&p.barrido) barre(a,sigue);
  else { if(a) enPuesto(a); sigue(); }
}
function dice(p,ch,golpe){
  if(ch){
    const gesto=p.gesto||(actor.quien===ch.hoja?actor.gesto:ch.gesto)||"normal";
    $("cuadro").classList.remove("ve");    // mientras se mueve no hay cuadro, como en la DS
    ponGesto(ch.hoja,gesto,()=>escribe(ch.nombre,p.texto,!!ch.fem,corre),golpe);
  } else { golpe?.(); escribe(p.nombre||"",p.texto,false,corre); }
}
function empieza(caso){ audio(); CASO=caso; pc=0; $("portada").style.display="none"; corre(); }
/* Precarga: todas las hojas de los personajes del caso se bajan antes de empezar, para que nada aparezca tarde */
function precarga(caso,avance){
  const ims=[...new Set(Object.values(caso.personajes).map(ch=>ch.hoja))].map(hoja);
  const fondos=caso.guion.map(p=>p.fondo).filter(Boolean);
  if(caso.guion.some(p=>p.lugar==="tribunal")) for(const [n,q] of Object.entries(PUESTOS)) fondos.push(TRIB+n+".webp",...(q.mesa?[`${TRIB}mesa-${n}.webp`]:[]),TRIB+"panorama.webp");
  for(const f of new Set(fondos)){ const im=new Image(); im.src=f; ims.push(im); }
  let listas=0; const una=()=>avance(++listas,ims.length);
  return Promise.all(ims.map(im=>(im.decode?im.decode():Promise.resolve()).catch(()=>{}).then(una)));
}
$("empezar").addEventListener("click",e=>{ e.stopPropagation(); const b=$("empezar"); b.disabled=true;
  precarga(CASOS_HD.demo,(n,t)=>b.textContent=`Cargando ${Math.round(n*100/t)} %`).then(()=>empieza(CASOS_HD.demo)); });
requestAnimationFrame(dibuja);
