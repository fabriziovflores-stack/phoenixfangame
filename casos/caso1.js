/* =====================================================================
   ACTA CERO — CASO 1: «CAÍDA FINAL»  (reescrito al estilo Takumi con el dueño, 9 de diciembre de 2026)
   Caso tutorial: solo juicio, un testigo, cinco deducciones de tipos distintos
   (forma, foto, lugar, documento y tiempo cruzando dos fotos).

   LA VERDAD (expediente privado del autor; no va en el juego):
   - Don Tito (Héctor Badajo, 71) fue «El Badajo», campeón de la liga de 1991 al 2 de noviembre de 1999. Esa noche,
     el Toro (entonces de 18 años, su alumno: Tito le enseñó a caer) le quebró la rodilla y le ganó el título.
     Tito siempre creyó que fue un accidente. Don Ramón, el papá del Toro y dueño de la liga, le dio la campana
     y el martillo de bronce. Lleva 31 años tocando la Clotilde y nunca les contó a los cabros que fue luchador.
   - Cada 2 de noviembre le lleva al Toro un café de su termo, en la tapa-taza roja: «no hay rencor».
   - 2-XI-2030, 22:00 intermedio. 22:05 Tito entra al camarín con el termo y la taza. El Toro (1,92 m), sentado en la banca
     amarrándose las botas para la estelar, el cinturón al lado: «Deje de traerme café, viejo. Ya está bueno. Esa noche yo sabía
     dónde pisar». Se agacha a amarrar la otra bota.
     Tito lo golpea una vez en la nuca con el martillo del delantal (cabeza redonda de 4 cm). La taza cae junto
     a la banca; no la recoge. Vuelve a su silla (~22:12) y esconde el martillo bajo el faldón del ring, junto a la
     caja de herramientas.
   - 22:25 Chispita (que estaba solo en la ducha del camarín de visita) encuentra el cuerpo y levanta el cinturón.
   - 22:31 Tito toca la Clotilde para calmar al público con la llave inglesa de la caja (¡CLANK!; foto 2 de Chayo).
   - En el juicio declara haber visto a las 22:05 lo que vio todo el gimnasio a las 22:25 (Chispita con el cinturón).
   Marcas en los textos: [r]palabra[/r] = rojo. Un texto que empieza con "(" es pensamiento.
   ===================================================================== */

