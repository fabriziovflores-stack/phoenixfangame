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
   Parpadeo: tres recortes reales. Respiración: desplazamiento de pecho medido en la segunda fila,
   reducido a 1–2 px para no mover la cabeza ni cambiar el anclaje.
   El PNG de ojos se conserva como data URI para que funcione también en vistas previas. */
(function(A){
 const hz=59.8261, eyesURI="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAAAKCAMAAAAgo+gSAAAAwFBMVEWtlGmbcVpKJB5dLSGycl/Yp5BtVDlpW1ezpJfEj3PxlHTdpYk9EhAcEglkWTrDcln/1bD/4LQAAAD7yqT7y6T+1K7yt5L4xZuLZVD+1ayziGwXBAJSNyvuqon9ypsvGhFpRjbMmXZ2V0bOqIglBgVbRjKqemUtBQVGFxFnOiyrZlHNfGbUh2/tt5QxJR02JyGLSjqUXEypWkrunHtHIhhnVDuGTEGKW0+UcVevgmfGaVnSpHzVqIXZspTuxpwUAABIYxSgAAAAQHRSTlPygID9/v+A//+A/4CA/nr/f/8A/oD////+gP76/P+A/v3+//79/v+A//7///+A/v3//////v7/gP+A//+A/n6AF/Y5CwAAAWVJREFUeNp1kNV6wzAMRpPCSkNTHNthaLDMtPd/qznQNNvX6fJY/5ElxUQI5aPOdPoy0XWEwL1ME+n5fjrtqEjXzQfPTdOcqK/fnX0uudlwBUFIDCNNY85FCB8BpGkaIQmNuEU9rLe57E+WG265DtTbIlLUOFt1I99SATR6Fi8CEMPiKVtEnNtHAAmblSIIsVSt00Xk+10VYM2zeSnCh5jSMFs7H2kvvAAsfLcKOARjKeuvTovdCMDZW1By7FDmnA1CTslqdwRfrh/fV1O84cDigo6JXIFyIWqRbbshYzRZl7zbq1aD2lYM3CCwl5khV2N+bN9FcuyVHc4egfJGdDavAxj3aSCEywiW3LLthstvDgOXGQVfzq3m2PKsmlxcw4WIiW0dkBNwuRwsB9SBor+IVA8IeJugEbUKgWuoNKIicuee0+KtfkKV5yLIngf+49jxatHvAuj2UgX+8M/L+1Ou39SS/wBu4UE4AVImLAAAAABJRU5ErkJggg==";
 const frame=(ticks,idlePart,breath=0)=>({key:"base",ticks,duration:ticks*1000/hz,idlePart,breath});
 const blink=[frame(4,1),frame(4,2),frame(4,3)];
 const frames=[frame(100,0),...blink,frame(100,0),frame(12,0,1),frame(20,0,2),frame(12,0,0),frame(21,0)];
 A.registerClip("ines","idle:normal",{frames,loop:true});
 A.justoIdleFrames=frames;
 A.justoBlinkFrames=[frame(4,0),...blink,frame(4,0)];
 let eyes=null,tmp=null;
 A.preloadJustoIdle=function(){if(!eyes&&typeof Image!=="undefined"){eyes=new Image();eyes.src=eyesURI;}return eyes;};
 A.paintJustoIdle=function(c,im,f,view=""){
  if(!tmp){tmp=document.createElement("canvas");tmp.width=256;tmp.height=192;}
  const t=tmp.getContext("2d");
  const [bx,by,s]=view==="juicio"?[25,12,170/130]:view==="cerca"?[10,23,169/130]:[28,11,1];
  const x=v=>Math.round(bx+(v-28)*s),y=v=>Math.round(by+(v-11)*s);
  t.clearRect(0,0,256,192);t.drawImage(im,0,0,256,192);
  const p=A.preloadJustoIdle();
  if(f.idlePart>0&&p&&p.complete&&p.naturalWidth===72){
   t.save();t.globalCompositeOperation="source-atop";t.imageSmoothingEnabled=false;
   t.drawImage(p,(f.idlePart-1)*24,0,24,10,x(93),y(40),Math.round(24*s),Math.round(10*s));t.restore();
  }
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
