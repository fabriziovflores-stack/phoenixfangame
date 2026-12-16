/* =====================================================================
   PARTE 4: MOTOR
   ===================================================================== */
const $=id=>document.getElementById(id);
const MAXH=5;
/* ===== Tiempos del juego (pauta del dueño) ===== */
/* A/B opcional. script-0.bin: person(2,7,8), wait(70), hidetextbox(0) x15.
   Espera desde la selección de animación, no medición del impacto acústico. */
const NDS_HZ=59.8261, NDS_REF=ACTA.ndsScript.profile, NDS_SLAM_MS=NDS_REF.waitFrames*1000/NDS_HZ, NDS_LETTER_MS=NDS_REF.letterFrames*1000/NDS_HZ;
let ndsGate=null;
function waitNdsSlam(done){ndsGate?.cancel();ndsGate=ACTA.ndsScript.slamGate(gameTime,()=>{ndsGate=null;done();});}
let ritmoNDS=!/(?:^|[?&])ritmo=actual(?:&|$)/.test(location.search),ritmoTrace=null;
// Strict comparison profile: pauses must come from authored controls, not punctuation.
const dialogoLiteral=/(?:^|[?&])dialogo=literal(?:&|$)/.test(location.search);
function marcaRitmo(evento){const directed=ACTA.sceneDirector?.stats();if(directed?.running)directorEvents.push({id:directed.id,evento});if(ritmoTrace)ritmoTrace.push({evento,ms:Math.round(gameTime.now())});
 if(typeof ACTA!=="undefined"&&ACTA.avTrace?.enabled){const visual=/^(burbuja |cuadro visible|primer carácter|camara |impacto)/.test(evento);ACTA.avTrace[visual?"visual":"mark"](evento);}
}
function esperaGolpeNDS(l){return ritmoNDS&&l.who==="ines"&&l.anim==="slam";}
const ndsFrames=n=>Math.max(0,n)*1000/NDS_HZ;
function velocidadLinea(l){return typeof l.speed==="number"&&l.speed>0?l.speed:({rapido:T.rapido,nervioso:T.nervioso,drama:T.drama}[l.speed]||T.letra);}
let textEpoch=0;
function cancelarTexto(){
  if(typeof cancelInterruption==="function"&&typeof interruptionController!=="undefined"&&(interruptionController||boxSlide))cancelInterruption();
  textEpoch++;ndsGate?.cancel();ndsGate=null;gameTime.clearTimeout(tTimer);
  typing=false;typeText.pending=null;typeText.finish=()=>{};typeText.pause=null;typeText.resume=null;setSpeech(false);
}
const ENTRADA_MS=300;     // fundido cuando aparece un personaje nuevo en el mismo lugar
const T={ letra:35, rapido:20, nervioso:50, drama:75, coma:100, punto:180, suspensivos:450, pausa:450,
  trasAparecer:120,       // empieza a hablar después de aparecer
  camara:150,             // cambio de cámara en el juicio (ej. de Justo a Penna)
  anim:250,               // animación previa a hablar (golpe en la mesa, salto...)
  revelacion:650,         // silencio antes de una revelación (sfx badum o primer plano de rayos)
  lugar:750,              // cambio de ubicación (fundido a negro, ida y vuelta)
  dia:1100,               // tarjeta de cambio de día
  trasBurbuja:450,        // tras ¡Protesto!: el personaje queda en pose, sin cuadro de texto (medido del video del dueño)
  trasGolpe:500 };        // tras el golpe en la mesa que sigue a la burbuja: la prueba aparece en la esquina y recién sube el cuadro             // tarjeta de cambio de día
let G={}, pc=0, checkpoint=0, mode="idle", waiting=null, typing=false, tTimer=null, X=null, busy=false;

function resetGame(){cancelInterruption();cancelCrossTransition();sceneDirector.cancel();gameTime.clearScope("scene");CINE.tok++;cancelCamera();courtOccupants.clear(); cancelLogo();resetCrossHUD();$("tag").textContent="";resetRecordHUD();resetEvidenceHUD();cancelarTexto();stopSeq();spriteClock.reset(gameTime.now());++spriteRenderEpoch;EV_PEND=null;CAJA_ESPERA=false;TRAS_BURBUJA=false;MUS_TRAS_GOLPE=null;gameTime.clearTimeout(musGolpeTimer);waiting=null;X=null;busy=false;mode="idle";hideEv(); EVIDENCE.splice(EV0); G={notes:{}, health:MAXH, nocap:false, pos:"negro", flags:{}, met:{}, inv:null}; pc=0; checkpoint=0; vistos.clear(); $("stage").style.translate=""; $("dim").classList.remove("on","negro"); for(const id of ["bubble","tcard","loc","gavel","verdict"]){const el=$(id);if(el)el.style.display="none";} $("box").style.visibility=""; $("box").classList.remove("sube"); $("flash").className=""; $("sprite").classList.remove("slam","jump","jumpL","tremble","fall"); $("stage").classList.remove("zoomIn"); $("topS").classList.remove("carta"); drawSprite(null); drawHealth(); }
function drawHealth(hit){
  $("health").innerHTML=Array.from({length:MAXH},(_,i)=>`<i class="${i>=MAXH-G.health?"":"off"} ${hit&&i===MAXH-G.health-1?"hit":""}">!</i>`).join("");
}

/* escena */
const vistos=new Set();   // quiénes ya aparecieron en este día o juicio: el fundido es solo la primera vez (se borra con cada tarjeta «Día N»)
function setScene(pos, who, mood, pose, yaVisto){
  const st=$("stage");
  drawSprite.corte = !!(pos && pos!==G.pos) || !!yaVisto;              // cambio de cámara: el personaje aparece de golpe
  if(pos && pos!==G.pos){
    st.className="pos-"+pos; G.pos=pos; drawBG(pos);
    st.classList.remove("pan"); void st.offsetWidth; st.classList.add("pan");
  }
  // fuera del juzgado (sin mueble delante) el personaje sale más cerca, como en Phoenix: llena la pantalla y el borde de abajo
  // corta el cuerpo (los dibujos llegan solo a la cintura; sin esto se veía el corte flotando en medio del lugar)
  st.classList.toggle("cerca", !!G.pos && !DESKIMG[G.pos] && !["negro","rayos","sala"].includes(G.pos));
  CERCA=st.classList.contains("cerca") ? "cerca"          // usa los dibujos de cerca (assets/cerca, herramientas/cerca.py)
      : ["defensa","fiscalia","estrado","locutorio"].includes(G.pos) ? "juicio" : "";   // juzgado nuevo: personajes grandes como en Phoenix (assets/juicio)
  vidaVisible();
  const sp=$("sprite");
  if(who===undefined)return;
  if(PAN_POS[G.pos]!==undefined){if(who===null)courtOccupants.delete(G.pos);else courtOccupants.set(G.pos,{who,mood:mood||"normal",pose:pose||""});}
  if(who===null){drawSprite(null);return;}
  drawSprite(who,mood,pose);
  sp.dataset.who=who;                                   // Justo tiene su propio encuadre (para que el brazo al apuntar salga completo)
  sp.classList.toggle("flip", G.pos==="fiscalia" && who!=="fiscal");   // Penna ya viene dibujado mirando a la izquierda
}
/* La vida (los cinco «!») solo se ve en el juicio; fuera (sala de espera, investigación) solo durante un Silencio */
function vidaVisible(){const fuera=G.pos==="negro"||((G.inv||$("stage").classList.contains("cerca"))&&!G.silencio);
  const h=$("health"),state=fuera?"out":"in";if(h.dataset.life===state)return;
  const before=h.dataset.life;h.dataset.life=state;h.classList.remove("entra","hudLifeOut");
  if(fuera){if(before==="in"){h.style.visibility="";h.classList.add("hudLifeOut");}else h.style.visibility="hidden";}
  else{h.style.visibility="";void h.offsetWidth;h.classList.add("entra");}}   // la vida entra deslizándose desde la derecha
function anim(name){
  const clip=cur&&ACTA.getClip(cur.who,"action:"+name);
  if(name==="hit"&&cur?.who==="ines"&&clip&&ACTA.justoDamageAt&&Number.isFinite(clip.loops)){
    const actor=cur,epoch=textEpoch,sp=$("sprite");sp.classList.remove("slam","jump","jumpL","tremble");actor.slamHold=false;actor.damageHold=false;
    let impacted=false;
    playActaClip(actor.who,clip,frame=>{
      if(cur!==actor||epoch!==textEpoch)return;
      if(frame.event==="damageImpact"&&!impacted){impacted=true;marcaRitmo("impacto daño");SFX.hit();shake();flash();}
      if(frame.damageIndex===6){actor.damageHold=true;actor.damageSince=gameTime.now();}
    });return;
  }
  if(name==="slam"&&cur?.who==="ines"&&ritmoNDS&&clip&&Number.isFinite(clip.loops)){
    const actor=cur,epoch=textEpoch,sp=$("sprite");
    sp.classList.remove("slam","jump","jumpL","tremble");
    marcaRitmo("golpe");
    let impacted=false;actor.slamHold=false;actor.damageHold=false;
    playActaClip(cur.who,clip,(frame)=>{
      if(frame.event!=="slamImpact"||impacted||cur!==actor||epoch!==textEpoch)return;
      impacted=true;actor.slamHold=true;marcaRitmo("impacto");SFX.slam();shake();muestraEvPend();
      if(MUS_TRAS_GOLPE){gameTime.clearTimeout(musGolpeTimer);musGolpeTimer=gameTime.setTimeout(()=>{if(cur===actor&&epoch===textEpoch)sueltaMusica();},Math.max(0,GOLPE_MUS_MS-ndsFrames(ACTA.justoSlamImpactTick)));}
    });
    return;
  }
  if(clip&&Number.isFinite(clip.loops)&&!(name==="slam"&&cur?.who==="ines"&&!ritmoNDS)){if(name==="slam")muestraEvPend();playActaClip(cur.who,clip);return;}
  const sp=$("sprite"), st=$("stage");
  sp.classList.remove("slam","jump","jumpL","tremble"); void sp.offsetWidth;
  if(name==="slam"){marcaRitmo("golpe");sp.classList.add("slam");
    const actor=cur;const impact=()=>{if(cur!==actor)return;marcaRitmo("impacto");SFX.slam();shake();muestraEvPend();};
    if(ritmoNDS)gameTime.setTimeout(impact,120);else impact();
    if(MUS_TRAS_GOLPE){gameTime.clearTimeout(musGolpeTimer);musGolpeTimer=gameTime.setTimeout(sueltaMusica,GOLPE_MUS_MS);}
  }
  if(name==="hit"){ sp.classList.add(G.pos==="fiscalia"?"jumpL":"jump"); SFX.hit(); shake(); flash(); }
  if(name==="jump"){ sp.classList.add("jump"); SFX.hit(); }
  if(name==="tremble"){ sp.classList.add("tremble"); shake(0,600); }
}
/* Temblor como en la consola: la imagen salta a una posición al azar cada dos cuadros (no un vaivén parejo).
   fuerza 0 = suave (1 píxel), 1 = normal (3), 2 = fuerte (7); ms = cuánto dura */
let shakeT=null;
function shake(fuerza=1, ms=400){ const g=$("stage"), a=[1,3,7][fuerza]??3, px=100/256; gameTime.clearInterval(shakeT);
  const t0=gameTime.now(), r=()=>(Math.random()<.5?-1:1)*Math.floor(Math.random()*(a+1))*px;
  // Begin on the impact frame, then preserve the existing two-frame cadence.
  const paint=()=>{g.style.translate=r()+"cqw "+r()+"cqw";};
  paint();ACTA.avTrace?.visual("shake start",{strength:fuerza});
  shakeT=gameTime.setInterval(()=>{ if(gameTime.now()-t0>=ms){ gameTime.clearInterval(shakeT); g.style.translate=""; return; }
    paint(); },33); }
function flash(red){ const f=$("flash"); f.className=""; void f.offsetWidth; f.className="on"+(red?" red":""); }

/* texto con efecto máquina de escribir */
/* Códigos dentro de una línea (como en la DS, la escena cambia mientras se escribe):
   [r]…[/r] rojo · [p] pausa · [m=emoción] cambia la cara · [a=slam|hit|tremble] animación · [s] temblor · [f] destello */
const CODE_RE=/\[(\/?r|p(?:=\d+)?|v=\d+|blip=[01]|bgm=[\w]+|ev=[\w:-]+|evside=(?:auto|left|right)|s|f|m=[\w:]+|a=\w+)\]/g;
function plainText(t){ return t.replace(CODE_RE,""); }
function parseText(t){
  const out=[]; let cls=""; let i=0;
  while(i<t.length){
    if(t.startsWith("[r]",i)){ cls="r"; i+=3; continue; }
    if(t.startsWith("[/r]",i)){ cls=""; i+=4; continue; }
    const m=/^\[(p(?:=\d+)?|v=\d+|blip=[01]|bgm=[\w]+|ev=[\w:-]+|evside=(?:auto|left|right)|s|f|m=[\w:]+|a=\w+)\]/.exec(t.slice(i,i+48));
    if(m){ out.push({ctl:m[1]}); i+=m[0].length; continue; }
    out.push({ch:t[i],cls}); i++;
  }
  return out;
}
/* Si una frase no cabe en los tres renglones del cuadro (letra al tamaño real de la DS), se parte en dos cuadros:
   se corta en el último punto (o «!», «?», «…») que deje caber la primera parte; si no hay, en una coma; si no, en un espacio.
   El jugador toca para ver la continuación, como en la DS. */
function cabe(el,t){ el.textContent=plainText(t); return !(el.clientHeight>0 && el.scrollHeight>el.clientHeight+1); }
function partirFrase(el,t){
  if(cabe(el,t)) return null;
  for(const re of [/[.!?…»)]\s+/g, /[,:;]\s+/g, /\s+/g]){
    let mejor=-1, m; re.lastIndex=0;
    while((m=re.exec(t))){ const corte=m.index+m[0].length; if(corte<t.length && cabe(el,t.slice(0,corte))) mejor=corte; }
    if(mejor>0){
      let a=t.slice(0,mejor).replace(/\s+$/,""), b=t.slice(mejor);
      if(a.lastIndexOf("[r]")>a.lastIndexOf("[/r]")){ a+="[/r]"; b="[r]"+b; }   // un rojo que sigue en el cuadro siguiente
      return [a,b];
    }
  }
  return null;
}
function typeText(t,style,voice,done,continuation){
  const initial=continuation?.vel??(Number.isFinite(typeText.vel)&&typeText.vel>0?typeText.vel:T.letra);
  cancelarTexto();const epoch=textEpoch;
  const el=$("text");el.className=style||"";el.innerHTML="";el.style.fontSize="";
  let vel=initial,finished=false,moving=false,paused=false,due=gameTime.now(),remaining=0;
  let voiceEnabled=continuation?.voiceEnabled??true,voiceCounter=continuation?.voiceCounter??0;
  const partes=partirFrase(el,t);
  if(partes){t=partes[0];const fin=done;done=()=>{$("next").classList.add("on");typeText.pending=()=>{typeText.pending=null;typeText.vel=vel;typeText(partes[1],style,voice,fin,{vel,voiceEnabled,voiceCounter});};};}
  const all=parseText(t),chars=all.filter(c=>!c.ctl);el.innerHTML="";
  let i=0,span=null,spanCls=null;typing=true;$("next").classList.remove("on");
  const ctlAt={};let k=0;all.forEach(c=>{if(c.ctl)(ctlAt[k]=ctlAt[k]||[]).push(c.ctl);else k++;});
  const mouth=v=>{moving=!!v&&canTalk;setSpeech(moving&&!paused);};
  const runCtl=(c,quiet)=>{
    if(c==="s"){if(!quiet)shake();}
    else if(c==="f"){if(!quiet)flash();}
    else if(c.startsWith("v=")){if(ritmoNDS)vel=ndsFrames(ACTA.ndsScript.textProfile.speed(Math.min(255,Number(c.slice(2)))));}
    else if(c.startsWith("blip=")){if(ritmoNDS)voiceEnabled=c.slice(5)==="1";}
    else if(c.startsWith("bgm=")&&ritmoNDS){const key=c.slice(4);if(key==="stop")music(null,true);else if(MUSIC_GAME[key]||TRACKS[key]||TRACK_ALIAS[key])music(key,true);}
    else if(c.startsWith("ev=")||c.startsWith("evside="))evidenceCue(c);
    else if(c.startsWith("m=")&&cur){let v=c.slice(2);if(v.startsWith("np:")){v=v.slice(3);cur.pose="";cur.slamHold=false;}cur.damageHold=false;cur.mood=v;spriteClock.reset(gameTime.now());spriteClock.speak(moving&&!paused&&canTalk,gameTime.now());renderSprite();}
    else if(c.startsWith("a=")&&!quiet)anim(c.slice(2));
  };
  const finish=()=>{
    if(finished||epoch!==textEpoch)return;finished=true;marcaRitmo("fin de texto");
    gameTime.clearTimeout(tTimer);typeText.pause=null;typeText.resume=null;mouth(false);
    Object.keys(ctlAt).forEach(n=>{if(+n>=i)ctlAt[n].slice(ctlAt[n].cursor||0).forEach(c=>{if(c.startsWith("m=")||c.startsWith("v=")||c.startsWith("blip=")||c.startsWith("bgm=")||c.startsWith("ev=")||c.startsWith("evside="))runCtl(c,true);});});
    if(EV_PEND)muestraEvPend();
    i=chars.length+1;el.innerHTML=chars.map(c=>c.cls?'<span class="r">'+esc(c.ch)+'</span>':esc(c.ch)).join("");typing=false;renderSprite();done&&done();
  };
  typeText.finish=finish;
  const scheduleText=(ms,rebase=false)=>{const now=gameTime.now();due=(rebase?now:Math.max(now-gameTime.step,due))+ms;remaining=Math.max(0,due-now);tTimer=gameTime.setTimeout(step,remaining);};
  typeText.pause=()=>{if(finished||paused||epoch!==textEpoch)return;paused=true;remaining=Math.max(0,due-gameTime.now());gameTime.clearTimeout(tTimer);setSpeech(false);};
  typeText.resume=()=>{if(finished||!paused||epoch!==textEpoch)return;paused=false;setSpeech(moving&&canTalk);scheduleText(remaining,true);};
  const step=()=>{if(finished||paused||epoch!==textEpoch)return;
   for(let burst=0;burst<256;burst++){let pausa=0;
    const controls=ctlAt[i];
    if(controls){while((controls.cursor||0)<controls.length){
      const index=controls.cursor||0,x=controls[index];controls.cursor=index+1;
      if(x==="p")pausa=T.pausa;
      else if(x.startsWith("p=")){if(ritmoNDS)pausa=ndsFrames(Math.min(600,Number(x.slice(2))));}
      else runCtl(x);
      if(pausa)break;
    }}
    if(pausa){mouth(false);scheduleText(pausa);return;}
    if(i>=chars.length){finish();return;}
    const c=chars[i];if(!span||spanCls!==c.cls){span=document.createElement("span");if(c.cls)span.className=c.cls;spanCls=c.cls;el.appendChild(span);}span.textContent+=c.ch;
    if(i===0)marcaRitmo("primer carácter");
    let sound=c.ch!==" "&&i%2===0;
    if(ritmoNDS&&voice!=="type"){
      const pulse=ACTA.ndsScript.textProfile.voice(voiceCounter,Math.round(vel/gameTime.step),{blank:!c.ch.trim(),enabled:voiceEnabled});
      voiceCounter=pulse.counter;sound=pulse.play;
    }
    if(sound){marcaRitmo("blip solicitado");voice==="type"?SFX.type():SFX.blip(voice);}
    if(vel>0&&!moving&&canTalk&&c.ch.trim()&&!/[.,!?…]/.test(c.ch)){mouth(true);}
    i++;const nx=chars[i]?.ch,pv=chars[i-2]?.ch;
    const d=ritmoNDS&&(dialogoLiteral||vel===0)?vel:c.ch==="…"||(c.ch==="."&&pv==="."&&nx!==".")?T.suspensivos:c.ch==="."&&nx==="."?vel:".!?".includes(c.ch)&&(nx===" "||nx===undefined)?T.punto:c.ch===","?T.coma:vel;
    if(d>Math.max(vel,100))mouth(false);
    if(vel===0&&ritmoNDS){mouth(false);continue;}
    scheduleText(d);return;
   }
   // Bound synchronous zero-speed batches; keep long lines responsive.
   scheduleText(gameTime.step,true);
  };
  step();
}
function esc(s){ return s.replace(/&/g,"&amp;").replace(/</g,"&lt;"); }

