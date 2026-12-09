/* =====================================================================
   PARTE 4: MOTOR
   ===================================================================== */
const $=id=>document.getElementById(id);
const MAXH=5;
const requestedCase=typeof location!=="undefined"?new URLSearchParams(location.search).get("case"):null;
const activeCase=ACTA.listCases().find(c=>c.id===requestedCase)||ACTA.listCases()[0];
const {characters:CHARS,extraEvidence:EVX={},profiles:PROFILES,evidenceImages:EVIMG={},crosses:CROSS,wrong:WRONG=[],script:SCRIPT}=activeCase;
const EVIDENCE=ACTA.clone(activeCase.evidence),EV0=EVIDENCE.length;
let stableSave=null,retrySave=null;
const saveStore=new ACTA.SaveStore({getItem:k=>localStorage.getItem(k),setItem:(k,v)=>localStorage.setItem(k,v),removeItem:k=>localStorage.removeItem(k)},activeCase.id,activeCase.version||1);
let G={}, pc=0, checkpoint=0, mode="idle", waiting=null, typing=false, tTimer=null, X=null, busy=false;

function resetGame(){
  clearTimeout(tTimer);hideEv();closeRecord();EVIDENCE.splice(EV0);
  G={notes:{},health:MAXH,nocap:false,pos:"negro"};pc=checkpoint=0;stableSave=retrySave=null;
  mode="idle";waiting=null;typing=false;X=null;busy=false;canTalk=false;
  drawSprite(null);$("stage").className="pos-negro";drawBG("negro");drawHealth();
}
function drawHealth(hit){
  $("health").innerHTML=Array.from({length:MAXH},(_,i)=>`<i class="${i<G.health?"":"off"} ${hit&&i===G.health?"hit":""}">!</i>`).join("");
}

/* escena */
function setScene(pos, who, mood, pose){
  const st=$("stage");
  if(pos && pos!==G.pos){
    st.className="pos-"+pos; G.pos=pos; drawBG(pos);
    st.classList.remove("pan"); void st.offsetWidth; st.classList.add("pan");
  }
  const sp=$("sprite");
  if(who===undefined) return;
  if(who===null){ drawSprite(null); return; }
  drawSprite(who,mood,pose);
  sp.classList.toggle("flip", G.pos==="fiscalia");
}
function anim(name){
  if(playSpriteAction(name))return;
  const sp=$("sprite"), st=$("stage");
  sp.classList.remove("slam","jump","jumpL","tremble"); void sp.offsetWidth;
  if(name==="slam"){ sp.classList.add("slam"); SFX.slam(); shake(); }
  if(name==="hit"){ sp.classList.add(G.pos==="fiscalia"?"jumpL":"jump"); SFX.hit(); shake(); flash(); }
  if(name==="jump"){ sp.classList.add("jump"); SFX.hit(); }
  if(name==="tremble"){ sp.classList.add("tremble"); shake(); }
}
function shake(){ const g=$("stage"); g.classList.remove("shakeS"); void g.offsetWidth; g.classList.add("shakeS"); }
function flash(red){ const f=$("flash"); f.className=""; void f.offsetWidth; f.className="on"+(red?" red":""); }

/* texto con efecto máquina de escribir */
function parseText(t){
  const out=[]; let cls=""; let i=0;
  while(i<t.length){
    if(t.startsWith("[r]",i)){ cls="r"; i+=3; continue; }
    if(t.startsWith("[/r]",i)){ cls=""; i+=4; continue; }
    out.push({ch:t[i],cls}); i++;
  }
  return out;
}
function typeText(t, style, voice, done){
  const el=$("text"); el.className=style||""; el.innerHTML="";
  const chars=parseText(t); el.style.fontSize=""; el.textContent=t.replace(/\[\/?r\]/g,""); if(el.scrollHeight>el.clientHeight+2) el.style.fontSize="3.6cqw"; el.innerHTML=""; let i=0, span=null, spanCls=null; typing=true; $("next").classList.remove("on");
  clearTimeout(tTimer);
  const finish=()=>{ clearTimeout(tTimer); setTalk(0); el.innerHTML=chars.map(c=>c.cls?`<span class="r">${esc(c.ch)}</span>`:esc(c.ch)).join(""); typing=false; if(clipSet())syncClip();else renderSprite(); done&&done(); };
  typeText.finish=finish;
  const step=()=>{
    if(i>=chars.length){ finish(); return; }
    const c=chars[i];
    if(!span||spanCls!==c.cls){ span=document.createElement("span"); if(c.cls) span.className=c.cls; spanCls=c.cls; el.appendChild(span); }
    span.textContent+=c.ch;
    if(c.ch!==" " && i%2===0) voice==="type"?SFX.type():SFX.blip(voice);
    if(canTalk && i%3===0) setTalk((i/3)%2===0);
    i++;
    const d = ".!?".includes(c.ch) && chars[i] && chars[i].ch===" " ? 260 : c.ch===","? 120 : 26;
    tTimer=setTimeout(step,d);
  };
  step();
}
function esc(s){ return s.replace(/&/g,"&amp;").replace(/</g,"&lt;"); }