ACTA.registerCase("caso1", (()=>{
const CHARS = {
  ines:    {name:"Justo",          skin:"#f0c39d", hair:"#3b2416", suit:"#1f3a6b", accent:"#e6c34a", style:"long",  voice:820, pos:"defensa"},
  chayo:   {name:"Chayo",          skin:"#f0c8a8", hair:"#6a3a22", suit:"#9a2a38", accent:"#f2a0b0", style:"long",  voice:980, pos:"defensa"},
  chispita:{name:"Chispita",       skin:"#c98f62", hair:"#141414", suit:"#22264a", accent:"#f2d21a", style:"messy", voice:600, pos:"defensa"},
  fallas:  {name:"Fiscal Fallas",  skin:"#f0c39d", hair:"#7a4a2a", suit:"#5a4a22", accent:"#e0a020", style:"slick", voice:330, pos:"fiscalia"},
  tito:    {name:"Don Tito",       skin:"#e8b88e", hair:"#e0e0e0", suit:"#2a3050", accent:"#9ab0d8", style:"bald",  voice:260, pos:"estrado"},
  toro:    {name:"El Toro",        skin:"#b87850", hair:"#1a1414", suit:"#b0201a", accent:"#e0b030", style:"messy", voice:200, pos:"gimnasio",
            look:{eye:"#2a1a10",outfit:"uniform"}},
  plateado:{name:"El Plateado",    skin:"#d6a27a", hair:"#b8bcc8", suit:"#b8bcc8", accent:"#2a40a0", style:"cap",   voice:420, pos:"gimnasio"},
  animador:{name:"Animador",       skin:"#d6a27a", hair:"#222222", suit:"#333333", accent:"#e0a020", style:"messy", voice:700, pos:"gimnasio"},
  jueza:   {name:"Jueza Ossandón", skin:"#dba97f", hair:"#d9d9d9", suit:"#17171c", accent:"#f2f2f2", style:"bun",   voice:620, pos:"juez"},
};

/* El expediente parte con la credencial. Las pruebas entran durante el caso.
   Las fichas dan DATOS; las conclusiones las saca el jugador (la lectura cambia solo cuando el juicio la cambió). */
const EVIDENCE = [
  {id:"credencial", icon:"🪪", name:"Credencial", tipo:"Credencial", origen:"Defensoría Penal Pública", desc:"Justo Valdivia. Defensor penal público."},
];
const EV0 = EVIDENCE.length;
const EVIMG={credencial:"assets/pruebas/credencial.png", cinturon:"assets/pruebas/cinturon.png", autopsia:"assets/pruebas/autopsia.png",
  fotochayo:"assets/pruebas/fotochayo.png", escena:"assets/pruebas/escena.png", plano:"assets/pruebas/plano-gimnasio.png", martillo:"assets/pruebas/martillo.png"};
const EVX = {
  fotochayo:{id:"fotochayo", icon:"📸", name:"Fotos de Chayo (2)", tipo:"Fotografías", origen:"Rosario Catalán", ver:["assets/pruebas/fotochayo-1.webp","assets/pruebas/fotochayo-2.webp"],
             desc:"Foto 1, 21:30: Don Tito toca la campana con un martillo de bronce de cabeza redonda. En la mesa, su termo rojo tapado y una taza roja.\nFoto 2, 22:31: toca la campana con una llave inglesa. En la mesa, el termo destapado."},
  autopsia: {id:"autopsia", icon:"📋", name:"Informe de autopsia", tipo:"Informe", origen:"Servicio Médico Legal",
             desc:"Rubén Bustos, 49. Estatura: 1,92 m. Muerte entre 22:00 y 22:15.\nUn golpe en la nuca, de arriba hacia abajo, con un objeto contundente. Herida [r]circular, de 4 cm de diámetro[/r], sin bordes rectos."},
  escena:   {id:"escena", icon:"📷", name:"Foto de la escena", tipo:"Fotografía", origen:"Carabineros", ver:"assets/pruebas/escena-grande.webp",
             desc:"Camarín principal, 22:40. La víctima boca abajo junto a la banca. Sus botas: la izquierda amarrada; la derecha, con los cordones sueltos.\nJunto a la banca, una taza roja de termo, volcada, y café derramado."},
  plano:    {id:"plano", icon:"🗺️", name:"Plano del gimnasio", tipo:"Plano", origen:"Club Los Halcones", ver:"assets/pruebas/plano-gimnasio-grande.png",
             desc:"Ring al centro, con faldón de tela hasta el suelo. Mesa de la campana en una esquina del ring; bajo el faldón, la caja de herramientas.\nCamarín principal y baño al fondo del pasillo. Duchas en el camarín de visita."},
  cinturon: {id:"cinturon", icon:"🏆", name:"Cinturón de campeón", tipo:"Objeto", origen:"Carabineros", ver:"assets/pruebas/cinturon-grande.webp",
             desc:"Cinturón de la liga. Placa metálica rectangular de 20 × 14 cm, de esquinas rectas.\nSangre de la víctima en la placa. Huellas del acusado. Al reverso, los nombres de los campeones."},
  martillo: {id:"martillo", icon:"🔨", name:"Martillo de la campana", tipo:"Objeto", origen:"Tribunal (receso)",
             desc:"Martillo de bronce, cabeza redonda de 4 cm.\nHallado bajo el faldón del ring, junto a la caja de herramientas. Sangre del mismo grupo que la víctima en la cabeza del martillo."},
};
const PROFILES = [
  {id:"ines",     who:"ines",     name:"Justo Valdivia", desc:"Defensor penal público, 27 años. Once días en el cargo. Fanático secreto de la lucha libre."},
  {id:"chayo",    who:"chayo",    name:"Rosario «Chayo» Catalán", desc:"Fotoperiodista, 27 años. Fotografiaba la función para una nota sobre lucha libre."},
  {id:"chispita", who:"chispita", name:"Cristóbal «Chispita» Leiva", desc:"El acusado. Luchador novato de 22 años. Alumno del Toro. Traje de rayo amarillo."},
  {id:"fallas",   who:"fallas",   name:"Víctor Fallas", desc:"Fiscal. Doce años de carrera."},
  {id:"jueza",    who:"jueza",    name:"Jueza Ossandón", desc:"Preside el tribunal."},
  {id:"tito",     who:"tito",     name:"Héctor «Don Tito» Badajo", desc:"71 años. Campanero de la liga hace treinta y un años. Único testigo."},
  {id:"toro",     who:"toro",     name:"«El Toro» Rubén Bustos", desc:"La víctima. 49 años. Campeón y dueño de la liga."},
];

/* Fallas interviene solo donde el guion lo dice (fiscal:false en cada testimonio). */
const FISCAL_PRESS = [];

const WRONG = [
  [{who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Esta prueba contradice esa declaración!"},
   {who:"jueza",mood:"confused",text:"¿En qué punto, abogado?"},
   {who:"ines",mood:"sweat",text:"(...En ninguno, parece.)"},
   {who:"fallas",pose:"cuff",text:"Doce años, joven. En doce años nunca vi una objeción tan corta de piernas."},
   {who:"jueza",mood:"disappoint",damage:true,text:"Lo anoto como una objeción infundada."}],
  [{who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Su Señoría, mire esto!"},
   {who:"jueza",mood:"confused",text:"Lo estoy mirando. No veo la relación."},
   {who:"fallas",mood:"disdain",text:"Presentar por presentar es teatro, Valdivia. Y el teatro con sudor lo dejamos en el gimnasio."},
   {who:"jueza",mood:"disappoint",damage:true,text:"Objeción infundada."},
   {who:"ines",mood:"down",text:"(Releer. ¿Qué dijo exactamente? ¿Qué dice la prueba?)"}],
];

/* ---------- T-1: la herida contra la placa (sirve la autopsia o el cinturón) ---------- */
const T1_OK = [
  {who:"ines",bubble:"objecion",pose:"slam",anim:"slam",music:null,cut:true,text:"¡Ese cinturón no pudo causar la herida!"},
  {who:"ines",pose:"papel",show:"autopsia",text:"La herida es [r]circular, de cuatro centímetros[/r]. Sin bordes rectos."},
  {who:"ines",pose:"papel",show:"cinturon",text:"Y la placa del cinturón es [r]rectangular, con esquinas[/r]."},
  {who:"ines",pose:"point",text:"Si le hubieran pegado con esto, la herida tendría bordes rectos."},
  {who:"tito",mood:"shock",anim:"hit",text:"¡Ay! Bueno..."},
  {who:"tito",mood:"sweat",text:"Yo vi el cinturón en su mano, m'hijo. Lo demás... lo junté yo en la cabeza. Con el susto."},
  {who:"fallas",mood:"serious",text:"¿Y la sangre en la placa, Valdivia?"},
  {who:"ines",mood:"serious",text:"El cinturón cayó al suelo junto a él. Tiene su sangre porque estaba ahí, no porque lo golpeara."},
  {who:"jueza",mood:"serious",read:["cinturon","No es el arma: su placa no coincide con la herida."],text:"Se deja constancia: el testigo no vio el golpe y el cinturón no causó la herida."},
  {who:"chispita",pos:"defensa",pose:"rayo",text:"¡Rayo que no—!"},
  {who:"jueza",mood:"serious",text:"Acusado."},
  {who:"chispita",pos:"defensa",mood:"sweat",text:"Perdón."},
];

/* ---------- T-3: «nunca fui luchador» contra el reverso del cinturón ---------- */
const T3_OK = [
  {who:"ines",bubble:"objecion",pose:"slam",anim:"slam",music:null,cut:true,text:"¡Usted sí subió a un ring, Don Tito! ¡Y no como campanero!"},
  {who:"ines",pose:"papel",show:"cinturon",text:"Al reverso del cinturón están grabados los campeones de la liga."},
  {who:"ines",pose:"papel",sfx:"badum",text:"[r]Héctor «El Badajo» Badajo[/r]. Campeón desde 1991 hasta el [r]2 de noviembre de 1999[/r]."},
  {who:"tito",mood:"shock",anim:"hit",sfx:"murmullo",text:"..."},
  {who:"ines",mood:"think",text:"(El Badajo. El que mi abuelo decía que era el mejor que pisó ese ring.)"},
  {who:"ines",mood:"sweat",text:"(Y yo me tomaba su café a cinco metros, todos los sábados. Sin saberlo.)"},
  {who:"chispita",pos:"defensa",mood:"surprise",text:"¿Don Tito... era El Badajo? ¿EL Badajo?"},
  {who:"tito",mood:"sad",wait:600,text:"Era, cabro. Hace mucho."},
  {who:"ines",pose:"papel",read:["cinturon","Fue de Don Tito: lo perdió con la rodilla, contra el Toro, el 2-XI-1999."],text:"Y debajo, desde esa misma noche: [r]Rubén «El Toro» Bustos[/r]."},
];

/* ---------- T-4: «al camarín no entré» contra la taza roja de la escena ---------- */
const T4_OK = [
  {who:"ines",bubble:"objecion",pose:"slam",anim:"slam",music:null,cut:true,text:"¡Usted sí entró a ese camarín, Don Tito!"},
  {who:"ines",pose:"papel",show:"escena",text:"Junto a la banca, al lado del cuerpo, Carabineros fotografió esto: [r]una taza roja de termo, volcada[/r]."},
  {who:"tito",mood:"shock",anim:"hit",text:"..."},
  {who:"fallas",mood:"disdain",text:"Una taza roja. En este país hay un millón de tazas rojas, Valdivia."},
  {who:"fallas",pose:"cuff",text:"¿Va a acusar a un anciano por la vajilla?"},
];

const CROSS = {
  t1: {
    who:"tito", title:"Lo que vi en el intermedio", music:"interrogatorio", fiscal:false,
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(Justo... ¿Vio el golpe, o vio el cinturón? Fíjate en la forma de las cosas.)"}],
    statements:[
      {id:"a", text:"En el intermedio fui al baño. El que queda al lado del camarín grande.",
       press:[{who:"ines",text:"¿Fue solo al baño?"},
              {who:"tito",mood:"smile",text:"Solito. A mi edad uno va seguido, m'hijo."},
              {who:"jueza",mood:"serious",text:"No necesitamos esa frecuencia, testigo."}]},
      {id:"b", text:"Como a las diez y cinco oí un golpe seco. ¡Tunc!",
       press:[{who:"ines",text:"¿Cómo sabe que eran las diez y cinco?"},
              {who:"tito",text:"Porque el intermedio empezó a las diez, y yo me demoro cinco minutos en llegar al fondo."},
              {who:"tito",mood:"sweat",text:"Tengo la rodilla mala. De vieja data."}]},
      {id:"c", mood:"sad", text:"Me asomé a la puerta y vi al cabro pegarle al Toro con el cinturón.",
       press:[{who:"ines",text:"¿Vio el golpe?"},
              {who:"tito",mood:"sad",text:"Lo vi con el cinturón arriba, así, con las dos manos. Y el Toro en el suelo."},
              {who:"ines",mood:"think",text:"(¿Lo vio golpear, o lo vio con el cinturón en la mano?)"}],
       contra:["autopsia","cinturon"], contraLines:T1_OK},
      {id:"d", text:"El Toro quedó al lado de la banca. No se movió más.",
       press:[{who:"ines",text:"¿Se acercó a ver si estaba vivo?"},
              {who:"tito",mood:"sweat",text:"No me atreví, m'hijo. Uno ve caer a mucha gente en el ring. Pero esa no era una caída de ring."}]},
      {id:"e", mood:"sad", text:"Del susto me volví a mi silla y no le dije a nadie. Hasta que llegó Carabineros.",
       press:[{who:"ines",text:"¿Por qué no le dijo a nadie?"},
              {who:"tito",mood:"cry",text:"Porque quiero al cabro, pues. ¿Quién quiere ser el que lo acusa?"}]},
    ]
  },
  t2: {
    who:"tito", title:"La Clotilde", music:"allegro", fiscal:false,
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(La campanada de las diez y media... Dijiste que sonó rara. Y yo la fotografié. Mírala en grande.)"}],
    statements:[
      {id:"a", mood:"smile", text:"Treinta y un años con la Clotilde y con mi martillito de bronce. Me lo regaló el papá del Toro.",
       press:[{who:"ines",text:"¿Cómo es el martillo?"},
              {who:"tito",mood:"proud",text:"De bronce macizo, cabecita redonda. Pesa harto, pero suena lindo."},
              {who:"ines",text:"¿Y por qué se lo regaló don Ramón?"},
              {who:"tito",mood:"sad",text:"Cuando empecé en la campana. Fue bueno conmigo. Tenía sus razones."}]},
      {id:"b", text:"El martillo nunca sale del bolsillo de mi delantal. Nadie más lo toca. Es como mi mano.",
       press:[{who:"ines",text:"¿Nunca sale? ¿Ni para ir al baño?"},
              {who:"tito",mood:"proud",text:"Ni al baño, m'hijo. Va en su bolsillo, con presilla y botón."},
              {who:"tito",mood:"happy",text:"No se cae ni haciendo la vertical. Y yo hacía la vertical, antes."},
              {who:"ines",mood:"think",text:"(«Nadie más lo toca».)"}]},
      {id:"c", mood:"smile", text:"Esa noche toqué todas las campanadas con mi martillito, desde la primera hasta la última.",
       press:[{who:"ines",text:"¿También la de las diez y media, cuando pidieron calma?"},
              {who:"tito",mood:"happy",text:"¡Esa también! Bien dada."},
              {who:"ines",mood:"think",text:"(Esa noche sonó rara.)"}],
       contra:"fotochayo",
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"slam",anim:"slam",music:null,cut:true,text:"¡Esa campanada no la tocó con su martillo!"},
        {who:"ines",pose:"papel",show:"fotochayo",text:"A las 21:30 usted toca la Clotilde con su martillo de bronce."},
        {who:"ines",pose:"papel",sfx:"badum",text:"Y a las [r]22:31[/r]... con una [r]llave inglesa[/r]."},
        {who:"tito",mood:"shock",anim:"hit",sfx:"murmullo",text:"...!"},
        {who:"tito",mood:"sweat",text:"Eso... eso es que... se me perdió. En el intermedio. Lo andaba buscando."},
        {who:"ines",pose:"point",text:"Su martillo tiene la cabeza redonda. ¿De qué tamaño, Don Tito?"},
        {who:"tito",mood:"sad",wait:600,text:"..."},
        {who:"ines",pose:"papel",show:"autopsia",read:["fotochayo","El martillo de la campana desapareció durante el intermedio."],text:"La herida mide [r]cuatro centímetros[/r]. Y es redonda."},
       ]},
      {id:"d", text:"Después me quedé en mi silla, al lado de la Clotilde, hasta que llegó Carabineros.",
       press:[{who:"ines",text:"¿No se movió de ahí?"},
              {who:"tito",mood:"sweat",text:"Con esta rodilla, uno no se mueve si no es necesario."}]},
    ]
  },
  t3: {
    who:"tito", title:"El Toro era mi amigo", music:"tristeza", fiscal:false,
    loopHint:[{who:"chayo",pos:"defensa",mood:"worried",text:"(Justo. El cinturón tiene algo atrás. Dice la ficha. ¿Lo miraste en grande?)"}],
    statements:[
      {id:"a", mood:"sad", text:"Al Rubén lo conozco desde que era un cabro de diez años, colgado de las cuerdas.",
       press:[{who:"ines",text:"¿Y quién le enseñó a luchar?"},
              {who:"tito",mood:"sweat",text:"Su papá, pues. Don Ramón. ¿Quién más?"}]},
      {id:"b", text:"Yo nunca fui luchador, Su Señoría m'hija. Siempre fui el de la campana.",
       press:[{who:"ines",text:"Chispita dice que usted le enseñó a caer."},
              {who:"tito",mood:"sweat",text:"De palabra nomás, desde la silla. Treinta años mirando, uno aprende."},
              {who:"chispita",pos:"defensa",mood:"down",text:"(Pero me corrigió los pies. Con la mano. Como si...)"}],
       contra:"cinturon", contraLines:T3_OK},
      {id:"c", mood:"sad", text:"Nunca tuve una razón para hacerle daño. Él mandaba y yo tocaba.",
       press:[{who:"ines",text:"¿Ninguna razón? ¿Nunca discutieron?"},
              {who:"tito",mood:"sad",text:"Discutir, discutir... no, m'hijo. Uno no discute con el dueño del ring."}]},
      {id:"d", mood:"cry", text:"Por eso me duele decir lo que dije. Pero yo digo lo que vi.",
       press:[{who:"ines",text:"Lo que vio ya resultó no ser un golpe, Don Tito."},
              {who:"tito",mood:"cry",text:"...Lo que creí ver, entonces."}]},
    ]
  },
  t4: {
    who:"tito", title:"El intermedio", music:"allegro", fiscal:false,
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(¿Que no entró? Mira de nuevo la foto de la escena. Junto a la banca, Justo.)"}],
    statements:[
      {id:"a", text:"Fui al baño con mi termo. A mi edad, el café va conmigo a todas partes.",
       press:[{who:"ines",text:"¿Al baño, con el termo?"},
              {who:"tito",mood:"sweat",text:"¡Es un termo bueno, m'hijo! Si lo dejo en la mesa, me lo toman."},
              {who:"jueza",mood:"confused",text:"(...)"}]},
      {id:"b", text:"Al camarín no entré. Me asomé desde la puerta, nomás.",
       press:[{who:"ines",text:"¿Seguro que no entró?"},
              {who:"tito",mood:"sweat",text:"Con esta rodilla, ¿para qué voy a entrar donde no me llaman?"}],
       contra:"escena", contraLines:T4_OK},
      {id:"c", mood:"sad", text:"Esa noche ni hablé con el Rubén. Hacía años que casi no hablábamos.",
       press:[{who:"ines",text:"¿Desde cuándo?"},
              {who:"tito",mood:"sad",text:"Desde que se hizo dueño. Los dueños no conversan con el de la campana."}]},
      {id:"d", text:"Volví a mi silla con mi termo y ahí me quedé. El cafecito me lo tomé solo.",
       press:[{who:"ines",text:"¿No le convidó a nadie?"},
              {who:"tito",mood:"sad",text:"Al cabro, cuando se lo llevaban. En un vasito de plástico."},
              {who:"ines",text:"¿Y su taza?"},
              {who:"tito",mood:"sweat",wait:400,text:"...Anda perdida. Como el martillo."}]},
    ]
  },
};

/* No hay interrogatorio directo en este caso; se dejan las tablas para el motor. */
const OBJ_REASONS = [
  {id:"sugiere", t:"Le sopla la respuesta al testigo"},
  {id:"supone",  t:"Da por hecho algo que no está probado"},
  {id:"ajena",   t:"No tiene que ver con el caso"},
];
const DIRECT = {};
const DIRECT_LINES = {
  wrongReason:[{who:"jueza",mood:"disappoint",damage:true,text:"No ha lugar."}],
  noReason:[{who:"jueza",mood:"disappoint",damage:true,text:"No ha lugar. La pregunta es correcta."}],
};

/* ---------- Guion principal ---------- */
const L="lobby", GYM="gimnasio";
const SCRIPT = [
  // ===== PRÓLOGO · EN NEGRO =====
  {cmd:"music", track:null},
  {cmd:"cine", img:null, text:"Sábado 2 de noviembre. 22:05."},
  {cmd:"cine", img:null, sfx:"slam", shake:true, text:"¡Tunc!"},
  {cmd:"cine", img:null, text:"Una taza roja rueda por el suelo de un camarín. El café se derrama despacio."},
  // ===== I-1 · LA FUNCIÓN =====
  {cmd:"cine", img:null, sfx:"publico", text:"Un rato antes..."},
  {cmd:"music", track:"investigacion"},
  {cmd:"location", text:"Sábado 2 de noviembre de 2030 · 21:28\nGimnasio del Club Los Halcones\nNoche de lucha libre", pos:GYM},
  {who:"ines",pos:GYM,mood:"smile",text:"(Justo Valdivia. Defensor público. Once días en el cargo.)"},
  {who:"ines",pos:GYM,mood:"sweat",text:"(Y fanático de la lucha libre desde los ocho años. Eso no lo sabe nadie en la Defensoría, y así se va a quedar.)"},
  {who:"chayo",pos:GYM,pose:"camara",text:"Agacha la cabeza, que me tapas el ring."},
  {who:"ines",pos:GYM,text:"Me dijiste que venías a trabajar."},
  {who:"chayo",pos:GYM,mood:"smug",text:"Vengo a trabajar. Tú viniste a gritar."},
  {who:"tito",pos:GYM,mood:"happy",text:"¡Vamos, Clotilde! ¡Despierta, mi reina!"},
  {cmd:"cine", img:null, sfx:"campana", text:"¡DING!"},
  {who:"chayo",pos:GYM,mood:"happy",sfx:"foto",text:"(¡Clic!) ¿Y el caballero del delantal?"},
  {who:"ines",pos:GYM,mood:"smile",text:"Don Tito. Treinta y un años tocando esa campana. Le dice Clotilde."},
  {who:"ines",pos:GYM,mood:"smile",text:"Cuando yo era chico me convidaba café en su tacita roja. Para que no me durmiera, decía mi abuelo."},
  {who:"chayo",pos:GYM,mood:"smug",text:"¿Café, a un niño de ocho años?"},
  {who:"ines",pos:GYM,mood:"sweat",text:"Con harta leche. Y era la lucha libre. Nadie se dormía."},
  {who:"ines",pos:GYM,mood:"think",text:"(Mi abuelo decía que el mejor que pisó este ring fue un tal «El Badajo». Se retiró antes de que yo naciera.)"},
  {who:"animador",voz:true,pos:GYM,speed:"rapido",text:"¡Y ahora, desde el rincón azul... el campeón, el dueño, el único... ¡EL TOOOORO BUSTOS!"},
  {who:"toro",pos:GYM,sfx:"publico",text:"Tranquilos, tranquilos. La estelar es a las diez y veinte. Antes les dejo a los niños jugar."},
  {who:"chispita",pos:GYM,pose:"ring",text:"¡Maestro! ¿Vio mi entrada nueva? ¡La ensayé toda la semana!"},
  {who:"toro",pos:GYM,mood:"laugh",text:"El título no es para disfraces de pila, Chispita. Ensáyate primero una pelea."},
  {who:"chispita",pos:GYM,mood:"down",wait:400,text:"..."},
  {who:"ines",pos:GYM,mood:"down",text:"(Ouch.)"},
  {who:"tito",pos:GYM,mood:"sad",text:"Ya, Rubén. No sea así con el cabro."},
  {who:"toro",pos:GYM,text:"A los cabros hay que endurecerlos, Tito. ¿O no me endureció usted a mí?"},
  {who:"tito",pos:GYM,mood:"sweat",wait:300,text:"...Ya no me acuerdo, Rubén."},
  {who:"animador",voz:true,pos:GYM,text:"¡Primera pelea de la noche! ¡El Plateado contra... Chispita!"},
  {who:"plateado",pos:GYM,mood:"drama",text:"¡El Plateado no pierde contra electrodomésticos!"},
  {who:"chispita",pos:GYM,pose:"puno",anim:"slam",text:"¡Rayo que no avisa!"},
  {cmd:"cine", img:null, sfx:"publico", shake:true, text:"Llaves, saltos, una tijera voladora. El público enloquece."},
  {cmd:"cine", img:null, sfx:"slam", flash:true, shake:true, text:"El Plateado cae a la lona."},
  {cmd:"cine", img:null, sfx:"campana", text:"¡DING!"},
  {who:"plateado",pos:GYM,mood:"down",text:"El Plateado... exige la revancha. Y que alguien apriete ese tensor, que casi me mato."},
  {who:null,pos:GYM,sfx:"clank",text:"Don Tito, sin pararse de su silla, mete la mano bajo el faldón del ring, saca una llave inglesa y aprieta el tensor."},
  {who:"chayo",pos:GYM,mood:"smile",text:"Eso es oficio."},
  {who:"ines",pos:GYM,mood:"smile",text:"(Sabe dónde está cada tornillo de ese ring. Y la caja de herramientas, debajo, al lado de su silla.)"},
  {who:"ines",pos:GYM,mood:"smile",anim:"jump",text:"¡DALE, CHISPITAAA!"},
  {who:"chispita",pos:GYM,pose:"apunta",text:"¡Fila tres! ¡Esta va por ti!"},
  {who:"ines",pos:GYM,mood:"sweat",text:"(Me apuntó. Con los dos dedos. Delante de todo el gimnasio.)"},
  {who:"chayo",pos:GYM,mood:"smug",text:"Te van a reconocer en la Defensoría."},
  {who:"animador",voz:true,pos:GYM,text:"¡Intermedio de veinte minutos! ¡Hay sopaipillas en la entrada!"},
  {who:null,pos:GYM,text:"Don Tito deja la campana, toma su termo y se va por el pasillo del fondo. Despacio. Cojea un poco."},
  {cmd:"music", track:null},
  {cmd:"cine", img:null, text:"22:20. La estelar debería empezar. El animador mira hacia el pasillo, nervioso."},
  {who:"animador",voz:true,pos:GYM,mood:"sweat",text:"Eh... ¡la estelar empieza en un ratito! El Toro se está calentando, ji ji."},
  {cmd:"cine", img:null, sfx:"drama", shake:true, text:"22:25."},
  {who:"chispita",voz:true,pos:GYM,speed:"rapido",anim:"tremble",text:"¡AYUDA! ¡EL MAESTRO NO SE MUEVE!"},
  {who:"chayo",pos:GYM,mood:"surprise",anim:"hit",text:"¿Qué pasó?"},
  {who:"animador",voz:true,pos:GYM,speed:"rapido",text:"¡Calma! ¡Don Tito, toque la campana, por favor, que se calmen!"},
  {cmd:"cine", img:null, sfx:"clank", flash:true, shake:true, text:"¡CLANK!"},
  {who:"chayo",pos:GYM,mood:"surprise",sfx:"foto",text:"(¡Clic!)"},
  {who:"ines",pos:GYM,mood:"think",text:"(...La Clotilde sonó rara.)"},
  {cmd:"music", track:null},
  {cmd:"card", t1:"Caso 1", t2:"Caída final"},

  // ===== I-2 · NUEVE DÍAS DESPUÉS =====
  {cmd:"music", track:"espera"},
  {cmd:"location", text:"Lunes 11 de noviembre · 08:40\nTribunal\nSala de espera", pos:L},
  {who:"ines",pos:L,mood:"sweat",text:"(Mi primer juicio es un homicidio. Y el acusado pidió un defensor en particular.)"},
  {who:"chispita",pos:L,mood:"surprise",text:"¡Usted! ¡Es usted! ¡El del «dale, Chispita»!"},
  {who:"ines",pos:L,mood:"sweat",text:"Baja la voz, por favor."},
  {who:"chispita",pos:L,mood:"beg",text:"Cuando me preguntaron si tenía abogado, dije: «el flaco de la fila tres»."},
  {who:"chispita",pos:L,mood:"happy",text:"¡Y resultó que era defensor! ¡Es una señal!"},
  {who:"ines",pos:L,text:"Es una coincidencia. Cuéntame qué pasó en el intermedio."},
  {who:"chispita",pos:L,mood:"down",text:"Me fui a la ducha del camarín de visita. Solo. A las diez y veinticinco me mandaron a buscar al maestro."},
  {who:"chispita",pos:L,mood:"cry",text:"Estaba en el suelo. El cinturón al lado. Lo levanté... no sé por qué. Como cuando uno levanta algo que se cayó."},
  {who:"ines",pos:L,text:"¿Y lo que te dijo esa tarde? Lo del «disfraz de pila»."},
  {who:"chispita",pos:L,mood:"down",text:"Me dolió. Pero era mi maestro. Bueno... maestro. Nunca me enseñó nada."},
  {who:"chispita",pos:L,mood:"down",text:"El que me enseñó a caer fue Don Tito. Me corregía los pies desde su silla. Y a veces se paraba, con la rodilla y todo."},
  {who:"ines",pos:L,mood:"think",text:"(¿Don Tito, enseñando a caer?)"},
  {who:"chispita",pos:L,mood:"angry",text:"¡Yo no le pego a nadie fuera del ring! ¡Ni adentro, casi!"},
  {who:"chispita",pos:L,pose:"rayo",text:"...¡Rayo que no avisa!"},
  {who:"ines",pos:L,mood:"sweat",text:"(Lo hace cuando está nervioso. Lo voy a tener que asumir.)"},
  {who:"chayo",pos:L,pose:"camara",sfx:"foto",text:"[f]Mi editor no quiso las fotos de esa noche. «Muy borrosas», dijo."},
  {who:"chayo",pos:L,mood:"smile",evidence:"fotochayo",text:"A lo mejor a ti te sirven."},
  {who:"chayo",pos:L,mood:"point",text:"Quedan en tu expediente. Tócalas una vez para elegirlas y otra vez para abrir su ficha."},
  {who:"chayo",pos:L,mood:"smug",text:"Y tienen «Ver en grande». Úsalo. Para algo me subí a una silla a sacarlas."},
  {who:"ines",pos:L,mood:"think",text:"(Una antes del intermedio y una después. Don Tito, la campana...)"},
  {who:"chayo",pos:L,mood:"serious",text:"El testigo de la fiscalía es Don Tito, ¿sabías? Dicen que estaba destrozado. Quería al cabro."},
  {who:"chispita",pos:L,mood:"cry",text:"Esa noche me dio café de su termo mientras me llevaban. En un vasito de plástico."},
  {who:"chispita",pos:L,mood:"down",text:"«La tacita anda perdida, como yo», me dijo."},
  {cmd:"music", track:null},
  {who:"fallas",pos:L,pose:"cuff",wait:500,text:"Ah. Usted debe ser el novato. Valdivia, ¿cierto?"},
  {who:"fallas",pos:L,pose:"cuff",text:"Víctor Fallas, doce años de fiscal. Un gusto enseñarle cómo se hace."},
  {who:"fallas",pos:L,mood:"serious",text:"Lucha libre. Teatro con sudor. Yo he llevado homicidios de verdad, joven."},
  {who:"fallas",pos:L,mood:"serious",text:"Este se resuelve antes del almuerzo: su cliente estaba sobre el cuerpo con el arma en la mano."},
  {who:"ines",pos:L,mood:"serious",text:"Con un cinturón en la mano, fiscal. Todavía no sabemos si es el arma."},
  {who:"fallas",pos:L,pose:"cuff",text:"Qué tierno. Yo también distinguía cinturones de armas en mi primer juicio. Después crecí."},
  {who:"fallas",pos:L,pose:"cuff",wait:500,sale:true,text:"..."},
  {who:"chispita",pos:L,mood:"surprise",text:"¿Ese es el fiscal? Da más miedo que el Toro."},
  {who:"chayo",pos:L,mood:"smug",text:"Y no usa máscara."},

  // ===== JUICIO · C-1 · APERTURA =====
  {cmd:"negro", ms:1000, pos:"sala", hold:1400},
  {cmd:"gavel"},
  {cmd:"music", track:"corte"},
  {who:"jueza",mood:"gavel",text:"Se abre la audiencia contra Cristóbal Leiva, acusado del homicidio de Rubén Bustos."},
  {who:"jueza",text:"Abogado Valdivia, su primer juicio. Una regla: la fiscalía prueba la culpa."},
  {who:"jueza",mood:"serious",text:"Usted no tiene que probar la inocencia. Tiene que mostrar dónde la prueba no se sostiene."},
  {who:"ines",mood:"sweat",text:"Entendido, Su Señoría."},
  {who:"jueza",mood:"confused",text:"Y otra cosa. ¿El acusado tiene que hacer eso con los brazos?"},
  {who:"chispita",pos:"defensa",pose:"rayo",text:"...Perdón. Es la pose del rayo. Me sale sola cuando me pongo nervioso."},
  {who:"jueza",mood:"serious",text:"Que se le pase. Fiscal."},
  {who:"fallas",pose:"cuff",text:"Su Señoría, seré breve, por consideración a la defensa, que es nueva."},
  {who:"fallas",mood:"serious",evidence:"autopsia",text:"Durante el intermedio de una función de lucha libre, Rubén Bustos fue golpeado en la nuca en el camarín."},
  {who:"fallas",mood:"serious",evidence:"escena",text:"Esta es la escena, tal como la encontró Carabineros."},
  {who:"fallas",mood:"serious",evidence:"plano",text:"Y este, el plano del gimnasio."},
  {who:"fallas",pose:"point",evidence:"cinturon",text:"A las 22:25, el acusado fue encontrado sobre el cuerpo con este cinturón en la mano."},
  {who:"fallas",pose:"point",text:"Sangre de la víctima en la placa. Huellas del acusado en la correa."},
  {who:"fallas",text:"Esa misma noche, la víctima lo despreció delante del público. Y el acusado no tiene coartada para el intermedio."},
  {who:"fallas",pose:"point",text:"Además, un testigo lo vio."},
  {who:"fallas",pose:"cuff",text:"En doce años he visto cien casos así, joven. Todos terminan igual."},
  {who:"ines",mood:"think",text:"(Arma, motivo, oportunidad y un testigo. Lo dijo todo en treinta segundos.)"},
  {who:"fallas",text:"Llamo a Héctor Badajo."},
  {who:"ines",mood:"think",text:"(Badajo... ¿Dónde he oído eso?)"},

  // ===== C-2 · DON TITO =====
  {cmd:"negro", ms:800, pos:"estrado"},
  {who:"tito",mood:"smile",wait:600,text:"Buenos días, m'hija."},
  {who:"jueza",mood:"serious",text:"«Su Señoría», por favor."},
  {who:"tito",mood:"sweat",text:"Perdón, Su Señoría m'hija. Héctor Badajo, setenta y un años. Campanero de la liga. Treinta y un años."},
  {who:"jueza",mood:"confused",text:"¿Campanero? ¿De iglesia?"},
  {who:"tito",mood:"happy",text:"De ring, Su Señoría. Yo toco la Clotilde: ¡ding!, empieza la pelea; ¡ding!, se termina."},
  {who:"jueza",mood:"confused",text:"¿Y quién es Clotilde?"},
  {who:"tito",text:"La campana, pues."},
  {who:"ines",mood:"sweat",text:"(Esto va a ser largo.)"},
  {who:"chispita",pos:"defensa",mood:"cry",text:"(Don Tito...)"},
  {who:"tito",mood:"sad",text:"Perdóname, cabro. Yo tengo que decir lo que vi."},
  {who:"chayo",pos:"defensa",mood:"point",text:"(Justo: si tocas [r]Presionar[/r], le pides que explique. Eso no tiene castigo.)"},
  {who:"chayo",pos:"defensa",mood:"think",text:"(Si algo choca con una prueba, [r]preséntala[/r]. Pero ojo con los cinco «!» de arriba.)"},
  {who:"chayo",pos:"defensa",mood:"worried",text:"(Cada objeción sin fundamento te cuesta uno. Si se acaban, Chispita se va preso.)"},
  {cmd:"cross", ref:"t1"},

  // ===== C-3 · EL CONTRAATAQUE DE FALLAS =====
  {cmd:"music", track:"suspenso"},
  {who:"fallas",pose:"cuff",text:"Bien, bien. Le concedo el cinturón, joven, para que no se vaya con las manos vacías."},
  {who:"fallas",pose:"point",text:"Eso significa que hay otra arma. Y que alguien la hizo desaparecer."},
  {who:"fallas",pose:"point",text:"El acusado estuvo solo desde las diez hasta las diez y veinticinco."},
  {who:"fallas",pose:"point",text:"Veinticinco minutos para esconder un objeto en un gimnasio lleno de rincones."},
  {cmd:"choice", who:"jueza", mood:"serious", text:"Abogado. ¿Puede decir dónde estuvo su cliente entre las diez y las diez y veinticinco?",
   options:[
    {t:"Estaba en la ducha. Hay testigos.", w:[
      {who:"fallas",mood:"disdain",text:"¿Testigos? Su cliente declaró que estaba solo. Está en la primera hoja de la carpeta, Valdivia. La primera."},
      {who:"jueza",mood:"disappoint",damage:true,text:"No afirme lo que no puede respaldar."}]},
    {t:"Estaba en el ring, celebrando.", w:[
      {who:"jueza",mood:"disappoint",damage:true,text:"El ring estaba vacío durante el intermedio, abogado. Lo vio todo el público."}]},
    {t:"No puedo. Pero la fiscalía tampoco puede ponerlo en el camarín con un arma.", ok:true},
   ],
   ok:[
    {who:"ines",mood:"serious",text:"No puedo, Su Señoría. Estaba solo. Pero estar solo no es estar en el camarín con un arma."},
    {who:"fallas",pose:"cuff",text:"Bonita frase. Anótela, le servirá en su próximo juicio."},
    {who:"fallas",pose:"point",text:"En este, su cliente sigue sin coartada. Y el arma sigue perdida."},
   ]},
  {cmd:"music", track:null},
  {who:"chispita",pos:"defensa",mood:"down",text:"Don Justo... ¿me van a meter preso?"},
  {who:"ines",mood:"down",text:"(Si no aparece el arma, el que la «escondió» es el que estaba ahí.)"},
  {who:"chayo",pos:"defensa",mood:"think",text:"(Justo. Esa noche dijiste algo. Que la campana sonó rara.)"},
  {who:"ines",mood:"think",text:"(...La Clotilde. Las fotos de Chayo.)"},
  {who:"ines",mood:"serious",text:"Su Señoría. El testigo volvió a su mesa después del intermedio. Quiero que nos cuente de su trabajo esa noche."},
  {who:"jueza",mood:"think",text:"¿Su trabajo? ¿La campana? ¿Por qué le interesa la campana, abogado?"},
  {who:"ines",mood:"sweat",text:"Porque... sonó rara, Su Señoría."},
  {who:"jueza",mood:"confused",text:"¿Usted estaba ahí?"},
  {who:"ines",mood:"sweat",wait:400,text:"...En la fila tres."},
  {who:"fallas",mood:"laugh",text:"¿El defensor es hincha? Ahora entiendo todo."},
  {who:"chispita",pos:"defensa",mood:"happy",text:"¡Es hincha! ¡El más hincha!"},
  {who:"ines",mood:"sweat",text:"(Once días guardando el secreto. Once.)"},
  {who:"jueza",mood:"serious",text:"Anotado. Testigo, cuéntenos de su trabajo esa noche."},
  {who:"tito",mood:"happy",text:"¡De la Clotilde! Con gusto, m'hija."},

  // ===== C-4 · LA CLOTILDE =====
  {cmd:"cross", ref:"t2"},
  {cmd:"music", track:"suspenso"},
  {who:"fallas",pose:"cuff",text:"Joven, joven. Un martillo perdido no es un arma. En doce años he visto perderse cosas más grandes que un martillo."},
  {who:"fallas",pose:"point",text:"Se le perdió en el intermedio. Cualquiera pudo encontrarlo. El acusado incluido."},
  {cmd:"choice", who:"jueza", mood:"serious", text:"Abogado. Según lo declarado, ¿quién pudo tener ese martillo durante el intermedio?",
   options:[
    {t:"Cualquiera: se le pudo caer en el pasillo.", w:[
      {who:"tito",mood:"proud",text:"¿Caérseme? ¡Si tiene presilla y botón, m'hijo!"},
      {who:"jueza",mood:"disappoint",damage:true,text:"El testigo acaba de explicar que eso no es posible, abogado."}]},
    {t:"Cualquiera: estaba en la mesa, a la vista.", w:[
      {who:"tito",mood:"proud",text:"¿En la mesa? ¡Nunca, m'hijo! El martillo va en el delantal."},
      {who:"jueza",mood:"disappoint",damage:true,text:"El propio testigo acaba de decir lo contrario, abogado."}]},
    {t:"El acusado: estuvo en el camarín.", w:[
      {who:"fallas",mood:"laugh",text:"Gracias, Valdivia. Ya no necesito alegato."},
      {who:"jueza",mood:"disappoint",damage:true,text:"Abogado. ¿Está seguro de qué lado está?"}]},
    {t:"Solo el testigo: el martillo nunca sale de su delantal.", ok:true},
   ],
   ok:[
    {who:"ines",pose:"slam",anim:"slam",text:"El testigo lo declaró hace un minuto: el martillo [r]nunca sale de su delantal[/r]. Ni para ir al baño."},
    {who:"ines",pose:"point",text:"Con presilla y botón: no se cae solo. Si ese martillo dejó el delantal en el intermedio, [r]él lo sacó[/r]."},
    {who:"tito",mood:"sweat",wait:600,text:"..."},
   ]},
  {who:"fallas",mood:"serious",wait:500,text:"...Concedo el punto. Solo el testigo pudo tener ese martillo. Por ahora."},
  {who:"fallas",pose:"point",text:"Pero sin martillo no hay arma. Y sin arma, esto es la foto de una llave inglesa. ¿Dónde está?"},

  // ===== C-5 · SEÑALAR =====
  {who:"jueza",mood:"serious",text:"Abogado. Indique en el plano dónde debería buscarse."},
  {cmd:"senalar", img:"assets/pruebas/plano-gimnasio-grande.png", area:[160,120,50,30],
   ayuda:"Toca en el plano (pantalla de arriba) el lugar donde debería buscarse el martillo.",
   zonas:[
    {area:[60,10,90,36], wrong:[{who:"jueza",mood:"serious",text:"El camarín se revisó completo esa noche, abogado."}]},
    {area:[150,10,96,36], wrong:[{who:"ines",mood:"think",text:"(Carabineros revisó el pasillo y el baño. Y después del intermedio él no volvió ahí: se quedó en su silla.)"}]},
    {area:[10,10,50,90], wrong:[
      {who:"fallas",mood:"disdain",text:"¿Va a acusar a su propio cliente, joven? Eso no se lo enseñaron, ¿cierto?"},
      {who:"jueza",mood:"disappoint",damage:true,text:"Piense lo que señala, abogado."}]},
   ],
   wrong:[{who:"jueza",mood:"serious",text:"Indique un lugar concreto, abogado. ¿Dónde pudo dejarlo el testigo sin que nadie lo viera?"}]},
  {who:"ines",pose:"slam",anim:"slam",music:null,cut:true,text:"¡Debajo del ring! ¡Junto a la Clotilde!"},
  {who:"ines",pose:"papel",music:"persecucion",text:"Después del intermedio, el testigo se quedó en su silla. Lo dijo él."},
  {who:"ines",pose:"papel",text:"No podía pasearse por el gimnasio con el martillo. Tenía que dejarlo al alcance de la mano."},
  {who:"ines",pose:"papel",text:"El faldón del ring llega al suelo. Y bajo el faldón, junto a su silla, está la caja de herramientas."},
  {who:"ines",pose:"point",text:"A las 22:31 tocó la campana con una llave inglesa. ¿De dónde la sacó? De esa caja. Y al lado de la llave..."},
  {who:"tito",mood:"shock",anim:"hit",text:"..."},
  {who:"jueza",mood:"gavel",text:"Se ordena revisar bajo el ring. Receso de veinte minutos."},
  {cmd:"gavel"},

  // ===== REANUDACIÓN =====
  {cmd:"music", track:null},
  {cmd:"location", text:"11:10\nReanudación", pos:"juez"},
  {who:"jueza",mood:"serious",text:"Bajo el faldón del ring, junto a la caja de herramientas, se encontró un martillo de bronce."},
  {who:"jueza",mood:"serious",text:"Cabeza redonda. Cuatro centímetros."},
  {who:"jueza",mood:"serious",evidence:"martillo",text:"Y sangre del mismo grupo que la víctima."},
  {who:"tito",mood:"sad",wait:600,text:"..."},
  {who:"fallas",mood:"serious",text:"La fiscalía reconoce el arma, Su Señoría. Y reconoce que el testigo mintió sobre su martillo."},
  {who:"fallas",pose:"point",text:"Pero un hombre que miente por miedo no es un asesino. Trabajó treinta y un años para esa familia."},
  {who:"fallas",pose:"point",text:"Sin una razón, el tribunal tiene a un anciano con un martillo perdido y a un joven encontrado sobre el cuerpo."},
  {who:"tito",mood:"cry",anim:"tremble",text:"¡El Rubén era como mi hijo!"},
  {who:"jueza",mood:"serious",text:"Testigo. Dígalo en su declaración."},

  // ===== C-6 · EL TORO ERA MI AMIGO =====
  {cmd:"cross", ref:"t3"},
  {cmd:"music", track:"suspenso"},
  {who:"fallas",mood:"serious",wait:500,text:"Sí. El Badajo. Está en mi carpeta, Valdivia. Lo leí antes que usted."},
  {who:"fallas",pose:"cuff",text:"No lo mencioné porque es irrelevante. El testigo perdió el título por una lesión. Hace treinta y un años."},
  {who:"fallas",pose:"point",text:"Y después de eso trabajó treinta y un años para esa familia. Sin un solo incidente."},
  {who:"fallas",pose:"point",text:"Si quería venganza, tuvo once mil noches. ¿Por qué justo esta?"},
  {who:"ines",mood:"sweat",text:"(...Tiene razón. Que fuera campeón explica un rencor. No explica esta noche.)"},
  {who:"ines",mood:"think",text:"(2 de noviembre de 1999. Esa noche se cumplían treinta y un años exactos.)"},
  {who:"ines",mood:"sweat",text:"(Pero en los otros treinta aniversarios no pasó nada. ¿Qué fue distinto esta vez?)"},
  {who:"ines",mood:"serious",text:"Su Señoría. Pido que el testigo declare qué hizo en el intermedio. Paso a paso."},
  {who:"jueza",mood:"serious",text:"Concedido. Testigo: el intermedio. Exactamente."},

  // ===== C-7 · EL INTERMEDIO =====
  {cmd:"cross", ref:"t4"},
  {cmd:"present", who:"jueza", mood:"serious", tab:"pruebas", answer:"fotochayo", music:null,
   text:"La pregunta del fiscal es justa. Abogado: ¿puede demostrar que esa taza es del testigo?",
   prompt:"Presenta la prueba que une esa taza roja con Don Tito.",
   wrong:[{who:"fallas",mood:"disdain",text:"¿Eso es lo que une la taza con el testigo? Yo veo vajilla, Valdivia. Vajilla y nervios."},
          {who:"jueza",mood:"disappoint",damage:true,text:"Eso no responde la pregunta, abogado."}],
   // CLÍMAX: ¡Objeción! y golpe en la mesa en silencio; en la frase siguiente entra Cornered (Variation) con el primer plano
   ok:[{who:"ines",bubble:"objecion",pose:"slam",anim:"slam",text:"¡Las fotos de Chayo, Su Señoría!"},
       {who:"ines",pos:"rayos",zoom:true,pose:"point",music:"variacion",text:"¡Esa taza no salió de cualquier cocina! ¡Salió de la mesa de la campana!"},
       {who:"ines",pose:"papel",show:"fotochayo",text:"Foto 1, a las 21:30: en la mesa, el termo del testigo. [r]Y su taza roja al lado[/r]."},
       {who:"ines",pose:"papel",text:"Foto 2, a las 22:31: el mismo termo, [r]destapado[/r]. La taza ya no está."},
       {who:"tito",mood:"shock",anim:"hit",text:"¡...!"},
       {who:"ines",pose:"point",text:"Entre una foto y la otra, esa taza viajó de su mesa al camarín. Y usted solo dejó su mesa en el intermedio."},
       {who:"fallas",mood:"shock",anim:"hit",text:"¡N-no puede ser...!"},
       {who:"ines",pos:"rayos",zoom:true,pose:"point",text:"Usted entró a ese camarín con café, Don Tito. Y salió sin su taza. ¡Y sin su martillo!"},
       {who:"tito",mood:"cry",anim:"tremble",shake:true,text:"¡Aaah...!"}]},
  // CONTRAATAQUE: el testigo acorrala a Justo (la música se corta)
  {who:"tito",mood:"proud",music:null,cut:true,wait:400,text:"...¡Ya está bueno, m'hijo!"},
  {who:"tito",mood:"sweat",text:"Míreme. Uno sesenta. Y una rodilla que no se dobla hace treinta y un años."},
  {who:"tito",mood:"sweat",text:"El Rubén medía uno noventa y dos. ¿Cómo le iba a pegar yo en la nuca? ¿Saltando?"},
  {who:"ines",mood:"shock",anim:"hit",sfx:"badum",text:"¡...!"},
  {cmd:"music", track:"suspenso"},
  {who:"fallas",mood:"serious",text:"El testigo tiene razón, Valdivia. Lea su propia autopsia."},
  {who:"fallas",pose:"point",show:"autopsia",text:"Un metro noventa y dos. Golpe en la nuca, [r]de arriba hacia abajo[/r]. Eso pide un brazo más alto que la víctima."},
  {who:"fallas",pose:"cuff",text:"El acusado mide uno ochenta y cinco y es luchador. El testigo cojea. Haga la cuenta."},
  {who:"chispita",pos:"defensa",mood:"cry",text:"¿Don Justo...?"},
  {who:"ines",mood:"sweat",anim:"tremble",text:"(Tiene sentido. De pie, el Toro le saca más de treinta centímetros...)"},
  {who:"ines",mood:"sweat",text:"(¿De pie?)"},
  {cmd:"present", who:"jueza", mood:"serious", tab:"pruebas", answer:"escena", music:null,
   text:"Abogado. Si fue el testigo, ¿cómo alcanzó la nuca de un hombre de uno noventa y dos?",
   prompt:"Presenta la prueba que muestra cómo estaba el Toro cuando lo golpearon.",
   wrong:[{who:"fallas",mood:"disdain",text:"Eso no le baja la cabeza a nadie, Valdivia."},
          {who:"jueza",mood:"disappoint",damage:true,text:"No responde la pregunta, abogado."},
          {who:"chayo",pos:"defensa",mood:"worried",text:"(Justo... ¿el Toro estaba de pie? Mira la foto de la escena en grande. Mírale los pies.)"}],
   ok:[{who:"ines",bubble:"objecion",pose:"slam",anim:"slam",text:"¡El Toro no estaba de pie!"},
       {who:"fallas",mood:"disdain",text:"¿Ah, no? En esa foto está tirado en el suelo, Valdivia. Como todos los muertos."},
       {who:"jueza",mood:"think",text:"No le entiendo muy bien, abogado. Yo veo a un hombre en el suelo."},
       {who:"jueza",mood:"serious",text:"¿Dónde? Apúnteme en la foto qué le dice que no estaba de pie."}]},
  {cmd:"senalar", img:"assets/pruebas/escena-grande.webp", area:[70,134,62,44],
   ayuda:"Toca en la foto el detalle que prueba que el Toro no estaba de pie.",
   zonas:[{area:[70,108,28,26], wrong:[{who:"jueza",mood:"serious",text:"Una bota bien amarrada. ¿Y eso qué tiene de raro, abogado?"},
                                       {who:"ines",mood:"sweat",text:"(Bien amarrada... ¿y la otra?)"}]},
          {area:[34,145,24,20], wrong:[{who:"fallas",mood:"smug",text:"La taza otra vez. Ya nos quedó claro que el testigo es descuidado con la loza."},
                                       {who:"ines",mood:"sweat",text:"(La taza ya hizo su parte. Lo que importa ahora es cómo estaba el Toro.)"}]}],
   wrong:[{who:"jueza",mood:"disappoint",damage:true,text:"Ahí no veo nada que me diga cómo estaba la víctima, abogado."},
          {who:"chayo",pos:"defensa",mood:"worried",text:"(Justo... mírale los pies.)"}]},
  {who:"ines",pose:"point",music:"verdad",text:"Aquí, Su Señoría. [r]La bota derecha, con los cordones sueltos[/r]. La izquierda, bien amarrada."},
  {who:"ines",pose:"point",text:"Nadie sube al ring con una bota suelta. El Toro se la estaba amarrando cuando lo golpearon."},
  {who:"ines",pose:"point",text:"Estaba sentado en la banca, agachado, con la cabeza hacia adelante."},
  {who:"ines",pose:"point",text:"Así, su nuca queda más abajo que la mano de un hombre de pie. Aunque mida uno sesenta. Aunque cojee."},
  {who:"fallas",mood:"shock",anim:"hit",text:"..."},
  {who:"fallas",mood:"sweat",wait:600,text:"...De arriba hacia abajo. Sí. Así también calza."},
  {who:"tito",mood:"shock",wait:500,text:"..."},
  // LA VERDAD (Telling the Truth hasta el veredicto)
  {who:"tito",mood:"sad",wait:900,text:"...Se estaba amarrando las botas, Su Señoría."},
  {who:"ines",mood:"serious",wait:400,text:"Don Tito. ¿Para quién era ese café?"},
  {who:"tito",mood:"sad",wait:600,text:"Para el Rubén."},
  {who:"tito",mood:"sad",text:"Todos los 2 de noviembre le llevaba un café. Desde el 99."},
  {who:"tito",mood:"sad",text:"Para que supiera que yo no le guardaba rencor. Por la rodilla. Fue un accidente, pensaba yo."},
  {who:"tito",mood:"sad",text:"Estaba sentado en la banca. Al lado tenía el cinturón. Mi cinturón. Miró la taza y se rio."},
  {who:"tito",mood:"cry",sfx:"drama",shake:true,text:"«Deje de traerme café, viejo. Ya está bueno. Esa noche [r]yo sabía dónde pisar[/r].»"},
  {who:"tito",mood:"cry",text:"Y se agachó a amarrarse la otra bota. Yo tenía el martillo en el delantal."},
  {who:"tito",mood:"cry",wait:500,text:"No me acuerdo de sacarlo. Me acuerdo del ruido."},
  {who:"tito",mood:"sad",text:"La taza se me cayó. No la recogí. Volví a mi silla y dejé el martillo abajo, al lado de la caja."},
  {who:"tito",mood:"cry",text:"Y cuando el cabro levantó el cinturón... yo no dije nada. Le di café mientras se lo llevaban."},
  {who:"ines",mood:"down",text:"(Lo que juró haber visto a las diez y cinco lo vio a las diez y veinticinco. Como todos.)"},
  {who:"ines",mood:"down",text:"(Y el ¡tunc! de las diez y cinco no lo oyó desde el baño. Lo hizo él.)"},
  {cmd:"breakdown", who:"tito", frames:["shock","sweat","sad","sad","cry","cry","sad"], ms:320, cae:4, keepMusic:true},
  {who:"tito",mood:"sad",wait:700,text:"..."},
  {who:"tito",mood:"sad",text:"Yo le enseñé a caer, Su Señoría. Al Rubén. Tenía diez años."},
  {who:"jueza",mood:"think",wait:600,text:"..."},
  {who:null,text:"Don Tito se saca el delantal y lo deja doblado sobre el estrado."},
  {who:"chispita",pos:"defensa",mood:"down",text:"Don Tito..."},
  {who:"tito",mood:"cry",text:"Perdóname, cabro. Esa noche ganaste tu primera pelea, y yo te dejé perder todo lo demás."},
  {who:"fallas",pose:"cuff",mood:"sweat",wait:900,text:"Su Señoría... la fiscalía, por razones estrictamente técnicas, y atendida la prueba incorporada..."},
  {who:"fallas",pose:"cuff",text:"...solicita la absolución de Cristóbal Leiva."},
  {who:"jueza",mood:"serious",text:"Se remitirán los antecedentes sobre el testigo al Ministerio Público."},
  {who:"jueza",mood:"gavel",text:"Respecto del acusado, este tribunal dicta veredicto [r]absolutorio[/r]."},
  {cmd:"gavel"},
  {cmd:"verdict", text:"NO CULPABLE", good:true},
  {cmd:"music", track:"victoria"},
  {who:"chispita",pos:"defensa",mood:"surprise",text:"¿Señora jueza? ¿Ahora sí puedo...?"},
  {who:"jueza",mood:"smile",text:"...Una vez."},
  {who:"chispita",pos:"defensa",pose:"rayo",confetti:true,text:"¡RAYO QUE NO AVISA!"},

  // ===== C-8 · EPÍLOGO =====
  {cmd:"music", track:"espera"},
  {cmd:"location", text:"Lunes 11 de noviembre · 12:30\nTribunal\nSala de espera", pos:L},
  {who:"chispita",pos:L,mood:"happy",text:"¡Don Justo! ¡Le debo una! ¡Le debo veinte! ¡Venga a la próxima función, en primera fila!"},
  {who:"ines",pos:L,mood:"sweat",text:"Prefiero la fila tres. Es más discreta."},
  {who:"chayo",pos:L,mood:"smug",text:"Ya no. Lo dijiste frente a una jueza."},
  {who:"chispita",pos:L,mood:"down",text:"¿Y quién va a tocar la Clotilde ahora?"},
  {who:"chispita",pos:L,mood:"serious",text:"Voy a pedir tocarla yo, en las peleas que no me toquen. Alguien tiene que acordarse de cómo suena."},
  {who:"chispita",pos:L,mood:"down",text:"Y de quién la tocaba."},
  {who:"fallas",pos:L,mood:"serious",wait:500,text:"Valdivia."},
  {who:"fallas",pos:L,text:"Que quede claro: hoy no perdí. La fiscalía actuó con estricto apego a la prueba disponible, y la prueba cambió."},
  {who:"fallas",pos:L,pose:"cuff",text:"Técnicamente, es un ajuste."},
  {who:"fallas",pos:L,pose:"cuff",text:"Doce años, joven. Y once días."},
  {who:"ines",pos:L,mood:"confused",text:"¿Once días?"},
  {who:"fallas",pos:L,mood:"serious",text:"Los suyos. Los anoté. Disfrute la suerte del principiante, que se acaba."},
  {who:"fallas",pos:L,mood:"disdain",sale:true,wait:400,text:"..."},
  {who:"chayo",pos:L,mood:"smug",text:"Anotó tus días. En idioma Fallas, eso es un abrazo."},
  {who:"ines",pos:L,mood:"think",text:"(«Esa noche yo sabía dónde pisar». Treinta y un años de café, y una frase.)"},
  {who:"ines",pos:L,mood:"down",text:"(Mi abuelo tenía razón. El mejor que pisó ese ring. Y yo lo vi toda mi vida, sin saberlo.)"},
  {who:"chayo",pos:L,mood:"smile",text:"Mi editor va a querer las fotos ahora."},
  {who:"ines",pos:L,text:"¿Se las vas a dar?"},
  {who:"chayo",pos:L,mood:"smile",text:"La de la llave inglesa no. Esa es tuya."},
  {cmd:"music", track:null},
  {who:null,pos:L,text:"FIN DEL CASO 1 — «Caída final»."},
  {cmd:"end"},
];

return {titulo:"Caída final", numero:1, guardado:4,
  intro:"Noche de lucha libre en un gimnasio de barrio. En el intermedio, la estrella de la liga aparece muerta. Y un novato con el cinturón en la mano.",
  FISCAL:"fallas", CHARS, EVIDENCE, EV0, EVIMG, EVX, PROFILES, WRONG, FISCAL_PRESS, CROSS, OBJ_REASONS, DIRECT, DIRECT_LINES, SCRIPT,
  BGLABELS:{}};
})());
