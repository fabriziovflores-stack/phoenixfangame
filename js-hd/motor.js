/* ACTA CERO HD — motor de pantalla ancha (1920×1080). Esqueleto: escena, personaje animado y diálogo. */
"use strict";
const ANCHO=1920, ALTO=1080, TICK=1000/60;
/* Ritmo del texto, medido en el Phoenix Wright de DS (docs/ritmo-nds.md, docs/auditoria-dialogos-arm9.md):
   una letra cada 3 cuadros (~50 ms), un blip letra por medio (~100 ms) y esperas de 10 y 20 cuadros dentro de las frases. */
const CUADRO_DS=1000/59.8261, LETRA=3*CUADRO_DS, PAUSA_COMA=10*CUADRO_DS, PAUSA_PUNTO=20*CUADRO_DS, BLIP_MS=2*LETRA, PAUSA_P=27*CUADRO_DS;

/* ---------- Personajes: láminas por gesto (herramientas/partes_hd.py) ----------
   Al empezar el caso se bajan todas; de a poco, y sin frenar el juego, se abren las de los gestos que vienen (prepara) y se cierran las más viejas.
   Un paso del guion no empieza hasta que su dibujo está abierto: así la escena, la persona y el texto cambian a tiempo. */
const LAMINAS={}, ARCHIVO={}, MAX_LAMINAS=10;
const archivo=k=>ARCHIVO[k]||(ARCHIVO[k]=fetch(rutaLamina(k)).then(r=>r.ok?r.blob():null).catch(()=>null)), rutaLamina=k=>`assets-hd/personajes/${k.replace("/","/partes/")}.webp?v=93`;
function abreLamina(k){                     // sin permiso para leer archivos (juego abierto desde el disco) se usa la imagen común
  const comun=()=>{ const im=new Image(); im.src=rutaLamina(k); return im.decode().then(()=>im); };
  return archivo(k).then(b=>b?createImageBitmap(b).catch(comun):comun()).catch(()=>{ console.warn("ERR_ lámina",k); return document.createElement("canvas"); });
}
function lamina(k){                         // la lámina abierta, o null si todavía viene en camino
  const l=LAMINAS[k]=LAMINAS[k]||{}; l.usa=performance.now(); if(l.im) return l.im;
  if(!l.viene){ l.viene=true; abreLamina(k).then(im=>{ l.im=im; l.viene=false;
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
function gestosDe(p){                       // los gestos que se ven en un paso del guion
  const r=[], ve=(quien,gesto,donde)=>{ const ch=CASO.personajes[quien]; if(!ch?.hoja||(ch.oculto&&!puesto&&!donde)) return; const g=buscaGesto(ch.hoja,gesto||ch.gesto||"normal",donde||(puesto?ch.puesto:null)); if(g) r.push([ch.hoja,g]); };
  const enTrib=p.lugar==="tribunal"?CASO.personajes[p.quien]?.puesto:null;
  if(p.quien&&!p.testimonio){ ve(p.quien,CASO.personajes[p.quien]&&gestoDe(p,CASO.personajes[p.quien]),p.puesto||enTrib); for(const m of (p.texto||"").matchAll(/\[m=([\w-]+)\]/g)) ve(p.quien,m[1],p.puesto||enTrib); }
  for(const [q,g] of p.reacciones||[]) ve(q,g);
  if(p.escena?.quien) ve(p.escena.quien,p.escena.gesto,p.escena.puesto||CASO.personajes[p.escena.quien].puesto);
  if(p.aparece) ve(p.aparece,p.gesto);
  if(p.investiga?.quien) ve(p.investiga.quien,p.investiga.gesto);
  if(p.testimonio) for(const d of p.declaraciones.slice(0,3)) ve(p.quien,d.gesto,p.puesto);
  for(const o of p.opciones||[]) (o.lineas||[]).slice(0,2).forEach(l=>r.push(...gestosDe(l)));
  return r;
}
function prepara(pasos){ const L=new Set(); for(const p of pasos) if(p) for(const [q,g] of gestosDe(p)) laminasDe(q,g).forEach(k=>L.size<8&&L.add(k)); L.forEach(lamina); }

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
}
function dibuja(ahora){
  requestAnimationFrame(dibuja);
  if(barrido&&!pintaBarrido(ahora)) return;
  avanzaEntrada(ahora); escribeHasta(ahora);
  const f=cuadroActual(ahora);
  if(f&&hayDibujo(actor.quien,f[0])){      // si el dibujo aún no llega, queda el cuadro anterior
    if(capaDe!==fondo+actor.quien) capa();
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
function img(ruta){ if(!IMG[ruta]){ IMG[ruta]=new Image(); IMG[ruta].src=ruta; } return IMG[ruta]; }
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
function borraActor(){ actor.quien=actor.gesto=actor.g=null; actor.fase="nada"; ctx.clearRect(0,0,ANCHO,ALTO); }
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
  if(borroso<1){
    bctx.drawImage(img(TRIB+"panorama.webp"),ANCHO-cam,0);
    for(const q of cerca) if(q.mesa) bctx.drawImage(img(`${TRIB}${q.n}.webp`),q.dx,0);
  }
  if(borroso>0){ bctx.globalAlpha=borroso; bctx.drawImage(img(TRIB+"barrido.webp"),cam/8,0,ANCHO/8,ALTO,0,0,ANCHO,ALTO); bctx.globalAlpha=1; }
  for(const q of cerca){                      // la gente y las mesas, movidas igual que el fondo
    const capas=[()=>q.g&&movido(estela,(c,m)=>pintaActor(c,q.g.quien,q.g.g,q.g.f,q.n,q.dx+m)), ()=>q.mesa&&movido(estela,(c,m)=>c.drawImage(img(`${TRIB}mesa-${q.n}.webp`),q.dx+m,0))];
    (PUESTOS[q.n].delante?capas.reverse():capas).forEach(f=>f());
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
let bulla=null;                             // el bullicio de la sala: lo calla el mazo
function bullicio(nombre){ callaBulla(); const mia=bulla={nombre}; carga(`assets/sonidos/${nombre}.mp3`).then(b=>{ if(!b||bulla!==mia) return;
  const s=AC.createBufferSource(), g=AC.createGain(); s.buffer=b; s.loop=true; if(nombre==="avion"){ s.loopStart=.2; s.loopEnd=6.2; } g.gain.value=.9; s.connect(g).connect(AC.destination); s.start(); mia.s=s; mia.g=g; }); }
function callaBulla(){ if(bulla?.s){ bulla.g.gain.setTargetAtTime(0,AC.currentTime,.08); bulla.s.stop(AC.currentTime+.6); } bulla=null; }
function tecla(){ const a=audio(), n=Math.round(a.sampleRate*.018), b=a.createBuffer(1,n,a.sampleRate), d=b.getChannelData(0);   // tecleo del letrero, hecho con código
  for(let i=0;i<n;i++) d[i]=(Math.random()*2-1)*(1-i/n)**3;
  const s=a.createBufferSource(), f=a.createBiquadFilter(), g=a.createGain(); s.buffer=b; f.type="bandpass"; f.frequency.value=2300; g.gain.value=.5; s.connect(f).connect(g).connect(a.destination); s.start(); }
function sfx(nombre){ if(nombre==="mazo") callaBulla(); suena(`assets/sonidos/${nombre}${nombre==="objecion"||nombre==="testimonio"?".wav":".mp3"}`); }
/* Música: dos reproductores para pasar de una canción a otra con fundido */
const MUS=[new Audio(),new Audio()]; let musAct=0, musNombre=null;
MUS.forEach(m=>{ m.loop=true; m.volume=0; });
function fundido(el,hasta,ms,fin){ const de=el.volume,t0=performance.now();
  const f=()=>{ const k=Math.min(1,(performance.now()-t0)/ms); el.volume=de+(hasta-de)*k; k<1?requestAnimationFrame(f):fin&&fin(); }; f(); }
/* Tema de Cross (a prueba, pedido del dueño): en HD, musica:"objecion" suena con su tema. Para volver al Objection! de antes, vaciar CANCION. Parte con un golpe: entra sin fundido (DE_GOLPE). */
const CANCION={objecion:"cross-objecion"}, DE_GOLPE=["objecion"], rutaMusica=n=>`assets/musica/${CANCION[n]||n}.mp3`;
function musica(nombre,seco=false,degolpe=DE_GOLPE.includes(nombre)){      // degolpe = entra al volumen completo, sin fundido
  if(nombre===musNombre) return; musNombre=nombre;
  const vieja=MUS[musAct]; if(seco){ vieja.pause(); vieja.volume=0; } else fundido(vieja,0,600,()=>vieja.pause());
  if(!nombre) return;
  musAct=1-musAct; const nueva=MUS[musAct]; nueva.src=rutaMusica(nombre); nueva.currentTime=0; nueva.volume=degolpe?.7:0;
  nueva.play().catch(()=>{}); if(!degolpe) fundido(nueva,.7,400);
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
  const pensar=texto.startsWith("(")||clase==="titulo"; preparaCuadro(clase==="titulo"?"":nombre,clase||(pensar?"pensamiento":"")); cuadroVe(true);
  const {limpio,rojo,ritmo,pausas,eventos}=leeMarcas(texto); texto=limpio; if(clase!=="titulo") anota(nombre,texto,rojo,clase||(pensar?"pensamiento":""));
  tx={texto,rojo,i:0,toca:performance.now(),suena:true,fem,habla:!pensar&&!oculto,vel,ritmo,pausas,eventos}; alSeguir=fin; habla(tx.habla); if(quitaVida){ quitaVida=false; luego(24*TICK,()=>{ if(!examen){ enContra=false; muestraVida(); } }); }   // oculto: habla alguien que no se ve; la boca del que está en pantalla queda quieta
}
function escribeHasta(ahora){              // lo llama cada cuadro de pantalla: así el ritmo no se atrasa
  if(!tx) return;
  if(ahora-tx.toca>250) tx.toca=ahora;     // volvió de otra pestaña: seguir desde aquí, sin apurarse
  while(tx&&ahora>=tx.toca){
    const ev=tx.eventos[tx.i]; if(ev){ delete tx.eventos[tx.i]; ev.forEach(evento); if(ahora<tx.toca) return; }
    const i=tx.i, c=tx.texto[i], v=tx.ritmo.find(([a,b])=>i>=a&&i<b)?.[2]??tx.vel, corte=pausaTras(tx.texto,i);
    const p=(corte>LETRA?corte*(v>=6?1.5:v<3?.7:1):v*CUADRO_DS)+(tx.pausas[i+1]||0);   // la velocidad cambia las letras; las pausas, apenas
    if(c!==" "){ if(tx.suena){ blip(tx.fem); if(tx.habla&&!/[.,;:!?¡¿…«»]/.test(c)) bocaBlip(); } tx.suena=v>=5||!tx.suena; }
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

/* ---------- Expediente: CASO.pruebas = {id:{nombre, texto, img}}; CASO.expediente = ids del comienzo; una línea con prueba:"id" agrega otra ---------- */
let exp=null, tengo=[];                    // exp = {sel} mientras está abierto
const inventario=()=>tengo;
function elige(n,mudo){
  if(n<0||n>=tengo.length||exp.sel===n) return; if(!mudo) menu("elige"); exp.sel=n; const p=CASO.pruebas[tengo[n]];
  $("f-img").src=p.img; $("f-nombre").textContent=p.nombre; $("f-texto").textContent=p.texto;
  [...$("fila").children].forEach((b,i)=>b.classList.toggle("sel",i===n));
}
function abreExpediente(){
  if(exp||hist||barrido||ocupado||!tengo.length||!$("cuadro").classList.contains("ve")) return;
  if(tx) terminaTexto();
  $("fila").replaceChildren(...Array.from({length:Math.max(10,tengo.length)},(_,i)=>{ const b=document.createElement("button"); b.tabIndex=-1;
    if(i<tengo.length){ const m=new Image(); m.src=CASO.pruebas[tengo[i]].img; m.alt=CASO.pruebas[tengo[i]].nombre; b.append(m); b.addEventListener("click",e=>{ e.stopPropagation(); elige(i); }); } else b.disabled=true; return b; }));
  exp={}; elige(0,true); $("b-presentar").hidden=!(examen||pedido); $("velo").classList.add("ve"); $("cuadro").classList.add("quieto"); menu("abre");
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
  const p=CASO.pruebas[id], v=$("nueva"); $("n-img").src=p.img; $("n-nombre").textContent=p.nombre; $("n-texto").textContent=p.texto; sfx("prueba");
  v.classList.add("ve"); const t=$("n-texto"); t.classList.remove("larga"); t.classList.toggle("larga",t.scrollHeight>t.clientHeight+3);      // cuatro renglones: letra un poco más chica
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
  ocupado=true; cuadroVe(false); $("burbuja").src=`assets-hd/burbujas/${cual}.webp`; $("burbuja").style.display="block";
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

/* ---------- Guion ---------- */
let CASO=null, pc=0, cargando=false;
function portada(){ turno++; opc=pedido=null; quitaVida=danada=false; limpiaJuicio(); $("opciones").classList.remove("ve"); $("nueva").classList.remove("ve"); cierraHistorial(); llenaLienzo(); ocupado=enContra=false; cartel=null; callaBulla(); $("letrero").textContent=""; $("objeto").classList.remove("ve"); negro(false); exp=null; muestraVida(); $("velo").classList.remove("ve"); $("burbuja").style.display="none"; examen=barrido=tx=alSeguir=null; actor.alEntrar=actor.golpe=null; $("barrido").style.display="none"; cuadroVe(false); musica(null); $("portada").style.display=""; pintaPortada(); }
function corre(){ enContra=false; muestraVida(); guarda(); const p=CASO.guion[pc++]; prepara(CASO.guion.slice(pc-1,pc+6)); if(!p){ borraGuardado(); portada(); } else if(p.testimonio) testimonio(p); else paso(p,corre); }
function paso(p,fin){
  if(!gestosDe(p).map(([q,g])=>listoGesto(q,g)).every(Boolean)){      // espera los dibujos de este paso (casi siempre ya están)
    ocupado=true; const t=turno, mira=()=>{ if(t!==turno) return; if(gestosDe(p).map(([q,g])=>listoGesto(q,g)).every(Boolean)){ ocupado=false; paso(p,fin); } else requestAnimationFrame(mira); }; requestAnimationFrame(mira); return; }
  if(p.presentar){ const {presentar,lineas,error,...q}=p; paso(q,()=>pide(p,fin)); return; }
  if(p.senalar){ const {senalar,lineas,error,...q}=p; q.texto?paso(q,()=>senala(p,fin)):senala(p,fin); return; }
  if(p.tarjeta){ tarjeta(p.tarjeta,fin); return; }
  if(p.reacciones){ reacciones(p,fin); return; }
  if(p.texto&&!p.clase){ const t=parteFrase(p.texto); if(t){ const {quien,nombre,fem,gesto,puesto:u,muestra,velocidad,primerPlano,prueba}=p; enFila([{...p,texto:t[0],prueba:undefined},{prueba,quien,nombre,fem,gesto,puesto:u,muestra,velocidad,primerPlano,texto:t[1]}],fin); return; } }
  if(danada){ danada=false; quitaVida=true; }
  const tema=temaDe(p);
  if(tema){ const {burbuja:b,musica:_,...q}=p; musica(null,true); callaBulla(); const lista=new Audio(`assets/musica/${tema}.mp3`); lista.preload="auto";
    burbuja(b,p.quien,()=>paso({barrido:true,enPose:true,...q,tema,espera:TEMA_MS[0]+TEMA_MS[1]},fin)); return; }
  if(p.burbuja){ const {burbuja:b,...q}=p; if(q.musica===null){ musica(null,true); delete q.musica; } burbuja(b,p.quien,()=>paso({barrido:true,...q},fin)); return; }
  for(const id of [].concat(p.prueba||[])) if(!tengo.includes(id)){ tengo.push(id); if(p.callada) continue;      // prueba nueva: el juego se detiene y muestra su ficha
    if(p.quien||p.nombre||!p.texto){ const sigue=fin; fin=()=>paso({nombre:"",clase:"pensamiento",ficha:id,texto:`Se ha añadido «${CASO.pruebas[id].nombre}» al expediente judicial.`},sigue); } else p={...p,clase:"pensamiento",ficha:id}; }
  if(p.ficha){ const sigue=fin; muestraFicha(p.ficha); fin=()=>escondeFicha(sigue); }
  if(p.historial) conHistorial=true;
  for(const b of ["historial","expediente"]) $("b-"+b).classList.toggle("pulsa",p.pulsa===b);   // pulsa:"historial"|"expediente" = ese botón parpadea
  if(p.dano){ vida=Math.max(0,vida-1); sfx("dano1"); destello("#e0261c",14); temblor(2,450); enContra=danada=true; quitaVida=false; muestraVida(); if(!vida) fin=()=>enFila(CASO.derrota||DERROTA,()=>{ llenaVida(); portada(); }); }
  const trasGolpe=p.sfx==="deskslam"&&typeof p.musica==="string"&&p.musica!==musNombre;      // la canción espera el golpe en la mesa
  if(p.musica!==undefined&&!trasGolpe&&!(p.aparece&&p.sale)) musica(p.musica,p.seco);
  if(p.veredicto){ veredicto(p,fin); return; }
  $("objeto").classList.toggle("ve",!!p.muestra); if(p.muestra) $("objeto").src=p.muestra;   // un objeto a la vista mientras se habla de él
  if(p.letrero){ letrero(p.letrero,fin); return; }
  if(p.escena){ escena(p.escena,fin); return; }
  if(p.toma){ toma(p.toma,fin); return; }
  if(p.investiga){ investiga(p.investiga,fin); return; }
  if(p.opciones){ elegirOpcion(p.opciones,fin); return; }
  if(p.apaga){ ocupado=true; cuadroVe(false); $("fondo").classList.add("apagado"); if(p.vacio) lienzo.animate([{opacity:1},{opacity:0}],{duration:1000,fill:"forwards",id:"vacio"});
    luego(1100,()=>{ if(p.vacio){ borraActor(); vistos.clear(); llenaLienzo(); } ocupado=false; fin(); }); return; }
  if(p.seva){ ocupado=true; cuadroVe(false); lienzo.animate([{opacity:1},{opacity:0}],{duration:900,fill:"forwards",id:"vacio"}); luego(1300,()=>{ borraActor(); vistos.clear(); llenaLienzo(); ocupado=false; fin(); }); return; }
  if(p.aparece&&p.sale&&actor.quien){ ocupado=true; cuadroVe(false); lienzo.animate([{opacity:1},{opacity:0}],{duration:400,fill:"forwards",id:"vacio"}); luego(500,()=>{ borraActor(); llenaLienzo(); paso({...p,sale:false},fin); }); return; }
  if(p.aparece){ const c=CASO.personajes[p.aparece]; ocupado=true; cuadroVe(false); vistos.add(c.hoja); poneQuieto(c.hoja,p.gesto||c.gesto);
    lienzo.animate([{opacity:0},{opacity:1}],{duration:p.ms||900}); luego((p.ms||900)+100,()=>{ ocupado=false; fin(); }); return; }
  let sono=false;
  const golpe=p.sfx||p.tiembla!==undefined||p.destello?()=>{ if(p.sfx) sfx(p.sfx); efectoDe(p.sfx,p); if(trasGolpe&&!sono) luego(380,()=>musica(p.musica)); sono=true; }:null, ch=CASO.personajes[p.quien];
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
   "pista" = lo que se comenta al completar la primera vuelta (pistaVuelta:N para otra). */
let examen=null;                           // {i, ir, presiona, presenta} mientras se recorren las declaraciones
let vida=5, enContra=false, danada=false, quitaVida=false;      // entra y sale por la derecha; se va 24 cuadros después de que empieza la frase siguiente
function muestraVida(){ $("vida").classList.toggle("ve",enContra); [...$("vida").children].forEach((e,i)=>e.classList.toggle("no",i<5-vida)); }
const DERROTA=[{quien:"juez",gesto:"veredicto",sfx:"mazo",musica:null,texto:"Este tribunal ya oyó suficiente. Se cierra la sesión."}];
const ERROR=[{quien:"justo",gesto:"protesto",texto:"¡Esta prueba contradice lo que acaba de decir!"},
  {quien:"juez",gesto:"incredulidad",dano:true,texto:"Yo no veo la contradicción, señor abogado. Y sospecho que usted tampoco."},
  {quien:"justo",gesto:"nervios",texto:"(Uf. Mejor miro bien las pruebas antes de gritar.)"}];
function enFila(lineas,fin){ let i=0; const s=()=>{ if(i>=lineas.length){ fin(); return; } prepara(lineas.slice(i,i+5)); paso(lineas[i++],s); }; s(); }
const grita=(cual,l,extra)=>[{...l[0],burbuja:cual,...extra},...l.slice(1)];
function acierto(cual,l){                  // la música se corta en seco, la primera frase va en silencio y vuelve en la segunda
  const antes=musNombre, r=grita(cual,l,{enPose:true,espera:24*TICK,musica:null}); if(r[1]&&r[1].musica===undefined) r[1]={...r[1],musica:antes}; return r;
}
function testimonio(t){
  const ch=CASO.personajes[t.quien], lugar=t.puesto||ch.puesto, antes=musNombre, abiertas=new Set(), visibles=()=>t.declaraciones.filter(d=>!d.oculta||abiertas.has(d.oculta));
  const dec=d=>({quien:t.quien,puesto:t.puesto,gesto:d.gesto,texto:d.texto,clase:"declaracion"});
  const pone=d=>{ primerPlano({}); enPuesto(lugar); vistos.add(ch.hoja); poneQuieto(ch.hoja,d.gesto||ch.gesto||"normal"); };
  let vueltas=0;
  const deja=()=>{ examen=tx=alSeguir=null; quitaVida=true; };
  const ir=(i,vuelve)=>{
    const D=visibles(), d=D[i]; prepara([dec(d),...(d.presionar||[]).slice(0,2),dec(D[i+1]||D[0]),{quien:"justo",gesto:"protesto"},...(d.contraLineas||[]).slice(0,2)]);
    const va=()=>{
      examen={i,ir,
        presiona:!d.presionar?null:()=>{ deja(); const nueva=d.presionar.map(l=>l.revela).find(r=>r&&!abiertas.has(r)); if(nueva) abiertas.add(nueva);
          enFila(grita("un-momento",d.presionar),d.termina?corre:()=>{ const V=visibles(); ir(nueva?V.findIndex(x=>x.oculta===nueva):(V.indexOf(d)+1)%V.length,true); }); },
        presenta(id){ deja();
          if(![].concat(d.contra||[]).includes(id)){ enFila(grita("protesto",d.error||t.error||ERROR,{enPose:true,espera:24*TICK}),()=>ir(i,true)); return; }
          let sacude=true;                // la primera reacción del testigo recibe el golpe
          enFila(acierto("protesto",d.contraLineas.map(l=>{ if(!sacude||l.quien!==t.quien) return l; sacude=false; return {tiembla:1,destello:true,...l}; })),corre); }};
      tx=null; enContra=true; luego(3*TICK,muestraVida);
      paso(dec(d),()=>{ if(i+1<D.length) ir(i+1); else if(t.pista&&++vueltas===(t.pistaVuelta||1)){ deja(); enFila(t.pista,()=>ir(0,true)); } else ir(0); });
    };
    vuelve?porNegro(()=>pone(d),va):va();
  };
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
function empieza(caso,g,punto){ audio(); CASO=caso; pc=0; fondo=null; puesto=null; invHechos=[]; vistos.clear(); borraActor(); vida=5; dichos=[]; conHistorial=!caso.sinHistorial; tengo=[...(caso.expediente||[])]; $("portada").style.display="none"; if(g) retoma(g); else if(punto) salta(punto); corre(); }
/* Precarga: todas las hojas de los personajes del caso se bajan antes de empezar, para que nada aparezca tarde */
function precarga(caso,avance){
  const ims=[], lams=[...new Set(Object.values(caso.personajes).map(ch=>ch.hoja))].filter(q=>PERSONAJES_HD[q]).flatMap(q=>Array.from({length:PERSONAJES_HD[q].partes},(_,n)=>`${q}/${n}`));
  const fondos=Object.values(caso.delante||{}).map(v=>v.img).concat(caso.guion.map(p=>p.fondo||p.escena?.fondo||p.toma?.img||p.investiga?.fondo)).filter(f=>f&&f!=="negro");
  if(caso.guion.some(p=>p.lugar==="tribunal")) for(const [n,q] of Object.entries(PUESTOS)) fondos.push(TRIB+n+".webp",...(q.mesa?[`${TRIB}mesa-${n}.webp`]:[]),TRIB+"panorama.webp",TRIB+"barrido.webp");
  fondos.push(...caso.guion.flatMap(p=>[p.senalar?.img,p.muestra]).filter(Boolean),...Object.values(caso.pruebas||{}).map(p=>p.img),...Object.keys(VOZ.justo).map(b=>`assets-hd/burbujas/${b}.webp`));
  for(const f of new Set(fondos))ims.push(img(f));
  for(const m of JSON.stringify(caso).matchAll(/"(?:sfx|motor|sonido)":"(\w+)"|\[x=(\w+)\]|\["(\w+)",\d+\]/g)){ const n=m[1]||m[2]||m[3]; carga(`assets/sonidos/${n}${n==="objecion"||n==="testimonio"?".wav":".mp3"}`); }   // sus sonidos, para que el golpe no llegue tarde
  for(const h of new Set(Object.values(caso.personajes).map(c=>c.hoja))){ for(const v of Object.values(VOZ[h]||{})) carga(`assets/sonidos/${v}.mp3`); if(TEMA[h]){ const a=new Audio(`assets/musica/${TEMA[h]}.mp3`); a.preload="auto"; } }
  if(JSON.stringify(caso).includes('"musica":"objecion"')){ const a=new Audio(rutaMusica("objecion")); a.preload="auto"; }
  let listas=0; const una=()=>avance(++listas,ims.length+lams.length);
  return Promise.all([...lams.map(k=>archivo(k).then(una)),...ims.map(im=>(im.decode?im.decode():Promise.resolve()).catch(()=>{}).then(una))]);
}
/* Visor de un personaje que todavía no está en el juego (data-visor en la portada): su propia página, encima de todo */
function visor(ruta){ menu("ok"); $("visor").classList.toggle("ve",!!ruta); $("visor").querySelector("iframe").src=ruta||"about:blank"; }
$("b-visor").addEventListener("click",e=>{ e.stopPropagation(); visor(null); });
$("portada").addEventListener("click",e=>{ e.stopPropagation(); const b=e.target.closest("button"); if(!b||cargando) return; if(b.dataset.visor){ visor(b.dataset.visor); return; } cargando=true; audio(); menu("ok");
  const caso=CASOS_HD[b.dataset.caso], dice=b.textContent, g=b.dataset.sigue?leeGuardado(caso):null, punto=b.dataset.punto;
  precarga(caso,(n,t)=>b.textContent=`Cargando ${Math.round(n*100/t)} %`).then(()=>{ cargando=false; b.textContent=dice; empieza(caso,g,punto); }); });
requestAnimationFrame(dibuja);
pintaPortada();