/* una línea de diálogo */
/* ---------- Pruebas en pantalla ---------- */
let evPanelTTL=0, evBoxTTL=0;
function evPic(it){ return EVIMG[it.id]?`<img src="${EVIMG[it.id]}">`:(it.icon||miniFace(it.who)||""); }
function showEvPanel(it,by){        // panel que baja cuando una prueba entra al expediente
  const p=$("evpanel"); p.querySelector(".pic").innerHTML=evPic(it); p.querySelector(".nm").textContent=it.name;
  p.querySelector(".ds").textContent="Tipo: Prueba"+(by?"\nAportada por "+by+".":"")+"\n"+it.desc.split(". ")[0].slice(0,90)+".";
  p.classList.add("on"); evPanelTTL=2; SFX.ding();
}
function showEvBox(id,ttl){         // recuadro con la prueba de la que se está hablando
  const it=EVIDENCE.find(e=>e.id===id)||PROFILES.find(e=>e.id===id); if(!it) return;
  const b=$("evbox"); b.innerHTML=evPic(it); b.classList.add("on"); evBoxTTL=ttl||4;
}
function hideEv(){ evPanelTTL=evBoxTTL=0; $("evpanel").classList.remove("on"); $("evbox").classList.remove("on"); }
function tickEv(l){
  if(evBoxTTL>0){ if(--evBoxTTL<=0) $("evbox").classList.remove("on"); }
  const b=$("evbox"); b.classList.toggle("L",G.pos==="fiscalia"); b.classList.toggle("R",G.pos!=="fiscalia");
}
function evBeat(it,by,done){
  EVIDENCE.push(it); showEvPanel(it,by);
  $("name").textContent=""; canTalk=false; mode="dialog"; renderControls();
  waiting=()=>{ $("evpanel").classList.remove("on"); busy=true; setTimeout(()=>{ busy=false; done(); },320); };
  typeText("«"+it.name+"» se agregó al expediente.","narr","type",()=>{ if(mode==="dialog") $("next").classList.add("on"); });
}
function say(l, done){
  if(l.evidence && EVX[l.evidence] && !EVIDENCE.find(e=>e.id===l.evidence)){
    const d0=done, it=EVX[l.evidence], by=l.who?CHARS[l.who].name:""; done=()=>evBeat(it,by,d0);
  }
  const go=()=>{
    const ch=l.who?CHARS[l.who]:null;
    const pos=l.pos || (ch?ch.pos:G.pos);
    setScene(pos, l.who?l.who:(l.pos?null:undefined), l.mood, l.pose);
    if(l.music!==undefined) music(l.music);
    if(l.anim) anim(l.anim);
    tickEv(l);
    if(l.damage) takeDamage();
    if(l.read){ G.notes[l.read[0]]=l.read[1]; SFX.ding(); showEvBox(l.read[0],3); }
    $("name").textContent = ch ? ch.name : "";
    const think = l.text.startsWith("("); canTalk = !!l.who && !think;
    const style = l.cross ? "cross" : think ? "think" : !l.who ? "narr" : "";
    mode="dialog"; renderControls();
    waiting=done;
    typeText(l.text, style, ch?ch.voice:(l.who===null?700:700), ()=>{ if(mode==="dialog") $("next").classList.add("on"); });
  };
  if(l.bubble) showBubble(l.bubble, go); else go();
}
function play(lines, done){ let i=0; const nx=()=>{ if(i>=lines.length){ done&&done(); return; } say(lines[i++], nx); }; nx(); }
function advance(){
  if(busy) return;
  if(typing){ typeText.finish(); return; }
  if(mode==="dialog" && waiting){ const w=waiting; waiting=null; w(); }
}
function showBubble(kind, then){
  busy=true; const b=$("bubble"); b.innerHTML=bubbleSVG(kind); b.style.display="flex";
  kind==="momento"?SFX.hold():SFX.objection(); shake(); flash();
  setTimeout(()=>{ b.style.display="none"; busy=false; then(); }, 900);
}
function takeDamage(){
  G.health=Math.max(0,G.health-1); SFX.damage(); flash(true); shake(); drawHealth(true);
}

