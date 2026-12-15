/* ACTA NDS standalone: independently implemented subset of the documented PWAA DS instruction format.
   References: PhoenixTools scripting/commands.c, charsets.c, ir_emit.c.
   Uses our own resource IDs; no commercial scripts/assets/ARM executable are bundled. */
(function(root){
"use strict";
const N={SETUP:0,NL:1,PAGE:2,COLOR:3,PAUSE:4,MUSIC:5,SOUND:6,SPEED:11,WAIT:12,END:13,NAME:14,SHOW:19,HIDE:20,BG:27,BOX:28,PERSON:30,NOPERSON:31,SHAKE:39,JUMP:44,NEXT:45,AUTO:46,ANIM:47,VOICE:66,WAIT_STILL:78,CENTER:93};
const argc={0:0,1:0,2:0,3:1,4:0,5:2,6:2,11:1,12:1,13:0,14:1,19:1,20:0,27:1,28:1,30:3,31:0,39:2,44:1,45:0,46:0,47:2,66:1,78:1,93:1};
const glyphs=new Map(),rev=new Map();
function reg(base,s){Array.from(s).forEach((ch,i)=>{glyphs.set(ch,base+i);rev.set(base+i,ch);});}
reg(0x80,"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!?");
reg(0xc0,"ÉÀÈÙÂÊÎÔÛËÏÜÇŒéàèùâêîôûëïüçœ°€;áäåæ﹚öøßÿÄÅÆ﹙ÖØìòÌÒíñóúÁÍÑÓÚ¿¡");
for(const [ch,code] of Object.entries({".":0x161,"(":0x165,")":0x166,":":0x16d,",":0x16f,"'":0x173," ":0x17f,"-":0x150,'"':0x151,"…":0x116,"&":0x17c,"/":0x171,"%":0x177,"+":0x170,"*":0x172})){glyphs.set(ch,code);rev.set(code,ch);}
function glyph(ch){if(ch==="—"||ch==="–")ch="-";if(ch==="«"||ch==="»"||ch==="“"||ch==="”")ch='"';if(ch==="’")ch="'";if(!glyphs.has(ch))throw Error("Glifo no admitido: "+ch);return glyphs.get(ch);}
function pack(sections){if(!sections.length)throw Error("Sin secciones");const header=4+sections.length*4,n=header+sections.reduce((a,s)=>a+s.length*2,0),out=new Uint8Array(n),d=new DataView(out.buffer);d.setUint32(0,sections.length,true);let pos=header;sections.forEach((s,i)=>{d.setUint32(4+i*4,pos,true);for(const w of s){if(!Number.isInteger(w)||w<0||w>65535)throw Error("Palabra inválida");d.setUint16(pos,w,true);pos+=2;}});return out;}
function parse(bytes){
  const d=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  if(bytes.length<8||bytes.length%2)throw Error("Script inválido");const count=d.getUint32(0,true);
  if(!count||count>16384||4+4*count>bytes.length)throw Error("Tabla inválida");
  const offsets=[];let special=0;
  for(let i=0;i<count;i++){const o=d.getUint32(4+i*4,true);if(o<4+count*4||o>=bytes.length||o%2||(offsets.length&&o<=offsets.at(-1))){special=count-i;break;}offsets.push(o);}
  if(!offsets.length||offsets[0]!==4+count*4)throw Error("Offset inicial inválido");
  const sections=offsets.map((o,i)=>Array.from({length:((offsets[i+1]??bytes.length)-o)/2},(_,j)=>d.getUint16(o+j*2,true)));
  return {count,offsets,special,sections};
}
function inspectSection(words){const rows=[];for(let i=0;i<words.length;){const at=i,w=words[i++];if(w>=128){if(!rev.has(w))return {rows,unsupported:{at,word:w,kind:"glyph"}};rows.push({at,glyph:rev.get(w)});continue;}const n=argc[w];if(n===undefined||i+n>words.length)return {rows,unsupported:{at,word:w,kind:"opcode"}};rows.push({at,op:w,args:words.slice(i,i+n)});i+=n;}return {rows};}
class VM{
  constructor(program,host){this.program=program;this.host=host;this.section=0;this.ptr=0;this.frame=0;this.speed=3;this.timer=0;this.wait=0;this.state="idle";this.color=0;this.voice=true;this.cue=1;this.center=false;this.skip=false;}
  start(section=0){if(!this.program.sections[section])throw Error("Sección inexistente");this.section=section;this.ptr=0;this.timer=0;this.wait=0;this.color=0;this.state="run";this.skip=false;this.speed=3;this.voice=true;this.cue=1;this.center=false;this.host.clear();}
  step(){
    this.frame++;if(this.state!=="run")return;
    if(this.wait>0){this.wait--;if(this.wait>0)return;this.host.talking(false);}
    const h=this.host;let budget=0;
    while(this.state==="run"&&budget++<20000){
      const words=this.program.sections[this.section];if(this.ptr>=words.length){this.state="end";h.talking(false);h.end();return;}
      const w=words[this.ptr];
      if(w>=128){
        if(!rev.has(w))throw Error("Glifo desconocido "+w);
        if(!this.skip&&this.speed>0&&++this.timer<this.speed)return;
        this.timer=0;this.ptr++;const ch=rev.get(w);h.glyph(ch,this.color,this.center);
        if(!this.skip&&this.speed>0){h.talking(this.voice);if(this.voice&&ch.trim()){if(this.cue===0||this.speed>4){h.blip();this.cue=1;}else this.cue--;}return;}
        continue;
      }
      const n=argc[w];if(n===undefined||this.ptr+n>=words.length)throw Error("Opcode NDS no implementado: 0x"+w.toString(16)+" en "+this.section+":"+this.ptr);
      const a=words.slice(this.ptr+1,this.ptr+1+n);this.ptr+=1+n;
      switch(w){
        case N.SETUP:this.speed=3;this.color=0;this.voice=true;this.cue=1;this.center=false;h.clear();break;
        case N.NL:h.newline();break;
        case N.PAGE:case N.NEXT:case N.PAUSE:this.state="page";this.skip=false;h.talking(false);h.page();return;
        case N.AUTO:h.clear();h.talking(false);break;
        case N.COLOR:this.color=a[0];break;
        case N.SPEED:this.speed=a[0]===255?3:a[0];break;
        case N.WAIT:case N.WAIT_STILL:if(!this.skip&&a[0]){this.wait=a[0];h.talking(false);return;}break;
        case N.END:this.state="end";this.skip=false;h.talking(false);h.end();return;
        case N.NAME:h.name(a[0]>>8,a[0]&255);this.cue=1;break;
        case N.PERSON:h.person(a[0]&0x1fff,a[1],a[2],a[0]>>13&1,a[0]>>14);break;
        case N.NOPERSON:h.person(0,0,0,0,0);break;
        case N.BG:h.background(a[0]&0x7fff);break;
        case N.MUSIC:h.music(a[0],a[1]);break;
        case N.SOUND:if(!this.skip)h.sound(a[0],a[1]);break;
        case N.SHAKE:if(!this.skip)h.shake(a[0],a[1]);break;
        case N.ANIM:if(!this.skip)h.animation(a[0],a[1]);break;
        case N.SHOW:h.evidence(a[0]&255,a[0]>>8);break;
        case N.HIDE:h.evidence(0,0);break;
        case N.BOX:h.box(!a[0]);break;
        case N.VOICE:this.voice=!a[0];if(!this.voice)h.talking(false);break;
        case N.CENTER:this.center=!!a[0];break;
        case N.JUMP:{const index=a[0]-128;if(!this.program.sections[index])throw Error("Salto inválido");this.section=index;this.ptr=0;break;}
        default:throw Error("Instrucción no implementada");
      }
    }
    if(budget>=20000)throw Error("Bucle de instrucciones");
  }
  advance(){if(this.state==="run"){this.wait=0;this.skip=true;this.step();}else if(this.state==="page"){this.host.clear();this.state="run";this.timer=0;}}
}
class Clock{
  constructor(step,render){this.step=step;this.render=render;this.last=null;this.acc=0;this.running=false;this.tick=this.tick.bind(this);}
  start(){if(!this.running){this.running=true;requestAnimationFrame(this.tick);}}
  stop(){this.running=false;this.last=null;this.acc=0;}
  tick(now){if(!this.running)return;const f=1000/59.8261;this.acc+=this.last===null?f:Math.min(f*2,Math.max(0,now-this.last));this.last=now;if(this.acc>=f){this.acc=Math.min(f,this.acc-f);this.step();}this.render();requestAnimationFrame(this.tick);}
}
// Compile original ACTA dialogue objects to documented NDS opcodes and section table.
// Resource numbers belong to our own manifest, not the commercial game.
function compile(cross,characters,assets,wrong=[]){
  const resources={names:[null,...Object.keys(characters)],backgrounds:[null],portraits:[null],music:[null],sounds:[null],animations:[null],evidence:[null]};
  const id=(key,value)=>{if(value==null)return 0;const a=resources[key],k=JSON.stringify(value);let i=a.findIndex(v=>JSON.stringify(v)===k);if(i<0){i=a.length;a.push(value);}return i;};
  const sections=[],routes={};const add=(key,lines,opts={})=>{
    const w=[N.SETUP];if(opts.music)w.push(N.MUSIC,id("music",opts.music),0);
    for(let li=0;li<lines.length;li++){
      const l=lines[li];if(l.cmd)throw Error("Comando ACTA fuera del subconjunto: "+l.cmd);
      const who=l.who||null,ch=characters[who],pos=l.pos||ch?.pos||"estrado",m=l.pose||l.mood||"normal",speaker=id("names",who);
      const face=id("portraits",{who,m}),speak=face;
      w.push(N.BG,id("backgrounds",pos),N.PERSON,speaker,speak,face,N.NAME,speaker<<8,N.COLOR,opts.green?3:l.text?.startsWith("(")?2:0,N.VOICE,l.text?.startsWith("(")||!who?1:0,N.SPEED,l.speed==="rapido"?1:l.speed==="drama"?5:3);
      if(l.music!==undefined)w.push(N.MUSIC,id("music",l.music),0);
      if(l.bubble){if(l.bubble!=="momento")w.push(N.MUSIC,0,0);w.push(N.BOX,1,N.ANIM,id("animations",l.bubble),1,N.SOUND,id("sounds",l.bubble==="momento"?"justoHold":"justoObj"),0,N.WAIT_STILL,60,N.ANIM,id("animations",l.bubble),0,N.BOX,0);}
      if(l.anim)w.push(N.ANIM,id("animations",l.anim),1,N.WAIT_STILL,18,N.ANIM,id("animations",l.anim),0);
      if(l.sfx)w.push(N.SOUND,id("sounds",l.sfx),0);
      if(l.show)w.push(N.SHOW,id("evidence",l.show));else w.push(N.HIDE);
      if(l.wait)w.push(N.WAIT_STILL,Math.round(l.wait*60/1000));
      // Three lines per page, conservative measured-character budget (renderer additionally wraps).
      let line=0,col=0,red=false;const color=opts.green?3:l.text?.startsWith("(")?2:0;
      const tokens=(l.text||"").match(/\[[^\]]+\]|[^\s\[]+|\s+|\[/gu)||[];
      const newline=()=>{if(++line>=3){w.push(N.PAGE);line=0;}else w.push(N.NL);col=0;};
      for(const token of tokens){
        if(token==="[r]"||token==="[/r]"){red=token==="[r]";w.push(N.COLOR,red?1:color);continue;}
        if(token==="[p]"){w.push(N.WAIT_STILL,27);continue;}
        if(token==="[s]"){w.push(N.SHAKE,24,1);continue;}
        if(token==="[f]"){w.push(N.ANIM,id("animations","flash"),1);continue;}
        if(token.startsWith("[m=")){const f=id("portraits",{who,m:token.slice(3,-1).replace(/^np:/,"")});w.push(N.PERSON,speaker,f,f);continue;}
        if(token.startsWith("[a=")){w.push(N.ANIM,id("animations",token.slice(3,-1)),1);continue;}
        if(token.startsWith("[")&&token.endsWith("]"))throw Error("Marca no admitida "+token);
        if(/^\s+$/.test(token)){if(token.includes("\n"))newline();else if(col){w.push(glyph(" "));col++;}continue;}
        if(col&&col+Array.from(token).length>36)newline();
        for(const ch of token){if(col>=36)newline();w.push(glyph(ch));col++;}
      }
      if(li<lines.length-1)w.push(N.PAGE);else if(!opts.statement)w.push(N.PAGE);
    }
    w.push(N.END);routes[key]=sections.length;sections.push(w);
  };
  for(const s of cross.statements){
    add("statement:"+s.id,[{who:cross.who,mood:s.mood,pose:s.pose,text:s.text}],{green:true,statement:true});
    if(s.press?.length)add("press:"+s.id,s.press.map((l,i)=>i===0?{...l,bubble:"momento"}:l));
    if(s.contraLines?.length)add("correct:"+s.id,[{...s.contraLines[0],music:"objecion"},...s.contraLines.slice(1)]);
    if(s.early?.lines?.length)add("early:"+s.id,s.early.lines);
  }
  add("wrong",cross.firstWrong||wrong);
  return {binary:pack(sections),resources,routes};
}
root.ACTANDSVM={N,VM,Clock,pack,parse,inspectSection,compile};
})(globalThis);
