/* ACTA CERO HD — portada: teclado (flechas y Enter) y pantalla completa (tecla F en todo el juego, y botón). Se carga al final.
   Los botones están en hd.html; los puntos de control y «Continuar» los pone pintaPortada() (js-hd/juicio.js). */
"use strict";
/* Las flechas van al botón más cercano en esa dirección: primero los que están derecho, y entre ellos el que está más cerca */
function vecino(de,dx,dy){
  const c=e=>{ const r=e.getBoundingClientRect(); return [r.left+r.width/2,r.top+r.height/2,r]; }, [x,y,r]=c(de); let mejor=null, menos=Infinity;
  for(const b of document.querySelectorAll("#portada button")){ if(b===de||!b.offsetParent) continue;
    const [bx,by,q]=c(b), largo=dx?(bx-x)*dx:(by-y)*dy; if(largo<4) continue;
    const roza=dx?Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top):Math.min(r.right,q.right)-Math.max(r.left,q.left), lado=dx?Math.abs(by-y):Math.abs(bx-x);
    const nota=largo+lado*(roza>2?.3:3)+(roza>2?0:1e4); if(nota<menos){ menos=nota; mejor=b; } }
  return mejor;
}
const primero=()=>document.querySelector("#portada [data-sigue]")||document.querySelector("#portada [data-caso]");
addEventListener("keydown",e=>{
  if(e.ctrlKey||e.metaKey||e.altKey) return;
  if(e.key.toLowerCase()==="f"&&!e.repeat){ completa(); return; }
  if($("visor").classList.contains("ve")){ if(e.key==="Escape") visor(null); return; }
  if(!enPortada()||cargando) return;
  const f={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key], a=document.activeElement, en=a?.closest?.("#portada")&&a.tagName==="BUTTON"?a:null;
  if(!f&&!(e.key==="Enter"&&!en)) return;
  e.preventDefault(); const b=en&&f?vecino(en,...f):en?null:primero(); if(b){ b.focus(); b.scrollIntoView({block:"nearest"}); menu("elige"); }
});
/* El botón que se apretó queda marcado mientras carga (css: .va); pintaPortada() lo limpia al volver */
$("portada").addEventListener("click",e=>{ const b=e.target.closest("[data-caso]"); if(b&&!cargando) b.classList.add("va"); },true);
/* Pantalla completa: solo donde el navegador lo permite */
const COMPLETA=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled);
function completa(){
  if(!COMPLETA) return; const d=document, r=d.documentElement;
  if(d.fullscreenElement||d.webkitFullscreenElement) (d.exitFullscreen||d.webkitExitFullscreen).call(d);
  else Promise.resolve((r.requestFullscreen||r.webkitRequestFullscreen).call(r)).then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{});      // en el teléfono, además, lo acuesta
}
$("b-completa").hidden=!COMPLETA;
$("b-completa").addEventListener("click",e=>{ e.stopPropagation(); completa(); });
for(const n of ["fullscreenchange","webkitfullscreenchange"]) document.addEventListener(n,()=>$("b-completa").classList.toggle("si",!!(document.fullscreenElement||document.webkitFullscreenElement)));
