/* ACTA Modular Studio — edición de imágenes local, canvas 2D. */
(function(){
"use strict";
const M=ACTAModular,$=id=>document.getElementById(id),mk=(w,h)=>Object.assign(document.createElement("canvas"),{width:w,height:h});
const slots={body:"Cuerpo maestro",arms:"Brazos / manos",tie:"Corbata",nose:"Nariz",eyes:"Ojos y cejas",mouth:"Boca",moustache:"Bigote",glasses:"Lentes",accessory:"Accesorio / sudor"};
let p=M.newProject(),images=new Map(),source=null,cropRect=null,cropStart=null,partId=null,layerId=null,frameIndex=-1,history=[],timer=null,playFrame=null,drag=null,anchorMode=false,pivotBox=null;
const status=t=>{$("status").textContent=t;};
const activePart=()=>p.parts.find(a=>a.id===partId),activeLayer=()=>p.layers.find(a=>a.id===layerId);
const partFor=l=>p.parts.find(a=>a.id===l.part);
const n=(id,def,min,max)=>M.clamp(Number.isFinite(Number($(id).value))&&$(id).value!==""?Number($(id).value):def,min,max);
const canvasPoint=(e,c)=>{const b=c.getBoundingClientRect();return {x:(e.clientX-b.left)*c.width/b.width,y:(e.clientY-b.top)*c.height/b.height};};
function stop(){clearTimeout(timer);timer=null;playFrame=null;$("play").textContent="▶ Reproducir";}
function snap(){history.push(M.clone(p));if(history.length>20)history.shift();}
function syncProject(){p.who=M.safe($("who").value,"personaje");p.name=M.safe($("name").value,"modular-sheet");}
function download(blob,name){const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);}
function loadImage(src){return new Promise((ok,fail)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=()=>fail(Error("No se pudo cargar una imagen."));im.src=src;});}
async function readImage(file){const url=URL.createObjectURL(file);try{const im=await loadImage(url);if(im.width*im.height>32000000)throw Error("Imagen demasiado grande (máximo 32 megapíxeles).");return im;}finally{URL.revokeObjectURL(url);}}
function drawSource(){
 const c=$("source"),ctx=c.getContext("2d");ctx.clearRect(0,0,c.width,c.height);
 if(!source)return;
 ctx.imageSmoothingEnabled=true;ctx.drawImage(source,0,0,c.width,c.height);
 if(cropRect){ctx.strokeStyle="#ffcf72";ctx.lineWidth=Math.max(1,c.width/400);ctx.strokeRect(...cropRect);ctx.fillStyle="#ffcf7222";ctx.fillRect(...cropRect);}
 $("cropInfo").textContent=cropRect?cropRect[2]+" × "+cropRect[3]+" px seleccionados · "+source.width+" × "+source.height+" px original":source.width+" × "+source.height+" px · selecciona una pieza";
 $("crop").disabled=!cropRect||cropRect[2]<2||cropRect[3]<2;
}
function sourcePoint(e){const pt=canvasPoint(e,$("source"));return {x:Math.round(M.clamp(pt.x,0,source.width)),y:Math.round(M.clamp(pt.y,0,source.height))};}
$("sheet").onchange=async()=>{const f=$("sheet").files[0];if(!f)return;try{source=await readImage(f);$("source").width=source.width;$("source").height=source.height;cropRect=null;$("whole").disabled=false;drawSource();status("Hoja cargada. Selecciona una pieza con el ratón.");}catch(e){status(e.message);}};
$("source").onpointerdown=e=>{if(!source)return;cropStart=sourcePoint(e);cropRect=[cropStart.x,cropStart.y,0,0];$("source").setPointerCapture(e.pointerId);drawSource();};
$("source").onpointermove=e=>{if(!cropStart)return;const b=sourcePoint(e);cropRect=[Math.min(b.x,cropStart.x),Math.min(b.y,cropStart.y),Math.abs(b.x-cropStart.x),Math.abs(b.y-cropStart.y)];drawSource();};
$("source").onpointerup=$("source").onpointercancel=()=>{cropStart=null;drawSource();};
$("whole").onclick=()=>{if(source){cropRect=[0,0,source.width,source.height];drawSource();}};
function makePart(im,rect,name,slot){
 const [x,y,w,h]=rect;if(w<1||h<1||w>4096||h>4096)throw Error("Recorte inválido (máx. 4096 px por lado).");
 let c=mk(w,h),ctx=c.getContext("2d",{willReadFrequently:true});ctx.drawImage(im,x,y,w,h,0,0,w,h);
 const a=ctx.getImageData(0,0,w,h),d=a.data,t=n("threshold",70,0,180);
 let x0=w,y0=h,x1=-1,y1=-1;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=(j*w+i)*4;if($("chroma").checked&&d[k+1]>90&&d[k+1]-Math.max(d[k],d[k+2])>t)d[k+3]=0;if(d[k+3]>16){x0=Math.min(x0,i);y0=Math.min(y0,j);x1=Math.max(x1,i);y1=Math.max(y1,j);}}
 if(x1<0)throw Error("El recorte no contiene píxeles visibles.");ctx.putImageData(a,0,0);
 if($("trim").checked){const out=mk(x1-x0+1,y1-y0+1);out.getContext("2d").drawImage(c,x0,y0,out.width,out.height,0,0,out.width,out.height);c=out;}
 return {part:M.newPart({name,slot,width:c.width,height:c.height,src:c.toDataURL("image/png")}),canvas:c};
}
function storePart(result){if(p.parts.length>=M.MAX_PARTS)throw Error("Biblioteca llena (128 piezas).");p.parts.push(result.part);images.set(result.part.id,result.canvas);partId=result.part.id;return result.part;}
$("crop").onclick=()=>{if(!source||!cropRect)return;try{const result=makePart(source,cropRect,$("partName").value,$("slot").value);snap();storePart(result);refresh();status("Pieza guardada. Usa la biblioteca para colocarla en una capa.");}catch(e){status(e.message);}};
$("individual").onchange=async()=>{const fs=[...$("individual").files],slot=$("slot").value;if(!fs.length)return;stop();let count=0;const errors=[];snap();for(const f of fs){try{const im=await readImage(f);storePart(makePart(im,[0,0,im.width,im.height],f.name.replace(/\.[^.]+$/,""),slot));count++;}catch(e){errors.push(f.name+": "+e.message);}}refresh();status(count+" piezas importadas."+ (errors.length?"\n"+errors.join("\n"):""));$("individual").value="";};
function renderLayers(canvas,layers){
 const ctx=canvas.getContext("2d");ctx.clearRect(0,0,canvas.width,canvas.height);ctx.imageSmoothingEnabled=false;
 for(const l of layers){if(!l.visible)continue;const part=partFor(l),im=part&&images.get(part.id);if(!part||!im)continue;const g=M.geometry(l,part);ctx.save();ctx.translate(g.x,g.y);ctx.rotate(g.angle);ctx.globalAlpha=l.opacity;ctx.drawImage(im,g.ox,g.oy,g.w,g.h);ctx.restore();}
}
function render(){
 const canvas=$("preview"),ctx=canvas.getContext("2d"),l=activeLayer();
 renderLayers(canvas,playFrame?playFrame.layers:p.layers);
 if(playFrame)return;
 if($("onion").checked&&frameIndex>0){const overlay=mk(M.W,M.H);renderLayers(overlay,p.frames[frameIndex-1].layers);ctx.save();ctx.globalAlpha=.3;ctx.drawImage(overlay,0,0);ctx.restore();}
 if($("guides").checked){ctx.save();ctx.lineWidth=.6;ctx.strokeStyle="#a3bed66b";ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(128,0);ctx.lineTo(128,192);ctx.moveTo(0,187);ctx.lineTo(256,187);ctx.stroke();ctx.setLineDash([]);
 for(const item of p.layers){if(!item.visible)continue;const chosen=item===l;ctx.strokeStyle=chosen?"#ffd16d":"#73bdd3";ctx.lineWidth=chosen?1.4:.7;ctx.beginPath();ctx.moveTo(item.x-4,item.y);ctx.lineTo(item.x+4,item.y);ctx.moveTo(item.x,item.y-4);ctx.lineTo(item.x,item.y+4);ctx.stroke();if(chosen){ctx.beginPath();ctx.arc(item.x,item.y,6,0,Math.PI*2);ctx.stroke();}}
 ctx.restore();}
}
function showPivot(){
 const c=$("pivotPreview"),ctx=c.getContext("2d"),a=activePart();ctx.clearRect(0,0,c.width,c.height);pivotBox=null;
 $("px").disabled=$("py").disabled=!a;if(!a)return;
 const im=images.get(a.id);if(!im)return;const s=Math.min(c.width/a.width,c.height/a.height),w=a.width*s,h=a.height*s,x=(c.width-w)/2,y=(c.height-h)/2;pivotBox={x,y,w,h};ctx.imageSmoothingEnabled=false;ctx.drawImage(im,x,y,w,h);ctx.strokeStyle="#ffcc69";ctx.lineWidth=1;const px=x+w*a.px,py=y+h*a.py;ctx.beginPath();ctx.moveTo(px-6,py);ctx.lineTo(px+6,py);ctx.moveTo(px,py-6);ctx.lineTo(px,py+6);ctx.stroke();$("px").value=(a.px*100).toFixed(1);$("py").value=(a.py*100).toFixed(1);
}
function showTransforms(){
 const l=activeLayer(),locked=!l||l.locked;for(const id of ["x","y","scale","angle","opacity","layerName","anchorMode","resetAngle","center","sameScale"])$(id).disabled=locked;
 if(l){$("x").value=l.x.toFixed(1);$("y").value=l.y.toFixed(1);$("scale").value=l.scale.toFixed(1);$("angle").value=l.angle.toFixed(1);$("opacity").value=(l.opacity*100).toFixed(1);$("layerName").value=l.name;}
 const variants=$("variants");variants.replaceChildren();if(l){for(const a of p.parts.filter(a=>a.slot===l.slot))variants.add(new Option(a.name,a.id));variants.value=l.part;}variants.disabled=!l||l.locked;$("swap").disabled=!l||l.locked;
}
function showLibrary(){
 const list=$("parts");list.replaceChildren();const filter=$("filter").value;
 for(const a of p.parts.filter(a=>!filter||a.slot===filter)){const b=document.createElement("button");b.classList.toggle("active",a.id===partId);const im=document.createElement("img");im.src=a.src;im.alt="";b.append(im,document.createTextNode(a.name+" · "+(slots[a.slot]||a.slot)));b.onclick=()=>{partId=a.id;showLibrary();showPivot();};list.append(b);}
 $("usePart").disabled=$("addLayer").disabled=$("removePart").disabled=!activePart();
}
function showLayers(){
 const list=$("layers");list.replaceChildren();
 for(const l of [...p.layers].reverse()){const el=document.createElement("div");el.className="layer"+(l.id===layerId?" active":"");const a=partFor(l),im=document.createElement("img");im.src=a.src;im.alt="";const label=document.createElement("span");label.textContent=l.name+" · "+a.name;const v=document.createElement("button"),k=document.createElement("button");v.textContent=l.visible?"Visible":"Oculta";k.textContent=l.locked?"🔒":"🔓";v.title="Cambiar visibilidad";k.title="Bloquear transformaciones";
 v.onclick=e=>{e.stopPropagation();stop();snap();l.visible=!l.visible;refresh();};k.onclick=e=>{e.stopPropagation();stop();snap();l.locked=!l.locked;refresh();};
 el.onclick=()=>{stop();layerId=l.id;partId=l.part;refresh();};el.append(im,label,v,k);list.append(el);}
 const l=activeLayer();for(const id of ["up","down","duplicate","delete"])$(id).disabled=!l||l.locked;
}
function showTimeline(){
 const old=$("clip").value,clips=[...new Set(p.frames.map(f=>f.clip))];$("clip").replaceChildren(new Option("Todos los cuadros",""),...clips.map(c=>new Option(c,c)));if(clips.includes(old))$("clip").value=old;
 const el=$("timeline");el.replaceChildren();p.frames.forEach((f,i)=>{const box=document.createElement("div");box.className="frame"+(i===frameIndex?" active":"");const c=mk(256,192);c.className="checker";renderLayers(c,f.layers);const t=document.createElement("span");t.textContent=(i+1)+" · "+f.clip+" · "+f.duration+" ms";box.append(c,t);box.onclick=()=>{stop();snap();frameIndex=i;p.layers=M.clone(f.layers);layerId=p.layers.some(l=>l.id===layerId)?layerId:p.layers.at(-1)?.id??null;const [kind,mood]=f.clip.split(":");$("kind").value=kind;$("mood").value=mood;$("duration").value=f.duration;refresh();};el.append(box);});
 for(const id of ["update","copyFrame","left","right","deleteFrame"])$(id).disabled=frameIndex<0||frameIndex>=p.frames.length;
 for(const id of ["png","json","js","play"])$(id).disabled=!p.frames.length;
}
function showOutput(){syncProject();const spec=M.exportSpec(p);$("output").value=M.registration(spec);$("path").textContent=p.frames.length?"Ruta PNG: "+spec.src+" · "+p.frames.length+" cuadros, "+Object.keys(spec.clips).length+" clips.":"";}
function refresh(){showLibrary();showLayers();showTransforms();showPivot();showTimeline();showOutput();render();$("undo").disabled=!history.length;}
function defaultScale(a){
 const body=p.layers.find(l=>l.slot==="body");
 if(a.slot!=="body"&&body)return body.scale;
 return Math.min(220/a.width,180/a.height,1)*100;
}
function addPart(force){
 const a=activePart();if(!a)return;stop();let l=activeLayer();if(!force&&(!l||l.slot!==a.slot))l=p.layers.find(l=>l.slot===a.slot);if(!force&&l?.locked){status("Desbloquea la capa para cambiar su variante.");return;}
 try{snap();if(!force&&l){M.swap(l,a);}else l=M.insertLayer(p.layers,M.newLayer(a,defaultScale(a)));layerId=l.id;refresh();status("Pieza "+a.name+" colocada. Ajusta su anclaje y escala.");}catch(e){status(e.message);}
}
$("usePart").onclick=()=>addPart(false);$("addLayer").onclick=()=>addPart(true);
$("removePart").onclick=()=>{const a=activePart();if(!a)return;if(p.layers.some(l=>l.part===a.id)||p.frames.some(f=>f.layers.some(l=>l.part===a.id))){status("La pieza se usa en capas o cuadros. Elimina esas referencias antes.");return;}snap();p.parts=p.parts.filter(v=>v!==a);partId=null;refresh();};
$("filter").onchange=showLibrary;
$("swap").onclick=()=>{const l=activeLayer(),a=p.parts.find(a=>a.id===$("variants").value);if(!l||!a||l.locked)return;stop();snap();M.swap(l,a);partId=a.id;refresh();status("Variante cambiada; anclaje y escala conservados.");};
function editPivot(x,y){const a=activePart();if(!a)return;stop();snap();a.px=M.clamp(x,0,1);a.py=M.clamp(y,0,1);refresh();}
$("pivotPreview").onclick=e=>{if(!pivotBox)return;const pt=canvasPoint(e,$("pivotPreview"));editPivot((pt.x-pivotBox.x)/pivotBox.w,(pt.y-pivotBox.y)/pivotBox.h);};
["px","py"].forEach(id=>$(id).onchange=()=>editPivot(n("px",50,0,100)/100,n("py",50,0,100)/100));
function transform(fn){const l=activeLayer();if(!l||l.locked)return;stop();snap();fn(l);refresh();}
for(const id of ["x","y","scale","angle","opacity","layerName"])$(id).onchange=()=>transform(l=>{l.x=n("x",l.x,-4096,4096);l.y=n("y",l.y,-4096,4096);l.scale=n("scale",l.scale,1,1000);l.angle=n("angle",l.angle,-3600,3600);l.opacity=n("opacity",l.opacity*100,0,100)/100;l.name=$("layerName").value.trim()||l.slot;});
$("center").onclick=()=>transform(l=>{const d=M.defaults(l.slot);l.x=d.x;l.y=d.y;});
$("sameScale").onclick=()=>{const b=p.layers.find(l=>l.slot==="body");if(b)transform(l=>l.scale=b.scale);else status("Añade primero el cuerpo maestro.");};
$("resetAngle").onclick=()=>transform(l=>l.angle=0);
$("lockBody").onclick=()=>{const b=p.layers.find(l=>l.slot==="body");if(!b){status("No hay cuerpo maestro.");return;}stop();snap();b.locked=!b.locked;refresh();status(b.locked?"Cuerpo bloqueado.":"Cuerpo desbloqueado.");};
$("anchorMode").onclick=()=>{anchorMode=true;status("Haz clic donde debe colocarse el anclaje de la capa activa.");};
$("preview").onpointerdown=e=>{const l=activeLayer();if(!l||l.locked)return;stop();const pt=canvasPoint(e,$("preview"));snap();if(anchorMode){l.x=Math.round(pt.x);l.y=Math.round(pt.y);anchorMode=false;refresh();return;}drag={id:l.id,pt,x:l.x,y:l.y};$("preview").setPointerCapture(e.pointerId);};
$("preview").onpointermove=e=>{if(!drag)return;const l=p.layers.find(l=>l.id===drag.id);if(!l)return;const pt=canvasPoint(e,$("preview"));l.x=Math.round(M.clamp(drag.x+pt.x-drag.pt.x,-4096,4096));l.y=Math.round(M.clamp(drag.y+pt.y-drag.pt.y,-4096,4096));showTransforms();render();};
$("preview").onpointerup=$("preview").onpointercancel=()=>{if(drag){drag=null;refresh();}};
window.addEventListener("keydown",e=>{if(/INPUT|SELECT|TEXTAREA|BUTTON/.test(document.activeElement?.tagName||""))return;const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d||!activeLayer()||activeLayer().locked)return;e.preventDefault();transform(l=>{l.x=M.clamp(l.x+d[0]*(e.shiftKey?5:1),-4096,4096);l.y=M.clamp(l.y+d[1]*(e.shiftKey?5:1),-4096,4096);});});
for(const id of ["guides","onion"])$(id).onchange=render;
function reorderLayer(d){const l=activeLayer(),i=p.layers.indexOf(l),j=i+d;if(!l||l.locked||j<0||j>=p.layers.length)return;stop();snap();[p.layers[i],p.layers[j]]=[p.layers[j],p.layers[i]];refresh();}
$("up").onclick=()=>reorderLayer(1);$("down").onclick=()=>reorderLayer(-1);
$("duplicate").onclick=()=>{const l=activeLayer();if(!l||l.locked||p.layers.length>=M.MAX_LAYERS)return;stop();snap();const a=M.newLayer(partFor(l),l.scale);Object.assign(a,{...M.clone(l),id:a.id,name:l.name+" copia",x:l.x+4});p.layers.splice(p.layers.indexOf(l)+1,0,a);layerId=a.id;refresh();};
$("delete").onclick=()=>{const l=activeLayer();if(!l||l.locked)return;stop();snap();p.layers=p.layers.filter(v=>v!==l);layerId=p.layers.at(-1)?.id??null;refresh();};
$("undo").onclick=()=>{if(!history.length)return;stop();p=history.pop();if(!activePart())partId=null;if(!activeLayer())layerId=p.layers.at(-1)?.id??null;if(frameIndex>=p.frames.length)frameIndex=p.frames.length-1;$("who").value=p.who;$("name").value=p.name;refresh();status("Cambio deshecho.");};
function capture(update){try{stop();snap();M.saveFrame(p,$("kind").value,$("mood").value,n("duration",120,20,5000),update?frameIndex:-1);if(!update)frameIndex=p.frames.length-1;refresh();status("Cuadro "+(frameIndex+1)+" guardado.");}catch(e){status(e.message);}}
$("capture").onclick=()=>capture(false);$("update").onclick=()=>capture(true);
$("copyFrame").onclick=()=>{if(frameIndex<0||p.frames.length>=M.MAX_FRAMES)return;stop();snap();p.frames.splice(frameIndex+1,0,M.clone(p.frames[frameIndex]));frameIndex++;refresh();};
function moveFrame(d){const j=frameIndex+d;if(frameIndex<0||j<0||j>=p.frames.length)return;stop();snap();[p.frames[frameIndex],p.frames[j]]=[p.frames[j],p.frames[frameIndex]];frameIndex=j;refresh();}
$("left").onclick=()=>moveFrame(-1);$("right").onclick=()=>moveFrame(1);
$("deleteFrame").onclick=()=>{if(frameIndex<0)return;stop();snap();p.frames.splice(frameIndex,1);frameIndex=Math.min(frameIndex,p.frames.length-1);refresh();};
$("clip").onchange=()=>{stop();render();};
$("play").onclick=()=>{if(timer){stop();render();return;}const key=$("clip").value,fs=p.frames.filter(f=>!key||f.clip===key);if(!fs.length)return;let i=0;const loop=!key||/^(idle|talk):/.test(key);$("play").textContent="■ Detener";const step=()=>{playFrame=fs[i];render();timer=setTimeout(()=>{if(i===fs.length-1&&!loop){stop();render();return;}i=(i+1)%fs.length;step();},fs[i].duration);};step();};
for(const id of ["who","name"])$(id).onchange=showOutput;
$("save").onclick=()=>{syncProject();download(new Blob([JSON.stringify(p)],{type:"application/json"}),p.who+".acta-project.json");status("Proyecto editable exportado.");};
$("load").onchange=async()=>{const f=$("load").files[0];if(!f)return;try{if(f.size>100000000)throw Error("Proyecto demasiado grande.");const next=M.validate(JSON.parse(await f.text())),loaded=new Map();for(const a of next.parts){const im=await loadImage(a.src);if(im.width!==a.width||im.height!==a.height)throw Error("Dimensiones de pieza incompatibles.");loaded.set(a.id,im);}stop();p=next;images=loaded;history=[];layerId=p.layers.at(-1)?.id??null;partId=activeLayer()?.part??p.parts[0]?.id??null;frameIndex=-1;$("who").value=p.who;$("name").value=p.name;refresh();status("Proyecto abierto. "+p.parts.length+" piezas y "+p.frames.length+" cuadros.");}catch(e){status("No se abrió el proyecto: "+e.message);}$("load").value="";};
$("new").onclick=()=>{if(!confirm("¿Crear un proyecto vacío? Guarda el actual primero."))return;stop();p=M.newProject();images.clear();history=[];partId=layerId=null;frameIndex=-1;$("who").value=p.who;$("name").value=p.name;refresh();status("Proyecto nuevo.");};
$("png").onclick=()=>{syncProject();const spec=M.exportSpec(p);if(!p.frames.length)return;const canvas=mk(spec.columns*M.W,spec.rows*M.H),ctx=canvas.getContext("2d");p.frames.forEach((f,i)=>{const c=mk(M.W,M.H);renderLayers(c,f.layers);ctx.drawImage(c,i%spec.columns*M.W,Math.floor(i/spec.columns)*M.H);});canvas.toBlob(b=>{if(b)download(b,spec.name+".png");},"image/png");};
$("json").onclick=()=>{syncProject();const spec=M.exportSpec(p);download(new Blob([JSON.stringify(spec,null,2)],{type:"application/json"}),spec.name+".json");};
$("js").onclick=()=>{syncProject();const spec=M.exportSpec(p);download(new Blob([M.registration(spec)],{type:"text/javascript"}),spec.name+".js");};
for(const [k,v] of Object.entries(slots))$("slot").add(new Option(v,k));$("filter").add(new Option("Todas las categorías",""));for(const [k,v] of Object.entries(slots))$("filter").add(new Option(v,k));
refresh();
})();
