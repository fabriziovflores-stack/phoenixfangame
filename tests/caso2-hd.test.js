// Ejecutar con node tests/caso2-hd.test.js. El DOM simulado no mide ni dibuja.
const fs=require("node:fs"), vm=require("node:vm"), assert=require("node:assert/strict");
const leer=r=>fs.readFileSync(require("node:path").join(__dirname,"..",r),"utf8");
const nada=()=>{}, nodo=()=>({
  addEventListener:nada,append:nada,prepend:nada,after:nada,before:nada,setAttribute:nada,
  classList:{
    clases:new Set(),contains(k){return this.clases.has(k)},
    toggle(k,valor){ if(valor)this.add(k); else this.remove(k); },
    add(...ks){ for(const k of ks)this.clases.add(k); },
    remove(...ks){ for(const k of ks)this.clases.delete(k); }
  },
  style:{},dataset:{},getContext:()=>({canvas:{}}),scrollHeight:1,clientHeight:1,
  animate:()=>({cancel:nada}),getAnimations:()=>[]
});
const elementos={}, $=id=>elementos[id]??=nodo();
const ctx=vm.createContext({
  $,Audio:function(){return nodo()},location:{protocol:"file:"},CASOS_HD:{},PERSONAJES_HD:{},console,performance,assert,addEventListener:nada,
  requestAnimationFrame:nada,document:{createElement:nodo,addEventListener:nada,querySelector:nodo,querySelectorAll:()=>[]}
});
const ejecutar=fuente=>vm.runInContext(fuente,ctx);
ejecutar(leer("casos-hd/caso2.js"));
const caso=ctx.CASOS_HD.caso2;
for(const hoja of new Set(Object.values(caso.personajes).map(p=>p.hoja))){
  ejecutar(leer("assets-hd/personajes/"+hoja+"/indice.js"));
}
for(const archivo of ["juicio","investigacion","motor"]) ejecutar(leer("js-hd/"+archivo+".js"));
ejecutar("CASO=CASOS_HD.caso2");
const css=leer("css-hd/estilo.css"), planos=[], frases=[], opciones=[];
function gesto(q,g,ms){
  const hoja=caso.personajes[q]?.hoja, poses=ctx.PERSONAJES_HD[hoja]?.gestos;
  const pose=poses?.[g]||poses?.["tribunal_"+g]||poses?.["frente_"+g];
  assert.ok(pose,q+" / "+g);
  if(ms) assert.ok((pose.entrada||[]).reduce((n,f)=>n+f[1],0)*1000/60<=ms,q+" / "+g+" se corta a los "+ms);
}
function revisar(p){
  if(!p||typeof p!=="object") return;
  assert.notEqual(p.clase,"acotacion");
  if(p.detalle) assert.ok(css.includes("."+p.detalle),"Falta el inserto "+p.detalle);
  if(p.opciones?.some(o=>o.lineas[0]?.marca==="rutaA")) opciones.push(p.opciones);
  if(p.reacciones){
    planos.push(p);
    for(const [q,g,ms] of p.reacciones) gesto(q,g,ms||p.ms);
  }
  if(p.texto?.includes("[m=")){
    frases.push(p);
    for(const m of p.texto.matchAll(/\[m=([\w-]+)\]/g)) gesto(p.quien,m[1]);
  }
  Object.values(p).forEach(revisar);
}
revisar(caso.guion);
assert.ok(frases.length>0);
assert.equal(opciones.length,1);
for(const ruta of ["rutaA","rutaB"]){
  if(ruta==="rutaB") opciones[0].reverse();
  for(const [i,p] of caso.guion.entries()) if(p.punto){
    const estado=ejecutar("dichos=[]; enSeco("+i+")");
    assert.ok(estado.dichos.every(d=>d.clase!=="acotacion"&&!d.texto.includes("[m=")));
    if(p.punto==="El juicio"||p.punto==="La lámina"){
      assert.ok(estado.marcas.has(ruta));
      assert.ok(estado.tengo.includes("estuche"));
      assert.equal(estado.tengo.includes("copia"),ruta==="rutaA");
      assert.equal(estado.tengo.includes("diario"),ruta==="rutaB");
      if(p.punto==="La lámina") assert.ok(estado.tengo.includes("parte"));
    }
  }
}
opciones[0].reverse();
// Probar también la reproducción de cada secuencia, sin cargar imágenes ni audio.
ctx.planos=planos;
ejecutar(`
  let oidos=[],vistosAhora=[],cola=[];
  ponGesto=(hoja,g,fin,golpe)=>{ vistosAhora.push([hoja,g]); golpe?.(); fin(); };
  sfx=s=>oidos.push(s);
  efectoDe=()=>{};
  luego=(ms,f)=>cola.push(f);
  for(const p of planos){
    let fin=0; oidos=[]; vistosAhora=[];
    reacciones(p,()=>fin++);
    while(cola.length) cola.shift()();
    assert.equal(fin,1);
    assert.deepEqual(vistosAhora,p.reacciones.map(([q,g])=>[CASO.personajes[q].hoja,g]));
    if(p.reacciones[0][2]){
      assert.deepEqual(oidos,[p.sfx,...p.reacciones.map(r=>r[3])].filter(Boolean));
    }
  }
`);
// Las dos pistas se precargan y permanecen visibles hasta el toque.
const insertos=[];
ctx.insertos=insertos;
ejecutar(`
  repasaGuion(CASO.guion,p=>{
    if(p.amplia){
      const claves=clavesDe(p);
      assert.ok(claves.includes("I"+p.muestra));
      insertos.push(p);
    }
  });
  puesto=null;
`);
assert.deepEqual(insertos.map(p=>p.muestra.split("v14-")[1]).sort(),["lana.svg","pasador.svg"]);
for(const p of insertos){
  assert.ok(p.esperaToque);
  assert.match(leer(p.muestra),/^<svg /);
}
ejecutar(`
  negro=()=>{};
  for(const p of insertos){
    const antes=[...tengo], historial=dichos.length;
    let fin=0;
    paso(p,()=>fin++,true);
    assert.ok($("objeto").src.startsWith(p.muestra));
    assert.ok($("objeto").classList.contains("ve"));
    while(cola.length) cola.shift()();
    assert.equal(fin,0);
    assert.equal(typeof cartel,"function");
    assert.ok($("objeto").classList.contains("ve"));
    assert.ok($("continuar-objeto").classList.contains("ve"));
    avanza();
    assert.equal(fin,1);
    assert.equal(cartel,null);
    assert.ok(!$("objeto").classList.contains("ve"));
    assert.ok(!$("continuar-objeto").classList.contains("ve"));
    assert.deepEqual([...tengo],antes);
    assert.equal(dichos.length,historial);
  }
`);
// Los mismos documentos vuelven a las manos del jugador, incluida la ruta de la tarjeta.
const eleccion=caso.guion.find(p=>p.casos?.tarjeta&&p.casos.nota);
for(const id of ["tarjeta","nota"]){
  const pasos=eleccion.casos[id].lineas;
  assert.deepEqual(Array.from(pasos.filter(p=>p.muestra).slice(-2),p=>p.muestra),
    [caso.pruebas[id].img,caso.pruebas[id].img]);
}
const libreto=JSON.stringify(caso.guion);
assert.equal(libreto.match(/"pasador"/g).length,1);
assert.doesNotMatch(libreto,/con cuántas orejas|Voy a ir buscando las gafas|Soy un hombre horrible/);
assert.match(caso.pruebas.apunte.texto,/umbral de la bodega/);
const cercanos=[];
ctx.cercanos=cercanos;
ejecutar(`
  repasaGuion(CASO.guion,p=>{ if(p.acerca) cercanos.push(p); });
  puesto=null;
  for(const p of cercanos){
    paso(p,()=>{},true);
    assert.ok(lienzo.classList.contains("leyendo"));
    assert.ok($("objeto").classList.contains("acerca"));
    while(cola.length) cola.shift()();
    assert.ok(!lienzo.classList.contains("leyendo"));
    assert.ok(!$("objeto").classList.contains("ve"));
  }
`);
assert.equal(cercanos.length,2);
for(const p of [...cercanos,caso.pruebas.nota,caso.pruebas.foto]){
  assert.match(leer(p.muestra||p.img),/^<svg /);
}
// Probar los controles de un contrainterrogatorio real sin reproducir el audio ni el texto.
ejecutar(`
  const testimonios=CASO.guion.filter(p=>p.testimonio);
  const leidas=[];
  let salidas=0;
  guardaExamen=prepara=enPuesto=()=>{};
  porNegro=(cambio,fin)=>{cambio();fin();};
  corre=()=>salidas++;
  paso=(p,fin)=>{leidas.push(p); if(p.clase!=="declaracion")fin();};
  function abrir(t,i){
    retomado={i,abiertas:[],vueltas:0};
    testimonio(testimonios[t-1]);
    leidas.length=0;
  }
  for(const [t,i] of [[2,4],[3,0]]){
    abrir(t,i);
    examen.presenta("plano");
    assert.equal(examen.i,i);
    assert.equal(salidas,0);
    assert.equal(leidas.length,2);
    assert.equal(leidas[0].quien,"justo");
    assert.ok(leidas.every(p=>!p.revela&&!p.dano&&!p.prueba));
  }
  examen.ir(2);
  examen.presiona();
  assert.ok(leidas.some(p=>p.revela==="rearme"));
  assert.equal(salidas,0);
  examen.ir(0);
  examen.presenta("plano");
  assert.equal(salidas,1);
  for(const primero of [0,4]){
    abrir(2,primero);
    const antes=salidas;
    examen.presiona();
    assert.equal(salidas,antes);
    examen.ir(4-primero);
    examen.presiona();
    assert.equal(salidas,antes+1);
  }
  for(const vista of [true,false]){
    marcas=new Set(vista?["vioLana"]:[]);
    abrir(4,1);
    examen.presiona();
    assert.equal(leidas.some(p=>p.texto?.includes("pelusa")),vista);
  }
`);
console.log("OK HD · Ambas rutas y todos los puntos de control ·",planos.length,"secuencias ·",frases.length,"réplicas con gesto");
