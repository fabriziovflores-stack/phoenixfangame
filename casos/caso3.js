/* =====================================================================
   ACTA CERO — CASO 3: «EL ÚLTIMO ACTO»
   Versión 11 (11 de diciembre de 2026): misterio nuevo de punta a punta, diseñado con la skill v9.
   Expediente completo (verdad, cronología, pruebas, hipótesis y auditoría): docs/caso3-v11-expediente.md
   Teatro «El Telón de Aquiles», Valparaíso. Obra: «Romío y Tuyeta». Última temporada antes de la venta.

   LA VERDAD (no se muestra en el juego):
   Pío Susurro (58), apuntador desde 1990, vive a escondidas en el foso, bajo el escenario: un catre, una radio y treinta
   años de cuadernos (una hoja por función, cosida a mano con su punzón). La concha del apuntador se abre al ras de las
   tablas, al borde del escenario, y se entra a ella desde el foso por una escalerilla.
   Fausto Galán, dueño del teatro, lo vendió para un estacionamiento (entrega: 30 de junio). El 12 de junio, a las 8:00,
   encontró el catre, mandó las cajas de cuadernos al camión de la basura y le dijo a Pío: «El 30, a la calle, Ratón».
   Rosa lo vio desde la puerta de los camarines y alcanzó a sacar tres cajas del camión (las guardó sin decir nada).
   Noche del estreno: 21:55 Fausto despide a Estrella a gritos en el pasillo («Después de hoy, Tuyeta con nuez, se acabó») ·
   antes de la función Pío cose la hoja del día con su punzón y se lo guarda en el bolsillo · 22:20 último acto: Fausto
   (vivo) baila y besa a Tuyeta: «Última función... y es mía» · 22:39 Rosa deja la pata derecha, sube al camarín de
   Fausto, saca el contrato original y lo quema en su brasero · 22:41 Tuyeta clava la daga de utilería (la hoja se
   esconde; revienta la cápsula de menta). Romío cae en su marca: boca arriba, la cabeza hacia el público, a un palmo de la
   concha. Apagón del telón (20 s). En lo oscuro, Fausto se burla hacia la concha: «Sóplame esta, Ratón: el 30, a la calle».
   Pío apaga su lamparita y, sin salir de la concha, le clava el punzón por la base del cuello, a ras del piso, de la
   cabeza hacia los pies · 22:42 sube el telón; Pío ya encendió la lámpara · en el revuelo baja por su escalerilla al foso
   y esconde el punzón en el colchón del catre · 22:45 paramédico.
   El escotillón está delante de la cabeza de Romío, entreabierto por la manguera de la niebla, pero se traba por arriba:
   desde el foso no se abre. Atilio estuvo en la pata izquierda con la palanca de la niebla (si la suelta, se corta).
   Telmo estuvo en la cabina de luces, al fondo de la sala.
   Sospechosos por turno: Estrella (daga) → Estrella en el apagón → «alguien del foso» → Atilio (Estuardo) → Rosa (Penna)
   → vuelta a Estrella (el escotillón no se abre desde abajo) → Pío (no necesitaba moverse).
   Regla: ninguna prueba nombra sola al culpable; cada conclusión cruza al menos dos piezas.
   ===================================================================== */