/* ejecutor del guion */
/* ---------- Guardado (queda en este navegador) ---------- */
let toastT=null;
function toast(t){const el=$("toast");el.textContent=t;el.style.display="block";clearTimeout(toastT);toastT=setTimeout(()=>el.style.display="none",1600);}
function snapshot(){return ACTA.clone({pc,health:G.health,notes:G.notes,nocap:G.nocap,ev:EVIDENCE.slice(EV0).map(v=>v.id),music:curTrack,pos:G.pos,portrait:cur,checkpoint:retrySave});}
function validSave(v){return !!(v&&Number.isInteger(v.pc)&&v.pc>=0&&v.pc<SCRIPT.length&&Number.isInteger(v.health)&&v.health>=1&&v.health<=MAXH&&Array.isArray(v.ev));}
function saveGame(manual){if(!stableSave||mode==="end"||mode==="gameover"){if(manual)toast("No hay punto de guardado");return false;}const ok=saveStore.write(stableSave);if(manual)toast(ok?"Guardado en el último punto del guion":"No se pudo guardar aquí");return ok;}
function loadSave(){const v=saveStore.read();if(v)return validSave(v)?v:null;try{const l=activeCase.legacySaveKey&&JSON.parse(localStorage.getItem(activeCase.legacySaveKey)||"null");return validSave(l)?l:null;}catch(e){return null;}}
function clearSave(){saveStore.clear();try{if(activeCase.legacySaveKey)localStorage.removeItem(activeCase.legacySaveKey);}catch(e){}}
function restoreSnapshot(s,{retry=false}={}){resetGame();G.health=retry?MAXH:s.health;G.notes=ACTA.clone(s.notes||{});G.nocap=!!s.nocap;for(const id of new Set(s.ev))if(EVX[id])EVIDENCE.push(EVX[id]);pc=s.pc;retrySave=validSave(s.checkpoint)?ACTA.clone(s.checkpoint):null;checkpoint=retrySave?retrySave.pc:pc;setScene(s.pos||"negro",s.portrait?.who||null,s.portrait?.mood,s.portrait?.pose);music(s.music||null);drawHealth();run();}
function continueGame(){const v=loadSave();if(v)restoreSnapshot(v);else{resetGame();run();}}
function rememberCheckpoint(){checkpoint=pc-1;retrySave=ACTA.clone({...stableSave,checkpoint:null});}
function run(){if(G.health<=0){gameOver();return;}if(pc>=SCRIPT.length){clearSave();mode="end";renderControls();return;}stableSave=snapshot();saveGame(false);const st=SCRIPT[pc++];if(st.cmd){if(!CMD[st.cmd])throw Error("Comando desconocido: "+st.cmd);CMD[st.cmd](st,run);}else say(st,run);}
const CMD = {
  music(st,done){ music(st.track); done(); },
  location(st,done){
    setScene(st.pos||G.pos, null);
    const o=$("loc"), d=o.querySelector("div"); o.style.display="flex"; d.textContent="";
    $("name").textContent=""; $("text").textContent=""; mode="loc"; renderControls();
    let i=0; busy=true;
    const t=setInterval(()=>{ d.textContent=st.text.slice(0,++i); if(st.text[i-1]!==" "&&st.text[i-1]!=="\n") SFX.type();
      if(i>=st.text.length){ clearInterval(t); setTimeout(()=>{ busy=false; o.style.display="none"; done(); },1200); } },55);
  },
  gavel(st,done){
    const o=$("gavel"); o.style.display="flex"; busy=true;
    o.innerHTML=`<svg viewBox="0 0 400 260"><rect x="110" y="200" width="180" height="40" rx="8" fill="#6b4224"/><rect x="130" y="190" width="140" height="16" rx="6" fill="#8a5a30"/>
      <g id="hammer"><rect x="236" y="40" width="14" height="150" rx="6" fill="#8a5a30" transform="rotate(-50 240 40)"/><rect x="150" y="120" width="110" height="48" rx="10" fill="#5a3418" transform="rotate(-50 240 40)"/></g></svg>`;
    $("name").textContent=""; $("text").textContent=""; mode="loc"; renderControls();
    [0,300,600].forEach(ms=>setTimeout(SFX.knock,ms+230));
    setTimeout(()=>{ o.style.display="none"; busy=false; done(); },1300);
  },
  cross(st,done){
    rememberCheckpoint();
    const def=CROSS[st.ref];
    X={def, list:def.statements.filter(s=>!s.hidden), idx:0, hinted:false, done};
    music("corte");
    titleCard("— Testimonio —", def.title, ()=>{
      play(X.list.map(s=>({who:def.who||"testigo",mood:s.mood,text:s.text})), ()=>{
        titleCard("— Contrainterrogatorio —", def.title, ()=>{
          music(def.music||"interrogatorio");
          play(def.tutorial||[], showStatement);
        });
      });
    });
  },
  choice(st,done){
    rememberCheckpoint();
    const ask=()=>say({who:st.who,mood:st.mood,text:st.text}, ()=>{
      mode="choice"; $("next").classList.remove("on");
      X={choice:st, pick:i=>{ const o=st.options[i]; if(o.ok) play(st.ok||[],done); else play(o.w||[],ask); }};
      renderControls();
    });
    ask();
  },
  present(st,done){
    rememberCheckpoint();
    say({who:st.who,mood:st.mood,text:st.text}, ()=>{
      mode="present"; renderControls();
      $("next").classList.remove("on");
      X={prompt:st, done};
      openRecord(st.tab, st.prompt);
    });
  },
  breakdown(st,done){
    music(null); busy=true; mode="loc"; renderControls();
    setScene(st.pos||"estrado",st.who||"testigo",st.mood||"break");
    if(playSpriteAction(st.action||"breakdown")){ $("name").textContent="";$("text").textContent="";setTimeout(()=>{busy=false;done();},st.duration||clipDuration(st.action||"breakdown"));return; }
    $("name").textContent=""; $("text").textContent="";
    const sp=$("sprite"); sp.classList.add("tremble"); SFX.breakdown();
    const cap=$("cap"); cap.innerHTML=CAP_SVG; cap.style.display="block"; cap.style.animation="none"; void cap.offsetWidth; cap.style.animation="";
    G.nocap=true;
    let n=0; const iv=setInterval(()=>{ shake(); flash(n%2); if(++n>5) clearInterval(iv); },200);
    setTimeout(()=>{ sp.classList.remove("tremble"); sp.classList.add("fall"); SFX.thud(); },1300);
    setTimeout(()=>{ cap.style.display="none"; flash(); setScene("negro",null); sp.classList.remove("fall"); },2500);
    setTimeout(()=>{ busy=false; done(); },3100);
  },
  verdict(st,done){ verdict(st.text, st.good, ()=>{ mode="dialog"; waiting=done; $("next").classList.add("on"); }); },
  end(){ clearSave(); mode="end"; renderControls(); },
};

