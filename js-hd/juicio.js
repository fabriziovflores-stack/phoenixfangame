/* ACTA CERO HD — piezas del juicio. Las funciones vienen del motor DS (js/engine.js), rehechas para pantalla ancha;
   los tiempos marcados "video" están medidos cuadro a cuadro en fragmento_nuevo.mp4. Se carga antes de motor.js. */
"use strict";
let pedido=null, senal=null, cerca=null;

/* ---------- Golpes de cámara (motor DS: suave 1 px, normal 3 px, fuerte 7 px de 256; salta cada 2 cuadros) ---------- */
const FUERZA=[1/256,3/256,7/256];
function temblor(f=1,ms=400){
  const a=(FUERZA[f]??FUERZA[1])*$("pantalla").clientWidth, z=1+2*(FUERZA[f]??FUERZA[1]), azar=()=>((Math.random()*2-1)*a).toFixed(1), n=Math.max(2,Math.round(ms/(2*TICK)));
  const pasos=z=>Array.from({length:n+1},(_,i)=>({transform:i<n?`scale(${z}) translate(${azar()}px,${azar()}px)`:"none",easing:"steps(1,end)"}));
  $("escena").animate(pasos(z),{duration:ms}); if(f) $("cuadro").animate(pasos(z),{duration:ms});
}
function destello(color="#fff",cuadros=4){ const d=$("destello"); d.style.background=color; d.animate([{opacity:1},{opacity:0}],{duration:(cuadros+1)*TICK}).onfinish=()=>d.style.background=""; }   // video: se apaga en 4 cuadros
/* Lo que hace la cámara con cada sonido: [temblor, destello]. En una línea, tiembla:0|1|2|false y destello:true mandan */
const EFECTOS={deskslam:[1],golpe:[1],mazo:[0],dano1:[0],shock:[1,true],dramapound:[1,true],grito:[2,true]};
function efectoDe(son,p={}){
  const [f,d]=(!p.dano&&EFECTOS[son])||[], t=p.tiembla===true?1:p.tiembla??f;
  if(t!==undefined&&t!==false) temblor(t,t===2?600:400); if(p.destello??d) destello();
}

/* ---------- Sonidos de menú, hechos con código (los del motor DS) ---------- */
const MENU={ok:[[880,0,.04],[1320,.04,.06]],cierra:[[660,0,.04],[440,.04,.07]],elige:[[1100,0,.05,700]],hoja:[[1100,0,.05,700]],abre:[[990,0,.03],[990,.06,.03]]};
function menu(cual){ const a=audio(), t=a.currentTime;
  for(const [f,d,l,hasta] of MENU[cual]){ const o=a.createOscillator(), g=a.createGain(); o.type=hasta?"triangle":"square"; o.frequency.setValueAtTime(f,t+d); if(hasta) o.frequency.exponentialRampToValueAtTime(hasta,t+d+l);
    g.gain.setValueAtTime(hasta?.12:.05,t+d); g.gain.exponentialRampToValueAtTime(.001,t+d+l); o.connect(g).connect(a.destination); o.start(t+d); o.stop(t+d+l); } }

/* ---------- Fundido a negro al volver al testimonio (video): 16 cuadros, 10 en negro, 16, y 17 mirando antes de hablar ---------- */
function porNegro(cambia,fin,tras=17){
  ocupado=true; cuadroVe(false);
  negro(true,16*TICK,()=>luego(10*TICK,()=>{ cambia(); negro(false,16*TICK,()=>luego(tras*TICK,()=>{ ocupado=false; fin(); })); }));
}

