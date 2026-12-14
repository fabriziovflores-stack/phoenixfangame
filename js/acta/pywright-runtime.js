/* ACTA CERO: modo alternativo inspirado en PyWright (Saluk).
   Implementación propia: un reloj de actualización para texto y acciones.
   Referencia: core/core.py y core/libengine.py de crxtrdude/pywright. */
(function(){
  "use strict";
  const tasks=new Map(), stats={characters:0,blips:0,frames:0,cues:0,missing:0,errors:[]};
  let raf=null,last=null;
  function wake(){if(raf===null&&tasks.size)raf=requestAnimationFrame(tick);}
  function tick(now){
    raf=null;const dt=last===null?0:Math.min(100,Math.max(0,now-last));last=now;
    for(const [key,fn] of [...tasks])if(tasks.get(key)===fn)fn(dt);
    if(tasks.size)wake();else last=null;
  }
  function add(key,fn){tasks.set(key,fn);wake();}
  function remove(key){tasks.delete(key);if(!tasks.size&&raf!==null){cancelAnimationFrame(raf);raf=null;last=null;}}
  const legacyText=typeText, legacyStop=stopSeq;
  function cue(fn){try{fn();}catch(e){stats.errors.push(String(e));console.warn("ACTA audio",e);}}
  function alternateText(t,style,voice,done){
    clearTimeout(tTimer);remove("text");
    const el=$("text");el.className=style||"";el.innerHTML="";el.style.fontSize="";alternateText.pending=null;
    const parts=partirFrase(el,t), speed=Number.isFinite(alternateText.vel)&&alternateText.vel>0?alternateText.vel:T.letra;
    if(parts){t=parts[0];const fin=done;done=()=>{$("next").classList.add("on");alternateText.pending=()=>{alternateText.vel=speed;alternateText(parts[1],style,voice,fin);};};}
    const all=parseText(t),chars=all.filter(c=>!c.ctl),controls=new Map();let n=0;
    for(const c of all){if(c.ctl){if(!controls.has(n))controls.set(n,[]);controls.get(n).push(c.ctl);}else n++;}
    el.innerHTML="";let i=0,span=null,cls=null,delay=0,ended=false,started=false,speaking=false,phase=0,sinceBlip=Infinity;
    typing=true;$("next").classList.remove("on");setTalk(0);
    function control(c,quiet){
      if(c.startsWith("m=")&&cur){let v=c.slice(2);if(v.startsWith("np:")){v=v.slice(3);cur.pose="";}cur.mood=v;renderSprite();}
      else if(!quiet){if(c==="s")shake();else if(c==="f")flash();else if(c.startsWith("a="))anim(c.slice(2));}
    }
    function finish(){
      if(ended||alternateText.finish!==finish)return;ended=true;remove("text");
      for(const [at,list] of controls)if(at>=i)for(const c of list)if(c.startsWith("m="))control(c,true);
      el.innerHTML=chars.map(c=>c.cls?`<span class="r">${esc(c.ch)}</span>`:esc(c.ch)).join("");
      typing=false;setTalk(0);renderSprite();done&&done();
    }
    alternateText.finish=finish;
    function step(dt){
      if(!started){if(seqOn)return;started=true;}
      sinceBlip+=dt;delay-=dt;phase+=dt;
      if(delay<=0){
        const list=controls.get(i)||[];controls.delete(i);let pause=0;
        for(const c of list){if(c==="p")pause+=T.pausa;else control(c,false);}
        if(pause){delay=pause;speaking=false;setTalk(0);return;}
        if(i>=chars.length){finish();return;}
        const c=chars[i];if(!span||cls!==c.cls){span=document.createElement("span");cls=c.cls;if(cls)span.className=cls;el.appendChild(span);}span.textContent+=c.ch;
        stats.characters++;
        // Un blip por carácter audible, con separación mínima para que no se amontonen.
        if(c.ch.trim()&&sinceBlip>=55){cue(()=>voice==="type"?SFX.type():SFX.blip(voice||700));stats.blips++;sinceBlip=0;}
        i++;const nx=chars[i]?.ch,pv=chars[i-2]?.ch;
        const d=c.ch==="…"||(c.ch==="."&&pv==="."&&nx!==".")?T.suspensivos:c.ch==="."&&nx==="."?speed:".!?".includes(c.ch)&&(nx===" "||nx===undefined)?T.punto:c.ch===","?T.coma:speed;
        delay=Math.max(1,d+Math.max(-16,delay));
        const was=speaking;speaking=!!canTalk&&d<100&&!/[.!?,…;:]/.test(c.ch);if(speaking&&!was)phase=0;
      }
      setTalk(speaking&&canTalk&&Math.floor(phase/100)%2===0);
    }
    add("text",step);step(0);
  }
  alternateText.vel=legacyText.vel||T.letra;typeText=alternateText;
  stopSeq=function(){remove("action");legacyStop();};
  playActaClip=function(who,clip){
    stopSeq();let index=0,cycle=0,remaining=0,missing=0,painted=false;
    seqOn=true;seqUntil=Date.now()+clip.length*clip.loops;
    function step(dt){
      if(painted){remaining-=dt;if(remaining>0)return;index++;painted=false;missing=0;}
      if(index>=clip.frames.length){index=0;cycle++;if(cycle>=clip.loops){stopSeq();renderSprite();return;}}
      const f=clip.frames[index];
      if(!paintActaFrame(who,f)){missing+=dt;if(missing<500)return;stats.missing++;index++;missing=0;return;}
      painted=true;remaining=f.duration;stats.frames++;
      if(f.sound&&typeof SFX[f.sound]==="function"){cue(()=>SFX[f.sound]());stats.cues++;}
    }
    add("action",step);step(0);
  };
  const statement=showStatement,question=showQuestion;
  showStatement=function(){typeText.vel=T.letra;return statement();};
  showQuestion=function(){typeText.vel=T.letra;return question();};
  ACTA.pywrightTiming={stats,mode:"experimental",sources:["https://github.com/crxtrdude/pywright/blob/master/core/core.py","https://github.com/crxtrdude/pywright/blob/master/core/libengine.py"]};
})();