function titleCard(t1,t2,done){
  busy=true; const o=$("tcard"); o.innerHTML=`<div class="band"><div class="t1">${t1}</div><div class="t2">${t2}</div></div>`;
  o.style.display="flex"; SFX.whoosh(); mode="loc"; renderControls();
  setTimeout(()=>{ o.style.display="none"; busy=false; done(); },1850);
}
function verdict(text, good, done){
  const o=$("verdict"); o.className="ov "+(good?"good":"bad"); o.innerHTML=""; o.style.display="flex"; busy=true; mode="loc"; renderControls();
  $("name").textContent=""; $("text").textContent="";
  const words=text.split(" "); let k=0;
  words.forEach((w,wi)=>{ const wrap=document.createElement("div"); wrap.style.display="flex"; wrap.style.margin="0 14px";
    [...w].forEach(ch=>{ const s=document.createElement("span"); s.textContent=ch; s.style.animationDelay=(k*.13)+"s"; wrap.appendChild(s); setTimeout(SFX.thud,k*130+120); k++; });
    o.appendChild(wrap); });
  setTimeout(()=>{
    if(good){ SFX.knock(); setTimeout(SFX.knock,250); for(let i=0;i<70;i++){ const c=document.createElement("div"); c.className="conf";
      c.style.left=Math.random()*100+"%"; c.style.background=["#f2c14e","#6dff8e","#ff6b5a","#6cc6ff","#fff"][i%5]; c.style.animationDelay=Math.random()*.8+"s"; o.appendChild(c);} }
    busy=false; done && done();
  }, k*130+500);
  const clear=()=>{ o.style.display="none"; };
  verdict.clear=clear;
}

