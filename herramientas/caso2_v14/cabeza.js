/* Caso 2 · «La Muerte Blanca» v15: guion de juego (docs/caso2-hd-la-muerte-blanca-v15.md), del prólogo al final del primer día de juicio.
   No cambiar sus frases sin preguntarle. Actuación y cortes mudos en herramientas/caso2_v14/direccion.py.
   rutaA = giró la primera hoja del diario y lo entregó a la policía (le queda la copia); rutaB = se lo guardó.
   Provisorios: los dibujos assets-hd/pruebas/v14-*.svg (herramientas/pruebas_v14.py) y los sonidos (herramientas/sonidos_caso2.py).
   En la investigación, a Cross no se le ve (oculto) y la otra persona sigue a la vista. El policía de la puerta habla sin verse: ese dibujo es el de Reaper. */
{ const V="assets-hd/cine/caso2/", P="assets-hd/pruebas/", OFICINA="assets-hd/fondos/oficina-magnum.webp", AEROPUERTO="assets-hd/fondos/aeropuerto.webp", DETENCION="assets-hd/fondos/centro-detencion.webp", CABINA="assets-hd/fondos/cabina-a82.webp", BODEGA="assets-hd/fondos/bodega-a82.webp", ACUSADOS="assets-hd/fondos/sala-espera.webp";
const TARJETA=P+"v14-tarjeta.svg", LAMINA=P+"v14-lamina.svg", LAMINA_DORSO=P+"v14-lamina-dorso.svg", PERFILES=P+"v14-perfiles.svg";
// Tres frases que no son del dueño: hacían falta para cuando se presenta algo que su guion no comenta
const NADA=[{quien:"justo", texto:"(Mejor le enseño otra cosa.)"}];
const ERROR_PRESENTAR=[{quien:"juez", gesto:"incredulidad", dano:true, texto:"No veo qué tiene que ver, señor Hayes."}, {quien:"justo", gesto:"nervios", texto:"(Yo tampoco. Mejor lo miro otra vez.)"}];
/*CONST*/
// Posiciones sobre la ceja, en píxeles del cuadro base de cada pose de Bertha.
const ceja={firme_c:[230,135],firme_pm:[230,135],cuenta_c:[326,140],acusacion_c:[224,166],
  sorpresa_c:[254,121],contrarreloj_c:[250,185],frustracion_c:[294,184]};
CASOS_HD.caso2={
  sobreCuadro(c,hoja,pose,marcas){
    if(hoja!=="vera"||!marcas.has("barro")||marcas.has("limpiaCeja")||!ceja[pose]) return;
    c.translate(...ceja[pose]);
    c.fillStyle="#583423";
    c.fill(new Path2D("M-13 -9l8 -3 7 23 -8 2z M5 -11l9 -2 6 23 -8 1z"));
  },
  sufijoGuardado:"_actuacion_v15",  // conservar intacta la partida del montaje anterior
  titulo:"Caso 2",
  pruebas:{
/*PRUEBAS*/},
  delante:{ [DETENCION]:{img:"assets-hd/fondos/centro-detencion-marco.webp", tras:["policia"]} },      // Reaper queda detrás del vidrio; Remi, de este lado
  personajes:{
    justo:{nombre:"Cross", hoja:"justo", puesto:"defensa", gesto:"normal", oculto:true},
    remi:{nombre:"Remi", hoja:"remi", fem:true, puesto:"ayudante", gesto:"normal"},
    juez:{nombre:"Juez", hoja:"juez", puesto:"juez", gesto:"reposo"},
    rival:{nombre:"¿??", hoja:"raskolnikov", puesto:"fiscalia", gesto:"reposo"},      // los «¿??» son la misma persona antes de decir su nombre
    fiscal:{nombre:"Raskolnikov", hoja:"raskolnikov", puesto:"fiscalia", gesto:"reposo"},
    desconocido:{nombre:"¿??", hoja:"bluff", gesto:"normal"},
    bluff:{nombre:"Bluff", hoja:"bluff", puesto:"estrado", gesto:"normal"},
    recluso:{nombre:"¿??", hoja:"policia", gesto:"nervioso"},
    reaper:{nombre:"Reaper", hoja:"policia", puesto:"estrado", gesto:"firme"},
    audifonos:{nombre:"¿??", hoja:"milo", gesto:"firme"},
    hertz:{nombre:"Hertz", hoja:"milo", puesto:"estrado", gesto:"firme"},
    instructora:{nombre:"¿??", hoja:"vera", fem:true, gesto:"firme"},
    bertha:{nombre:"Bertha", hoja:"vera", fem:true, puesto:"estrado", gesto:"firme"},
    comandante:{nombre:"Nora", hoja:"oficial", fem:true, puesto:"estrado", gesto:"serenidad"} },
  guion:[
/*GUION*/
  ]};
}