/* una línea de diálogo */
/* ---------- Pruebas en pantalla ---------- */
let evBoxId=null,evSideMode="auto",evAcquire=false;
function evPic(it){ return EVIMG[it.id]?`<img src="${EVIMG[it.id]}">`:(it.icon||miniFace(it.who)||""); }
// Evidencia dirigida por guion. No caduca por número de frases.
function setEvSide(side){
  if(["auto","left","right"].includes(side))evSideMode=side;
  const left=evSideMode==="left"||(evSideMode==="auto"&&G.pos==="fiscalia"),b=$("evbox");
  b.classList.toggle("L",left);b.classList.toggle("R",!left);
}
function showEvBox(id,side,updated=false){
  const it=EVIDENCE.find(x=>x.id===id)||PROFILES.find(x=>x.id===id);if(!it)return false;
  const b=$("evbox");setEvSide(side);
  if(evBoxId!==id){
    b.classList.remove("evWide","evUpdated","evSwap");
    const visual=document.createElement("div");visual.className="evVisual";visual.innerHTML=evPic(it);
    const label=document.createElement("div");label.className="evName";label.textContent=it.name||"";
    b.replaceChildren(visual,label);
    const img=visual.querySelector("img");
    if(img){const size=()=>{if(b.contains(img))b.classList.toggle("evWide",img.naturalWidth>img.naturalHeight*1.25);};img.addEventListener("load",size,{once:true});if(img.complete)size();}
    void b.offsetWidth;b.classList.add("evSwap");
  }
  if(updated)b.classList.add("evUpdated");
  evBoxId=id;b.classList.add("on");return true;
}
function hideEvBox(){evBoxId=null;evSideMode="auto";$("evbox").classList.remove("on","evSwap","evWide","evUpdated","acquiring");}
function hideEv(){$("evpanel").classList.remove("on");hideEvBox();}
function resetEvidenceHUD(){evAcquire=false;resetEvidenceDuck();}
function tickEv(l){if(l.evHide===true)endEvidenceScene();setEvSide(l.evSide);}
function evidenceCue(c){
  if(c==="ev=off"){endEvidenceScene();return;}
  if(c.startsWith("evside=")){setEvSide(c.slice(7));return;}
  if(c.startsWith("ev=")){const [id,side]=c.slice(3).split(":");if(showEvBox(id,side))EV_PEND=null;}
}
function endEvidenceScene(){EV_PEND=null;hideEvBox();}
function evidenceBoundary(st){if(st.cmd&&st.cmd!=="music"&&st.cmd!=="cine")endEvidenceScene();if(st.evHide)endEvidenceScene();}
function evBeat(it,by,done){
  if(recordPhase!=="closed"||evAcquire)return;
  if(!EVIDENCE.some(x=>x.id===it.id))EVIDENCE.push(it);
  hideEvBox();showEvBox(it.id,"auto");$("evbox").classList.add("acquiring");
  recordSelection.pruebas=it.id;
  $("name").textContent="";canTalk=false;mode="dialog";waiting=null;busy=false;renderControls();
  openRecord("pruebas",null,{id:it.id,done});
  duckEvidenceMusic();SFX.ding();
  typeText.vel=T.letra;typeText("«"+it.name+"» se agregó al expediente.","narr","type",()=>{ if(mode==="dialog") $("next").classList.add("on"); });
}
function say(l, done){
  cancelarTexto();
  if(l.cmd&&CMD[l.cmd]){evidenceBoundary(l);return CMD[l.cmd](l,done);}        // un comando simple dentro de una lista de líneas (ej. negro)
  $("box").classList.toggle("mudo", l.pos==="cine" && !l.text && !!l.auto);   // toma muda de una cinemática: sin cuadro de texto
  if(l.evidence && EVX[l.evidence] && !EVIDENCE.find(e=>e.id===l.evidence)){
    const d0=done, it=EVX[l.evidence], by=l.who?CHARS[l.who].name:""; done=()=>evBeat(it,by,d0);
  }
  const go=()=>{
    const ch=l.who?CHARS[l.who]:null;
    const enInv0 = G.inv && X && X.inv;
    const pos0=l.pos || (enInv0 ? invBg() : (ch?ch.pos:G.pos));
    if(!go.panned && PAN_MS && PAN_POS[pos0]!==undefined && PAN_POS[G.pos]!==undefined && pos0!==G.pos
       && (l.pan || l.bubble || l.anim==="slam" || l.anim==="hit") && l.pan!==false){
      go.panned=1;busy=true;
      const actor=l.sale?null:(l.phone||l.voz)?cur:(l.who?{who:l.who,mood:l.mood||"normal",pose:l.pose||""}:null);
      return swipe(pos0,actor,completed=>{go.panComplete=completed;busy=false;go();});
    }
    // El indicador se actualiza junto con el estado del HUD, no con cada frase.
    const tras = !!l.bubble || TRAS_BURBUJA; TRAS_BURBUJA=false; CAJA_ESPERA=tras;   // venimos de un ¡Protesto!: el cuadro sigue escondido hasta el golpe
    $("box").style.visibility = (tras || (l.pos==="cine" && !l.text)) ? "hidden" : "";   // toma muda de la cinemática: sin cuadro de texto
    const enInv = G.inv && X && X.inv;                   // en la investigación todos hablan en el lugar donde está Justo
    const pos=l.pos || (enInv ? invBg() : (ch?ch.pos:G.pos));
    const prevWho=cur&&cur.who, prevPos=G.pos;
    const yo = (enInv && l.who==="ines" && !l.pos) || l.phone || l.voz;   // voz:true = se oye a alguien que no está en escena (sin 📞)   // a Justo no se le ve en la investigación; por teléfono, tampoco a quien llama
    const yaVisto = l.who && vistos.has(l.who);
    setScene(pos, l.sale ? null : yo ? undefined : (l.who?l.who:(l.pos?null:undefined)), l.mood, l.pose, yaVisto);   // sale:true = la escena queda vacía (alguien se fue)
    if(l.who && !yo) vistos.add(l.who);
    const entra = l.who && !yo && l.who!==prevWho && pos===prevPos && !yaVisto;   // aparece alguien por primera vez en este lugar
    { const sg=$("stage");                                  // zoom:true = primer plano que se acerca de golpe (sigue si la línea anterior también era zoom)
      if(l.zoom){ if(!sg.classList.contains("zoomIn")){ void sg.offsetWidth; sg.classList.add("zoomIn"); flash(); shake(); } }
      else sg.classList.remove("zoomIn"); }
    sueltaMusica();
    const ponMusica=()=>{ if(l.music!==undefined) music(l.music, !!(l.bubble || l.cut)); else if(l.autoMusic) musicaAuto(l.autoMusic); };   // la música de la objeción entra en la segunda frase
    const golpe = l.anim==="slam" || /\[a=slam\]/.test(l.text||"");
    if(golpe && l.music!==null && (l.music!==undefined || l.autoMusic)) MUS_TRAS_GOLPE=ponMusica;   // si Justo golpea la mesa, la música entra después del golpe
    else ponMusica();
    $("sprite").classList.remove("tremble");                // el tiriteo dura solo la frase que lo pide (si no, quedaba pegado a todos)
    const golpeTarde = tras && (l.anim==="slam" || /^(\[p\]|\[m=[^\]]*\])*\[a=slam\]/.test(l.text||""));   // tras la burbuja, el golpe en la mesa espera su momento
    if(golpeTarde && l.anim!=="slam") l=Object.assign({},l,{text:l.text.replace("[a=slam]","")});
    const slamNDS=esperaGolpeNDS(l);
    tickEv(l);if(l.show||l.read)EV_PEND=null;
    if(l.anim && !golpeTarde){if(slamNDS){CAJA_ESPERA=true;$("box").style.visibility="hidden";}anim(l.anim);}
    if(l.sacudon){ flash(); SFX.hit(); shake(1,350); }       // el testigo recibe la contradicción: destello y sacudón (como en la DS)
    if(!tras&&!golpe)muestraEvPend();
    if(l.damage) takeDamage();
    if(l.confetti) confetti();
    if(l.sfx && SFX[l.sfx]) SFX[l.sfx]();                   // sonido puntual: sfx:"badum", etc.
    if(l.read){ G.notes[l.read[0]]=l.read[1]; SFX.realize(); showEvBox(l.read[0],l.evSide,true); }
    if(l.desc) G.notes["desc:"+l.desc[0]]=l.desc[1];          // cambia el texto de la ficha (ej. la foto ya leída)
    if(l.show){showEvBox(l.show,l.evSide);EV_PEND=null;}                          // muestra una prueba que ya está en el expediente
    if(l.flag) [].concat(l.flag).forEach(f=>G.flags[f]=1);                       // marca: algo ya pasó
    if(l.meet && !G.met[l.meet]){ G.met[l.meet]=1; const pr=PROFILES.find(p=>p.id===l.meet); if(pr) toast("Perfil agregado: "+pr.name); }
    $("name").textContent = ch && !l.titulo ? (l.phone?"📞 ":"")+(l.name||ch.name) : "";   // name:"???" = todavía no sabemos quién es
    const think = plainText(l.text).startsWith("("); canTalk = !!l.who && !yo && !(think && l.who==="ines") && !l.titulo;   // solo Justo piensa en silencio; los demás entre paréntesis susurran y mueven la boca
    const style = l.titulo ? "titulo" : l.cross ? "cross" : think ? "think" : !l.who ? "narr" : "";
    mode="dialog"; renderControls();
    waiting=done;
    blipWho=l.who;
    const reveal = l.sfx==="badum" || l.sfx==="drama" || (pos==="rayos" && !l.zoom);   // con zoom (Cornered Variation) habla a velocidad normal
    typeText.vel = typeof l.speed==="number" ? l.speed : l.speed==="rapido" ? T.rapido : l.speed==="nervioso" ? T.nervioso : l.speed==="drama" ? T.drama
      : reveal ? T.drama : ["sweat","worried","panic","nervous"].includes(l.mood) ? T.nervioso : ritmoNDS&&(["defensa","fiscalia","estrado","juez"].includes(pos)||X?.tag==="Contrainterrogatorio") ? NDS_LETTER_MS : T.letra;
    if(slamNDS && l.speed===undefined)typeText.vel=NDS_LETTER_MS;
    const lineEpoch=textEpoch;
    const start=()=>{
      if(lineEpoch!==textEpoch)return;
      if(seqOn&&Number.isFinite(seqUntil)){busy=true;gameTime.setTimeout(start,16);return;}
      busy=false;typeText(l.text, style, ch?ch.voice:(l.who===null?700:700), ()=>{if(mode==="dialog")$("next").classList.add("on");
      if(l.auto)gameTime.setTimeout(()=>{if(mode==="dialog"&&waiting===done&&!busy&&!typing)advance();},l.auto);});
    };   // auto:ms = pasa sola, sin tocar
    const anima=Math.max(0, seqUntil-gameTime.now());          // el texto espera a que termine la animación (apuntar, lentes...)
    if(tras&&ritmoNDS&&l.ndsPress&&l.bubble==="momento"&&!golpeTarde){
      // Pressure state ends after the existing 30-frame camera pan. Restore
      // the box directly or slide it in; no inherited objection-only 450ms gap.
      $("text").textContent="";busy=true;
      const ready=()=>{if(lineEpoch!==textEpoch)return;CAJA_ESPERA=false;marcaRitmo("cuadro visible");busy=false;start();};
      const revealBox=()=>{if(lineEpoch!==textEpoch)return;muestraEvPend();$("box").style.visibility="";
       if(l.pressBox==="direct")ready();else subeCuadro(ready);};
      const delay=Math.max(0,seqUntil-gameTime.now())+(l.wait||0);
      if(delay>0)gameTime.setTimeout(revealBox,delay);else revealBox();
      return;
    }
    if(tras){                                               // ritmo de la DS tras ¡Protesto!: pose quieta → ¡golpe! + prueba en la esquina → sube el cuadro → habla
      $("text").textContent=""; busy=true;
      gameTime.setTimeout(()=>{ if(lineEpoch!==textEpoch)return;if(golpeTarde)anim("slam");else muestraEvPend();
        if(slamNDS&&golpeTarde){CAJA_ESPERA=true;$("box").style.visibility="hidden";const showAfterSlam=()=>{if(lineEpoch!==textEpoch)return;if(seqOn){gameTime.setTimeout(showAfterSlam,16);return;}CAJA_ESPERA=false;$("box").style.visibility="";marcaRitmo("cuadro visible");busy=false;start();};waitNdsSlam(showAfterSlam);}
        else gameTime.setTimeout(()=>{if(lineEpoch!==textEpoch)return; CAJA_ESPERA=false; $("box").style.visibility="";marcaRitmo("cuadro visible"); if(ritmoNDS)subeCuadro(()=>{if(lineEpoch!==textEpoch)return;busy=false;start();});else{subeCuadro();gameTime.setTimeout(()=>{if(lineEpoch!==textEpoch)return;busy=false;start();},220);} }, golpeTarde?T.trasGolpe:0);
      }, Math.max(ritmoNDS&&l.ndsPresent?ndsFrames(ACTA.ndsScript.interruptionProfile.presentAfterCamera):T.trasBurbuja, anima));
      return; }
    const camara = pos!==prevPos && prevPos!=="negro" && ["defensa","fiscalia","estrado","juez"].includes(pos);
    const espera=Math.max(entra?ENTRADA_MS+T.trasAparecer:0, anima, slamNDS?NDS_SLAM_MS:l.anim?T.anim:0, camara?(go.panComplete?0:ritmoNDS&&go.panned?ndsFrames(30)/2:T.camara):0, reveal?T.revelacion:0)+(l.wait||0);
    if(espera>0){ $("text").textContent="";busy=true;const showAfterWait=()=>{if(lineEpoch!==textEpoch)return;if((slamNDS||(l.who==="ines"&&l.anim==="hit"))&&seqOn){gameTime.setTimeout(showAfterWait,16);return;}if(slamNDS){CAJA_ESPERA=false;$("box").style.visibility="";marcaRitmo("cuadro visible");}busy=false;start();};if(slamNDS&&Math.abs(espera-NDS_SLAM_MS)<1e-6)waitNdsSlam(showAfterWait);else gameTime.setTimeout(showAfterWait,espera); } else start();
  };
  const R=REACT[l.who], rk=R && (l.pose && R["pose:"+l.pose] ? "pose:"+l.pose : (R[l.mood||"normal"] ? (l.mood||"normal") : null));
  if(rk && !(plainText(l.text).startsWith("(") && l.who==="ines")){
    const pre=/^\[(m|a)=/.test(l.text)?"":"[p]";
    l=Object.assign({},l,{text:pre+"[m="+(rk.startsWith("pose:")?"np:":"")+R[rk]+"]"+l.text});
  }
  if(l.bubble) showBubble(l.bubble, go, l.who,false,!!l.ndsPress,!!l.ndsPresent); else go();
}
/* Barrido rápido de cámara (como en la DS cuando alguien interrumpe). PAN_MS=0 lo apaga: todo vuelve a ser corte directo. */
const PAN_MS=260,PAN_POS={defensa:0,estrado:1,fiscalia:2},COURT_ORDER=["defensa","estrado","fiscalia"];
// Barrido autónomo con los recursos de ACTA. Cada encuadre conserva sus coordenadas originales.
const courtOccupants=new Map(),CAM_SCALE=2,CAM_WIDTH=256,CAM_HEIGHT=192,CAM_JOIN=24;
let cameraLegacy=/(?:^|[?&])camara=anterior(?:&|$)/.test(location.search),cameraCancel=null;
function cancelCamera(){if(cameraCancel)cameraCancel();cameraCancel=null;}
function cameraRoute(from,to){
  const a=PAN_POS[from],b=PAN_POS[to];if(a===undefined||b===undefined||a===b)return null;
  const lo=Math.min(a,b),hi=Math.max(a,b),stride=CAM_WIDTH+CAM_JOIN;
  return {positions:COURT_ORDER.slice(lo,hi+1),start:(a-lo)*stride,end:(b-lo)*stride,frames:ACTA.ndsScript.profile.cameraFrames};
}
function cameraX(route,frame){
  const t=Math.max(0,Math.min(1,frame/route.frames));
  // Posición entera por actualización; suave aceleración/frenado sin filtro de desenfoque.
  const p=t*t*(3-2*t);return Math.round(route.start+(route.end-route.start)*p);
}
function cameraCanvas(w=CAM_WIDTH,h=CAM_HEIGHT){
  const c=document.createElement("canvas");c.width=w*CAM_SCALE;c.height=h*CAM_SCALE;return c;
}
function cameraContext(c){const g=c.getContext("2d");g.setTransform(CAM_SCALE,0,0,CAM_SCALE,0,0);g.imageSmoothingEnabled=!!HD;return g;}
function cameraActorLeft(pos,who,key){
  const large=key.includes("|cerca|juicio|");
  if(large){if(who==="ines")return pos==="defensa"?128:pos==="fiscalia"?184:156;return pos==="defensa"?100:pos==="fiscalia"?156:128;}
  if(who==="ines")return pos==="defensa"?128:256*.664;
  if(who==="fiscal")return pos==="fiscalia"?128:256*.422;
  return pos==="defensa"?256*.4:pos==="fiscalia"?256*.6:128;
}
function cameraSnapshot(){
  const c=cameraCanvas(),g=cameraContext(c),stage=$("stage").getBoundingClientRect(),spr=$("spr").getBoundingClientRect();
  g.drawImage($("bg"),0,0,256,192);
  if(cur&&stage.width&&stage.height){
    const x=(spr.left-stage.left)*256/stage.width,y=(spr.top-stage.top)*192/stage.height,w=spr.width*256/stage.width,h=spr.height*192/stage.height;
    g.save();if($("sprite").classList.contains("flip")){g.translate(x+w,y);g.scale(-1,1);g.drawImage($("spr"),0,0,w,h);}else g.drawImage($("spr"),x,y,w,h);g.restore();
  }
  g.drawImage($("desk"),0,0,256,192);return c;
}
function cameraFrame(actor){
  if(!actor?.who)return Promise.resolve(null);
  if(actor.who==="ines"&&actor.pose==="point"&&!actor.slamHold&&ACTA.justoPointReady?.()){
    const c=document.createElement("canvas");c.width=256;c.height=192;
    const f=ACTA.justoPointIdle[0];ACTA.drawJustoPointNDS(c.getContext("2d"),ACTA.justoPointImage(f),f,"juicio");
    return Promise.resolve({data:c,key:"ines|cerca|juicio|point-v3"});
  }
  return new Promise((resolve,reject)=>{
    const old=CERCA;CERCA="juicio";
    try{getFrame(actor.who,actor.mood||"normal",actor.pose||"",0,0,(data,key)=>resolve({data,key}));}
    catch(err){reject(err);}finally{CERCA=old;}
  });
}
async function cameraPanel(pos,actor){
  const bi=scnImg("bg",pos),di=scnImg("desk",pos);
  if(!bi?.complete||!bi.naturalWidth||!di?.complete||!di.naturalWidth)throw Error("Fondo de cámara no preparado");
  const portrait=await cameraFrame(actor),c=cameraCanvas(),g=cameraContext(c);
  g.drawImage(bi,0,0,256,192);
  if(portrait){
    let im=portrait.data;if(im instanceof ImageData){const tmp=document.createElement("canvas");tmp.width=im.width;tmp.height=im.height;tmp.getContext("2d").putImageData(im,0,0);im=tmp;}
    const x=cameraActorLeft(pos,actor.who,portrait.key)-128;
    g.save();if(pos==="fiscalia"&&actor.who!=="fiscal"){g.translate(x+256,0);g.scale(-1,1);g.drawImage(im,0,0,256,192);}else g.drawImage(im,x,0,256,192);g.restore();
  }
  g.drawImage(di,0,0,256,192);return c;
}
function cameraStrip(panels){
  const stride=CAM_WIDTH+CAM_JOIN,w=panels.length*stride-CAM_JOIN,strip=cameraCanvas(w),g=cameraContext(strip);
  panels.forEach((p,i)=>{const x=i*stride;g.drawImage(p,x,0,CAM_WIDTH,CAM_HEIGHT);
    if(i===0)return;
    // Solo se interpola la junta entre perspectivas; nunca se disuelve una pantalla entera.
    const prev=panels[i-1],edge=x-CAM_JOIN;
    g.save();for(let n=0;n<CAM_JOIN;n++){
      g.globalAlpha=1;g.drawImage(prev,prev.width-CAM_SCALE,0,CAM_SCALE,prev.height,edge+n,0,1,CAM_HEIGHT);
      g.globalAlpha=(n+1)/(CAM_JOIN+1);g.drawImage(p,0,0,CAM_SCALE,p.height,edge+n,0,1,CAM_HEIGHT);
    }g.restore();
  });return strip;
}
function swipe(pos,actor,done){
  cancelCamera();const from=G.pos,route=cameraRoute(from,pos);if(!route){done(false);return;}
  const stage=$("stage"),top=$("topS");
  if(cameraLegacy||!ritmoNDS){
    const derecha=route.end>route.start,cls=derecha?"swR":"swL",half=ritmoNDS?ndsFrames(30)/2:PAN_MS/2;
    let first=null,last=null;stage.style.setProperty("--pan-half",half+"ms");
    stage.classList.remove("swR","swL","swInR","swInL");void stage.offsetWidth;stage.classList.add(cls);SFX.whoosh?.();
    cameraCancel=()=>{gameTime.clearTimeout(first);gameTime.clearTimeout(last);stage.classList.remove("swR","swL","swInR","swInL");};
    first=gameTime.setTimeout(()=>{stage.classList.remove(cls);done(false);stage.classList.add(derecha?"swInR":"swInL");last=gameTime.setTimeout(()=>{stage.classList.remove("swInR","swInL");cameraCancel=null;},half);},half);return;
  }
  let live=true,raf=null,timeout=null,view=null;
  const cleanup=()=>{live=false;gameTime.clearTimeout(timeout);if(raf!==null)gameTime.cancelAnimationFrame(raf);view?.remove();top.classList.remove("cameraMoving");cameraCancel=null;};
  cameraCancel=cleanup;
  const finish=(ok)=>{if(!live)return;cleanup();done(ok);};
  // Si falta un recurso se conserva el corte normal; no queda bloqueado el diálogo.
  timeout=gameTime.setTimeout(()=>finish(false),400);
  let snapshot;try{snapshot=cameraSnapshot();}catch(_){finish(false);return;}
  const oldActor=cur?{...cur}:null;if(oldActor)courtOccupants.set(from,oldActor);
  Promise.all(route.positions.map(p=>p===from?Promise.resolve(snapshot):cameraPanel(p,p===pos?actor:courtOccupants.get(p)))).then(panels=>{
    if(!live)return;gameTime.clearTimeout(timeout);const strip=cameraStrip(panels);view=cameraCanvas();view.id="cameraPan";const g=cameraContext(view);
    top.appendChild(view);top.classList.add("cameraMoving");
    const paint=frame=>{const x=cameraX(route,frame);g.drawImage(strip,x*CAM_SCALE,0,CAM_WIDTH*CAM_SCALE,CAM_HEIGHT*CAM_SCALE,0,0,CAM_WIDTH,CAM_HEIGHT);};
    let frame=0;paint(0);marcaRitmo("camara inicio");SFX.whoosh?.();
    const step=()=>{if(!live)return;frame++;paint(frame);
      if(frame>=route.frames){marcaRitmo("camara fin");finish(true);return;}
      raf=gameTime.requestAnimationFrame(step);
    };raf=gameTime.requestAnimationFrame(step);
  }).catch(()=>finish(false));
}
/* La escena se oscurece (fin de un testimonio, silencio dramático) */
function dim(done){ const d=$("dim"); d.classList.add("on"); gameTime.setTimeout(()=>{ d.classList.remove("on"); done(); }, 700); }
function play(lines,done){let i=0;const nx=()=>{if(i>=lines.length){endEvidenceScene();done&&done();return;}say(lines[i++],nx);};nx();}
function advance(){
  if(busy||recordPhase!=="closed")return;
  if(typing){ typeText.finish(); return; }
  if(typeText.pending){ typeText.pending(); return; }          // la frase sigue en el cuadro siguiente
  if(mode==="dialog" && waiting){ const w=waiting; waiting=null; w(); }
}
let interruptionController=null,boxSlide=null;
function cancelInterruption(){
 interruptionController?.cancel();interruptionController=null;
 boxSlide?.cancel();boxSlide=null;
 if(subeCuadro.timer)gameTime.clearTimeout(subeCuadro.timer);
 const bx=$("box");bx.classList.remove("sube");bx.style.translate="";$("bubble").style.display="none";
}
function showBubble(kind, then, who, solo,pressure=false,presentation=false){
 cancelInterruption();resetCrossHUD();$("botS").dataset.hud="transition";$("tag").textContent="";busy=true;
 const b=$("bubble"),bx=$("box");
 const controller=ACTA.ndsScript.createInterruption(gameTime,{
  trace:phase=>marcaRitmo("interruption "+phase),
  show:()=>{marcaRitmo("burbuja visible");b.innerHTML=bubbleSVG(kind);b.style.display="flex";
   if(who==="ines"&&kind!=="momento"&&curTrack&&!MUSICA_TENSA.includes(curTrack)){const t=curTrack;music(null,true);MUS_VUELVE=t;}
   if(!(who==="ines"&&vozJusto(kind)))kind==="momento"?SFX.hold():SFX.objection();
   if(ritmoNDS&&((pressure&&kind==="momento")||presentation))flash();
   shake(2,650);bx.style.visibility="hidden";CAJA_ESPERA=true;
  },
  hide:()=>{b.style.display="none";marcaRitmo("burbuja oculta");if(!solo)TRAS_BURBUJA=true;else if(!ritmoNDS){CAJA_ESPERA=false;bx.style.visibility="";subeCuadro();}},
  pulse:()=>flash(),
  cancel:()=>{b.style.display="none";}
 });
 interruptionController=controller;
 controller.start(kind,()=>{if(interruptionController!==controller)return;interruptionController=null;
  const finish=()=>{busy=false;then();};
  if(solo&&ritmoNDS){CAJA_ESPERA=false;bx.style.visibility="";subeCuadro(finish);}
  else finish();
 },{pressure:ritmoNDS&&pressure&&kind==="momento",presentation:ritmoNDS&&presentation,legacy:!ritmoNDS});
}
/* tras un «¡Protesto!» que cortó la música: si al volver al testimonio o a la pregunta nadie puso otra canción, vuelve la de antes */
function vuelveMusica(){ sueltaMusica(); if(MUS_VUELVE && !curTrack) music(MUS_VUELVE); MUS_VUELVE=null; }
/* música que espera el golpe en la mesa de Justo (anim:"slam" o [a=slam]); si el golpe no llegó (texto saltado), entra igual en la frase siguiente */
let MUS_TRAS_GOLPE=null,musGolpeTimer=null; const GOLPE_MUS_MS=380;
/* tras una burbuja, la línea siguiente arranca con el cuadro escondido; la prueba presentada espera el golpe en la mesa */
let CAJA_ESPERA=false,TRAS_BURBUJA=false,EV_PEND=null;
function muestraEvPend(){if(EV_PEND){const id=EV_PEND;EV_PEND=null;showEvBox(id);}}
/* contradicción acertada: la primera reacción del testigo lleva destello y sacudón */
function sacudeTestigo(lines){ let hecho=false;
  return (lines||[]).map(l=>{ if(hecho || !l || l.cmd || !l.who || l.who==="ines" || l.who==="jueza" || l.who===FISCAL || l.voz || l.phone || l.anim) return l;
    hecho=true; return Object.assign({},l,{sacudon:true}); }); }
