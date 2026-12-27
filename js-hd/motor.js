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
  ctx.clearRect(0,0,ANCHO,ALTO);
  const f=actor.quien&&cuadroActual(ahora);
  if(f){
    const info=actor.info, im=hoja(actor.quien,actor.gesto);
    if(im.complete&&im.naturalWidth){
      const sx=(f.i%info.cols)*info.w, sy=Math.floor(f.i/info.cols)*info.h;
      ctx.drawImage(im,sx,sy,info.w,info.h,info.x+(ANCHO-1440)/2,info.y,info.w,info.h);
    }
  }
  requestAnimationFrame(dibuja);
}
requestAnimationFrame(dibuja);

/* ---------- Sonido: voz de las letras (sintetizada, propia) ---------- */
let AC=null;
function blip(tono=520){
  try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)();
    const o=AC.createOscillator(), g=AC.createGain(); o.type="square"; o.frequency.value=tono;
    g.gain.setValueAtTime(.05,AC.currentTime); g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+.05);
    o.connect(g).connect(AC.destination); o.start(); o.stop(AC.currentTime+.06);
  }catch(e){}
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
    if(/\S/.test(ch)&&i%2) blip(voz);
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
  if(p.fondo!==undefined) $("fondo").style.backgroundImage=p.fondo?`url(${p.fondo})`:"";
  if(p.quien&&CASO.personajes[p.quien]){
    const ch=CASO.personajes[p.quien];
    if(p.gesto||!actor.quien||actor.quien!==ch.hoja) ponGesto(ch.hoja,p.gesto||ch.gesto||"normal");
    escribe(ch.nombre,p.texto,ch.voz,corre);
  } else escribe(p.nombre||"",p.texto,500,corre);
}
function empieza(caso){ CASO=caso; pc=0; $("portada").style.display="none"; corre(); }
$("empezar").addEventListener("click",e=>{ e.stopPropagation(); empieza(CASOS_HD.demo); });