/* contrainterrogatorio */
function showStatement(){
  mode="cross";
  const s=X.list[X.idx];
  const W=X.def.who||"testigo";
  setScene("estrado",W, s.mood||"normal");
  $("name").textContent=CHARS[W].name;
  renderControls();
  canTalk=true; typeText(s.text,"cross",CHARS[W].voice);
}
function move(d){
  if(busy) return;
  if(d>0 && X.idx===X.list.length-1){
    X.idx=0;
    if(!X.hinted && X.def.loopHint){ X.hinted=true; play(X.def.loopHint, showStatement); return; }
  } else X.idx=(X.idx+d+X.list.length)%X.list.length;
  showStatement();
}
function press(){
  if(busy) return;
  const s=X.list[X.idx];
  const lines=s.press.map((l,i)=>i===0?Object.assign({bubble:"momento"},l):l);
  if(s.ends){ const done=X.done; X=null; play(lines, done); return; }
  play(lines, ()=>{
    if(s.adds && !X.list.find(x=>x.id===s.adds)){
      const ns=X.def.statements.find(x=>x.id===s.adds);
      X.list.splice(X.idx+1,0,ns); X.idx++;
      SFX.ding();
      play([{who:null,text:"Se agregó una nueva declaración al testimonio."}], showStatement);
    } else showStatement();
  });
}
function presentItem(id){
  closeRecord(); showEvBox(id,5);
  if(mode==="present"){
    const p=X.prompt;
    if([].concat(p.answer).includes(id)){ const d=X.done; play(p.ok, d); }
    else play(p.wrong||activeCase.wrongPresent||[{who:"ines",bubble:"mire",pose:"point",anim:"slam",text:"¡Mire esto, Su Señoría!"},
               {who:"jueza",mood:"serious",text:"...¿Y eso qué tiene que ver, abogado?"},
               {who:"fiscal",mood:"smug",pose:"cafe",text:"Hmph. Novato. *sorbo*"},
               {who:"jueza",mood:"disappoint",damage:true,text:"Se lo descontaré a la defensa."},
   {who:"ines",mood:"shock",anim:"hit",text:"(¡Aaagh! ¡Me equivoqué!)"}],
              ()=>{ if(G.health<=0) return gameOver(); pc=checkpoint; run(); });
    return;
  }
  const s=X.list[X.idx];
  if(s.contra && [].concat(s.contra).includes(id)){ const done=X.done; X=null; play(s.contraLines, done); }
  else play(WRONG[Math.floor(Math.random()*WRONG.length)]||[{who:null,damage:true,text:"La prueba no contradice la declaración."}], ()=>{ if(G.health<=0) return gameOver(); showStatement(); });
}
function gameOver(){
  music(null);
  play(activeCase.gameOverLines||[{who:"jueza",mood:"serious",text:"La defensa ha perdido toda credibilidad ante este tribunal."},
        {who:"jueza",mood:"serious",text:"Se declara al acusado..."}], ()=>{
    verdict("CULPABLE", false, ()=>{
      mode="gameover"; renderControls();
    });
  });
}

/* expediente */
let recTab="pruebas";
function openRecord(tab, prompt){
  if(busy) return;
  recTab=tab||recTab;
  const canPresent = mode==="cross"||mode==="present";
  const items = recTab==="pruebas" ? EVIDENCE : PROFILES;
  let sel=null;
  $("mbox").innerHTML=`<div id="mhead"><h2>Expediente</h2><div class="tabs"><button data-t="pruebas" class="${recTab==="pruebas"?"on":""}">Pruebas</button><button data-t="perfiles" class="${recTab==="perfiles"?"on":""}">Perfiles</button></div></div>
    ${prompt?`<div id="mprompt">${prompt}</div>`:""}
    <div class="grid">${items.map((it,i)=>`<div class="card" data-i="${i}"><div class="ic">${EVIMG[it.id]?`<img src="${EVIMG[it.id]}" style="height:100%;image-rendering:pixelated">`:(it.icon||miniFace(it.who))}</div><div class="nm">${it.name}</div></div>`).join("")}</div>
    <div id="mdesc">Toca un elemento para examinarlo.</div>
    <div class="row">${mode==="present"?"":`<button id="mclose">Volver</button>`}${canPresent?`<button class="obj" id="mact" style="opacity:.5">¡Presentar!</button>`:""}</div>`;
  $("modal").style.display="flex";
  $("mbox").querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>{ recTab=b.dataset.t; openRecord(recTab,prompt); });
  $("mbox").querySelectorAll(".card").forEach(card=>card.onclick=()=>{
    $("mbox").querySelectorAll(".card").forEach(c=>c.classList.remove("sel"));
    card.classList.add("sel"); sel=items[+card.dataset.i]; $("mdesc").innerHTML=(EVIMG[sel.id]?`<img src="${EVIMG[sel.id]}" style="float:left;width:19cqw;margin:0 2cqw .5cqw 0;image-rendering:pixelated">`:"")+esc(sel.desc)+((G.notes[sel.id]||sel.read)?"\n<span style=\"color:var(--blue)\">▸ Lectura actual: "+esc(G.notes[sel.id]||sel.read)+"</span>":"");
    const a=$("mact"); if(a) a.style.opacity=1;
  });
  const c=$("mclose"); if(c) c.onclick=closeRecord;
  const a=$("mact"); if(a) a.onclick=()=>{ if(sel) presentItem(sel.id); };
}
function miniFace(who){ if(ART[who]) return `<img src="${ART[who].face}" style="height:9cqw;image-rendering:pixelated">`; return sprite(who,"normal",null,0,0).replace('viewBox="0 0 256 192"','viewBox="96 2 64 72" shape-rendering="crispEdges"'); }
function closeRecord(){ $("modal").style.display="none"; }