function sueltaMusica(){ gameTime.clearTimeout(musGolpeTimer);musGolpeTimer=null;if(MUS_TRAS_GOLPE){const f=MUS_TRAS_GOLPE;MUS_TRAS_GOLPE=null;f();} }
/* voz grabada de Justo para la burbuja: «¡Protesto!» o «¡Un momento!»; si falla, vuelve el sonido de siempre */
function vozJusto(kind){
  const f = typeof SFX_FILES!=="undefined" && SFX_FILES[kind==="momento"?"justoHold":(kind==="tomaya"||kind==="mire")?"justoTake":"justoObj"];
  if(!f || muted) return !!f;
  playPreparedEffect(f,1,()=>kind==="momento"?SFX.hold():SFX.objection());return true;
}
/* el cuadro de texto entra deslizándose desde abajo (como en la consola tras una objeción) */
function subeCuadro(done=()=>{}){
 const bx=$("box");gameTime.clearTimeout(subeCuadro.timer);bx.classList.remove("sube");boxSlide?.cancel();boxSlide=null;bx.style.translate="";
 if(!ritmoNDS){void bx.offsetWidth;bx.classList.add("sube");subeCuadro.timer=gameTime.setTimeout(()=>{bx.classList.remove("sube");done();},300);return;}
 marcaRitmo("cuadro slide start");
 boxSlide=ACTA.ndsScript.slideTextbox(gameTime,pixels=>{bx.style.translate="0 "+pixels*100/256+"cqw";},()=>{boxSlide=null;bx.style.translate="";marcaRitmo("cuadro slide end");done();});
}
/* letrero de lugar: fecha/hora y lugar escritos letra por letra (también al llegar a un lugar nuevo en la investigación) */
function locCard(text, done){
  const o=$("loc"), d=o.querySelector("div"); o.style.display="flex"; d.textContent="";
  $("name").textContent=""; $("text").textContent=""; mode="loc"; renderControls();
  let i=0; busy=true;
  const snd = (typeof LOCALMUS!=="undefined" && LOCALMUS.sfx_lugar) ? new Audio(LOCALMUS.sfx_lugar) : null;   // tecleo elegido por el jugador
  if(snd){ snd.muted=muted; snd.volume=.9; snd.play().catch(()=>{}); }
  const t=gameTime.setInterval(()=>{ d.textContent=text.slice(0,++i); if(!snd && text[i-1]!==" "&&text[i-1]!=="\n") SFX.type();
    if(i>=text.length){ gameTime.clearInterval(t); if(snd) snd.pause(); gameTime.setTimeout(()=>{ busy=false; o.style.display="none"; done(); },1400); } },60);
}
function confetti(){                // confeti volando sobre la escena
  let c=$("confe"); if(!c){ c=document.createElement("div"); c.id="confe"; $("stage").appendChild(c); }
  c.innerHTML="";
  for(let i=0;i<90;i++){ const d=document.createElement("div"); d.className="conf";
    d.style.left=Math.random()*100+"%"; d.style.background=["#f2c14e","#6dff8e","#ff6b5a","#6cc6ff","#fff"][i%5];
    d.style.animationDelay=(Math.random()*1.6)+"s"; c.appendChild(d); }
  gameTime.clearTimeout(confetti.t); confetti.t=gameTime.setTimeout(()=>{ c.innerHTML=""; },5000);
}
function takeDamage(){
  G.health=Math.max(0,G.health-1); if(G.health<=0 && G.inv) G.health=1;
  marcaRitmo("presentation penalty");   // en la investigación no se pierde el caso
  SFX.damage(); flash(true); shake(2,450); drawHealth(true);
}

/* ejecutor del guion */
/* ---------- Guardado (queda en este navegador) ---------- */
let SAVEKEY="actacero_caso1_v1"; let savePc=0, toastT=null;
function toast(t){ const e=$("toast"); e.textContent=t; e.style.display="block"; gameTime.clearTimeout(toastT); toastT=gameTime.setTimeout(()=>e.style.display="none",1600); }
function saveGame(manual){
  try{ localStorage.setItem(SAVEKEY, JSON.stringify({pc:savePc,health:G.health,notes:G.notes,nocap:G.nocap,ev:EVIDENCE.slice(EV0).map(e=>e.id),music:curTrack,flags:G.flags,met:G.met,inv:G.inv}));
       if(manual) toast("Partida guardada"); return true; }
  catch(e){ if(manual) toast("No se pudo guardar aquí"); return false; }
}
function loadSave(){ try{ const v=JSON.parse(localStorage.getItem(SAVEKEY)||"null"); return (v&&Number.isInteger(v.pc)&&v.pc>=0&&v.pc<SCRIPT.length&&Number.isInteger(v.health)&&v.health>=1&&v.health<=MAXH&&Array.isArray(v.ev))?v:null; }catch(e){ return null; } }
function clearSave(){ try{ localStorage.removeItem(SAVEKEY); }catch(e){} }
function continueGame(){
  const sv=loadSave(); resetGame(); if(!sv){ run(); return; }
  G.health=sv.health; G.notes=sv.notes||{}; G.nocap=!!sv.nocap; G.flags=sv.flags||{}; G.met=sv.met||{}; G.inv=sv.inv||null;
  new Set(sv.ev||[]).forEach(id=>{ if(EVX[id]&&!EVIDENCE.some(e=>e.id===id)) EVIDENCE.push(EVX[id]); });
  drawHealth(); pc=sv.pc; checkpoint=sv.pc; music(sv.music||null); run();
}
function run(){
  if(G.health<=0){ gameOver(); return; }
  savePc=pc; if(pc>0) saveGame(false);
  const st=SCRIPT[pc++];if(!st){endEvidenceScene();return;}
  if(st.cmd){evidenceBoundary(st);CMD[st.cmd](st,run);}else say(st,run);
}
/* Mazo de la jueza: primer plano del mazo golpeando la base, tres veces (dibujo vectorial, 256×192) */
const GAVEL_SVG=`<svg viewBox="0 0 256 192" preserveAspectRatio="xMidYMid slice"><defs>
  <radialGradient id="gvBg" cx="50%" cy="55%" r="70%"><stop offset="0" stop-color="#6a2418"/><stop offset=".6" stop-color="#3a120c"/><stop offset="1" stop-color="#1c0806"/></radialGradient>
  <linearGradient id="gvWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8823e"/><stop offset=".35" stop-color="#9a5a26"/><stop offset="1" stop-color="#5a2e12"/></linearGradient>
  <linearGradient id="gvHead" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d89a52"/><stop offset=".3" stop-color="#a8642c"/><stop offset=".75" stop-color="#6e3a16"/><stop offset="1" stop-color="#4a2410"/></linearGradient>
  <linearGradient id="gvGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".4" stop-color="#e8b840"/><stop offset="1" stop-color="#8a5a10"/></linearGradient>
  <linearGradient id="gvTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b87038"/><stop offset="1" stop-color="#8a4c20"/></linearGradient></defs>
  <rect width="256" height="192" fill="url(#gvBg)"/>
  <g opacity=".22" stroke="#000" stroke-width="2">${[16,48,80,112,144,176,208,240].map(x=>`<line x1="${x}" y1="0" x2="${x}" y2="192"/>`).join("")}</g>
  <ellipse cx="128" cy="176" rx="84" ry="10" fill="#000" opacity=".45"/>
  <path d="M66 150 v16 a62 12 0 0 0 124 0 v-16 z" fill="url(#gvWood)"/>
  <ellipse cx="128" cy="150" rx="62" ry="12" fill="url(#gvTop)"/>
  <ellipse cx="128" cy="150" rx="48" ry="8.5" fill="none" stroke="#6a3612" stroke-width="1.2" opacity=".7"/>
  <path d="M70 158 a58 9 0 0 0 116 0" fill="none" stroke="#e0a060" stroke-width="1" opacity=".5"/>
  <g class="gvBurst" stroke="#fff6c8" stroke-width="3" stroke-linecap="round">
    <line x1="60" y1="140" x2="40" y2="128"/><line x1="64" y1="130" x2="52" y2="108"/><line x1="196" y1="140" x2="216" y2="128"/><line x1="192" y1="130" x2="204" y2="108"/><line x1="128" y1="98" x2="128" y2="80"/></g>
  <g class="gvHam">
    <rect x="140" y="115" width="104" height="11" rx="5" fill="url(#gvHead)" stroke="#3a1a08" stroke-width="1.5"/>
    <rect x="232" y="113.5" width="14" height="14" rx="6" fill="url(#gvHead)" stroke="#3a1a08" stroke-width="1.5"/>
    <rect x="142" y="117" width="100" height="2.5" rx="1" fill="#f0b878" opacity=".6"/>
    <rect x="88" y="100" width="64" height="42" rx="9" fill="url(#gvHead)" stroke="#3a1a08" stroke-width="2"/>
    <rect x="82" y="102" width="10" height="38" rx="4" fill="url(#gvHead)" stroke="#3a1a08" stroke-width="2"/>
    <rect x="148" y="102" width="10" height="38" rx="4" fill="url(#gvHead)" stroke="#3a1a08" stroke-width="2"/>
    <rect x="94" y="99" width="7" height="44" fill="url(#gvGold)" stroke="#5a3a08" stroke-width="1"/>
    <rect x="139" y="99" width="7" height="44" fill="url(#gvGold)" stroke="#5a3a08" stroke-width="1"/>
    <rect x="104" y="104" width="32" height="5" rx="2" fill="#f4c890" opacity=".55"/></g></svg>`;
const CINE={tok:0, gris:false};
/* Director: acciones del motor existente, no un segundo renderizador. */
const directorActor=who=>who==="justo"?"ines":who;
const directorWho=n=>{const who=directorActor(n.who);if(who!=null&&!CHARS[who])throw Error("Personaje desconocido: "+n.who);return who;};
const directorPos=n=>{if(typeof n.pos!=="string"||!n.pos)throw Error("Falta posición");};
// Authoring adapter: local sound IDs are assigned per sequence, never Capcom IDs.
function compileNdsEffects(steps){
 if(!Array.isArray(steps)||steps.length>512)throw Error("Secuencia NDS inválida");
 const words=[],sounds=[];
 const frames=n=>{if(!Number.isInteger(n)||n<0||n>65535)throw Error("Fotogramas inválidos");return n;};
 for(const st of steps){
  if(!st||typeof st!=="object")throw Error("Paso NDS inválido");
  switch(st.op){
   case "waitFrames":words.push(0x0c,frames(st.frames));break;
   case "sound":{
    if(!Object.prototype.hasOwnProperty.call(SFX,st.name)||typeof SFX[st.name]!=="function")throw Error("Sonido desconocido: "+st.name);
    let id=sounds.indexOf(st.name);if(id<0){id=sounds.length;sounds.push(st.name);}words.push(0x06,id,0);break;
   }
   case "shake":if(![0,1,2].includes(st.strength))throw Error("Fuerza inválida");words.push(0x27,frames(st.frames),st.strength);break;
   case "textbox":if(typeof st.visible!=="boolean")throw Error("Visibilidad inválida");words.push(0x1c,st.visible?0:1);break;
   default:throw Error("Acción NDS no disponible en el motor: "+st.op);
  }
 }
 return {bytes:ACTA.ndsScript.encode(words),sounds};
}
const sceneDirector=ACTA.createSceneDirector(gameTime,{
 ndsEffects:{validate(n){compileNdsEffects(n.steps);},run(n,ctx,done){
  const p=compileNdsEffects(n.steps),box=$("box"),old=box.style.visibility;let touched=false;
  ctx.defer(status=>{if(status!=="completed"&&touched)box.style.visibility=old;});
  const handle=ACTA.ndsScript.run(gameTime,p.bytes,{
   sound:id=>SFX[p.sounds[id]](),shake:(frames,strength)=>shake(strength,frames*gameTime.step),
   textbox:visible=>{touched=true;box.style.visibility=visible?"":"hidden";},
   trace:i=>ACTA.avTrace?.mark("nds instruction",{opcode:i.opcode,offset:i.offset})
  },r=>{if(!ctx.live()||r.status==="cancelled")return;done(r.status==="error"?r.error:undefined);});
  ctx.defer(()=>handle.cancel());
 }},

 sound:{parallel:true,validate(n){if(!Object.prototype.hasOwnProperty.call(SFX,n.name)||typeof SFX[n.name]!=="function")throw Error("Sonido desconocido: "+n.name);},run(n,ctx,done){SFX[n.name]();done();}},
 shake:{parallel:true,validate(n){if(n.strength!==undefined&&![0,1,2].includes(n.strength))throw Error("Fuerza inválida");if(n.ms!==undefined&&(!Number.isFinite(n.ms)||n.ms<0))throw Error("Duración inválida");},run(n,ctx,done){shake(n.strength??1,n.ms??400);done();}},
 flash:{parallel:true,run(n,ctx,done){flash(n.red);done();}},
 music:{parallel:true,validate(n){if(n.track!==null&&typeof n.track!=="string")throw Error("Pista inválida");},run(n,ctx,done){music(n.track,!!n.cut);done();}},
 scene:{validate(n){directorPos(n);directorWho(n);},run(n,ctx,done){setScene(n.pos,directorWho(n),n.mood,n.pose,true);done();}},
 camera:{validate(n){directorPos(n);directorWho(n);},run(n,ctx,done){const who=directorWho(n),actor=who?{who,mood:n.mood||"normal",pose:n.pose||""}:null;swipe(n.pos,actor,()=>{if(!ctx.live())return;setScene(n.pos,who,n.mood,n.pose,true);done();});}},
 animate:{validate(n){if(typeof n.name!=="string"||!n.name)throw Error("Animación inválida");if(n.who!==undefined)directorWho(n);},run(n,ctx,done){if(n.who!==undefined&&cur?.who!==directorWho(n))return done(Error("El personaje de la animación no está en escena"));anim(n.name);done();}},
 waitAnimation:{run(n,ctx,done){const deadline=ctx.frame()+(n.timeoutFrames??600);const poll=()=>{if(!seqOn)return done();if(ctx.frame()>=deadline)return done(Error("Animación agotó el tiempo"));ctx.afterFrames(1,poll);};poll();},validate(n){if(n.timeoutFrames!==undefined&&(!Number.isInteger(n.timeoutFrames)||n.timeoutFrames<1))throw Error("Tiempo inválido");}},
 objection:{validate(n){directorWho(n);if(typeof n.kind!=="string"||!n.kind)throw Error("Objeción inválida");},run(n,ctx,done){showBubble(n.kind,()=>{if(!ctx.live())return;busy=true;mode="loc";done();},directorWho(n),true);ctx.defer(status=>{if(status!=="completed")cancelInterruption();});}},
 dialogue:{validate(n){if(!n.line||typeof n.line.text!=="string"||n.line.cmd)throw Error("Diálogo inválido");directorWho(n.line);},run(n,ctx,done){const line={...n.line,who:directorWho(n.line)};say(line,()=>{if(!ctx.live())return;busy=true;mode="loc";done();});}},
 evidence:{validate(n){if(typeof n.id!=="string"||!n.id)throw Error("Prueba inválida");},run(n,ctx,done){if(!showEvBox(n.id,n.side))return done(Error("Prueba no disponible: "+n.id));done();}},
 gavelOpen:{run(n,ctx,done){const o=$("gavel");o.style.display="flex";o.innerHTML=GAVEL_SVG;$("name").textContent="";$("text").textContent="";ctx.defer(()=>{o.style.display="none";});done();}}
},({event,id,frame,...data})=>ACTA.avTrace?.mark("director "+event,{directorId:id,directorFrame:frame,...data}));
ACTA.sceneDirector=sceneDirector;
// Flush after the tick jobs, so impact audio/shake finish before a waiter continues.
const directorEvents=[];
gameTime.onTick(()=>{for(const e of directorEvents.splice(0)){if(sceneDirector.stats().id===e.id)sceneDirector.emit(e.evento);}});
// ACTA-authored gavel: preserves the existing quantized 14/32/50/78 timing.
const gavelSequence=()=>[
 {op:"gavelOpen"},
 {op:"ndsEffects",steps:[
  {op:"waitFrames",frames:14},{op:"sound",name:"knock"},
  {op:"waitFrames",frames:18},{op:"sound",name:"knock"},
  {op:"waitFrames",frames:18},{op:"sound",name:"knock"},
  {op:"waitFrames",frames:28}
 ]}
];
function runDirectedScene(steps,done){
 const fail=e=>{console.error("ACTA director:",e);toast("Error en secuencia: "+e.message);};
 // Validate before changing any visible state.
 try{sceneDirector.validate(steps);}catch(e){fail(e);done();return;}
 if(sceneDirector.stats().running){fail(Error("Secuencia ya activa"));return;}
 busy=true;mode="loc";renderControls();
 sceneDirector.run(steps,result=>{
  if(result.status==="cancelled"||result.status==="error"){
   gameTime.clearScope("scene");cancelCamera();cancelarTexto();stopSeq();waiting=null;
   $("bubble").style.display="none";$("box").style.visibility="";$("stage").style.translate="";
   $("sprite").classList.remove("slam","jump","jumpL","tremble");
   if(result.status==="error")fail(result.error);
  }
  busy=false;if(result.status!=="cancelled")done();
 });
}
const CMD = {
  sequence(st,done){runDirectedScene(st.steps,done);},
  ndsEffects(st,done){runDirectedScene([{op:"ndsEffects",steps:st.steps}],done);},
  music(st,done){ music(st.track); done(); },
  location(st,done){
    const d=$("dim"); busy=true; d.style.transition="opacity "+(T.lugar/2)+"ms"; d.classList.add("negro");
    gameTime.setTimeout(()=>{ setScene(st.pos||G.pos, null); d.classList.remove("negro"); gameTime.setTimeout(()=>{ busy=false; d.style.transition=""; locCard(st.text, done); }, T.lugar/2); }, T.lugar/2);
  },
  gavel(st,done){runDirectedScene(gavelSequence(),done);},
  cross(st,done){
    checkpoint=pc-1;
    const def=CROSS[st.ref];
    X={def, list:def.statements.filter(s=>!s.hidden), idx:0, hinted:false, done, tag:"Testimonio"};
    logoCard("assets/hud/titulo-testimonio.png", def.title, ()=>{
      music(def.music||"interrogatorio");                          // el testimonio ya suena con su propia canción
      const W=def.who||"testigo";                                  // como en la DS: primero el título en naranja dentro del cuadro
      play([{who:W,titulo:true,text:"- "+def.title+" -"}].concat(X.list.map(s=>({who:W,mood:s.mood,pose:s.pose,text:s.text,speed:s.speed??(ritmoNDS?ndsFrames(CROSS_PACING.letterFrames):undefined)}))), ()=>{
        const enter=()=>{
         X.tag="Contrainterrogatorio";
         logoCard("assets/hud/titulo-contra.png", def.title, ()=>{
          const begin=()=>{music(def.music||"interrogatorio");play(def.tutorial||[],()=>showStatement("entry"));};
          if(!ritmoNDS)return begin();
          const owner=X;busy=true;CAJA_ESPERA=true;mode="loc";renderControls();marcaRitmo("cross entry hold");
          gameTime.setTimeout(()=>{if(X!==owner)return;busy=false;CAJA_ESPERA=false;begin();},ndsFrames(CROSS_PACING.entryHold));
         }, true);
        };
        if(ritmoNDS)crossTransition(CROSS_PACING.entryOut,CROSS_PACING.entryIn,()=>{},enter);else dim(enter);
      });
    });
  },
  choice(st,done){
    checkpoint=pc-1; if(st.who==="jueza") musicaAuto("logica");          // la jueza pide deducir: suena «Lógica»
    const ask=()=>say({who:st.who,mood:st.mood,pose:st.pose,pos:st.pos,text:st.text}, ()=>{
      mode="choice"; $("next").classList.remove("on");
      const owner={choice:st}; X=owner;
      const route=ACTA.ndsFlow.input(st.options,()=>X===owner&&mode==="choice"&&!busy,o=>{ if(o.then) play(o.then,done); else if(o.ok){ if(st.pickMusic!==undefined) music(st.pickMusic); play(st.ok||[],done); } else if(o.pierde){ SFX.whoops(); play(o.w||[], perder); } else { SFX.whoops(); play(o.w||[],ask); } });
      owner.pick=i=>route.pick(i);   // pierde:true = respuesta final equivocada: se pierde el juicio
      renderControls();
    });
    ask();
  },
  present(st,done){
    checkpoint=pc-1;
    say({who:st.who,mood:st.mood,pos:st.pos,text:st.text}, ()=>{
      mode="present"; renderControls();
      $("next").classList.remove("on");
      X={prompt:st, done};
      openRecord(st.tab, st.prompt);
    });
  },
  direct(st,done){
    checkpoint=pc-1;
    const def=DIRECT[st.ref];
    X={dir:def, qi:0, done, tag:"Interrogatorio"};
    logoCard("assets/hud/titulo-interrogatorio.png", def.title, ()=>{
      music(def.music||"interrogatorio");
      play(def.tutorial||[], showQuestion);
    }, true);
  },
  /* Cinemática: imagen a pantalla completa + texto (sin imagen: pantalla negra). Opciones (todas en coordenadas 256×192):
     pan:{ms, desde:0, hasta:1} = imagen más alta que la pantalla: la cámara la recorre de arriba (0) hacia abajo (1);
     anims:[{src, n, x, y, w, h, ms, loop, delay}] = tiras de cuadros lado a lado dibujadas encima (chorro, taza que rueda...);
     parpadeo:true = tubo fluorescente que titila; gris:true = recuerdo (blanco y negro, viñeta y grano);
     who/mood = alguien habla sobre la imagen (no se le ve; ej. Justo en la reconstrucción); recuerdo:false = sin el sonido de recuerdo;
     auto:ms = la frase pasa sola. El cuadro se sigue animando hasta que cambie la escena o empiece otra cinemática.
     Para imágenes quietas (Caso 3): camara:{ms, de:[escala,cx,cy], a:[escala,cx,cy]} = la cámara se acerca o recorre la imagen
     (cx, cy de 0 a 1 = punto que queda al centro); niebla:true = niebla azul que corre por el suelo; haz:x = el foco de luz
     de arriba titila (x de 0 a 1); cortina:"baja" = la imagen nueva cae sobre la anterior (telón), "sube" = la anterior sube y
     deja ver la nueva. Todo eso avanza a saltos, como stop motion (paso:ms, 125 por defecto). cuadros:[img,…] = versiones completas
     de la misma imagen que se turnan (cuadroMs, por defecto 250; cuadrosUna:true = se queda en la última). Si la imagen es la misma que la frase anterior, la animación sigue sin cortarse (y hereda camara/niebla/haz). */
  cine(st,done){
    const tok=CINE.tok=(CINE.tok||0)+1;
    /* Si una imagen no llega (celular con mala señal: en un iPhone quedó esperando para siempre), a los 4 s se pide de nuevo
       y a los 9 s se sigue sin ella: la cinemática nunca deja el juego trabado. */
    const carga=src=>new Promise(r=>{ if(!src) return r(null); let listo=false; const fin=v=>{ if(!listo){ listo=true; r(v); } };
      const im=new Image(); im.onload=()=>fin(im);
      im.onerror=()=>{ if(im.src.includes("/assets/hd/")) im.src=src; else fin(null); }; im.src=hdSrc(src);
      setTimeout(()=>{ if(listo) return; const im2=new Image(); im2.onload=()=>fin(im2); im2.onerror=()=>{}; im2.src=src+(src.includes("?")?"&":"?")+"r="+Date.now(); }, 4000);
      setTimeout(()=>fin(null), 9000); });
    const nAn=(st.anims||[]).length;
    Promise.all([carga(st.img)].concat((st.anims||[]).map(a=>carga(a.src)),(st.cuadros||[]).map(carga))).then(([im,...rs])=>{
      const sp=rs.slice(0,nAn), cq=rs.slice(nAn).filter(Boolean);
      if(tok!==CINE.tok) return;
      const entra=G.pos!=="cine";
      const misma=!entra && st.img && st.img===CINE.img;                  // misma imagen: la animación sigue
      if(misma){ ["niebla","haz"].forEach(k=>{ if(st[k]===undefined) st=Object.assign({},st,{[k]:CINE.st[k]}); });
        if(st.camara===undefined) st=Object.assign({},st,{camara:CINE.st.camara}); }
      const prev=entra?null:CINE.im, cort=st.cortina&&prev?st.cortina:null;
      CINE.img=st.img; CINE.im=im; CINE.st=st;
      if(entra && !st.sfx && st.recuerdo!==false) SFX.flashback();          // al entrar a una cinemática: sonido de recuerdo
      if(st.gris && (entra || !CINE.gris)) flash();                                               // entrar al recuerdo: destello blanco
      CINE.gris=!!st.gris;
      G.pos="cine"; $("stage").className="pos-cine"; drawSprite(null); $("health").style.visibility="hidden";
      $("desk").getContext("2d").clearRect(0,0,256,192);
      const ahora=gameTime.now(), t0=misma&&!(st.camara&&st.camara!==CINE.camT)?CINE.t0:ahora; CINE.t0=t0; if(st.camara) CINE.camT=st.camara;
      const H=im?256*im.height/im.width:192, P=st.pan, Cm=st.camara, mueve=!!(P||st.anims||st.parpadeo||st.gris||Cm||st.niebla||st.haz!=null||cort||cq.length);
      const suave=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2, PASO=st.paso||125;   // stop motion: lo que se mueve avanza a saltos (8 por segundo)
      const salto=v=>Math.floor(v/PASO)*PASO;
      const dibuja=(c,img,t)=>{ t=salto(t);
        if(cq.length && img===im){ const f=Math.floor(t/(st.cuadroMs||250)); img=cq[st.cuadrosUna?Math.min(f,cq.length-1):f%cq.length]; }   // cuadros completos que se turnan
        if(!Cm){ c.drawImage(img,0,0,256,192); return; }       // cámara sobre imagen 4:3
        const k=suave(Math.min(1,t/(Cm.ms||4000))), d=Cm.de||[1,.5,.5], a=Cm.a||d, z=d[0]+(a[0]-d[0])*k,
          cx=d[1]+(a[1]-d[1])*k, cy=d[2]+(a[2]-d[2])*k, w=256*z, h=192*z;
        const x=Math.min(0,Math.max(256-w,128-cx*w)), y=Math.min(0,Math.max(192-h,96-cy*h)); c.drawImage(img,x,y,w,h); };
      const pinta=now=>{
        if(tok!==CINE.tok || G.pos!=="cine") return;
        const t=now-t0, c=bgRes("cine"); c.filter=st.gris?"grayscale(1) contrast(1.15) brightness(.95)":"none";
        R(c,0,0,256,192,"#000");
        if(im && !P && H<=193){ dibuja(c,im,t);
          if(cort){ const k=suave(Math.min(1,salto(t)/(st.cortinaMs||(cort==="baja"?650:1300))));   // telón: cae la nueva o sube la anterior
            const borde=cort==="baja"?192*k:192*(1-k);                                   // borde inferior del telón
            c.save(); c.beginPath(); c.rect(0,borde,256,192); c.clip();
            if(cort==="baja") c.drawImage(prev,0,0,256,192); else dibuja(c,im,t); c.restore();
            if(cort==="sube"){ c.save(); c.beginPath(); c.rect(0,0,256,borde); c.clip(); c.drawImage(prev,0,0,256,192); c.restore(); }
            if(k<1){ const g=c.createLinearGradient(0,borde,0,borde+8); g.addColorStop(0,"rgba(0,0,0,.55)"); g.addColorStop(1,"rgba(0,0,0,0)");
              c.fillStyle=g; c.fillRect(0,borde,256,8); } } }
        else if(im){ let y=0;
          if(H>192){ const d=P?P.desde??0:0, h=P?P.hasta??1:0, k=P?Math.min(1,t/(P.ms||1400)):0, e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
            y=-(H-192)*(d+(h-d)*e); }
          c.drawImage(im,0,y,256,H); }
        const telonMs=st.cortinaMs||(cort==="baja"?650:1300);
        (st.anims||[]).forEach((a,i)=>{ const s=sp[i]; if(!s || (cort && t<telonMs)) return; const ta=t-(a.delay||0); if(ta<0) return;   // con telón: las tiras esperan a que termine
          const n=a.n||4; let f=Math.floor(ta/(a.ms||150)); f=a.loop?f%n:Math.min(f,n-1); const fw=s.width/n;
          c.drawImage(s,f*fw,0,fw,s.height,a.x,a.y,a.w,a.h); });
        c.filter="none";
        if(st.haz!=null){ const T=salto(now)/1000, al=.07+.04*Math.sin(T*2.3)+.03*Math.sin(T*7.1), hx=256*st.haz;   // el foco de arriba respira
          const g=c.createLinearGradient(0,0,0,150); g.addColorStop(0,"rgba(150,190,255,"+al+")"); g.addColorStop(1,"rgba(150,190,255,0)");
          c.fillStyle=g; c.beginPath(); c.moveTo(hx-22,0); c.lineTo(hx+22,0); c.lineTo(hx+70,150); c.lineTo(hx-70,150); c.fill(); }
        if(st.niebla){ const T=salto(now)/1000;                                     // niebla que corre por el suelo, en dos capas
          for(let i=0;i<9;i++){ const v=i%2?7:-5, x=((i*61+T*v*(1+i%3))%420+420)%420-82, y=132+(i*23)%52+4*Math.sin(T*.7+i), r=46+(i*17)%30;
            const g=c.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,"rgba(185,205,255,.20)"); g.addColorStop(1,"rgba(185,205,255,0)");
            c.fillStyle=g; c.fillRect(x-r,y-r,2*r,2*r); } }
        if(st.parpadeo){ const z=Math.floor(t/90); if((z*7919)%23<3) R(c,0,0,256,192,"rgba(0,0,0,.45)"); else if((z*104729)%31<2) R(c,0,0,256,192,"rgba(0,0,0,.25)"); }
        if(st.gris){ const g=c.createRadialGradient(128,96,60,128,96,170); g.addColorStop(0,"rgba(0,0,0,0)"); g.addColorStop(1,"rgba(0,0,0,.6)");
          c.fillStyle=g; c.fillRect(0,0,256,192);
          for(let i=0;i<140;i++){ c.fillStyle=Math.random()<.5?"rgba(255,255,255,.10)":"rgba(0,0,0,.14)"; c.fillRect(Math.random()*256,Math.random()*192,1,1); } }
        if(mueve) gameTime.requestAnimationFrame(pinta);
      };
      pinta(t0);
      if(st.flash) flash(); if(st.shake) shake(st.shake===true?1:st.shake); if(st.sfx&&SFX[st.sfx]) SFX[st.sfx]();
      say({who:st.who||null, mood:st.mood, voz:!!st.who, pos:"cine", text:st.text||"", auto:st.auto, wait:st.wait, speed:st.speed, show:st.show,evHide:st.evHide,evSide:st.evSide,music:st.music}, done);
    });
  },
  negro(st,done){                                       // fundido a negro y vuelta (ej.: llamar a un testigo)
    const d=$("dim"), ms=st.ms||700; busy=true; d.style.transition="opacity "+(ms/2)+"ms"; d.classList.add("negro");
    $("name").textContent=""; $("text").textContent=""; mode="loc"; renderControls();
    gameTime.setTimeout(()=>{ if(st.pos){ vistos.clear(); G.salaTestigo=st.testigo||null; setScene(st.pos,null); } d.classList.remove("negro");
      const bx=$("box"); if(st.pos==="sala"){ bx.style.visibility="hidden"; SFX.murmullo(); }   // el público murmura (el mazo lo calla)          // la vista general se ve limpia, sin cuadro de texto
      gameTime.setTimeout(()=>{ busy=false; d.style.transition=""; bx.style.visibility=""; done(); }, ms/2+(st.hold||0)); }, ms/2);   // hold = se queda mirando la escena antes de seguir
  },
  card(st,done){ vistos.clear(); titleCard(st.t1||"", st.t2||"", done); },     // tarjeta «Día N — Investigación»
  breakdown(st,done){
    if(!st.keepMusic) music(null); busy=true; mode="loc"; renderControls();
    const W=st.who||"testigo";
    if(st.frames){                                        // colapso dibujado cuadro a cuadro (frames, ms por cuadro, cae = cuadro donde se desploma)
      const ms=st.ms||170, sp=$("sprite"); setScene("estrado",W,st.frames[0]); $("name").textContent=""; $("text").textContent="";
      SFX.breakdown(); shake(2,600); flash();
      // dur:[ms por cuadro] (opcional) · golpes:[cuadros con golpe seco] · tiembla:[desde,hasta] (cuadros con tiriteo)
      const t0=[]; let acc=0; st.frames.forEach((m,i)=>{ t0.push(acc); acc+=(st.dur&&st.dur[i])||ms; });
      const tb=st.tiembla||[4,(st.cae||10)-1];
      st.frames.forEach((m,i)=>gameTime.setTimeout(()=>{ drawSprite(W,m);
        if(!st.golpes && (i===2||i===6)) { shake(); SFX.hit(); }
        if(i===tb[0]) sp.classList.add("tremble");
        if(i===tb[1]+1) sp.classList.remove("tremble");
        if(i===(st.cae||10)){ sp.classList.remove("tremble"); SFX.thud(); shake(2,500); flash(); }
        else if(st.golpes && st.golpes.includes(i)){ SFX.thud(); shake(i===st.golpes[st.golpes.length-1]?0:1,300); }
      }, t0[i]));
      gameTime.setTimeout(()=>{ sp.classList.remove("tremble"); busy=false; done(); }, acc+700);
      return;
    }
    setScene("estrado",W,"break");
    $("name").textContent=""; $("text").textContent="";
    const sp=$("sprite"); sp.classList.add("tremble"); SFX.breakdown();
    if(st.seq) st.seq.forEach((m,i)=>gameTime.setTimeout(()=>drawSprite(W,m), Math.round(i*1250/st.seq.length)));   // colapso animado
    const cap=$("cap");
    if(W==="testigo"){ cap.innerHTML=CAP_SVG; cap.style.display="block"; cap.style.animation="none"; void cap.offsetWidth; cap.style.animation=""; G.nocap=true; }
    let n=0; const iv=gameTime.setInterval(()=>{ shake(); flash(n%2); if(++n>5) gameTime.clearInterval(iv); },200);
    gameTime.setTimeout(()=>{ sp.classList.remove("tremble"); sp.classList.add("fall"); SFX.thud(); },1300);
    gameTime.setTimeout(()=>{ cap.style.display="none"; flash(); setScene("negro",null); sp.classList.remove("fall"); },2500);
    gameTime.setTimeout(()=>{ busy=false; done(); },3100);
  },
  verdict(st,done){ verdict(st.text, st.good, ()=>{ mode="dialog"; waiting=()=>{ verdict.clear(); done(); }; $("next").classList.add("on"); }); },
  end(){ clearSave(); mode="end"; renderControls(); },
  /* Zoom: primer plano de golpe sobre rayos, con la música que entra en ese instante. Sin texto ni toque: dura `ms`.
     {cmd:"zoom", who:"ines", mood, pose, music:"variacion", ms:1500} */
  zoom(st,done){
    busy=true; mode="loc"; renderControls(); $("name").textContent=""; $("text").textContent="";
    if(st.music!==undefined) music(st.music);
    setScene("rayos", st.who||"ines", st.mood||"serious", st.pose, true);
    const sg=$("stage"); sg.classList.remove("zoomIn"); void sg.offsetWidth; sg.classList.add("zoomIn");
    $("topS").classList.add("carta");
    SFX.slam&&SFX.slam(); flash(); shake();
    gameTime.setTimeout(()=>{ sg.classList.remove("zoomIn"); $("topS").classList.remove("carta"); busy=false; done(); }, st.ms||1500);
  },
  /* Reacciones: se ve a cada personaje, uno tras otro, sin texto (no se salta). {cmd:"reacciones", list:[["jueza","shock"],...], ms:700} */
  reacciones(st,done){
    busy=true; mode="loc"; renderControls(); $("name").textContent=""; $("text").textContent="";
    let i=0; const sig=()=>{ if(i>=st.list.length){ busy=false; return done(); }
      const [w,m,pose]=st.list[i++]; vistos.add(w); setScene(CHARS[w].pos, w, m, pose, true); gameTime.setTimeout(sig, st.ms||700); };
    sig();
  },
  /* Ordenar letras (foto a contraluz): {cmd:"ordenar", palabra:"LEONEL", extra:"RAM", molde:"{} y yo, 2002", ayuda, wrong:[líneas]}.
     Arriba se ve el reverso con lo que se va armando; abajo, las letras desordenadas. Fallar no castiga: se borra y se repite. */
  ordenar(st,done){
    const prevX=X, o=$("verPrueba"); let usadas=[];
    const bolsa=(st.palabra+(st.extra||"")).split("");                 // letras de la palabra + letras de relleno, mezcladas al azar
    let letras; do{ letras=bolsa.slice().sort(()=>Math.random()-.5); }while(letras.join("").includes(st.palabra.slice(0,3)));
    const cerrar=()=>{ o.style.display="none"; $("topS").classList.remove("carta"); X=prevX; };
    const pinta=()=>{ const pal=st.palabra.split("").map((_,i)=>usadas[i]!=null?letras[usadas[i]]:"_").join(" ");
      o.innerHTML=`<div class="reverso"><div class="rv1">${esc(st.titulo||"Al reverso, a contraluz:")}</div><div class="rv2">«${esc(st.molde.replace("{}",pal))}»</div></div>`;
      o.style.display="flex"; o.onclick=null; $("topS").classList.add("carta");
      X=Object.assign({}, prevX||{}, {orden:{letras, usadas, tap, borrar, ayuda:st.ayuda}}); mode="ordenar"; renderControls(); };
    const borrar=()=>{ if(busy) return; usadas=[]; pinta(); };
    const tap=i=>{ if(busy||usadas.includes(i)) return; usadas.push(i); SFX.blip&&SFX.blip(900); pinta();
      if(usadas.length<st.palabra.length) return;
      busy=true; gameTime.setTimeout(()=>{ busy=false; const w=usadas.map(k=>letras[k]).join("");
        if(w===st.palabra){ cerrar(); SFX.realize&&SFX.realize(); done(); }
        else { SFX.whoops(); usadas=[]; cerrar(); play(st.wrong||[{who:"ines",mood:"think",text:"(No... así no dice nada. Otra vez.)"}], pinta); }
      }, 500); };
    pinta();
  },
  /* Señalar en una imagen: la foto ocupa la pantalla de arriba y hay que tocar el punto exacto (area:[x,y,ancho,alto] en 256×192).
     Fallar quita vida (wrong) y se repite. `zonas:[{area,wrong}]` = respuesta propia según dónde tocó (sin `damage`, no castiga). Sirve dentro de las líneas de una contradicción: {cmd:"senalar", img, area, ayuda, wrong} */
  senalar(st,done){
    const prevX=X, o=$("verPrueba");
    const abrir=()=>{ o.innerHTML=`<img src="${hdSrc(st.img)}">`; o.style.display="flex"; o.onclick=null;
      $("topS").classList.add("carta"); X=Object.assign({}, prevX||{}, {senal:st}); mode="senalar"; renderControls(); };
    X={senal:st, prevX}; abrir();
    senalar.tap=(x,y)=>{ const [ax,ay,aw,ah]=st.area, ok=x>=ax&&x<ax+aw&&y>=ay&&y<ay+ah;
      const m=$("mira"); m.style.left=(x/256*100)+"%"; m.style.top=(y/192*100)+"%"; m.style.display="block"; busy=true;
      gameTime.setTimeout(()=>{ m.style.display="none"; busy=false; o.style.display="none"; $("topS").classList.remove("carta"); X=prevX;
        if(ok){ senalar.tap=null;
          if(!G.inv && st.grito!==false) showBubble("tomaya", done, "ines", true);   // en el juicio, al acertar, Justo grita «¡Toma ya!» (grito:false lo evita)
          else { SFX.realize&&SFX.realize(); done(); } }
        else { const z=(st.zonas||[]).find(z=>{ const [zx,zy,zw,zh]=z.area; return x>=zx&&x<zx+zw&&y>=zy&&y<zy+zh; });   // zona con respuesta propia
          SFX.whoops(); play((z&&z.wrong)||st.wrong||[{who:"jueza",mood:"disappoint",damage:true,text:"¿Ahí? No veo nada que contradiga al testigo, abogado."}],
                 ()=>{ if(G.health<=0) return gameOver(); abrir(); }); }
      }, 420);
    };
  },
};

