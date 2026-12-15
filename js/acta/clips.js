/* Clips por personaje, usando los recursos que ya están en la rama de Claude.
   Se integran con los atlas de cerca, juicio y NDS.
   OJO: un clip llamado "idle:<emoción>" reemplaza al personaje mientras está quieto en esa emoción.
   Sus cuadros deben estar calzados con la cara de esa emoción (mismo tamaño y posición), si no, el personaje
   salta cada vez que deja de hablar. La corbata de Fallas (corbata1–8) viene de otra fila de su hoja, a otra
   escala, así que NO sirve como idle: queda registrada como "corbata" (solo a pedido) hasta tener una hoja
   de idle hecha a partir de su base.png. */
// (La corbata al viento de Fallas se borró junto con sus dibujos antiguos: hoy solo usa las hojas fallas-v2-a/b.)
// Para añadir una hoja exportada por Animation Studio (calzada con base.png):
// ACTA.registerClip("fallas","idle:normal",{frames:ACTA.sheetFrames("assets/personajes/fallas/idle-sheet.png",{columns:4,rows:2,count:8,frameDuration:120}),loop:true});

/* Justo: capas extraídas de la hoja idle del dueño, diciembre 2026.
   Mantener el cuerpo y la boca originales, incluso en los atlas de juicio y cerca.
   Ritmo neutral y de habla de la ROM europea: sin respiración artificial por defecto.
   Se conservan los recursos de V3 y las variantes anteriores para otras pruebas.
   El parche anterior de 24×10 sustituía demasiado del rostro; esta revisión conserva el contorno. */