/* botones */
function renderControls(){
  const c=$("controls"); c.innerHTML="";
  const add=(t,cls,fn,parent)=>{ const b=document.createElement("button"); b.innerHTML=t; if(cls) b.className=cls; b.onclick=fn; (parent||c).appendChild(b); return b; };
  const row=cls=>{ const d=document.createElement("div"); d.className=cls; c.appendChild(d); return d; };
  if(mode==="dialog"){
    add("▶","adv",()=>$("box").onclick());
  } else if(mode==="cross"){
    const a=row("rowA"); add("¡Un<br>momento!","hold",press,a); add("¡Presentar!","obj",()=>openRecord("pruebas"),a);
    const b=row("rowB"); add("◀","nav",()=>move(-1),b);
    const dots=document.createElement("div"); dots.id="dots";
    X.list.forEach((_,i)=>{ const d=document.createElement("div"); d.className="dot"+(i===X.idx?" cur":""); dots.appendChild(d); }); b.appendChild(dots);
    add("▶","nav",()=>move(1),b);
  } else if(mode==="choice"){
    X.choice.options.forEach((o,i)=>add(o.t,"opt",()=>X.pick(i)));
  } else if(mode==="present"){
    add("📁 Abrir expediente<br>para presentar","obj wide",()=>openRecord(X.prompt.tab, X.prompt.prompt));
  } else if(mode==="gameover"){
    add("↺ Reintentar desde el último testimonio","gold",()=>{ verdict.clear&&verdict.clear(); if(retrySave)restoreSnapshot(retrySave,{retry:true});else{resetGame();run();} });
  } else if(mode==="end"){
    add("↺ Jugar de nuevo","gold",()=>{ verdict.clear&&verdict.clear(); resetGame(); run(); });
  }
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
  if(!SCN[k]){ const im=new Image(); SCN[k]=im; im.onload=()=>{ if(G.pos===pos) drawBG(pos); }; im.src=src; } return SCN[k]; }
function drawBG(pos){
  const c=$("bg").getContext("2d"), d=$("desk").getContext("2d");
  c.clearRect(0,0,256,192); d.clearRect(0,0,256,192);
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
  } else R(c,0,0,256,192,"#000");
  const bi=scnImg("bg",pos), di=scnImg("desk",pos);
  if(bi&&bi.complete&&bi.naturalWidth) c.drawImage(bi,0,0);
  if(di&&di.complete&&di.naturalWidth){ d.clearRect(0,0,256,192); d.drawImage(di,0,0); }
}
["lobby","defensa","fiscalia","estrado","juez"].forEach(p=>{ scnImg("bg",p); scnImg("desk",p); });
/* Ilustraciones de personajes (prueba): si existe ART[personaje], reemplaza al dibujo por código */

/* Qué celda de la hoja usa cada emoción: [callado, hablando, parpadeo] */
const AMAP={
  ines:{normal:["base","talk"],serious:["base","talk"],smug:["smug","smugTalk"],smile:["smug","smugTalk"],sweat:["sweat","sweatTalk"],shock:["shock","shockTalk"],think:["think","thinkTalk"],angry:["angry","angryTalk"],down:["down","downTalk"],"pose:point":["point","pointTalk"]},
  fiscal:{normal:["base","talk"],serious:["base","talk"],smug:["smug","smugTalk"],smile:["smug","smugTalk"],shock:["shock","shockTalk"],sweat:["sweat","sweatTalk"],angry:["angry","angryTalk"],disdain:["cross","crossTalk"],"pose:point":["point","pointTalk"],"pose:cafe":["cafe","cafeTalk"]},
  testigo:{normal:["base","talk"],smile:["proud","proudTalk"],smug:["smug","smugTalk"],sweat:["sweat","sweatTalk"],shock:["shock","shockTalk"],angry:["angry","angryTalk"],break:["break","breakTalk"],cry:["cry","cryTalk"]},
  jueza:{normal:["base","talk"],serious:["serious","seriousTalk"],shock:["shock","shockTalk"],think:["think","thinkTalk"],smile:["smile","smileTalk"],confused:["confused","confusedTalk"],disappoint:["disappoint","disappointTalk"],gavel:["gavel","gavelTalk"]},
  cote:{normal:["base","talk"],smile:["happy","happyTalk"],eat:["happy","happyTalk"],excited:["excited","excitedTalk"],think:["think","thinkTalk"],serious:["serious","seriousTalk"],sweat:["sweat","sweatTalk"],worried:["sweat","sweatTalk"],shock:["shock","shockTalk"],pout:["pout","poutTalk"]},
  tomas:{normal:["base","talk"],sweat:["sweat","sweatTalk"],cry:["cry","cryTalk"],beg:["beg","begTalk"],shock:["shock","shockTalk"],down:["down","downTalk"],angry:["indignant","indignantTalk"],smile:["happy","happyTalk"]},
};
function artFor(who,mood,pose,m,b){ const A=ART[who]; if(!A) return null; const M=AMAP[who]; if(!M)return null;
  if(pose==="cafe"&&(mood==="shock"||mood==="sweat")) pose="";
  let e=(pose&&M["pose:"+pose])||M[mood]||M.normal; if(typeof e==="string") e=[e];
  return m?(e[1]||e[0]):((b&&e[2])||e[0]); }