/* ---------- Frase que no cabe en tres renglones: se parte sola en dos cuadros (motor DS). Corta en un punto; si no, en una coma; si no, en un espacio ---------- */
function parteFrase(t){
  const m=$("mide"), cabe=x=>{ m.textContent=x.replace(MARCA,""); return m.scrollHeight<=m.clientHeight+2; };
  if(cabe(t)) return null;
  const suelta=i=>{ const a=t.slice(0,i); return !/\[[^\]]*$/.test(a)&&(a.match(/\[(?:r|v|rapido|normal|nervioso|pausado|drama)\]/g)||[]).length===(a.match(/\[\//g)||[]).length; };
  const piensa=t.startsWith("(")&&t.endsWith(")");
  for(const re of [/[.!?…]\s/g,/[,;:]\s/g,/\s/g]){
    const c=[...t.matchAll(re)].map(x=>x.index+x[0].length).filter(i=>suelta(i)&&cabe(t.slice(0,i)+")")); if(!c.length) continue;
    const i=c.pop(); return piensa?[t.slice(0,i).trim()+")","("+t.slice(i)]:[t.slice(0,i).trim(),t.slice(i)];
  }
  return null;
}

/* ---------- Líneas de velocidad y primer plano ---------- */
const COLORES={defensa:["#071b46","#1f63b8","#cfe6ff"],ayudante:["#3a0d12","#b04a35","#ffe2cf"],fiscalia:["#3b0609","#b3222a","#ffd9d2"],estrado:["#1f0f3d","#6a3fae","#e6d8ff"],juez:["#2b1d05","#a07418","#fff0c4"]};
const LINEAS=Array.from({length:70},(_,i)=>({y:(i*.6180339)%1,l:.25+(i*.37)%.6,v:1.6+(i*.73)%2.2,g:1+(i*7)%5,x:(i*.29)%1}));
function rapidas(c,w,h,ahora,puesto,sentido=1){
  const [a,b,d]=COLORES[puesto]||COLORES.defensa, f=c.createLinearGradient(0,0,0,h); f.addColorStop(0,a); f.addColorStop(.5,b); f.addColorStop(1,a); c.fillStyle=f; c.fillRect(0,0,w,h); c.fillStyle=d;
  for(const l of LINEAS){ const largo=l.l*w, x=((l.x+ahora/1000*l.v)%1)*(w+largo)-largo; c.globalAlpha=.1+.09*l.g/2; c.fillRect(sentido>0?x:w-x-largo,l.y*h,largo,l.g*h/540); }
  c.globalAlpha=1;
}
/* Punto de la pantalla donde está la cara de un personaje en ese gesto (herramientas/caras_hd.py) */
function cara(quien,g,p){
  const P=PERSONAJES_HD[quien], n=Object.keys(P.gestos).find(k=>P.gestos[k]===g), [x,y]=CARAS_HD[quien]?.[n]||[300,200], f=g.base;
  let r=P.cuadros[f[0]]; if(r.length>6) r=P.cuadros[r[6]];
  const [z,px,py]=PUESTOS[p]?.mesa?P.tribunal:P.lugar, k=ESC*z, e=k/P.res;
  return [ANCHO/2+(r[4]+x)*e+(g.off[0]+f[2]-256)*k+px*ESC,(r[5]+y)*e+g.off[1]*k+py*ESC];
}
/* primerPlano:true en una línea = la cámara se le tira encima, sobre líneas de velocidad. Se mantiene mientras las líneas siguientes también lo lleven */
function primerPlano(p,ch){
  if(!p.primerPlano||!ch||!puesto){ if(cerca){ cerca=null; $("escena").classList.remove("cerca"); } return; }
  if(cerca?.quien===ch.hoja) return;
  cerca={quien:ch.hoja,puesto,desde:performance.now()}; $("escena").classList.add("cerca");
  if(p.destello===undefined) destello(); if(p.tiembla===undefined&&!EFECTOS[p.sfx]) temblor(1);
}
const rctx=$("rayos").getContext("2d");
function lentePrimerPlano(ahora){           // lo llama dibuja() antes de pintar al personaje
  rapidas(rctx,960,540,ahora,cerca.puesto,cerca.puesto==="fiscalia"?-1:1);
  const t=Math.min(1,(ahora-cerca.desde)/(10*TICK)), z=1.15+.45*(1-(1-t)**3), [x,y]=cara(actor.quien,actor.g,puesto), dx=cerca.puesto==="fiscalia"?1040:cerca.puesto==="estrado"||cerca.puesto==="juez"?960:880;
  ctx.setTransform(z,0,0,z,dx-z*x,350-z*y);
}

/* ---------- Letreros «Testimonio del testigo» y «Contrainterrogatorio» ----------
   Entra en dos mitades (24 cuadros), destello de 8, brillo, y se separa (22 o 18). La primera vez dura lo que el sonido y no se salta;
   después es corto y se salta con un toque. En el contrainterrogatorio se enfrentan las caras de los dos abogados. */
const TARJETA_MS=3050, TARJETA_CORTA=1800, tarjetasVistas=new Set(); let sonTarjeta=null;
const TITULOS={testimonio:["Testimonio","del testigo",["#64c46a","#17562a","#0c2413"]],contra:["Contra-","interrogatorio",["#ef5a43","#8a1512","#2c0807"]]};
function rotulo(t,[a,b,o],id){              // letras gruesas con tres bordes, y un brillo que las recorre
  const g=`<text x="960" y="215" text-anchor="middle" font-family="Noto Serif" font-weight="900" font-style="italic" font-size="215"`;
  return `<svg viewBox="0 0 1920 300"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset=".15" stop-color="${a}"/><stop offset=".85" stop-color="${b}"/></linearGradient><clipPath id="${id}c">${g}>${t}</text></clipPath></defs>
    ${g} fill="none" stroke="${o}" stroke-width="44" stroke-linejoin="round">${t}</text>${g} fill="none" stroke="#f0c24e" stroke-width="28" stroke-linejoin="round">${t}</text>${g} fill="none" stroke="#fffaf0" stroke-width="18" stroke-linejoin="round">${t}</text>${g} fill="url(#${id})">${t}</text>
    <g clip-path="url(#${id}c)"><rect class="brillo" x="-500" y="0" width="260" height="300" fill="#fff" opacity=".75" transform="skewX(-20)"/></g></svg>`;
}
function tarjeta(q,fin){
  if(typeof q==="string") q={tipo:q};
  const visto=tarjetasVistas.has(q.tipo), total=visto?TARJETA_CORTA:TARJETA_MS, sale=(q.tipo==="contra"?18:22)*TICK, [a,b,col]=TITULOS[q.tipo], caja=$("tarjeta"), t=turno; tarjetasVistas.add(q.tipo);
  caja.innerHTML=(q.tipo==="contra"?`<canvas class="banda a" width="960" height="180"></canvas><canvas class="banda b" width="960" height="180"></canvas>`:"")+`<div class="mitad a">${rotulo(a,col,"ra")}</div><div class="mitad b">${rotulo(b,col,"rb")}</div>`;
  cuadroVe(false); musica(null,true); caja.className="ve "+q.tipo; caja.animate([{backgroundColor:"rgba(8,12,24,0)"},{backgroundColor:"rgba(8,12,24,.62)"}],{duration:12*TICK,fill:"forwards"});
  const son=sonTarjeta=suelta("assets/sonidos/testimonio.wav"), en=24*TICK, el=c=>caja.querySelector(c);
  const mueve=(c,x)=>el(c).animate([{transform:`translateX(${x}%)`},{transform:"none"}],{duration:en});
  mueve(".mitad.a",-110); mueve(".mitad.b",110);
  if(q.tipo==="contra"){
    mueve(".banda.a",-100); mueve(".banda.b",100);
    const P=CASO.personajes, gente=[[el(".banda.a"),P.justo,"firme","normal",1],[el(".banda.b"),P.fiscal||P[q.frente],"seriedad","normal",-1]];
    const pinta=ahora=>{ if(t!==turno||!caja.classList.contains("ve")||!el(".banda.a")) return;
      for(const [cv,ch,g1,g2,s] of gente){ if(!ch) continue; const c=cv.getContext("2d"), pu=ch.puesto, g=buscaGesto(ch.hoja,g1,pu)||buscaGesto(ch.hoja,g2,pu)||buscaGesto(ch.hoja,ch.gesto,pu); if(!g||!hayDibujo(ch.hoja,g.base[0])) continue;
        rapidas(c,960,180,ahora,s>0?"defensa":"fiscalia",s); const [x,y]=cara(ch.hoja,g,pu), z=.78; c.save(); c.setTransform(z,0,0,z,(s>0?300:660)-z*x,92-z*y); pintaActor(c,ch.hoja,g,g.base,pu); c.restore(); }
      requestAnimationFrame(pinta); }; pinta(performance.now());
  }
  let yendo=false, junto=false;
  const junta=()=>{ if(junto) return; junto=true; destello("#fff",8); q.debajo?.(); for(const r of caja.querySelectorAll(".brillo")) r.animate([{transform:"translateX(0) skewX(-20deg)"},{transform:"translateX(2700px) skewX(-20deg)"}],{duration:700,delay:260}); }; luego(en,junta);
  const vete=()=>{ if(yendo||t!==turno) return; yendo=true; cartel=null; ocupado=true; junta(); if(visto) son.para();      // junta(): si se salta apenas entra, la escena de abajo tiene que cambiar igual
    const o={duration:sale,easing:"cubic-bezier(.5,0,1,1)",fill:"forwards"}, v=q.tipo==="contra";
    el(".mitad.a").animate([{transform:"none"},{transform:v?"translateY(-420%)":"translateX(110%)"}],o); el(".mitad.b").animate([{transform:"none"},{transform:v?"translateY(420%)":"translateX(-110%)"}],o);
    if(v){ el(".banda.a").animate([{transform:"none"},{transform:"translateX(100%)"}],o); el(".banda.b").animate([{transform:"none"},{transform:"translateX(-100%)"}],o); }
    caja.animate([{backgroundColor:"rgba(8,12,24,.62)"},{backgroundColor:"rgba(8,12,24,0)"}],{duration:sale,fill:"forwards"});
    luego(sale,()=>{ caja.className=""; caja.getAnimations().forEach(x=>x.cancel()); caja.innerHTML=""; ocupado=false; fin(); }); };
  cartel=()=>{ if(visto) vete(); }; luego(total-sale,vete);
}
function suelta(ruta){ let nodo=null, muda=false; carga(ruta).then(b=>{ if(muda) return; if(!b){ nodo=suelto(ruta); return; } nodo=AC.createBufferSource(); nodo.buffer=b; nodo.connect(AC.destination); nodo.start(); }); return {para(){ muda=true; try{ nodo?.stop(); }catch(_){} }}; }

/* ---------- Presentar fuera del contrainterrogatorio ----------
   {quien, texto:"¿Qué prueba lo demuestra?", presentar:"id"|[ids], lineas:[al acertar], error:[al fallar]}: se abre el expediente; se puede cerrar y volver a abrir */
function pide(p,fin){
  const abre=()=>{ alSeguir=abre; abreExpediente(); $("t-expediente").textContent="Presentar"; };
  pedido={presenta(id){ pedido=null; alSeguir=null;
    const c=p.casos?.[id]; if(c){ c.vuelve?enFila(c.lineas,()=>paso(p,fin)):enFila(acierto("toma-ya",c.lineas),fin); return; }      // casos:{idPrueba:{lineas, vuelve:true}} = cada prueba con lo suyo; con "vuelve" no castiga y se pregunta de nuevo
    if([].concat(p.presentar).includes(id)) enFila(acierto("toma-ya",p.lineas),fin);
    else enFila(grita("toma-ya",p.error||ERROR,{enPose:true,espera:24*TICK}),()=>paso(p,fin)); }};
  abre();
}

/* ---------- Señalar en una imagen ----------
   {quien, texto, senalar:{img, area:[x,y,ancho,alto] en % de la imagen, ayuda, zonas:[{area,error}]}, lineas:[…], error:[…]} */
function senala(p,fin){
  const s=p.senalar, im=$("s-img"), dentro=([x,y,w,h],X,Y)=>X>=x&&X<=x+w&&Y>=y&&Y<=y+h;
  senal={toca(e){ const c=im.getBoundingClientRect(), X=(e.clientX-c.left)*100/c.width, Y=(e.clientY-c.top)*100/c.height, m=$("s-marca"), k=$("senal").getBoundingClientRect(); if(X<0||Y<0||X>100||Y>100) return;
    senal=null; ocupado=true; menu("ok"); m.style.left=(e.clientX-k.left)+"px"; m.style.top=(e.clientY-k.top)+"px"; m.style.display="block";
    luego(420,()=>{ ocupado=false; $("senal").classList.remove("ve");
      if(dentro(s.area,X,Y)) enFila(acierto("toma-ya",p.lineas),fin);
      else enFila((s.zonas||[]).find(z=>dentro(z.area,X,Y))?.error||p.error||ERROR,()=>paso(p,fin)); }); }};
  cuadroVe(false); im.src=conV(s.img); $("s-ayuda").textContent=s.ayuda||"Toca el lugar exacto"; $("s-marca").style.display="none"; $("senal").classList.add("ve"); $("senal").animate([{opacity:0},{opacity:1}],{duration:8*TICK});
}

/* ---------- Reacciones: se mira a cada uno, sin texto. {reacciones:[["juez","sorpresa"],["fiscal","sorpresa"]], ms:700}
   Con sfx suena en el golpe del gesto (hoy: el quiebre de Warren, {reacciones:[["warren","quiebre"]], sfx:"grito", ms:3600}). Fuera del tribunal también sirve ---------- */
// Los cortes admiten duración y sonido propios. En las parejas del formato
// original se mantienen el tiempo común y el efecto por cada personaje.
function reacciones(p,fin){
  let i=0;
  ocupado=true;
  cuadroVe(false);
  primerPlano({});
  const siguiente=()=>{
    if(i>=p.reacciones.length){ ocupado=false; fin(); return; }
    const [q,g,ms,sonido]=p.reacciones[i++], c=CASO.personajes[q];
    // Cambiar el dibujo al entrar en la última pose. La precarga del SVG
    // no puede adelantar este corte aunque se haya abierto hace minutos.
    if(i===p.reacciones.length){
      if(p.muestraFinal) $("objeto").src=conV(p.muestraFinal);
      if(p.mostrarAlFinal) $("objeto").classList.add("ve");
    }
    const son=sonido||((!ms||i===1)?p.sfx:null);
    const golpe=son||(!ms||i===1)&&(p.destello||p.tiembla!==undefined)
      ?()=>{ if(son) sfx(son); efectoDe(son,p); }:null;
    if(puesto) corta(c.puesto);
    vistos.add(c.hoja);
    ponGesto(c.hoja,g||c.gesto,()=>{},golpe);
    luego(ms||p.ms||700,siguiente);
  };
  siguiente();
  // Solo se desplaza el personaje. La barandilla se queda delante.
  if(p.movimiento){
    const alturas={levantarse:[9,0],sentarse:[0,9],amago:[9,3,3,9]}[p.movimiento];
    const duracion=p.reacciones.reduce((t,r)=>t+(r[2]||p.ms||700),0);
    const postura=lienzo.animate(alturas.map(y=>({transform:"translateY("+y+"%)"})),
      {duration:p.movimiento==="amago"?duracion:Math.min(225,duracion),easing:"steps(6)",fill:"forwards",id:"postura"});
    luego(duracion,()=>postura.cancel());
  }
}

/* ---------- Veredicto: {veredicto:"NO CULPABLE", bueno:true, musica}. Las letras caen de a una con golpe; con "bueno" hay papel picado ---------- */
function veredicto(p,fin){
  const v=$("veredicto"), letras=[...p.veredicto]; ocupado=true; cuadroVe(false); let n=0;
  v.className="ve"+(p.bueno?" bueno":""); v.replaceChildren();
  const fila=document.createElement("div"); fila.style.fontSize=`${Math.min(15,122/letras.length)}cqw`; v.append(fila);
  const cae=()=>{ while(letras[n]===" "){ const e=document.createElement("i"); fila.append(e); n++; }
    const s=document.createElement("span"); s.textContent=letras[n++]; fila.append(s); s.animate([{transform:"scale(3.4)",opacity:0},{transform:"none",opacity:1}],{duration:9*TICK,easing:"steps(6)"});
    luego(9*TICK,()=>{ sfx("golpe"); temblor(1,130); });
    if(n<letras.length) luego(170,cae); else luego(500,()=>{ destello(); if(p.bueno) picado(v); luego(700,()=>{ ocupado=false; cartel=()=>{ cartel=null; v.className=""; v.replaceChildren(); fin(); }; }); }); };
  luego(250,cae);
}
function picado(v){ const col=["#f0c24e","#5fb765","#fffaf0","#e2614c","#5a8fe0"];
  for(let i=0;i<90;i++){ const e=document.createElement("b"), x=Math.random()*100; e.style.cssText=`left:${x}%;background:${col[i%5]}`; v.append(e);
    e.animate([{transform:"translateY(-6cqw) rotate(0)"},{transform:`translate(${(Math.random()*16-8).toFixed(1)}cqw,62cqw) rotate(${(Math.random()*1400-700)|0}deg)`}],{duration:2600+Math.random()*2600,delay:Math.random()*1500,iterations:Infinity}); } }

/* ---------- Guardado solo: una partida por caso, al comienzo de cada paso del guion y, dentro de un contrainterrogatorio, en cada declaración.
   Si cambia lo ya jugado del guion, se descarta (si solo cambió el testimonio en que iba, vuelve al comienzo de ese testimonio) ---------- */
const claveDe=caso=>"actacero_hd_"+Object.keys(CASOS_HD).find(k=>CASOS_HD[k]===caso)+(caso.sufijoGuardado||"");
const sello=x=>{ let h=7; for(const c of JSON.stringify(x)) h=(h*31+c.charCodeAt(0))|0; return h; }, firma=(caso,n)=>sello(caso.guion.slice(0,n));
let partida=null, retomado=null;           // partida = lo guardado de la partida en curso; retomado = al continuar dentro de un contrainterrogatorio, en qué iba
const llevo=()=>({marcas:[...marcas],vida:vida||5,tengo:[...tengo],conHistorial,musica:musNombre,motor:bulla?.nombre,dichos:[...dichos]});
function escribePartida(){ try{ localStorage.setItem(claveDe(CASO),JSON.stringify(partida)); }catch(_){} }
function guarda(){
  if(pc<1) partida=null;                    // partida nueva: todavía no tiene nada guardado
  if(retomado||pc<1||pc>=CASO.guion.length||CASO.guion[pc].opciones) return;      // antes de elegir no: la pregunta quedaría fuera
  partida={pc,firma:firma(CASO,pc),...llevo(),inv:[...invHechos],puesto,fondo,apagado:$("fondo").classList.contains("apagado"),negro:$("negro").style.opacity==="1",actor:actor.quien&&[actor.quien,actor.gesto],vistos:[...vistos],tarjetas:[...tarjetasVistas]};
  escribePartida();
}
function guardaExamen(t,donde){ if(partida){ partida.examen={...llevo(),...donde,firma:sello(t)}; escribePartida(); } }      // donde = {i, abiertas, vueltas}; lo guardado al empezar el testimonio no se pierde: ahí se vuelve si se pierde el juicio
function guardaVida(){ const e=partida?.examen||partida; if(e&&vida>0&&e.vida!==vida){ e.vida=vida; escribePartida(); } }      // al salir: la vida perdida no se recupera con «Continuar»
addEventListener("pagehide",guardaVida);
function leeGuardado(caso){ try{ const g=JSON.parse(localStorage.getItem(claveDe(caso))); if(!g||!(g.pc<caso.guion.length)||g.firma!==firma(caso,g.pc)) return null;
  if(g.examen&&g.examen.firma!==sello(caso.guion[g.pc])) delete g.examen; return g; }catch(_){ return null; } }
function borraGuardado(){ partida=null; try{ localStorage.removeItem(claveDe(CASO)); }catch(_){} }
function retoma(g){
  const e={...g,...g.examen}; partida=g; retomado=g.examen||null;
  pc=g.pc; vida=e.vida; marcas=new Set(e.marcas||[]); tengo=e.tengo.filter(id=>CASO.pruebas?.[id]); conHistorial=e.conHistorial; dichos=[...e.dichos]; for(const v of g.vistos) vistos.add(v); for(const v of g.tarjetas||[]) tarjetasVistas.add(v);
  enFondo(g.fondo||null); if(g.puesto) enPuesto(g.puesto); if(g.apagado) $("fondo").classList.add("apagado"); if(g.negro) negro(true);
  invHechos=[...(g.inv||[])]; if(e.motor) bullicio(e.motor); if(g.actor) poneQuieto(...g.actor); musica(e.musica||null);
}
function llenaVida(){ if(partida){ delete partida.examen; partida.vida=5; escribePartida(); } }      // tras perder, «Continuar» vuelve al comienzo del testimonio con la vida llena
/* Puntos de control: punto:"Testimonio 2" en una línea = botón en la portada que empieza ahí. El guion se recorre en seco hasta ese paso, por el camino que acierta y haciendo
   con cada línea lo mismo que paso() en motor.js: quedan las pruebas, la música, la libreta, el lugar y la persona a la vista igual que si se hubiera llegado jugando */
function enSeco(n){
  const P=CASO.personajes, e={pc:n,vida:5,tengo:[...(CASO.expediente||[])],conHistorial:!CASO.sinHistorial,musica:null,fondo:null,puesto:null,actor:null,vistos:new Set(),dichos};
  marcas=new Set(); invHechos=[]; tengo=e.tengo; e.marcas=marcas;      // "si" y "no" miran lo que se llevaría en ese punto
  const nadie=()=>{ e.actor=null; e.vistos.clear(); }, va=(f,p)=>{ if(p) e.puesto=p; else { e.fondo=f; e.puesto=null; } e.apagado=false; }, sale=(ch,gesto)=>{ e.vistos.add(ch.hoja); e.actor=[ch.hoja,gesto||ch.gesto||"normal"]; };
  const di=(nombre,t,clase)=>{ const {limpio,rojo}=leeMarcas(t); anota(nombre,limpio,rojo,clase||(t.startsWith("(")?"pensamiento":"")); };
  const acierta=l=>{ const antes=e.musica; l.filter(cumple).forEach((x,i)=>linea(i===0?{...x,musica:null}:i===1&&x.musica===undefined?{...x,musica:antes}:x)); };
  const linea=p=>{
    if(!cumple(p)||p.pausa) return; if(p.marca) marcas.add(p.marca); if(p.saca) tengo=e.tengo=e.tengo.filter(id=>id!==p.saca);
    if(Object.keys(p).every(k=>/^(marca|saca|si|no)$/.test(k))) return;
    if(p.casos){ const {presentar,casos,lineas,error,...q}=p; linea(q); acierta((Object.values(casos).find(c=>!c.vuelve)||{}).lineas||lineas); return; }
    if(p.presentar||p.senalar){ const {presentar,senalar,lineas,error,...q}=p; if(q.texto) linea(q); acierta(lineas); return; }
    if(p.tarjeta){ e.musica=null; return; }
    const tema=temaDe(p), ch=P[p.quien]; if(tema){ e.musica=tema; e.motor=undefined; } else if(p.musica!==undefined) e.musica=p.musica;
    const nuevas=[].concat(p.prueba||[]).filter(id=>!e.tengo.includes(id)), fichas=p.callada?[]:nuevas, aparte=p.quien||p.nombre||!p.texto; e.tengo.push(...nuevas);
    if(p.historial) e.conHistorial=true; if(p.sfx==="mazo") e.motor=undefined;
    if(p.reacciones){ for(const [q,g] of p.reacciones){ if(e.puesto) va(null,P[q].puesto); sale(P[q],g); } }
    else if(p.letrero) e.negro=true;
    else if(p.escena){ const s=p.escena; e.negro=false; if(s.sonido) e.motor=s.sonido; nadie(); if(s.fondo) va(s.fondo); if(s.quien){ va(null,s.puesto||P[s.quien].puesto); sale(P[s.quien],s.gesto); } }
    else if(p.toma){ e.negro=false; if(p.toma.img){ nadie(); va(p.toma.img); } if(p.toma.motor!==undefined) e.motor=p.toma.motor||undefined; }
    else if(p.investiga) indaga(p.investiga);
    else if(p.opciones) (p.opciones.find(o=>!o.mal)||p.opciones[0]).lineas.forEach(linea);
    else if(p.apaga){ e.apagado=true; if(p.vacio) nadie(); }
    else if(p.seva) nadie();
    else if(p.vacia){ nadie(); va(null,p.vacia); }
    else if(p.aparece) sale(P[p.aparece],p.gesto);
    else if(p.texto&&!p.veredicto){
      const a=p.puesto||(e.puesto||p.lugar==="tribunal"?ch?.puesto:null); if(p.fondo!==undefined) va(p.fondo); else if(a) va(null,a);
      if(ch&&!(ch.oculto&&!e.puesto)) sale(ch,[...p.texto.matchAll(/\[m=([\w-]+)\]/g)].pop()?.[1]||p.gesto||(e.actor?.[0]===ch.hoja&&e.actor[1]));
      for(let t=p.texto;t;){ const c=p.clase&&p.clase!=="acotacion"?null:parteFrase(t); di(ch?ch.nombre:p.nombre||"",c?c[0]:t,p.clase||(fichas.length&&!aparte&&!c?"pensamiento":"")); t=c?.[1]; }
    }
    if(aparte) for(const id of fichas.reverse()) di("",`Se ha añadido «${CASO.pruebas[id].nombre}» al expediente judicial.`,"pensamiento");
  };
  const declara=t=>{                         // se lee completo; después, a la declaración que se contradice (o a la que lo cierra), abriendo antes la oculta si hace falta
    const ch=P[t.quien], D=t.declaraciones, antes=e.musica, pone=d=>{ va(null,t.puesto||ch.puesto); sale(ch,d.gesto); di(ch.nombre,d.texto,"declaracion"); };
    e.musica=t.musica||antes; D.filter(d=>!d.oculta).forEach(pone); (t.entre||[]).forEach(linea); e.musica=t.musicaExamen||t.musica||antes;
    const destapa=id=>{ const a=D.find(x=>x.presionar?.some(l=>l.revela===id)); if(a){ abre(a); a.presionar.forEach(linea); } }, abre=d=>{ if(d.oculta) destapa(d.oculta); pone(d); }, f=D.find(d=>d.contra)||D.find(d=>d.termina);
    if(f){ if(typeof f.termina==="string") destapa(f.termina); for(const a of f.antes||[]) destapa(a); abre(f); f.contra?acierta(f.contraLineas):f.presionar.forEach(linea); }
  };
  const indaga=d=>{                          // se examina y se conversa todo; al final, lo que cierra el paso
    const ch=P[d.quien], visto=new Set(), S=d.lugares?Object.values(d.lugares):[d], L=S.flatMap(s=>[...(s.llega?[{id:">",lineas:s.llega,s}]:[]),...[...(s.examinar||[]),...(s.hablar||[])].map(x=>({...x,s})),...Object.values(s.presentar||{}).flat().filter(x=>x.enSeco).map((x,i)=>({...x,id:"p"+i,s}))]), req=x=>[].concat(x.req||[]).every(hay)&&cumple(x), cierra=x=>x.termina||d.todo?.every(id=>id===x.id||visto.has(id)), hace=x=>{ const q=P[(x.s||d).quien]; if(x.s?.fondo&&e.fondo!==x.s.fondo) va(x.s.fondo); if(q) sale(q,(x.s||d).gesto); (x.lineas||[]).forEach(linea); visto.add(x.id); invHechos.push(x.id); };
    e.negro=false; if(d.fondo&&(e.fondo!==d.fondo||e.puesto)) va(d.fondo); if(d.musica!==undefined) e.musica=d.musica;
    for(let x;x=L.find(x=>!visto.has(x.id)&&req(x)&&!cierra(x));) hace(x);
    const f=L.find(x=>!visto.has(x.id)&&cierra(x))||Object.values(d.presentar||{}).find(x=>x.termina); f?hace(f):(ch&&sale(ch,d.gesto),(d.ir?.[0]?.lineas||[]).forEach(linea)); invHechos=[];
  };
  for(const p of CASO.guion.slice(0,n)) p.testimonio?declara(p):linea(p);
  return e;
}
function salta(punto){
  const n=CASO.guion.findIndex(p=>p.punto===punto), p=CASO.guion[n], q=CASO.personajes[p.quien]; retoma(enSeco(n)); partida=null;
  if(q?.puesto&&(puesto||p.lugar==="tribunal")){ if(actor.quien!==q.hoja) borraActor(); enPuesto(q.puesto); }      // la cámara parte ya en quien habla
}
function pintaPortada(){
  for(const b of document.querySelectorAll("#portada .va")) b.classList.remove("va");
  for(const f of document.querySelectorAll("#portada .puntos")) f.remove();
  for(const b of document.querySelectorAll("#portada .casos button[data-caso]:not([data-sigue])")){ const L=CASOS_HD[b.dataset.caso].guion.filter(p=>p.punto); if(!L.length) continue;
    const f=document.createElement("div"); f.className="casos puntos"; for(const p of L){ const c=document.createElement("button"); c.dataset.caso=b.dataset.caso; c.dataset.punto=c.textContent=p.punto; f.append(c); } b.parentNode.after(f); }
  for(const b of document.querySelectorAll("#portada button[data-sigue]")) b.remove();
  for(const b of document.querySelectorAll("#portada .casos:not(.puntos) button[data-caso]")) if(leeGuardado(CASOS_HD[b.dataset.caso])){ const c=document.createElement("button"); c.dataset.caso=b.dataset.caso; c.dataset.sigue=1; c.textContent="Continuar"; b.after(c); }
}
function limpiaJuicio(){
  $("detalle").className=""; lienzo.style.transform="";
  guardaVida(); sonTarjeta?.para(); sonTarjeta=null; borraActor(); enFondo(null);      // la escena queda vacía: que no asome al empezar otra partida
  cierraInv(); senal=null; primerPlano({}); $("escena").classList.remove("oscuro"); $("senal").classList.remove("ve"); $("etiqueta").classList.remove("ve"); $("cuadro").classList.remove("quieto");
  $("tarjeta").className=""; $("tarjeta").getAnimations().forEach(x=>x.cancel()); $("tarjeta").innerHTML=""; $("veredicto").className=""; $("veredicto").replaceChildren();
}
$("senal").addEventListener("click",e=>{ e.stopPropagation(); senal?.toca(e); });