function titleCard(t1,t2,done){
  busy=true; const o=$("tcard"); o.innerHTML=`<div class="band"><div class="t1">${t1}</div><div class="t2">${t2}</div></div>`;
  o.style.display="flex"; SFX.whoosh(); mode="loc"; renderControls();
  gameTime.setTimeout(()=>{ o.style.display="none"; busy=false; done(); },T.dia);
}
/* Letrero dibujado («Testimonio del Testigo», «Contrainterrogatorio», «Interrogatorio») en la pantalla de arriba, como en la DS:
   entra partido en dos mitades (una por cada lado), le pasa un brillo, abajo se escribe el nombre en una franja oscura,
   y sale separándose en diagonal. Con vs=true, las caras de Justo y Penna se enfrentan en la pantalla de abajo.
   La primera vez que sale cada letrero en la partida no se puede saltar: la música se calla, suena «testimonio» y todo dura
   lo mismo que ese sonido. Las veces siguientes es más corto (LOGO_CORTO) y se puede saltar tocando la pantalla. */
// Animación por actualizaciones discretas: patrones de TestimonyAnim y QuestioningAnim (GBA).
// Se conserva la duración central de ACTA y el enfrentamiento de la pantalla inferior.
const LOGO_MS=3050,LOGO_CORTO=1800,logoVistos=new Set();
let logoCancel=null;
function logoPlan(kind,short){
  const entry=24,flash=8,exit=kind==="testimony"?22:18;
  const total=Math.round((short?LOGO_CORTO:LOGO_MS)/ndsFrames(1));
  return {kind,entry,flash,exit,hold:Math.max(1,total-entry-flash-exit),total};
}
function logoPose(plan,frame){
  const {kind,entry,flash,hold,exit}=plan;
  if(frame<entry){const x=Math.max(0,240-frame*10);return {phase:"enter",x1:-x,x2:x,y1:0,y2:0,white:0};}
  const t=frame-entry;
  if(t<flash)return {phase:"flash",x1:0,x2:0,y1:0,y2:0,white:1-t/flash};
  if(t<flash+hold)return {phase:"hold",x1:0,x2:0,y1:0,y2:0,white:0};
  const n=Math.min(exit,Math.max(0,t-flash-hold+1));
  if(kind==="testimony"){let x=0;for(let i=0;i<n;i++)x+=Math.min(i,12);return {phase:"exit",x1:x,x2:-x,y1:0,y2:0,white:0};}
  return {phase:"exit",x1:0,x2:0,y1:-7*n,y2:7*n,white:0};
}
function cancelLogo(){if(logoCancel)logoCancel();logoCancel=null;}
function logoCard(img,t2,done,vs){
  cancelLogo();cancelarTexto();busy=true;
  const o=$("tcard"),kind=img.includes("titulo-testimonio")?"testimony":img.includes("titulo-contra")?"cross":"direct";
  const visto=logoVistos.has(img);logoVistos.add(img);const plan=logoPlan(kind,visto);
  o.className="ov logo frameLogo";
  o.innerHTML=`<div class="lg ${kind==="direct"?"uno":"dos"}"><img class="h1" src="${img}" alt=""><img class="h2" src="${img}" alt=""></div><div class="logoFlash"></div>`+
    (t2?`<div class="sub"><span></span></div>`:"");
  o.style.display="block";$("topS").classList.add("carta");mode="loc";renderControls();
  music(null);SFX.ultimo=null;SFX.testimony();const snd=SFX.ultimo;
  const h1=o.querySelector(".h1"),h2=o.querySelector(".h2"),white=o.querySelector(".logoFlash"),sp=o.querySelector(".sub span"),txt=t2?"– "+t2+" –":"";
  let v=null;
  if(vs){
    v=$("vsS");if(!v){v=document.createElement("div");v.id="vsS";$("botS").appendChild(v);}
    v.className="";
    v.innerHTML=`<div class="vsb a"><img src="assets/hud/vs_justo.png" alt=""></div><div class="vsm"></div><div class="vsb b"><img src="assets/hud/vs_${FISCAL==="fiscal"?"penna":FISCAL}.png" alt=""></div>`;
    v.style.display="block";v.style.setProperty("--logo-exit",ndsFrames(plan.exit)+"ms");
  }
  let frame=0,raf=null,finished=false,leaving=false,skipped=false;
  const paint=p=>{
    const transform=(x,y)=>"translate("+x*100/256+"cqw,"+y*100/256+"cqw)";
    h1.style.transform=transform(p.x1,p.y1);h2.style.transform=transform(p.x2,p.y2);white.style.opacity=p.white;
    if(sp)sp.textContent=txt.slice(0,Math.max(0,Math.floor((frame-plan.entry)*ndsFrames(1)/40)));
    if(p.phase==="exit"&&!leaving){leaving=true;if(v)v.classList.add("fin");o.classList.add("frameExit");}
  };
  const cleanup=(complete)=>{
    if(finished)return;finished=true;if(raf!==null)gameTime.cancelAnimationFrame(raf);
    document.removeEventListener("pointerdown",skip,true);
    if((visto||skipped||!complete)&&snd?.pause)try{snd.pause();}catch(_){}
    o.style.display="none";o.className="ov";o.innerHTML="";
    if(v){v.style.display="none";v.className="";}
    $("topS").classList.remove("carta");logoCancel=null;busy=false;
    if(complete)done();
  };
  const skip=ev=>{if(finished||leaving)return;ev.stopPropagation();ev.preventDefault();skipped=true;frame=Math.max(frame,plan.entry+plan.flash+plan.hold);};
  const step=()=>{
    if(finished)return;
    if(frame>=plan.total){cleanup(true);return;}
    paint(logoPose(plan,frame++));
    raf=gameTime.requestAnimationFrame(step);
  };
  logoCancel=()=>cleanup(false);
  if(visto)document.addEventListener("pointerdown",skip,true);
  paint(logoPose(plan,frame++));raf=gameTime.requestAnimationFrame(step);
}

