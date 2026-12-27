/* ACTA CERO HD — motor de pantalla ancha (1920×1080). Esqueleto: escena, personaje animado y diálogo. */
"use strict";
const $=id=>document.getElementById(id);
const ANCHO=1920, ALTO=1080, LETRA_MS=30;

/* ---------- Personajes: hojas de cuadros hechas con herramientas/personaje_hd.py ---------- */
const HOJAS={};
function hoja(quien,gesto){
  const k=quien+"/"+gesto;
  if(!HOJAS[k]){ const im=new Image(); im.src=`assets-hd/personajes/${quien}/${gesto}.webp`; HOJAS[k]=im; }
  return HOJAS[k];
}
/* Un gesto se reparte en tres secuencias: entrada (se ve una vez al cambiar de gesto, si el cuerpo se mueve),
   quieto (con parpadeo) y habla (bocas). */
function secuencias(info){
  const c=info.cuadros.map((f,i)=>({...f,i}));
  const hayAccion=c.some(f=>f.tipo==="accion");
  if(hayAccion) return {entrada:c, quieto:[{...c[c.length-1],ms:1e9}], habla:[]};
  const quieto=c.filter(f=>f.tipo!=="habla"), habla=c.filter(f=>f.tipo==="habla");
  if(quieto.length===1) quieto[0]={...quieto[0],ms:1e9};
  return {entrada:[], quieto, habla:habla.length?[c[0],...habla].map(f=>({...f,ms:Math.min(f.ms,120)})):[]};
}
const actor={quien:null,gesto:null,seq:null,fase:"quieto",paso:0,desde:0,hablando:false};
function ponGesto(quien,gesto){
  if(actor.quien===quien&&actor.gesto===gesto) return;
  const info=PERSONAJES_HD[quien]?.[gesto]; if(!info){ console.warn("Gesto no existe:",quien,gesto); return; }
  hoja(quien,gesto);
  Object.assign(actor,{quien,gesto,info,seq:secuencias(info),paso:0,desde:performance.now()});
  actor.fase=actor.seq.entrada.length?"entrada":"quieto";
}
function cuadroActual(ahora){
  const s=actor.seq; if(!s) return null;
  if(actor.fase==="entrada"){
    let t=ahora-actor.desde;
    for(const f of s.entrada){ if(t<f.ms) return f; t-=f.ms; }
    actor.fase="quieto"; actor.desde=ahora;
  }
  const lista=(actor.hablando&&s.habla.length)?s.habla:s.quieto;
  const total=lista.reduce((n,f)=>n+f.ms,0); let t=(ahora-actor.desde)%total;
  for(const f of lista){ if(t<f.ms) return f; t-=f.ms; }
  return lista[0];
}
const lienzo=$("personaje"), ctx=lienzo.getContext("2d");
function dibuja(ahora){
  const f=actor.quien&&cuadroActual(ahora);
  if(!f) ctx.clearRect(0,0,ANCHO,ALTO);
  else{
    const info=actor.info, im=hoja(actor.quien,actor.gesto);
    if(im.complete&&im.naturalWidth){      // si la hoja aún no llega, queda el cuadro anterior (nunca en blanco)
      ctx.clearRect(0,0,ANCHO,ALTO);
      const sx=(f.i%info.cols)*info.w, sy=Math.floor(f.i/info.cols)*info.h;
      ctx.drawImage(im,sx,sy,info.w,info.h,info.x+(ANCHO-1440)/2,info.y,info.w,info.h);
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
function blip(voz=520,fem=false){ suena(fem?"assets/sonidos/blip_f.wav":"assets/sonidos/blip.mp3",.6,voz/520); }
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
  let i=0; actor.hablando=!texto.startsWith("("); actor.desde=performance.now(); alTerminar=fin;
  const paso=()=>{
    if(i>=texto.length){ termina(); return; }
    const ch=texto[i++]; t.textContent=texto.slice(0,i);
    if(/\S/.test(ch)&&i%2) blip(voz,escribe.fem);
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
  const ims=[]; Object.values(caso.personajes).forEach(ch=>Object.keys(PERSONAJES_HD[ch.hoja]||{}).forEach(g=>ims.push(hoja(ch.hoja,g))));
  let listas=0; const una=()=>avance(++listas,ims.length);
  return Promise.all(ims.map(im=>(im.decode?im.decode():Promise.resolve()).catch(()=>{}).then(una)));
}
$("empezar").addEventListener("click",e=>{ e.stopPropagation(); const b=$("empezar"); b.disabled=true;
  precarga(CASOS_HD.demo,(n,t)=>b.textContent=`Cargando ${Math.round(n*100/t)} %`).then(()=>empieza(CASOS_HD.demo)); });