(function(A){
 const hz=59.8261;
 // V3: tres grados de cierre, comprobados sobre los píxeles de base.png.
 // Los párpados ocupan exclusivamente la región del ojo. Sin tocar la ceja (y<=41),
 // la nariz/contorno facial (x>=115), la mandíbula ni el cuerpo.
 const eyeColors={s:"#f8c8a8",a:"#e8b098",b:"#d8a088",c:"#b88068",d:"#906050",e:"#683830",l:"#482820",k:"#281810"};
 const lidMasks=[
  [],
  [[42,96,"bbaac"],[43,96,"dell"],[43,100,"e"],[44,111,"d"]],
  [[42,96,"baaaabc"],[43,95,"ceeddcba"],[44,96,"acellled"],[45,100,"bca"],[43,111,"b"],[44,111,"el"]],
  [[42,95,"cbaaabc"],[43,95,"ebaaabbbdee"],[44,96,"dleeellcaa"],[45,99,"bddeaab"],[43,111,"bc"],[44,111,"el"]]
 ];
 function paintLid(t,f,x,y){
  const rows=lidMasks[f.idlePart]||lidMasks[0];
  t.save();t.globalCompositeOperation="source-atop";
  for(const [yy,xx,colors] of rows)Array.from(colors).forEach((color,i)=>{
    const px=x(xx+i),py=y(yy);t.fillStyle=eyeColors[color];
    t.fillRect(px,py,Math.max(1,x(xx+i+1)-px),Math.max(1,y(yy+1)-py));
  });
  t.restore();
 }
 const frame=(ticks,idlePart,breath=0)=>({key:"base",ticks,duration:ticks*1000/hz,idlePart,breath});
 const blink=[frame(2,1),frame(2,2),frame(3,3),frame(2,2),frame(2,1)];
 // Tabla neutral de Phoenix, ROM europea AGYX, banco 0, desplazamiento 0x000.
 // Duraciones ordinarias exactas; 0xFF es el registro terminal, no una duración.
 // La apariencia de los párpados es propia de Justo (V3).
 const frames=[frame(100,0),frame(4,2),frame(4,3),frame(4,2),frame(100,0),frame(3,2),frame(3,3),frame(3,2),frame(100,0)];
 A.registerClip("ines","idle:normal",{frames,loop:true});
 A.justoIdleFrames=frames;
 A.justoBlinkFrames=[frame(4,0),...blink,frame(4,0)];
 // Habla neutral: recortes de boca de la hoja 4×2 entregada por el dueño.
 // Cada fila contiene 10 píxeles RGB cuantizados, adaptados al área x100–109, y58–63.
 // Se mantiene el mismo cuerpo maestro y no se traslada el borde de la mandíbula.
 const mouths=[
 [],
 ["f8c898f8c098f8c898f8d098f8d0a0f8d0a0f8c8a0f8c8a0f8c8a0f8c8a0","f8c8a0f8d0a8f8c8a0d8a880b88868c09078c89880d0a880e8b890f0b090","f8c098885838804028803028682018904848b07070b07870906058582018","f8c0a0c89870b07858b87058b05848a85040b05848984840481810785040","f8c098f8d0a0f8c8a0f8c0a0f8c098f8c8a0f8c8a8f8c8a8f0c0a0f8c0a0","f8c098f8c090f8c090f8c090f8c090e8a880e8a880f0a078f8b888f0c098"],
 ["f8c098f8c8a0f8d0a8f0b898e0a880e0a880e0a880e8b088f8c098f8c8a0","f8c8a0e8b090906050784830c09080c8a088c09880c09078c09078c89878","d8a880783828701820882830904848704840604038907070806868402018","a87050883028c04848a83030982828903020601808380000200000684030","e8b098a05040a05048a86050a04040a03830a03838703028280800c89880","f8c8a0f0b898b08868c89880d8a890d0a890d0a090c8a090786048e0c0a0"],
 ["f8c8a0f8c898f8c898f8c8a0f8d0a0f8d0a0f8c8a0f8d0a0f8c8a0f8c8a0","f8c898f8c8a0f8d0a8f8c098d8a080c89070d09878d8a880e8b890f0b890","f8d0a0c08860904830984830782820904038b07868b08070a06860602818","f8c8a0e0b088b88060b06858b05040b05040a05840905840501810905840","f8c098f8c8a0f8d0a8f8c8a0f8c0a0f8c8a0f8c8a0f8c8a8e8b8a0f0c0a0","f8c898f8c898f8c098f0c898f8c098f0b088e8a880e8a880f8b898f0c0a0"],
 ["f8c898f8c898f8d0a0f8d0a0f8d0a8f8c898f0c090f8c090f8c098f8c8a0","f8c898f0c098e8b090b87058905040b07860c89078d89888d8a088b07060","f8c898905838682010602010602018803830985048885848401818401810","f8c898e8b088d8a078c08860c08060c08060c88868c08060784838b88068","f8c098f8c898f8c898f8c8a0f8c898f8c898f8c8a0f8c098f8c8a0f8c8a0","f8c898f8c098f8c098f8c090f8b890e09870d89068e09070f0b088d8a888"],
 ["f8c8a0f8d0a8e0b890c89870c09070c09070c09070d8a080d8a080f0b890","f8c8a0986848501818784040986868987870a8a090b8a090c8a898a08070","b08058681008802020781818701820501010280800301010503030482820","905838a04038c04048b03838983030802828602018481818200000603828","b07858983830b04840b04040b84040b04040a83838681818400808c88870","f8c098a86850b07060b87060a05048a05048b05850984848783830d8a080"],
 ["f8c898f8c8a0f8d0a0f8d0a0f8c898f0b088e8b088e8b890f0b898f8c8a8","f8c8a0f0b898c09070905840884838b07870b89880c8a890d0a090a06058","f8d0a0885038601810802020882830903848783838502820402820482010","f8c8a0e0a888b87860b05850b86050b06050b06048804030280000a07050","f8c898f8c8a0f8d0a8f0c098e8b090e8b898e8b898f0c0a0e0a898f0c098","f8c8a0f8c898f8c098f8c898f8c098f0b088f8b890f0b090f8c8a8d8a890"]
 ];
 function paintMouth(t,f,x,y){
   const rows=mouths[f.mouthPart]||mouths[0];
   t.save();t.globalCompositeOperation="source-atop";
   rows.forEach((row,j)=>{for(let i=0;i<10;i++){
     const hex=row.slice(i*6,i*6+6),g=parseInt(hex.slice(2,4),16);
     // Solo borrar la línea de labios anterior en las filas centrales; no cambiar piel periférica.
     if((j===0||j>=4)&&g>=180)continue;
     if(j===5&&f.mouthPart!==5&&f.mouthPart!==2)continue;
     // El extremo inferior derecho coincide con el borde facial: conservarlo.
     if(j>=4&&i===9)continue;
     const px=x(100+i),py=y(58+j);
     t.fillStyle=g>=190?"#f8c8a8":"#"+hex;
     t.fillRect(px,py,Math.max(1,x(101+i)-px),Math.max(1,y(59+j)-py));
   }});
   t.restore();
 }
 // Tabla neutral de habla, mismo banco, desplazamiento 0x18c.
 // Boca cerrada=0, semiabierta=1, abierta=2. No se copian imágenes de Phoenix.
 // La ROM usa boca cerrada durante sus tres cuadros de parpadeo.
 const speakFrame=(ticks,mouthPart,idlePart=0)=>({...frame(ticks,idlePart),mouthPart});
 const C=()=>speakFrame(8,0), O=()=>speakFrame(8,2), M=()=>speakFrame(8,1);
 const speech=[C(),O(),M(),O(),C(),O(),M(),O(),
  speakFrame(3,0,2),speakFrame(3,0,3),speakFrame(3,0,2),
  O(),M(),O(),C(),O(),M(),O(),C(),O(),M(),O()];
 A.registerClip("ines","talk:normal",{frames:speech,loop:true});
 A.justoTalkFrames=speech;
 // ROM AGYX, banco 1: 8,3,3,20,5,20; segundo registro flags=2, songId=0x46.
 // Adaptación: base -> slam, pues no hay pose de preparación registrada.
 // 11 ticks adicionales conservan la espera de 70 ticks de ACTA.
 const slamFrame=(key,ticks,event)=>({key,ticks,duration:ticks*1000/hz,...(event?{event}:{})});
 const slamFrames=[slamFrame("base",8),slamFrame("slam",3,"slamImpact"),slamFrame("slam",3),slamFrame("slam",20),slamFrame("slam",5),slamFrame("slam",20),slamFrame("slam",11)];
 A.justoSlamFrames=slamFrames;
 A.registerClip("ines","action:slam",{frames:slamFrames,loops:1});

 let tmp=null;
 A.preloadJustoIdle=function(){return null;};
 A.paintJustoIdle=function(c,im,f,view=""){
  if(!tmp){tmp=document.createElement("canvas");tmp.width=256;tmp.height=192;}
  const t=tmp.getContext("2d");
  const [bx,by,s]=view==="juicio"?[25,12,170/130]:view==="cerca"?[10,23,169/130]:[28,11,1];
  const x=v=>Math.round(bx+(v-28)*s),y=v=>Math.round(by+(v-11)*s);
  t.clearRect(0,0,256,192);t.drawImage(im,0,0,256,192);
  if(f.idlePart>0)paintLid(t,f,x,y);
  if(f.mouthPart>0)paintMouth(t,f,x,y);
  if(!f.breath){c.drawImage(tmp,0,0);return;}
  // Ancla fija de cuello y cintura. Solo la banda del torso se deforma.
  const a=y(73),b=y(102),d=Math.min(192,y(140)),shift=Math.min(b-a-1,Math.round(f.breath*s)),mid=b-shift;
  c.save();c.imageSmoothingEnabled=false;
  c.drawImage(tmp,0,0,256,a,0,0,256,a);
  c.drawImage(tmp,0,a,256,b-a,0,a,256,mid-a);
  c.drawImage(tmp,0,b,256,d-b,0,mid,256,d-mid);
  if(d<192)c.drawImage(tmp,0,d,256,192-d,0,d,256,192-d);
  c.restore();
 };
 A.preloadJustoIdle();
})(ACTA);