// Los controles solo se activan al llegar al final de la declaración.
let crossPhase="idle",crossReadyTimer=null,crossEpoch=0;
let trialHudButtons=[],trialHudStart=0;
function setCrossPhase(phase){
  crossPhase=phase;$("botS").dataset.crossphase=phase;
  const controls=$("controls");
  controls.querySelectorAll("[data-hud-action]").forEach(b=>b.disabled=b.dataset.hudAction==="continue"?phase!=="writing":phase!=="ready");
  if(phase==="entering")trialHudStart=gameTime.frame();
  updateTrialHUD();
}
function resetCrossHUD(){crossEpoch++;gameTime.clearTimeout(crossReadyTimer);crossReadyTimer=null;setCrossPhase("idle");}
function crossReady(){return mode==="cross"&&crossPhase==="ready"&&!busy&&!typing&&!typeText.pending&&recordPhase==="closed";}
function advanceCrossText(){
  if(mode!=="cross"||busy||recordPhase!=="closed"||crossPhase!=="writing")return;
  if(typing)typeText.finish();else if(typeText.pending)typeText.pending();
}
function finishCrossStatement(epoch){
  if(epoch!==crossEpoch||mode!=="cross")return;
  setCrossPhase("entering");
  crossReadyTimer=gameTime.setTimeout(()=>{if(epoch===crossEpoch&&mode==="cross")setCrossPhase("ready");},ndsFrames(20));
}
function syncTestimonyTag(){
  const tag=$("tag"),label=mode==="cross"?"Contrainterrogatorio":mode==="dialog"&&X?.tag==="Testimonio"?"Testimonio":"";
  if(tag.textContent!==label)tag.textContent=label;
}
// AGYX ARM9 0x020246c8 gates ordinary script dispatch during active blend;
// mode 2/1 at 0x02017e04/0x02017d80 changes darkness by one level per interval.
// Thus script wait follows (not replaces) the blend. ACTA chooses the slow
// return profile for later authored cases, not a claimed episode mapping.
const CROSS_PACING=Object.freeze({fast:Object.freeze({out:16,black:7,in:16,after:15}),slow:Object.freeze({out:32,black:15,in:16,after:15}),entryOut:25,entryIn:16,entryHold:30,letterFrames:3});
let crossTransitionCancel=null;
function cancelCrossTransition(){if(crossTransitionCancel)crossTransitionCancel();}
function crossTransition(outFrames,inFrames,atBlack,done,{black=8,after=0}={}){
 cancelCrossTransition();resetCrossHUD();cancelarTexto();waiting=null;
 const owner=X,d=$("dim"),scope=Symbol("cross-transition"),oldTransition=d.style.transition,oldOpacity=d.style.opacity;
 let live=true;
 busy=true;mode="loc";CAJA_ESPERA=true;renderControls();$("text").textContent="";$("name").textContent="";
 const clean=()=>{if(!live)return;live=false;gameTime.clearScope(scope);d.style.opacity=oldOpacity;d.style.transition=oldTransition;crossTransitionCancel=null;CAJA_ESPERA=false;busy=false;};
 crossTransitionCancel=clean;
 const valid=()=>live&&X===owner;
 // Draw opacity directly on logical ticks; no independent browser animation.
 d.style.transition="none";d.style.opacity="0";
 const ramp=(frames,from,to,next)=>{
  let tick=0;const step=()=>{if(!valid()){clean();return;}tick++;
   const level=Math.round(16*from)+(to>from?1:-1)*Math.floor(16*tick/frames);
   d.style.opacity=String(level/16);
   if(tick>=frames){next();return;}gameTime.requestAnimationFrame(step,scope);
  };gameTime.requestAnimationFrame(step,scope);
 };
 marcaRitmo("cross fade out");
 const hold=(frames,next)=>{if(!valid()){clean();return;}if(frames===0){next();return;}gameTime.setTimeout(()=>{if(!valid()){clean();return;}next();},ndsFrames(frames),scope);};
 ramp(outFrames,0,1,()=>{marcaRitmo("cross fade black");
  hold(black,()=>{atBlack();marcaRitmo("cross fade swap");marcaRitmo("cross fade in start");
   ramp(inFrames,1,0,()=>{marcaRitmo("cross fade in complete");
    hold(after,()=>{clean();marcaRitmo("cross return ready");done();});
   });
  });
 });
}
function showStatement(reason){
 if(!X?.list?.[X.idx])return;
 if(ritmoNDS&&reason!=="entry"&&(mode!=="cross"||reason==="loop")&&X.tag==="Contrainterrogatorio"){
  const s=X.list[X.idx],W=X.def.who||"testigo";
  const profile=X.def.returnFade??(reason==="loop"||CASO_ID!=="caso1"?"slow":"fast");
  const p=CROSS_PACING[profile];if(!p||!Number.isInteger(p.out))throw Error("Perfil de fundido inválido: "+profile);
  return crossTransition(p.out,p.in,
   ()=>setScene("estrado",W,s.mood||"normal",s.pose,true),()=>showStatementNow(true),p);
 }
 showStatementNow();
}
function showStatementNow(prepared=false){
  endEvidenceScene();vuelveMusica();
  resetCrossHUD();mode="cross";setCrossPhase("writing");const epoch=crossEpoch;
  const s=X.list[X.idx];
  const W=X.def.who||"testigo";
  if(!prepared)setScene("estrado",W, s.mood||"normal", s.pose);
  $("name").textContent=CHARS[W].name;
  renderControls();
  canTalk=true; blipWho=W; typeText.vel=ritmoNDS&&s.speed===undefined?ndsFrames(CROSS_PACING.letterFrames):velocidadLinea(s);typeText(s.text,"cross",CHARS[W].voice,()=>finishCrossStatement(epoch));
}
/* interrogatorio directo: la fiscalía pregunta, la defensa puede objetar */
function showQuestion(){
  endEvidenceScene();vuelveMusica();
  const q=X.dir.questions[X.qi];
  if(!q){ const done=X.done; const end=X.dir.end||[]; X=null; play(end, done); return; }
  mode="direct";
  const W=q.who||FISCAL;
  setScene(CHARS[W].pos, W, q.mood||"normal", q.pose);
  $("name").textContent=CHARS[W].name;
  renderControls();
  canTalk=true; blipWho=W;
  typeText.vel=ritmoNDS&&q.speed===undefined?NDS_LETTER_MS:velocidadLinea(q);typeText(q.text,"",CHARS[W].voice, ()=>{          // coach = consejo que aparece una sola vez (tutorial)
    X.coached=X.coached||{};
    if(q.coach && !X.coached[X.qi]){ X.coached[X.qi]=1; busy=true; gameTime.setTimeout(()=>{ busy=false; play(q.coach, showQuestion); }, 400); }
  });
}
function nextQuestion(){ X.qi++; showQuestion(); }
function letPass(){
  if(busy) return;
  if(typing){ typeText.finish(); return; }
  if(typeText.pending){typeText.pending();return;}
  const q=X.dir.questions[X.qi];
  if(q.bad) play((q.a||[]).concat(q.miss||[]), showQuestion);     // pregunta tramposa: pista y se repite
  else play(q.a||[], nextQuestion);
}
function objectQuestion(){
  if(busy) return;
  if(typing) typeText.finish();
  const q=X.dir.questions[X.qi];
  play([{who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Objeción, Su Señoría!"},
        {who:"jueza",mood:"think",text:"¿Con qué fundamento, abogado?"}], ()=>{
    mode="reason"; $("next").classList.remove("on");
    X.pick=i=>{
      const r=OBJ_REASONS[i].id; X.pick=null;
      if(q.bad && r===q.bad) play(q.ok||[], nextQuestion);
      else if(q.bad) SFX.whoops(), play(DIRECT_LINES.wrongReason, ()=>{ if(G.health<=0) return gameOver(); showQuestion(); });
      else SFX.whoops(), play(DIRECT_LINES.noReason.concat(q.noObj||[]), ()=>{ if(G.health<=0) return gameOver(); play(q.a||[], nextQuestion); });
    };
    renderControls();
  });
}
function move(d){
  if(!crossReady()){if(d>0)advanceCrossText();return;}
  const destination=ACTA.ndsFlow.moveIndex(X.idx,X.list.length,d);if(!destination)return;
  SFX.ok&&SFX.ok();                        // como en la consola: no se retrocede antes de la primera declaración
  if(destination.wrapped){
    X.idx=destination.index; X.loops=(X.loops||0)+1;
    if(!X.hinted && X.def.loopHint && X.loops>=(X.def.hintLoops||1)){ X.hinted=true;
      const h=X.def.loopHint.filter(l=>!(l.ifHidden && X.list.find(x=>x.id===l.ifHidden)));   // ifHidden: solo si esa declaración sigue oculta
      const fin=()=>{ const done=X.done; X=null; done(); };   // endsAfterLoop: testimonio sin contradicción, termina al completar la vuelta
      const todas=X.list.length>=X.def.statements.length;      // endsAfterLoop solo cuando ya salieron las declaraciones ocultas
      if(h.length){ play(h, X.def.endsAfterLoop&&todas ? fin : ()=>showStatement("loop")); return; } }
    if(X.def.endsAfterLoop && X.list.length>=X.def.statements.length){ const done=X.done; X=null; return done(); }
  } else X.idx=destination.index;
  showStatement(destination.wrapped?"loop":undefined);
}
function press(){
  if(!crossReady())return;
  const owner=X, s=owner.list[owner.idx];
  if(X.def.pressOnce){                                   // testimonio donde repetir una pregunta cuesta credibilidad
    X.presionadas=X.presionadas||new Set();
    if(X.presionadas.has(s.id)){ SFX.whoops(); return play(X.def.pressOnceLines||[
      {who:FISCAL,bubble:"objecion",pose:"point",text:"¡Protesto! La defensa repite una pregunta que ya fue respondida."},
      {who:"jueza",mood:"disappoint",damage:true,text:"Ha lugar. Abogado, se lo advertí: lo anoto en su contra."}],
      ()=>{ if(G.health<=0) return gameOver(); showStatement(); }); }
    X.presionadas.add(s.id);
  }
  let lines=s.press.map((l,i)=>i===0?Object.assign({bubble:"momento",ndsPress:true,pressBox:s.pressBox||"slide"},l):l);
  if(s.ends){ const done=X.done; X=null; play(lines, done); return; }
  const pool=(typeof FISCAL_PRESS!=="undefined" && FISCAL_PRESS) || null;
  const extra = s.fiscal || (pool && pool.length ? pool[(G.fp=(G.fp||0)+1) % pool.length] : null);
  if(extra && X.def.fiscal!==false) lines=lines.concat(extra);
  play(lines, ACTA.ndsFlow.guarded(owner,()=>X,()=>{
    if(G.health<=0) return gameOver();                    // una presión castigada puede dejar sin credibilidad
    const nuevasA=[].concat(s.adds||[]).filter(a=>!X.list.find(x=>x.id===a)).map(a=>X.def.statements.find(x=>x.id===a)).filter(Boolean);   // `adds` = id o lista de ids
    if(nuevasA.length){
      X.list.splice(X.idx+1,0,...nuevasA); X.idx++;
      SFX.ding();
      play([{who:null,text:nuevasA.length>1?"Se agregaron nuevas declaraciones al testimonio.":"Se agregó una nueva declaración al testimonio."}], showStatement);
    } else {
      // Explicit author destination wins; in NDS rhythm advance if another visible statement exists.
      try{X.idx=ACTA.ndsFlow.returnIndex(X.list,X.idx,s.pressReturn,ritmoNDS);}catch(e){console.error("Destino de presión:",e);}
      showStatement();
    }
  }));
}
/* Mientras suena una de estas, Objection! y Logic and Trick no la interrumpen (pauta del dueño: «si suena Cornered, no hay que detenerla») */
const MUSICA_TENSA=["persecucion","verdad","variacion"];
function musicaAuto(t){ if(!MUSICA_TENSA.includes(curTrack)) music(t); }
/* Objeción acertada (pauta del dueño): ¡Objeción! → Justo habla un poco → recién en la segunda frase entra la música.
   Si la primera frase ya trae su propia música (o silencio), se respeta y no se agrega nada. */
function conMusica(lines, track){
  if(!lines || !lines.length) return lines;
  if(lines[0].music!==undefined || lines[0].cmd) return lines;
  if(ritmoNDS&&lines.slice(0,4).some(l=>/\[bgm=/.test(l.text||""))){if(!MUSICA_TENSA.includes(curTrack))music(null,true);return lines;}
  if(curTrack===track) return lines;                            // ya suena: no se reinicia
  if(!MUSICA_TENSA.includes(curTrack)) music(null, true);      // ¡Objeción!: la música se corta en seco; la primera frase va en silencio
  const golpe0 = lines[0].anim==="slam" || /\[a=slam\]/.test(lines[0].text||"");
  if(golpe0){                                                  // Justo golpea la mesa en la primera frase: «Objection!» entra justo después del golpe
    if(lines[1] && lines[1].music!==undefined) return lines;    // salvo que la frase siguiente traiga su propia canción (clímax): ahí sigue el silencio
    const out=lines.slice(); out[0]=Object.assign({}, out[0], {autoMusic:track}); return out; }
  if(lines.length<2){ musicaAuto(track); return lines; }
  const out=lines.slice(); out[1]=Object.assign({}, out[1], {autoMusic:track}); return out;
}
/* al presentar una prueba (no en el contrainterrogatorio) Justo no dice «¡Protesto!» sino «¡Toma ya!» */
function tomaYa(lines){ return (lines||[]).map(l=>l && l.who==="ines" && l.bubble==="objecion" ? Object.assign({},l,{bubble:"tomaya"}) : l); }
function presentItem(id){
  if(mode==="cross"&&!crossReady())return;
  endEvidenceScene();EV_PEND=id;   // primero el «¡Objeción!», la prueba aparece con el golpe en la mesa
  if(typeof invPresent==="function" && invPresent(id)) return;     // investigación (js/investigacion.js)
  if(mode==="present"){
    const p=X.prompt;
    if([].concat(p.answer).includes(id)){ const d=X.done, ok=tomaYa(p.ok); if(p.music!==undefined){ music(p.music, true); play(ok, d); } else play(p.soft ? ok : conMusica(ok,"objecion"), d); }
    else if(p.soft) play(p.wrong||[], ()=>{ pc=checkpoint; run(); });     // sin castigo (fuera del juicio)
    else if(p.wrong) SFX.whoops(), play(tomaYa(p.wrong), ()=>{ if(G.health<=0) return gameOver(); pc=checkpoint; run(); });   // error propio (con damage)
    else SFX.whoops(), play([{who:"ines",bubble:"mire",pose:"point",anim:"slam",text:"¡Mire esto, Su Señoría!"},
               {who:"jueza",mood:"serious",text:"...¿Y eso qué tiene que ver, abogado?"},
               (FISCAL==="fiscal"?{who:"fiscal",mood:"smug",pose:"cafe",text:"Hmph. Novato. *sorbo*"}:{who:FISCAL,mood:"smug",text:"Hmph. Novato."}),
               {who:"jueza",mood:"disappoint",damage:true,text:"Se lo descontaré a la defensa."},
   {who:"ines",mood:"hit",anim:"hit",text:"(¡Aaagh! ¡Me equivoqué!)"}],
              ()=>{ if(G.health<=0) return gameOver(); pc=checkpoint; run(); });
    return;
  }
  const cx=X,route=ACTA.ndsFlow.resolvePresentation(cx,id,!!G.tutErr),s=route.statement;
  if(typeof marcaRitmo==="function")marcaRitmo("presentation "+route.kind);
  // Preserve authored reactions, tutorial and penalties; timing only applies
  // when the first line actually contains a courtroom exclamation.
  const reaction=(lines,done)=>play(lines.map((l,i)=>i===0&&l.bubble&&ritmoNDS?{...l,ndsPresent:true}:l),done);
  const back=ACTA.ndsFlow.guarded(cx,()=>X,()=>{if(G.health<=0)return gameOver();showStatement();});
  switch(route.kind){
   case "blocked":return reaction(s.antes||[{who:"ines",mood:"think",text:"(Todavía no. Primero tengo que desmontar otra parte de su declaración.)"}],back);
   case "resolved":return reaction([{who:"ines",mood:"think",text:"(Eso ya quedó demostrado. Hay que seguir.)"}],back);
   case "partial":{
    cx.resueltas=cx.resueltas||new Set();cx.resueltas.add(s.id);
    return reaction(conMusica(sacudeTestigo(s.contraLines),"objecion"),()=>{
     X=cx;const nuevas=(s.revela||[]).map(n=>cx.def.statements.find(z=>z.id===n)).filter(z=>z&&!cx.list.includes(z));
     nuevas.forEach(z=>cx.list.push(z));
     if(nuevas.length){cx.idx=cx.list.indexOf(nuevas[0]);SFX.ding();play([{who:null,text:"El testimonio continúa.",music:cx.def.music||"interrogatorio"}],back);}
     else back();
    });
   }
   case "correct":{const done=cx.done;X=null;return reaction(conMusica(sacudeTestigo((s.contraPor&&s.contraPor[id])||s.contraLines),"objecion"),done);}
   case "early":return reaction(s.early.lines,back);
   case "trap":SFX.whoops();return reaction(s.trampa.lines,back);
   case "tutorial":G.tutErr=1;SFX.whoops();return reaction(cx.def.firstWrong,back);
   default:SFX.whoops();return reaction(WRONG[Math.floor(Math.random()*WRONG.length)],back);
  }
}
/* Perder de una vez (última oportunidad equivocada): veredicto de culpable sin las líneas genéricas. «Reintentar» vuelve a la pregunta. */
function perder(){ music(null); verdict("CULPABLE", false, ()=>{ mode="gameover"; renderControls(); }); }
function gameOver(){
  music(null);
  play([{who:"jueza",mood:"serious",text:"La defensa ha perdido toda credibilidad ante este tribunal."},
        {who:"jueza",mood:"serious",text:"Se declara al acusado..."}], ()=>{
    verdict("CULPABLE", false, ()=>{
      mode="gameover"; renderControls();
    });
  });
}

/* expediente */
let recTab="pruebas";
/* EXPEDIENTE (pantalla de abajo, al estilo DS): grilla de 4×2 con el nombre de la elegida arriba; al tocarla de nuevo
   se abre su ficha (dibujo, nombre, tipo y origen, y abajo los datos), con flechas para pasar de una a otra.
   La ficha da datos, no conclusiones: la «lectura» solo aparece cuando el juicio ya la cambió (G.notes). */
let REC={};
function recItems(){ return recTab==="pruebas" ? EVIDENCE : PROFILES.filter(p=>!p.hidden||G.met[p.id]); }

let recordPhase="closed",recordSelection={pruebas:null,perfiles:null},recordOwner=null,recordDisplay=null,recordInspection=null,recordConfirmation=null;
const recordProcess=ACTA.ndsFlow.createRecordSession(gameTime,p=>{recordPhase=p;$("modal").dataset.phase=p;marcaRitmo("record "+p);});
function recordIndex(){return Math.max(0,recItems().findIndex(x=>x.id===recordSelection[recTab]));}
function rememberRecord(){const it=recItems()[REC.sel];if(it)recordSelection[recTab]=it.id;}
function recordCurrent(){return !!recordOwner&&recordOwner.game===G&&recordOwner.mode===mode&&recordOwner.cross===X&&recordOwner.pc===pc&&(mode!=="cross"||recordOwner.statement===X?.list?.[X.idx]);}
function recordUsable(){return recordPhase==="open"&&recordCurrent()&&!recordInspection&&$("verPrueba").style.display!=="flex";}
function recordCanPresent(){return recordCurrent()&&recordOwner.canPresent;}
function finishRecordMotion(){recordDisplay?.draw();}
// Idle navigation arrows are driven by the same clock as dialogue and poses.
gameTime.onTick(()=>{
 if(recordPhase!=="open"||!recordDisplay||recordInspection||gameTime.frame()%3)return;
 const m=recordDisplay.model;
 if(m.items.length>(m.detail?1:8)&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)recordDisplay.draw();
});
function releaseRecordDisplay(){recordDisplay?.release();recordDisplay=null;}
function recordTrack(kind,back=false,drag=0){
 const reduced=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
 const frames=ACTA.ndsFlow.recordARM9.motion(kind,REC.sel,back,recTab==="perfiles",drag);
 return {frames,draw:f=>{if(!reduced)recordDisplay?.draw(kind,f);}};
}
function resetRecordHUD(){if(evAcquire){resetEvidenceHUD();hideEvBox();}releaseRecordDisplay();recordConfirmation?.cancel();recordConfirmation=null;recordInspection=null;recordProcess.reset();recordOwner=null;REC={};recTab="pruebas";recordSelection={pruebas:null,perfiles:null};const m=$("modal");m.classList.remove("recordEnter","recordExit");$("mbox").classList.remove("recFromLeft","recFromRight","recPage");m.style.display="none";$("verPrueba").style.display="none";}
function openRecord(tab,prompt,acquisition=null){
 if(busy||evAcquire||recordPhase!=="closed")return;
 const owner={game:G,mode,cross:X,pc,acquisition,statement:mode==="cross"?X?.list?.[X.idx]:null,canPresent:(mode==="cross"&&crossReady())||["present","invpresent","silpresent"].includes(mode)};
 recordProcess.open(owner,()=>{
  recordOwner=owner;evAcquire=!!acquisition;if(!acquisition)typeText.pause?.();recTab=["pruebas","perfiles"].includes(tab)?tab:recTab;REC={prompt,sel:recordIndex(),view:"grid",anim:""};
  if(!acquisition)SFX.ok&&SFX.ok();const m=$("modal");$("mbox").classList.remove("recFromLeft","recFromRight","recPage");renderRecord();if(!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)recordDisplay.draw("open",{angle:90,edge:-50});m.style.display="flex";m.classList.remove("recordExit","recordEnter");void m.offsetWidth;m.classList.add("recordEnter");m.style.animation="none";
 },()=>{
   $("modal").classList.remove("recordEnter");finishRecordMotion();
   if(acquisition&&recordDisplay&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches){
    const display=recordDisplay;
    recordProcess.blink(f=>{if(display===recordDisplay){display.model.hidden=f.hidden;display.draw();}});
   }
 },{...recordTrack("open"),delay:2});
}
function recordChange(change,direction="desdeDer",page=false,kind="",drag=0){
 if(!recordUsable())return false;
 const track=kind?recordTrack(kind,direction==="desdeIzq",drag):null;
 return recordProcess.change(()=>{
  rememberRecord();change();rememberRecord();renderRecord();
  if(track)track.draw(track.frames[0]);
 },finishRecordMotion,page,track);
}
function recordSwitch(){
 if(!recordUsable())return false;
 const frames=ACTA.ndsFlow.recordARM9.motion("tab",0,false,recTab==="perfiles");
 const next=frames.at(-1).profiles?"perfiles":"pruebas";
 return recordChange(()=>{recTab=next;REC.sel=recordIndex();REC.view="grid";SFX.pestana?.();},"desdeDer",false,"tab");
}
function recordBack(){return recordChange(()=>{REC.view="grid";},"desdeIzq",false,"back");}
function recordSelect(i){
 if(!recordUsable()||!Number.isInteger(i)||!recItems()[i])return false;
 if(i===REC.sel)return recordChange(()=>{REC.view="det";},"desdeDer",false,"detail");
 REC.sel=i;rememberRecord();renderRecord();return true;
}
function recordMove(action,drag=0){
 if(!recordUsable())return false;
 const n=recItems().length;if(n<2)return false;
 const next=ACTA.ndsFlow.recordNavigate(REC.sel,n,action,REC.view==="det",recTab==="perfiles",drag);if(next===REC.sel)return false;
 const flip=REC.view==="det"||Math.floor(next/8)!==Math.floor(REC.sel/8);
 if(flip)return recordChange(()=>{REC.sel=next;SFX.hoja&&SFX.hoja();},action==="left"||action==="pagePrev"||drag>0?"desdeIzq":"desdeDer",REC.view==="grid",REC.view==="grid"?"page":"sheet",Math.sign(drag)*8);
 REC.sel=next;rememberRecord();SFX.ok&&SFX.ok();renderRecord();return true;
}
function recordConfirm(){
 if(!recordUsable()||!recordCanPresent())return false;
 const it=recItems()[ACTA.ndsFlow.recordARM9.selection(REC.sel,recTab==="perfiles")];if(!it)return false;
 const id=it.id,category=recTab,owner=recordOwner;
 const ticket=ACTA.ndsFlow.recordTicket(owner,category,id,(snapshot,tab,item)=>{
  const inventory=tab==="pruebas"?EVIDENCE:PROFILES.filter(p=>!p.hidden||G.met[p.id]);
  return snapshot.game===G&&snapshot.mode===mode&&snapshot.cross===X&&snapshot.pc===pc
   &&(mode!=="cross"||snapshot.statement===X?.list?.[X.idx])&&inventory.some(x=>x.id===item);
 },presentItem);
 recordConfirmation=ticket;marcaRitmo("record confirm");
 const accepted=closeRecord(()=>{if(recordConfirmation!==ticket)return;recordConfirmation=null;ticket.confirm();},true);
 if(!accepted){ticket.cancel();recordConfirmation=null;}return accepted;
}
function renderRecord(){
 const items=recItems(),profiles=recTab==="perfiles";
 REC.sel=Math.max(0,Math.min(REC.sel,items.length-1));
 const it=items[REC.sel];if(!it)REC.view="grid";
 const detail=REC.view==="det",page=REC.sel>>3,box=$("mbox");
 const previous=recordDisplay?.model;
 recordDisplay?.release();
 const canvas=document.createElement("canvas");
 canvas.width=256;canvas.height=192;canvas.setAttribute("aria-hidden","true");
 box.replaceChildren(canvas);
 const controls=[],prompt=String(REC.prompt||"").replace(/<[^>]*>/g,"");
 const description=it?[prompt,G.notes["desc:"+it.id]||it.desc,G.notes[it.id]].filter(Boolean).join("\n"):"";
 const model={items,index:REC.sel,detail,profiles,previous:previous&&{items:previous.items,index:previous.index,detail:previous.detail,profiles:previous.profiles,description:previous.description,scroll:previous.scroll,hidden:previous.hidden},other:profiles?EVIDENCE:PROFILES.filter(p=>!p.hidden||G.met[p.id]),controls,scroll:0,description,prompt};
 const info=document.createElement("span");info.className="recordSR";info.setAttribute("aria-live","polite");
 info.textContent=[it?.name,detail?description:prompt].filter(Boolean).join(". ");box.append(info);
 function control(id,name,x,y,w,h,fn,text="",active=false){
  const el=document.createElement("button");el.type="button";el.id=id;el.setAttribute("aria-label",name);
  if(id==="proofs"||id==="profiles")el.setAttribute("aria-pressed",String(active));
  el.style.cssText="left:"+x/2.56+"%;top:"+y/1.92+"%;width:"+w/2.56+"%;height:"+h/1.92+"%";
  el.onclick=()=>{if(recordUsable())fn();};
  controls.push({text,x,y,w,h,active});box.append(el);
 }
 control("proofs","Pruebas",8,1,112,30,()=>{if(profiles)recordSwitch();},"Pruebas",!profiles);
 control("profiles","Perfiles",136,1,112,30,()=>{if(!profiles)recordSwitch();},"Perfiles",profiles);
 if(!detail)ACTA.ndsFlow.recordARM9.cells.forEach(([x,y,w,h],slot)=>{
  const i=8*page+slot;if(items[i])control("slot"+slot,items[i].name,x,y,w,h,()=>{SFX.ok?.();recordSelect(i);});
 });
 if(items.length>(detail?1:8)){
  const [w,y,h]=detail?[20,40,64]:[24,56,96];
  control("recordPrev",detail?"Ficha anterior":"Página anterior",0,y,w,h,()=>recordMove("pagePrev"));
  control("recordNext",detail?"Ficha siguiente":"Página siguiente",256-w,y,w,h,()=>recordMove("pageNext"));
 }
 if(detail)control("mback","Volver",0,164,80,28,recordBack,"Volver");
 else if(evAcquire)control("mcontinue","Continuar",165,164,91,28,()=>closeRecord(),"Continuar");
 else if(mode==="silpresent")control("mquit","Retirarse",0,164,80,28,()=>closeRecord(()=>play([{who:"ines",mood:"sweat",text:"(Mejor vuelvo cuando tenga cómo hacerlo hablar.)"}],invMenu),true),"Retirarse");
 else if(mode!=="present")control("mclose","Volver",0,164,80,28,()=>closeRecord(()=>{if(mode==="invpresent")invMenu();}),"Volver");
 if(recordCanPresent()&&it)control("mact","Presentar",detail&&it.ver?83:165,164,detail&&it.ver?90:91,28,recordConfirm,"Presentar");
 if(detail&&it.ver)control("mver","Ver en grande",176,164,80,28,()=>verPrueba(it.ver),"Examinar");
 if(detail){
  const scroll=d=>{if(!recordUsable())return;model.scroll=Math.min(model.maxScroll||0,Math.max(0,model.scroll+d));recordDisplay.draw();};
  control("readMore","Desplazar descripción",8,112,240,48,()=>scroll(model.scroll===model.maxScroll?-model.scroll:3));
  canvas.parentNode.onwheel=e=>{e.preventDefault();scroll(Math.sign(e.deltaY));};
 }else box.onwheel=null;
 recordDisplay=ActaRecordDisplay.mount(canvas,model);
 REC.anim="";
}
let recordDrag=null,recordSwallowClick=false;
$("modal").addEventListener("pointerdown",e=>{
 recordDrag=null;recordSwallowClick=false;
 if(!recordUsable())return;
 const bounds=$("modal").getBoundingClientRect(),y=(e.clientY-bounds.top)*192/bounds.height;
 if(y<32||y>160)return;
 recordDrag={x:e.clientX,y:e.clientY,id:e.pointerId,serial:recordProcess.stats().serial,desc:REC.view==="det"&&y>=112};
});
$("modal").addEventListener("pointerup",e=>{
 const d=recordDrag;recordDrag=null;
 if(!d||d.id!==e.pointerId||!recordUsable()||d.serial!==recordProcess.stats().serial)return;
 const dx=e.clientX-d.x,dy=e.clientY-d.y,threshold=$("modal").getBoundingClientRect().width*8/256;
 if(d.desc){
  if(Math.abs(dy)>threshold){
   recordSwallowClick=true;
   const m=recordDisplay.model;m.scroll=Math.min(m.maxScroll||0,Math.max(0,m.scroll-Math.sign(dy)*2));recordDisplay.draw();
  }
  return;
 }
 if(Math.abs(dx)<=threshold||Math.abs(dx)<=Math.abs(dy))return;
 recordSwallowClick=true;
 if(REC.view==="det")recordMove("drag",Math.sign(dx)*Math.ceil(Math.abs(dx)*8/threshold));
 else recordMove(dx<0?"pageNext":"pagePrev");
});
$("modal").addEventListener("pointercancel",()=>{recordDrag=null;});
$("modal").addEventListener("click",e=>{if(recordSwallowClick){recordSwallowClick=false;e.preventDefault();e.stopImmediatePropagation();}},true);
/* ver una prueba en grande en la pantalla de arriba (tocar para cerrar) */
function senalar(){}
$("stage").addEventListener("click", ev=>{
  if(mode!=="senalar" || busy || !senalar.tap) return;
  const r=$("stage").getBoundingClientRect(); senalar.tap((ev.clientX-r.left)/r.width*256, (ev.clientY-r.top)/r.height*192);
});
/* ver: una ruta o una lista (varias fotos: se pasan tocando). Las ilustraciones grandes (más de 256 de ancho) se ven suavizadas. */
function closeRecordInspection(){
 if(!recordInspection)return false;recordInspection=null;const o=$("verPrueba");o.style.display="none";o.onclick=null;
 marcaRitmo("record inspect close");return true;
}
function paintRecordInspection(){
 const state=recordInspection;if(!state||!recordCurrent())return false;
 const {list,index}=state,n=list.length,o=$("verPrueba");
 o.innerHTML='<img src="'+hdSrc(list[index])+'"><div>'+(n>1?(index+1)+"/"+n+" · ":"")+"Toca para "+(index<n-1?"ver la siguiente":"cerrar")+"</div>";
 o.style.display="flex";const im=o.querySelector("img");im.onload=()=>{if(recordInspection===state&&im.naturalWidth>256)im.style.imageRendering="auto";};
 o.onclick=()=>{if(recordInspection===state)recordInspectMove(1);};return true;
}
function verPrueba(src){
 if(!recordUsable())return false;const list=[].concat(src).filter(x=>typeof x==="string"&&x);if(!list.length)return false;
 recordInspection={list,index:0};marcaRitmo("record inspect open");SFX.ding();return paintRecordInspection();
}
function recordInspectMove(delta){
 const state=recordInspection;if(!state||!recordCurrent()||recordPhase!=="open")return false;
 const next=state.index+delta;if(next<0)return false;if(next>=state.list.length)return closeRecordInspection();
 state.index=next;SFX.hoja&&SFX.hoja();marcaRitmo("record inspect page");return paintRecordInspection();
}
function miniFace(who){
 const art=ART[who];
 const ref=art?.face||art?.base;
 if(ref&&esAtlas(ref)){
  const [kind,key]=ref.split(":"),[actor,pose]=key.split("/");
  const small=kind==="peq";
  const [x,y,w,h]=(small?PEQ_ATLAS:HD_ATLAS)[actor][pose];
  const url=small?"assets/personajes/atlas/"+actor+".webp"+VER_PEQ:"assets/hd/atlas/"+actor+".png";
  const size=art.face?Math.min(w,h):Math.min(w,h,small?88:176);
  return `<svg viewBox="${x+(w-size)/2} ${y} ${size} ${size}" style="width:9cqw;height:9cqw;overflow:hidden"><image href="${url}"/></svg>`;
 }
 if(art?.face)return `<img src="${art.face}" style="height:9cqw;image-rendering:pixelated">`;
 if(art?.base)return `<img src="${art.base}" style="width:100%;height:100%;object-fit:cover;object-position:50% 0%;image-rendering:pixelated">`;
 return sprite(who,"normal",null,0,0).replace('viewBox="0 0 256 192"','viewBox="96 2 64 72" shape-rendering="crispEdges"'); }
function closeRecord(done,present=false){
 if(!recordUsable())return false;
 const owner=recordOwner;
 if(owner.acquisition){
  if(typing){typeText.finish();return false;}
  if(typeText.pending){typeText.pending();return false;}
  hideEvBox();
 }
 return recordProcess.close(()=>{rememberRecord();const m=$("modal");$("verPrueba").style.display="none";m.classList.remove("recordEnter");m.classList.add("recordExit");
  if(!present)SFX.atras&&SFX.atras();else SFX.ok&&SFX.ok();
 },()=>{releaseRecordDisplay();const valid=recordOwner===owner&&recordCurrent(),m=$("modal");m.style.display="none";m.classList.remove("recordExit");recordOwner=null;
  if(owner.acquisition){resetEvidenceHUD();if(valid){cancelarTexto();owner.acquisition.done?.();}return;}
  if(!valid){recordConfirmation?.cancel();recordConfirmation=null;return;}if(!present)typeText.resume?.();else cancelarTexto();done?.();
 },{...recordTrack("close"),delay:1});
}

/* HUD táctil de juicio.
 * Referencia geométrica AGYX (ARM9): 0x020baf90 avance 224×112;
 * 0x020baf5c dos zonas de 106×80; descriptores L/R 0x020b4f30/50.
 * Arte, dibujo y acciones propios de ACTA. La pantalla lógica sigue siendo 256×192.
 */
function trialHUDButton(add,label,action,rect,onClick){
  const b=add("","trialHit",onClick),[x,y,w,h]=rect;
  b.id="trialHud-"+action;b.dataset.hudAction=action;b.setAttribute("aria-label",label);
  b.style.left=(x/256*100)+"%";b.style.top=(y/192*100)+"%";
  b.style.width=(w/256*100)+"%";b.style.height=(h/192*100)+"%";
  const canvas=document.createElement("canvas");
  canvas.width=w*4;canvas.height=h*4;canvas.setAttribute("aria-hidden","true");b.appendChild(canvas);
  const item={b,canvas,label,action,w,h,down:false,signature:""};
  trialHudButtons.push(item);
  const down=()=>{if(!b.disabled){item.down=true;paintTrialHUD(item,true);}};
  const up=()=>{item.down=false;paintTrialHUD(item,true);};
  b.addEventListener("pointerdown",down);for(const event of ["pointerup","pointercancel","pointerleave","blur"])b.addEventListener(event,up);
  paintTrialHUD(item,true);
  document.fonts?.load("12px Igiari").then(()=>{if(b.isConnected)paintTrialHUD(item,true);}).catch(()=>{});
  return b;
}
function paintTrialHUD(item,force=false){
 const {canvas,w,h,action,label,down}=item;
 const arrow=!["press","present"].includes(action),left=action==="prev";
 const pulse=arrow&&!down&&!(globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)?[0,1,2,1][Math.floor(gameTime.frame()/5)%4]:0;
 const sig=down+":"+pulse;if(!force&&item.signature===sig)return;item.signature=sig;
 const ctx=canvas.getContext("2d");ctx.setTransform(4,0,0,4,0,0);ctx.clearRect(0,0,w,h);
 const inset=arrow?2:1,dy=down?2:0;
 function shape(x,y,width,height,cut){
  ctx.beginPath();ctx.moveTo(x+cut,y);ctx.lineTo(x+width-cut,y);ctx.lineTo(x+width,y+cut);
  ctx.lineTo(x+width,y+height-cut);ctx.lineTo(x+width-cut,y+height);ctx.lineTo(x+cut,y+height);
  ctx.lineTo(x,y+height-cut);ctx.lineTo(x,y+cut);ctx.closePath();
 }
 const hh=h-2*inset-3,ww=w-2*inset,cut=arrow?7:4;
 shape(inset,inset+3,ww,hh,cut);ctx.fillStyle="#080f1c";ctx.fill();
 shape(inset,inset+dy,ww,hh,cut);
 let grad=ctx.createLinearGradient(0,0,0,h);
 grad.addColorStop(0,action==="present"?"#70414b":down?"#26394b":"#435b78");
 grad.addColorStop(.46,action==="present"?"#4c2639":"#243650");
 grad.addColorStop(1,action==="present"?"#291a30":"#142237");
 ctx.fillStyle=grad;ctx.fill();ctx.strokeStyle=down?"#fff0c1":"#d9b878";ctx.lineWidth=1.25;ctx.stroke();
 shape(inset+3,inset+3+dy,ww-6,hh-6,Math.max(1,cut-2));ctx.strokeStyle="#a9906177";ctx.lineWidth=.65;ctx.stroke();
 if(arrow){
  const sz=action==="advance"||action==="continue"?17:15;
  const cx=w/2+(left?-pulse:pulse),cy=h/2-2+dy;
  const dir=left?-1:1;
  ctx.beginPath();ctx.moveTo(cx-dir*sz*.65,cy-sz);ctx.lineTo(cx+dir*sz*.85,cy);ctx.lineTo(cx-dir*sz*.65,cy+sz);ctx.closePath();
  ctx.fillStyle="#0b1220";ctx.save();ctx.translate(0,2);ctx.fill();ctx.restore();
  ctx.fillStyle="#f4dba0";ctx.fill();ctx.strokeStyle="#fff1cd";ctx.lineWidth=.75;ctx.stroke();
 }else{
  ctx.font="12px Igiari, monospace";ctx.textBaseline="middle";ctx.textAlign="center";
  ctx.fillStyle="#0b1220";ctx.fillText(label,w/2,h/2+dy,w-8);
  ctx.fillStyle="#f5f0df";ctx.fillText(label,w/2,h/2-1+dy,w-8);
 }
}
function updateTrialHUD(){
 const hud=$("botS").dataset.hud;
 if(hud!=="dialog"&&hud!=="cross")return;
 const entering=hud==="cross"&&crossPhase==="entering";
 const remaining=entering?Math.max(0,20-(gameTime.frame()-trialHudStart)):0;
 for(const item of trialHudButtons){
  const {b,action}=item;
  const isContinue=action==="continue";
  const visible=hud==="dialog"?action==="advance":isContinue?crossPhase==="writing":crossPhase==="ready"||entering;
  const available=visible&&!busy&&recordPhase==="closed"&&!evAcquire&&!entering;
  b.style.visibility=visible?"visible":"hidden";b.disabled=!available;
  // Las flechas entran desde los laterales, los comandos desde arriba.
  const dx=entering?(action==="prev"?-remaining*8:action==="next"?remaining*8:0):0;
  const dy=entering&&["press","present"].includes(action)?-remaining*4:0;
  b.style.translate=(dx/256*100)+"cqw "+(dy/256*100)+"cqw";
  paintTrialHUD(item);
 }
}
gameTime.onTick(updateTrialHUD);

/* botones */
function renderControls(){
  const c=$("controls"),bot=$("botS"),prev=bot.dataset.hud;bot.dataset.hud=mode;c.innerHTML="";c.classList.remove("muchos","hudEnter");if(prev!==mode){void c.offsetWidth;c.classList.add("hudEnter");}
  // investigación como en Phoenix: con el menú, las listas o examinando, la escena queda limpia (sin cuadro de texto)
  $("box").style.visibility = (CAJA_ESPERA || ["invexam","invmenu","invlist"].includes(mode)) ? "hidden" : "";
  // la vida solo se ve en el juicio; en la investigación, solo mientras alguien guarda silencio (se puede perder)
  vidaVisible();
  if(["loc","choice","present","invmenu","invlist","invexam","invpresent","silpresent","senalar","ordenar","gameover","end"].includes(mode))endEvidenceScene();
  $("topS").classList.toggle("examinando", mode==="invexam");
  const add=(t,cls,fn,parent)=>{ const b=document.createElement("button"); b.innerHTML=t; if(cls) b.className=cls; b.onclick=()=>{if(recordPhase==="closed"&&!evAcquire)fn();}; (parent||c).appendChild(b); return b; };
  const row=cls=>{ const d=document.createElement("div"); d.className=cls; c.appendChild(d); return d; };
  $("hudlabel").textContent = G.inv ? "Investigación" : (X&&X.tag) ? X.tag : (["defensa","fiscalia","estrado","juez","rayos"].includes(G.pos) ? "Juicio" : "");
  if(mode!=="cross")resetCrossHUD();syncTestimonyTag();
  $("botS").classList.toggle("enInv", !!G.inv); $("hudlabel").classList.toggle("largo", $("hudlabel").textContent.length>14);
  trialHudButtons=[];
  c.classList.toggle("trialTouchHUD",mode==="dialog"||mode==="cross");
  if(mode==="dialog"){
    trialHUDButton(add,"Adelantar diálogo","advance",[16,40,224,112],()=>$("box").onclick());
  } else if(mode==="cross"){
    trialHUDButton(add,"Presionar","press",[0,0,80,30],press);
    trialHUDButton(add,"Presentar","present",[176,0,80,30],()=>{if(crossReady())openRecord("pruebas");});
    if(X.idx>0)trialHUDButton(add,"Declaración anterior","prev",[16,65,106,80],()=>move(-1));
    trialHUDButton(add,"Declaración siguiente","next",[134,65,106,80],()=>move(1));
    trialHUDButton(add,"Continuar declaración","continue",[16,40,224,112],advanceCrossText);
    setCrossPhase(crossPhase);
  } else if(mode==="direct"){
    const a=row("rowA"); add("Dejar pasar","hold",letPass,a); add("¡Protestar!","obj",objectQuestion,a);
  } else if(mode==="reason"){
    OBJ_REASONS.forEach((o,i)=>add(o.t,"opt",()=>X.pick&&X.pick(i)));
  } else if(mode==="choice"){
    const owner=X;owner.choice.options.forEach((o,i)=>add(o.t,"opt",()=>{if(X===owner)owner.pick(i);}));
  } else if(mode==="present"){
    add("📁 Abrir expediente<br>para presentar","obj wide",()=>openRecord(X.prompt.tab, X.prompt.prompt));
  } else if(typeof invControls==="function" && invControls(mode,add,row)){
  } else if(mode==="gameover"){
    add("↺ Reintentar desde el último testimonio","gold",()=>{ verdict.clear&&verdict.clear(); G.health=MAXH; G.nocap=false; drawHealth(); pc=checkpoint; run(); });
  } else if(mode==="ordenar"){
    const O=X.orden, d=document.createElement("div"); d.className="senalaAyuda"; d.textContent=O.ayuda||"Toca las letras en orden para leer el nombre."; c.appendChild(d);
    const a=row("rowL"); O.letras.forEach((ch,i)=>{ const b=add(ch,"letra",()=>O.tap(i),a); if(O.usadas.includes(i)) b.disabled=true; });
    add("↺ Borrar","hold",O.borrar);
  } else if(mode==="senalar"){
    const d=document.createElement("div"); d.className="senalaAyuda"; d.textContent=(X&&X.senal&&X.senal.ayuda)||"Toca en la foto (pantalla de arriba) el punto que contradice al testigo."; c.appendChild(d);
  } else if(mode==="end"){
    add("↺ Jugar de nuevo","gold",()=>{ verdict.clear&&verdict.clear(); resetGame(); run(); });
  }
  updateTrialHUD();
}

/* ---------- gráficos estilo DS: todo se dibuja a 256x192 ---------- */
function R(c,x,y,w,h,col){ c.fillStyle=col; c.fillRect(x,y,w,h); }
function dith(c,x0,y0,w,h,col){ c.fillStyle=col; for(let y=y0;y<y0+h;y++) for(let x=x0+((y+x0)&1);x<x0+w;x+=2) c.fillRect(x,y,1,1); }
function disc(c,cx,cy,r,col){ c.fillStyle=col; for(let y=-r;y<=r;y++){ const w=Math.floor(Math.sqrt(r*r-y*y)); c.fillRect(cx-w,cy+y,w*2+1,1); } }
function wood(c,base,dark,light){
  R(c,0,0,256,192,base);
  for(let x=0;x<256;x+=32){ R(c,x,0,2,192,dark); R(c,x+2,0,1,192,light); R(c,x+7,16,20,84,dark); R(c,x+8,17,18,82,base); R(c,x+8,99,19,1,light); }
  R(c,0,0,256,9,dark); R(c,0,9,256,2,light);
  dith(c,0,104,256,88,dark);
}
function emblem(c,x,y){ disc(c,x,y,17,"#f8d048"); disc(c,x,y,14,"#b88818");
  R(c,x-1,y-10,2,20,"#f8e8a0"); R(c,x-10,y-7,20,2,"#f8e8a0"); R(c,x-10,y-5,1,6,"#f8e8a0"); R(c,x+9,y-5,1,6,"#f8e8a0");
  R(c,x-13,y+1,7,2,"#f8e8a0"); R(c,x+6,y+1,7,2,"#f8e8a0"); R(c,x-5,y+9,10,2,"#f8e8a0"); }


const SCN={};
function scnImg(kind,pos){ const src=(kind==="bg"?BGIMG:DESKIMG)[pos]; if(!src) return null; const k=kind+pos;
  if(!SCN[k]){ const im=respaldoHD(new Image()); SCN[k]=im; im.onload=()=>{ if(G.pos===pos) drawBG(pos); }; im.src=src; } return SCN[k]; }
/* Fondo de rayos azules: primer plano dramático (pos:"rayos" en una línea). Se mueve mientras está en pantalla. */
function rayos(c,t){
  const g=c.createRadialGradient(128,96,8,128,96,170); g.addColorStop(0,"#f8f8ff"); g.addColorStop(.25,"#88c8f8"); g.addColorStop(1,"#183878");
  c.fillStyle=g; c.fillRect(0,0,256,192);
  c.fillStyle="rgba(255,255,255,.55)";
  for(let k=0;k<36;k++){ const a=(k/36)*Math.PI*2+t*.05+((k*7)%5)*.02, w=.018+(k%3)*.01;
    c.beginPath(); c.moveTo(128+Math.cos(a)*30,96+Math.sin(a)*30);
    c.lineTo(128+Math.cos(a-w)*220,96+Math.sin(a-w)*220); c.lineTo(128+Math.cos(a+w)*220,96+Math.sin(a+w)*220); c.fill(); }
}
gameTime.setInterval(()=>{ if(G.pos==="rayos"){ rayos.t=(rayos.t||0)+1; rayos($("bg").getContext("2d"),rayos.t); } },90,"system");
/* Vista general del juzgado (capas del dueño, herramientas/sala.py): fondo → jueza → su mesa → Justo, Penna y el testigo → mesas,
   estrado y cuerdas. Los personajes van chiquitos: [centro x del dibujo, arriba del dibujo, centro x en la sala, altura de la cabeza, tamaño] */
const SALA_POS={jueza:[128,27,128,56,.25], ines:[85,11,82,82,.28], fiscal:[150,20,176,76,.28], fallas:[128,14,178,80,.25,1], testigo:[129,0,128,92,.26]};
const SALA_FIG={ines:[58,154,1], fiscal:[196,150], jueza:[128,80]}; // figurita de cuerpo entero (assets/sala/fig-<quien>.png): centro x, pies y, 1 = su brazo va delante de la mesa (fig-<quien>-brazo.png)
const SALA_IMG={};
function salaImg(src){ if(!SALA_IMG[src]){ const im=new Image(); im.onload=()=>{ if(G.pos==="sala") drawBG("sala"); }; im.src=src; SALA_IMG[src]=im; } return SALA_IMG[src]; }
/* La vista general se dibuja siempre con las capas grandes (assets/hd/sala, el doble): chica se veía borrosa */
const SALA_V={capa:"?v=3", fig:"?v=7", brazo:"?v=6"};
function drawSala(c){
  const ok=im=>im.complete&&im.naturalWidth, H="assets/hd/sala/";
  const capa=n=>{ const im=salaImg(H+n+".png"+SALA_V.capa); if(ok(im)) c.drawImage(im,0,0,256,192); };
  const pon=(im,F)=>{ const w=im.naturalWidth/2, h=im.naturalHeight/2; c.drawImage(im,Math.round(F[0]*2-w)/2,(F[1]*2-im.naturalHeight)/2,w,h); };   // figuras al doble: medio píxel de precisión
  const fig=(w,x)=>{ if(SALA_FIG[w]){ const im=salaImg(H+"fig-"+w+".png"+SALA_V.fig); if(ok(im)) pon(im,SALA_FIG[w]); return; }
    const P=SALA_POS[w]||SALA_POS.testigo, A=ART[w]; if(!A||!A.base) return; const im=rawImg(w,"base");
    if(!ok(im)&&!(im.complete&&im.width)){ if(im.addEventListener) im.addEventListener("load",()=>{ if(G.pos==="sala") drawBG("sala"); },{once:true}); return; }
    const s=P[4], X0=x??P[2]; c.imageSmoothingEnabled=true; c.save();
    if(P[5]){ c.translate(X0,0); c.scale(-1,1); c.translate(-X0,0); }       // mira hacia el centro (dibujo que mira a la derecha, en el lado de la fiscalía)
    c.drawImage(im,0,0,im.width,im.height,Math.round(X0-P[0]*s),Math.round(P[3]-P[1]*s),Math.round(256*s),Math.round(192*s)); c.restore(); };
  c.imageSmoothingEnabled=true; c.imageSmoothingQuality="high";
  capa("fondo"); capa("publico"); fig("jueza"); capa("jueza");
  fig("ines"); fig(FISCAL); if(G.salaTestigo) fig(G.salaTestigo,128);
  capa("delante");
  for(const w in SALA_FIG){ const F=SALA_FIG[w]; if(!F[2]) continue; const im=salaImg(H+"fig-"+w+"-brazo.png"+SALA_V.brazo); if(ok(im)) pon(im,F); }
}
/* El lienzo del fondo mide el doble en HD y en la vista general; el dibujo sigue en coordenadas 256×192 */
function bgRes(pos){ const cv=$("bg"), want=(HD||pos==="sala"||pos==="cine")?512:256;   // la cinemática también al doble: los dibujos tienen mucho detalle
  if(cv.width!==want){ cv.width=want; cv.height=want*3/4; }
  const c=cv.getContext("2d"); c.setTransform(want/256,0,0,want/256,0,0); c.imageSmoothingEnabled=want>256; return c; }
function drawBG(pos){
  const c=bgRes(pos), d=$("desk").getContext("2d");
  c.clearRect(0,0,256,192); d.clearRect(0,0,256,192);
  if(pos==="sala"){ drawSala(c); return; }
  if(pos==="rayos"){ rayos(c,0); return; }
  if(pos==="defensa"||pos==="fiscalia"){
    const df=pos==="defensa";
    wood(c, df?"#a86838":"#986048", df?"#784820":"#684030", df?"#d09058":"#c08868");
    R(d,0,112,256,2,"#f8d8a0"); R(d,0,114,256,7,"#d09050"); R(d,0,121,256,71,"#885020");
    for(let x=8;x<256;x+=62){ R(d,x,128,50,64,"#603008"); R(d,x+2,130,46,62,"#784418"); }
    R(d,0,121,256,2,"#603008");
  } else if(pos==="estrado"){
    R(c,0,0,256,192,"#c89860"); dith(c,0,0,256,26,"#d8b078");
    for(let x=0;x<256;x+=16) R(c,x,0,1,58,"#b08048");
    R(c,0,65,256,127,"#583418");
    for(let x=4;x<256;x+=12){ R(c,x,65,5,127,"#885428"); R(c,x+1,65,1,127,"#b87840"); }
    R(c,0,58,256,5,"#784820"); R(c,0,63,256,2,"#f0c088");
    R(d,36,110,184,3,"#f8d8a0"); R(d,36,113,184,8,"#d09050"); R(d,40,121,176,71,"#885020");
    for(let x=48;x<206;x+=14){ R(d,x,127,7,65,"#603008"); R(d,x+1,127,1,65,"#a06830"); }
    R(d,40,121,176,2,"#603008");
  } else if(pos==="juez"){
    R(c,0,0,256,192,"#701818");
    for(let x=0;x<256;x+=16){ R(c,x,0,3,192,"#501010"); R(c,x+3,0,1,192,"#903030"); }
    R(c,0,0,256,6,"#f8d048"); R(c,0,6,256,2,"#b88818");
    emblem(c,44,50); emblem(c,212,50);
    R(d,0,104,256,3,"#c08850"); R(d,0,107,256,85,"#503010");
    R(d,80,96,96,3,"#e0a860"); R(d,80,99,96,93,"#603818"); R(d,88,110,80,82,"#482408"); R(d,90,112,76,80,"#583010");
  } else if(pos==="lobby"){
    R(c,0,0,256,192,"#90a0c0"); R(c,0,108,256,4,"#f0f0f8"); R(c,0,112,256,80,"#586890"); dith(c,0,112,256,80,"#485878");
    R(c,16,16,80,74,"#283048"); R(c,20,20,72,66,"#88d0f8"); R(c,20,56,72,30,"#b8e8f8");
    R(c,28,30,22,6,"#fff"); R(c,34,26,12,4,"#fff"); R(c,64,40,18,5,"#fff");
    R(c,20,70,72,16,"#58a060"); dith(c,20,70,72,6,"#78b878");
    R(c,26,64,9,10,"#f06060"); R(c,38,67,8,8,"#f8d048"); R(c,60,62,10,12,"#6080f0"); R(c,74,68,8,8,"#f8a0c0"); R(c,48,72,8,7,"#f0f0f8");
    R(c,55,20,2,66,"#283048"); R(c,20,52,72,2,"#283048");
    R(c,132,28,58,84,"#583818"); R(c,136,32,50,80,"#805830"); R(c,140,36,42,30,"#906838"); R(c,140,72,42,36,"#906838"); R(c,178,70,4,5,"#f8d048");
    R(c,150,20,22,7,"#f0f0f8");
    R(c,208,98,22,24,"#a05028"); R(c,206,96,26,4,"#c06838");
    disc(c,219,70,13,"#38a048"); disc(c,208,82,9,"#2c8038"); disc(c,230,84,9,"#2c8038"); disc(c,219,84,8,"#48b858");
  } else {
    R(c,0,0,256,192, pos==="negro"||pos==="cine" ? "#000" : "#1c2438");
    if(BGLABELS && BGLABELS[pos]){                   // lugar sin fondo todavía: cartel provisorio
      c.fillStyle="#5a6c94"; c.textAlign="center"; c.font="bold 11px monospace"; c.fillText(BGLABELS[pos],128,52);
      c.font="7px monospace"; c.fillText("(fondo provisorio)",128,64); c.textAlign="left";
    }
  }
  const bi=scnImg("bg",pos), di=scnImg("desk",pos);
  if(bi&&bi.complete&&bi.naturalWidth) c.drawImage(bi,0,0,256,192);
  if(di&&di.complete&&di.naturalWidth){ d.clearRect(0,0,256,192); d.drawImage(di,0,0,256,192); }
}
[...new Set([...Object.keys(BGIMG),...Object.keys(DESKIMG)])].forEach(p=>{ scnImg("bg",p); scnImg("desk",p); });
/* Ilustraciones de personajes (prueba): si existe ART[personaje], reemplaza al dibujo por código */

/* Qué celda de la hoja usa cada emoción: [callado, hablando, parpadeo] */
const AMAP={
  ines:{normal:["base","talk"],smug:["smug","smugTalk"],smile:["relieved","relievedTalk"],relieved:["relieved","relievedTalk"],sweat:["sweat","sweatTalk"],shock:["shock","shockTalk"],hit:["hit","hitTalk"],think:["cruzado","cruzadoTalk"],think2:["think","thinkTalk"],confused:["confused","confusedTalk"],serious:["serious","seriousTalk"],angry:["angry2","angry2Talk"],down:["sad","sadTalk"],sad:["sad","sadTalk"],"pose:point":["point","pointTalk"],"pose:papel":["papel","papelTalk"],"pose:papelThink":["papelThink","papelThinkTalk"],"pose:slam":["slam","slamTalk"],"pose:cruzado":["cruzado","cruzadoTalk"],nuca:["nuca","nucaTalk"],decidido:["decidido","decididoTalk"],sombra:["sombra","sombraTalk"],desesperado:["desesperado","desesperadoTalk"],frente:["frente","frenteTalk"],farol:["farol","farolTalk"],idea:["idea","ideaTalk"],conmovido:["conmovido","conmovidoTalk"],awkward:["nuca","nucaTalk"],determined:["decidido","decididoTalk"],dark:["sombra","sombraTalk"],panic:["desesperado","desesperadoTalk"],facepalm:["frente","frenteTalk"],bluff:["farol","farolTalk"],moved:["conmovido","conmovidoTalk"]},
  fiscal:{normal:["base","talk"],serious:["base","talk"],smug:["smug","smugTalk"],smile:["smile","smileTalk"],proud:["proud","proudTalk"],laugh:["proud","proudTalk"],disdain:["cross","crossTalk"],think:["think","thinkTalk"],down:["respect","respectTalk"],respect:["respect","respectTalk"],shock:["shock","shockTalk"],sweat:["sweat","sweatTalk"],angry:["angry","angryTalk"],facepalm:["facepalm","facepalmTalk"],"pose:point":["point","pointTalk"],"pose:cafe":["cafe","cafeTalk"],"pose:gesto":["stop","stopTalk"],"pose:cruzado":["cross","crossTalk"],"pose:alto":["stop","stopTalk"],"pose:puno":["cross","crossTalk"],"pose:bigote":["twirl","twirlTalk"],"pose:tirar":["pull","pullTalk"],"pose:pelo":["hair","hairTalk"],"pose:cuff":["cross","crossTalk"]},
  testigo:{normal:["base","talk","blink"],"pose:llaves":["k6","k5"],smile:["proud","proudTalk"],smug:["smug","smugTalk"],sweat:["sweat","sweatTalk"],shock:["shock","shockTalk"],angry:["angry","angryTalk"],break:["break","breakTalk"],cry:["b14","b13"],down:["sweat","sweatTalk"]},
  jueza:{normal:["base","talk"],serious:["serious","seriousTalk"],shock:["shock","shockTalk"],think:["think","thinkTalk"],smile:["smile","smileTalk"],confused:["confused","confusedTalk"],disappoint:["disappoint","disappointTalk"],gavel:["gavel","gavelTalk"]},
  tomas:{normal:["base","talk"],sweat:["sweat","sweatTalk"],cry:["cry","cryTalk"],beg:["beg","begTalk"],shock:["shock","shockTalk"],down:["down","downTalk"],angry:["indignant","indignantTalk"],smile:["happy","happyTalk"]},
  tadeo:{"pose:carta":["c13","c14"],"pose:gorro":["c15","c16"],normal:["base","talk"],sweat:["sweat","sweatTalk"],shock:["shock","shockTalk"],down:["down","downTalk"],cry:["cry","cryTalk"],angry:["angry","angryTalk"],smile:["smile","smileTalk"],think:["think","thinkTalk"]},
  malva:{normal:["base","talk"],smile:["tea","teaTalk"],sweat:["sweat","sweatTalk"],down:["down","downTalk"],shock:["shock","shockTalk"],angry:["angry","angryTalk"],smug:["smug","smugTalk"],break:["break","breakTalk"],
         worried:["q_c1","q_c1"],panic:["q_c2","q_c2"],c1:["q_c1","q_c1"],c2:["q_c2","q_c2"],c3:["q_c3","q_c3"],c4:["q_c4","q_c4"],c5:["q_c5","q_c5"],c6:["q_c6","q_c6"],c7:["q_c7","q_c7"],c8:["q_c8","q_c8"]},
  rocky:{normal:["base","talk"],angry:["angry","angryTalk"],sweat:["sweat","sweatTalk"],down:["down","downTalk"],shock:["shock","shockTalk"],think:["think","thinkTalk"],beg:["beg","begTalk"],smile:["smile","smileTalk"]},
  barbara:{normal:["base","talk"],smug:["smug","smugTalk"],smile:["smile","smileTalk"],angry:["annoyed","annoyedTalk"],disdain:["annoyed","annoyedTalk"],shock:["shock","shockTalk"],sweat:["sweat","sweatTalk"],think:["think","thinkTalk"],"pose:point":["point","pointTalk"]},
  aurelio:{normal:["base","talk"],smug:["smug","smugTalk"],shock:["shock","shockTalk"],sweat:["sweat","sweatTalk"],think:["think","thinkTalk"],smile:["smile","smileTalk"],angry:["angry","angryTalk"],confused:["confused","confusedTalk"]},
  eduardo:{normal:["base","talk"],smile:["smile","smileTalk"],think:["scratch","scratchTalk"],sweat:["sweat","sweatTalk"],write:["note","noteTalk"],shock:["shock","shockTalk"],serious:["fist","fistTalk"],angry:["fist","fistTalk"],down:["down","downTalk"]},
  chayo:{normal:["base","talk"],serious:["base","talk"],smile:["happy","happyTalk"],happy:["happy","happyTalk"],laugh:["happy","happyTalk"],giggle:["happy","happyTalk"],eat:["happy","happyTalk"],grin:["happy","happyTalk"],excited:["happy","happyTalk"],blush:["happy","happyTalk"],think:["think","thinkTalk"],think2:["think","thinkTalk"],surprise:["surprise","surpriseTalk"],shock:["surprise","surpriseTalk"],panic:["surprise","surpriseTalk"],sweat:["worried","worriedTalk"],worried:["worried","worriedTalk"],down:["worried","worriedTalk"],sad:["worried","worriedTalk"],embarrassed:["worried","worriedTalk"],cry:["worried","worriedTalk"],smug:["smug","smugTalk"],wink:["smug","smugTalk"],annoyed:["annoyed","annoyedTalk"],pout:["annoyed","annoyedTalk"],angry:["annoyed","annoyedTalk"],facepalm:["annoyed","annoyedTalk"],"pose:point":["point","pointTalk"],"pose:lentes":["smug","smugTalk"],"pose:camara":["happy","happyTalk"],"pose:foto":["happy","happyTalk"]},
  chispita:{normal:["base","talk"],nervous:["base","talk"],smile:["happy","happyTalk"],happy:["happy","happyTalk"],surprise:["surprise","surpriseTalk"],shock:["surprise","surpriseTalk"],
         sweat:["sweat","sweatTalk"],worried:["sweat","sweatTalk"],down:["down","downTalk"],sad:["down","downTalk"],cry:["cry","cryTalk"],beg:["beg","begTalk"],angry:["angry","angryTalk"],serious:["angry","angryTalk"],
         ring:["ring","ringTalk"],"pose:rayo":["rayo12","rayo12"],"pose:puno":["ringFist","ringFistTalk"],"pose:apunta":["ringPoint","ringPointTalk"],"pose:ring":["ring","ringTalk"]},
  tito:{normal:["base","talk"],smile:["happy","happyTalk"],happy:["happy","happyTalk"],proud:["proud","proudTalk"],smug:["proud","proudTalk"],sweat:["sweat","sweatTalk"],worried:["sweat","sweatTalk"],
         shock:["shock","shockTalk"],down:["sad","sadTalk"],sad:["sad","sadTalk"],cry:["cry","cryTalk"],think:["think","thinkTalk"],
         vencido:["q16","q16"],rendido:["q15","q15"],
         q1:["q1","q1"],q2:["q2","q2"],q3:["q3","q3"],q4:["q4","q4"],q5:["q5","q5"],q6:["q6","q6"],q7:["q7","q7"],q8:["q8","q8"],q9:["q9","q9"],q10:["q10","q10"],q11:["q11","q11"],q12:["q12","q12"],q13:["q13","q13"],q14:["q14","q14"],q15:["q15","q15"],q16:["q16","q16"]},   // quiebre «La cuenta de tres» (cuadros sueltos)
  toro:{normal:["base","talk"],smug:["base","talk"],proud:["base","talk"],serious:["serious","seriousTalk"],angry:["serious","seriousTalk"],laugh:["laugh","laughTalk"],happy:["laugh","laughTalk"],smile:["laugh","laughTalk"]},
  plateado:{normal:["base","talk"],smug:["base","talk"],drama:["drama","dramaTalk"],shock:["shock","shockTalk"],down:["down","downTalk"]},
  fallas:{normal:["v2altivo","v2altivoTalk"],smug:["v2altivo","v2altivoTalk"],disdain:["v2altivo","v2altivoTalk"],proud:["v2altivo","v2altivoTalk"],lecture:["v2altivo","v2altivoTalk"],   // solo las hojas fallas-v2-a/b.webp (herramientas/hoja.py, BOCA=entero)
         serious:["v2serio","v2serioTalk"],glare:["v2serio","v2serioTalk"],down:["v2serio","v2serioTalk"],think:["v2serio","v2serioTalk"],sweat:["v2nervioso","v2nerviosoTalk"],angry:["v2furioso","v2furiosoTalk"],
         shock:["v2shock","v2shockTalk"],glasses:["v2lentes","v2lentesTalk"],laugh:["v2risa","v2risaTalk"],derrota:["v2derrota","v2derrotaTalk"],
         "pose:point":["g_apunta","g_apuntaTalk"],"pose:alto":["g_alto","g_altoTalk"],"pose:corbata":["g_corbata","g_corbataTalk"],"pose:cuff":["g_gemelo","g_gemeloTalk"],"pose:dedo":["g_dedo","g_dedoTalk"],"pose:lentes":["g_lentes","g_lentesTalk"],"pose:slam":["g_golpe","g_golpeTalk"],golpeado:["g_golpeado","g_golpeadoTalk"],hit:["g_golpeado","g_golpeadoTalk"],   // gestos: hojas fallas-v2-g/h.webp
         "pose:pelo":["v2lentes","v2lentesTalk"]},
  estrella:{normal:["base","talk"],diva:["base","talk"],smug:["guino","guinoTalk"],smile:["guino","guinoTalk"],happy:["guino","guinoTalk"],wink:["guino","guinoTalk"],   // Caso 3 (hoja.py, ALFA=1, BOCA=entero)
         cry:["llanto","llantoTalk"],sweat:["miedo","miedoTalk"],worried:["miedo","miedoTalk"],fear:["miedo","miedoTalk"],panic:["miedo","miedoTalk"],
         shock:["sorpresa","sorpresaTalk"],surprise:["sorpresa","sorpresaTalk"],angry:["ofendido","ofendidoTalk"],proud:["ofendido","ofendidoTalk"],disdain:["ofendido","ofendidoTalk"],
         think:["pensativo","pensativoTalk"],down:["quebrado","quebradoTalk"],sad:["quebrado","quebradoTalk"],broken:["quebrado","quebradoTalk"],serious:["pensativo","pensativoTalk"],
         "pose:abanico":["base","talk"],"pose:beso":["guino","guinoTalk"]},
  fausto:{normal:["base","talk"],smug:["base","talk"],proud:["base","talk"],angry:["grito","gritoTalk"],shout:["grito","gritoTalk"],grito:["grito","gritoTalk"],smile:["galan","galanTalk"],happy:["galan","galanTalk"],galan:["galan","galanTalk"],serious:["mascara","mascaraTalk"],mascara:["mascara","mascaraTalk"]},   // Caso 3, la víctima (hoja.py, BOCA=entero)
  telmo:{vencido:["tq16","tq16"],normal:["base","talk"],solemn:["base","talk"],proud:["base","talk"],drama:["drama","dramaTalk"],happy:["drama","dramaTalk"],smile:["drama","dramaTalk"],
         angry:["ofendido","ofendidoTalk"],disdain:["ofendido","ofendidoTalk"],think:["leyendo","leyendoTalk"],serious:["leyendo","leyendoTalk"],read:["leyendo","leyendoTalk"],
         shock:["sorpresa","sorpresaTalk"],sweat:["sorpresa","sorpresaTalk"],down:["tapado","tapadoTalk"],sad:["tapado","tapadoTalk"],shame:["tapado","tapadoTalk"],"pose:cuaderno":["leyendo","leyendoTalk"],glasses:["lentes","lentesTalk"],"pose:lentes":["lentes","lentesTalk"],laugh:["risa","risaTalk"]},
  pio:{normal:["base","talk"],whisper:["base","talk"],sweat:["timido","timidoTalk"],shy:["timido","timidoTalk"],worried:["timido","timidoTalk"],smile:["timido","timidoTalk"],
         think:["anotando","anotandoTalk"],write:["anotando","anotandoTalk"],shock:["escondido","escondidoTalk"],fear:["escondido","escondidoTalk"],
         down:["triste","tristeTalk"],sad:["triste","tristeTalk"],cry:["triste","tristeTalk"],serious:["firme","firmeTalk"],angry:["molesto","molestoTalk"],annoyed:["molesto","molestoTalk"],firm:["firme","firmeTalk"],listen:["escucha","escuchaTalk"],"pose:escucha":["escucha","escuchaTalk"]},
  atilio:{normal:["base","talk"],proud:["base","talk"],smug:["base","talk"],happy:["frasco","frascoTalk"],smile:["frasco","frascoTalk"],smell:["frasco","frascoTalk"],
         think:["balanza","balanzaTalk"],angry:["ofendido","ofendidoTalk"],shock:["sorpresa","sorpresaTalk"],sweat:["sorpresa","sorpresaTalk"],serious:["trapo","trapoTalk"],"pose:balanza":["balanza","balanzaTalk"],"pose:nariz":["nariz","narizTalk"],write:["anota","anotaTalk"],offended:["ofendido","ofendidoTalk"],surprise:["sorpresa","sorpresaTalk"],"pose:anota":["anota","anotaTalk"]},
  rosa:{normal:["base","talk"],smile:["base","talk"],happy:["base","talk"],laugh:["risa","risaTalk"],giggle:["risa","risaTalk"],
         sly:["secreto","secretoTalk"],smug:["secreto","secretoTalk"],whisper:["secreto","secretoTalk"],queque:["queque","quequeTalk"],"pose:queque":["queque","quequeTalk"],
         angry:["enojo","enojoTalk"],shock:["miedo","miedoTalk"],sweat:["miedo","miedoTalk"],worried:["miedo","miedoTalk"],fear:["miedo","miedoTalk"],
         down:["triste","tristeTalk"],sad:["triste","tristeTalk"],cry:["triste","tristeTalk"],serious:["firme","firmeTalk"],firm:["firme","firmeTalk"]},   // Caso 3 (hoja.py, BOCA=entero)
  zoila:{normal:["base","talk"],smug:["smug","smugTalk"],smile:["happy","happyTalk"],sweat:["sweat","sweatTalk"],shock:["shock","shockTalk"],think:["think","thinkTalk"],serious:["serious","seriousTalk"],angry:["indignant","indignantTalk"]},
};
/* Caras sin pareja de boca (solo reacción): al empezar la línea se ven un momento y luego el personaje
   sigue hablando con una cara que SÍ tiene boca cerrada/abierta. «pose:x» = la pose también se deja. */
const REACT={ };   // ej.: chayo:{laugh:"happy"} si alguna vez vuelve a tener caras sin pareja
function artFor(who,mood,pose,m,b){ const A=ART[who]; if(!A) return null; const M=AMAP[who]; if(!M)return null;
  if(pose==="cafe"&&(mood==="shock"||mood==="sweat")) pose="";
  let e=(pose&&M["pose:"+pose])||M[mood]||(mood&&A[mood]?[mood]:M.normal);   // un cuadro suelto por su nombre (ej. q7 del quiebre de Tito) if(typeof e==="string") e=[e];
  let a=m?(e[1]||e[0]):((b&&e[2])||e[0]);
  if(A["frente_"+a] && G.pos!=="fiscalia") a="frente_"+a;     // de frente fuera de su puesto (Penna: de perfil en la fiscalía, de frente en la sala de espera)
  return a; }
const SPR={}; let cur=null, talk=0, blink=0, canTalk=false;
const spriteClock=ACTA.createSpriteClock();spriteClock.reset(gameTime.now());let spriteRenderEpoch=0;

/* Si una imagen HD no existe, se usa la normal (nunca queda un personaje o fondo en blanco) */
/* Cuadros HD: se recortan de la hoja de cada personaje (una imagen por personaje) a un lienzo de 512×384 */
const ATL={}, ATF={}, VER_PEQ="?v=16";   // hojas en .webp (herramientas/webp.py); subir VER_PEQ al rehacer las hojas chicas (peq_atlas.py y luego webp.py)
const esAtlas=ref=>/^(atlas|peq):/.test(String(ref));
function atlasFrame(ref){
  if(ATF[ref]) return ATF[ref];
  const peq=ref.startsWith("peq:"), [w,k]=ref.slice(peq?4:6).split("/"), r=(peq?PEQ_ATLAS:HD_ATLAS)[w][k], c=document.createElement("canvas"), hw=(peq?"p/":"h/")+w;
  c.width=peq?256:512; c.height=peq?192:384; c.complete=false; c.listos=[]; ATF[ref]=c;
  if(!ATL[hw]){ ATL[hw]=new Image(); ATL[hw].src=peq ? "assets/personajes/atlas/"+w+".webp"+VER_PEQ : "assets/hd/atlas/"+w+".png"; }
  const im=ATL[hw], pinta=()=>{ c.getContext("2d").drawImage(im,r[0],r[1],r[2],r[3],r[4],r[5],r[2],r[3]); c.complete=true; c.listos.forEach(f=>f()); c.listos=[]; };
  if(im.complete&&im.naturalWidth) pinta(); else im.addEventListener("load",pinta);
  return c;
}
function respaldoHD(im){ im.addEventListener("error",()=>{ if(im.src.includes("/assets/hd/")) im.src=im.src.replace("/assets/hd/","/assets/"); }); return im; }
const off=document.createElement("canvas"); off.width=1024; off.height=768;
/* Pantalla de arriba: en HD los lienzos tienen el doble de píxeles; el dibujo sigue en coordenadas 256×192 */
["bg","spr","desk"].forEach(id=>{ const cv=$(id); if(HD){ cv.width=512; cv.height=384; const c=cv.getContext("2d"); c.setTransform(2,0,0,2,0,0); c.imageSmoothingEnabled=true; c.imageSmoothingQuality="high"; } });
const imTmp=document.createElement("canvas"); imTmp.width=256; imTmp.height=192;
function putIm(c,data){ if(!HD) return c.putImageData(data,0,0); imTmp.getContext("2d").putImageData(data,0,0);
  c.clearRect(0,0,256,192); c.imageSmoothingEnabled=false; c.drawImage(imTmp,0,0,256,192); c.imageSmoothingEnabled=true; }
let CERCA="";
function atlasGrande(){ return CERCA==="cerca" ? (typeof CERCA_ATLAS!=="undefined" ? CERCA_ATLAS : null) : CERCA==="juicio" ? (typeof JUICIO_ATLAS!=="undefined" ? JUICIO_ATLAS : null) : null; }
function cercaDe(who,a){ const A=atlasGrande(); return A && a && A[who] && A[who][a] ? CERCA+"/"+who+"/"+a : null; }
/* Dibujo de cerca: se recorta de la hoja del personaje a un lienzo de 256×192 (ya viene en su lugar de la pantalla) */
const CHO={}, CHF={}, VER_GRANDE="?v=22";   // hojas en .webp: subir al rehacer las hojas grandes (cerca.py y luego herramientas/webp.py)
function cercaFrame(ref){
  if(CHF[ref]) return CHF[ref];
  const [modo,w,k]=ref.split("/"), r=(modo==="cerca"?CERCA_ATLAS:JUICIO_ATLAS)[w][k], c=document.createElement("canvas"), hw=modo+"/"+w;
  c.width=256; c.height=192; c.complete=false; c.listos=[]; CHF[ref]=c;
  if(!CHO[hw]){ CHO[hw]=new Image(); CHO[hw].src="assets/"+hw+".webp"+VER_GRANDE; }
  const im=CHO[hw], pinta=()=>{ c.getContext("2d").drawImage(im,r[0],r[1],r[2],r[3],r[4],r[5],r[2],r[3]); c.complete=true; c.listos.forEach(f=>f()); c.listos=[]; };
  if(im.complete&&im.naturalWidth) pinta(); else im.addEventListener("load",pinta);
  return c;
}
/* Precarga: al elegir el caso se bajan de una vez las hojas de sus personajes (antes se bajaban recién cuando
   el personaje aparecía y tardaba en verse). Primero las del juicio, luego las de cerca y las chicas. */
function precargarHojas(){
  const ws=Object.keys(CHARS), pide=(tabla,dic,clave,src)=>ws.forEach(w=>{ if(tabla&&tabla[w]&&!dic[clave(w)]){ const im=dic[clave(w)]=new Image(); im.src=src(w); if(im.decode) im.decode().catch(()=>{}); } });
  if(typeof JUICIO_ATLAS!=="undefined") pide(JUICIO_ATLAS,CHO,w=>"juicio/"+w,w=>"assets/juicio/"+w+".webp"+VER_GRANDE);
  if(typeof CERCA_ATLAS!=="undefined") pide(CERCA_ATLAS,CHO,w=>"cerca/"+w,w=>"assets/cerca/"+w+".webp"+VER_GRANDE);
  ["fondo","publico","jueza","delante"].forEach(n=>salaImg("assets/hd/sala/"+n+".png"+SALA_V.capa));   // vista general del juzgado
  Object.keys(SALA_FIG).forEach(w=>{ salaImg("assets/hd/sala/fig-"+w+".png"+SALA_V.fig); if(SALA_FIG[w][2]) salaImg("assets/hd/sala/fig-"+w+"-brazo.png"+SALA_V.brazo); });
  if(!HD && typeof PEQ_ATLAS!=="undefined") pide(PEQ_ATLAS,ATL,w=>"p/"+w,w=>"assets/personajes/atlas/"+w+".webp"+VER_PEQ);
}
function fkey(who,mood,pose,m,b){ const a=artFor(who,mood,pose,m,b); if(cercaDe(who,a)) return who+"|cerca|"+CERCA+"|"+a; return a ? who+"|art|"+a : [who,mood,pose,G.nocap,m,b].join("|"); }
function getFrame(who,mood,pose,m,b,cb){
  const key=fkey(who,mood,pose,m,b);
  let ent=SPR[key];
  if(ent){ if(ent.data){ cb&&cb(ent.data,key); } else if(cb) ent.cbs.push(cb); return; }
  ent=SPR[key]={data:null,cbs:cb?[cb]:[]};
  const art=artFor(who,mood,pose,m,b);
  if(key.includes("|cerca|")){ const c=cercaFrame(cercaDe(who,art)), fin=()=>{ ent.data=c; ent.cbs.forEach(f=>f(c,key)); ent.cbs=[]; };
    if(c.complete) fin(); else c.listos.push(fin); return; }
  if(art && esAtlas(ART[who][art])){
    const c=atlasFrame(ART[who][art]), fin=()=>{ ent.data=c; ent.cbs.forEach(f=>f(c,key)); ent.cbs=[]; };
    if(c.complete) fin(); else c.listos.push(fin); return;
  }
  const svg=art?null:sprite(who,mood,pose,m,b).replace("<svg ",'<svg width="1024" height="768" shape-rendering="crispEdges" ');
  const img=respaldoHD(new Image());
  img.onload=()=>{
    if(art){ ent.data=img; ent.cbs.forEach(f=>f(img,key)); ent.cbs=[]; return; }
    const o=off.getContext("2d",{willReadFrequently:true}); o.clearRect(0,0,1024,768); o.imageSmoothingEnabled=false; o.drawImage(img,0,0,1024,768);
    let src; try{ src=o.getImageData(0,0,1024,768).data; }catch(e){ return; }
    const out=new ImageData(256,192), p=out.data;
    for(let y=0;y<192;y++) for(let x=0;x<256;x++){
      const q=((y*4+2)*1024+x*4+2)*4, d=(y*256+x)*4;
      if(src[q+3]<128) continue;
      p[d]=src[q]&0xF8; p[d+1]=src[q+1]&0xF8; p[d+2]=src[q+2]&0xF8; p[d+3]=255;   // color de 15 bits, como la DS
    }
    ent.data=out; ent.cbs.forEach(f=>f(out,key)); ent.cbs=[];
  };
  img.src=(art?ART[who][art]:null)||("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg));
}
/* Solo se parpadea con un dibujo compatible; no se reutiliza una cara de otra emoción. */
function spriteBlinkDuration(){
  if(!cur)return 0;
  const clip=!cur.pose&&ACTA.getClip(cur.who,"blink:"+cur.mood);
  if(clip)return Number.isFinite(clip.loops)?clip.length*clip.loops:clip.length;
  if(!ART[cur.who])return 140; // dibujo SVG con ojos dibujados por el motor
  const a=artFor(cur.who,cur.mood,cur.pose,0,0),b=artFor(cur.who,cur.mood,cur.pose,0,1);
  return a!==b&&ART[cur.who][b]?140:0;
}
function spriteState(){return spriteClock.tick(gameTime.now(),{blinkDuration:spriteBlinkDuration(),suspended:seqOn});}
function renderSprite(state){
  if(!cur||seqOn)return;
  state=state||spriteState();talk=state.mouth;blink=state.blink;
  const epoch=++spriteRenderEpoch;
  if(cur.who==="ines"&&cur.damageHold&&ACTA.justoDamageAt){
    const f=ACTA.justoDamageAt(gameTime.now()-(cur.damageSince||gameTime.now()));
    if(paintActaFrame(cur.who,f))return;
  }
  if(cur.who==="ines"&&cur.slamHold&&ACTA.justoSlamHoldFrames){
    const f=ACTA.justoSlamFaceAt(state.kind==="talk",state.elapsed);
    if(paintActaFrame(cur.who,f))return;
  }
  if(cur.who==="ines"&&cur.pose==="point"&&ACTA.justoPointAt){
    const f=ACTA.justoPointAt(state.kind==="talk",state.elapsed);
    if(paintActaFrame(cur.who,f))return;
  }
  if(!cur.pose){
    const kind=state.kind,clip=ACTA.getClip(cur.who,kind+":"+cur.mood);
    // En una pausa de una frase, sostener el primer cuadro (cerrado) del clip de habla.
    if(kind==="idle"&&typing&&canTalk&&!(cur.who==="ines"&&cur.mood==="sweat")){
      const speech=ACTA.getClip(cur.who,"talk:"+cur.mood);
      if(speech&&paintActaFrame(cur.who,speech.frames[0]))return;
    }
    if(clip&&paintActaFrame(cur.who,ACTA.sample(clip,state.elapsed).frame))return;
  }
  getFrame(cur.who,cur.mood,cur.pose,talk,blink,(data,key)=>{
    if(epoch===spriteRenderEpoch&&cur&&!seqOn&&key===fkey(cur.who,cur.mood,cur.pose,talk,blink)){
      const c=$("spr").getContext("2d");
      $("sprite").dataset.cerca=key.includes("|cerca|cerca|")?"1":key.includes("|cerca|juicio|")?"2":"";
      if(data instanceof ImageData)putIm(c,data);else{c.clearRect(0,0,256,192);c.drawImage(data,0,0,256,192);}
    }
  });
}
/* Animaciones de entrada/salida de una pose (cuadros sueltos de ART que se pasan antes de quedar en la pose).
   Justo: levanta el brazo al apuntar y lo baja al terminar; se pone los lentes y toma el papel. */
for(let i=1;i<=16;i++){ AMAP.testigo["b"+i]=["b"+i,"b"+i]; AMAP.testigo["k"+i]=["k"+i,"k"+i]; }   // cuadros sueltos de Llavín (colapso y gestos)
const TRANS={ testigo:{ llaves:{in:["k2","k3","k4"], out:["k7","k8"], ms:90} },
  chispita:{ rayo:{in:["rayo1","rayo2","rayo3","rayo4","rayo5","rayo6","rayo7","rayo8","rayo9","rayo10","rayo11"], out:["rayo14","rayo15","rayo16"], ms:70} },   // la pose del rayo
  tadeo:{ carta:{in:["c1","c2","c3","c4","c5","c6","c7","c8","c9","c10","c11","c12"], out:[], ms:160} },   // saca la carta del gorro
  ines:{
  point:{in:["ap2","ap3","ap4","ap5","ap6","ap7","ap8"], out:["ap12","ap13","ap14","ap15","ap16"], ms:45},
  papel:{in:["ld1","ld2","ld3","ld4"], out:["ld4","ld3","ld2","ld1"], ms:170},
  papelThink:{in:["ld1","ld2","ld3","ld4"], out:["ld4","ld3","ld2","ld1"], ms:170} }};
const RAW={}; function rawImg(who,k){ const key=who+"/"+k; if(!RAW[key] && esAtlas(ART[who][k])) RAW[key]=atlasFrame(ART[who][k]);
  if(!RAW[key]){ RAW[key]=respaldoHD(new Image()); RAW[key].src=ART[who][k]; } return RAW[key]; }
Object.keys(TRANS).forEach(w=>Object.values(TRANS[w]).forEach(t=>t.in.concat(t.out).forEach(k=>rawImg(w,k))));
/* Reproduce los clips con el reloj de ACTA Engine. Se conserva la resolución, el atlas y el encuadre del motor actual. */
const SHEET_IMAGES=new Map();
function slamAssetImage(src){
  if(!SHEET_IMAGES.has(src)){const a=new Image();a.src=src;SHEET_IMAGES.set(src,a);}
  return SHEET_IMAGES.get(src);
}
for(const f of [...(ACTA.justoSlamFrames||[]),...(ACTA.justoSlamHoldFrames||[])])if(f.slamAsset)slamAssetImage(f.slamAsset);
function paintActaFrame(who,f){
  const c=$("spr").getContext("2d");
  let im,cc=null;
  if(who==="ines"&&f.pointIndex!==undefined&&ACTA.justoPointImage){
    const a=ACTA.justoPointImage(f);if(!a?.complete||a.naturalWidth!==256||a.naturalHeight!==192)return false;
    c.clearRect(0,0,256,192);if(!ACTA.drawJustoPointNDS(c,a,f,CERCA))return false;
    $("sprite").dataset.cerca=CERCA==="juicio"?"2":CERCA==="cerca"?"1":"";return true;
  }
  if(who==="ines"&&f.damageAsset&&ACTA.justoDamageImage){
    const a=ACTA.justoDamageImage(f.damageAsset);if(!a.complete||!a.naturalWidth)return false;
    c.clearRect(0,0,256,192);if(!ACTA.drawJustoDamageNDS(c,a,f,CERCA))return false;
    $("sprite").dataset.cerca=CERCA==="juicio"?"2":CERCA==="cerca"?"1":"";return true;
  }
  if(who==="ines"&&f.slamAsset){
    const a=slamAssetImage(f.slamAsset);
    if(!a.complete||a.naturalWidth!==384||a.naturalHeight!==384)return false;
    c.clearRect(0,0,256,192);c.save();c.imageSmoothingEnabled=!!HD;
    if(HD)c.imageSmoothingQuality="high";
    ACTA.drawJustoSlamNDS(c,a,f,CERCA);c.restore();
    $("sprite").dataset.cerca=CERCA==="juicio"?"2":CERCA==="cerca"?"1":"";return true;
  }
  if(f.src){
    if(!SHEET_IMAGES.has(f.src)){im=new Image();im.src=f.src;SHEET_IMAGES.set(f.src,im);}else im=SHEET_IMAGES.get(f.src);
    if(!im.complete||!im.naturalWidth)return false;
    if(f.rect[0]+f.rect[2]>im.naturalWidth||f.rect[1]+f.rect[3]>im.naturalHeight)return false;
    c.clearRect(0,0,256,192);c.drawImage(im,...f.rect,0,0,256,192);
    $("sprite").dataset.cerca="";return true;
  }
  if(!ART[who]?.[f.key])return false;
  cc=cercaDe(who,f.key);im=cc?cercaFrame(cc):rawImg(who,f.key);
  if(!im?.complete||("naturalWidth" in im&&!im.naturalWidth))return false;
  $("sprite").dataset.cerca=cc?(CERCA==="cerca"?"1":"2"):"";
  c.clearRect(0,0,256,192);
  if(who==="ines"&&f.sweatLid!==undefined&&ACTA.drawJustoSweat)ACTA.drawJustoSweat(c,im,f,cc?CERCA:"");
  else if(who==="ines"&&f.idlePart!==undefined&&ACTA.paintJustoIdle)ACTA.paintJustoIdle(c,im,f,cc?CERCA:"");
  else c.drawImage(im,0,0,256,192);return true;
}
let seqTimer=null,seqOn=false,seqUntil=0;
function stopSeq(){gameTime.clearInterval(seqTimer);seqTimer=null;seqOn=false;seqUntil=0;}
function playSeq(who,frames,ms){
  stopSeq();if(!frames.length){renderSprite();return;}
  playActaClip(who,ACTA.normalizeClip({frames,frameDuration:ms}));
}
function playActaClip(who,clip,onFrame){
  stopSeq();let index=0,cycle=0,shownAt=null,missAt=null;
  seqOn=true;seqUntil=gameTime.now()+clip.length*clip.loops;
  const draw=()=>{
    const now=gameTime.now(),frame=clip.frames[index];
    if(shownAt!==null){
      if(now-shownAt+1e-6<frame.duration)return;
      index++;shownAt=null;missAt=null;
      if(index>=clip.frames.length){index=0;cycle++;if(cycle>=clip.loops){stopSeq();renderSprite();return;}}
    }
    const next=clip.frames[index];
    const painted=paintActaFrame(who,next);
    if(!painted){
      if(missAt===null)missAt=now;
      if(now-missAt<500){seqUntil=Math.max(seqUntil,now+next.duration);return;}
      console.warn("ACTA: fotograma no disponible",who,next.key||next.src);
    }else {if(typeof ACTA!=="undefined")ACTA.avTrace?.visual("sprite frame",{who,key:next.key,index:next.pointIndex??next.damageIndex??next.slamIndex??index,action:next.event||null});if(next.sound&&typeof SFX[next.sound]==="function")SFX[next.sound]();}
    if(painted&&onFrame)onFrame(next);
    else if(!painted)ACTA.avTrace?.mark("sprite frame missing",{who,key:next.key||next.src,action:next.event||null});
    shownAt=now;missAt=null;
    if(Number.isFinite(clip.loops))seqUntil=now+clip.frames.slice(index).reduce((n,x)=>n+x.duration,0)+(clip.loops-cycle-1)*clip.length;
  };
  draw();if(seqOn)seqTimer=gameTime.setInterval(draw,16);
}
const ULTIMA_POSE={};   // última pose de cada personaje en la escena (se borra al pasar a negro o a una cinemática)
function drawSprite(who,mood,pose){
  const c=$("spr").getContext("2d");
  if(!who){ cur=null; ++spriteRenderEpoch;spriteClock.reset(gameTime.now());talk=blink=0;stopSeq(); c.clearRect(0,0,256,192); for(const k in ULTIMA_POSE) delete ULTIMA_POSE[k]; return; }
  // Si la cámara vuelve a alguien que ya estaba en esa pose (Justo apuntando, otro habla, Justo sigue apuntando),
  // no se repite la animación de entrada: queda con el brazo estirado. Al volver sin pose, tampoco baja el brazo.
  const mismo=cur&&cur.who===who, T=TRANS[who]||{}, antes=mismo?cur.pose:(ULTIMA_POSE[who]??null), ahora=pose||"";
  ULTIMA_POSE[who]=ahora;
  let seq=null;
  if(ahora!==antes && (mismo || T[ahora])){
    if(T[ahora] && !(T[antes] && T[antes].in===T[ahora].in)) seq=[T[ahora].in,T[ahora].ms];          // entra a la pose: animación de entrada
    else if(antes && T[antes] && !T[ahora]) seq=[T[antes].out,T[antes].ms];                           // sale de la pose: animación de salida
  }
  if(!cur||cur.who!==who){ c.clearRect(0,0,256,192);          // entra un personaje nuevo: fundido (salvo corte de cámara)
    const cv=$("spr"); cv.classList.remove("fadein"); void cv.offsetWidth; if(!drawSprite.corte) cv.classList.add("fadein"); }
  const emotion=mood||"normal",samePose=mismo&&cur.mood===emotion&&cur.pose===ahora;
  const slamHold=!!(mismo&&cur.slamHold&&ahora==="slam");
  const damageHold=!!(mismo&&cur.damageHold&&!ahora&&emotion===cur.mood);
  const damageSince=damageHold?cur.damageSince:0;
  cur={who,mood:emotion,pose:ahora,slamHold,damageHold,damageSince};talk=0;blink=0;
  if(!samePose)spriteClock.reset(gameTime.now());else spriteClock.speak(false,gameTime.now());
  if(seq && !drawSprite.sinAnim){
    const pointClip=who==="ines"&&ACTA.justoPointEnter&&(ahora==="point"?ACTA.getClip(who,"action:point"):antes==="point"&&!T[ahora]?ACTA.getClip(who,"action:pointExit"):null);
    if(pointClip)playActaClip(who,pointClip);else playSeq(who,seq[0],seq[1]);
  } else { stopSeq(); renderSprite(); }
  getFrame(who,cur.mood,cur.pose,1,0); getFrame(who,cur.mood,cur.pose,0,1);
}
function setSpeech(active){spriteClock.speak(!!active&&!!cur,gameTime.now());renderSprite();}
/* precarga de todos los cuadros para que el corte de cámara sea instantáneo */
Object.keys(AMAP).forEach(who=>Object.keys(AMAP[who]).forEach(k=>{
  if(k.startsWith("pose:")){ getFrame(who,"normal",k.slice(5),0,0); getFrame(who,"normal",k.slice(5),1,0); }
  else { getFrame(who,k,"",0,0); getFrame(who,k,"",1,0); getFrame(who,k,"",0,1); }
}));
// Un único reloj de sprites. Las acciones mantienen prioridad y el texto no gobierna los clips.
gameTime.setInterval(()=>{
  if(!cur)return;
  const state=spriteState();if(seqOn)return;
  const clip=!cur.pose&&ACTA.getClip(cur.who,state.kind+":"+cur.mood);
  if(cur.damageHold||cur.slamHold||(cur.who==="ines"&&cur.pose==="point")||state.mouth!==talk||state.blink!==blink||clip)renderSprite(state);
},ndsFrames(1),"system");
$("box").onclick=()=>{if(evAcquire&&REC.view==="grid"){closeRecord();return;}if(recordPhase!=="closed")return;if(mode==="dialog"){ verdict.clear&&$("verdict").style.display==="flex"&&!busy&&verdict.clear(); advance(); } else if(mode==="cross"){advanceCrossText();}else if(mode==="direct"){if(!busy&&typing)typeText.finish();else if(typeText.pending&&!busy)typeText.pending();} };
$("recBtn").onclick=()=>{ if(busy) return; if(mode==="cross") openRecord("pruebas"); else if(mode==="present") openRecord(X.prompt.tab,X.prompt.prompt); else openRecord(); };
$("muteBtn").onclick=()=>{ muted=!muted; if(master) master.gain.value=muted?0:.8; musicEls.forEach(m=>m.muted=muted);preparedSFX.forEach(m=>m.muted=muted); $("muteBtn").textContent=muted?"🔇":"🔊"; };
document.addEventListener("keydown",e=>{
  if(recordPhase!=="closed"){
   if(["Escape","Enter"," ","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Tab","p","P"].includes(e.key))e.preventDefault();
   if(recordPhase!=="open"||!recordCurrent())return;
   if(evAcquire&&!recordInspection&&REC.view==="grid"&&e.key===" "&&!e.repeat){closeRecord();return;}
   const action=ACTA.ndsFlow.recordKey(e.key,e.repeat,recordInspection?"inspect":REC.view,recordCanPresent());
   if(action==="inspectClose")closeRecordInspection();
   else if(action==="inspectPrevious")recordInspectMove(-1);
   else if(action==="inspectNext")recordInspectMove(1);
   else if(!recordUsable())return;
   else if(action==="back")recordBack();
   else if(action==="close"&&mode!=="present"&&mode!=="silpresent")closeRecord(()=>{if(mode==="invpresent")invMenu();});
   else if(["left","right","up","down"].includes(action))recordMove(action);
   else if(action==="detail")recordSelect(REC.sel);
   else if(action==="present")recordConfirm();
   else if(action==="tab")recordSwitch();
   return;
  }
  if(e.key===" "||e.key==="Enter"){e.preventDefault();if(mode==="cross"&&crossReady())move(1);else $("box").onclick();}
  if(mode==="cross"){ if(e.key==="ArrowLeft") move(-1); if(e.key==="ArrowRight") move(1); if(!e.repeat&&e.key.toLowerCase()==="l")press(); if(!e.repeat&&e.key.toLowerCase()==="r"&&crossReady())openRecord("pruebas"); }
});
$("saveBtn").onclick=()=>{ if($("title").style.display==="none") saveGame(true); };
$("contBtn").onclick=()=>prepararInicio(()=>{$("title").style.display="none";continueGame();});
$("startBtn").onclick=()=>prepararInicio(()=>{$("title").style.display="none";resetGame();run();});
/* portada: elegir caso */
function selectCase(id){
  const c=useCase(id); SAVEKEY="actacero_"+CASO_ID+"_v"+(c.guardado||1);   // guardado: sube cuando el guion cambia de forma
  $("casoSub").textContent="CASO "+(c.numero||"")+" · "+(c.titulo||"").toUpperCase(); $("casoIntro").textContent=c.intro||"";
  $("contBtn").style.display=loadSave()?"":"none";
  document.querySelectorAll("#casoSel button").forEach(b=>b.classList.toggle("on",b.dataset.c===CASO_ID));
  SCRIPT.forEach(s=>{ if(s.cmd==="cine"){ if(s.img) new Image().src=hdSrc(s.img); (s.anims||[]).forEach(a=>new Image().src=hdSrc(a.src)); } });   // precarga de la cinemática
  precargarHojas();
  try{ localStorage.setItem("actacero_caso",CASO_ID); }catch(e){}
  resetGame();
}
/* Portada: elegir calidad de imagen (se guarda y la página se recarga para dibujar en esa resolución) */
if(HD_DISPONIBLE) (()=>{ const d=document.createElement("div"); d.id="calidad";
  d.innerHTML=`<button data-hd="1" class="${HD?"on":""}">✨ Versión HD</button><button data-hd="0" class="${HD?"":"on"}">🎮 Versión NDS</button>`;
  $("casoSel").after(d);
  d.querySelectorAll("button").forEach(b=>b.onclick=()=>{ const v=b.dataset.hd==="1"; if(v===HD) return;
    try{ localStorage.setItem("actacero_hd", v?"1":"0"); }catch(e){} location.reload(); }); })();
$("casoSel").innerHTML=Object.entries(CASOS).map(([id,c])=>`<button data-c="${id}">Caso ${c.numero}</button>`).join("");
document.querySelectorAll("#casoSel button").forEach(b=>b.onclick=()=>selectCase(b.dataset.c));
{ let last="caso1"; try{ last=localStorage.getItem("actacero_caso")||"caso1"; }catch(e){} selectCase(last); }
