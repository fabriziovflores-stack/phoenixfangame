/* ACTA CERO HD — motor de pantalla ancha (1920×1080). Esqueleto: escena, personaje animado y diálogo. */
"use strict";
const $=id=>document.getElementById(id);
const ANCHO=1920, ALTO=1080, LETRA_MS=30;

/* ---------- Personajes: una hoja por personaje (herramientas/personaje_hd.py) ---------- */
const HOJAS={};
function hoja(quien){
  if(!HOJAS[quien]){ const im=new Image(); im.src=`assets-hd/personajes/${quien}/hoja.webp?v=4`; HOJAS[quien]=im; }
  return HOJAS[quien];
}
const sec=l=>l.map(([i,ms])=>({i,ms}));
const actor={quien:null,gesto:null,g:null,fase:"quieto",desde:0,hablando:false,boca:-1};
/* Bocas como en la DS: cada letra que suena avanza la boca un paso (abre, más abierta, vuelve, cierra) */
function patronBoca(h,base){ return !h.length?[]:h.length===1?[h[0],base]:[...h,...h.slice(0,-1).reverse(),base]; }
function ponGesto(quien,gesto){
  if(actor.quien===quien&&actor.gesto===gesto) return;
  const g=PERSONAJES_HD[quien]?.gestos[gesto]; if(!g){ console.warn("Gesto no existe:",quien,gesto); return; }
  hoja(quien);
  Object.assign(actor,{quien,gesto,desde:performance.now(),boca:-1,
    g:{base:g.base,entrada:sec(g.entrada),quieto:sec(g.quieto),boca:patronBoca(g.habla,g.base)}});
  actor.fase=actor.g.entrada.length?"entrada":"quieto";
}
function cuadroActual(ahora){
  const s=actor.g; if(!s) return null;
  if(actor.fase==="entrada"){
    let t=ahora-actor.desde;
    for(const f of s.entrada){ if(t<f.ms) return f.i; t-=f.ms; }
    actor.fase="quieto"; actor.desde=ahora;
  }
  if(actor.hablando&&s.boca.length&&actor.boca>=0) return s.boca[actor.boca%s.boca.length];
  if(actor.hablando&&s.boca.length) return s.base;
  const total=s.quieto.reduce((n,f)=>n+f.ms,0); let t=(ahora-actor.desde)%total;
  for(const f of s.quieto){ if(t<f.ms) return f.i; t-=f.ms; }
  return s.quieto[0].i;
}
const lienzo=$("personaje"), ctx=lienzo.getContext("2d");
ctx.imageSmoothingEnabled=true; ctx.imageSmoothingQuality="high";
const ESC=ALTO/384, DX=(ANCHO-512*ESC)/2;   // el dibujo de 512×384 ocupa el alto completo, centrado
function dibuja(ahora){
  const i=actor.quien!=null?cuadroActual(ahora):null;
  if(i==null) ctx.clearRect(0,0,ANCHO,ALTO);
  else{
    const im=hoja(actor.quien), r=PERSONAJES_HD[actor.quien].cuadros[i];
    if(im.complete&&im.naturalWidth&&r){   // si la hoja aún no llega, queda el cuadro anterior (nunca en blanco)
      ctx.clearRect(0,0,ANCHO,ALTO);
      ctx.drawImage(im,r[0],r[1],r[2],r[3],DX+r[4]*ESC,r[5]*ESC,r[2]*ESC,r[3]*ESC);
    }
  }
  requestAnimationFrame(dibuja);
}
requestAnimationFrame(dibuja);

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
/* voz: número = tono (520 = normal); fem:true usa la voz femenina */
function blip(voz=820,fem=false){
  if(fem) return suena("assets/sonidos/blip_f.wav",.55,1);
  suena("assets/sonidos/blip.mp3",.55,Math.min(1.16,Math.max(1,1.08*(1+(voz-820)/820*.08))));   // casi igual para todos los hombres, como en el juego DS
}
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
let escribiendo=null, alTerminar=null;
function escribe(nombre,texto,voz,fin){
  $("nombre").textContent=nombre||""; $("nombre").style.visibility=nombre?"visible":"hidden";
  const t=$("texto"); t.textContent=""; t.classList.toggle("pensamiento",texto.startsWith("("));
  $("sigue").classList.remove("ve"); $("cuadro").classList.add("ve");
  let i=0; actor.hablando=!texto.startsWith("("); actor.boca=-1; alTerminar=fin;
  const paso=()=>{
    if(i>=texto.length){ termina(); return; }
    const ch=texto[i++]; t.textContent=texto.slice(0,i);
    if(/\S/.test(ch)&&i%2){ blip(voz,escribe.fem); actor.boca++; }   // la boca se mueve con cada blip
    if(/[,.!?…;:]/.test(ch)) actor.boca=-1;                            // en las pausas, boca cerrada
    const pausa=ch===","?120:/[.!?…]/.test(ch)?220:LETRA_MS;
    escribiendo=setTimeout(paso,pausa);
  };
  const termina=()=>{ clearTimeout(escribiendo); escribiendo=null; t.textContent=texto; actor.hablando=false; $("sigue").classList.add("ve"); };
  escribiendo=setTimeout(paso,LETRA_MS);
  escribe.salta=termina;
}
function avanza(){
  if(escribiendo){ escribe.salta(); return; }
  const f=alTerminar; alTerminar=null; f&&f();
}
$("pantalla").addEventListener("click",avanza);
addEventListener("keydown",e=>{ if(e.key===" "||e.key==="Enter"){ e.preventDefault(); avanza(); } });

/* ---------- Guion ---------- */
let CASO=null, pc=0;
function corre(){
  const p=CASO.guion[pc++]; if(!p){ $("cuadro").classList.remove("ve"); return; }
  if(p.musica!==undefined) musica(p.musica,p.seco);
  if(p.sfx) sfx(p.sfx);
  if(p.fondo!==undefined) $("fondo").style.backgroundImage=p.fondo?`url(${p.fondo})`:"";
  if(p.quien&&CASO.personajes[p.quien]){
    const ch=CASO.personajes[p.quien];
    if(p.gesto||!actor.quien||actor.quien!==ch.hoja) ponGesto(ch.hoja,p.gesto||ch.gesto||"normal");
    escribe.fem=!!ch.fem; escribe(ch.nombre,p.texto,ch.voz,corre);
  } else escribe(p.nombre||"",p.texto,500,corre);
}
function empieza(caso){ audio(); CASO=caso; pc=0; $("portada").style.display="none"; corre(); }
/* Precarga: todas las hojas de los personajes del caso se bajan antes de empezar, para que nada aparezca tarde */
function precarga(caso,avance){
  const ims=[...new Set(Object.values(caso.personajes).map(ch=>ch.hoja))].map(hoja);
  let listas=0; const una=()=>avance(++listas,ims.length);
  return Promise.all(ims.map(im=>(im.decode?im.decode():Promise.resolve()).catch(()=>{}).then(una)));
}
$("empezar").addEventListener("click",e=>{ e.stopPropagation(); const b=$("empezar"); b.disabled=true;
  precarga(CASOS_HD.demo,(n,t)=>b.textContent=`Cargando ${Math.round(n*100/t)} %`).then(()=>empieza(CASOS_HD.demo)); });