ACTA.registerCase("caso3", (()=>{

const CHARS = {
  ines:    {name:"Justo",        skin:"#f0c39d", hair:"#3b2416", suit:"#1f3a6b", accent:"#e6c34a", style:"long",  voice:820, pos:"defensa"},
  chayo:   {name:"Chayo",        skin:"#f0c8a8", hair:"#6a3a22", suit:"#9a2a38", accent:"#f2a0b0", style:"long",  voice:980, pos:"defensa"},
  fiscal:  {name:"Fiscal Penna", skin:"#f2cfac", hair:"#7a5230", suit:"#6b1d2a", accent:"#e2b23c", style:"slick", voice:300, pos:"fiscalia"},
  jueza:   {name:"Jueza",        skin:"#dba97f", hair:"#d9d9d9", suit:"#17171c", accent:"#f2f2f2", style:"bun",   voice:620, pos:"juez"},
  eduardo: {name:"Estuardo",     skin:"#d6a27a", hair:"#3a2e26", suit:"#c8a878", accent:"#b8502a", style:"messy", voice:360, pos:"estrado"},
  estrella:{name:"Estrella",     skin:"#f4dcc8", hair:"#1a1418", suit:"#6a1a2a", accent:"#f4ecd8", style:"long",  voice:700, pos:"estrado"},
  telmo:   {name:"Telmo",        skin:"#e8c8a8", hair:"#d8d8d8", suit:"#2a1a22", accent:"#8a3aa8", style:"messy", voice:420, pos:"estrado"},
  pio:     {name:"Pío",          skin:"#f0c8a8", hair:"#e8e8e8", suit:"#5a4a32", accent:"#8a8a6a", style:"slick", voice:900, pos:"estrado"},
  atilio:  {name:"Atilio",       skin:"#e0a880", hair:"#3a3430", suit:"#2a3050", accent:"#c8a070", style:"messy", voice:330, pos:"estrado"},
  rosa:    {name:"Rosa",         skin:"#f2c8aa", hair:"#b8b8b8", suit:"#c89a2a", accent:"#fbf3f6", style:"bun",   voice:860, pos:"estrado"},
  /* Solo se oyen (no tienen dibujo) */
  romio:   {name:"Romío",        skin:"#f0c8a8", hair:"#2a2420", suit:"#1f2a5a", accent:"#c8c8d8", style:"long",  voice:560, pos:"negro"},
  tuyeta:  {name:"Tuyeta",       skin:"#f4dcc8", hair:"#1a1418", suit:"#f4ecd8", accent:"#f4ecd8", style:"long",  voice:700, pos:"negro"},
  grito:   {name:"Público",      skin:"#f0c8a8", hair:"#2a2420", suit:"#3a3a3a", accent:"#c8c8c8", style:"slick", voice:880, pos:"negro"},
  fausto:  {name:"Fausto",       skin:"#f0c8a8", hair:"#2a2420", suit:"#1f2a5a", accent:"#c8c8d8", style:"slick", voice:420, pos:"negro"},
  guardia: {name:"Gendarme",     skin:"#d6a27a", hair:"#2a2420", suit:"#3a4a3a", accent:"#c8c8c8", style:"slick", voice:380, pos:"negro"},
};
const BGLABELS = {oficina:"OFICINA DE JUSTO"};

const EVIDENCE = [
  {id:"credencial", icon:"🪪", name:"Credencial", desc:"Credencial de defensor penal público. Dos casos ganados.", read:"Mi tercer caso."},
];
const EVIMG = {credencial:"assets/pruebas/credencial.png", autopsia:"assets/pruebas/autopsia.png", paramedico:"assets/pruebas/paramedico.png",
  programa:"assets/pruebas/programa.png", daga:"assets/pruebas/daga.png", fotos:"assets/pruebas/fotos3.png",
  cuaderno:"assets/pruebas/cuaderno.png", plano:"assets/pruebas/plano-teatro.png"};
/* Las fichas dan datos, no conclusiones (pauta del dueño) */
const EVX = {
  programa:  {id:"programa", icon:"🎭", name:"Programa de mano", tipo:"Impreso", origen:"Butaca de la platea, fila doce",
              desc:"«Romío y Tuyeta». Intermedio: 21:50 a 22:10. Último acto: 22:20. Romío: Fausto Galán. Tuyeta: Estrella Fugaz. Nodriza: Rosa Espina. Luces: Telmo Bambalina. Utilería: Atilio Trezzo. Apuntador: Pío Susurro."},
  fotos:     {id:"fotos", icon:"📷", name:"Fotos de Chayo", tipo:"Fotografías", origen:"Cámara de Chayo, desde la fila doce",
              desc:"Foto 1 (22:41): Tuyeta, de pie sobre el sepulcro, baja la daga sobre Romío. Foto 2 (22:42, sube el telón): Romío en el piso, boca arriba, con la cabeza hacia el público. Tuyeta sigue tendida sobre el sepulcro. De una rendija delante de la cabeza de Romío sale niebla. La pata derecha está vacía. En la concha, una lucecita."},
  daga:      {id:"daga", icon:"🗡️", name:"Daga de utilería", tipo:"Utilería", origen:"Escenario",
              desc:"Hoja plana, de tres centímetros de ancho. Al apretarla se esconde en el mango y revienta una cápsula de sangre falsa. Cápsula reventada. Huele a menta."},
  paramedico:{id:"paramedico", icon:"🩺", name:"Informe del paramédico", tipo:"Documento", origen:"Carpeta de investigación",
              desc:"Llegada: 22:45. Una sola herida, en la base del cuello: un agujero redondo de un centímetro. Sangre fresca bajo la nuca. En el pecho, una mancha roja que huele a menta. Sin otras heridas."},
  plano:     {id:"plano", icon:"🗺️", name:"Plano del escenario", tipo:"Plano policial", origen:"Investigador Estuardo",
              desc:"Puestos a las 22:41, según cada uno: Tuyeta sobre el sepulcro. Romío en su marca, con la cabeza hacia el público. Delante de su cabeza, el escotillón y, al borde, la concha (Pío). Pata izquierda: Atilio. Pata derecha: Rosa. Cabina de luces, al fondo de la sala: Telmo.",
              ver:"assets/pruebas/plano-teatro-grande.png"},
  carta:     {id:"carta", icon:"✉️", name:"Carta de compraventa", tipo:"Documento", origen:"Telmo Bambalina",
              desc:"Copia de la venta del teatro a «Estacionamientos del Puerto». Firma: Fausto Galán. Entrega del inmueble: 30 de junio. El original lo guardaba Fausto."},
  cuaderno:  {id:"cuaderno", icon:"📓", name:"Cuaderno del apuntador", tipo:"Cuaderno", origen:"Pío Susurro",
              desc:"Una hoja por función, cosida a mano con hilo encerado. Todas con agujeros redondos y parejos. Hoja del 12 de junio: «22:20 sube telón. 22:41 daga. 22:41 telón». Lo siguiente: «22:42 Romío no se levanta»."},
  autopsia:  {id:"autopsia", icon:"📄", name:"Informe de autopsia", tipo:"Documento", origen:"Servicio Médico Legal",
              desc:"Fausto Galán, 38 años. Muerte: entre las 22:41 y las 22:43. Herida en la base del cuello, hecha con un objeto fino y redondo de un centímetro. Trayectoria: paralela al piso, desde la cabeza hacia los pies."},
  catre:     {id:"catre", icon:"🛏️", name:"Catre del foso", tipo:"Objeto", origen:"Foso, bajo el escotillón",
              desc:"Catre plegable, con frazada, radio a pilas y termo. Alguien duerme ahí. Etiqueta en el fierro: «Carga máxima: 70 kg»."},
  punzon:    {id:"punzon", icon:"🪡", name:"Punzón", tipo:"Arma", origen:"Dentro del colchón del catre del foso",
              desc:"Mango de madera. Punta fina y redonda, de un centímetro de grosor. Manchado de sangre."},
  direccion: {id:"direccion", icon:"📔", name:"Cuaderno de dirección", tipo:"Cuaderno", origen:"Telmo Bambalina",
              desc:"Notas del 12 de junio: «21:55 Fausto grita en el pasillo. Despide a alguien. Otra vez». «22:39 La nodriza deja la pata derecha. ¿¡Y su reverencia!?». «22:41 Telón. Apagón total. ¡Por fin hasta la concha a oscuras! Bravo, Pío». «22:42 Sube el telón»."},
  agenda:    {id:"agenda", icon:"📒", name:"Agenda de Fausto", tipo:"Agenda", origen:"Camarín de Fausto Galán",
              desc:"12 de junio: «8:00 Despejar el foso. Todo a la basura». «Si el Ratón vuelve: carabineros». 30 de junio: «Entrega»."},
  contrato:  {id:"contrato", icon:"🔥", name:"Papeles quemados", tipo:"Objeto", origen:"Brasero del camarín de Rosa Espina",
              desc:"Restos de papel quemado. En uno se lee: «Estacionamientos del Puer...». En otro, una firma a medias: «...usto Gal...»."},
};
const PROFILES = [
  {id:"ines",    who:"ines",    name:"Justo Valdivia",  desc:"Defensor penal público. Su tercer caso."},
  {id:"chayo",   who:"chayo",   name:"Rosario «Chayo» Catalán", desc:"Fotógrafa del diario de la universidad. Estaba en la fila doce la noche del estreno."},
  {id:"estrella",who:"estrella",name:"Estrella Fugaz",  desc:"El acusado. Nombre artístico. 24 años. Hace de Tuyeta. Habla de sí en tercera persona."},
  {id:"fausto",  icon:"🕯️",     name:"Fausto Galán",    desc:"La víctima. Actor de teleseries y dueño del teatro. Hacía de Romío. Mide 1,88 m."},
  {id:"eduardo", who:"eduardo", name:"Eduardo Estuardo",desc:"Investigador de la Brigada de Homicidios. A cargo del caso. Lo anota todo. Leerlo, no tanto."},
  {id:"fiscal",  who:"fiscal",  name:"Máximo Penna",    desc:"Fiscal. Justo le ganó una vez. No piensa dejar que pase de nuevo."},
  {id:"jueza",   who:"jueza",   name:"Prudencia Fallo", desc:"Jueza. Exige prueba para cada afirmación."},
  {id:"telmo",   who:"telmo",   name:"Telmo Bambalina", desc:"Director y encargado de luces. 60 años, cuarenta en este teatro. Habla con acotaciones. Lo anota todo en su «cuaderno de dirección».", hidden:true},
  {id:"atilio",  who:"atilio",  name:"Atilio Trezzo",   desc:"Utilero y encargado de la niebla. Pesa 84 kilos: lo dice cada vez que puede. Lo pesa todo.", hidden:true},
  {id:"pio",     who:"pio",     name:"Pío Susurro",     desc:"Apuntador desde 1990. Mide 1,55 m. Solo susurra. Anota cada función en un cuaderno.", hidden:true},
  {id:"rosa",    who:"rosa",    name:"Rosa Espina",     desc:"Actriz, 70 años. Hace de la nodriza. Le dice «mijito» a todo el mundo. Reparte queque.", hidden:true},
];

/* ---------- INVESTIGACIÓN (formato en js/investigacion.js) ---------- */
const INV = {
  /* ===================== DÍA 1 ===================== */
  // Meta: saber qué pasó en el último acto. Todos tienen motivo (la venta); nadie parece tener oportunidad salvo Estrella.
  dia1: {
    start:"locutorio", music:"investigacion", fecha:"13 de junio", hora:9*60, paso:25,
    done:{ev:["fotos","programa","paramedico","daga","plano","carta","cuaderno"], flags:["habla_estrella","a_daga","r_noche","pi_noche","habla_penna"]},
    hints:{
      fotos:"(Chayo estuvo en la platea con su cámara. Tengo que ver qué sacó.)",
      programa:"(En la platea quedaron cosas de anoche. Las butacas, por ejemplo.)",
      paramedico:"(La carpeta de investigación la tiene Estuardo. Está en el escenario.)",
      daga:"(La carpeta de investigación la tiene Estuardo. Está en el escenario.)",
      plano:"(Estuardo dijo que estaba dibujando un plano. Debería pedírselo.)",
      carta:"(El director anda en la entrada con un papel en la mano. Lo aprieta como si quemara.)",
      cuaderno:"(Hay alguien en la concha del apuntador. Estuvo más cerca que nadie.)",
      habla_estrella:"(Estrella todavía no me cuenta qué pasó en el último acto.)",
      a_daga:"(El utilero dijo que esa daga no corta. Quiero verlo con mis propios ojos.)",
      r_noche:"(La nodriza me invitó a la sala verde. Ella también estaba en escena esa noche.)",
      pi_noche:"(El apuntador estuvo a un palmo de Romío. Tengo que preguntarle qué oyó.)",
      habla_penna:"(Penna está en la comisaría. Mejor saber hoy lo que va a decir mañana.)"},
    end:[{cmd:"negro", ms:900, pos:"negro"},
         {who:"ines",pos:"negro",mood:"think",text:"(Trescientas personas vieron a Tuyeta clavar la daga. Y Estrella jura que la sintió entrar.)"},
         {who:"ines",pos:"negro",mood:"think",text:"(Pero esa daga esconde la hoja. Atilio la probó delante de mí. Y la herida está en el cuello.)"},
         {who:"ines",pos:"negro",mood:"think",text:"(Un director, un utilero, una nodriza, un apuntador. Todos iban a perder este teatro el 30.)"},
         {who:"ines",pos:"negro",mood:"serious",text:"(Y todos estaban en su puesto. Mañana es el juicio.)"}],
    places:{
      locutorio:{name:"Centro de detención — locutorio", music:"detencion", moves:["hall","comisaria"],
        enter:[{who:"chayo",voz:true,mood:"worried",text:"Gracias por venir tan temprano. No pegué un ojo."},
               {who:"chayo",voz:true,mood:"down",text:"Anoche estaba en el teatro, Justo. En la fila doce. Vi caer a Romío y no levantarse."},
               {who:"chayo",voz:true,mood:"worried",text:"Romío era Fausto Galán, el de las teleseries. El dueño del teatro. Está muerto, Justo."},
               {who:"chayo",voz:true,mood:"worried",text:"Y se llevaron a la señorita Estrella esposada. La entrevisté en el intermedio. No es una asesina."},
               {who:"ines",mood:"serious",text:"(Un muerto delante de una sala llena. Y mi cliente es la que tenía la daga.)"}],
        people:[{who:"estrella",
           hello:[{who:"estrella",mood:"down",text:"..."},
                  {who:"estrella",mood:"surprise",text:"¿La chica del flash? ¿Qué hace aquí, cariño?"},
                  {who:"chayo",voz:true,mood:"worried",text:"Te traje un abogado. El mejor que conozco. Bueno... el único."},
                  {who:"ines",text:"Justo Valdivia. Vengo a defenderla, señorita."},
                  {who:"estrella",mood:"smug",meet:"estrella",text:"«Señorita». [p]Los dos igual. Qué tiernos."},
                  {who:"estrella",mood:"wink",text:"Tuyeta es señorita. Estrella es Tuyeta con nuez, cariño. Pregúntele al gendarme: le costó decidir a qué celda."},
                  {who:"chayo",voz:true,mood:"shock",text:"¡¿...?! ¡Pero si en el intermedio...! ...Ay. Perdón. Le dije «señorita» veinte veces."},
                  {who:"estrella",mood:"smile",text:"Veintidós. Estrella las contó todas. Le encantaron."}],
           back:[{who:"estrella",mood:"down",text:"Estrella sigue aquí, abogado. Una celda no tiene telón."}]}],
        talk:[
          {id:"s_noche", who:"estrella", t:"El último acto", lines:[
            {who:"estrella",mood:"down",text:"Estrella se acostó en el sepulcro a las diez y algo. Niebla tibia, luz azul. Se durmió. De verdad."},
            {who:"estrella",mood:"think",text:"Despertó cuando Romío la besó. Le susurró algo al oído. Solo alcanzó a oír el final: «...mía»."},
            {who:"estrella",mood:"down",text:"Después, el verso. La daga. Estrella apretó con todas sus fuerzas. Y sintió que algo cedía."},
            {who:"estrella",mood:"cry",text:"Cayó el telón. Oscuro. Estrella se quedó muerta, como Tuyeta. Y cuando subió la luz... Romío no se levantó."},
            {who:"estrella",mood:"cry",flag:"habla_estrella",text:"La daga falló, abogado. Estrella lo mató. Se lo dijo a los carabineros anoche, entre lágrimas."},
            {who:"ines",mood:"sweat",text:"(Lo dijo ella misma. A la policía. Penna ya debe tenerlo escrito.)"}]},
          {id:"s_fausto", who:"estrella", t:"Fausto Galán", req:{flags:["habla_estrella"]}, lines:[
            {who:"estrella",mood:"disdain",text:"Fausto Galán no ensayaba. Llegaba, se miraba al espejo y pedía aplausos."},
            {who:"estrella",mood:"down",text:"Pero el teatro era suyo. Y lo iba a vender. Todos lo sabían. Nadie decía nada."},
            {who:"ines",text:"¿Y entre ustedes? ¿Se llevaban bien?"},
            {who:"estrella",mood:"wink",wait:400,text:"...Estrella se lleva bien con todo el mundo. Con algunos, desde lejos."},
            {who:"ines",mood:"think",text:"(Esquivó la pregunta. Con elegancia. Pero la esquivó.)"}]},
          {id:"s_daga", who:"estrella", t:"La daga", req:{flags:["a_daga"]}, lines:[
            {who:"ines",text:"Estrella. El utilero me mostró la daga. La hoja se esconde. No corta ni un queque."},
            {who:"estrella",mood:"surprise",text:"¿...No corta?"},
            {who:"estrella",mood:"cry",text:"Pero Estrella sintió que algo cedía..."},
            {who:"ines",text:"Era la cápsula de sangre falsa. Eso fue lo que cedió."},
            {who:"estrella",mood:"shock",wait:500,text:"Entonces... ¿Estrella no...?"},
            {who:"ines",mood:"serious",text:"Todavía no lo puedo probar. Pero voy a hacerlo."}]},
        ],
        present:{estrella:{
          daga:[{who:"estrella",mood:"fear",text:"No. Guárdela. Estrella no quiere verla nunca más."}],
          fotos:[{who:"estrella",mood:"sad",text:"Qué linda salió Tuyeta. Y qué fea su cara cuando subió el telón."}],
          default:[{who:"estrella",mood:"down",text:"Estrella no entiende de esas cosas, abogado."}]}}},

      hall:{name:"Teatro El Telón de Aquiles — entrada", req:{flags:["habla_estrella"]}, moves:["locutorio","platea"],
        enter:[{who:"ines",mood:"think",text:"(Un afiche enorme: «Romío y Tuyeta. Última temporada». Alguien le pegó encima, a mano: «Gracias, Valparaíso».)"}],
        people:[{who:"telmo",
           hello:[{who:"telmo",name:"???",mood:"drama",text:"[Un hombre altísimo, con bufanda, mira el afiche. Se lleva la mano al pecho.]"},
                  {who:"telmo",name:"???",mood:"solemn",text:"Cuarenta años. [Pausa] Y termina así. Con un muerto y un afiche."},
                  {who:"ines",text:"Buenos días. Soy el abogado de Estrella Fugaz."},
                  {who:"telmo",mood:"proud",meet:"telmo",text:"Telmo Bambalina. Director. Y luces. [Se inclina] Y escenografía. Y boletería, los martes."}],
           back:[{who:"telmo",mood:"solemn",text:"[Entra el abogado. El director suspira, por costumbre.]"}]}],
        examine:[
          {id:"afiche", t:"El afiche", area:[120,60,80,80], lines:[
            {who:"ines",mood:"think",text:"(«Última temporada». Debajo, en letra chica: «Pronto: Estacionamientos del Puerto».)"}]},
          {id:"boleteria", t:"La boletería", area:[0,80,70,90], lines:[
            {who:"ines",mood:"think",text:"(Cerrada. Un cartel: «Funciones suspendidas». Y otro, más viejo: «No hay devoluciones».)"}]},
        ],
        talk:[
          {id:"t_carta", who:"telmo", t:"El papel en su mano", lines:[
            {who:"telmo",mood:"angry",text:"[Lo arruga. Lo estira. Lo vuelve a arrugar.] La copia de la venta. Fausto me la regaló. «De recuerdo», dijo."},
            {who:"telmo",mood:"solemn",evidence:"carta",text:"[Se la entrega] Tome. Yo ya me la sé de memoria. Treinta de junio. Estacionamiento. Cuatro pisos."},
            {who:"ines",text:"¿Quién más sabía de la venta?"},
            {who:"telmo",mood:"drama",flag:"t_carta",text:"Todos. Nodriza, utilero, apuntador. [Pausa] Todos íbamos a quedar en la calle. Anótelo, abogado."}]},
          {id:"t_luces", who:"telmo", t:"Esa noche", req:{flags:["t_carta"]}, lines:[
            {who:"telmo",mood:"proud",text:"Yo estaba en la cabina de luces. Al fondo de la sala. Arriba. Como Dios, pero con bufanda."},
            {who:"telmo",mood:"drama",text:"22:41: la daga. Bajo el telón y apago todo. Veinte segundos de oscuridad total. ¡Mi gran efecto!"},
            {who:"telmo",mood:"angry",text:"[Se agarra la bufanda] Bueno. Total, total... nunca. El apuntador siempre deja su lamparita."},
            {who:"ines",mood:"think",text:"(Veinte segundos a oscuras. Justo cuando Romío ya estaba en el suelo.)"}]},
        ],
        present:{telmo:{
          daga:[{who:"telmo",mood:"proud",text:"La daga nueva de Atilio. [Pausa] Un prodigio. Cuando funciona."}],
          carta:[{who:"telmo",mood:"angry",text:"[Desvía la vista] No me la muestre otra vez. Ya la vi lo suficiente."}],
          default:[{who:"telmo",mood:"read",text:"[Lo mira por encima de los anteojos. No dice nada. Eso también es una respuesta.]"}]}}},

      platea:{name:"Platea", req:{flags:["t_carta"]}, moves:["hall","escenario"],
        enter:[{who:"ines",mood:"think",text:"(Trescientas butacas vacías. Desde aquí, el escenario parece una caja de música.)"}],
        people:[{who:"chayo",
           hello:[{who:"chayo",mood:"serious",text:"Fila doce, butaca catorce. Aquí estaba yo. Con la cámara."},
                  {who:"chayo",mood:"smug",text:"Saqué fotos toda la función. Sin flash. Bueno, una con flash. El acomodador me odia."}],
           back:[{who:"chayo",mood:"smile",text:"¿Necesitas otra foto? Tengo como doscientas."}]}],
        examine:[
          {id:"butaca", t:"Una butaca", area:[150,150,60,40], lines:[
            {who:"ines",mood:"think",evidence:"programa",text:"(Un programa de mano olvidado en la fila doce. Con el reparto completo.)"},
            {who:"chayo",mood:"smile",text:"Ese es el mío. Mira: hasta el apuntador sale en el reparto. Pío Susurro."},
            {who:"chayo",mood:"think",text:"En treinta años, Telmo nunca lo ha dejado fuera. Dice que el que sopla también actúa."}]},
          {id:"escenario_lejos", t:"El escenario", area:[60,20,136,120], lines:[
            {who:"ines",mood:"think",text:"(Al borde del escenario, al centro, se ve la concha del apuntador. Una lucecita amarilla adentro.)"}]},
        ],
        talk:[
          {id:"c_fotos", who:"chayo", t:"Las fotos", lines:[
            {who:"chayo",mood:"happy",text:"Elegí las dos importantes. La daga, a las 22:41. Y cuando subió el telón, a las 22:42."},
            {who:"chayo",mood:"serious",evidence:"fotos",text:"Tómalas. Revisé cada una. Dos veces. Bueno, una y media."},
            {who:"ines",mood:"think",text:"(Romío en el suelo, con la cabeza hacia el público. Tuyeta, todavía tendida arriba. Y niebla saliendo del piso.)"},
            {who:"chayo",mood:"worried",flag:"c_fotos",text:"Cuando subió el telón, Estrella se levantó y gritó. Gritó tan fuerte que se me cayó la cámara."}]},
          {id:"c_intermedio", who:"chayo", t:"El intermedio", req:{flags:["c_fotos"]}, lines:[
            {who:"chayo",mood:"think",text:"La entrevisté dos minutos en la sala verde. Era encantadora. Encantador. Ay, me cuesta."},
            {who:"chayo",mood:"worried",text:"Después se fue por el pasillo. Y al rato oí gritar a Fausto Galán. Furioso. No entendí qué."},
            {who:"ines",mood:"think",text:"(Fausto gritando, en el intermedio. ¿A quién?)"}]},
        ],
        present:{chayo:{
          fotos:[{who:"chayo",mood:"smug",text:"Mi obra maestra. Algún día van a estar en un museo. O en un expediente."}],
          default:[{who:"chayo",mood:"think",text:"Mmm... no sé qué tiene eso que ver, Justo."}]}}},

      escenario:{name:"Escenario", req:{ev:["fotos"]}, moves:["platea","concha","salaverde"],
        people:[{who:"eduardo", req:{not:["edu_fue"]},
                 back:[{who:"eduardo",mood:"sweat",text:"¿Otra vez, Valdivia? Mire todo lo que quiera. Pero con las manos atrás."}]},
                {who:"atilio", req:{flags:["edu_fue"]},
                 hello:[{who:"atilio",name:"???",mood:"think",text:"Cuatrocientos gramos de sepulcro de cartón... no. Seiscientos. Con las flores."},
                        {who:"atilio",mood:"surprise",meet:"atilio",text:"¡El abogado! Atilio Trezzo, utilero. Ochenta y cuatro kilos. Me pesé esta mañana."},
                        {who:"ines",mood:"sweat",text:"(No le pregunté.)"}],
                 back:[{who:"atilio",mood:"proud",text:"¿Viene a pesar algo? Traje la balanza."}]}],
        enter:[{who:"eduardo",name:"???",mood:"serious",text:"¡Alto ahí! Escena del crimen. No pasa n..."},
               {who:"eduardo",mood:"shock",text:"¡Valdivia! ¡El de la lucha libre y el de la casona!"},
               {who:"eduardo",mood:"smile",text:"Edu Estuardo. Otra vez juntos. A este paso me va a tener que invitar a su matrimonio."}],
        examine:[
          {id:"sepulcro", t:"El sepulcro", area:[88,88,84,38], lines:[
            {who:"ines",mood:"think",text:"(Un sepulcro de cartón piedra con flores y velas. Arriba durmió Tuyeta todo el último acto.)"}]},
          {id:"marca", t:"La marca de tiza", area:[72,127,112,9], lines:[
            {who:"ines",mood:"think",text:"(La silueta de Romío en tiza, al pie del sepulcro. La cabeza, hacia el público. Los pies, hacia el sepulcro.)"},
            {who:"ines",mood:"think",flag:"vio_marca",text:"(Justo delante de la cabeza, una tapa cuadrada en el piso. Y más allá, al borde, la concha.)"}]},
          {id:"concha1", t:"La concha", area:[112,136,32,16], lines:[
            {who:"ines",mood:"think",text:"(Una concha de madera al borde del escenario, a ras de las tablas. Adentro, una lucecita.)"}]},
          {id:"luces", t:"La luz azul", area:[90,0,80,50], lines:[
            {who:"ines",mood:"think",text:"(Un foco que alumbra el sepulcro y nada más. El resto del escenario queda en penumbra.)"}]},
        ],
        talk:[
          {id:"e_carpeta", who:"eduardo", t:"La carpeta de investigación", lines:[
            {who:"eduardo",mood:"write",text:"Fausto Galán, 38 años. Muerto en su marca, al pie del sepulcro. Delante de trescientas personas."},
            {who:"eduardo",mood:"sweat",text:"¿La autopsia? Atrasada. Los forenses tienen más pega que un gasfíter en invierno."},
            {who:"eduardo",evidence:"paramedico",text:"Tome. El informe del paramédico de turno. Llegó a las 22:45."},
            {who:"eduardo",evidence:"daga",text:"Y la daga de utilería. La que tenía el acusado en la mano."},
            {who:"eduardo",mood:"sweat",text:"Huélala. Menta. No me pregunte por qué el teatro huele a chicle."},
            {who:"ines",mood:"think",flag:"e_carpeta",text:"(¿Leyó el informe que me acaba de pasar? Lo sacó del sobre sin mirarlo.)"}]},
          {id:"e_plano", who:"eduardo", t:"Quién estaba dónde", req:{flags:["e_carpeta"]}, lines:[
            {who:"eduardo",mood:"write",text:"Esto sí lo hice yo. Le pregunté a cada uno dónde estaba a las 22:41. Y lo dibujé."},
            {who:"eduardo",mood:"smile",evidence:"plano",text:"Mi plano. Con regla. El director está al fondo de la sala, los otros en las orillas..."},
            {who:"eduardo",mood:"serious",text:"Y a un brazo de Romío, una sola persona: la que estaba arriba del sepulcro. Fácil."},
            {who:"ines",text:"¿Y la concha? Está a un palmo de su cabeza."},
            {who:"eduardo",mood:"normal",text:"¿El apuntador? Ese caballero no sale de su hoyo ni para ir al baño. Lo dice todo el teatro."},
            {who:"eduardo",mood:"smile",flag:"edu_fue",text:"Me voy a la fiscalía. El utilero quiere hablar con usted. Habla en kilos, le aviso."}]},
          {id:"a_daga", who:"atilio", t:"La daga", lines:[
            {who:"atilio",mood:"proud",pose:"balanza",text:"¡Mi daga! Doscientos diez gramos. Hoja de lata. Cápsula de menta: receta nueva, de esta temporada."},
            {who:"atilio",mood:"proud",text:"Mire. Aprieto la punta contra mi guata... ¡y zas! La hoja se esconde. Sale la sangre."},
            {who:"ines",mood:"shock",anim:"hit",text:"(¡Se la clavó en la guata! ...Y no le pasó nada.)"},
            {who:"atilio",mood:"smug",flag:"a_daga",text:"Ni un rasguño. Con esa daga no se mata ni a un queque. Lo juro por mis ochenta y cuatro kilos."}]},
          {id:"a_noche", who:"atilio", t:"Esa noche", req:{flags:["a_daga"]}, lines:[
            {who:"atilio",mood:"think",text:"Yo, en la pata izquierda. Con la palanca de la niebla. La manguera pasa por debajo del escenario."},
            {who:"atilio",mood:"proud",text:"Sale por el escotillón, delante del sepulcro. Lo dejo entreabierto. Así la niebla corre por el piso."},
            {who:"atilio",mood:"serious",text:"Y si suelto la palanca, se corta. Veinte segundos de apagón, veinte segundos apretando."},
            {who:"ines",mood:"think",flag:"a_noche",text:"(En la foto de Chayo sale niebla de esa rendija. Atilio no soltó la palanca.)"}]},
          {id:"a_despido", who:"atilio", t:"Fausto Galán", req:{flags:["a_daga"]}, lines:[
            {who:"atilio",mood:"angry",text:"Me despidió el lunes. Treinta años de utilero. «El 30 me sobra hasta usted», me dijo."},
            {who:"atilio",mood:"offended",text:"Y no me mire así. Ochenta y cuatro kilos de rabia, sí. Pero de mi pata no me moví."},
            {who:"atilio",mood:"think",text:"A todos nos tenía apodo. A mí, «el Gordo». A Telmo, «la Jirafa». A Pío, «el Ratón»."},
            {who:"ines",text:"¿El Ratón?"},
            {who:"atilio",mood:"smug",text:"Porque vive metido en un hoyo. La concha. Treinta años soplando ahí adentro."}]},
        ],
        present:{
          eduardo:{paramedico:[{who:"eduardo",mood:"think",text:"Lo firmé, lo archivé. ¿Leerlo? Para eso está el fiscal, Valdivia."}],
                   default:[{who:"eduardo",text:"No me muestre cosas. Yo trabajo para la fiscalía. Más o menos."}]},
          atilio:{fotos:[{who:"atilio",mood:"proud",text:"¡Mire la niebla! Pareja, a ras del piso. Arte, abogado. Ochenta y cuatro kilos de arte."}],
                  paramedico:[{who:"atilio",mood:"think",text:"¿Un agujero redondo, de un centímetro? Mi daga es plana. Tres centímetros. Eso no lo hizo mi niña."}],
                  default:[{who:"atilio",mood:"think",text:"Eso no es mío. Lo mío pesa más."}]}}},

      concha:{name:"Concha del apuntador", req:{flags:["edu_fue"]}, moves:["escenario"],
        enter:[{who:"ines",mood:"think",text:"(Para entrar hay que bajar al foso y subir por una escalerilla. Como un submarino.)"}],
        people:[{who:"pio",
           hello:[{who:"pio",name:"???",mood:"whisper",text:"(Susurra) ...¿Sí?"},
                  {who:"ines",text:"Buenos días. Soy el abogado de Estrella Fugaz."},
                  {who:"pio",mood:"shy",meet:"pio",text:"(Susurra) Pío Susurro. Apuntador. Más bajito, por favor. Hay eco."},
                  {who:"ines",mood:"sweat",text:"(No hay nadie más en todo el teatro.)"}],
           back:[{who:"pio",mood:"whisper",text:"(Susurra) Shh. Volvió."}]}],
        examine:[
          {id:"abertura", t:"La abertura", area:[30,20,200,70], lines:[
            {who:"ines",mood:"think",text:"(La abertura queda a ras de las tablas. Desde aquí, la marca de tiza de Romío está a un palmo.)"}]},
          {id:"lampara", t:"La lamparita", area:[30,90,60,60], lines:[
            {who:"ines",mood:"think",text:"(Una lamparita de bronce, con una perilla gastada de tanto usarla.)"}]},
          {id:"atril", t:"El atril", area:[90,110,120,60], lines:[
            {who:"ines",mood:"think",text:"(Un atril con el libreto, un lápiz mordido y un ovillo de hilo encerado.)"}]},
        ],
        talk:[
          {id:"pi_cuaderno", who:"pio", t:"Su trabajo", lines:[
            {who:"pio",mood:"write",text:"(Susurra) Si a alguien se le olvida el texto, se lo soplo. Y lo anoto. Todo. Desde 1990."},
            {who:"pio",mood:"write",text:"(Susurra) Una hoja por función. La coso yo mismo, con hilo encerado. Para que no se pierda ninguna."},
            {who:"pio",mood:"smile",evidence:"cuaderno",text:"(Susurra) Tome. El de esta temporada. Para que vea: Tuyeta no se equivocó en ningún verso."},
            {who:"ines",mood:"think",flag:"pi_cuaderno",text:"(Hojas cosidas a mano. Letra chiquitita, a lápiz. Cada función, minuto a minuto.)"}]},
          {id:"pi_noche", who:"pio", t:"El último acto", req:{flags:["pi_cuaderno"]}, lines:[
            {who:"pio",mood:"whisper",text:"(Susurra) Romío cayó en su marca. Con la cabeza aquí. A un palmo de mí. Como en cada ensayo."},
            {who:"pio",mood:"down",text:"(Susurra) Cayó el telón. Oscuro. No vi nada. Pero oí. Las tablas crujen. Nadie las pisó."},
            {who:"pio",mood:"fear",flag:"pi_noche",text:"(Susurra) Solo estaba Tuyeta. Arriba. ...No me haga decir más, por favor."},
            {who:"ines",mood:"think",text:"(Aprieta el lápiz como si fuera a quebrarlo.)"}]},
        ],
        present:{pio:{
          cuaderno:[{who:"pio",mood:"shy",text:"(Susurra) Cuídemelo. Sin él no sé quién soy."}],
          daga:[{who:"pio",mood:"fear",text:"(Susurra) No. No me muestre eso. Por favor."}],
          default:[{who:"pio",mood:"fear",text:"(Susurra) No sé. No sé. No me pregunte a mí."}]}}},

      salaverde:{name:"Sala verde", req:{flags:["edu_fue"]}, moves:["escenario","comisaria"],
        people:[{who:"rosa",
           hello:[{who:"rosa",mood:"smile",text:"¡Mijito! ¡Usted es el abogado de Estrella! Siéntese, siéntese. ¿Queque?"},
                  {who:"rosa",mood:"laugh",meet:"rosa",text:"Rosa Espina. La nodriza. Cuarenta años de nodriza en este teatro. Ya amamanté a medio Valparaíso."},
                  {who:"ines",mood:"sweat",text:"(...De mentira, espero.)"}],
           back:[{who:"rosa",mood:"smile",text:"¿Otro pedacito? Usted está muy flaco, mijito."}]}],
        examine:[
          {id:"queque", t:"El queque", area:[100,110,90,40], lines:[
            {who:"ines",mood:"think",text:"(Un queque con manjar, cortado en trozos perfectos. Falta media fuente.)"}]},
          {id:"parlante", t:"El parlante", area:[200,20,50,50], lines:[
            {who:"ines",mood:"think",text:"(El parlante por donde el director llama a escena. Tiene un chicle pegado. Menta.)"}]},
        ],
        talk:[
          {id:"r_noche", who:"rosa", t:"Esa noche", lines:[
            {who:"rosa",mood:"smile",text:"En el último acto la nodriza no sale. Pero yo me quedo en la pata derecha. Para la reverencia."},
            {who:"rosa",mood:"down",flag:"r_noche",text:"Cuando subió el telón, grité. Y bajé corriendo a socorrerlo. Bueno, «corriendo». Estas rodillas ya no me dan."},
            {who:"rosa",mood:"serious",text:"Fui enfermera, mijito, antes del teatro. Le busqué el pulso. No había nada que hacer."},
            {who:"ines",mood:"think",text:"(La pata derecha. Eso dice el plano de Estuardo.)"}]},
          {id:"r_teatro", who:"rosa", t:"La venta", req:{flags:["r_noche"]}, lines:[
            {who:"rosa",mood:"down",text:"El 30 nos echan a todos. A mí me quería jubilar. «Vieja, ya está bueno», me dijo."},
            {who:"rosa",mood:"firm",text:"Cuarenta años, mijito. Aquí me casé. Aquí enviudé. Aquí voy a morirme, si me dejan."},
            {who:"ines",mood:"think",text:"(Lo dijo sonriendo. Pero cortó el queque con fuerza.)"}]},
          {id:"r_pio", who:"rosa", t:"Los compañeros", req:{flags:["r_noche"]}, lines:[
            {who:"rosa",mood:"laugh",text:"¿Telmo? Un genio. Insoportable, pero genio. ¿Atilio? Pesa hasta el aire. Lo quiero mucho."},
            {who:"rosa",mood:"smile",text:"¿Pío? Ay, Pío. Es como un gatito. Siempre está en el teatro. Siempre. Llega antes que todos."},
            {who:"rosa",mood:"sad",text:"Y se va después que todos. ...Si es que se va."},
            {who:"ines",mood:"think",text:"(«Si es que se va».)"}]},
        ],
        present:{rosa:{
          cuaderno:[{who:"rosa",mood:"smile",text:"¡El cuaderno de Pío! Ese hombre anota hasta los estornudos."}],
          carta:[{who:"rosa",mood:"angry",text:"Guarde eso, mijito. Me sube la presión de solo verlo."}],
          default:[{who:"rosa",mood:"smile",text:"Ay, yo de esas cosas no entiendo."}]}}},

      comisaria:{name:"Fiscalía", req:{flags:["a_daga"]}, moves:["salaverde","locutorio"],
        people:[{who:"fiscal",
           hello:[{who:"fiscal",pose:"cafe",text:"Valdivia. *sorbo* Me preguntaba cuándo vendría a pedirme algo."},
                  {who:"ines",text:"Vengo a preguntar, no a pedir."},
                  {who:"fiscal",pose:"bigote",text:"Lo mismo, con otra corbata."}],
           back:[{who:"fiscal",pose:"cafe",text:"*sorbo* ¿Más preguntas? Tengo café para todas."}]}],
        talk:[
          {id:"f_caso", who:"fiscal", t:"El caso", lines:[
            {who:"fiscal",pose:"cafe",text:"Trescientos testigos vieron la daga. Su cliente dijo «lo maté» a dos carabineros. Llorando."},
            {who:"ines",text:"La daga no corta. Lo demostró el utilero."},
            {who:"fiscal",pose:"bigote",text:"Entonces mañana sabremos con qué cortó. Yo no necesito la daga, Valdivia. Necesito un motivo."},
            {who:"fiscal",pose:"point",flag:"habla_penna",text:"Y lo tengo. Fausto Galán despidió a su cliente en el intermedio. A gritos. Lo oyó medio pasillo."},
            {who:"ines",mood:"shock",anim:"hit",text:"(¡¿Despedida?! Estrella no me dijo nada.)"}]},
        ],
        present:{fiscal:{
          plano:[{who:"fiscal",pose:"cafe",text:"El plano de Estuardo. Con regla. Es lo único que ha hecho con regla en su vida."}],
          default:[{who:"fiscal",pose:"cafe",text:"*sorbo* Interesante. Para usted."}]}}},
    }},

  /* ===================== DÍA 3 ===================== */
  // Meta (la fija el Día 2): ¿quién estaba bajo el escenario, a la altura de la cabeza de Romío? Y el arma.
  // Cada lugar abre una sospecha: Atilio (foso, despedido), Rosa (dejó su pata, papeles quemados), Telmo (motivo, cabina).
  // Las piezas de Pío están a la vista pero disfrazadas: escalerilla, punzón perdido, lámpara, cajas mojadas, «el Ratón».
  dia3: {
    start:"escenario", music:"investigacion", fecha:"15 de junio", hora:9*60+50, paso:25,
    done:{ev:["catre","punzon","direccion","agenda","contrato"], flags:["a_escotillon","vio_escalerilla","pi_punzon","s_despido","vio_cajas"]},
    hints:{
      a_escotillon:"(La tapa cuadrada delante de la marca de Romío. Atilio sabe para qué sirve.)",
      catre:"(Estuardo está registrando el foso. Bajo el escenario, justo donde apunta la autopsia.)",
      punzon:"(Si el arma no salió del teatro, alguien la escondió abajo. Hay que revisar el foso entero.)",
      vio_escalerilla:"(En el foso hay más de una forma de subir. Debería mirar con calma.)",
      direccion:"(Telmo lo anota todo en su cuaderno de dirección. Hasta los gritos.)",
      agenda:"(Nadie ha revisado el camarín de Fausto. Ahí empezó su última noche.)",
      contrato:"(El camarín de la nodriza. Algo se quemó ahí hace poco.)",
      vio_cajas:"(En el camarín de la nodriza hay un rincón tapado. No lo miré bien.)",
      pi_punzon:"(El apuntador cose sus cuadernos a mano. ¿Con qué?)",
      s_despido:"(Estrella no me contó que la despidieron. Tengo que oírlo de ella.)"},
    end:[{cmd:"negro", ms:900, pos:"negro"},
         {who:"ines",pos:"negro",mood:"think",text:"(Un punzón con sangre, escondido en un catre del foso. Alguien vive bajo ese escenario.)"},
         {who:"ines",pos:"negro",mood:"think",text:"(Estuardo dice que es Atilio. Telmo anotó que la nodriza dejó su pata. Y alguien quemó papeles.)"},
         {who:"ines",pos:"negro",mood:"think",text:"(Y una lamparita que se apagó por primera vez en treinta años.)"},
         {who:"ines",pos:"negro",mood:"serious",text:"(Mañana Penna va a pedir un nombre. Y uno solo.)"}],
    places:{
      escenario:{name:"Escenario", moves:["foso"],
        enter:[{who:"ines",mood:"think",text:"(Sin niebla y sin luz azul, el escenario es un piso de tablas viejas que cruje a cada paso.)"},
               {who:"ines",mood:"serious",text:"(La autopsia lo dijo: el golpe vino desde la cabeza, a ras del piso. Hoy tengo que saber desde dónde.)"}],
        people:[{who:"atilio",
           hello:[{who:"atilio",mood:"think",text:"Ochenta y cuatro kilos de utilero esperándolo, abogado. ¿Bajamos? El investigador está abajo desde las siete."}],
           back:[{who:"atilio",mood:"proud",text:"Sigo aquí. Pesando el silencio. Liviano, hoy."}]}],
        examine:[
          {id:"tapa", t:"La tapa del piso", area:[96,122,64,14], lines:[
            {who:"ines",mood:"think",text:"(Una tapa cuadrada, delante de la marca de la cabeza de Romío. Entreabierta: por la rendija asoma una manguera.)"},
            {who:"ines",mood:"think",text:"(Si alguien subió desde abajo... por aquí quedaba a un palmo del cuello.)"}]},
          {id:"concha3", t:"La concha", area:[112,138,32,16], lines:[
            {who:"ines",mood:"think",text:"(La concha está al borde. La lucecita está encendida otra vez. Alguien hay adentro.)"}]},
          {id:"tablas", t:"Las tablas", area:[0,140,100,20], lines:[
            {who:"ines",mood:"sweat",text:"(Doy un paso: ¡CRAAAC! Pío tenía razón. Aquí nadie camina sin que se sepa.)"}]},
        ],
        talk:[
          {id:"a_escotillon", who:"atilio", t:"La tapa del piso", lines:[
            {who:"atilio",mood:"proud",text:"El escotillón del fantasma de «Hamlet». Lo hice yo, en el 87. Por ahí sale mi niebla."},
            {who:"atilio",mood:"think",text:"La manguera sube del foso y lo deja entreabierto. Una rendija. Ni un gato pasa."},
            {who:"ines",text:"¿Y si alguien lo empuja desde abajo?"},
            {who:"atilio",mood:"offended",flag:"a_escotillon",text:"¿Empujar mi escotillón? Pregúntele al investigador. Está abajo, oliendo mi foso."}]},
          {id:"a_foso", who:"atilio", t:"El foso", req:{flags:["a_escotillon"]}, lines:[
            {who:"atilio",mood:"proud",text:"El foso es mío. Mis poleas, mi máquina de niebla, mis trastos. Treinta años."},
            {who:"atilio",mood:"think",text:"Aunque últimamente... me desaparece el pan. Y alguien me ordena los tornillos."},
            {who:"ines",mood:"think",text:"(¿Alguien ordena los tornillos de Atilio?)"}]},
        ],
        present:{atilio:{
          punzon:[{who:"atilio",mood:"smell",text:"*snif* Sangre. Y cera. Hilo encerado. Eso no es de utilería: es de encuadernar."},
                  {who:"ines",mood:"think",text:"(De encuadernar...)"}],
          catre:[{who:"atilio",mood:"offended",text:"¿Un catre de setenta kilos? Yo me siento ahí y llego al suelo antes que la frazada."}],
          default:[{who:"atilio",mood:"think",text:"Eso no es mío. Lo mío pesa más."}]}}},

      foso:{name:"Foso bajo el escenario", req:{flags:["a_escotillon"]}, moves:["escenario","concha","archivo","camarinfausto"],
        people:[{who:"eduardo",
           hello:[{who:"eduardo",mood:"sweat",text:"¡Valdivia! Aquí abajo no llega ni el wifi. Desde las siete que busco."},
                  {who:"eduardo",mood:"serious",text:"La jueza me pidió un arma y un nombre. Esta vez lo reviso todo. Hasta las etiquetas."}],
           back:[{who:"eduardo",mood:"write",text:"Sigo anotando. Y leyendo lo que anoto. Es un método nuevo."}]}],
        enter:[{who:"ines",mood:"think",text:"(Poleas, cuerdas, la máquina de niebla. Y arriba, la tapa del escotillón dejando pasar una raya de luz.)"}],
        examine:[
          {id:"catre", t:"El rincón oscuro", area:[176,120,80,72], lines:[
            {who:"ines",mood:"think",evidence:"catre",text:"(Un catre plegable, con frazada, una radio a pilas y un termo. Tibio. Alguien duerme aquí.)"},
            {who:"eduardo",mood:"write",flag:"vio_catre",text:"¡Lo vi primero! Bueno, lo vio usted. Pero yo lo anoto."}]},
          {id:"colchon", t:"El colchón", area:[176,150,80,42], req:{flags:["vio_catre"]}, lines:[
            {who:"ines",mood:"think",text:"(El colchón tiene una costura abierta. Algo duro adentro...)"},
            {who:"ines",mood:"shock",evidence:"punzon",text:"(¡Un punzón! Punta redonda, un centímetro. Con sangre seca.)"},
            {who:"eduardo",mood:"shock",anim:"hit",text:"¡El arma! ¡Redonda, de un centímetro! ¡Como dice la autopsia! ¡La que leí! ¡Dos veces!"},
            {who:"eduardo",mood:"smile",flag:"vio_punzon",text:"Lo embolso yo. Eso sí lo sé hacer. Al laboratorio, hoy mismo."}]},
          {id:"escotillon_abajo", t:"El escotillón", area:[116,0,64,44], lines:[
            {who:"ines",mood:"think",text:"(Visto desde abajo: la tapa, la manguera de la niebla, una escalera de mano apoyada. Llega justo debajo.)"}]},
          {id:"escalerilla", t:"La pared izquierda", area:[0,40,60,140], req:{flags:["vio_catre"]}, lines:[
            {who:"ines",mood:"think",text:"(Una escalerilla angosta, de fierro, sube hacia una tapa chica con luz amarilla.)"},
            {who:"ines",mood:"think",flag:"vio_escalerilla",text:"(Es la entrada de la concha. Por aquí entra el apuntador. Desde el foso.)"}]},
        ],
        talk:[
          {id:"e_teoria", who:"eduardo", t:"¿Quién duerme aquí?", req:{flags:["vio_catre"]}, lines:[
            {who:"eduardo",mood:"serious",text:"Fácil. ¿De quién es el foso? Del utilero. ¿A quién despidieron el lunes? Al utilero."},
            {who:"eduardo",mood:"smile",text:"Un hombre sin trabajo y sin plata se queda a dormir donde puede. Y el 30 lo echaban de aquí también."},
            {who:"ines",text:"¿Y cómo subió hasta el cuello de Romío?"},
            {who:"eduardo",mood:"write",flag:"e_teoria",text:"Por el escotillón, pues. Lo tiene justo encima. Mañana lo cuento en el juicio. Con regla."}]},
          {id:"e_noche", who:"eduardo", t:"La noche del crimen", req:{flags:["e_teoria"]}, lines:[
            {who:"eduardo",mood:"write",text:"Llegué a las 22:50. Revisé el escenario entero. Ni un arma. Hice mi informe. Cinco páginas."},
            {who:"ines",text:"¿Lo leyó?"},
            {who:"eduardo",mood:"sweat",wait:400,text:"...Lo escribí. Que es casi lo mismo."}]},
        ],
        present:{eduardo:{
          paramedico:[{who:"eduardo",mood:"sweat",text:"Ya lo leí, Valdivia. Ya me lo sé. No me lo muestre más, que me da vergüenza."}],
          plano:[{who:"eduardo",mood:"smile",text:"Mi plano. Ahora le voy a agregar el catre. Con regla."}],
          default:[{who:"eduardo",mood:"think",text:"Mmm. Lo anoto. Por si acaso."}]}}},

      concha:{name:"Concha del apuntador", req:{flags:["vio_escalerilla"]}, moves:["foso"],
        enter:[{who:"ines",mood:"think",text:"(Subo por la escalerilla. Cuatro peldaños. Desde el foso hasta la concha, menos de diez segundos.)"}],
        people:[{who:"pio",
           hello:[{who:"pio",mood:"shy",text:"(Susurra) ...Ah. Usted. Subió por la escalerilla. Nadie sube por ahí."}],
           back:[{who:"pio",mood:"whisper",text:"(Susurra) Shh."}]}],
        examine:[
          {id:"hoja", t:"La hoja nueva", area:[90,110,120,60], lines:[
            {who:"ines",mood:"think",text:"(Pío cose la hoja de hoy en el cuaderno. Hace los agujeros con un clavo. Le quedan chuecos.)"},
            {who:"ines",mood:"think",flag:"vio_hoja",text:"(Las hojas de antes tienen agujeros redondos y parejos. Esta no.)"}]},
          {id:"lampara3", t:"La lamparita", area:[30,90,60,60], lines:[
            {who:"ines",mood:"think",text:"(Giro la perilla. Se apaga. La giro otra vez. Se enciende. Funciona perfecto.)"}]},
          {id:"abertura3", t:"La abertura", area:[30,20,200,70], lines:[
            {who:"ines",mood:"think",text:"(A ras de las tablas. Estiro el brazo: llego a la marca de tiza. Sin salir de aquí.)"},
            {who:"ines",mood:"sweat",text:"(...Igual que a la tapa del escotillón, que está al lado.)"}]},
        ],
        talk:[
          {id:"pi_punzon", who:"pio", t:"La costura", lines:[
            {who:"pio",mood:"write",text:"(Susurra) Cada hoja la coso antes de que suba el telón. Así la función queda guardada aunque se caiga el teatro."},
            {who:"ines",text:"¿Y por qué con un clavo?"},
            {who:"pio",mood:"sweat",wait:400,text:"(Susurra) ...Se me perdió el punzón. Hace una semana. Treinta años con él."},
            {who:"ines",mood:"think",flag:"pi_punzon",text:"(Un punzón. Perdido hace una semana.)"}]},
          {id:"pi_foso", who:"pio", t:"El foso", req:{flags:["pi_punzon"]}, lines:[
            {who:"pio",mood:"fear",text:"(Susurra) El foso es de Atilio. Yo solo paso por la escalerilla. Para llegar aquí."},
            {who:"ines",text:"Hay un catre ahí abajo."},
            {who:"pio",mood:"whisper",wait:500,text:"(Susurra) ...Habrá frío, en la noche. Pobre el que duerma ahí."}]},
        ],
        present:{pio:{
          punzon:[{who:"pio",mood:"fear",wait:500,text:"(Susurra) ...No. No me muestre sangre. Me mareo."},
                  {who:"ines",mood:"think",text:"(No preguntó qué era. Ni de dónde salió.)"}],
          catre:[{who:"pio",mood:"sweat",text:"(Susurra) No sé de quién es. Yo no bajo de noche. Me da miedo el foso."}],
          direccion:[{who:"pio",mood:"shy",text:"(Susurra) El cuaderno de don Telmo. Él anota arte. Yo anoto rayitas."}],
          default:[{who:"pio",mood:"fear",text:"(Susurra) No sé. No me pregunte a mí."}]}}},

      archivo:{name:"Archivo del director", req:{ev:["punzon"]}, moves:["foso","camarinrosa"],
        people:[{who:"telmo",
           hello:[{who:"telmo",mood:"read",text:"[El director revisa cajas. No levanta la vista.]"},
                  {who:"telmo",mood:"solemn",text:"Abogado. Cuarenta años de teatro caben en estas cajas. Y sobra espacio."}],
           back:[{who:"telmo",mood:"solemn",text:"[Sale el polvo. Entra el abogado.]"}]}],
        examine:[
          {id:"mascaras", t:"Las máscaras", area:[140,20,70,70], lines:[
            {who:"ines",mood:"think",text:"(Máscaras de todas las obras. Una dice «Hamlet, 1987». Al lado, la foto de un fantasma subiendo del piso.)"}]},
          {id:"escritorio", t:"El escritorio", area:[0,130,120,62], lines:[
            {who:"ines",mood:"think",flag:"vio_escritorio",text:"(Un cuaderno grueso, de tapas moradas, abierto en el 12 de junio. Letra enorme. Signos de exclamación.)"}]},
        ],
        talk:[
          {id:"t_cuaderno", who:"telmo", t:"El cuaderno morado", req:{flags:["vio_escritorio"]}, lines:[
            {who:"telmo",mood:"proud",text:"[Lo acaricia] El cuaderno de dirección. Cuarenta años, uno por temporada."},
            {who:"telmo",mood:"read",text:"Entradas, salidas, gritos, queques. Lo que el teatro olvida, yo lo tengo."},
            {who:"telmo",mood:"solemn",evidence:"direccion",text:"[Arranca una copia del 12 de junio] Tome. Si sirve para la justicia, que sirva."},
            {who:"ines",mood:"think",flag:"t_cuaderno",text:"(«22:39 La nodriza deja la pata derecha». «22:41 ¡Por fin hasta la concha a oscuras!»)"}]},
          {id:"t_cabina", who:"telmo", t:"La cabina", req:{flags:["t_cuaderno"]}, lines:[
            {who:"ines",text:"Usted también perdía el teatro. ¿Dónde estaba a las 22:41?"},
            {who:"telmo",mood:"drama",text:"[Ofendido, pero halagado] ¡En la cabina! Al fondo de la sala. Con trescientas nucas entre el escenario y yo."},
            {who:"telmo",mood:"proud",text:"Y la consola no se maneja sola. Si yo salgo, no sube el telón. Y subió. [Pausa] Puntual."},
            {who:"ines",mood:"think",text:"(Veinte metros y una sala llena. Telmo no pudo llegar a esa marca.)"}]},
          {id:"t_concha", who:"telmo", t:"«¡Por fin hasta la concha a oscuras!»", req:{flags:["t_cuaderno"]}, lines:[
            {who:"telmo",mood:"angry",text:"¡Treinta años pidiéndole a Pío que apague esa lamparita en el apagón! ¡Treinta!"},
            {who:"telmo",mood:"drama",text:"«Es para el libreto, don Telmo». [Imita el susurro.] Y esa noche, por fin. Oscuridad perfecta."},
            {who:"telmo",mood:"solemn",text:"Fue la mejor función de mi vida. [Pausa] Y la última. Qué cosa."}]},
        ],
        present:{telmo:{
          punzon:[{who:"telmo",mood:"shock",text:"[Retrocede un paso] Eso no es utilería. Eso es... [Se tapa la boca con la bufanda.]"}],
          catre:[{who:"telmo",mood:"think",text:"¿Alguien vive en mi foso? [Pausa larga] En cuarenta años, uno ve de todo. Eso no lo vi."}],
          default:[{who:"telmo",mood:"read",text:"[Lo mira por encima de los anteojos. No dice nada.]"}]}}},

      camarinfausto:{name:"Camarín de Fausto Galán", req:{ev:["punzon"]}, moves:["foso"],
        enter:[{who:"ines",mood:"think",text:"(Espejo con ampolletas. Fotos pegadas en el marco. Todas de Fausto.)"}],
        examine:[
          {id:"agenda", t:"La mesita", area:[210,90,46,40], lines:[
            {who:"ines",mood:"think",evidence:"agenda",text:"(Una agenda de cuero. El 12 de junio: «8:00 Despejar el foso. Todo a la basura».)"},
            {who:"ines",mood:"think",text:"(Y debajo: «Si el Ratón vuelve: carabineros».)"}]},
          {id:"tocador", t:"El tocador", area:[64,80,136,30], lines:[
            {who:"ines",mood:"think",text:"(Una carpeta con una etiqueta: «Contrato — original». Está vacía.)"},
            {who:"ines",mood:"think",flag:"vio_carpeta",text:"(Alguien se llevó el contrato de la venta. Después del 12, o esa misma noche.)"}]},
          {id:"espejo", t:"Las fotos del espejo", area:[64,0,136,80], lines:[
            {who:"ines",mood:"think",text:"(Fausto sonriendo. Fausto de terno. Fausto en la playa. Ni una sola foto del elenco.)"}]},
        ]},

      camarinrosa:{name:"Camarín de Rosa Espina", req:{ev:["direccion"]}, moves:["archivo","locutorio"],
        people:[{who:"rosa",
           hello:[{who:"rosa",mood:"smile",text:"¡Mijito! Pase. Estoy terminando un vestido para Estrella. Para cuando salga."},
                  {who:null,text:"(Cose rápido, sin mirar la aguja. Huele a humo.)"}],
           back:[{who:"rosa",mood:"smile",text:"Siéntese. El té ya está."}]}],
        examine:[
          {id:"brasero", t:"El brasero", area:[150,120,50,50], lines:[
            {who:"ines",mood:"think",evidence:"contrato",text:"(En el brasero, papeles quemados. Se lee «Estacionamientos del Puer...». Y una firma a medias.)"},
            {who:"rosa",mood:"smile",flag:"vio_brasero",text:"Papeles viejos, mijito. Cartas de mi difunto. Una a veces quema lo que no quiere releer."}]},
          {id:"rincon", t:"El rincón", area:[200,110,56,80], lines:[
            {who:"ines",mood:"think",text:"(Tres cajas de cartón, hinchadas de agua, tapadas con un chal. Huelen a basura y a lápiz.)"},
            {who:"rosa",mood:"serious",flag:"vio_cajas",text:"Eso no se toca. Son de una amiga. Se las estoy secando."}]},
          {id:"maniqui", t:"El maniquí", area:[30,40,80,110], lines:[
            {who:"ines",mood:"think",text:"(El vestido de la nodriza. Y al lado, uno de volantes a medio hacer. Del porte de Estrella.)"}]},
        ],
        talk:[
          {id:"r_pata", who:"rosa", t:"La pata derecha", lines:[
            {who:"ines",text:"El director anotó que usted dejó la pata derecha a las 22:39."},
            {who:"rosa",mood:"laugh",text:"¡Telmo! Ese hombre anota hasta lo que sueña. Yo estaba en mi pata, mijito. Toda la función."},
            {who:"rosa",mood:"firm",flag:"r_pata",text:"Pregúntele a quien quiera. A mi edad una no anda paseándose a oscuras."},
            {who:"ines",mood:"think",text:"(No dejó de coser. Pero se pinchó un dedo.)"}]},
          {id:"r_cajas", who:"rosa", t:"Las cajas", req:{flags:["vio_cajas"]}, lines:[
            {who:"rosa",mood:"down",wait:500,text:"..."},
            {who:"rosa",mood:"smile",text:"Hay cosas que una no cuenta, mijito. Ni a los abogados buenos mozos."},
            {who:"ines",mood:"think",text:"(Cajas mojadas que huelen a basura y a lápiz. ¿De qué amiga?)"}]},
        ],
        present:{rosa:{
          contrato:[{who:"rosa",mood:"firm",text:"Cartas de mi difunto, le dije. Era un hombre de negocios."},
                    {who:"ines",mood:"think",text:"(¿Un marido que firmaba «...usto Gal...»?)"}],
          agenda:[{who:"rosa",mood:"down",text:"«Todo a la basura». Así era él. Así nos trataba a todos."}],
          punzon:[{who:"rosa",mood:"shock",text:"¡Jesús! [p]...Eso no es de costura, mijito. Eso es de otra cosa."}],
          catre:[{who:"rosa",mood:"sad",wait:400,text:"...Pobrecito el que duerma ahí. Hace un frío en ese foso."}],
          default:[{who:"rosa",mood:"smile",text:"Ay, yo de esas cosas no entiendo."}]}}},

      locutorio:{name:"Centro de detención — locutorio", req:{flags:["r_pata"]}, music:"detencion", moves:["camarinrosa"],
        people:[{who:"estrella",
           hello:[{who:"estrella",mood:"smile",text:"Abogado. Estrella durmió por primera vez. Usted dijo que la daga no cortaba."},
                  {who:"estrella",mood:"down",text:"Pero entonces alguien sí cortó. Y Estrella estaba ahí. Arriba. Sin ver nada."}],
           back:[{who:"estrella",mood:"down",text:"Estrella sigue aquí. ¿Adónde se iría?"}]}],
        talk:[
          {id:"s_despido", who:"estrella", t:"El despido", lines:[
            {who:"ines",text:"Penna dice que Fausto te despidió en el intermedio. ¿Por qué no me lo dijiste?"},
            {who:"estrella",mood:"down",wait:400,text:"..."},
            {who:"estrella",mood:"cry",text:"«Después de hoy, Tuyeta con nuez, se acabó.» Eso dijo. Delante de todos."},
            {who:"estrella",mood:"cry",flag:"s_despido",text:"Estrella no se lo contó porque sonaba a motivo. Y lo es. Estrella lo odió diez minutos enteros."},
            {who:"ines",mood:"serious",text:"La próxima vez, cuéntamelo antes que Penna. Odiar diez minutos no es matar."}]},
          {id:"s_oscuro", who:"estrella", t:"El apagón", req:{flags:["s_despido"]}, lines:[
            {who:"estrella",mood:"think",text:"En lo oscuro, Romío habló. Bajito. No a Estrella. Estrella estaba muerta: Tuyeta no escucha."},
            {who:"ines",text:"¿Qué dijo?"},
            {who:"estrella",mood:"worried",flag:"s_oscuro",text:"No sé. Estrella no puso atención. Era Fausto: siempre hablaba. Hasta muerto."},
            {who:"ines",mood:"think",text:"(Fausto habló en el apagón. ¿A quién, si nadie se acercó?)"}]},
        ],
        present:{estrella:{
          punzon:[{who:"estrella",mood:"fear",text:"¿Con eso...? Estrella tiene uno parecido para el pelo. No. El de Estrella es de plástico."}],
          direccion:[{who:"estrella",mood:"sad",text:"«Despide a alguien. Otra vez». Telmo lo anotó como quien anota la lluvia."}],
          default:[{who:"estrella",mood:"down",text:"Estrella no sabe nada de eso, abogado."}]}}},
    }},
};

/* ---------- CONTRAINTERROGATORIOS ---------- */
const CROSS = {
  /* ===== Día 2 ===== */
  /* e1 — Estuardo cuenta la versión de la fiscalía: la daga mató. Cae con el informe que él mismo le pasó a Justo. */
  e1: {who:"eduardo", title:"La daga de Tuyeta", music:"interrogatorio",
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) Justo. Estuardo te pasó un informe. ¿Dónde dice que está la herida?"}],
    statements:[
      {id:"a", mood:"smile", text:"Mire, Valdivia, esto es fácil. 22:41. Trescientas personas ven a Tuyeta clavarle la daga a Romío.",
       press:[{who:"ines",text:"¿Usted estaba en la función?"},{who:"eduardo",mood:"write",text:"No. Pero tengo trescientos testigos y un programa. Me sobra."}]},
      {id:"b", mood:"serious", text:"La daga estaba trucada. Alguien le dejó la hoja fija. Por eso entró.", contra:"daga", sigue:true,
       press:[{who:"ines",text:"¿Lo comprobó?"},{who:"eduardo",mood:"sweat",text:"No hacía falta. El hombre está muerto. Eso se comprueba solo."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Esa daga no tiene nada de trucado, investigador!"},
        {who:"ines",pose:"papel",show:"daga",text:"La hoja se esconde en el mango y revienta la cápsula. El utilero se la clavó en la guata delante de mí."},
        {who:"atilio",voz:true,name:"Atilio",text:"¡Ni un rasguño! ¡Ochenta y cuatro kilos intactos!"},
        {who:"eduardo",mood:"sweat",text:"B-bueno... entonces se trabó una sola vez. Justo esa. Pero igual le entró."}]},
      {id:"c", mood:"smile", text:"Le entró en el pecho. Ahí está la mancha roja, en todas las fotos. Más claro, echarle agua.",
       contra:"paramedico",
       press:[{who:"ines",text:"¿En el pecho? ¿Está seguro?"},{who:"eduardo",mood:"smile",text:"Segurísimo. Una mancha así de grande. Yo la vi. Y la anoté."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Lea su propio informe, investigador!"},
        {who:"ines",pose:"papel",show:"paramedico",text:"La mancha del pecho huele a menta: es la cápsula. La herida está en el [r]cuello[/r]."},
        {who:"ines",pose:"point",text:"Y es un agujero redondo, de un centímetro. Esa daga es plana. ¡Tres centímetros!"},
        {who:"eduardo",mood:"shock",anim:"hit",text:"¡¿E-en el cuello?! [p]Yo... leí la primera hoja."},
        {who:"fiscal",pos:"fiscalia",pose:"cafe",text:"*sorbo*... [p]*glup*."},
        {who:"jueza",mood:"serious",text:"Queda claro. Esa daga no hizo esa herida."}]},
      {id:"d", mood:"normal", text:"Cae el telón, sube, y Romío no se levanta. El acusado dijo «lo maté». Caso cerrado.",
       press:[{who:"ines",text:"Lo dijo llorando, convencido de que la daga había fallado."},{who:"eduardo",mood:"write",text:"Llorando o no, lo anoté. Con letra clarita."}]},
    ]},

  /* p1 — Pío, testigo estrella de Penna. Dice la verdad sobre las tablas (nadie caminó). Cuando lo presionan, «supone»
     que Tuyeta bajó. La foto de Chayo lo desmiente. (Nadie sospecha de él: es el que «nunca se mueve».) */
  p1: {who:"pio", title:"A un palmo de Romío", music:"interrogatorio",
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) «Nadie pisó las tablas». Justo... ¿nadie es nadie? Pregúntale."}],
    statements:[
      {id:"a", mood:"whisper", text:"(Susurra) Desde la concha veo el escenario a ras de las tablas. Los pies de todos.",
       press:[{who:"ines",text:"¿Cuántos años lleva ahí?"},{who:"pio",mood:"shy",text:"(Susurra) Treinta y cinco. Desde que tenía la voz para algo más que soplar."}]},
      {id:"b", mood:"whisper", text:"(Susurra) 22:41. La daga. Romío cayó en su marca. La cabeza, a un palmo de mi concha.",
       press:[{who:"ines",text:"¿Siempre cae ahí?"},{who:"pio",mood:"whisper",text:"(Susurra) Cien ensayos. Cien veces. Don Telmo lo marcó con tiza."}]},
      {id:"c", mood:"down", text:"(Susurra) Cayó el telón. Oscuro total. No vi nada.",
       press:[{who:"ines",text:"¿Nada? ¿Y su lamparita?"},{who:"pio",mood:"sweat",text:"(Susurra) ...La lamparita alumbra el libreto. No el escenario."}]},
      {id:"d", mood:"serious", text:"(Susurra) Pero oí. Las tablas de ese escenario crujen como puerta vieja. Nadie las pisó.", adds:"e",
       press:[{who:"ines",text:"¿Nadie? ¿Ni siquiera Tuyeta?"},
              {who:"pio",mood:"sweat",wait:400,text:"(Susurra) ..."},
              {who:"pio",mood:"fear",text:"(Susurra) Tuyeta... tuvo que bajar. ¿Quién más? Bajó despacito. Para que no crujiera."},
              {who:"fiscal",pos:"fiscalia",pose:"point",text:"¡Que se agregue al testimonio!"}]},
      {id:"e", hidden:true, mood:"fear", text:"(Susurra) Tuyeta bajó del sepulcro en lo oscuro. Despacito. Y volvió a subir.", contra:"fotos",
       press:[{who:"ines",text:"¿La oyó bajar?"},{who:"pio",mood:"sweat",text:"(Susurra) No. Por eso digo: despacito."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Usted no la oyó bajar porque no bajó!"},
        {who:"ines",pose:"papel",show:"fotos",text:"La foto de las 22:42, cuando sube el telón. Tuyeta sigue tendida sobre el sepulcro. Igual que antes."},
        {who:"ines",pose:"point",text:"Bajar y volver a subir con ese vestido, en veinte segundos, sin que cruja una tabla. ¡Imposible!"},
        {who:"pio",mood:"shock",anim:"hit",text:"(Susurra) ¡...!"},
        {who:"pio",mood:"cry",text:"(Susurra) ...Perdón. No la oí. Lo supuse. Porque no había nadie más."}]},
    ]},

  /* t1 — Telmo, el que marcó la escena. Sostiene que el golpe vino desde arriba. La autopsia dice: a ras del piso,
     desde la cabeza. Telmo se da vuelta y pasa la pelota: el escotillón, y el utilero. */
  t1: {who:"telmo", title:"La escena de la daga", music:"interrogatorio",
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) La autopsia, Justo. ¿Hacia dónde iba la herida?"}],
    statements:[
      {id:"a", mood:"drama", text:"[Brazo al cielo] Cien ensayos. Romío cae siempre en su marca. Al pie del sepulcro. La cabeza al público.",
       press:[{who:"ines",text:"¿Por qué la cabeza al público?"},{who:"telmo",mood:"proud",text:"Porque la muerte de un héroe se le ve a la cara. [Pausa] Y Fausto exigía que se le viera la cara."}]},
      {id:"b", mood:"proud", text:"Tuyeta, tendida arriba, estira el brazo y le alcanza el pecho. [Lo demuestra con la bufanda.] ¡Así!",
       press:[{who:"ines",text:"¿El pecho? ¿O el cuello?"},{who:"telmo",mood:"drama",text:"El brazo llega a donde el arte lo necesite, joven."}]},
      {id:"c", mood:"solemn", text:"En el apagón no entra nadie a escena. Ocho tramoyistas en las patas. Y las tablas crujen. Ya lo oyó.",
       press:[{who:"ines",text:"¿Y usted?"},{who:"telmo",mood:"proud",text:"En la cabina, con trescientas nucas delante. Si salgo, no sube el telón. Y subió."}]},
      {id:"d", mood:"proud", text:"Desde la cabina lo veo todo. Todo.",
       press:[{who:"ines",text:"¿Con el telón abajo?"},{who:"telmo",mood:"shame",text:"[Tose] Lo veo... con el alma."}]},
      {id:"e", mood:"drama", text:"Si alguien lo hirió en la oscuridad, fue desde arriba. Desde el sepulcro. No hay otro lugar.", contra:"autopsia",
       press:[{who:"ines",text:"¿Desde arriba, hacia abajo?"},{who:"telmo",mood:"angry",text:"¡Como en Shakespeare! ¡Como en todo el teatro! ¡La muerte cae desde arriba!"}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡La herida de Fausto no cayó desde arriba, director!"},
        {who:"ines",pose:"papel",show:"autopsia",text:"«Trayectoria: [r]paralela al piso, desde la cabeza hacia los pies[/r].»"},
        {who:"ines",pose:"point",text:"Tuyeta estaba arriba y a sus pies. Desde ahí, la herida habría bajado hacia la espalda."},
        {who:"ines",pose:"point",text:"Esta entró a ras de las tablas. ¡Desde el lado de la cabeza!"},
        {who:"telmo",mood:"shock",anim:"hit",text:"[El director se queda con el brazo al cielo. Lo baja. Despacio.]"}]},
    ]},

  /* ===== Día 4 ===== */
  /* e2 — Estuardo, con su teoría: el catre es de Atilio. No leyó la etiqueta. */
  e2: {who:"eduardo", title:"El inquilino del foso", music:"interrogatorio",
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) Ese catre tenía una etiqueta. Y Atilio nos dice su peso cada cinco minutos."}],
    statements:[
      {id:"a", mood:"smile", text:"Un catre en el foso, debajo del escotillón. Y adentro del colchón, el arma. Lo encontré yo.",
       press:[{who:"ines",text:"Lo encontré yo."},{who:"eduardo",mood:"sweat",text:"...Lo encontramos. Pero lo embolsé yo. Eso cuenta."}]},
      {id:"b", mood:"serious", text:"¿De quién es el foso? Del utilero. ¿A quién despidieron el lunes? Al utilero.",
       press:[{who:"ines",text:"Fausto iba a echar a todo el teatro el 30."},{who:"eduardo",mood:"write",text:"Sí, pero el foso es del utilero. Lo dice él mismo. Todo el día."}]},
      {id:"c", mood:"smile", text:"Ese catre es de Atilio Trezzo. Se quedó a vivir abajo. Caso resuelto.", contra:"catre",
       press:[{who:"ines",text:"¿Lo vio dormir ahí?"},{who:"eduardo",mood:"write",text:"No. Pero es su foso. ¿Quién más va a dormir en un foso?"}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Ese catre no aguanta a Atilio Trezzo!"},
        {who:"ines",pose:"papel",show:"catre",text:"Etiqueta en el fierro: «[r]Carga máxima: 70 kg[/r]»."},
        {who:"ines",pose:"point",text:"Y el utilero pesa ochenta y cuatro. Nos lo ha dicho cada vez que abre la boca."},
        {who:"atilio",voz:true,name:"Atilio",text:"¡Ochenta y cuatro! ¡Me pesé esta mañana! ¡Con zapatos!"},
        {who:"eduardo",mood:"shock",anim:"hit",text:"¡¿S-setenta?! [p]...Revisé todo. Menos la etiqueta."}]},
      {id:"d", mood:"serious", text:"A las 22:41 soltó la palanca, se metió al foso, subió por el escotillón y ¡zas!",
       press:[{who:"ines",text:"Si soltaba la palanca, se cortaba la niebla."},
              {who:"atilio",voz:true,name:"Atilio",text:"¡Y en la foto sale niebla! ¡Pareja! ¡Arte!"},
              {who:"eduardo",mood:"sweat",text:"...Pudo amarrarla con algo. Con un cordel. Lo anoto como hipótesis."}]},
      {id:"e", mood:"smile", text:"Después escondió el punzón en el colchón y volvió a su pata. Todo en mi plano. Con regla.",
       press:[{who:"ines",text:"¿Y por qué iba a esconder el arma en su propia cama?"},{who:"eduardo",mood:"think",text:"Porque... nadie revisa la cama de uno. Salvo yo. Ahora."}]},
    ]},

  /* r1 — Rosa jura que no dejó su pata. Mintió: subió a quemar el contrato. Su secreto la saca del crimen,
     y ella pasa la pelota: sabe de quién es el catre. */
  r1: {who:"rosa", title:"La nodriza no se mueve de su pata", music:"interrogatorio",
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) Telmo lo anota todo. Hasta quién deja su puesto. ¿Y mi foto de las 22:42?"}],
    statements:[
      {id:"a", mood:"smile", text:"Toda la función estuve en la pata derecha, mijito. Esperando la reverencia. Como cuarenta años.",
       contra:["direccion","fotos"],
       press:[{who:"ines",text:"¿Toda la función?"},{who:"rosa",mood:"firm",text:"Toda. Una nodriza no abandona a sus niños."}],
       contraPor:{
        direccion:[
         {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Usted no estaba en su pata, señora!"},
         {who:"ines",pose:"papel",show:"direccion",text:"El cuaderno del director: «[r]22:39 La nodriza deja la pata derecha. ¿¡Y su reverencia!?[/r]»."},
         {who:"telmo",voz:true,name:"Telmo",text:"[Desde la galería] ¡Dos minutos antes del final! ¡Lo anoté con tres signos de exclamación!"},
         {who:"rosa",mood:"shock",anim:"hit",text:"¡...!"}],
        fotos:[
         {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Usted no estaba en su pata, señora!"},
         {who:"ines",pose:"papel",show:"fotos",text:"La foto de las 22:42, al subir el telón. La pata derecha: [r]vacía[/r]."},
         {who:"chayo",pos:"defensa",mood:"smug",text:"Y yo no borro nada. Ni las fotos feas."},
         {who:"rosa",mood:"shock",anim:"hit",text:"¡...!"}]}},
      {id:"b", mood:"down", text:"Vi caer la daga desde ahí. Pobre Fausto. Y pobre mi Estrella.",
       press:[{who:"ines",text:"¿Lo vio bien desde la pata?"},{who:"rosa",mood:"smile",text:"Como de la primera fila. Bueno, de la segunda."}]},
      {id:"c", mood:"firm", text:"En el apagón no me moví. Estas rodillas no me dan ni para la escalera del foso.",
       press:[{who:"ines",text:"¿Por qué menciona el foso?"},{who:"rosa",mood:"sweat",text:"Porque... todos hablan del foso. Yo, de mis rodillas."}]},
      {id:"d", mood:"serious", text:"Cuando subió el telón, grité. Y fui la primera en llegar a su lado.",
       press:[{who:"ines",text:"¿La primera? ¿Desde la pata derecha, con esas rodillas?"},{who:"rosa",mood:"sweat",text:"...Bueno. De las primeras. Una exagera, con la pena."}]},
    ]},

  /* p2 — Pío admite el catre (Rosa ya lo dijo). Miente en dos cosas: la lámpara y el punzón. La lámpara cae aquí;
     el punzón, después, con su propio cuaderno. */
  p2: {who:"pio", title:"Yo no me muevo de mi concha", music:"allegro",
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) «¡Por fin hasta la concha a oscuras!». Eso escribió Telmo. ¿Te acuerdas?"}],
    statements:[
      {id:"a", mood:"down", text:"(Susurra) Sí. El catre es mío. Duermo en el foso desde hace veinte años. Nadie sabía. Nadie se fija en mí.",
       press:[{who:"ines",text:"¿Por qué no lo dijo antes?"},{who:"pio",mood:"cry",text:"(Susurra) Porque el 30 ya no iba a tener ni foso. ¿Qué más daba?"}]},
      {id:"b", mood:"sweat", text:"(Susurra) El punzón también es mío. Pero se me perdió hace una semana.",
       press:[{who:"ines",text:"¿Dónde lo perdió?"},{who:"pio",mood:"sweat",text:"(Susurra) No sé. Si supiera, no estaría perdido."}]},
      {id:"c", mood:"firm", text:"(Susurra) Esa noche no salí de la concha. Nunca salgo. Pregúntele a Atilio.",
       press:[{who:"ines",text:"¿Ni un segundo?"},{who:"atilio",voz:true,name:"Atilio",text:"¡Es verdad! ¡Ese hombre no se mueve ni cuando tiembla!"}]},
      {id:"d", mood:"whisper", text:"(Susurra) Y mi lamparita estuvo encendida toda la función. Atilio la ve desde su pata. Siempre.", contra:"direccion",
       press:[{who:"ines",text:"¿También en el apagón?"},{who:"pio",mood:"firm",text:"(Susurra) También. Es para el libreto. Don Telmo se enoja, pero yo la dejo."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Esa noche no la dejó, señor Susurro!"},
        {who:"ines",pose:"papel",show:"direccion",text:"«22:41 Telón. Apagón total. [r]¡Por fin hasta la concha a oscuras! Bravo, Pío[/r].»"},
        {who:"telmo",voz:true,name:"Telmo",text:"[Desde la galería] ¡Treinta años pidiéndoselo! ¡Y lo hizo justo esa noche!"},
        {who:"pio",mood:"shock",anim:"hit",text:"(Susurra) ¡...!"},
        {who:"pio",mood:"sweat",wait:500,text:"(Susurra) Se... se quemó la ampolleta."},
        {who:"ines",pose:"point",text:"Ayer la encendí yo, en la concha. Y la apagué. Y la encendí. Funciona perfecto."},
        {who:"pio",mood:"fear",wait:600,text:"(Susurra) ..."}]},
      {id:"e", mood:"firm", text:"(Susurra) Y el escotillón se traba por arriba. Desde el foso no se abre. Yo no pude subir. Nadie pudo.",
       press:[{who:"ines",text:"Eso es verdad."},{who:"pio",mood:"whisper",text:"(Susurra) ¿Ve? Yo no miento, abogado."}]},
    ]},
};

/* ---------- Guion ---------- */
const SCRIPT = [
  // ===== APERTURA =====
  // Mostrar, no contar (pauta del dueño). El intermedio siembra: el «señorita», los gritos de Fausto en el pasillo
  // (el despido de Estrella, que Chayo no alcanza a entender), el apuntador que pasa sin decir nada y la lamparita.
  {cmd:"cine", img:"assets/cine/caso3/teatro.jpg", recuerdo:false, sfx:"murmullo", text:"", auto:3000},
  {cmd:"music", track:"espera"},
  {cmd:"location", text:"12 de junio · 21:52\nTeatro El Telón de Aquiles\nSala verde · Intermedio", pos:"salaverde"},
  {who:"chayo",pos:"salaverde",mood:"happy",text:"¡Estrella Fugaz! Chayo Catalán, diario de la universidad. ¿Dos minutos? Juro que sin flash."},
  {who:"estrella",pos:"salaverde",mood:"diva",text:"Para la prensa, Estrella siempre tiene dos minutos. Ni uno más: Tuyeta espera."},
  {who:"chayo",pos:"salaverde",mood:"think",text:"Señorita Estrella, ¿cómo se prepara una para morir en escena todas las noches?"},
  {who:"estrella",pos:"salaverde",mood:"smug",text:"...[p]Señorita.[p] Qué amorosa, cariño."},
  {who:"estrella",pos:"salaverde",mood:"diva",text:"Estrella no se prepara. Cierra los ojos, respira... y ya es Tuyeta."},
  {who:"chayo",pos:"salaverde",mood:"smug",text:"Dicen que esta es la última temporada. Que venden el teatro."},
  {who:"estrella",pos:"salaverde",mood:"down",text:"Dicen. [p]Por eso hay que morirse bonito, cariño. Por si es la última vez."},
  {who:null,pos:"salaverde",text:"(Pasa un hombre bajito, con un cuaderno bajo el brazo. Saluda con la cabeza. No dice nada.)"},
  {who:"estrella",pos:"salaverde",mood:"smile",text:"Pío, el apuntador. Treinta y cinco años en este teatro y nadie le conoce la voz."},
  {who:"rosa",name:"???",voz:true,pos:"salaverde",text:"¡Queque con manjar, chiquillos! ¡Sírvanse, que hay para todos y sobra!"},
  {who:"telmo",name:"???",voz:true,pos:"salaverde",text:"[Al parlante] ¡Veinte minutos para el último acto! ¡Tuyeta, a su sepulcro! ¡Pío, esa lamparita!"},
  {who:"estrella",pos:"salaverde",mood:"wink",text:"El deber llama. Estrella tiene que ir a morirse. Digo... a dormirse."},
  {who:"chayo",pos:"salaverde",mood:"happy",sfx:"foto",flash:true,text:"¡Clic! ¡Ay, perdón! Se me escapó el flash."},
  {who:"estrella",pos:"salaverde",mood:"wink",sale:true,text:"Estrella lo sabía. Nadie se resiste."},
  {who:null,pos:"salaverde",text:"(Al rato, desde el pasillo, la voz de un hombre. De esas que se oyen en la tele. Furiosa.)"},
  {who:"fausto",name:"???",voz:true,pos:"salaverde",text:"¡...y después de hoy, se acabó! ¡¿Me oíste?! ¡SE ACABÓ!"},
  {who:"chayo",pos:"salaverde",mood:"surprise",text:"¿Ese es Fausto Galán? ¿El de las teleseries? ¿Nuestro Romío? ...¿A quién le grita?"},
  {cmd:"negro", ms:900, pos:"negro"},
  {cmd:"music", track:"suspenso"},
  {cmd:"cine", img:"assets/cine/caso3/tuyeta.jpg", anims:[{src:"assets/cine/caso3/llama.png", n:4, x:35.2, y:106.5, w:7.7, h:7, ms:110, loop:true, delay:0}, {src:"assets/cine/caso3/llama.png", n:4, x:42.0, y:104, w:7.7, h:7, ms:147, loop:true, delay:53}, {src:"assets/cine/caso3/llama.png", n:4, x:82.7, y:114.5, w:7.7, h:7, ms:124, loop:true, delay:106}, {src:"assets/cine/caso3/llama.png", n:4, x:86.7, y:113.5, w:7.7, h:7, ms:161, loop:true, delay:159}, {src:"assets/cine/caso3/llama.png", n:4, x:89.5, y:111, w:7.7, h:7, ms:138, loop:true, delay:12}, {src:"assets/cine/caso3/llama.png", n:4, x:178.5, y:107, w:7.7, h:7, ms:115, loop:true, delay:65}, {src:"assets/cine/caso3/llama.png", n:4, x:183.7, y:110, w:7.7, h:7, ms:152, loop:true, delay:118}, {src:"assets/cine/caso3/llama.png", n:4, x:208.3, y:100.5, w:7.7, h:7, ms:129, loop:true, delay:171}], text:"", auto:3200},
  {cmd:"cine", img:"assets/cine/caso3/danza.jpg", text:"", auto:2600},
  {cmd:"cine", img:"assets/cine/caso3/mascara.jpg", text:"", auto:1900},
  {cmd:"cine", img:"assets/cine/caso3/beso.jpg", text:"", auto:2000},
  {cmd:"cine", img:"assets/cine/caso3/beso.jpg", who:"romio", speed:"drama", text:"...[p]...[p]...mía."},
  {cmd:"cine", img:"assets/cine/caso3/ojos.jpg", sfx:"hit", text:"", auto:1100},
  {cmd:"cine", img:"assets/cine/caso3/daga.jpg", who:"tuyeta", text:"¡Ay, Romío! Si no puedo tenerte en vida...[p] ¡que esta daga nos case en la muerte!"},
  {cmd:"cine", img:"assets/cine/caso3/daga.jpg", sfx:"drama", flash:true, shake:true, text:"", auto:1000},
  {cmd:"cine", img:"assets/cine/caso3/telon.jpg", cortina:"baja", sfx:"publico", text:"", auto:3000},
  {cmd:"cine", img:"assets/cine/caso3/hallazgo.jpg", cortina:"sube", anims:[{src:"assets/cine/caso3/llama.png", n:4, x:35.1, y:92.5, w:7.7, h:7, ms:110, loop:true, delay:0}, {src:"assets/cine/caso3/llama.png", n:4, x:41.0, y:89, w:7.7, h:7, ms:147, loop:true, delay:53}, {src:"assets/cine/caso3/llama.png", n:4, x:80.8, y:96.5, w:7.7, h:7, ms:124, loop:true, delay:106}, {src:"assets/cine/caso3/llama.png", n:4, x:84.9, y:95, w:7.7, h:7, ms:161, loop:true, delay:159}, {src:"assets/cine/caso3/llama.png", n:4, x:87.4, y:95.3, w:7.7, h:7, ms:138, loop:true, delay:12}, {src:"assets/cine/caso3/llama.png", n:4, x:180.2, y:92.5, w:7.7, h:7, ms:115, loop:true, delay:65}, {src:"assets/cine/caso3/llama.png", n:4, x:185.2, y:94, w:7.7, h:7, ms:152, loop:true, delay:118}, {src:"assets/cine/caso3/llama.png", n:4, x:208.8, y:86.5, w:7.7, h:7, ms:129, loop:true, delay:171}], text:"", auto:2600},
  {cmd:"music", track:null},
  {cmd:"cine", img:"assets/cine/caso3/mano.jpg", anims:[{src:"assets/cine/caso3/llama.png", n:4, x:129.2, y:28.5, w:9.8, h:9, ms:110, loop:true, delay:0}, {src:"assets/cine/caso3/llama.png", n:4, x:138.1, y:25.5, w:9.8, h:9, ms:147, loop:true, delay:53}, {src:"assets/cine/caso3/llama.png", n:4, x:179.4, y:32, w:14.2, h:13, ms:110, loop:true, delay:0}, {src:"assets/cine/caso3/llama.png", n:4, x:186.9, y:32, w:14.2, h:13, ms:147, loop:true, delay:53}], text:"", auto:2600},
  {cmd:"cine", img:"assets/cine/caso3/hallazgo.jpg", anims:[{src:"assets/cine/caso3/llama.png", n:4, x:35.1, y:92.5, w:7.7, h:7, ms:110, loop:true, delay:0}, {src:"assets/cine/caso3/llama.png", n:4, x:41.0, y:89, w:7.7, h:7, ms:147, loop:true, delay:53}, {src:"assets/cine/caso3/llama.png", n:4, x:80.8, y:96.5, w:7.7, h:7, ms:124, loop:true, delay:106}, {src:"assets/cine/caso3/llama.png", n:4, x:84.9, y:95, w:7.7, h:7, ms:161, loop:true, delay:159}, {src:"assets/cine/caso3/llama.png", n:4, x:87.4, y:95.3, w:7.7, h:7, ms:138, loop:true, delay:12}, {src:"assets/cine/caso3/llama.png", n:4, x:180.2, y:92.5, w:7.7, h:7, ms:115, loop:true, delay:65}, {src:"assets/cine/caso3/llama.png", n:4, x:185.2, y:94, w:7.7, h:7, ms:152, loop:true, delay:118}, {src:"assets/cine/caso3/llama.png", n:4, x:208.8, y:86.5, w:7.7, h:7, ms:129, loop:true, delay:171}, {src:"assets/cine/caso3/mancha.png", n:4, x:94, y:143, w:46, h:14, ms:650, delay:400}], text:"", auto:3200},
  {cmd:"cine", img:"assets/cine/caso3/hallazgo.jpg", anims:[{src:"assets/cine/caso3/llama.png", n:4, x:35.1, y:92.5, w:7.7, h:7, ms:110, loop:true, delay:0}, {src:"assets/cine/caso3/llama.png", n:4, x:41.0, y:89, w:7.7, h:7, ms:147, loop:true, delay:53}, {src:"assets/cine/caso3/llama.png", n:4, x:80.8, y:96.5, w:7.7, h:7, ms:124, loop:true, delay:106}, {src:"assets/cine/caso3/llama.png", n:4, x:84.9, y:95, w:7.7, h:7, ms:161, loop:true, delay:159}, {src:"assets/cine/caso3/llama.png", n:4, x:87.4, y:95.3, w:7.7, h:7, ms:138, loop:true, delay:12}, {src:"assets/cine/caso3/llama.png", n:4, x:180.2, y:92.5, w:7.7, h:7, ms:115, loop:true, delay:65}, {src:"assets/cine/caso3/llama.png", n:4, x:185.2, y:94, w:7.7, h:7, ms:152, loop:true, delay:118}, {src:"assets/cine/caso3/llama.png", n:4, x:208.8, y:86.5, w:7.7, h:7, ms:129, loop:true, delay:171}, {src:"assets/cine/caso3/mancha.png", n:4, x:94, y:143, w:46, h:14, ms:1, delay:0}], who:"grito", sfx:"badum", shake:2, text:"¡AAAAH!"},
  // ===== DÍA 1 =====
  {cmd:"card", t1:"— Día 1 —", t2:"Investigación"},
  // Pauta del dueño: el primer contacto de Justo con el caso es el centro de detención, con el acusado y Chayo.
  {cmd:"invest", ref:"dia1"},

  // ===== DÍA 2: JUICIO =====
  // Pregunta en disputa: ¿mató Estrella a Fausto? Fase 1: ¿con la daga? (Estuardo) → Fase 2: ¿en el apagón, a un brazo?
  // (Pío, testigo estrella de Penna) → Fase 3: ¿desde arriba? (Telmo) → la herida vino de abajo, desde la cabeza →
  // Telmo pasa la pelota al escotillón y al utilero. Penna mantiene la acusación: nadie más estaba a un brazo.
  {cmd:"card", t1:"— Día 2 —", t2:"Juicio"},
  {cmd:"music", track:"espera"},
  {cmd:"location", text:"14 de junio · 9:30\nJuzgado de Garantía de Valparaíso\nSala de espera", pos:"lobby"},
  {who:"chayo",pos:"lobby",mood:"serious",text:"Traje cámara, queque de la señora Rosa y doscientas fotos. ¿Qué traes tú?"},
  {who:"ines",pos:"lobby",mood:"think",text:"Una daga que no corta. Una herida en el cuello. Y un cliente que dice «lo maté»."},
  {who:"eduardo",pos:"lobby",mood:"sweat",text:"¡Valdivia! Hoy declaro yo. Primero. Me preparé. Leí la carpeta entera."},
  {who:"eduardo",pos:"lobby",mood:"think",wait:400,text:"...La primera hoja, por lo menos. Que es la más importante."},
  {who:"chayo",pos:"lobby",mood:"smug",text:"(Susurra) Justo. Le pasaste su propio informe y no lo leyó. Esto va a ser bueno."},
  {cmd:"music", track:null},
  {cmd:"negro", ms:1000, pos:"sala", hold:1400},
  {cmd:"gavel"},
  {cmd:"music", track:"corte"},
  {who:"jueza",mood:"serious",text:"Se abre la audiencia contra Estrella Fugaz, por la muerte de Fausto Galán."},
  {who:"jueza",mood:"think",text:"Veo que el teatro está aquí. Entero. En la galería. ...Con flores."},
  {who:"fiscal",pos:"fiscalia",pose:"cafe",text:"Trescientas personas vieron a Tuyeta clavar la daga, Su Señoría. Y el acusado dijo «lo maté». *sorbo*"},
  {who:"jueza",mood:"serious",text:"Este tribunal no condena por frases dichas llorando, fiscal. ¿Motivo? ¿Arma?"},
  {who:"fiscal",pose:"point",text:"Motivo: esa misma noche, en el intermedio, la víctima despidió al acusado. A gritos."},
  {who:"estrella",pos:"estrado",mood:"down",text:"..."},
  {who:"ines",pos:"defensa",mood:"sweat",text:"(Penna ya lo tiene. Y Estrella no me lo quiso decir.)"},
  {who:"fiscal",pos:"fiscalia",pose:"bigote",text:"¿El arma? Que lo explique el investigador. Él lo tiene todo anotado."},
  {cmd:"negro", ms:800, pos:"estrado"},
  {who:"eduardo",pos:"estrado",wait:400,text:"Eduardo Estuardo, Brigada de Homicidios. Tercera vez que me toca con el abogado Valdivia."},
  {who:"fiscal",pos:"fiscalia",mood:"disdain",text:"Nadie le preguntó eso."},
  {who:"eduardo",pos:"estrado",mood:"sweat",text:"...Perdón. Le cuento lo que pasó, entonces."},
  {cmd:"cross", ref:"e1"},
  // Penna concede el arma y cambia la pregunta: no la daga, sino el apagón.
  {who:"fiscal",pos:"fiscalia",mood:"think",wait:500,text:"..."},
  {who:"fiscal",pose:"cafe",text:"Se lo concedo, Valdivia. La daga no hizo esa herida. Mi investigador lee una hoja por caso. Anotado."},
  {who:"fiscal",pose:"point",text:"Pero hubo veinte segundos de oscuridad total. Y en esos veinte segundos, alguien le perforó el cuello."},
  {who:"fiscal",pose:"alto",anim:"slam",text:"¿Quién estaba a un brazo de Romío en ese apagón? ¡Uno solo! ¡Su cliente!"},
  {who:"ines",pos:"defensa",mood:"serious",text:"¿Con qué arma, fiscal? El investigador registró el escenario esa noche."},
  {who:"eduardo",pos:"estrado",mood:"write",text:"Entero. Tabla por tabla. Ni un alfiler. Lo anoté. ...Y eso sí lo leí."},
  {who:"fiscal",pos:"fiscalia",pose:"cruzado",text:"Un arma se esconde. Una persona, no. Y nadie más se acercó a ese cuerpo."},
  {who:"fiscal",pose:"bigote",text:"Lo sé porque tengo a alguien que estuvo a un palmo de Romío toda la función. Mi testigo estrella."},
  {who:"estrella",pos:"estrado",mood:"disdain",text:"...¿Estrella? La estrella aquí es Estrella, fiscal."},
  {cmd:"negro", ms:800, pos:"estrado"},
  {who:"pio",pos:"estrado",mood:"shy",wait:400,text:"(Susurra) ..."},
  {who:"jueza",mood:"confused",text:"¿Perdón? No le oí."},
  {who:"pio",mood:"whisper",text:"(Susurra) Pío Susurro. Apuntador."},
  {who:"fiscal",pos:"fiscalia",pose:"cafe",text:"Dice que se llama Pío Susurro, Su Señoría. Apuntador. Treinta y cinco años en la concha."},
  {who:"jueza",mood:"think",text:"...Le haremos caso a su apellido. Señor Susurro: lo que oyó en ese apagón."},
  {cmd:"cross", ref:"p1"},
  // Penna corrige rápido: Tuyeta no bajó, pero no necesitaba bajar.
  {who:"fiscal",pos:"fiscalia",mood:"sweat",text:"...Muy bien. El acusado no bajó. Lo concedo."},
  {who:"fiscal",pose:"point",text:"Porque no necesitaba bajar. Romío cayó al pie del sepulcro. Desde arriba, el brazo de Tuyeta lo alcanza."},
  {who:"fiscal",pose:"bigote",text:"Que lo diga quien marcó esa escena con tiza. El director."},
  {who:"eduardo",voz:true,name:"Estuardo",text:"¡Su Señoría, perdón! ¡Acaba de llegar algo de los forenses!"},
  {cmd:"negro", ms:700, pos:"estrado"},
  {who:"eduardo",pos:"estrado",mood:"write",evidence:"autopsia",text:"La autopsia. Esta sí la leí. Dos veces. Entera. Hasta la firma."},
  {who:"jueza",mood:"serious",text:"Léala en voz alta, investigador."},
  {who:"eduardo",mood:"write",text:"«Muerte entre las 22:41 y las 22:43. Herida en la base del cuello. Objeto fino y redondo de un centímetro.»"},
  {who:"eduardo",mood:"sweat",speed:"drama",text:"«Trayectoria: paralela al piso, desde la cabeza hacia los pies.» [p]...No sé qué significa. Pero lo leí."},
  {who:"ines",pos:"defensa",mood:"think",text:"(Durante el apagón. Exactamente en esos veinte segundos.)"},
  {who:"fiscal",pos:"fiscalia",pose:"cafe",text:"En el apagón. Como dije. Que el director nos explique la escena."},
  {cmd:"negro", ms:800, pos:"estrado"},
  {who:"telmo",pos:"estrado",mood:"drama",text:"[Entra el director. Se detiene. Mira a la galería. Hace una reverencia.]"},
  {who:"jueza",mood:"confused",text:"...Su nombre, por favor. Esto no es un estreno."},
  {who:"telmo",pos:"estrado",mood:"solemn",text:"Telmo Bambalina. Director. Y luces. [Pausa] Cuarenta años en ese teatro. Todo es un estreno."},
  {who:"fiscal",pos:"fiscalia",pose:"point",text:"Señor Bambalina. ¿Puede Tuyeta alcanzar a Romío desde el sepulcro?"},
  {who:"telmo",pos:"estrado",mood:"proud",text:"¿Que si puede? [A la jueza] Permítame mostrarle mi escena, Su Señoría."},
  {cmd:"cross", ref:"t1"},
  // El rival lanza el desafío (pauta del dueño): Penna, no la jueza.
  {who:"fiscal",pos:"fiscalia",mood:"serious",wait:500,text:"..."},
  {who:"fiscal",pose:"cruzado",text:"Paralela al piso. Desde la cabeza. Bien leído, Valdivia. Mejor que mi investigador."},
  {who:"fiscal",pose:"point",text:"Pero nadie pisó las tablas: lo juró mi testigo. Tuyeta no bajó: lo prueba su foto."},
  {cmd:"choice", who:"fiscal", pos:"fiscalia", pose:"alto", text:"Entonces dígame, Valdivia: ¿desde dónde vino ese golpe?",
   options:[
    {t:"Desde arriba del sepulcro", w:[
      {who:"fiscal",pos:"fiscalia",pose:"cafe",text:"¿Desde arriba? Usted mismo acaba de leer «paralela al piso». ¿Ya se le olvidó?"},
      {who:"jueza",mood:"disappoint",damage:true,text:"Abogado. Esa es la teoría de la fiscalía. No la suya."}]},
    {t:"Desde las patas del escenario", w:[
      {who:"telmo",pos:"estrado",mood:"angry",text:"¡Hay cuatro metros de tablas viejas entre las patas y esa marca! ¡Habrían crujido como un barco!"},
      {who:"jueza",mood:"disappoint",damage:true,text:"Nadie pisó las tablas. Lo oímos hace un rato."}]},
    {t:"Desde debajo del piso", ok:true},
   ],
   ok:[
    {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Desde abajo, fiscal! ¡A ras de las tablas, delante de la cabeza de Romío!"},
    {who:"ines",pose:"papel",show:"plano",text:"Nadie caminó porque nadie tuvo que caminar. El golpe vino de un lugar más bajo que el escenario."},
    {who:"telmo",pos:"estrado",mood:"shock",anim:"hit",text:"[El director se lleva las dos manos a la cabeza.] ¡El escotillón! ¡Mi escotillón del 87!"},
    {who:"telmo",mood:"drama",text:"¡Está justo delante de su cabeza! ¡Esa noche estaba entreabierto, por la niebla! ¡Mírenlo en las fotos!"}]},
  // Telmo pasa la pelota: el foso tiene dueño.
  {who:"telmo",pos:"estrado",mood:"angry",anim:"slam",text:"¡Y el foso tiene dueño, Su Señoría! ¡El utilero! ¡Fausto lo despidió el lunes!"},
  {who:"atilio",voz:true,name:"Atilio",text:"¡¿Yoooo?! ¡Ochenta y cuatro kilos de inocencia, Jirafa!"},
  {who:"jueza",mood:"gavel",text:"¡Orden en la galería!"},
  {who:"fiscal",pos:"fiscalia",mood:"think",text:"Un escotillón. Interesante. ¿Y quién estaba en el foso a las 22:41, investigador?"},
  {who:"eduardo",pos:"estrado",mood:"sweat",wait:400,text:"...El foso no lo revisamos. Estaba oscuro. Y me dio vértigo la escalera."},
  {who:"fiscal",pos:"fiscalia",mood:"facepalm",text:"...Le dio vértigo."},
  {who:"estrella",pos:"estrado",mood:"surprise",text:"Abogado... Entonces la daga no falló. ¿Estrella no... no lo mató?"},
  {who:"ines",pos:"defensa",mood:"serious",text:"No. Tu daga reventó una cápsula de menta. Nada más."},
  {who:"estrella",pos:"estrado",mood:"cry",text:"Estrella lloró dos noches por un asesinato que no cometió. [p]...Qué desperdicio de lágrimas, cariño."},
  {who:"fiscal",pos:"fiscalia",pose:"cruzado",music:"suspenso",text:"No se apure, señor Fugaz. La defensa tiene un agujero en el piso. Yo tengo a una persona a un brazo."},
  {who:"fiscal",pose:"point",text:"Hasta que alguien me traiga al fantasma del foso, con nombre y con arma, la acusación se mantiene."},
  {who:"jueza",mood:"serious",text:"Es razonable. Abogado: usted demostró que el golpe vino de abajo. Este tribunal lo reconoce."},
  {who:"jueza",mood:"serious",text:"Pero un agujero no mata. Quiero el arma. Y quiero saber quién estaba ahí."},
  {who:"jueza",mood:"serious",text:"Investigador Estuardo: usted va a revisar ese foso. Con o sin vértigo."},
  {who:"eduardo",pos:"estrado",mood:"serious",text:"¡Sí, Su Señoría! Esta vez lo reviso todo. Hasta las etiquetas."},
  {who:"jueza",mood:"gavel",text:"Se suspende la audiencia hasta pasado mañana."},
  {cmd:"gavel"},
  {cmd:"location", text:"Juzgado de Garantía de Valparaíso\nSala de espera", pos:"lobby"},
  {who:"chayo",pos:"lobby",mood:"worried",text:"Justo... ganamos, ¿no? La daga no mató. Estrella no lo hizo."},
  {who:"ines",pos:"lobby",mood:"down",text:"Ganamos una pregunta. Penna sigue teniendo a Estrella a un brazo del cuerpo. Y yo, un agujero."},
  {who:"fiscal",pos:"lobby",mood:"serious",text:"Valdivia."},
  {who:"fiscal",pos:"lobby",pose:"cruzado",text:"Lo del piso estuvo bien. Se lo digo una vez. Pero cuidado con lo que sale de un foso."},
  {who:"fiscal",pos:"lobby",pose:"bigote",text:"A veces sale un culpable. A veces, un utilero con ochenta y cuatro kilos de rabia y coartada."},
  {who:"ines",pos:"lobby",mood:"serious",text:"(Alguien a ras del piso, delante de la cabeza de Romío. Con un arma fina y redonda.)"},
  {who:"ines",pos:"lobby",mood:"think",text:"(Y todos los de ese teatro iban a quedar en la calle el 30. Todos.)"},
  {who:"chayo",pos:"lobby",mood:"serious",text:"Un día. Tenemos un día. ¿Vamos al foso?"},

  // ===== DÍA 3 =====
  {cmd:"card", t1:"— Día 3 —", t2:"Investigación"},
  {cmd:"invest", ref:"dia3"},

  // ===== DÍA 4: JUICIO FINAL =====
  // Pregunta en disputa: ¿quién atacó desde abajo? Ronda de sospechosos, cada uno pasa la pelota:
  // Estuardo acusa a Atilio (catre de 70 kg) → Penna sospecha de Rosa (dejó su pata) → Rosa confiesa otra cosa (quemó
  // el contrato) → Atilio: el escotillón se traba por arriba → Penna vuelve contra Estrella → Rosa sabe de quién es el
  // catre → Pío (lámpara) → «no hacía falta moverse» (plano) → el susurro en lo oscuro → el punzón (su cuaderno) → quiebre.
  {cmd:"card", t1:"— Día 4 —", t2:"Juicio final"},
  {cmd:"music", track:"espera"},
  {cmd:"location", text:"16 de junio · 9:30\nJuzgado de Garantía de Valparaíso\nSala de espera", pos:"lobby"},
  {who:"chayo",pos:"lobby",mood:"happy",sfx:"foto",text:"[f]¡Clic! Para la suerte."},
  {who:"eduardo",pos:"lobby",mood:"smile",text:"¡Valdivia! El laboratorio: la sangre del punzón es de Fausto Galán. ¡Es el arma! ¡Y la embolsé yo!"},
  {who:"eduardo",pos:"lobby",mood:"smile",text:"Y ya sé quién fue. Lo voy a decir hoy. Con regla."},
  {who:"ines",pos:"lobby",mood:"sweat",text:"(Ay, no. Va a acusar a Atilio.)"},
  {who:"chayo",pos:"lobby",mood:"serious",text:"Justo. Ese foso tenía un catre, un termo y una radio. Alguien vive ahí. Hoy sale su nombre."},
  {cmd:"music", track:null},
  {cmd:"negro", ms:1000, pos:"sala", hold:1200},
  {cmd:"gavel"},
  {cmd:"music", track:"corte"},
  {who:"jueza",mood:"serious",text:"Se reanuda la audiencia. Fiscal: ¿qué trae la fiscalía?"},
  {who:"fiscal",pos:"fiscalia",pose:"cafe",text:"Algo que trajo la defensa, Su Señoría. Un punzón. Con sangre de la víctima. Escondido en un catre del foso."},
  {who:"fiscal",pose:"cruzado",text:"La fiscalía lo reconoce: es el arma. Y el foso está bajo el escotillón."},
  {who:"fiscal",pose:"point",text:"Mi investigador dice que sabe quién duerme en ese catre. Si lo prueba, retiro la acusación."},
  {who:"fiscal",pose:"bigote",text:"Si no, el único cuerpo a un brazo del cuello de Romío sigue siendo el acusado."},
  {cmd:"negro", ms:800, pos:"estrado"},
  {who:"eduardo",pos:"estrado",mood:"smile",wait:400,text:"Eduardo Estuardo. Brigada de Homicidios. Hoy, con conclusiones."},
  {cmd:"cross", ref:"e2"},
  // Penna toma lo que sobrevive (alguien liviano, con acceso al foso) y apunta a otra persona.
  {who:"fiscal",pos:"fiscalia",mood:"facepalm",text:"...Revisó todo menos la etiqueta."},
  {who:"fiscal",pose:"cruzado",text:"Pero la etiqueta nos dice algo, Su Señoría. Quien duerme ahí pesa menos de setenta kilos."},
  {who:"fiscal",pose:"point",text:"Investigador. Su plano. ¿Por dónde se baja al foso, sin pasar por el escenario?"},
  {who:"eduardo",pos:"estrado",mood:"write",text:"Eh... por la escalera de los camarines. Parte justo al lado del camarín de... la señora Espina."},
  {who:"fiscal",pos:"fiscalia",pose:"bigote",text:"Liviana. Con acceso al foso. Y enfermera de joven: sabe dónde está el cuello."},
  {who:"fiscal",pose:"alto",anim:"slam",text:"¡Que declare Rosa Espina! Y que nos diga si de verdad estaba en su pata."},
  {who:"ines",pos:"defensa",mood:"sweat",text:"(Penna no suelta a Estrella. Pero hace su trabajo: si hay otra persona, la busca.)"},
  {cmd:"negro", ms:800, pos:"estrado"},
  {who:"rosa",pos:"estrado",mood:"smile",wait:400,text:"Rosa Espina, mijita. Setenta años. Nodriza. El peso no se lo digo: una dama no lo dice."},
  {who:"jueza",mood:"confused",text:"...Mijita. Bien. Señora Espina: ¿dónde estaba usted a las 22:41?"},
  {cmd:"cross", ref:"r1"},
  {who:"rosa",pos:"estrado",mood:"down",wait:800,text:"..."},
  {who:"rosa",mood:"firm",text:"Está bien. No estaba en mi pata. Subí al camarín de Fausto."},
  {who:"rosa",mood:"firm",text:"Saqué el contrato de la venta de su carpeta. El original. Y lo quemé en mi brasero."},
  {who:"ines",pos:"defensa",pose:"papel",show:"contrato",text:"(Los papeles quemados. «Estacionamientos del Puer...». «...usto Gal...». No eran cartas de su difunto.)"},
  {who:"rosa",pos:"estrado",mood:"down",text:"Cuarenta años, Su Señoría. Pensé que sin papel no había venta. Una vieja tonta."},
  {who:"fiscal",pos:"fiscalia",pose:"point",text:"¡Así que dejó su puesto, con motivo, a dos minutos del crimen! ¡Y su camarín da a la escalera del foso!"},
  {who:"fiscal",pose:"alto",anim:"slam",shake:1,text:"¡Pudo bajar, subir por el escotillón y volver! ¡Con un punzón de enfermera!"},
  {who:"rosa",pos:"estrado",mood:"shock",anim:"hit",text:"¡Yo no...!"},
  // El utilero salta de la galería: el escotillón no se abre desde abajo. Cae la teoría del foso entera.
  {who:"atilio",voz:true,name:"Atilio",anim:"slam",text:"¡UN MOMENTO! ¡Nadie subió por mi escotillón! ¡No se puede!"},
  {who:"jueza",mood:"shock",text:"¡¿Quién grita en mi galería?!"},
  {cmd:"negro", ms:700, pos:"estrado"},
  {who:"atilio",pos:"estrado",mood:"offended",text:"Atilio Trezzo. Utilero. Ochenta y cuatro kilos. Y con todo respeto: ¡nadie me pregunta lo importante!"},
  {who:"atilio",pose:"balanza",text:"El escotillón del fantasma se traba por arriba. Con un pestillo. Lo suelta el tramoyista desde el escenario."},
  {who:"atilio",mood:"proud",text:"Desde abajo no lo abre ni un buey. Mi manguera pasa por una rendija. Ni un gato pasa. Lo dije en el 87."},
  {who:"jueza",mood:"think",text:"Investigador. ¿Es eso cierto?"},
  {who:"eduardo",pos:"estrado",mood:"sweat",wait:500,text:"...Es cierto. Esa noche lo encontré trabado por arriba. Está en mi informe. Página cuatro."},
  {who:"jueza",mood:"disappoint",text:"¿Y por qué no lo dijo hace dos días?"},
  {who:"eduardo",mood:"down",text:"Porque lo escribí. No lo leí."},
  {who:"fiscal",pos:"fiscalia",mood:"facepalm",wait:400,text:"..."},
  // Penna da vuelta el tablero: si nadie subió del foso, vuelve a Estrella.
  {who:"fiscal",pos:"fiscalia",mood:"serious",music:"suspenso",wait:500,text:"Entonces nadie subió desde el foso. Ni la señora. Ni el utilero. Ni nadie."},
  {who:"fiscal",pose:"cruzado",text:"Su teoría del piso se acaba de caer, Valdivia. Por el mismo agujero que la inventó."},
  {who:"fiscal",pose:"point",text:"Y vuelvo a lo único que nadie ha movido en cuatro días. A un brazo de Romío, en ese apagón..."},
  {who:"fiscal",pose:"alto",anim:"slam",shake:1,text:"¡...estaba el acusado! ¿El catre? En el revuelo, cualquiera pudo bajar el punzón al foso después."},
  {who:"estrella",pos:"estrado",mood:"fear",text:"¡...!"},
  {who:"ines",pos:"defensa",mood:"shock",anim:"hit",text:"(¡No! Si nadie subió... ¿cómo llegó el punzón al catre del foso?)"},
  {who:"ines",mood:"think",text:"(Alguien lo bajó después. No por el escotillón. Por otro camino.)"},
  {who:"ines",mood:"think",text:"(Y ese catre... alguien liviano duerme ahí desde hace tiempo. Alguien que nadie ve.)"},
  // Rosa pasa la pelota: ella sabe de quién es el catre (vio la mañana del 12 y guardó las cajas).
  {who:"rosa",pos:"estrado",mood:"down",wait:600,text:"...Mijito."},
  {who:"rosa",mood:"sad",text:"Yo sé de quién es ese catre. Lo sé desde hace años. Y me lo callé, porque no era mío contarlo."},
  {who:"rosa",mood:"sad",text:"El 12, a las ocho de la mañana, vi a Fausto sacar del foso un catre y cajas. Al camión de la basura."},
  {who:"rosa",mood:"cry",text:"Cuadernos. Treinta y cinco años de cuadernos. Cada función de este teatro, cosida a mano."},
  {who:"rosa",mood:"cry",text:"Corrí detrás del camión. Alcancé a sacar tres cajas. Están en mi camarín, secándose. Son de Pío."},
  {who:"ines",pos:"defensa",mood:"think",text:"(Las cajas mojadas que olían a basura y a lápiz. «Son de una amiga».)"},
  {who:"ines",pose:"papel",show:"agenda",text:"(«8:00 Despejar el foso. Todo a la basura». «Si el Ratón vuelve: carabineros».)"},
  {who:"atilio",pos:"estrado",mood:"shock",text:"...El Ratón. Así le decía Fausto a Pío."},
  {who:"fiscal",pos:"fiscalia",mood:"think",wait:500,text:"..."},
  {who:"fiscal",pose:"cruzado",text:"El apuntador. Que, según todo el teatro, no sale nunca de su concha."},
  {who:"fiscal",pose:"point",text:"Muy bien, Valdivia. Que declare otra vez. Pero le advierto: un catre no es un crimen."},
  {cmd:"negro", ms:900, pos:"estrado"},
  {who:"pio",pos:"estrado",mood:"down",wait:600,text:"(Susurra) ..."},
  {who:"jueza",mood:"serious",text:"Señor Susurro. Esta vez, hable lo más fuerte que pueda."},
  {who:"pio",mood:"whisper",text:"(Susurra) Esto es lo más fuerte que puedo, Su Señoría."},
  {cmd:"cross", ref:"p2"},
  // Penna, competente: la lámpara es una sospecha, no un crimen. Nadie se movió de su puesto.
  {who:"fiscal",pos:"fiscalia",mood:"sweat",text:"...Apagó su lámpara. Bien. Duerme en el foso. Perdió un punzón. Sospechas, Valdivia. Las anoto."},
  {who:"fiscal",pose:"cruzado",text:"Pero el testigo no salió de la concha: lo jura él, lo jura el utilero. Y el escotillón no se abre desde abajo."},
  {cmd:"choice", who:"fiscal", pos:"fiscalia", pose:"alto", pickMusic:"persecucion",
   text:"Nadie se movió de su puesto. ¿Cómo llegó un punzón al cuello de Romío, Valdivia?",
   options:[
    {t:"Tuyeta bajó a oscuras", w:[
      {who:"fiscal",pos:"fiscalia",pose:"cafe",text:"Eso lo descartó usted mismo hace dos días. Con una foto. ¿Ahora le sirve?"},
      {who:"jueza",mood:"disappoint",damage:true,text:"La defensa no puede usar la teoría que ya refutó."}]},
    {t:"Alguien abrió el escotillón desde arriba", w:[
      {who:"fiscal",pos:"fiscalia",pose:"bigote",text:"¿Quién? Arriba estaban Romío en el suelo y Tuyeta en el sepulcro. Nadie pisó las tablas."},
      {who:"jueza",mood:"disappoint",damage:true,text:"Eso no explica nada, abogado."}]},
    {t:"No hacía falta moverse", ok:true},
   ],
   ok:[
    {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Es que el asesino no necesitaba moverse, fiscal!"},
    {who:"fiscal",pos:"fiscalia",mood:"shock",anim:"hit",text:"¡¿Qué?!"},
    {who:"ines",pos:"defensa",pose:"papel",text:"Su Señoría. Le pido que mire el plano del escenario. Y que me deje señalar desde dónde vino el golpe."}]},
  {cmd:"senalar", img:"assets/pruebas/plano-teatro-grande.png", area:[112,140,32,16],
   ayuda:"Toca el lugar desde donde alguien pudo alcanzar el cuello de Romío a ras del piso, sin pisar las tablas.",
   zonas:[{area:[114,120,28,20], wrong:[{who:"atilio",voz:true,name:"Atilio",text:"¡El escotillón se traba por arriba! ¡Ya lo dije! ¡Ochenta y cuatro veces!"},
                                        {who:"jueza",mood:"disappoint",damage:true,text:"Eso ya quedó descartado, abogado."}]},
          {area:[96,38,64,34], wrong:[{who:"fiscal",pos:"fiscalia",pose:"cafe",text:"¿El sepulcro? Gracias por volver a mi teoría, Valdivia."},
                                       {who:"jueza",mood:"disappoint",damage:true,text:"La herida no vino desde arriba. Lo probó usted."}]},
          {area:[40,22,24,128], wrong:[{who:"jueza",mood:"disappoint",damage:true,text:"Desde las patas habría que cruzar las tablas. Nadie las pisó."}]},
          {area:[192,22,24,128], wrong:[{who:"jueza",mood:"disappoint",damage:true,text:"Desde las patas habría que cruzar las tablas. Nadie las pisó."}]}],
   wrong:[{who:"jueza",mood:"disappoint",damage:true,text:"Ahí no había nadie a las 22:41. Mire el plano con cuidado."}]},
  {who:"ines",pos:"defensa",pose:"point",music:"variacion",text:"Aquí. La concha del apuntador. Al borde del escenario, a ras de las tablas."},
  {who:"ines",pose:"papel",show:"plano",text:"A un palmo de la cabeza de Romío. Lo dijo el propio testigo: «la cabeza, a un palmo de mi concha»."},
  {who:"ines",pose:"papel",show:"autopsia",text:"Una herida paralela al piso, desde la cabeza hacia los pies. Exactamente lo que alcanza un brazo desde ahí."},
  {who:"ines",pose:"papel",show:"direccion",text:"Veinte segundos de apagón. Y esa noche, por primera vez en treinta años, la lamparita de la concha se apagó."},
  {who:"ines",pose:"point",text:"Después, en el revuelo, bajó por su escalerilla al foso. Cuatro peldaños. Y escondió el punzón en su catre."},
  {who:"ines",pos:"rayos",zoom:true,sfx:"drama",shake:2,text:"¡Usted no salió de su concha, señor Susurro! ¡No le hizo falta!"},
  {who:"pio",pos:"estrado",mood:"shock",anim:"hit",text:"(Susurra) ¡...!"},
  // Estrella aporta lo que solo ella oyó (la pista estaba en el Día 3: «Romío habló en lo oscuro»).
  {who:"estrella",pos:"estrado",mood:"think",wait:500,text:"...Abogado. Estrella se acuerda de algo."},
  {who:"estrella",mood:"serious",text:"En lo oscuro, Romío habló. No a Estrella. Hacia abajo. Hacia la concha. Bajito. Riéndose."},
  {who:"estrella",mood:"fear",speed:"drama",text:"«Sóplame esta, Ratón...[p] El 30, a la calle.»"},
  {who:"pio",pos:"estrado",mood:"fear",wait:600,text:"(Susurra) ..."},
  // El último bastión de Penna, razonable: el punzón «perdido hace una semana».
  {who:"fiscal",pos:"fiscalia",mood:"sweat",wait:500,text:"..."},
  {who:"fiscal",pose:"cruzado",text:"Es una reconstrucción impecable, Valdivia. Y la fiscalía no acusa por reconstrucciones."},
  {who:"fiscal",pose:"point",text:"El testigo dice que el punzón se le perdió hace una semana. Cualquiera de ese teatro pudo tenerlo esa noche."},
  {cmd:"present", who:"fiscal", pos:"fiscalia", pose:"alto", tab:"pruebas", answer:"cuaderno",
   text:"¿Tiene algo que diga que ese punzón estaba en las manos del testigo el 12 de junio?",
   prompt:"¿Qué prueba que Pío tenía su punzón el día de la función?",
   wrong:[{who:"fiscal",pos:"fiscalia",pose:"cafe",text:"Eso no dice nada de quién tenía el punzón ese día."},
          {who:"jueza",mood:"disappoint",damage:true,text:"No responde a la pregunta del fiscal, abogado."}],
   ok:[
    {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Lo dice el testigo, fiscal! ¡De su puño y letra!"},
    {who:"ines",pose:"papel",show:"cuaderno",text:"Su cuaderno. Una hoja por función, cosida antes de que suba el telón. Él mismo me lo explicó."},
    {who:"ines",pose:"point",text:"La hoja del 12 de junio tiene agujeros redondos y parejos. Como todas las de antes."},
    {who:"ines",pose:"point",text:"La de ayer, en cambio, la cosió con un clavo. Chuecos. ¡El punzón lo perdió [r]después[/r] del 12, no antes!"},
    {who:"jueza",mood:"serious",text:"Investigador. Usted tiene el punzón."},
    {who:"eduardo",pos:"estrado",mood:"serious",text:"Sí, Su Señoría. Con su permiso. [p]Esta vez lo leo hasta la costura."},
    {who:null,pos:"estrado",sfx:"badum",text:"(Estuardo pasa la punta del punzón por los agujeros de la hoja del 12 de junio. Uno por uno. Calzan todos.)"},
    {who:"eduardo",mood:"shock",text:"...Calza. Perfecto. Como un guante. Un guante de un centímetro."}]},
  {who:"pio",pos:"estrado",mood:"fear",wait:800,text:"(Susurra) ..."},
  {cmd:"breakdown", who:"pio"},
  {cmd:"music", track:"tristeza"},
  {who:"pio",pos:"estrado",mood:"cry",text:"¡TREINTA Y CINCO AÑOS!"},
  {who:"jueza",mood:"shock",anim:"hit",text:"¡...!"},
  {who:"ines",pos:"defensa",mood:"shock",text:"(Su voz. Es la primera vez que la oigo.)"},
  {who:"pio",pos:"estrado",mood:"cry",text:"Treinta y cinco años soplándole a otros las palabras. Las mías se me fueron en un estreno, en el 90."},
  {who:"pio",mood:"cry",text:"Me quedé en la concha. Y después me quedé en el foso. Era lo único que tenía. Eso y mis cuadernos."},
  {who:"pio",mood:"down",text:"Esa mañana los vi caer al camión. Uno por uno. «Nadie lee lo que anota un apuntador», me dijo."},
  {who:"pio",mood:"down",text:"Y en la noche cayó a un palmo de mí. Y se rio. «Sóplame esta, Ratón.»"},
  {who:"pio",mood:"cry",text:"Apagué la lamparita. Tenía el punzón en el bolsillo. Recién había cosido la hoja de la función."},
  {who:"pio",mood:"cry",wait:600,text:"Le soplé su última línea. Y no la anoté. Es la única función que no anoté."},
  {who:"pio",mood:"down",text:"Estrella. [p]Perdóneme. Dejé que la culparan dos días. No tuve voz para decirlo."},
  {who:"estrella",pos:"estrado",mood:"cry",wait:600,text:"..."},
  {who:"rosa",voz:true,name:"Rosa",text:"Tus cuadernos están en mi camarín, Pío. Tres cajas. Los estoy secando con la plancha."},
  {who:"pio",pos:"estrado",mood:"cry",text:"(Susurra) ...Gracias, Rosita."},
  {who:"ines",pos:"defensa",mood:"down",text:"(Nadie en la sala dijo nada. Ni la galería. Ni Penna.)"},
  {who:"fiscal",pos:"fiscalia",mood:"respect",wait:500,text:"..."},
  {who:"fiscal",mood:"respect",text:"Su Señoría. La fiscalía retira la acusación contra Estrella Fugaz. Y pide la detención de Pío Susurro."},
  {who:"fiscal",mood:"respect",text:"Y deja constancia: la defensa encontró el arma, el lugar y la mano. En ese orden. Yo no."},
  {who:"jueza",mood:"serious",text:"Así se ordena. Pío Susurro quedará detenido. En cuanto al acusado..."},
  {cmd:"verdict", text:"NO CULPABLE", good:true},
  {cmd:"music", track:"victoria"},
  {who:"estrella",pos:"estrado",mood:"cry",text:"Estrella... está libre. [p]Y por primera vez en cuatro días, no sabe qué decir."},
  {who:"chayo",pos:"defensa",mood:"happy",sfx:"foto",text:"[f]¡Clic! Para el álbum. Sin flash. Bueno, con flash."},
  // ===== EPÍLOGO =====
  {cmd:"location", text:"Una semana después\nTeatro El Telón de Aquiles", pos:"hall"},
  {who:"chayo",pos:"hall",mood:"smile",text:"Funciones de nuevo. Llenas. Los del estacionamiento se echaron para atrás. «Mala prensa», dijeron."},
  {who:"telmo",pos:"hall",mood:"solemn",text:"[Ante la prensa] El teatro sigue. Por ahora. [Pausa] Con un apuntador menos. Y una lamparita encendida en su honor."},
  {who:"eduardo",pos:"hall",mood:"smile",text:"¡Valdivia! Mire: anteojos. Me los regaló la señorita Chayo. «Para leer hasta la página cuatro», dijo."},
  {who:"chayo",pos:"hall",mood:"smug",text:"Y la cinco. Que viene con regalo la cinco."},
  {who:"rosa",pos:"hall",mood:"smile",text:"Ya se secaron todos los cuadernos, mijito. Se los llevo a Pío los domingos. Uno por visita."},
  {who:"rosa",pos:"hall",mood:"sad",text:"Me pidió uno en blanco. Dice que va a anotar las visitas. Una hoja por domingo."},
  {who:"atilio",pos:"hall",mood:"proud",text:"Y yo le cosí uno con mi punzón de utilería. Doscientos gramos. De lata. No corta nada."},
  {cmd:"location", text:"Escenario · Fin del último acto", pos:"escenario"},
  {who:"estrella",pos:"escenario",mood:"diva",text:"Esta noche, Tuyeta vuelve a morirse. Bonito. Por si es la última vez."},
  {who:"estrella",pos:"escenario",mood:"smile",text:"Y esta función va para alguien que se sabe todos los versos y nunca dijo ninguno en voz alta."},
  {who:null,pos:"escenario",sfx:"murmullo",text:"(Aplausos. Larguísimos. En la concha, vacía, la lamparita sigue encendida.)"},
  {who:"ines",pos:"escenario",mood:"think",text:"(Telmo la deja así ahora. Toda la función. Incluso en el apagón.)"},
  {cmd:"negro", ms:1200, pos:"negro"},
  {who:null,pos:"negro",text:"FIN DEL CASO 3 — «El último acto»."},
  {cmd:"end"},
];

return {titulo:"El último acto", numero:3, guardado:5,
  intro:"Frente a una sala llena, Tuyeta le clava una daga de utilería a Romío. Cae el telón. Romío no se levanta.",
  FISCAL:"fiscal", CHARS, BGLABELS, EVIDENCE, EVIMG, EVX, PROFILES, INV, CROSS, SCRIPT};
})());
