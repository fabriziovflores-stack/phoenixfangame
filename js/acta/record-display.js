/* AGYX record display procedures. PC = .nds file offset, RAM = 0x01ffc000 + PC.
   Private ARM memory. No network, eval, or external ROM dependency. */
(function(root){
"use strict";
const base=0x1ffc000,ram=new Uint8Array(0x110000),v=new DataView(ram.buffer);
function load(offset,s){ram.set(Uint8Array.from(atob(s),c=>c.charCodeAt(0)),offset);}
function word(offset,n){v.setUint32(offset,n,true);}
load(537952,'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');
load(520480,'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');
load(280828,'8E8t6TzQTeJ0Up/lAoCg4QNwoOG6MNXhuCDV4R5AoOMBkKDhAICN5QRAjeUAoKDhtADV4WhgneU4EIniCACN5bZA1eEYAIribLCd5QxAjeUQII3lFDCN5RhwjeUcYI3lAECg4yBAjeVgQJ3lYECN5WRAneVkQI3lVv3/6wRCn+UfEKDjujDU4bgg1OEAUKDj4ACK4gCAjeUEEI3ltMDU4TgQieIIwI3ltkDU4QxAjeUQII3lFDCN5RhwjeUcYI3lIFCN5UP9/+u8QZ/lIBCg47ow1OG4INThIACK4gCAjeUEEI3ltMDU4TgQieIIwI3ltsDU4QzAjeUQII3lFDCN5RhwjeUcYI3lIFCN5TH9/+u6MNThuCDU4SAAoOM4EIniAICN5QQAjeW0wNThUACK4gjAjeW2wNThDMCN5RAgjeUUMI3lGHCN5RxgjeUgUI3lIP3/67ow1OG4INThIACg4zgQieIAgI3lBACN5bTA1OGAAIriCMCN5bbA1OEMwI3lECCN5RQwjeUYcI3lHGCN5SBQjeUP/f/rujDU4bgg1OEgAKDjOBCJ4gCAjeUEAI3ltMDU4bAAiuIIwI3ltkDU4QxAjeUQII3lFDCN5RhwjeUcYI3lIFCN5f78/+sAAFvjPNCN0vCPvdgoAKDjMACN5YAAoOM0AI3lcACg44xAn+U4AI3lOACJ4gAAjeUBAIjiBACN5fAQ1OE6wIXiNACd5QgQjeXyMNThOBCd5QMqiOIMMI3l9ODU4RgwiuIQ4I3lFMCN5TDAneUYwI3lHMCN5WDAneUgcI3lJMCN5WTAneUowI3lLGCN5Xv+/+sBUIXiCwBV4QZAhOLh//+6PNCN4vCPveh0jAsCiIwLApyMCwKs2QoC8E8t6TzQTeJ0Up/lAoCg4QNwoOG6MNXhuCDV4R5AoOMBkKDhAICN5QRAjeUAoKDhtADV4WhgneU4EIniCACN5bZA1eEYAIribLCd5QxAjeUQII3lFDCN5RhwjeUcYI3lAECg4yBAjeVgQJ3lYECN5WRAneVkQI3lsfz/6wRCn+UfEKDjujDU4bgg1OEAUKDj4ACK4gCAjeUEEI3ltMDU4TgQieIIwI3ltkDU4QxAjeUQII3lFDCN5RhwjeUcYI3lIFCN5Z78/+u8QZ/lIBCg47ow1OG4INThIACK4gCAjeUEEI3ltMDU4TgQieIIwI3ltsDU4QzAjeUQII3lFDCN5RhwjeUcYI3lIFCN5Yz8/+u6MNThuCDU4SAAoOM4EIniAICN5QQAjeW0wNThUACK4gjAjeW2wNThDMCN5RAgjeUUMI3lGHCN5RxgjeUgUI3le/z/67ow1OG4INThIACg4zgQieIAgI3lBACN5bTA1OGAAIriCMCN5bbA1OEMwI3lECCN5RQwjeUYcI3lHGCN5SBQjeVq/P/rujDU4bgg1OEgAKDjOBCJ4gCAjeUEAI3ltMDU4bAAiuIIwI3ltkDU4QxAjeUQII3lFDCN5RhwjeUcYI3lIFCN5Vn8/+sAAFvjPNCN0vCPvdgoAKDjMACN5YAAoOM0AI3lcACg44xAn+U4AI3lOACJ4gAAjeUBAIjiBACN5fAQ1OEywIXiNACd5QgQjeXyMNThOBCd5QMqiOIMMI3l9ODU4RgwiuIQ4I3lFMCN5TDAneUYwI3lHMCN5WDAneUgcI3lJMCN5WTAneUowI3lLGCN5db9/+sBUIXiCwBV4QZAhOLh//+6PNCN4vCPveh0jAsCiIwLApyMCwKs2QoC');
load(475876,'8Ect6SjQTeLYRN3hAICg4QFwoOECYKDhA1Cg4QAAVOMAQKDjCwAACuwBn+XsEZ/lADCQ5eghn+WTAYTgpECg4ZQBg+AjMaDhkgOB4NQRn+UAMETg00CR4cwRn+UGmqDjujDR4bgg0eEaAKDjAKCg4wCQjeUEAI3ltMDR4QGaoOMIAKDhCMCN5bbA0eEHEKDhDMCN5RAgjeUUMI3lGKCN5RyQjeUgUI3l0D7/63wRn+UGmqDjujDR4bgg0eEbAKDjAJCN5QQAjeW0wNHhAZqg4wgAoOEIwI3ltsDR4RAQh+IMwI3lECCN5RQwjeUYoI3lHJCN5SBQjeW8Pv/rLAGf5QaqoOO6MNDhuCDQ4RsQoOMAwKDjAKCN5QQQjeW0ENDhBpCH4AGqoOMIEI3ltuDQ4QgAoOEwEEniDOCN5RAgjeUUMI3lGMCN5RygjeUgUI3lpj7/69jAn+UQEEniujDc4bgg3OEGmqDjHACg4wCQjeUEAI3ltKDc4QDgoOMBmqDjCKCN5bbA3OEIAKDhDMCN5RAgjeUUMI3lGOCN5RyQjeUgUI3lkT7/69gE3eEAAFDjKNCNAvCHvQh4AJ/lph+G4Low0OG4INDhB5qg4x1goOMAkI3lBGCN5bRg0OHBEIfgAHCg4whgjeW2kNDhAWqg4wQASOAMkI3lECCN5RQwjeUYcI3lHGCN5QgQQeIgUI3ldj7/6yjQjeLwh73osNsMAquqqqoGAAAAcIUMAiSMCwI4jAsCTIwLAmCMCwLwRy3pKNBN4thE3eEAgKDhAXCg4QJgoOEDUKDhAABU4wBAoOMLAAAK7AGf5ewRn+UAMJDl6CGf5ZMBhOCkQKDhlAGD4CMxoOGSA4Hg1BGf5QAwRODTQJHhzBGf5QaaoOO6MNHhuCDR4RYAoOMAoKDjAJCN5QQAjeW0wNHhAZqg4wgAoOEIwI3ltsDR4QcQoOEMwI3lECCN5RQwjeUYoI3lHJCN5SBQjeVBPv/rfBGf5QaaoOO6MNHhuCDR4RcAoOMAkI3lBACN5bTA0eEBmqDjCACg4QjAjeW2wNHhEBCH4gzAjeUQII3lFDCN5RigjeUckI3lIFCN5S0+/+ssAZ/lBqqg47ow0OG4INDhFxCg4wDAoOMAoI3lBBCN5bQQ0OEGkIfgAaqg4wgQjeW24NDhCACg4TAQSeIM4I3lECCN5RQwjeUYwI3lHKCN5SBQjeUXPv/r2MCf5RAQSeK6MNzhuCDc4QaaoOMYAKDjAJCN5QQAjeW0oNzhAOCg4wGaoOMIoI3ltsDc4QgAoOEMwI3lECCN5RQwjeUY4I3lHJCN5SBQjeUCPv/r2ATd4QAAUOMo0I0C8Ie9CHgAn+WmH4bgujDQ4bgg0OEHmqDjGWCg4wCQjeUEYI3ltGDQ4cEQh+AAcKDjCGCN5baQ0OEBaqDjBACI4AyQjeUQII3lFDCN5RhwjeUcYI3lCBBB4iBQjeXnPf/rKNCN4vCHveiw2wwCq6qqqgYAAABwhQwC1IsLAuiLCwL8iwsCEIwLAg==');
load(727468,'DAAIAAAAPAAIAAAAbAAIAAAAnAAIAAAADAA4AAAAPAA4AAAAbAA4AAAAnAA4AAAA');
load(772636,'EF8LAgAAAADgAHAAcAA4AAAAGQAgXwsCAABwAGoAUAA1ACgAAAAZALBhCwJ2AHAAagBQADUAKAAAABkAMF8LAnAAwABwACAAAAAQAAAAAADYYAsCAADAAHAAIAAAABAAAAAAAPBgCwJwAOAAcAAgAAAAEAAAAAAAUF8LAgAA4ABwACAAAAAQAAAAAACYYAsC+AAAAAgAIAAAABAAAAAAANBeCwLwAIAAEAAgAAgAEAAAAAAAYF8LAvgAIAAIACAAaAAQAAAAAACQYAsC+AAAAAgAIAAAABAAAAAAACBhCwLwAIAAEAAgAAgADgAAAAAAgF4LAvgAIAAIACAAaAAQAAAAAACoYQsC8AAAAAgAIAAAABAAAAAAAJhhCwLgAIAAEAAgAAgAEAAAAAAAQF8LAvAAIAAIACAAaAAQAAAAAADgYAsC8AAAAAgAIAAAABAAAAAAAFBhCwLgAIAAEAAgAAgAEAAAAAAAuGALAvAAIAAIACAAaAAQAAAAAADAYAsC8ACgAAgAIAAEABAAAAAAANhfCwLgAKAAEAAgAAgAEAAAAAAAcGILAvgAoAAIACAABAAQAAAAAABIXwsC4AAAABAAEAAIAAgAAAAAAOhgCwLgABAAEAAgAAgAEAAAAAAAEGELAuAAMAAQABAACAAIAAAAAACgYAsC8ABAABAAEAAIAAgAAAAAABhhCwLgAEAAEAAQAAgACAAAAAAA+F4LAuAAUAAQACAACAAQAAAAAACgYQsC4ABwABAAEAAIAAgAAAAAAMheCwLwAFAAEAAQAAgACAAAAAAAuF4LAgAAAAAIAGgABAA0AAAAAABAYQsCOAAAAAgAaAAEADQAAAAAAFhfCwIIAAAAMABoABgANAAAAAAAgGALAkgAAABLAEgAJQAkAAAAAAAAXwsCmAAAAAgASAAEACQAAAAAAJBeCwIAAAAAIgAiACIAIgAAAAAACF8LAiIAAAAiACIAIgAiAAAAAAB4YAsCAAAiACIAIgARAAAAAAAAALBgCwIiACIAIgAiABEAAAAAAAAASGELAngAAAAIAEIASgAiAAAAAACIYAsClQAAAAgAQgBKACIAAAAAAJheCwKCAAAAEABCAEoAIgAAAAAAaGALAngAQgAIAAIASgDg/wAAAADoXgsClQBCAAgAAgBKAOD/AAAAAKheCwKCAEIAEAACAEoA4P8AAAAA2GELAtIAAAAIADAABAAYAAAAAAAYXwsC6gAAAAgAMAAEABgAAAAAANBgCwLcAAAAEAAwAAgAGAAAAAAA4GELAgAASAAAAQYAgAADAAAAAAA4YAsCAAAAACgAIAAUABAAAAAAAJxpCwIAAAAAKAAoABQAFAAAAAAAqGkLAgAAAAAoACgAFAAUAAAAAAC0aQsCAAAAACgAKAAUABQAAAAAAJBpCwIAAAAAKAAoABQAFAAAAAAAwGkLAgAAAAAoACgAFAAUAAAAAADMaQsCAAAAACgAKAAUABQAAAAAANhpCwIAAAAAKAAoABQAFAAAAAAA5GkLAgAAAAAoACgAFAAUAAAAAABIYwsCAAAAACgAKAAUABQAAAAAAFBjCwIAAAAAKAAoABQAFAAAAAAA2GMLAgAAAAAoACgAFAAUAAAAAABoZAsCAAAAACgAKAAUABQAAAAAAHBkCwIAAAAAKAAoABQAFAAAAAAAwGQLAgAAAAAoACgAFAAUAAAAAAAwZQsCAAAAACgAKAAUABQAAAAAABhmCwIAAAAAKAAoABQAFAAAAAAAiGkLAgAAAABAAEAAIAAgAAAAAADwaQsCAAAAAIAAMgBAAA8AAAAAAPxpCwIAAAAAgAAQAEAAIAAAAAAACGoLAgAAAAAAATAAgAAYAAAAAAA4XwsCAAAAAEAAQAAgACAAAAAAABhkCwIAAAAAgAAyAEAADwAAAAAAIGQLAgAAAACAABAAQAAgAAAAAAAoZAsCAAAAAAABMACAABgAAAAAAA==');
load(836976,'AAECAwIBAAA=');
load(837324,'IgAAAND/MgBgAVwAIgAAAAAAJAD/AEgAtE8HAoxMBwK8SAcC9EYHAkQAAAAgAAIAgAAQAEgAAAAgAAIAgAAQAEQAAABiAEAAgAAQAEgAAABiAEAAgAAQAEQAAABiACgAgAAQAEgAAABiACgAgAAQAEIAAAAVAEAAQABAAEYAAAAVAEAAQABAAEIAAAAVACgAQABAAEYAAAAVACgAQABAAEMAAABgAFAAgAAyAEcAAABgAFAAgAAyAEMAAABgADgAgAAyAEcAAABgADgAgAAyADAAAADQ/zAAYAEGADAAAADQ/4oAYAEGADAAAADQ/yAAYAEGADAAAADQ/2oAYAEGAGB/BwJMfgcCaHsHAix6BwLodQcCgGoHAvBmBwKobwcCeIYMAoSGDAKQhgwCnIYMAqiGDAK0hgwCSIYMAlSGDALsCQcC3AkHAswJBwK8CQcCrAkHApwJBwKMCQcCfAkHApiFDAKohQwC2IUMAuiFDAK4hQwC0IUMAvCFDAIAhgwCqOkKAqTpCgKY6QoCkOkKAqzpCgKc6QoCoOkKApTpCgItAAAACABwAAgAMAAuAAAA8ABwAAgAMAAvAAAAEABwAOAAMAAwAAAAAAAwAP8ABgAwAAAAAACKAP8ABgAiAAAAAAA0AP8AWAAwAAAAAAAgAP8ABgAwAAAAAABqAP8ABgAiAAAAAAAkAP8ASAAtAAAACABwAAgAMAAuAAAA8ABwAAgAMAAvAAAAEABwAOAAMABw8gcCMOgHAnjlBwJY4QcChNMHArTQBwIgzwcCxM0HAvTLBwKYJwgC/CUIAtgfCALMHggCIBsIAkwXCAK0FQgCmA8IAkwKCALIBwgCoAQIAiMAAAAAAAAAIgAiACQAAAAKAAAAIgAiACUAAAAAAAoAIgAiACYAAAAKAAoAIgAiACMAAAATAD4AIgAiACQAAAA1AD4AIgAiACUAAAATAGAAIgAiACYAAAA1AGAAIgAiACMAAAATACYAIgAiACQAAAA1ACYAIgAiACUAAAATAEgAIgAiACYAAAA1AEgAIgAiAOjr7O3t7u7u7+/w8PDw8PHx8fHx8vLy8vLz8/Pz8/Pz8/T09PT09PT09PT09PT09CcAAAD4/wAACAASACgAAADAAAAACAASACkAAAAAAAAAwAASACoAAAD4/xIACAACACsAAADAABIACAACACwAAAAAABIAwAACACcAAABZAD4ACABCACgAAADlAD4ACABCACkAAABhAD4AhABCACoAAABZAIAACAACACsAAADlAIAACAACACwAAABhAIAAhAACACcAAABZACYACABCACgAAADlACYACABCACkAAABhACYAhABCACoAAABZAGgACAACACsAAADlAGgACAACACwAAABhAGgAhAACAA==');

const read=i=>v.getInt32(i,true),half=i=>v.getInt16(i,true);
function commands({detail=false,profiles=false,count=1,slot=0,page=0,tick=0,phase="",sample={},hidden=false,otherCount=0,otherSlot=0,otherPage=0,previousPage=0}={}){
 const r=new Int32Array(16),out=[],game=0x20d28fc-base,state=game+3568,inv=0x20cd02c-base,global=0x20cdbb0-base,screen=0x20cde7c-base;
 const proc=game+188,work=proc+28;
 const put=(i,n)=>v.setInt16(i,n,true);
 ram.fill(0,global,global+200);ram.fill(0,game,game+3900);
 word(global,tick);ram[global+4]=1;
 ram[game+3633]=1;ram[proc]=detail?12:11;ram[proc+1]=detail?1:2;
 const tab=+profiles;
 ram[state+8]=tab;
 for(const t of [0,1]){
  const n=t===tab?count:otherCount;
  ram[inv+16+t]=n;ram[state+3*t]=t===tab?page:otherPage;
  ram[state+3*t+1]=Math.max(0,(n-1)>>3);ram[state+3*t+2]=t===tab?slot:otherSlot;
 }
 if(!detail){
  for(const [i,n] of [[8,32],[10,36],[12,192],[14,19],[34,34+48*(slot%4)],[36,62+48*(slot>>2)],[38,10],[60,256],[140,56],[144,96]])put(work+i,n);
  ram[work+57]=1;ram[work+83]=1;ram[work+31]=+hidden;
  if(phase==="page"){
   ram[proc+1]=4;ram[proc+2]=1;ram[state+9]=page;ram[state+tab*3]=previousPage;
   ram[proc+184]=sample.incoming<0?16:32;put(screen+8,sample.outgoing);put(screen+20,sample.incoming);ram[work+31]=1;
  }
  if(phase==="tab"){ram[state+8]=sample.angle<90?1-tab:tab;put(state+6,sample.angle);ram[work+31]=1;ram[proc+1]=5;}
  if(phase==="open"||phase==="close"){put(state+6,sample.angle%180);put(work+114,sample.edge);put(work+138,sample.edge);ram[work+31]=1;}
  if(phase==="detail"||phase==="back"){
   put(work+34,sample.x);put(work+36,sample.y);put(work+38,sample.width??34);
   put(work+8,sample.nameX);put(work+10,sample.nameY);put(work+12,sample.nameWidth);
   put(work+14,sample.panel);put(work+92,sample.height);put(work+60,sample.offset);
   ram[work+57]=0;ram[work+83]=0;ram[work+28]=1;ram[proc+1]=7;
  }
 }else{
  ram[work+31]=1;ram[proc+1]=1;
  if(phase==="sheet"){put(work+34,sample.outgoing);put(work+36,sample.incoming);ram[proc+1]=2;}
 }
 let pc=detail?520480:537952,a=0,b=0;
 r[0]=game+base;r[13]=base+0x100000;r[14]=-1;
 for(let budget=10000;budget>0;budget--){
  const here=pc,w=read(pc),c=w>>>28;pc+=4;r[15]=base+here+8;
  if(c!==14&&![a===b,a!==b,(a>>>0)>=(b>>>0),(a>>>0)<(b>>>0),a<b,a>=b,false,false,(a>>>0)>(b>>>0),(a>>>0)<=(b>>>0),a>=b,a<b,a>b,a<=b][c])continue;
  const n=w>>>16&15,t=w>>>12&15,m=w&15;
  if((w>>>25&7)===5){
   const target=here+8+((w<<8)>>6);
   if(!(w&0x1000000)){pc=target;continue;}
   const arg=k=>k<4?r[k]:read(r[13]-base+(k-4)*4);
   if(target===278228)out.push([arg(5),arg(0),arg(1),arg(2),arg(3),arg(4),arg(6),arg(7),arg(8),arg(9),arg(10)]);
   else if(target===279896)out.push([arg(9),arg(3)+arg(6),arg(4)+arg(7),arg(10),arg(11),arg(2),0,0,arg(10),arg(11),arg(12)]);
   else if(target===282788)out.push([arg(3),arg(0),arg(1),256,48,arg(2),0,0,256,48,0]);
   else if(target===237188)r[0]=0;
   else if(target===291316)out.push([-1,arg(0),arg(1),arg(2),arg(3),1]);
   else if([281488,280828,475876,476448].includes(target)){r[14]=pc;pc=target;}
   else throw Error("DS draw call "+target);
   continue;
  }
  if((w>>>25&7)===4){
   if(w&0x100000){
    for(let j=0;j<16;j++)if(w&(1<<j)){r[j]=read(r[13]-base);r[13]+=4;}
    pc=r[15];if(pc===-1)return out;
   }else for(let j=14;j>=0;j--)if(w&(1<<j)){r[13]-=4;word(r[13]-base,r[j]);}
   continue;
  }
  if((w&0x0f8000f0)===0x00800090){
   const signed=w&0x400000,term=x=>BigInt(signed?x:x>>>0),prod=term(r[m])*term(r[w>>>8&15]);
   r[t]=Number(BigInt.asIntN(32,prod));r[n]=Number(prod>>32n);continue;
  }
  if((w&0x0fc000f0)===0x90){r[n]=Math.imul(r[m],r[w>>>8&15])+((w&0x200000)?r[t]:0);continue;}
  const load=w&0x100000,sh=w>>>7&31,rot=(w>>>8&15)*2,imm=w&255;
  const shifted=[r[m]<<sh,r[m]>>>sh,r[m]>>sh,r[m]>>>sh|r[m]<<(32-sh)][w>>>5&3];
  if((w>>>26&3)===1){
   const addr=r[n]-base+((w&0x800000)?1:-1)*((w&0x2000000)?shifted:w&4095);
   if(w&0x400000){if(load)r[t]=ram[addr];else ram[addr]=r[t];}
   else if(load)r[t]=read(addr);else word(addr,r[t]);
   continue;
  }
  if((w&0x90)===0x90&&!(w&0x2000000)){
   const addr=r[n]-base+((w&0x400000)?(w>>>4&240)|m:r[m]);
   if(!load)put(addr,r[t]);else r[t]=(w&96)===96?half(addr):(w&96)===64?v.getInt8(addr):v.getUint16(addr,true);
   continue;
  }
  const x=r[n],y=w&0x2000000?(imm>>>rot|imm<<(32-rot)):shifted;
  switch(w>>>21&15){
   case 0:r[t]=x&y;break;
   case 2:r[t]=x-y;break;
   case 3:r[t]=y-x;break;
   case 4:r[t]=x+y;break;
   case 10:a=x;b=y;continue;
   case 13:r[t]=y;break;
   default:throw Error("DS draw instruction "+here);
  }
  if(w&0x100000){a=r[t];b=0;}
 }
 throw Error("DS draw budget "+pc);
}
// The web host supplies textures for ACTA items, names and translated controls.
// The coordinate system stays 256 x 192 for record controls and animation.
const cache=new Map();let initialized=false;
const RECORD_W=256,RECORD_H=192;
function displayScale(canvas){
 const box=canvas.getBoundingClientRect?.(),dpr=Number(root.devicePixelRatio)||1;
 return Math.max(3,Math.min(8,Math.ceil(Math.max((box?.width||0)/RECORD_W,(box?.height||0)/RECORD_H)*dpr)));
}
let refresh=null;
function init(){
 if(initialized)return;initialized=true;
 // Explicitly request the two actual record font sizes before the first stable repaint.
 // document.fonts.ready alone does not guarantee a face has been requested yet.
 if(document.fonts?.load){
  Promise.all([document.fonts.load("12px Igiari"),document.fonts.load("11px Igiari"),document.fonts.load("10px Igiari")]).then(()=>refresh?.()).catch(()=>refresh?.());
 }else document.fonts?.ready.then(()=>refresh?.());
}
function icon(c,item,x,y,w,h){
 if(!item)return;
 const art=ART[item.who],ref=EVIMG[item.id]||art?.face||art?.base;
 let im;
 if(ref&&esAtlas(ref)){
  im=atlasFrame(ref);
  if(!im.complete){if(!im.recordWait){im.recordWait=true;im.listos.push(()=>refresh?.());}return;}
  const k=im.width/256,size=88*k;
  c.drawImage(im,(im.width-size)/2,16*k,size,size,x,y,w,h);return;
 }
 if(!ref&&item.icon){c.font=Math.floor(w*.7)+"px sans-serif";c.textAlign="center";c.fillText(item.icon,x+w/2,y+h/2,w);return;}
 const url=ref||"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(miniFace(item.who));
 if(!cache.has(url)){im=new Image();cache.set(url,im);im.onload=()=>refresh?.();im.src=url;}
 im=cache.get(url);
 if(!im.naturalWidth)return;
 const scale=Math.min(w/im.naturalWidth,h/im.naturalHeight),iw=Math.round(im.naturalWidth*scale),ih=Math.round(im.naturalHeight*scale);
 c.drawImage(im,x+Math.floor((w-iw)/2),y+Math.floor((h-ih)/2),iw,ih);
}
// The record uses ACTA CERO's own navy, parchment and antique-gold palette.
// All geometry is in logical screen pixels and shares the engine's hit boxes.
const palette={bg:"#101b2e",shadow:"#080f1c",panel:"#1c2c43",edge:"#98754a",gold:"#d9b878",light:"#f4dba0",paper:"#e5d6b5",paperDark:"#b8a47e",ink:"#253044",white:"#f5f0df",muted:"#a1afbe"};
function rect(c,x,y,w,h,color){
 if(w<=0||h<=0)return;
 c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function framePanel(c,x,y,w,h,fill=palette.panel,edge=palette.edge){
 rect(c,x,y,w,h,palette.shadow);
 rect(c,x+1,y+1,w-2,h-2,edge);
 rect(c,x+2,y+2,w-4,h-4,fill);
 rect(c,x+2,y+2,w-4,1,palette.gold);
}
function font(c,size){c.font=size+"px Igiari, monospace";c.textBaseline="middle";}
function width(c,s){return c.measureText(s).width;}
// Draw the original game font directly on the high-resolution canvas.
function drawText(c,s,x,y,color){
 if(!s)return;
 c.fillStyle=color;
 c.textAlign="left";
 c.fillText(s,x,y);
}
function fit(c,value,max){
 const s=String(value??"");if(width(c,s)<=max)return s;
 const chars=Array.from(s);while(chars.length&&width(c,chars.join("")+"…")>max)chars.pop();
 return chars.join("")+"…";
}
function label(c,value,x,y,w,color=palette.white,size=12,align="center"){
 c.save();font(c,size);c.textAlign="left";c.fillStyle=color;
 const s=fit(c,value,w);const dx=align==="center"?(w-width(c,s))/2:0;
 drawText(c,s,x+dx,y,color);c.restore();
}
// Measure using the same font and scale used to draw. Long words are split instead
// of being squeezed by fillText's maxWidth or clipped outside their panel.
function lines(c,value,max){
 const result=[];let red=false,row=[],used=0;
 const flush=()=>{result.push(row);row=[];used=0;};
 for(const para of String(value??"").split("\n")){
  for(const word of para.split(/\s+/)){
   const color=red||word.includes("[r]");let s=word.replace(/\[\/?r\]/g,"");
   if(word.includes("[r]"))red=true;if(word.includes("[/r]"))red=false;
   if(!s)continue;
   if(row.length&&used+width(c,s)>max)flush();
   while(width(c,s)>max){
    let p="";for(const ch of s){if(p&&width(c,p+ch)>max)break;p+=ch;}
    row.push([used,p,color]);s=s.slice(p.length);flush();
   }
   if(s){row.push([used,s,color]);used+=width(c,s)+width(c," ");}
  }
  flush();
 }
 return result;
}
function drawRows(c,rows,x,y,step,color,highlight,count=rows.length){
 c.textAlign="left";
 rows.slice(0,count).forEach((row,i)=>row.forEach(([dx,s,r])=>{
  drawText(c,s,x+dx,y+i*step,r?highlight:color);
 }));
}
// Translate the record routine's draw calls into ACTA artwork.
// No independent grid, detail coordinates or transition choreography here.
function drawCommands(c,model,phase,sample){
 const {items,index,detail,profiles,previous,other,hidden}=model;
 const transition=phase==="detail"||phase==="back";
 const isDetail=detail&&!transition,slot=index&7,page=index>>3;
 const prior=previous?.items?previous:{...model,index:previous?.index??index};
 const otherPage=phase==="tab"?(prior.index>>3):0;
 const stream=commands({
  detail:isDetail,profiles,count:items.length,slot,page,
  tick:gameTime.frame(),phase,sample,hidden:hidden||!items[index],
  otherCount:other?.length||0,otherSlot:prior.index&7,otherPage,previousPage:prior.index>>3
 });
 // The arrows' presence is dictated by the procedure, including its blink state.
 // Side rails should be invisible only when navigation is unavailable.
 const canNavigate=isDetail?items.length>1:items.length>8;
 const ordered=stream.slice().sort((a,b)=>a[5]-b[5]);
 const infoFor=(m,it)=>[it?.tipo?"Tipo: "+it.tipo:m.profiles?"Perfil":"",it?.origen?"Origen: "+it.origen:""].filter(Boolean).join("\n");
 const sheetModel=model;
 const nameModel=(id)=>phase==="tab"&&((id===72)!==profiles)?prior:model;
 for(const [id,x,y,w,h,z,u,v,sw,sh,angle] of ordered){
  if(id<0||w<=0||h<=0)continue;
  c.save();
  if(angle){
   const k=Math.abs(Math.cos(angle*Math.PI/32768));
   c.translate(128,0);c.scale(Math.max(.004,k),1);c.translate(-128,0);
  }
  if(id>=22&&id<=29){
   if(canNavigate){
    if(id===25||id===29){
     const cx=x+w/2,cy=y+h/2,d=id===25?-1:1;
     c.strokeStyle=palette.light;c.lineWidth=1.7;c.lineJoin="round";c.lineCap="round";
     c.beginPath();c.moveTo(cx-d*2.5,cy-5);c.lineTo(cx+d*3,cy);c.lineTo(cx-d*2.5,cy+5);c.stroke();
    }else{
     rect(c,x+1,y,w-2,h,"#263c56");rect(c,x+1,y,1,h,palette.edge);rect(c,x+w-2,y,1,h,palette.edge);
     if(id===22||id===26)rect(c,x+1,y,w-2,1,palette.gold);
     if(id===24||id===28)rect(c,x+1,y+h-1,w-2,1,palette.edge);
    }
   }
  }else if(id>=30&&id<=32){
   rect(c,x,y,w,h,palette.panel);
   if(id===30)rect(c,x,y,1,h,palette.edge);
   if(id===31)rect(c,x+w-1,y,1,h,palette.edge);
   if(id===32){
    // The original routine emits one 48-pixel-wide column tile.
    // Decorate its two cells using ACTA's own palette.
    const inset=4,cell=w-8;
    for(let top=y+8;top+cell<=y+h;top+=w)framePanel(c,x+inset,top,cell,cell,"#22354b","#3b4b5e");
   }
  }else if(id===34){
   if(z<0)rect(c,x,y,w,h,palette.panel);
  }else if(id>=35&&id<=38){
   const l=id===35||id===37,t=id===35||id===36;
   // Only draw the outside edges of each corner tile.
   rect(c,l?x:x+w-1,y,1,h,palette.light);
   rect(c,x,t?y:y+h-1,w,1,palette.light);
  }else if(id>=39&&id<=44){
   rect(c,x,y,w,h,palette.panel);
   if(id===39||id===42)rect(c,x,y,1,h,palette.edge);
   if(id===40||id===43)rect(c,x+w-1,y,1,h,palette.edge);
   if(id<=41)rect(c,x,y,w,1,palette.gold);
   else rect(c,x,y+h-1,w,1,palette.edge);
  }else if(id>=45&&id<=47){
   rect(c,x,y,w,h,palette.panel);
   rect(c,x,y,w,1,palette.gold);rect(c,x,y+h-1,w,1,palette.edge);
   if(id===45)rect(c,x,y,1,h,palette.edge);
   if(id===46)rect(c,x+w-1,y,1,h,palette.edge);
  }else if(id===48){
   rect(c,x,y,w,h,palette.bg);rect(c,x,y+h-1,w,1,palette.edge);
  }else if(id>=50&&id<=65){
   const alternate=(id>=58)!==profiles;
   const src=phase==="page"?(alternate?model:prior):alternate?(phase==="tab"?prior:{items:other||[],index:0}):model;
   const item=src.items[(src.index>>3)*8+(id-50)%8];
   if(item){
    framePanel(c,x,y,w,h,palette.paper);
    const hide=hidden&&src===model&&item===items[index];
    if(!hide)icon(c,item,x+2,y+2,w-4,h-4);
   }
  }else if(id===66||id===70){
   const it=model.items[index];
   framePanel(c,x,y,w,h,palette.paper);
   if(it&&!hidden)icon(c,it,x+2,y+2,w-4,h-4);
  }else if(id===68||id===72){
   const m=nameModel(id),name=m.items[m.index]?.name||"(Sin registros)";
   // Use the emitted area; reduce font only if a long name needs it.
   font(c,12);const size=Math.max(9,Math.min(12,12*(w-4)/Math.max(1,width(c,name))));
   label(c,name,x+2,y+h/2,w-4,palette.light,size);
  }else if(id===67||id===71){
   const m=sheetModel,it=m.items[m.index],info=infoFor(m,it);
   rect(c,x,y,w,h-2,palette.paper);
   font(c,11);
   const rows=lines(c,info,w-8),limit=Math.floor((h-5)/11),overflow=rows.length>limit;
   drawRows(c,rows,x+4,y+6,11,palette.ink,palette.ink,overflow?limit-1:limit);
   if(overflow)label(c,"+ Ver descripción",x+4,y+h-7,w-8,palette.ink,10,"left");
  }else if(id===69||id===73){
   const m=model,it=m.items[m.index],info=infoFor(m,it);
   font(c,11);
   const overflow=lines(c,info,120).length>4;
   const rows=lines(c,[overflow?info:"",m.description||""].filter(Boolean).join("\n"),w-38);
   const max=Math.max(0,rows.length-3),scroll=Math.min(max,Math.max(0,m.scroll||0));
   model.maxScroll=max;
   drawRows(c,rows.slice(scroll,scroll+3),x+14,y+8,14,palette.white,"#ffb9a4");
   if(scroll)label(c,"▲",x+w-21,y+7,9,palette.light,10);
   if(scroll<max)label(c,"▼",x+w-21,y+h-10,9,palette.light,10);
  }
  c.restore();
 }
 return stream;
}
function drawControls(c,m){
 for(const {text,x,y,w,h,active} of m.controls){
  if(!text)continue;
  framePanel(c,x+1,y+1,w-2,h-2,active?"#54452e":"#263c56",active?palette.light:palette.edge);
  label(c,text,x+5,y+Math.floor(h/2),w-10,active?palette.light:palette.white,12);
 }
 if(!m.detail){
  const page=(m.index>>3)+1,pages=Math.max(1,Math.ceil(m.items.length/8));
  label(c,m.prompt||page+"/"+pages,84,178,78,palette.muted,11);
 }
}
function paint(canvas,model,phase="",sample={}){
 init();
 const scale=displayScale(canvas);
 if(canvas.width!==RECORD_W*scale||canvas.height!==RECORD_H*scale){canvas.width=RECORD_W*scale;canvas.height=RECORD_H*scale;}
 const c=canvas.getContext("2d",{alpha:false});
 c.setTransform(scale,0,0,scale,0,0);c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";c.textBaseline="middle";
 rect(c,0,0,256,192,palette.bg);
 rect(c,0,31,256,1,palette.edge);rect(c,0,162,256,1,palette.edge);
 // The interpreter is the sole source of on-screen record drawing orders.
 c.save();c.beginPath();c.rect(0,32,256,130);c.clip();
 let stream;
 if(phase==="sheet"&&model.previous?.items&&Number.isFinite(sample.incoming)&&Number.isFinite(sample.outgoing)){
  // Each page has its own item, metadata, notes and scroll position.
  // Use the two displacements supplied by the game clock for the whole sheet.
  stream=[];
  for(const [sheet,offset] of [[model.previous,sample.outgoing],[model,sample.incoming]]){
   c.save();c.translate(offset,0);c.beginPath();c.rect(0,0,256,192);c.clip();
   stream.push(...drawCommands(c,sheet,"",{}));c.restore();
  }
 }else stream=drawCommands(c,model,phase,sample);
 c.restore();
 if(canvas.dataset){canvas.dataset.arm9=model.detail&&phase!=="detail"&&phase!=="back"?"0207b120":"0207f560";canvas.dataset.drawCommands=String(stream.length);}
 drawControls(c,model);

}
function mount(canvas,model){
 const repaint=()=>{if(canvas.isConnected)paint(canvas,model,model.phase,model.sample);};
 refresh=repaint;
 const observer=typeof ResizeObserver==="function"?new ResizeObserver(()=>repaint()):null;
 observer?.observe(canvas);
 const draw=(phase="",sample={})=>{model.phase=phase;model.sample=sample;repaint();};
 draw();
 return {draw,model,release(){observer?.disconnect();if(refresh===repaint)refresh=null;}};
}
root.ActaRecordDisplay=Object.freeze({commands,mount});
})(globalThis);