const SPR={}; let cur=null, talk=0, blink=0, canTalk=false;
const off=document.createElement("canvas"); off.width=1024; off.height=768;
function fkey(who,mood,pose,m,b){ const a=artFor(who,mood,pose,m,b); return a ? who+"|art|"+a : [who,mood,pose,G.nocap,m,b].join("|"); }
function getFrame(who,mood,pose,m,b,cb){
  const key=fkey(who,mood,pose,m,b);
  let ent=SPR[key];
  if(ent){ if(ent.data||ent.failed){ cb&&cb(ent.data,key); } else if(cb) ent.cbs.push(cb); return; }
  ent=SPR[key]={data:null,cbs:cb?[cb]:[]};
  const art=artFor(who,mood,pose,m,b); const svg=art?null:sprite(who,mood,pose,m,b).replace("<svg ",'<svg width="1024" height="768" shape-rendering="crispEdges" ');
  const img=new Image();
  const fail=()=>{ent.failed=true;ent.cbs.splice(0).forEach(f=>f(null,key));};img.onerror=fail;
  img.onload=()=>{
    if(art){ ent.data=img; ent.cbs.forEach(f=>f(img,key)); ent.cbs=[]; return; }
    const o=off.getContext("2d",{willReadFrequently:true}); o.clearRect(0,0,1024,768); o.imageSmoothingEnabled=false; o.drawImage(img,0,0,1024,768);
    let src; try{ src=o.getImageData(0,0,1024,768).data; }catch(e){fail();return;}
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
function renderSprite(){
  if(!cur) return;
  getFrame(cur.who,cur.mood,cur.pose,talk,blink,(data,key)=>{
    if(cur && key===fkey(cur.who,cur.mood,cur.pose,talk,blink)) { const c=$("spr").getContext("2d");
      if(data instanceof ImageData) c.putImageData(data,0,0); else if(data){ c.clearRect(0,0,256,192); c.drawImage(data,0,0); } }
  });
}
/* Reproductor de clips; compatibilidad con los pares de sprites antiguos. */
const clipImages=new Map();let ticket=0,actionActive=false,blinkAt=0;
function loadClipImage(src,cb){
  let entry=clipImages.get(src);if(entry){if(entry.status==="ready")cb(entry.img);else if(entry.status==="loading")entry.callbacks.push(cb);else cb(null);return;}
  const img=new Image();entry={img,status:"loading",callbacks:[cb]};clipImages.set(src,entry);
  const finish=ok=>{entry.status=ok?"ready":"error";entry.callbacks.splice(0).forEach(f=>f(ok?img:null));};img.onload=()=>finish(true);img.onerror=()=>finish(false);img.src=src;
}
function paintClip(frame){const n=++ticket;loadClipImage(frame.src,img=>{if(n!==ticket||!cur)return;if(!img){renderSprite();return;}const c=$("spr").getContext("2d");c.clearRect(0,0,256,192);c.imageSmoothingEnabled=false;if(frame.rect)c.drawImage(img,...frame.rect,frame.x??0,frame.y??0,frame.width??frame.rect[2],frame.height??frame.rect[3]);else c.drawImage(img,frame.x??0,frame.y??0,frame.width??256,frame.height??192);});}
function clipSet(){
  if(!cur)return null;
  const config=ACTA.getAnimations(cur.who),group=config?.["pose:"+cur.pose]||config?.[cur.mood]||config?.normal||{};
  const A=ART[cur.who],idle=A?.[artFor(cur.who,cur.mood,cur.pose,0,0)],speech=A?.[artFor(cur.who,cur.mood,cur.pose,1,0)];
  if(!idle&&!Object.keys(group).length)return null;
  return {...(idle?{idle:{frames:[idle],loop:true},talk:{frames:[idle,speech||idle],frameDuration:90,loop:true}}:{}),...group};
}
const player=new ACTA.AnimationPlayer(f=>{paintClip(f);if(f.sound&&typeof SFX[f.sound]==="function")SFX[f.sound]();},(name,hold)=>{if(name.startsWith("action:")){actionActive=hold;if(!hold)syncClip(true);}else if(name==="blink"){blinkAt=Date.now()+2500+Math.random()*2500;syncClip(true);}});
function syncClip(restart=false){if(!cur||actionActive)return;const clips=clipSet();if(!clips)return;const talking=typing&&canTalk;if(player.name==="blink"&&!player.finished&&!talking&&!restart)return;const name=talking&&clips.talk?"talk":"idle";if(clips[name])player.play(name,clips[name],{restart});}
function playSpriteAction(name){const clip=cur&&ACTA.getAnimations(cur.who)?.actions?.[name];if(!clip)return false;actionActive=true;player.play("action:"+name,clip,{restart:true});return true;}
function clipDuration(name){const clip=ACTA.normalizeClip(ACTA.getAnimations(cur.who).actions[name]);return clip.frames.reduce((n,f)=>n+f.duration,0)*(Number.isFinite(clip.loops)?clip.loops:1);}
function drawSprite(who,mood,pose){
  const c=$("spr").getContext("2d");player.stop();actionActive=false;++ticket;
  if(!who){cur=null;c.clearRect(0,0,256,192);return;}
  if(!cur||cur.who!==who)c.clearRect(0,0,256,192);
  cur={who,mood:mood||"normal",pose:pose||""};talk=blink=0;blinkAt=Date.now()+3000;
  if(clipSet())syncClip(true);else{renderSprite();getFrame(who,cur.mood,cur.pose,1,0);getFrame(who,cur.mood,cur.pose,0,1);}
}
function setTalk(v){v=v?1:0;if(!cur)return;if(clipSet()){syncClip();return;}if(talk!==v){talk=v;renderSprite();}}
Object.values(ART).forEach(a=>Object.values(a).forEach(src=>loadClipImage(src,()=>{})));
let animationClock=Date.now();
setInterval(()=>{const now=Date.now(),dt=Math.min(100,Math.max(0,now-animationClock));animationClock=now;if(!cur)return;const clips=clipSet();
  if(!clips){if(now>=blinkAt&&!blink){blinkAt=now+3400;blink=1;renderSprite();setTimeout(()=>{blink=0;renderSprite();},140);}return;}
  if(!actionActive){if(clips.blink&&!typing&&now>=blinkAt&&player.name!=="blink")player.play("blink",clips.blink,{restart:true});else syncClip();}
  player.advance(dt);
},20);

/* entradas */
$("box").onclick=()=>{ if(mode==="dialog"){ verdict.clear&&$("verdict").style.display==="flex"&&!busy&&verdict.clear(); advance(); } else if(mode==="cross"&&typing) typeText.finish(); };
$("recBtn").onclick=()=>{ if(mode==="cross") openRecord("pruebas"); else if(mode==="present") openRecord(X.prompt.tab,X.prompt.prompt); else openRecord(); };
$("muteBtn").onclick=()=>{ muted=!muted; if(master) master.gain.value=muted?0:.8; $("muteBtn").textContent=muted?"🔇":"🔊"; };
document.addEventListener("keydown",e=>{
  if($("modal").style.display==="flex"){ if(e.key==="Escape"&&mode!=="present") closeRecord(); return; }
  if(e.key===" "||e.key==="Enter"){ e.preventDefault(); $("box").onclick(); }
  if(mode==="cross"){ if(e.key==="ArrowLeft") move(-1); if(e.key==="ArrowRight") move(1); }
});
$("saveBtn").onclick=()=>{ if($("title").style.display==="none") saveGame(true); };
if(loadSave()) $("contBtn").style.display="";
$("caseTitle").textContent=(activeCase.label+" · "+activeCase.title).toUpperCase();$("caseDescription").textContent=activeCase.description||"";
const available=ACTA.listCases();if(available.length>1){$("casePickerLabel").hidden=false;available.forEach(c=>{const o=document.createElement("option");o.value=c.id;o.textContent=c.label+" · "+c.title;$("casePicker").appendChild(o);});$("casePicker").value=activeCase.id;$("casePicker").onchange=()=>{const u=new URL(location.href);u.searchParams.set("case",$("casePicker").value);location.href=u.href;};}
$("contBtn").onclick=()=>{ initAudio(); if(AC&&AC.state==="suspended") AC.resume(); $("title").style.display="none"; continueGame(); };
$("startBtn").onclick=()=>{ initAudio(); if(AC&&AC.state==="suspended") AC.resume(); $("title").style.display="none"; clearSave(); resetGame(); run(); };
resetGame();
