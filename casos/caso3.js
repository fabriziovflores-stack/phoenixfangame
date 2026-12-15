/* =====================================================================
   ACTA CERO — CASO 3: «EL ÚLTIMO ACTO»
   Versión 12 (11 de diciembre de 2026): el muerto que bailó. Diseñada con la skill v9 y el método documentado de Takumi.
   Expediente completo (verdad, cronología, pruebas, deducciones y auditoría): docs/caso3-v12-expediente.md
   Teatro «El Telón de Aquiles», Valparaíso. Obra: «Romío y Tuyeta». Última función antes de la demolición.

   LA VERDAD (no se muestra en el juego):
   21:55 Fausto Galán (dueño, el Romío de la obra, 1,88 m) despide a Estrella con una carta bajo la puerta. 21:58 en el pasillo le grita
   a TELMO BAMBALINA (director y luces, 1,92 m, bufanda morada, fue Romío en 1986) que mañana entran las máquinas y que el baúl y la
   vitrina del 86 van a la basura: «¡SE ACABÓ!» (queda en la grabadora de Chayo, que entrevista a Estrella en la sala verde).
   22:03 Fausto baja al foso con la daga de acero de 1986; Telmo lo sigue (lo capta, al fondo, el flash de Chayo). 22:05 Estrella se
   acuesta en el sepulcro (crujen las tablas; Atilio prende la niebla). En el foso discuten: «Yo no te voy a dejar, Fausto. [Pausa.]».
   22:06 Telmo lo apuñala (no lo planeó). Pío, que vive escondido en el foso, lo anota todo desde su catre sin ver caras.
   22:10 Telmo sube el cuerpo con el montacargas DENTRO del sepulcro hueco (con la daga de 1986). Se pone su traje y su máscara del 86
   (naftalina) y deja el tablero de luces en modo memoria. 22:20–22:41 baila él; al besar a Tuyeta le susurra su verso del 86 («Por ti,
   Tuyeta, hasta la muerte es mía»; Fausto lo había cortado del libreto: Romío no dice nada). 22:41:03 la cápsula de Atilio (betarraga y
   menta, mancha la piel una semana) le revienta en el pecho. Nadie aprieta el apagón: dura 20 s. A oscuras saca el cuerpo por la tapa
   lateral, lo deja en la marca y baja al foso. Tira el traje en un rincón (junto al catre de Pío, sin saberlo) y vuelve a la cabina.
   Penna acusa SIEMPRE a Estrella (después, con un cómplice). La sospecha sobre otros la levantan la defensa, los testigos y el jugador.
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
const EVIMG = {credencial:"assets/pruebas/credencial.png", programa:"assets/pruebas/programa.png", fotos:"assets/pruebas/fotos3.png",
  grabacion:"assets/pruebas/grabadora.png", despido:"assets/pruebas/carta.png", paramedico:"assets/pruebas/paramedico.png",
  daga:"assets/pruebas/daga.png", daga86:"assets/pruebas/daga86.png", plano:"assets/pruebas/plano-teatro.png",
  cuaderno:"assets/pruebas/cuaderno.png", autopsia:"assets/pruebas/autopsia.png", traje:"assets/pruebas/traje.png",
  hoja12:"assets/pruebas/hoja12.png", direccion:"assets/pruebas/bitacora.png", libreto:"assets/pruebas/libreto.png",
  flash:"assets/pruebas/flash.png"};
/* Las fichas dan datos, no conclusiones (pauta del dueño) */
const EVX = {
  programa:  {id:"programa", icon:"🎭", name:"Programa de mano", tipo:"Impreso", origen:"Butaca de la platea, fila doce",
              desc:"«Romío y Tuyeta». Intermedio: 21:50 a 22:20. Último acto: 22:20. Romío: Fausto Galán. Tuyeta: Estrella Fugaz. Nodriza: Rosa Espina. Dirección y luces: Telmo Bambalina (Romío en 1986). Utilería: Atilio Trezzo. Apuntador: Pío Susurro."},
  fotos:     {id:"fotos", icon:"📷", name:"Fotos de Chayo", tipo:"Fotografías", origen:"Cámara de Chayo, fila doce",
              desc:"Hora del reloj de la cámara. Foto 1 (22:41:03): Tuyeta clava la daga en el pecho de Romío; le revienta una mancha roja. Hay niebla. Foto 2 (22:41:23, sube el telón): Romío en el piso, al pie del sepulcro, boca arriba. Tuyeta sigue tendida sobre el sepulcro."},
  grabacion: {id:"grabacion", icon:"🎙️", name:"Grabación de la entrevista", tipo:"Audio", origen:"Grabadora de Chayo",
              desc:"Entrevista a Estrella Fugaz en la sala verde, de 21:52 a 22:03. A las 21:58 se oye a lo lejos un grito de hombre: «¡SE ACABÓ!». Enseguida, Estrella: «Uy. Alguien quedó sin función». A las 22:03, un «¡clic!» y se corta."},
  despido:   {id:"despido", icon:"✉️", name:"Carta de despido", tipo:"Carta", origen:"Estrella Fugaz",
              desc:"«Tuyeta: después de hoy, se acabó. Recoge tus cosas. F.G.». Sin fecha ni hora. Estaba en un sobre, bajo la puerta del camarín de Estrella."},
  paramedico:{id:"paramedico", icon:"🩺", name:"Informe del paramédico", tipo:"Documento", origen:"Investigador Estuardo",
              desc:"Hoja 1: «Llegada: 22:45. Hombre de 38 años, sin pulso. Una herida en el pecho». Hoja 2: «Herida plana, de 3 cm. La sangre alrededor está seca y oscura. En el traje y en la piel, ni rastro de sangre falsa»."},
  daga:      {id:"daga", icon:"🗡️", name:"Daga de utilería", tipo:"Utilería", origen:"Escenario",
              desc:"Hoja plana de 3 cm que se esconde en el mango al apretarla y revienta una cápsula de sangre falsa. Cápsula reventada. Receta nueva de Atilio: betarraga y menta. «Mancha la piel una semana», según él."},
  daga86:    {id:"daga86", icon:"⚔️", name:"Daga de 1986", tipo:"Arma", origen:"Dentro del sepulcro, que es hueco",
              desc:"Daga de acero del montaje de 1986, la que copió la de utilería. Hoja plana de 3 cm, fija. Manchada de sangre. Estaba en la vitrina del hall."},
  plano:     {id:"plano", icon:"🗺️", name:"Plano del teatro", tipo:"Plano policial", origen:"Investigador Estuardo",
              desc:"Puestos en el último acto, según cada uno. Tuyeta: sobre el sepulcro. Romío: en su marca, al pie. Atilio: pata izquierda (palanca de la niebla). Rosa: pata derecha. Pío: concha. Telmo: cabina de luces, al fondo de la sala, a 20 metros del escenario.",
              ver:"assets/pruebas/plano-teatro-grande.png"},
  cuaderno:  {id:"cuaderno", icon:"📓", name:"Cuaderno del apuntador", tipo:"Cuaderno", origen:"Pío Susurro",
              desc:"Una hoja por función, cosida a mano, con la hora de cada cosa. «Hora de la radio», dice la tapa. Falta la hoja del 12 de junio: solo quedan los agujeros del hilo."},
  autopsia:  {id:"autopsia", icon:"📄", name:"Informe de autopsia", tipo:"Documento", origen:"Servicio Médico Legal",
              desc:"Fausto Galán, 38 años. Muerte: entre las 21:55 y las 22:10. Una sola herida, en el pecho: plana, de 3 cm. Coincide con la daga de 1986."},
  traje:     {id:"traje", icon:"🧥", name:"Traje de Romío del 86", tipo:"Vestuario", origen:"Debajo de un catre, en el foso",
              desc:"Etiqueta: «Vestuario 1986 — Romío». Adentro, una máscara. Huele a naftalina. En el pecho, una mancha rosada que huele a menta. Muy largo y muy angosto: cintura de 70 cm; para alguien de más de 1,85 m."},
  hoja12:    {id:"hoja12", icon:"📃", name:"Hoja del 12 de junio", tipo:"Hoja de cuaderno", origen:"Pío Susurro",
              desc:"Hora de la radio. «22:03 bajan dos al foso. 22:05 crujen las tablas arriba: Tuyeta al sepulcro. 22:05 abajo discuten F.G. y otro, grave. 22:06 un golpe. Silencio. 22:10 sube el montacargas. 22:12 alguien abre el baúl. 22:15 yo a la concha. 22:41 telón. Apagón largo, larguísimo. Algo se arrastra al lado de la concha»."},
  direccion: {id:"direccion", icon:"📔", name:"Cuaderno de dirección", tipo:"Cuaderno", origen:"Telmo Bambalina",
              desc:"Escena de la tumba: «22:41 Daga. Telón. Apagón: CINCO segundos, a mano. ¡Ni uno más!». Nota pegada: «Tablero nuevo: si nadie aprieta, el apagón vuelve solo a los 20 segundos. ¡OJO!»."},
  libreto:   {id:"libreto", icon:"📘", name:"Libreto de Fausto", tipo:"Libreto", origen:"Camarín de Fausto Galán",
              desc:"Libreto 2026, corregido a mano por Fausto. Escena de la tumba: «Romío besa a Tuyeta. NO dice nada. (Los versos del 86, afuera. F.G.)»."},
  flash:     {id:"flash", icon:"📸", name:"Foto del flash", tipo:"Fotografía", origen:"Cámara de Chayo",
              desc:"Reloj de la cámara: 22:03. Estrella guiña un ojo en la sala verde. Al fondo, por la puerta abierta, el pasillo: Romío, de espaldas, baja la escalera del foso. Detrás de él, un brazo largo y la punta de una bufanda morada."},
};
const PROFILES = [
  {id:"ines",    who:"ines",    name:"Justo Valdivia",  desc:"Defensor penal público. Su tercer caso."},
  {id:"chayo",   who:"chayo",   name:"Rosario «Chayo» Catalán", desc:"Fotógrafa del diario de la universidad. Estaba en la fila doce. En el intermedio entrevistó a Estrella."},
  {id:"estrella",who:"estrella",name:"Estrella Fugaz",  desc:"El acusado. Nombre artístico. 24 años, 1,75 m. Hace de Tuyeta. Habla de sí en tercera persona: nunca dice «yo»."},
  {id:"fausto",  who:"fausto",  name:"Fausto Galán",    desc:"La víctima. Actor de teleseries y dueño del teatro. Hacía de Romío. Mide 1,88 m."},
  {id:"eduardo", who:"eduardo", name:"Eduardo Estuardo",desc:"Investigador de la Brigada de Homicidios. A cargo del caso. Lo anota todo. Leerlo, no tanto."},
  {id:"fiscal",  who:"fiscal",  name:"Máximo Penna",    desc:"Fiscal. Justo le ganó una vez. No piensa dejar que pase de nuevo."},
  {id:"jueza",   who:"jueza",   name:"Prudencia Fallo", desc:"Jueza. Exige prueba para cada afirmación."},
  {id:"telmo",   who:"telmo",   name:"Telmo Bambalina", desc:"Director y encargado de luces. 60 años, 1,92 m. Fue Romío en 1986. Nunca se saca la bufanda. Dice sus acotaciones en voz alta.", hidden:true},
  {id:"atilio",  who:"atilio",  name:"Atilio Trezzo",   desc:"Utilero y encargado de la niebla. 1,90 m y 84 kilos: lo dice cada vez que puede. Lo pesa todo.", hidden:true},
  {id:"pio",     who:"pio",     name:"Pío Susurro",     desc:"Apuntador desde 1990. Mide 1,55 m. Solo susurra. Anota cada función en un cuaderno.", hidden:true},
  {id:"rosa",    who:"rosa",    name:"Rosa Espina",     desc:"Actriz, 70 años. Hace de la nodriza. Le dice «mijito» a todo el mundo. Reparte queque.", hidden:true},
];

/* ---------- INVESTIGACIÓN (formato en js/investigacion.js) ---------- */
const INV = {
  /* ===================== DÍA 1 ===================== */
  // Meta: saber qué pasó en el último acto. Todo apunta a Estrella (la daga, la carta, «lo maté»). Se siembran: la hora de las fotos,
  // la grabación, la hoja 2 del paramédico, la cápsula que mancha, el apagón «de cinco segundos», el sepulcro hueco, Romío mudo.
  dia1: {
    start:"locutorio", music:"investigacion", fecha:"13 de junio", hora:9*60, paso:25,
    done:{ev:["fotos","grabacion","programa","despido","paramedico","daga","daga86","plano","cuaderno"],
          flags:["habla_estrella","t_noche","a_daga","a_sepulcro","pi_noche","r_noche","habla_penna"]},
    hints:{
      despido:"(Estrella tiene algo que no me ha mostrado. Lo aprieta cada vez que nombro a Fausto.)",
      fotos:"(Chayo estuvo en la platea con su cámara. Tengo que ver qué sacó.)",
      grabacion:"(Chayo entrevistó a Estrella en el intermedio. Seguro que grabó algo.)",
      programa:"(En la platea quedaron cosas de anoche. Las butacas, por ejemplo.)",
      paramedico:"(La carpeta de investigación la tiene Estuardo. Está en el escenario.)",
      daga:"(La carpeta de investigación la tiene Estuardo. Está en el escenario.)",
      daga86:"(La carpeta de investigación la tiene Estuardo. Está en el escenario.)",
      plano:"(Estuardo estaba dibujando un plano. Debería pedírselo.)",
      cuaderno:"(Hay alguien en la concha del apuntador. Anota todo, dicen.)",
      habla_estrella:"(Estrella todavía no me cuenta qué pasó en el último acto.)",
      t_noche:"(El director estaba en la entrada. Quiero saber dónde estaba él esa noche.)",
      a_daga:"(El utilero conoce esa daga mejor que nadie. Quiero que me la muestre.)",
      a_sepulcro:"(El sepulcro... ¿cómo es por dentro? El utilero debe saberlo.)",
      pi_noche:"(El apuntador estuvo en la concha toda la función. ¿Qué oyó?)",
      r_noche:"(La nodriza estaba en los camarines en el intermedio. Me invitó a la sala verde.)",
      habla_penna:"(Penna está en la fiscalía. Mejor saber hoy lo que va a decir mañana.)"},
    end:[{cmd:"negro", ms:900, pos:"negro"},
         {who:"ines",pos:"negro",mood:"think",text:"(Trescientas personas vieron a Tuyeta clavar la daga. Y adentro del sepulcro había otra, de verdad.)"},
         {who:"ines",pos:"negro",mood:"think",text:"(Una carta de despido. Un grito en el pasillo. Y mi cliente diciendo «lo maté».)"},
         {who:"ines",pos:"negro",mood:"serious",text:"(Pero hay cosas que no calzan. Y mañana, Penna no me va a dar tiempo de pensarlas.)"}],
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
            {who:"estrella",mood:"down",text:"Estrella se acostó en el sepulcro a las diez y cinco. Le pidió a Atilio niebla tibia. Y se durmió. De verdad."},
            {who:"estrella",mood:"think",text:"Al ratito el sepulcro tembló. Siempre tiembla cuando Atilio prende la máquina. Estrella siguió durmiendo."},
            {who:"estrella",mood:"think",text:"Despertó cuando Romío la besó. Le susurró algo al oído. Solo alcanzó a oír el final: «...mía»."},
            {who:"estrella",mood:"down",text:"Después, el verso de Tuyeta. La daga. Estrella apretó con todas sus fuerzas. Y sintió que algo cedía."},
            {who:"estrella",mood:"cry",text:"Cayó el telón. Oscuro. Estrella se quedó muerta, como Tuyeta. Y cuando subió la luz... Romío no se levantó."},
            {who:"estrella",mood:"cry",flag:"habla_estrella",text:"La daga falló, abogado. Estrella lo mató. Se lo dijo a los carabineros anoche, entre lágrimas."},
            {who:"ines",mood:"sweat",text:"(Lo dijo ella misma. A la policía. Penna ya debe tenerlo escrito.)"}]},
          {id:"s_carta", who:"estrella", t:"Lo que aprieta en la mano", req:{flags:["habla_estrella"]}, lines:[
            {who:"ines",text:"Estrella. Desde que entré, tiene algo apretado en la mano."},
            {who:"estrella",mood:"sad",wait:500,text:"..."},
            {who:"estrella",mood:"cry",evidence:"despido",text:"Fausto despidió a Estrella. Con una carta. Bajo la puerta, como a una empleada."},
            {who:"estrella",mood:"down",text:"Estrella la encontró al volver de la entrevista con su amiga. A las tres. Las diez y tres."},
            {who:"estrella",mood:"cry",text:"Lloró todo el pasillo. Y después se fue a morir al sepulcro. Como Tuyeta. Por oficio."},
            {who:"ines",mood:"sweat",flag:"s_carta",text:"(Un motivo. Escrito y firmado. Penna va a hacer una fiesta con esto.)"}]},
          {id:"s_fausto", who:"estrella", t:"Fausto Galán", req:{flags:["s_carta"]}, lines:[
            {who:"estrella",mood:"disdain",text:"Fausto Galán no ensayaba. Llegaba, se miraba al espejo y pedía aplausos."},
            {who:"estrella",mood:"down",text:"Le cortó a Romío todos los versos de don Telmo. «Versos de viejo», decía. Romío ahora besa mudo."},
            {who:"ines",mood:"think",text:"¿Mudo? Pero usted dijo que le susurró algo."},
            {who:"estrella",mood:"think",text:"...Sí. Qué raro, ¿no? Estrella pensó que lo había vuelto a poner. Por ser la última noche."},
            {who:"ines",mood:"think",text:"(Un Romío que no habla... y que esa noche habló.)"}]},
        ],
        present:{estrella:{
          daga:[{who:"estrella",mood:"fear",text:"No. Guárdela. Estrella no quiere verla nunca más."}],
          daga86:[{who:"estrella",mood:"shock",text:"¿Esa estaba adentro del sepulcro? ¿Debajo de Estrella? ...Estrella va a vomitar."}],
          fotos:[{who:"estrella",mood:"sad",text:"Qué linda salió Tuyeta. Y qué fea su cara cuando subió el telón."}],
          despido:[{who:"estrella",mood:"cry",text:"Guárdela usted, abogado. Estrella ya se la sabe de memoria."}],
          default:[{who:"estrella",mood:"down",text:"Estrella no entiende de esas cosas, abogado."}]}}},

      hall:{name:"Teatro El Telón de Aquiles — entrada", req:{flags:["habla_estrella"]}, moves:["locutorio","platea","comisaria"],
        enter:[{who:"ines",mood:"think",text:"(Un afiche enorme: «Romío y Tuyeta. Última temporada». Alguien le pegó encima, a mano: «Gracias, Valparaíso».)"}],
        people:[{who:"telmo",
           hello:[{who:"telmo",name:"???",mood:"drama",text:"[Un hombre altísimo, con bufanda, mira el afiche. Se lleva la mano al pecho.]"},
                  {who:"telmo",name:"???",mood:"solemn",text:"Cuarenta años. [Pausa] Y termina así. Con un muerto y un afiche."},
                  {who:"ines",text:"Buenos días. Soy el abogado de Estrella Fugaz."},
                  {who:"telmo",mood:"proud",meet:"telmo",text:"Telmo Bambalina. Director. Y luces. [Se inclina] Y escenografía. Y boletería, los martes."},
                  {who:"ines",mood:"sweat",text:"(Dice las acotaciones en voz alta. Como si estuviera leyendo su propio libreto.)"}],
           back:[{who:"telmo",mood:"solemn",text:"[Entra el abogado. El director se ajusta la bufanda, por costumbre.]"}]}],
        examine:[
          {id:"afiche", t:"El afiche", area:[70,50,100,110], lines:[
            {who:"ines",mood:"think",text:"(«Última temporada». Debajo, en letra chica: «Pronto: Estacionamientos del Puerto».)"}]},
          {id:"boleteria", t:"La boletería", area:[0,60,60,110], lines:[
            {who:"ines",mood:"think",text:"(Cerrada. Un cartel: «Funciones suspendidas». Y otro, más viejo: «No hay devoluciones».)"}]},
          {id:"vitrina", t:"La vitrina", area:[170,44,80,56], lines:[
            {who:"ines",mood:"think",text:"(«Romío y Tuyeta, 1986». Un Romío flaquísimo, con máscara, en la misma pose del baile. Abajo: «Telmo Bambalina».)"},
            {who:"ines",mood:"think",flag:"vio_vitrina",text:"(Al lado, en el terciopelo, la silueta de una daga marcada en el polvo. La daga no está.)"}]},
          {id:"flores", t:"Las flores", area:[170,100,80,44], lines:[
            {who:"ines",mood:"down",text:"(Velas y flores bajo la foto de Fausto Galán. Una tarjeta: «De tu teatro». Sin firma.)"}]},
        ],
        talk:[
          {id:"t_noche", who:"telmo", t:"Esa noche", lines:[
            {who:"telmo",mood:"proud",text:"Yo estaba en la cabina de luces. Al fondo de la sala. Arriba. Como Dios, pero con bufanda."},
            {who:"telmo",mood:"drama",text:"22:41: la daga. Bajo el telón y apago todo. Cinco segundos de oscuridad. [Pausa] Ni uno más."},
            {who:"telmo",mood:"serious",text:"Lo aprieto yo, a mano. Más de cinco, el público se pone nervioso. Y un público nervioso tose."},
            {who:"ines",mood:"think",flag:"t_noche",text:"(Cinco segundos de oscuridad. Y cuando volvió la luz, Romío ya no se levantó.)"}]},
          {id:"t_fausto", who:"telmo", t:"Fausto Galán", req:{flags:["t_noche"]}, lines:[
            {who:"telmo",mood:"solemn",text:"Compró el teatro hace cinco años. Prometió no venderlo nunca. [Pausa] Era actor. Mentía con oficio."},
            {who:"telmo",mood:"angry",text:"[Se ajusta la bufanda] Estacionamientos. Cuatro pisos. Encima de cuarenta años de funciones."},
            {who:"ines",text:"¿Usted lo vio esa noche?"},
            {who:"telmo",mood:"read",text:"Lo vi bailar. Desde la cabina. [Pausa] Bailó como nunca. Por fin entendió mi escena."}]},
          {id:"t_vitrina", who:"telmo", t:"La vitrina del 86", req:{flags:["vio_vitrina"]}, lines:[
            {who:"telmo",mood:"proud",text:"Mi Romío. Mil novecientos ochenta y seis. Pesaba sesenta kilos y tenía todo el pelo."},
            {who:"telmo",mood:"down",text:"La daga era la original. De acero. Atilio copió de ella la de utilería. [Pausa] Ahora la tiene la policía."},
            {who:"ines",text:"La encontraron dentro del sepulcro."},
            {who:"telmo",mood:"shame",text:"[Mira hacia otro lado] Eso me dijeron. Qué cosa más horrible. Qué cosa... más horrible."}]},
        ],
        present:{telmo:{
          daga86:[{who:"telmo",mood:"down",text:"[Pausa larga] Mi daga. Treinta y ocho años en esa vitrina. Y la sacan para esto."}],
          fotos:[{who:"telmo",mood:"proud",text:"La escena de la tumba. Mi escena. [Pausa] La foto está bien. La luz, mejor."}],
          despido:[{who:"telmo",mood:"sad",text:"Fausto despedía gente como quien bota papeles. A mí me iba a despedir con el edificio entero."}],
          default:[{who:"telmo",mood:"read",text:"[Lo mira por encima de los anteojos. No dice nada. Eso también es una respuesta.]"}]}}},

      platea:{name:"Platea", req:{flags:["t_noche"]}, moves:["hall","escenario"],
        enter:[{who:"ines",mood:"think",text:"(Trescientas butacas vacías. Desde aquí, el escenario parece una caja de música.)"}],
        people:[{who:"chayo",
           hello:[{who:"chayo",mood:"serious",text:"Fila doce, butaca catorce. Aquí estaba yo. Con la cámara."},
                  {who:"chayo",mood:"smug",text:"Saqué fotos toda la función. Sin flash. Bueno, en el intermedio se me escapó uno. El acomodador me odia."}],
           back:[{who:"chayo",mood:"smile",text:"¿Necesitas otra foto? Tengo como doscientas."}]}],
        examine:[
          {id:"butaca", t:"Una butaca", area:[150,150,60,40], lines:[
            {who:"ines",mood:"think",evidence:"programa",text:"(Un programa de mano olvidado en la fila doce. Con el reparto completo.)"},
            {who:"chayo",mood:"smile",text:"Ese es el mío. Mira: «Telmo Bambalina, Romío en 1986». Lo pone en todos los programas desde hace treinta años."}]},
          {id:"escenario_lejos", t:"El escenario", area:[60,20,136,120], lines:[
            {who:"ines",mood:"think",text:"(Al fondo, a mis espaldas, arriba, está la cabina de luces. De ahí al escenario hay como veinte metros.)"}]},
        ],
        talk:[
          {id:"c_fotos", who:"chayo", t:"Las fotos", lines:[
            {who:"chayo",mood:"happy",text:"Elegí las dos importantes. La daga y cuando subió el telón. Mi cámara marca la hora al segundo."},
            {who:"chayo",mood:"serious",evidence:"fotos",text:"Tómalas. Revisé cada una. Dos veces. Bueno, una y media."},
            {who:"ines",mood:"think",text:"(Foto 1: la daga, y una mancha roja que revienta en el pecho de Romío. Foto 2: Romío en el suelo.)"},
            {who:"chayo",mood:"worried",flag:"c_fotos",text:"Cuando subió el telón, Estrella se levantó y gritó. Gritó tan fuerte que se me cayó la cámara."}]},
          {id:"c_grabacion", who:"chayo", t:"La entrevista", req:{flags:["c_fotos"]}, lines:[
            {who:"chayo",mood:"think",text:"La entrevisté en la sala verde, en el intermedio. Grabé todo. Soy periodista, Justo. Bueno, casi."},
            {who:"chayo",mood:"surprise",evidence:"grabacion",text:"¡Hasta quedó el grito de Fausto! Lejos, pero se oye. Estrella estaba al lado mío, muerta de susto."},
            {who:"chayo",mood:"embarrassed",text:"Y al final, mi clic. El flash que se me escapó. Salió Estrella con un ojo cerrado. Ni la he mirado."},
            {who:"ines",mood:"think",text:"(Fausto gritando «¡se acabó!» en el intermedio. ¿A quién?)"}]},
        ],
        present:{chayo:{
          fotos:[{who:"chayo",mood:"smug",text:"Mi obra maestra. Algún día van a estar en un museo. O en un expediente."}],
          grabacion:[{who:"chayo",mood:"blush",text:"No la escuches entera. Al principio me tiemblan las preguntas."}],
          default:[{who:"chayo",mood:"think",text:"Mmm... no sé qué tiene eso que ver, Justo."}]}}},

      escenario:{name:"Escenario", req:{flags:["c_fotos"]}, moves:["platea","concha","salaverde"],
        people:[{who:"eduardo", req:{not:["edu_fue"]},
                 back:[{who:"eduardo",mood:"sweat",text:"¿Otra vez, Valdivia? Mire todo lo que quiera. Pero con las manos atrás."}]},
                {who:"atilio", req:{flags:["edu_fue"]},
                 hello:[{who:"atilio",name:"???",mood:"think",text:"Seiscientos gramos de sepulcro de cartón... no. Ochocientos. Con las flores."},
                        {who:"atilio",mood:"surprise",meet:"atilio",text:"¡El abogado! Atilio Trezzo, utilero. Un noventa. Ochenta y cuatro kilos. Me pesé esta mañana."},
                        {who:"ines",mood:"sweat",text:"(No le pregunté.)"}],
                 back:[{who:"atilio",mood:"proud",text:"¿Viene a pesar algo? Traje la balanza."}]}],
        enter:[{who:"eduardo",name:"???",mood:"serious",text:"¡Alto ahí! Escena del crimen. No pasa n..."},
               {who:"eduardo",mood:"shock",text:"¡Valdivia! ¡El de la lucha libre y el de la casona!"},
               {who:"eduardo",mood:"smile",text:"Edu Estuardo. Otra vez juntos. A este paso me va a tener que invitar a su matrimonio."}],
        examine:[
          {id:"sepulcro", t:"El sepulcro", area:[88,88,84,38], lines:[
            {who:"ines",mood:"think",text:"(Un sepulcro de cartón piedra con flores y velas. Arriba durmió Tuyeta todo el último acto.)"},
            {who:"ines",mood:"think",text:"(Abajo, al ras del piso, por el lado de la marca de Romío, tiene una tapa. Se abre como una puertita.)"}]},
          {id:"marca", t:"La marca de tiza", area:[72,127,112,9], lines:[
            {who:"ines",mood:"think",text:"(La silueta de Romío en tiza, al pie del sepulcro. Justo al lado de esa tapa.)"}]},
          {id:"concha1", t:"La concha", area:[112,136,32,16], lines:[
            {who:"ines",mood:"think",text:"(Una concha de madera al borde del escenario. Adentro, una lucecita. Ahí se esconde el apuntador.)"}]},
          {id:"luces", t:"La luz azul", area:[90,0,80,50], lines:[
            {who:"ines",mood:"think",text:"(Un foco que alumbra el sepulcro. Lo maneja alguien desde la cabina, al fondo de la sala.)"}]},
        ],
        talk:[
          {id:"e_caso", who:"eduardo", t:"El caso", lines:[
            {who:"eduardo",mood:"smile",text:"Mire, Valdivia, este es facilito. El acusado cambió la daga de utilería por una de verdad."},
            {who:"eduardo",mood:"write",evidence:"daga86",text:"Esta. La de 1986, de la vitrina del hall. La encontré yo. Adentro del sepulcro, que es hueco."},
            {who:"eduardo",mood:"serious",evidence:"daga",text:"Y esta es la de utilería. Estaba tirada en el escenario. La hoja se esconde: no corta ni un queque."},
            {who:"eduardo",mood:"smile",evidence:"paramedico",text:"Y el informe del paramédico. No lo he leído entero, pero es clarito: sangre fresca por todos lados."},
            {who:"ines",mood:"think",flag:"e_caso",text:"(La hoja 1 dice «una herida en el pecho». ...Hay una hoja 2. ¿La habrá leído?)"}]},
          {id:"e_plano", who:"eduardo", t:"Dónde estaba cada uno", req:{flags:["e_caso"]}, lines:[
            {who:"eduardo",mood:"write",evidence:"plano",text:"Lo dibujé yo. Con regla. Dónde estaba cada uno en el último acto, según cada uno."},
            {who:"eduardo",mood:"serious",text:"Y a un brazo de Romío, una sola persona: la que estaba arriba del sepulcro. Fácil."},
            {who:"eduardo",mood:"smile",flag:"edu_fue",text:"Bueno, me voy a la fiscalía. A leer... digo, a escribir. El utilero se queda. ¡No toque nada!"}]},
          {id:"a_daga", who:"atilio", t:"La daga de utilería", lines:[
            {who:"atilio",mood:"proud",text:"¿La daga? Obra mía. Copiada al milímetro de la original del 86. Mire."},
            {who:"atilio",mood:"proud",shake:1,text:"[Se la clava en la guata] ¡Splash! La hoja se esconde y revienta la cápsula. Ni un rasguño."},
            {who:"atilio",mood:"smug",text:"Receta nueva, de esta semana: betarraga y menta. Huele rico y parece de verdad. Pero ojo:"},
            {who:"atilio",mood:"sweat",text:"Mancha la piel una semana. A don Fausto le reventó en el ensayo general y quedó rosado hasta el domingo."},
            {who:"ines",mood:"sweat",flag:"a_daga",text:"(Y ahora Atilio tiene una mancha rosada en la panza. Él sabrá.)"}]},
          {id:"a_noche", who:"atilio", t:"Esa noche", req:{flags:["a_daga"]}, lines:[
            {who:"atilio",mood:"serious",text:"A las diez y cinco la niña se acostó en el sepulcro y me pidió «niebla tibia». Prendí la máquina."},
            {who:"atilio",mood:"proud",text:"Y no solté la palanca hasta el telón. Si la suelto, la niebla se corta. En treinta años, nunca se cortó."},
            {who:"atilio",mood:"think",text:"Romío entró por el foro, al fondo, con su máscara. Como siempre. Bailó, la besó, ella lo apuñaló. Telón."},
            {who:"ines",mood:"think",text:"(¿Con máscara?)"},
            {who:"atilio",mood:"smile",text:"Escena de baile de máscaras, abogado. Romío no se la saca hasta que muere. Es el chiste de la obra."}]},
          {id:"a_sepulcro", who:"atilio", t:"El sepulcro", req:{flags:["a_daga"]}, lines:[
            {who:"atilio",mood:"think",text:"Hueco. Sin fondo. Está puesto encima del montacargas del foso. De la escena del fantasma del 86."},
            {who:"atilio",mood:"normal",text:"Ya no se usa: Fausto la cortó. Pero el montacargas sigue ahí abajo. Hace un ruido de tren."},
            {who:"ines",mood:"think",flag:"a_sepulcro",text:"(Un sepulcro hueco sobre un montacargas. Y adentro, una daga de verdad.)"}]},
        ],
        present:{atilio:{
          daga86:[{who:"atilio",mood:"serious",text:"La original. De acero. Esa sí corta. Estaba en la vitrina... ¿quién la sacó?"}],
          daga:[{who:"atilio",mood:"proud",text:"Mi niña. Funciona perfecto. Revisada. Pesada: doscientos gramos con cápsula."}],
          paramedico:[{who:"atilio",mood:"think",text:"¿Sangre falsa en el muerto? Ni idea. Yo veo mis cápsulas, no los informes."}],
          default:[{who:"atilio",mood:"think",text:"¿Cuánto pesa eso? Porque si no lo puedo pesar, no le sé decir nada."}]},
          eduardo:{
          paramedico:[{who:"eduardo",mood:"sweat",text:"La hoja 2 la leo después. Primero los titulares. Así trabajan los grandes."}],
          default:[{who:"eduardo",mood:"write",text:"Anotado. ¿Para qué? No sé. Pero anotado."}]}}},

      concha:{name:"Concha del apuntador", req:{flags:["a_daga"]}, moves:["escenario"],
        people:[{who:"pio",
           hello:[{who:"ines",mood:"think",text:"(Hay alguien acurrucado adentro. Un hombre muy bajito, con un cuaderno en las rodillas.)"},
                  {who:"pio",mood:"shy",meet:"pio",text:"(Susurra) Pío Susurro. Apuntador. Más bajito, por favor. Hay eco."}],
           back:[{who:"pio",mood:"whisper",text:"(Susurra) ...Sigo aquí."}]}],
        examine:[
          {id:"abertura", t:"La abertura", area:[30,20,200,70], lines:[
            {who:"ines",mood:"think",text:"(Desde aquí se ve el escenario a ras de las tablas. Los pies de los actores. Nada más.)"}]},
          {id:"lampara", t:"La lamparita", area:[30,90,60,60], lines:[
            {who:"ines",mood:"think",text:"(La lamparita alumbra el libreto. Nada más. Por eso el apuntador no ve caras: ve pies.)"}]},
          {id:"atril", t:"El atril", area:[90,110,120,60], lines:[
            {who:"ines",mood:"think",text:"(Un libreto lleno de anotaciones a lápiz. En la escena de la tumba, Romío no tiene ni una línea.)"}]},
        ],
        talk:[
          {id:"pi_noche", who:"pio", t:"Esa noche", lines:[
            {who:"pio",mood:"whisper",text:"(Susurra) Entré a la concha a las diez y cuarto. Como siempre."},
            {who:"pio",mood:"whisper",text:"(Susurra) En el último acto casi no trabajo. Romío no habla. Tuyeta se sabe su verso desde la cuna."},
            {who:"pio",mood:"down",flag:"pi_noche",text:"(Susurra) Desde aquí solo veo pies. Vi caer los de Romío. Y no se movieron más."}]},
          {id:"pi_cuaderno", who:"pio", t:"El cuaderno", req:{flags:["pi_noche"]}, lines:[
            {who:"pio",mood:"shy",text:"(Susurra) Anoto cada función. Con la hora de mi radio. Desde 1990."},
            {who:"pio",mood:"whisper",evidence:"cuaderno",text:"(Susurra) Puede mirarlo. Pero no lo arrugue."},
            {who:"ines",mood:"think",text:"Falta una hoja. La del 12 de junio. Justo la de anoche."},
            {who:"pio",mood:"sweat",wait:500,text:"(Susurra) ...Se me mojó. La boté."},
            {who:"ines",mood:"think",flag:"pi_cuaderno",text:"(Treinta y seis años sin botar una hoja... y bota justo esa.)"}]},
        ],
        present:{pio:{
          cuaderno:[{who:"pio",mood:"sweat",text:"(Susurra) Ya le dije. Se me mojó."}],
          fotos:[{who:"pio",mood:"down",text:"(Susurra) Desde la concha no se ve así. Se ve más... de abajo."}],
          default:[{who:"pio",mood:"shy",text:"(Susurra) No sé, abogado. Yo solo anoto."}]}}},

      salaverde:{name:"Sala verde", req:{flags:["a_daga"]}, moves:["escenario","hall"],
        people:[{who:"rosa",
           hello:[{who:"rosa",mood:"queque",pose:"queque",meet:"rosa",text:"¡Mijito! Rosa Espina, la nodriza. Siéntese. Hay queque con manjar. Hay para todos y sobra."},
                  {who:"ines",text:"Gracias. Soy el abogado de Estrella."},
                  {who:"rosa",mood:"sad",text:"Pobre niña. Pobre niño. Ay, ya no sé. Coma, mijito, que con hambre no se piensa."}],
           back:[{who:"rosa",mood:"smile",text:"¿Otro pedacito? Usted está muy flaco para defender a nadie."}]}],
        examine:[
          {id:"queque", t:"El queque", area:[100,110,90,40], lines:[
            {who:"ines",mood:"think",text:"(Queque con manjar. Le falta un pedazo grande. Y otro chico, cortado con cuidado. Para alguien que come poco.)"}]},
          {id:"parlante", t:"El parlante", area:[200,20,50,50], lines:[
            {who:"ines",mood:"think",text:"(Un parlante viejo. Por aquí se oyen los avisos del director.)"},
            {who:"rosa",mood:"normal",text:"El micrófono está en bambalinas, mijito. Al lado de la escalera del foso. Ahí da los avisos Telmo."}]},
          {id:"espejo", t:"El espejo", area:[60,40,70,70], lines:[
            {who:"ines",mood:"think",text:"(Fotos de elencos viejos pegadas al marco. En todas, al fondo, un hombre altísimo con bufanda.)"}]},
        ],
        talk:[
          {id:"r_noche", who:"rosa", t:"El intermedio", lines:[
            {who:"rosa",mood:"serious",text:"A las diez menos cinco vi a don Fausto meter un sobre bajo la puerta de la niña. Así, agachadito."},
            {who:"rosa",mood:"worried",text:"Y a las diez menos dos... ¡qué gritos, mijito! En el pasillo. «¡Se acabó!». Como loco."},
            {who:"rosa",mood:"sad",text:"Yo estaba en la otra punta, con el queque. No vi a quién. Pero si le había mandado la carta..."},
            {who:"rosa",mood:"cry",flag:"r_noche",text:"Y a las diez y cuatro pasó la niña llorando, con la carta en la mano. Hacia el escenario. Pobrecita."},
            {who:"ines",mood:"sweat",text:"(Rosa lo cuenta con cariño. Pero cada cosa que dice hunde más a Estrella.)"}]},
          {id:"r_teatro", who:"rosa", t:"El teatro", req:{flags:["r_noche"]}, lines:[
            {who:"rosa",mood:"down",text:"Iban a demoler el 30. Pero anoche corrió la voz: ya no el 30. Mañana. Hoy, digo. Entraban las máquinas hoy."},
            {who:"rosa",mood:"sad",text:"Ahora con el muerto, se suspendió todo. Qué manera de salvar un teatro, Diosito."},
            {who:"rosa",mood:"sly",text:"Pero no le diga a nadie que dije eso. Es feo. Coma queque."}]},
        ],
        present:{rosa:{
          despido:[{who:"rosa",mood:"sad",text:"Ese sobre. Lo vi entrar bajo la puerta, mijito. Ojalá no lo hubiera visto."}],
          cuaderno:[{who:"rosa",mood:"worried",text:"¿El cuaderno de Pío? ...Ese hombre anota hasta cuando estornuda. No le haga caso."}],
          default:[{who:"rosa",mood:"smile",text:"Ay, mijito, yo de eso no sé. Yo sé de queque."}]}}},

      comisaria:{name:"Fiscalía", req:{flags:["r_noche","pi_cuaderno"]}, moves:["locutorio","hall"],
        people:[{who:"fiscal",
           hello:[{who:"fiscal",pose:"cafe",text:"Valdivia. Otra vez. *sorbo* Vino a ver lo que le espera mañana, supongo."}],
           back:[{who:"fiscal",pose:"cafe",text:"¿Todavía aquí? Mi café se enfría solo con verlo."}]}],
        talk:[
          {id:"p_caso", who:"fiscal", t:"El caso", lines:[
            {who:"fiscal",pose:"point",text:"Una carta de despido. Una daga de verdad escondida en el sepulcro del acusado. Y una confesión."},
            {who:"fiscal",pose:"cruzado",text:"El acusado cambió la daga antes de salir a escena. Trescientas personas lo vieron clavarla."},
            {who:"ines",text:"Estrella dijo «lo maté» creyendo que la daga de utilería había fallado."},
            {who:"fiscal",pose:"bigote",flag:"habla_penna",text:"Entonces que me explique qué hacía una daga de acero debajo de su almohada. Hasta mañana, Valdivia."}]},
        ],
        present:{fiscal:{
          paramedico:[{who:"fiscal",pose:"cafe",text:"El informe del paramédico. Me lo resumió el investigador. *sorbo* Confío en mi gente."}],
          default:[{who:"fiscal",pose:"cafe",text:"Guárdese eso para mañana. Aquí no hay jueza que lo aplauda."}]}}},
    }},

  /* ===================== DÍA 3 ===================== */
  // Meta (lo dejó la jueza): ¿quién bailó? ¿cómo entró el cuerpo al sepulcro? Se encuentra el montacargas, el traje del bailarín bajo
  // el catre de Pío (sospecha: el que vive ahí), el silencio de Pío (traje → cuaderno) y la hoja del 12. Después: el cuaderno de
  // dirección (el tablero que vuelve solo a los 20 s), el libreto (Romío no dice nada), la naftalina y la foto del flash.
  dia3: {
    start:"escenario", music:"investigacion", fecha:"15 de junio", hora:9*60+30, paso:25,
    done:{ev:["traje","hoja12","direccion","libreto","flash"],
          flags:["vio_montacargas","vio_catre","e_inquilino","t_hoja","r_pio","s_naftalina"]},
    hints:{
      vio_montacargas:"(El utilero sabe cómo funciona ese sepulcro por dentro. Tengo que preguntarle.)",
      vio_catre:"(Si el cuerpo subió desde abajo, alguien estaba en el foso. Hay que revisarlo entero.)",
      traje:"(En el foso hay un rincón con cajas. Alguien duerme ahí. ¿Y debajo?)",
      e_inquilino:"(Estuardo ya tiene una teoría. Mejor oírla antes que Penna.)",
      hoja12:"(El apuntador sabe más de lo que dice. Con las pruebas correctas, tendrá que hablar.)",
      direccion:"(Telmo lo anota todo en su cuaderno de dirección. Debe estar en el archivo.)",
      t_hoja:"(Quiero saber qué piensa el director de la hoja de Pío.)",
      libreto:"(Nadie ha revisado el camarín de Fausto. Ahí empezó su última noche.)",
      r_pio:"(La señora Rosa le lleva queque a todo el mundo. ¿También al foso?)",
      s_naftalina:"(Estrella fue la única que estuvo a cinco centímetros de Romío. Tengo que preguntarle cómo era.)",
      flash:"(Chayo dijo que su flash salió feo. Nunca lo miramos bien.)"},
    end:[{cmd:"negro", ms:900, pos:"negro"},
         {who:"ines",pos:"negro",mood:"think",text:"(Fausto bajó al foso a las tres. A las cinco discutía con alguien. A las seis, un golpe.)"},
         {who:"ines",pos:"negro",mood:"think",text:"(Y a las diez, el montacargas subió al muerto adentro del sepulcro. Con Estrella dormida encima.)"},
         {who:"ines",pos:"negro",mood:"think",text:"(Después alguien se puso el traje del 86 y bailó. Alto. Flaco. Oliendo a naftalina.)"},
         {who:"ines",pos:"negro",mood:"serious",text:"(Mañana Penna va a decir «cómplice». Yo tengo que decir un nombre. Y probarlo.)"}],
    places:{
      escenario:{name:"Escenario", moves:["foso","archivo","camarinfausto","salaverde","locutorio"],
        enter:[{who:"ines",mood:"think",text:"(Sin niebla y sin luz azul, el escenario es un piso de tablas viejas que cruje a cada paso.)"},
               {who:"ines",mood:"serious",text:"(Fausto murió en el intermedio. Hoy tengo que saber cómo llegó al sepulcro. Y quién bailó en su lugar.)"}],
        people:[{who:"atilio",
           hello:[{who:"atilio",mood:"think",text:"Abogado. Hoy peso ochenta y tres. El susto adelgaza."},
                  {who:"atilio",mood:"serious",text:"El investigador está abajo, en el foso, desde las siete. Dice que hoy no se va sin un nombre."}],
           back:[{who:"atilio",mood:"proud",text:"Sigo aquí. Pesando el silencio. Liviano, hoy."}]}],
        examine:[
          {id:"sepulcro3", t:"El sepulcro", area:[88,88,84,38], lines:[
            {who:"ines",mood:"think",text:"(Lo golpeo con los nudillos: ¡toc, toc! Suena a cajón vacío. Cabe una persona acostada adentro. Larga.)"}]},
          {id:"tapa", t:"La tapa del sepulcro", area:[112,112,32,14], lines:[
            {who:"ines",mood:"think",text:"(La puertita del costado, al ras del piso. Da justo a la marca de tiza. Se abre hacia afuera, sin ruido.)"},
            {who:"ines",mood:"think",flag:"vio_tapa",text:"(Desde adentro, alguien podría empujar algo hasta la marca... sin levantarse del suelo.)"}]},
          {id:"marca3", t:"La marca de tiza", area:[72,127,112,9], lines:[
            {who:"ines",mood:"think",text:"(Romío cayó aquí. O eso vieron trescientas personas.)"}]},
          {id:"tablas", t:"Las tablas", area:[0,140,100,20], lines:[
            {who:"ines",mood:"sweat",text:"(Doy un paso: ¡CRAAAC! Aquí nadie camina sin que se sepa.)"}]},
        ],
        talk:[
          {id:"a_montacargas", who:"atilio", t:"El montacargas", lines:[
            {who:"atilio",mood:"proud",text:"Mi montacargas. Del 86. Para la escena del fantasma: subía al fantasma adentro del sepulcro. ¡Y pum, aparecía!"},
            {who:"atilio",mood:"think",text:"Se maneja desde el foso, con un torno. Sube una plataforma hasta adentro del sepulcro. Aguanta ciento cincuenta kilos."},
            {who:"ines",text:"Usted dijo que hace un ruido de tren."},
            {who:"atilio",mood:"sweat",text:"Ruido de tren, sí. [p]Pero con mi máquina de niebla prendida no se oye ni un tren de verdad."},
            {who:"ines",mood:"shock",flag:"vio_montacargas",text:"(Y la niebla estuvo prendida desde las diez y cinco. Hasta el telón.)"}]},
          {id:"a_tapa", who:"atilio", t:"La tapa del sepulcro", req:{flags:["vio_montacargas"]}, lines:[
            {who:"atilio",mood:"proud",text:"Por ahí salía el fantasma. Se arrastraba hasta la marca, al pie del sepulcro, y se levantaba. ¡Ovación!"},
            {who:"atilio",mood:"sweat",text:"Fausto cortó la escena. Dijo que un fantasma que se arrastra «no vende». Ahora la tapa no se abre nunca."},
            {who:"ines",mood:"think",text:"(Nunca... salvo una noche.)"}]},
          {id:"a_traje", who:"atilio", t:"El traje del 86", req:{ev:["traje"]}, lines:[
            {who:"atilio",mood:"proud",text:"¡El traje de Romío del 86! Estaba en el baúl del foso. Yo lo cuido. Le pongo naftalina cada verano."},
            {who:"atilio",mood:"smug",text:"Me lo probé el 92, cuando fui Romío suplente. Una función. Me quedaba pintado."},
            {who:"ines",mood:"think",text:"(¿Pintado? Ese traje tiene una cintura de setenta centímetros...)"}]},
        ],
        present:{atilio:{
          traje:[{who:"atilio",mood:"smell",text:"*snif* Naftalina... y mi menta. ¡Mi cápsula reventó en este traje! Entonces el que bailó se llevó la mancha."},
                 {who:"atilio",mood:"sweat",text:"En el pecho. Una semana, abogado. No se le va ni con cloro. Lo sé porque lo probé. En mí."}],
          daga86:[{who:"atilio",mood:"serious",text:"La original. Fausto la sacó de la vitrina esa tarde. Dijo que iba a tirarla al baúl, con todo lo del 86."}],
          paramedico:[{who:"atilio",mood:"think",text:"Sangre seca y nada de la mía. Mi cápsula reventó en otro pecho, entonces. ¡Ochenta y tres kilos de escalofrío!"}],
          default:[{who:"atilio",mood:"think",text:"¿Cuánto pesa eso? Porque si no lo puedo pesar, no le sé decir nada."}]}}},

      foso:{name:"Foso bajo el escenario", req:{flags:["vio_montacargas"]}, moves:["escenario","concha"],
        people:[{who:"eduardo",
           hello:[{who:"eduardo",mood:"sweat",text:"¡Valdivia! Aquí abajo no llega ni el wifi. Desde las siete que busco."},
                  {who:"eduardo",mood:"serious",text:"La jueza me pidió que leyera todo. Hoy leo hasta las etiquetas de la ropa."}],
           back:[{who:"eduardo",mood:"write",text:"Sigo anotando. Y leyendo lo que anoto. Es un método nuevo."}]}],
        enter:[{who:"ines",mood:"think",text:"(Poleas, cuerdas, la máquina de niebla. Y en el centro, el torno del montacargas, con la plataforma arriba.)"}],
        examine:[
          {id:"torno", t:"El torno", area:[190,90,66,50], lines:[
            {who:"ines",mood:"think",text:"(La plataforma está arriba: dentro del sepulcro. Alguien la subió y no la volvió a bajar.)"},
            {who:"ines",mood:"think",text:"(En el fierro del torno hay una mancha oscura. Seca. Estuardo ya le puso un papelito.)"}]},
          {id:"escalera", t:"La escalera", area:[150,40,40,110], lines:[
            {who:"ines",mood:"think",text:"(La escalera que baja del pasillo de los camarines. Por aquí bajó Fausto con su traje de Romío.)"}]},
          {id:"baul", t:"El baúl", area:[0,140,40,52], lines:[
            {who:"ines",mood:"think",text:"(Un baúl abierto: «Vestuario 1986». Vacío. Huele fuerte a naftalina.)"},
            {who:"eduardo",mood:"write",flag:"vio_baul",text:"Vacío. Lo anoté. «Baúl. Vacío.» Hasta ahí llega mi teoría por ahora."}]},
          {id:"rincon", t:"Las cajas del rincón", area:[196,140,60,52], lines:[
            {who:"ines",mood:"think",text:"(Detrás de unas cajas apiladas, en el rincón más oscuro... un catre. Con frazada, una radio a pilas y un termo.)"},
            {who:"ines",mood:"think",flag:"vio_catre",text:"(El termo está tibio. Alguien duerme aquí. Hoy.)"},
            {who:"eduardo",mood:"shock",text:"¡¿Un catre?! ¡Pasé tres veces por aquí! ...Por delante de las cajas, eso sí."}]},
          {id:"bajo_catre", t:"Debajo del catre", area:[206,176,44,16], req:{flags:["vio_catre"]}, lines:[
            {who:"ines",mood:"shock",evidence:"traje",text:"(¡Un traje! Doblado, escondido. Con una máscara adentro. Y en el pecho... una mancha rosada.)"},
            {who:"eduardo",mood:"shock",anim:"hit",text:"¡El traje del bailarín! Huele a... ¿menta? ¿Y a naftalina?"},
            {who:"eduardo",mood:"serious",text:"Etiqueta: «Vestuario 1986, Romío». Leí la etiqueta, Valdivia. Entera. Hasta el «lavar en seco»."}]},
        ],
        talk:[
          {id:"e_inquilino", who:"eduardo", t:"¿Quién bailó?", req:{ev:["traje"]}, lines:[
            {who:"eduardo",mood:"smile",text:"Fácil. El traje está debajo del catre. El catre es del que vive aquí. El que vive aquí, bailó."},
            {who:"eduardo",mood:"serious",text:"Y el que vive en el foso maneja el montacargas en pantuflas. Subió el muerto, se vistió y salió a bailar."},
            {who:"ines",text:"¿Y quién vive aquí?"},
            {who:"eduardo",mood:"sweat",flag:"e_inquilino",text:"...Eso todavía no lo leo. Pero hay una escalerilla que sube a la concha. Yo empezaría por ahí."}]},
          {id:"e_lab", who:"eduardo", t:"El laboratorio", req:{flags:["e_inquilino"]}, lines:[
            {who:"eduardo",mood:"write",text:"Mandé la daga de 1986, la mancha del torno y ahora el traje. Mañana a primera hora tengo los resultados."},
            {who:"eduardo",mood:"smile",text:"Y esta vez los leo antes de declarar. Hasta la página dos. Me lo prometí frente al espejo."}]},
        ],
        present:{eduardo:{
          autopsia:[{who:"eduardo",mood:"smile",text:"La autopsia. Esa la leí entera. Hasta la firma. Se la recomiendo."}],
          paramedico:[{who:"eduardo",mood:"sweat",text:"Ya lo leí, Valdivia. Hoja 2 incluida. No me lo muestre más, que me da vergüenza."}],
          daga86:[{who:"eduardo",mood:"serious",text:"Estaba adentro del sepulcro. Junto con el muerto, ahora sabemos. Subieron juntos. En ascensor."}],
          default:[{who:"eduardo",mood:"think",text:"Mmm. Lo anoto. Por si acaso."}]}}},

      concha:{name:"Concha del apuntador", req:{flags:["vio_catre"]}, moves:["foso"],
        enter:[{who:"ines",mood:"think",text:"(Subo por la escalerilla del foso. Cuatro peldaños. La tapa de arriba da a la concha del apuntador.)"}],
        people:[{who:"pio",
           hello:[{who:"pio",mood:"shock",text:"(Susurra) ¡...! ¿Por abajo? Nadie entra por abajo."},
                  {who:"ines",mood:"think",text:"(Lo dijo como si fuera su casa.)"}],
           back:[{who:"pio",mood:"whisper",text:"(Susurra) ...Sigo aquí."}]}],
        examine:[
          {id:"lampara3", t:"La lamparita", area:[30,90,60,60], lines:[
            {who:"ines",mood:"think",text:"(La lamparita alumbra el libreto. Por eso el apuntador no ve caras: ve pies.)"}]},
          {id:"atril3", t:"El atril", area:[90,110,120,60], lines:[
            {who:"ines",mood:"think",text:"(El cuaderno de Pío. La hoja de ayer está cosida a mano, como todas. «Hora de la radio», dice la tapa.)"}]},
        ],
        talk:[
          {id:"pi_foso", who:"pio", t:"El catre del foso", lines:[
            {who:"pio",mood:"down",text:"(Susurra) Vivo en el foso hace tres años, abogado. En ese catre. Detrás de las cajas."},
            {who:"pio",mood:"sad",text:"(Susurra) Perdí la pieza de la pensión. Con lo que paga Fausto no alcanza ni para la radio. Solo Rosita sabe."},
            {who:"pio",mood:"fear",text:"(Susurra) El 12, a las diez y tres, bajaron dos por la escalera. Yo apagué la radio. Me quedé quietito, anotando."},
            {who:"pio",mood:"fear",text:"(Susurra) Uno era don Fausto: su voz de tele. El otro, una voz grave. No vi caras. Las cajas."},
            {who:"pio",mood:"cry",text:"(Susurra) Discutieron. Un golpe. Y silencio. Y después el montacargas, subiendo."},
            {who:"pio",mood:"cry",evidence:"hoja12",text:"(Susurra) La hoja del 12. No se me mojó. La arranqué: dice que yo estaba en el foso. Si la ven, me echan."},
            {who:"pio",mood:"down",text:"(Susurra) A las diez y cuarto subí a mi concha. Abajo quedaba alguien. Revolviendo el baúl."},
            {who:"pio",mood:"sad",text:"(Susurra) Cuando bajé, después del telón, ese traje estaba tirado al lado de mi catre. Lo escondí. Me asusté."},
            {who:"ines",text:"Pío. ¿Usted bailó esa noche?"},
            {who:"pio",mood:"shy",flag:"pi_habla",text:"(Susurra) ¿Yo? Ese traje me llega a las orejas, abogado. Mido un cincuenta y cinco. Con zapatos."}],
           silence:{req:{ev:["traje"]},
             closed:[{who:"pio",mood:"sweat",text:"(Susurra) ...No sé de qué catre me habla."},
                     {who:"ines",mood:"sweat",text:"(Se cerró. 🔒 Todavía no tengo cómo hacerlo hablar.)"}],
             intro:[{who:"pio",mood:"sweat",text:"(Susurra) Ese catre es de Atilio. O de un gato. Yo no bajo al foso. Hay ratones."},
                    {who:"ines",mood:"serious",text:"(Miente. Y tiene miedo. Tengo que mostrarle que ya sé.)"}],
             steps:[
               {prompt:"Pío dice que no sabe nada del catre del foso.", answer:"traje", tab:"pruebas",
                ok:[{who:"ines",pose:"papel",show:"traje",text:"Este traje estaba escondido debajo de su catre, Pío. Doblado. Con cuidado. Como dobla usted las hojas."},
                    {who:"pio",mood:"fear",text:"(Susurra) ¡...! Yo no bailé. ¡No bailé! ...Pero no bajo al foso. Esa noche estuve aquí. Toda la función."}]},
               {prompt:"Pío dice que esa noche no bajó al foso.", answer:"cuaderno", tab:"pruebas",
                ok:[{who:"ines",pose:"papel",show:"cuaderno",text:"«Hora de la radio». Usted anota con la hora de su radio. Y su radio está en ese catre."},
                    {who:"ines",pose:"point",text:"Y la única hoja que falta es la del 12. No se mojó: la arrancó. ¡Porque dice dónde estaba!"},
                    {who:"pio",mood:"cry",wait:600,text:"(Susurra) ..."}]}],
             wrong:[{who:"pio",mood:"sweat",damage:true,text:"(Susurra) Eso no tiene nada que ver conmigo, abogado."},
                    {who:"ines",mood:"hit",anim:"hit",text:"(No... eso no era. Se cerró más.)"}],
             broken:[{who:"pio",mood:"down",wait:500,text:"(Susurra) ...Está bien. Se lo digo. Pero bajito."}]}},
          {id:"pi_voz", who:"pio", t:"La voz grave", req:{flags:["pi_habla"]}, lines:[
            {who:"pio",mood:"think",text:"(Susurra) Grave. Despacito. Como alguien que dice algo que ya pensó muchas veces."},
            {who:"ines",text:"¿Qué dijo?"},
            {who:"pio",mood:"fear",text:"(Susurra) Está en la hoja, abogado. No me haga decirlo. Mañana, si el juez me obliga."}]},
        ],
        present:{pio:{
          traje:[{who:"pio",mood:"sweat",text:"(Susurra) Ya le dije. Lo escondí. Olía a naftalina y a menta. Tenía miedo."}],
          hoja12:[{who:"pio",mood:"down",text:"(Susurra) Mi hoja. Cuídela. Es la única función que me dio miedo anotar."}],
          fotos:[{who:"pio",mood:"down",text:"(Susurra) Desde la concha no se ve así. Se ve más... de abajo."}],
          default:[{who:"pio",mood:"shy",text:"(Susurra) No sé, abogado. Yo solo anoto."}]}}},

      archivo:{name:"Archivo del teatro", req:{ev:["hoja12"]}, moves:["escenario","camarinfausto"],
        enter:[{who:"ines",mood:"think",text:"(Cuarenta años de afiches, máscaras y libretos. Huele a papel y a polvo. Y alguien recita.)"}],
        people:[{who:"telmo",
           hello:[{who:"telmo",mood:"drama",text:"[El director, de espaldas, sostiene una máscara] «Por ti, Tuyeta...» [Se da vuelta] ¡Abogado!"},
                  {who:"telmo",mood:"proud",text:"Repasaba. Un director nunca deja de repasar. Aunque ya no haya obra."}],
           back:[{who:"telmo",mood:"solemn",text:"[Entra el abogado. El director se ajusta la bufanda, por costumbre.]"}]}],
        examine:[
          {id:"mascaras", t:"Las máscaras", area:[170,20,40,40], lines:[
            {who:"ines",mood:"think",text:"(Máscaras de todas las obras. Un gancho vacío con un cartelito: «Romío, 1986 — va con el traje, en el baúl».)"}]},
          {id:"estantes", t:"Los estantes", area:[0,0,60,130], lines:[
            {who:"ines",mood:"think",text:"(Libretos de cuarenta años. Todos firmados por Telmo Bambalina. Todos, menos el de este año.)"}]},
          {id:"cajon", t:"El cajón", area:[168,130,40,20], lines:[
            {who:"ines",mood:"think",text:"(Pastillas para la garganta. Un frasco de colonia. Y tres bufandas moradas iguales, sin usar.)"}]},
        ],
        talk:[
          {id:"t_direccion", who:"telmo", t:"El cuaderno de dirección", lines:[
            {who:"telmo",mood:"proud",text:"[Saca un cuaderno gordísimo] Mi biblia. Cada luz, cada paso, cada silencio de esta obra. Desde 1986."},
            {who:"telmo",mood:"proud",evidence:"direccion",text:"Llévelo, abogado. Que la jueza vea cómo se dirige una muerte en escena. Al segundo."},
            {who:"ines",mood:"think",text:"(«Apagón: cinco segundos, a mano». Y una nota pegada, con otra tinta...)"}]},
          {id:"t_hoja", who:"telmo", t:"La hoja de Pío", req:{flags:["pi_habla"]}, lines:[
            {who:"telmo",mood:"read",text:"[Lee la hoja por encima de los anteojos] «Otro, grave». [Pausa] Grave."},
            {who:"telmo",mood:"serious",text:"Tuyeta con nuez, joven. Lo siento por su cliente. Pero la nuez no es de utilería."},
            {who:"telmo",mood:"think",text:"O... un utilero de un noventa, que maneja el montacargas con los ojos cerrados. Yo no acuso. Dirijo."},
            {who:"ines",mood:"think",flag:"t_hoja",text:"(Primero Estrella. Después Atilio. Para no acusar, apunta bastante.)"}]},
          {id:"t_bufanda", who:"telmo", t:"La bufanda", req:{flags:["t_hoja"]}, lines:[
            {who:"ines",text:"¿Nunca se saca esa bufanda? Hace calor aquí adentro."},
            {who:"telmo",mood:"shame",text:"[Se la ajusta hasta la barbilla] Un director sin bufanda es un hombre con frío. Y un hombre con frío no dirige."},
            {who:"ines",mood:"think",text:"(Tiene la frente mojada. De calor.)"}]},
        ],
        present:{telmo:{
          traje:[{who:"telmo",mood:"down",text:"[Pausa larga] Mi traje. Del 86. Estaba en el baúl del foso, joven. Cualquiera pudo sacarlo."},
                 {who:"telmo",mood:"serious",text:"Cualquiera alto, quiero decir. Atilio, por ejemplo. Que tiene la llave del baúl."}],
          daga:[{who:"telmo",mood:"shame",text:"[Se lleva la mano a la bufanda, sin darse cuenta] La copia de Atilio. Con sus cápsulas... rosadas."}],
          hoja12:[{who:"telmo",mood:"read",text:"¿Un hombre que vive bajo el escenario y anota con la hora de una radio? Qué personaje. Lástima la obra."}],
          libreto:[{who:"telmo",mood:"angry",text:"[Tose] El libreto de Fausto. Romío mudo. «Versos de viejo». [Pausa] Ese hombre sabía cortar."}],
          default:[{who:"telmo",mood:"read",text:"[Lo mira por encima de los anteojos. No dice nada. Eso también es una respuesta.]"}]}}},

      camarinfausto:{name:"Camarín de Fausto Galán", req:{ev:["hoja12"]}, moves:["escenario","archivo"],
        enter:[{who:"ines",mood:"think",text:"(Espejo con ampolletas. Fotos pegadas en el marco. Todas de Fausto. Todas sonriendo.)"}],
        examine:[
          {id:"libreto_f", t:"El tocador", area:[64,80,136,30], lines:[
            {who:"ines",mood:"think",evidence:"libreto",text:"(El libreto de Fausto. Corregido con plumón rojo. En la escena de la tumba, una raya enorme.)"},
            {who:"ines",mood:"think",text:"(«Romío besa a Tuyeta. NO dice nada». ...Entonces, ¿qué le susurró Romío a Tuyeta esa noche?)"}]},
          {id:"estuche", t:"La mesita", area:[210,90,46,40], lines:[
            {who:"ines",mood:"think",text:"(Un estuche de terciopelo vacío, con forma de daga. Una nota: «Al baúl del foso. Mañana, todo a la basura. F.G.».)"}]},
          {id:"espejo_f", t:"El espejo", area:[64,0,136,80], lines:[
            {who:"ines",mood:"think",text:"(Una foto del ensayo general: Fausto con el pecho rosado, riéndose. «La menta de Atilio. ¡Una semana!», dice abajo.)"}]},
          {id:"perchero", t:"El perchero", area:[0,20,60,140], lines:[
            {who:"ines",mood:"think",text:"(Ropa cara. Perfume caro. Todo el camarín huele a perfume caro.)"}]},
        ]},

      salaverde:{name:"Sala verde", req:{ev:["hoja12"]}, moves:["escenario","locutorio"],
        people:[{who:"rosa",
           hello:[{who:"rosa",mood:"worried",text:"Mijito. Supe que bajó al foso. [p]Entonces ya sabe."}],
           back:[{who:"rosa",mood:"smile",text:"¿Más queque? Lo hice con harto manjar. Para los nervios."}]}],
        examine:[
          {id:"queque3", t:"El queque", area:[100,110,90,40], lines:[
            {who:"ines",mood:"think",text:"(Un queque entero. Y uno chiquito aparte, envuelto en servilleta, con un papel: «P.».)"}]},
          {id:"parlante3", t:"El parlante", area:[200,20,50,50], lines:[
            {who:"ines",mood:"think",text:"(«¡Veinte minutos! ¡Tuyeta, a su sepulcro!». El micrófono está en el pasillo. Al lado de la escalera del foso.)"}]},
        ],
        talk:[
          {id:"r_pio", who:"rosa", t:"Pío", lines:[
            {who:"rosa",mood:"sad",text:"Tres años, mijito. Lo pillé una noche bajando con su termo. Me hizo jurar. Y yo juro poco, pero cumplo."},
            {who:"rosa",mood:"down",text:"Le bajo queque los martes. Pío no le hace daño a nadie. Ni a las polillas: las anota."},
            {who:"rosa",mood:"worried",flag:"r_pio",text:"Si dice que oyó algo en el foso, es verdad. Ese hombre no sabe mentir. Por eso calla."}]},
          {id:"r_voz", who:"rosa", t:"El grito del pasillo", req:{flags:["r_pio"]}, lines:[
            {who:"rosa",mood:"worried",text:"Yo creí que don Fausto le gritaba a la niña. Por la carta. ¿A quién más le iba a gritar?"},
            {who:"rosa",mood:"down",text:"Mañana lo voy a decir igual, mijito. Lo que oí, oí. Y lo que no vi, no lo vi."}]},
        ],
        present:{rosa:{
          hoja12:[{who:"rosa",mood:"cry",text:"La letra de Pío... chiquitita. «22:06 un golpe». Ay, Diosito. Estaba solo allá abajo."}],
          traje:[{who:"rosa",mood:"shock",text:"¡El traje del 86! Telmo lo lucía como un príncipe. Era flaquito entonces. Bueno, sigue siendo flaquito."}],
          default:[{who:"rosa",mood:"smile",text:"Ay, mijito, yo de eso no sé. Yo sé de queque."}]}}},

      locutorio:{name:"Centro de detención — locutorio", music:"detencion", req:{flags:["r_pio"]}, moves:["escenario","salaverde"],
        enter:[{who:"chayo",voz:true,mood:"serious",text:"Justo, llegaste. Le traje a Estrella un queque de la señora Rosa. Se lo comió con la mirada triste."}],
        people:[{who:"estrella",
           hello:[{who:"estrella",mood:"sad",text:"Abogado. Estrella oyó que hoy no era la única sospechosa. Qué alivio más feo."}],
           back:[{who:"estrella",mood:"down",text:"Estrella sigue aquí, abogado. Una celda no tiene telón."}]}],
        talk:[
          {id:"s_naftalina", who:"estrella", t:"Cómo era Romío esa noche", lines:[
            {who:"ines",text:"Estrella. Usted estuvo a cinco centímetros de Romío. ¿Algo raro? Lo que sea."},
            {who:"estrella",mood:"think",text:"...El olor. Fausto olía siempre a perfume caro. Lo usaba para que Tuyeta se mareara. Decía."},
            {who:"estrella",mood:"worried",text:"Esa noche, Romío olía a armario de abuela. A naftalina."},
            {who:"estrella",mood:"think",flag:"s_naftalina",text:"Y el «...mía». Fausto nunca decía nada. Esa noche, sí. Con una voz... más bajita. Más vieja."},
            {who:"ines",mood:"think",text:"(Naftalina. Como el baúl del 86. Y como el traje de debajo del catre.)"}]},
          {id:"c_flash", who:"estrella", t:"La foto del flash", req:{flags:["s_naftalina"]}, lines:[
            {who:"chayo",voz:true,mood:"embarrassed",text:"Justo... ¿te acuerdas del flash que se me escapó en el intermedio? Lo miré anoche. Por fin."},
            {who:"chayo",voz:true,mood:"surprise",evidence:"flash",text:"Estrella sale guiñando. Preciosa. Pero atrás, por la puerta abierta... mira."},
            {who:"estrella",mood:"shock",text:"¡Es Fausto! Con el traje de Romío. Bajando al foso. ...¿Y ese brazo largo, detrás?"},
            {who:"ines",mood:"think",text:"(22:03. Fausto bajó al foso. Y alguien bajó detrás de él. Alguien con una bufanda morada.)"}]},
        ],
        present:{estrella:{
          traje:[{who:"estrella",mood:"shock",text:"Ese olor... Es ese. El de Romío esa noche. Estrella lo reconocería con los ojos cerrados. Los tuvo cerrados."}],
          hoja12:[{who:"estrella",mood:"think",text:"22:05: crujen las tablas. Esa era Estrella, acostándose en el sepulcro. Pidiendo niebla tibia."}],
          autopsia:[{who:"estrella",mood:"cry",text:"Antes de las diez y diez... Entonces Estrella no lo mató. ¿Verdad? ¿Verdad, abogado?"}],
          libreto:[{who:"estrella",mood:"sad",text:"Romío mudo. Fausto le cortó la voz. Y alguien se la devolvió esa noche."}],
          default:[{who:"estrella",mood:"down",text:"Estrella no entiende de esas cosas, abogado."}]}}},
    }},
};

/* ---------- CONTRAINTERROGATORIOS ---------- */
const CROSS = {
  /* ===== Día 2 ===== */
  /* e1 — Estuardo cuenta la versión de la fiscalía sin haber leído su propio informe. Cae con la foto: la cápsula revienta, era la daga de utilería. */
  e1: {who:"eduardo", title:"El cambiazo de la daga", music:"interrogatorio",
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) Justo. Mi primera foto marca la hora al segundo. ¿Qué le pasa a Romío en el pecho?"}],
    statements:[
      {id:"a", mood:"smile", text:"Mire, Valdivia, esto es fácil. 22:41. Trescientas personas ven a Tuyeta clavarle la daga a Romío.",
       press:[{who:"ines",text:"¿Usted estaba en la función?"},
              {who:"eduardo",mood:"write",text:"No. Pero tengo trescientos testigos y un programa. Me sobra."}]},
      {id:"b", mood:"serious", text:"Antes de salir a escena, el acusado cambió la daga de utilería por la de 1986. La de acero.",
       contra:"fotos",
       press:[{who:"ines",text:"¿Cómo sabe que la cambió?"},
              {who:"eduardo",mood:"smile",text:"Porque la de 1986 tiene sangre. Y la de utilería no corta ni un queque. Lo probé. Con un queque."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Esa daga no se cambió antes de nada, investigador!"},
        {who:"ines",pose:"papel",text:"[ev=fotos]Foto 1, 22:41:03. La daga entra en el pecho de Romío... y revienta una mancha roja."},
        {who:"ines",pose:"point",text:"¡Es la cápsula de sangre falsa! Solo la daga de utilería tiene cápsula. ¡Tuyeta usó la de utilería!"},
        {who:"atilio",voz:true,name:"Atilio",text:"¡Mi cápsula! ¡Betarraga y menta! ¡Revisada a las ocho!"},
        {who:"eduardo",mood:"sweat",text:"B-bueno... entonces no la cambió antes. ¡La cambió después! ¡En el apagón!"}]},
      {id:"e", mood:"normal", text:"Y cuando subió el telón, el acusado dijo «lo maté». Llorando. Lo anoté con letra clarita.",
       press:[{who:"ines",text:"Lo dijo convencido de que la daga de utilería había fallado."},
              {who:"eduardo",mood:"write",text:"Llorando o no, lo anoté. Uno anota. Leer es otra etapa."}]},
    ]},

  /* e1b — Estuardo corrige: «la cambió en el apagón». Cae con la hoja 2 del paramédico (sangre seca, nada de sangre falsa). */
  e1b: {who:"eduardo", title:"El apagón", music:"interrogatorio",
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) El informe del paramédico tiene dos hojas, Justo. Él leyó una."}],
    statements:[
      {id:"a", mood:"serious", text:"En el apagón sacó la de 1986, que tenía escondida en el sepulcro hueco. Y lo remató en lo oscuro.",
       press:[{who:"ines",text:"¿Alguien la vio?"},
              {who:"eduardo",mood:"write",text:"Estaba oscuro, Valdivia. Para eso son los apagones. Pero la daga estaba adentro. Eso no lo inventé yo."}]},
      {id:"b", mood:"smile", text:"Por eso el traje de Romío estaba empapado. Sangre fresca y sangre falsa, todo revuelto. Lo dice el paramédico.",
       contra:"paramedico",
       press:[{who:"ines",text:"¿Eso dice el informe?"},
              {who:"eduardo",mood:"smile",text:"Clarito. Hoja 1: «Una herida en el pecho». Y lo demás se deduce. Soy investigador."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Lea la hoja 2, investigador!"},
        {who:"ines",pose:"papel",show:"paramedico",text:"«La sangre alrededor está [r]seca y oscura[/r]. En el traje y en la piel, [r]ni rastro de sangre falsa[/r].»"},
        {who:"eduardo",mood:"shock",anim:"hit",text:"¡¿Hoja 2?! ...Hay una hoja 2."},
        {who:"ines",pose:"point",text:"El paramédico llegó a las 22:45. Cuatro minutos después de la daga. ¡Y la sangre ya estaba seca!"},
        {who:"fiscal",pos:"fiscalia",mood:"facepalm",wait:400,text:"..."},
        {who:"jueza",mood:"confused",text:"¿Seca en cuatro minutos? ¿Y sin sangre falsa, si la cápsula reventó en su pecho?"}]},
      {id:"c", mood:"write", text:"Después metió la daga de vuelta al sepulcro y se acostó encima. Como Tuyeta. Ahí la encontré yo.",
       press:[{who:"ines",text:"¿Y la daga de utilería?"},
              {who:"eduardo",mood:"smile",text:"Tirada en el escenario, inocente. Como un queque."}]},
    ]},

  /* r1 — Rosa, testigo de Penna (de buena fe): oyó a Fausto gritar «¡se acabó!» y cree que le gritaba a Estrella. La grabación de Chayo
     lo desmiente: Estrella estaba al lado de la grabadora. Rosa recuerda que alguien le contestó: un hombre, voz grave. */
  r1: {who:"rosa", title:"Lo que oí en el pasillo", music:"interrogatorio",
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) Justo... a las 21:58 yo estaba con Estrella. Grabando. Tú tienes la grabación."}],
    statements:[
      {id:"a", mood:"serious", text:"A las diez menos cinco vi a don Fausto meter un sobre bajo la puerta de la niña. Así, agachadito.",
       press:[{who:"ines",text:"¿Desde dónde lo vio?"},
              {who:"rosa",mood:"smile",text:"Desde la puerta de mi camarín, mijito. Con el queque en la mano. Siempre tengo el queque en la mano."}]},
      {id:"b", mood:"worried", text:"A las diez menos dos, los gritos. En el pasillo, al lado de la escalera del foso. «¡Se acabó!». Como loco.",
       press:[{who:"ines",text:"¿Vio con quién discutía?"},
              {who:"rosa",mood:"down",text:"No. Yo estaba en la otra punta. El pasillo dobla. Pero los gritos no doblan, mijito: llegan derechito."}]},
      {id:"c", mood:"firm", text:"Le gritaba a la niña. Por la carta. ¿A quién más le iba a gritar «se acabó»?", contra:"grabacion",
       press:[{who:"ines",text:"¿Oyó la voz de Estrella?"},
              {who:"rosa",mood:"worried",text:"La niña no grita, mijito. Llora. Pero si le acababan de mandar la carta..."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡A las 21:58, Estrella no estaba en ese pasillo, señora Rosa!"},
        {who:"ines",pose:"papel",show:"grabacion",text:"La grabadora de Chayo. Sala verde, de 21:52 a 22:03. A las 21:58 se oye el grito... [r]lejos[/r]."},
        {who:"ines",pose:"point",text:"Y enseguida, Estrella, al lado del micrófono: «Uy. Alguien quedó sin función». ¡Estaba sentada con Chayo!"},
        {who:"rosa",mood:"shock",anim:"hit",text:"¡Ay, Diosito! ¿Entonces no le gritaba a la niña?"},
        {who:"rosa",mood:"worried",wait:500,text:"...Ahora que lo dice, mijito. Alguien le contestó a don Fausto. Bajito."},
        {who:"rosa",mood:"worried",text:"Un hombre. Una voz grave. No le entendí qué. Yo pensé que era la radio de alguien."}]},
      {id:"e", mood:"normal", text:"Después don Fausto se fue por el pasillo y ya no lo vi más. Vivo, digo.",
       press:[{who:"ines",text:"¿Hacia dónde se fue?"},
              {who:"rosa",mood:"worried",text:"Hacia la escalera del foso. Con algo brillante en la mano. Pensé que era el espejo. Siempre andaba con un espejo."},
              {who:"ines",mood:"think",text:"(Algo brillante... ¿la daga de 1986?)"}]},
      {id:"d", mood:"sad", text:"Y a las diez y cuatro pasó la niña llorando, con la carta en la mano. Hacia el escenario. Pobrecita.",
       press:[{who:"ines",text:"¿Hacia el escenario? ¿No hacia el foso?"},
              {who:"rosa",mood:"sad",text:"Al escenario. A su sepulcro. Iba a morirse, como todas las noches. Pero llorando de verdad."}],
       fiscal:[{who:"fiscal",pos:"fiscalia",pose:"point",text:"¡Llorando, con un motivo en la mano y la víctima sola, a dos pasos del foso! Gracias, señora."}]},
    ]},

  /* ===== Día 4 ===== */
  /* a1 — Atilio, «cómplice» según Penna (alto, fuerte, dueño del montacargas). Dice la verdad sobre la palanca (y deja a Estrella
     inmóvil en el sepulcro desde las 22:05), pero miente por vanidad: «el traje del 86 me queda». El traje (cintura 70) o su perfil. */
  a1: {who:"atilio", title:"Mi palanca y yo", music:"interrogatorio",
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) Atilio nos ha dicho su peso como diez veces. ¿Y no hay nada en el expediente sobre ese traje?"},
              {who:"chayo",pos:"defensa",mood:"think",ifHidden:"d",text:"(En voz baja) ¿Y si le preguntas por el traje? A Atilio le encanta hablar de sí mismo."}],
    statements:[
      {id:"a", mood:"serious", text:"A las diez y cinco la niña se acostó en el sepulcro. «Niebla tibia, Atilio». Prendí la máquina.",
       press:[{who:"ines",text:"¿Las tablas crujieron?"},
              {who:"atilio",mood:"proud",text:"Como siempre. ¡CRAAAC! Esas tablas no se callan ni en Semana Santa."}]},
      {id:"b", mood:"proud", text:"Y no solté la palanca hasta el telón. Treinta y seis minutos. Todavía tengo calambre.",
       press:[{who:"ines",text:"¿Y la vio todo ese rato?"},
              {who:"atilio",mood:"smile",text:"Desde mi pata la veo entera. No se movió ni un pelo, abogado. Roncaba. Bajito, pero roncaba."},
              {who:"estrella",pos:"estrado",voz:true,name:"Estrella",text:"¡Estrella no ronca! ...Respira con intensidad."}]},
      {id:"c", mood:"offended", text:"El montacargas se maneja desde el foso. Y yo no bajé. ¡Tenía la palanca! Ochenta y cuatro kilos amarrados a una palanca.",
       adds:"d",
       press:[{who:"ines",text:"¿Y el traje del 86? Usted dijo que lo cuida."},
              {who:"atilio",mood:"proud",text:"¡Lo cuido como a un hijo! Y me queda pintado, abogado. Fui Romío suplente el 92."},
              {who:"fiscal",pos:"fiscalia",pose:"point",text:"¡Que se agregue al testimonio! ¡El testigo cabe en el traje del bailarín!"}]},
      {id:"d", hidden:true, mood:"smug", text:"Ese traje me queda pintado. Fui Romío suplente el 92. Una función. ¡Ovación de pie!",
       contra:["traje","atilio"],
       press:[{who:"ines",text:"¿Se lo ha probado hace poco?"},
              {who:"atilio",mood:"sweat",text:"No hace falta. Un traje es como una bicicleta. Uno no se olvida de cómo le queda."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Ese traje no le queda ni a una de sus piernas, Atilio!"},
        {who:"ines",pose:"papel",show:"traje",text:"Cintura: [r]setenta centímetros[/r]. Para alguien de más de un metro ochenta y cinco. Y flaco."},
        {who:"ines",pose:"point",text:"Usted mide un noventa, sí. Pero pesa ochenta y cuatro kilos. ¡Nos lo ha dicho cada cinco minutos!"},
        {who:"atilio",mood:"shock",anim:"hit",text:"¡...!"},
        {who:"atilio",mood:"sweat",wait:500,text:"...En el 92 pesaba sesenta y cinco. Ya no me queda. Ni la manga. Ni el calcetín."}],
       contraPor:{atilio:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Usted mismo lo ha dicho, Atilio! ¡Cada cinco minutos!"},
        {who:"ines",pose:"papel",text:"Un noventa. [r]Ochenta y cuatro kilos[/r]. Y ese traje tiene setenta centímetros de cintura. Es para un flaco."},
        {who:"atilio",mood:"shock",anim:"hit",text:"¡...!"},
        {who:"atilio",mood:"sweat",wait:500,text:"...En el 92 pesaba sesenta y cinco. Ya no me queda. Ni la manga. Ni el calcetín."}]}},
    ]},

  /* p1 — Pío, testigo de Penna: oyó la discusión en el foso. Penna quiere que la «voz grave» sea Estrella; Pío, con miedo, le da la razón.
     Al presionar, repite lo que dijo la voz: «Yo no te voy a dejar, Fausto. Pausa. Yo no.» Perfil de Estrella (nunca dice «yo») u hoja del 12. */
  p1: {who:"pio", title:"Desde mi catre", music:"interrogatorio",
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) «Puede ser», dice. Justo, pregúntale qué dijo exactamente esa voz."},
              {who:"chayo",pos:"defensa",mood:"think",ifHidden:"e",text:"(En voz baja) Si no sabemos las palabras, no sabemos de quién es la voz."}],
    statements:[
      {id:"a", mood:"down", text:"(Susurra) Vivo en el foso. Tres años. En un catre, detrás de las cajas. Perdón.",
       press:[{who:"ines",text:"¿Nadie lo sabía?"},
              {who:"pio",mood:"shy",text:"(Susurra) Rosita. Y las polillas. A las polillas las anoto."}]},
      {id:"b", mood:"whisper", text:"(Susurra) A las 22:03 bajaron dos por la escalera. Uno era don Fausto. Su voz de tele.",
       press:[{who:"ines",text:"¿Y el otro?"},
              {who:"pio",mood:"fear",text:"(Susurra) No lo vi. Las cajas. Y yo apagué la radio para que no me oyeran."}]},
      {id:"c", mood:"fear", text:"(Susurra) A las 22:05 discutieron. El otro tenía la voz grave. A las 22:06, un golpe. Y silencio.",
       press:[{who:"ines",text:"¿Un golpe de qué?"},
              {who:"pio",mood:"cry",text:"(Susurra) De alguien que se cae y no se levanta. Treinta y seis años en un teatro: uno sabe distinguir."}],
       fiscal:[{who:"fiscal",pos:"fiscalia",pose:"point",text:"¡Una voz grave! Como la del acusado, que según él mismo es «Tuyeta con nuez»."}]},
      {id:"d", mood:"sweat", text:"(Susurra) El fiscal dice que la voz grave era la de Estrella. ...Puede ser. Era grave.",
       adds:"e",
       press:[{who:"ines",text:"Pío. ¿Qué dijo esa voz? Exactamente."},
              {who:"pio",mood:"fear",wait:500,text:"(Susurra) ..."},
              {who:"pio",mood:"fear",speed:"drama",text:"(Susurra) «Yo no te voy a dejar, Fausto.» [p]Y después dijo «pausa». [p]Y «Yo no»."},
              {who:"fiscal",pos:"fiscalia",pose:"point",text:"¡Una amenaza! ¡Que se agregue al testimonio, Su Señoría!"}]},
      {id:"e", hidden:true, mood:"fear", text:"(Susurra) La voz dijo: «Yo no te voy a dejar, Fausto. Pausa. Yo no.» Así. Con la palabra «pausa». Como leyendo.",
       contra:["estrella","hoja12"],
       press:[{who:"ines",text:"¿Dijo la palabra «pausa»? ¿En voz alta?"},
              {who:"pio",mood:"think",text:"(Susurra) En voz alta. Yo lo anoté así porque me pareció raro. Nadie dice «pausa» peleando."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Esa voz no era la de Estrella, fiscal!"},
        {who:"ines",pose:"papel",text:"Estrella Fugaz habla de sí en tercera persona. [r]Nunca dice «yo»[/r]. Ni para confesar: «Estrella lo mató», dijo."},
        {who:"ines",pose:"point",text:"Y esa voz dijo «yo» dos veces. ¡«Yo no te voy a dejar»! ¡«Yo no»!"},
        {who:"fiscal",pos:"fiscalia",mood:"sweat",text:"¡Pudo cambiar su forma de hablar para engañar a...!"},
        {who:"estrella",pos:"estrado",voz:true,name:"Estrella",text:"¡Estrella jamás diría «yo»! ...Estrella tiene principios."}],
       contraPor:{hoja12:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Esa voz no era la de Estrella, fiscal! ¡Lo dice la hoja del testigo!"},
        {who:"ines",pose:"papel",show:"hoja12",text:"«22:05 crujen las tablas [r]arriba[/r]: Tuyeta al sepulcro. 22:05 [r]abajo[/r] discuten F.G. y otro, grave.»"},
        {who:"ines",pose:"point",text:"A las diez y cinco Estrella estaba arriba, en el sepulcro. Atilio la vio hasta el telón. ¡La voz estaba abajo!"},
        {who:"fiscal",pos:"fiscalia",mood:"sweat",text:"¡...! ¡La hora de una radio a pilas!"},
        {who:"atilio",voz:true,name:"Atilio",text:"¡Y la mía! ¡Treinta y seis minutos de calambre! ¡No se movió ni un pelo!"}]}},
    ]},

  /* t1 — Telmo exige declarar «para cerrar el telón». Cae con el apagón: duró 20 s (fotos / cuaderno de dirección / hoja del 12), nadie lo apretó. */
  t1: {who:"telmo", title:"Desde mi cabina", music:"allegro",
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) Cinco segundos de apagón, dice. Mis fotos tienen la hora al segundo, Justo."}],
    statements:[
      {id:"a", mood:"proud", text:"[Se inclina] Desde las diez y cuarto, en mi cabina. Al fondo de la sala. Con trescientas nucas delante.",
       press:[{who:"ines",text:"¿Alguien lo vio en la cabina?"},
              {who:"telmo",mood:"disdain",text:"Las nucas no miran para atrás, joven. Por eso son nucas."}]},
      {id:"b", mood:"drama", text:"Cada luz de esa escena la manejo yo. A mano. Cuarenta años. El tablero me obedece como un perro viejo.",
       press:[{who:"ines",text:"¿Y el tablero nuevo?"},
              {who:"telmo",mood:"disdain",text:"Nuevo, viejo... Un tablero es un tablero, joven. Lo que importa es la mano."}]},
      {id:"c", mood:"proud", text:"22:41. Daga. Telón. Y apagón: cinco segundos. Lo apreté yo, a mano. Como siempre. Ni uno más.",
       contra:["fotos","direccion","hoja12"],
       press:[{who:"ines",text:"¿Está seguro de que fueron cinco?"},
              {who:"telmo",mood:"angry",text:"¡Cuarenta años contando! Uno, Romío. Dos, Romío. Tres... ¡Joven, yo soy el reloj de este teatro!"}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Ese apagón no duró cinco segundos, director!"},
        {who:"ines",pose:"papel",text:"[ev=fotos]Foto 1: la daga, [r]22:41:03[/r]. Foto 2, cuando sube el telón: [r]22:41:23[/r]. ¡Veinte segundos!"},
        {who:"ines",pose:"papel",show:"direccion",text:"Y su propio cuaderno: «Tablero nuevo: si nadie aprieta, el apagón vuelve solo a los [r]20 segundos[/r]»."},
        {who:"ines",pose:"point",text:"El apagón duró veinte segundos porque [r]nadie lo apretó[/r]. ¡Esa cabina estaba vacía!"},
        {who:"telmo",mood:"shock",anim:"hit",text:"[El director abre la boca. No sale ninguna acotación.]"},
        {who:"telmo",mood:"sweat",wait:500,text:"[Tose] ...Bueno. Salí un minuto. Un minutito."}]},
    ]},

  /* t2 — Telmo corrige: salió a buscar su bufanda, pero «lo vio y lo oyó todo». Al presionar el beso recita el verso entero:
     nadie pudo oírlo desde la cabina (plano: 20 m; Tuyeta, a 5 cm, oyó «...mía»; libreto: Romío no habla). */
  t2: {who:"telmo", title:"Lo que oí", music:"allegro",
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) Dice que oyó a Romío. ¿Qué le oyó? Pregúntale."}],
    statements:[
      {id:"a", mood:"shame", text:"Salí un minuto a buscar mi bufanda. Hacía frío en la cabina. Volví y ya había subido el telón.",
       press:[{who:"ines",text:"¿Su bufanda? Si nunca se la saca."},
              {who:"telmo",mood:"sweat",text:"[Se la ajusta hasta la barbilla] Esta es otra. Tengo tres. Iguales."},
              {who:"ines",mood:"think",text:"(Tres bufandas iguales en el cajón del archivo. Sin usar.)"}]},
      {id:"x", mood:"drama", text:"[Brazo al cielo] Pero antes de salir lo vi todo. Romío bailó como nunca. ¡Así se baila Romío!",
       press:[{who:"ines",text:"Usted decía que Fausto no ensayaba."},
              {who:"telmo",mood:"solemn",text:"[Pausa] Esa noche ensayó con el alma. A veces el alma llega tarde. Pero llega."}]},
      {id:"b", mood:"solemn", text:"La besó. Y le susurró el verso al oído. Como debe ser. Como en el 86.", adds:"c2",
       press:[{who:"ines",text:"¿Qué verso?"},
              {who:"telmo",mood:"drama",speed:"drama",text:"[Se lleva la mano al pecho] «Por ti, Tuyeta,[p] hasta la muerte es mía.»"},
              {who:"telmo",mood:"sad",text:"Lo oí. Clarito. Se me cayó una lágrima en el tablero."},
              {who:"fiscal",pos:"fiscalia",mood:"think",wait:400,text:"...Que se agregue al testimonio, Su Señoría."}]},
      {id:"c2", hidden:true, mood:"drama", text:"«Por ti, Tuyeta, hasta la muerte es mía». Mi verso. Lo oí clarito desde la cabina.",
       contra:"plano",
       press:[{who:"ines",text:"¿Clarito? ¿Desde la cabina?"},
              {who:"telmo",mood:"proud",text:"Tengo oído de director, joven. Oigo hasta lo que el actor piensa decir."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Nadie pudo oír ese verso desde la cabina, director!"},
        {who:"ines",pose:"papel",text:"La [ev=plano]cabina está al fondo de la sala. [r]A veinte metros[/r]. Con la máquina de niebla rugiendo y trescientas personas."},
        {who:"ines",pose:"point",text:"Tuyeta estaba a cinco centímetros de esa boca. Y solo alcanzó a oír el final: «...mía»."},
        {who:"ines",pose:"papel",show:"libreto",text:"Y en el libreto de este año, Romío [r]no dice nada[/r]. Fausto cortó ese verso. No estaba en ningún papel."},
        {who:"ines",pose:"point",text:"Hay una sola persona que pudo oír ese verso entero esa noche. [p]¡La que lo dijo!"},
        {who:"telmo",mood:"shock",anim:"hit",text:"[El director retrocede un paso. Se agarra la bufanda con las dos manos.]"}]},
    ]},
};

/* ---------- GUION ---------- */
const SCRIPT = [
  // ===== APERTURA =====
  // Mostrar, no contar (pauta del dueño). El intermedio siembra, sin subrayar: la grabadora encendida, el grito de Fausto mientras
  // Estrella está sentada con Chayo (a otro: «alguien quedó sin función»), el parlante de Telmo, Pío que pasa hacia el foso y el
  // flash que se le escapa a Chayo (con la puerta del pasillo abierta detrás de Estrella).
  {cmd:"cine", img:"assets/cine/caso3/teatro.jpg", recuerdo:false, sfx:"murmullo", text:"", auto:3000},
  {cmd:"music", track:"espera"},
  {cmd:"location", text:"12 de junio · 21:52\nTeatro El Telón de Aquiles\nSala verde · Intermedio", pos:"salaverde"},
  {who:"chayo",pos:"salaverde",mood:"happy",text:"¡Estrella Fugaz! Chayo Catalán, diario de la universidad. ¿Unos minutos? Juro que sin flash."},
  {who:"estrella",pos:"salaverde",mood:"diva",text:"Para la prensa, Estrella siempre tiene unos minutos. Hasta las diez y cinco: Tuyeta espera."},
  {who:"chayo",pos:"salaverde",mood:"smug",text:"Grabadora encendida. [p]Señorita Estrella, ¿cómo se prepara una para morir en escena todas las noches?"},
  {who:"estrella",pos:"salaverde",mood:"smug",text:"...[p]Señorita.[p] Qué amorosa, cariño."},
  {who:"estrella",pos:"salaverde",mood:"diva",text:"Estrella no se prepara. Cierra los ojos, respira... y ya es Tuyeta."},
  {who:null,pos:"salaverde",text:"(Pasa un hombre bajito, con un cuaderno bajo el brazo. Saluda con la cabeza. Sigue por el pasillo. No dice nada.)"},
  {who:"estrella",pos:"salaverde",mood:"smile",text:"Pío, el apuntador. Treinta y cinco años en este teatro y nadie le conoce la voz."},
  {who:"rosa",name:"???",voz:true,pos:"salaverde",text:"¡Queque con manjar, chiquillos! ¡Sírvanse, que hay para todos y sobra!"},
  {who:"chayo",pos:"salaverde",mood:"think",text:"Dicen que esta es la última temporada. Que venden el teatro."},
  {who:"estrella",pos:"salaverde",mood:"down",text:"Dicen. [p]Por eso hay que morirse bonito, cariño. Por si es la última vez."},
  {who:null,pos:"salaverde",text:"(Desde el pasillo, lejos, la voz de un hombre. De esas que se oyen en la tele. Furiosa.)"},
  {who:"fausto",name:"???",voz:true,pos:"salaverde",text:"¡...mañana a primera hora! ¡Todo a la basura! ¡¿Me oíste?! ¡SE ACABÓ!"},
  {who:"estrella",pos:"salaverde",mood:"wink",text:"Uy. Alguien quedó sin función."},
  {who:"chayo",pos:"salaverde",mood:"surprise",text:"¿Ese es Fausto Galán? ¿El de las teleseries? ¿Nuestro Romío? ...¿A quién le grita?"},
  {who:"estrella",pos:"salaverde",mood:"disdain",text:"A alguien que no es Estrella, cariño. Estrella está aquí, tomando té con la prensa."},
  {who:"telmo",name:"???",voz:true,pos:"salaverde",text:"[Al parlante] ¡Veinte minutos para el último acto! ¡Tuyeta, a su sepulcro! ¡Pío, esa lamparita!"},
  {who:"chayo",pos:"salaverde",mood:"happy",text:"¡Una última! Para la portada. Sin flash, prometido..."},
  {who:"chayo",pos:"salaverde",mood:"embarrassed",sfx:"foto",flash:true,text:"¡Clic! ¡Ay, perdón! Se me escapó el flash. Y la grabadora se apagó con el susto."},
  {who:"estrella",pos:"salaverde",mood:"wink",sale:true,text:"Estrella cerró un ojo. Saldrá preciosa igual. Estrella se va a morir, cariño. Digo... a dormirse."},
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
  // Pregunta en disputa: ¿mató Estrella a Fausto con la daga, en escena? Fase 1 (Estuardo): no fue la daga de 1986 en escena, y el muerto
  // no tiene sangre falsa → el que recibió la daga no era el muerto. Fase 2 (autopsia): murió en el intermedio. Penna lo da vuelta:
  // lo mató el acusado tras el despido y un cómplice bailó. Fase 3 (Rosa): el grito no era para Estrella; contestó un hombre, voz grave.
  // Penna: «Tuyeta con nuez». Fase 4: ¿dónde estuvo el muerto durante el último acto? En el sepulcro, sobre el montacargas. Se suspende.
  {cmd:"card", t1:"— Día 2 —", t2:"Juicio"},
  {cmd:"music", track:"espera"},
  {cmd:"location", text:"14 de junio · 9:30\nJuzgado de Garantía de Valparaíso\nSala de espera", pos:"lobby"},
  {who:"chayo",pos:"lobby",mood:"serious",text:"Traje cámara, grabadora, queque de la señora Rosa y doscientas fotos. ¿Qué traes tú?"},
  {who:"ines",pos:"lobby",mood:"think",text:"Una daga de utilería con la cápsula reventada. Y un cliente que dice «lo maté»."},
  {who:"eduardo",pos:"lobby",mood:"sweat",text:"¡Valdivia! Hoy declaro yo. Primero. Me preparé. Leí la carpeta entera."},
  {who:"eduardo",pos:"lobby",mood:"think",wait:400,text:"...La primera hoja de cada cosa, por lo menos. Que es la más importante."},
  {who:"chayo",pos:"lobby",mood:"smug",text:"(Susurra) Justo. Lo dijo él. «La primera hoja». Anótalo."},
  {cmd:"music", track:null},
  {cmd:"negro", ms:1000, pos:"sala", hold:1400},
  {cmd:"gavel"},
  {cmd:"music", track:"corte"},
  {who:"jueza",mood:"serious",text:"Se abre la audiencia contra Estrella Fugaz, por la muerte de Fausto Galán."},
  {who:"jueza",mood:"think",text:"Veo que el teatro está aquí. Entero. En la galería. ...Con flores."},
  {who:"fiscal",pos:"fiscalia",pose:"cafe",text:"Trescientas personas vieron a Tuyeta clavar la daga, Su Señoría. Y el acusado dijo «lo maté». *sorbo*"},
  {who:"jueza",mood:"serious",text:"Este tribunal no condena por frases dichas llorando, fiscal. ¿Motivo? ¿Arma?"},
  {who:"fiscal",pose:"point",text:"Motivo: esa misma noche, en el intermedio, la víctima despidió al acusado. Por carta. Bajo la puerta."},
  {who:"estrella",pos:"estrado",mood:"down",text:"..."},
  {who:"fiscal",pos:"fiscalia",pose:"bigote",text:"¿El arma? Una daga de acero de 1986. Encontrada dentro del sepulcro del acusado. Que lo explique el investigador."},
  {cmd:"negro", ms:800, pos:"estrado"},
  {who:"eduardo",pos:"estrado",wait:400,text:"Eduardo Estuardo, Brigada de Homicidios. Tercera vez que me toca con el abogado Valdivia."},
  {who:"fiscal",pos:"fiscalia",mood:"disdain",text:"Nadie le preguntó eso."},
  {who:"eduardo",pos:"estrado",mood:"sweat",text:"...Perdón. Le cuento lo que pasó, entonces."},
  {cmd:"cross", ref:"e1"},
  {who:"fiscal",pos:"fiscalia",pose:"cafe",text:"*sorbo* Bien. La daga de utilería en escena, la de acero en el apagón. Investigador: de nuevo. Despacio."},
  {who:"eduardo",pos:"estrado",mood:"sweat",text:"S-sí, fiscal. Versión corregida. Esta vez con el apagón."},
  {cmd:"cross", ref:"e1b"},
  // Penna, competente, plantea la pregunta exacta. La respuesta es del jugador.
  {who:"fiscal",pos:"fiscalia",mood:"think",wait:500,text:"..."},
  {who:"fiscal",pose:"cruzado",text:"Una cápsula que revienta en el pecho de Romío. Y un muerto sin una gota de sangre falsa. Con sangre seca."},
  {cmd:"choice", who:"fiscal", pos:"fiscalia", pose:"alto", pickMusic:"logica",
   text:"Si tanto le gusta su informe, Valdivia, explíqueme eso. ¿Cómo puede ser?",
   options:[
    {t:"Alguien limpió el traje", w:[
      {who:"fiscal",pos:"fiscalia",pose:"cafe",text:"¿En veinte segundos de apagón, con el cuerpo en el suelo? ¿Y la piel? *sorbo* La betarraga no se limpia."},
      {who:"jueza",mood:"disappoint",damage:true,text:"Eso no explica la sangre seca, abogado."}]},
    {t:"La cápsula no reventó", w:[
      {who:"fiscal",pos:"fiscalia",pose:"point",text:"Su propia foto la muestra reventando, Valdivia. La presentó hace cinco minutos."},
      {who:"jueza",mood:"disappoint",damage:true,text:"La defensa no puede desmentir su propia prueba."}]},
    {t:"El muerto no recibió la daga", ok:true},
   ],
   ok:[
    {who:"ines",pos:"defensa",pose:"point",anim:"slam",text:"¡Es que el hombre que recibió la daga [r]no es el hombre que está muerto[/r]!"},
    {who:"fiscal",pos:"fiscalia",mood:"shock",anim:"hit",text:"¡¿Qué?!"},
    {who:"ines",pos:"defensa",pose:"papel",show:"paramedico",text:"Sangre seca a las 22:45. Fausto Galán no murió a las 22:41. Llevaba un buen rato muerto."},
    {who:"ines",pose:"papel",show:"fotos",text:"Y la cápsula reventó en el pecho de alguien. Alguien que bailó, besó a Tuyeta y cayó en su marca. Con máscara."},
    {who:"ines",pos:"rayos",zoom:true,sfx:"drama",shake:2,text:"¡El Romío que bailó esa noche no era Fausto Galán!"},
    {who:"jueza",mood:"shock",anim:"hit",text:"¡¿Un muerto que baila?! ¡Abogado, esto es un juzgado, no un teatro!"},
    {who:"fiscal",pos:"fiscalia",mood:"sweat",text:"¡Fantasías! ¡Es una teoría sin una sola hora de muerte que la sostenga!"}]},
  // Estuardo trae la autopsia: la victoria de Justo se vuelve contra Estrella (vuelta adversa).
  {who:"eduardo",pos:"estrado",mood:"sweat",text:"Eh... Su Señoría. Hablando de horas. Llegó la autopsia esta mañana."},
  {who:"eduardo",mood:"write",evidence:"autopsia",text:"Esta sí la leí. Entera. Hasta la firma. Por si acaso."},
  {who:"ines",pos:"defensa",pose:"papel",show:"autopsia",text:"«Muerte: [r]entre las 21:55 y las 22:10[/r]». ¡En el intermedio! Media hora antes del último acto."},
  {who:"jueza",mood:"shock",text:"Entonces... Fausto Galán ya estaba muerto cuando empezó el último acto."},
  {who:"estrella",pos:"estrado",mood:"surprise",text:"Entonces... ¿Estrella no lo mató? ¿La daga no...?"},
  {who:"fiscal",pos:"fiscalia",mood:"down",wait:600,text:"..."},
  {who:"fiscal",pos:"fiscalia",mood:"smile",music:"suspenso",evHide:true,text:"Gracias, Valdivia. De verdad. Acaba de hacerme el trabajo."},
  {who:"ines",pos:"defensa",mood:"shock",text:"¿...?"},
  {who:"fiscal",pos:"fiscalia",pose:"point",text:"21:55: la víctima despide al acusado. 22:10: la víctima está muerta. ¿Qué cabe en esos quince minutos?"},
  {who:"fiscal",pose:"alto",anim:"slam",shake:1,text:"¡El acusado lo mató en el intermedio! Lo escondió en su sepulcro hueco, con el arma. ¡Y se acostó encima!"},
  {who:"fiscal",pose:"cruzado",text:"Y un cómplice se puso el traje y bailó. Para que trescientas personas vieran a Tuyeta «matar» con una daga que no corta."},
  {who:"fiscal",pose:"bigote",text:"Su cliente no mató a Romío a las 22:41, Valdivia. Lo mató antes. Usted acaba de probarlo."},
  {who:"ines",pos:"defensa",mood:"hit",anim:"hit",text:"(¡Ngh! ¡Usó mi propia prueba!)"},
  {who:"fiscal",pos:"fiscalia",pose:"point",text:"Y tengo a alguien que vio a la víctima despedir al acusado. Y que la oyó gritar. La fiscalía llama a Rosa Espina."},
  {cmd:"negro", ms:800, pos:"estrado"},
  {who:"rosa",pos:"estrado",mood:"smile",wait:400,text:"Rosa Espina, mijita. Setenta años. Nodriza. El peso no se lo digo: una dama no lo dice."},
  {who:"jueza",mood:"confused",text:"...Mijita. Bien. Señora Espina: lo que vio en el intermedio."},
  {cmd:"cross", ref:"r1"},
  {who:"fiscal",pos:"fiscalia",mood:"think",wait:500,text:"..."},
  {who:"fiscal",pose:"cruzado",text:"Una voz de hombre. Grave. Contestándole a la víctima a las 21:58."},
  {who:"fiscal",pose:"cafe",text:"Su cliente estaba en la sala verde a esa hora. Concedido. *sorbo* Pero la grabación termina a las 22:03."},
  {who:"fiscal",pose:"point",text:"Y quedan siete minutos hasta las 22:10. Sin grabadora. Con una carta de despido en la mano."},
  {who:"fiscal",pose:"bigote",text:"En cuanto a esa voz grave... el propio acusado se describe así. ¿Cómo era, Fugaz? ¿«Tuyeta con nuez»?"},
  {who:"estrella",pos:"estrado",mood:"angry",text:"¡Estrella dijo eso con cariño! ¡No para que lo usaran en un juicio!"},
  {who:"ines",pos:"defensa",mood:"sweat",text:"(Siete minutos. Y una voz grave que ahora le sirve a Penna. Tengo que ir a lo que no calza.)"},
  {who:"ines",mood:"think",text:"(Si Fausto ya estaba muerto, trescientas personas miraron ese escenario todo el último acto. ¿Dónde estaba el cuerpo?)"},
  {who:"fiscal",pos:"fiscalia",pose:"alto",text:"Le respondo yo, Valdivia, porque sé lo que está pensando: el cuerpo no se vio nunca. Hasta el telón."},
  {who:"fiscal",pose:"point",text:"Muéstrele a la jueza dónde estuvo el muerto durante el último acto. Si es que lo sabe."},
  {cmd:"senalar", img:"assets/pruebas/plano-teatro-grande.png", area:[96,38,64,40],
   ayuda:"Toca el lugar donde estuvo el cuerpo de Fausto durante el último acto, sin que nadie lo viera.",
   zonas:[{area:[112,140,32,20], wrong:[{who:"pio",voz:true,name:"Pío",text:"(Susurra) ...En mi concha no cabe ni un gato. Ni yo, casi."},
                                         {who:"jueza",mood:"disappoint",damage:true,text:"La concha del apuntador es una caja chica, abogado. No cabe un hombre de uno ochenta y ocho."}]},
          {area:[40,22,24,128], wrong:[{who:"atilio",voz:true,name:"Atilio",text:"¡En mi pata estaba yo! ¡Con la palanca! ¡Ochenta y cuatro kilos de testigo!"},
                                       {who:"jueza",mood:"disappoint",damage:true,text:"Ahí había gente toda la función, abogado."}]},
          {area:[192,22,24,128], wrong:[{who:"rosa",voz:true,name:"Rosa",text:"¡Mijito! ¡Ahí estaba yo con el queque!"},
                                        {who:"jueza",mood:"disappoint",damage:true,text:"Ahí había gente toda la función, abogado."}]}],
   wrong:[{who:"fiscal",pos:"fiscalia",pose:"cafe",text:"¿Ahí? ¿Delante de trescientas personas? *sorbo*"},
          {who:"jueza",mood:"disappoint",damage:true,text:"Ahí lo habría visto toda la sala, abogado."}]},
  {who:"ines",pos:"defensa",pose:"point",text:"¡Aquí! [p]Adentro del sepulcro. Es hueco. Ahí encontraron la daga de 1986."},
  {who:"ines",pose:"papel",show:"plano",text:"Tiene una tapa al ras del piso, del lado de la marca. En el apagón alguien sacó el cuerpo por ahí y lo dejó en la marca."},
  {who:"ines",pose:"point",text:"Y el que había bailado desapareció por el mismo lugar."},
  {who:"fiscal",pos:"fiscalia",mood:"smile",wait:500,text:"..."},
  {who:"fiscal",pose:"cafe",text:"Excelente. Adentro del sepulcro. Debajo del acusado. *sorbo* Acaba de probar que durmió encima de su víctima."},
  {who:"estrella",pos:"estrado",mood:"panic",text:"¡¿E-Estrella durmió encima de...?! [p]Estrella necesita sentarse."},
  {who:"jueza",mood:"serious",evHide:true,text:"Investigador. ¿Cómo entra un hombre de uno ochenta y ocho a un sepulcro con alguien acostado arriba?"},
  {who:"eduardo",pos:"estrado",mood:"sweat",wait:500,text:"...Eh. El sepulcro no tiene fondo, Su Señoría. Está encima de un montacargas. Lo anoté."},
  {who:"eduardo",mood:"write",text:"Se maneja desde el foso. Debajo del escenario. Y... hasta ahí llega lo que anoté."},
  {who:"ines",pos:"defensa",mood:"think",text:"(Desde abajo. Alguien pudo subir el cuerpo desde el foso sin pisar el escenario.)"},
  {who:"fiscal",pos:"fiscalia",pose:"cruzado",text:"O el acusado pudo bajarlo y subirlo. Con su cómplice. Da lo mismo por dónde: el cuerpo estaba bajo su almohada."},
  {who:"jueza",mood:"think",wait:500,text:"..."},
  {who:"jueza",mood:"serious",text:"No da lo mismo, fiscal. Hay un muerto que bailó, un cómplice sin nombre y un foso que nadie ha revisado."},
  {who:"jueza",mood:"serious",text:"Quiero saber quién bailó. Y cómo entró ese cuerpo al sepulcro. Se suspende la audiencia hasta pasado mañana."},
  {cmd:"gavel"},
  {cmd:"location", text:"Juzgado de Garantía de Valparaíso\nSala de espera", pos:"lobby"},
  {who:"chayo",pos:"lobby",mood:"worried",text:"Justo... ganamos y perdimos al mismo tiempo. Estrella ya no mató a Romío. Pero mató a Fausto."},
  {who:"ines",pos:"lobby",mood:"serious",text:"Según Penna. Alguien bailó con ese traje, Chayo. Y alguien manejó ese montacargas."},
  {who:"eduardo",pos:"lobby",mood:"serious",text:"Mañana bajo al foso, Valdivia. A las siete. Y leo todo lo que encuentre. Hasta las etiquetas."},
  {who:"chayo",pos:"lobby",mood:"smug",text:"¿Hasta la hoja 2?"},
  {who:"eduardo",pos:"lobby",mood:"down",text:"...Hasta la hoja 2."},
  {cmd:"card", t1:"— Día 3 —", t2:"Investigación"},
  {cmd:"invest", ref:"dia3"},

  // ===== DÍA 4: JUICIO FINAL =====
  // Pregunta en disputa: ¿quién mató a Fausto en el foso? Penna sigue acusando a Estrella, ahora con un cómplice (Atilio → «el que vive
  // en el foso» como testigo). Atilio cae por vanidad (el traje). Pío repite la voz: «Yo… pausa» (no es Estrella). Telmo exige declarar
  // y cae dos veces (apagón de 20 s; el verso que nadie pudo oír). Penna exige prueba física (la mancha bajo la bufanda) → Telmo admite
  // que bailó, «lo encontré muerto». Penna: cómplice, y el acusado mató antes → la foto del flash. Telmo: «fue el apuntador» → Pío solo susurra.
  {cmd:"card", t1:"— Día 4 —", t2:"Juicio final"},
  {cmd:"music", track:"espera"},
  {cmd:"location", text:"16 de junio · 9:30\nJuzgado de Garantía de Valparaíso\nSala de espera", pos:"lobby"},
  {who:"eduardo",pos:"lobby",mood:"smile",text:"¡Valdivia! Llegó el laboratorio. Y lo leí. Hasta la página dos. [p]Me temblaba la mano."},
  {who:"eduardo",pos:"lobby",mood:"write",text:"La daga de 1986: sangre de Fausto. La mancha del torno del montacargas: sangre de Fausto."},
  {who:"eduardo",pos:"lobby",mood:"serious",text:"Y el traje: la mancha rosada es la cápsula de Atilio. Pero por dentro, ni una gota de Fausto. El que lo usó estaba vivo."},
  {who:"chayo",pos:"lobby",mood:"smug",text:"¿Y la página tres?"},
  {who:"eduardo",pos:"lobby",mood:"smile",text:"No había página tres. Lo verifiqué. Dos veces."},
  {who:null,pos:"lobby",text:"(Pasa un hombre altísimo hacia la sala. Bufanda morada hasta la barbilla. Le corre una gota por la frente.)"},
  {who:"telmo",pos:"lobby",mood:"solemn",text:"[El director saluda con la cabeza] Abogado. Vengo a ver el último acto. Desde la galería, esta vez."},
  {who:"chayo",pos:"lobby",mood:"think",text:"(Susurra) ¿No tiene calor con eso? Aquí adentro hace como veinticinco grados."},
  {who:"telmo",pos:"lobby",mood:"shame",text:"Un director siempre tiene frío en los estrenos, señorita. [Sale]"},
  {cmd:"music", track:null},
  {cmd:"negro", ms:1000, pos:"sala", hold:1200},
  {cmd:"gavel"},
  {cmd:"music", track:"corte"},
  {who:"jueza",mood:"serious",text:"Se reanuda la audiencia. Hace dos días pedí dos cosas: quién bailó, y cómo entró el cuerpo al sepulcro."},
  {who:"fiscal",pos:"fiscalia",pose:"cafe",text:"Y la fiscalía las trae las dos, Su Señoría. *sorbo* El cuerpo subió por el montacargas. Desde el foso."},
  {who:"fiscal",pose:"point",text:"El acusado lo mató y lo dejó para su cómplice. ¿Quién maneja ese montacargas? ¿Quién cuida el traje del 86?"},
  {who:"fiscal",pose:"alto",anim:"slam",text:"¡Un hombre de un noventa, que estuvo toda la función a dos metros del sepulcro! La fiscalía llama a Atilio Trezzo."},
  {cmd:"negro", ms:800, pos:"estrado"},
  {who:"atilio",pos:"estrado",mood:"offended",wait:400,text:"Atilio Trezzo. Utilero. Ochenta y cuatro kilos. Y ofendido. Ochenta y cuatro kilos de ofendido."},
  {who:"jueza",mood:"think",text:"Señor Trezzo. Cuéntenos su último acto. Sin decir su peso, si puede."},
  {who:"atilio",mood:"sweat",text:"...Lo intento, Su Señoría."},
  {cmd:"cross", ref:"a1"},
  {who:"fiscal",pos:"fiscalia",mood:"think",wait:500,text:"..."},
  {who:"fiscal",pose:"cruzado",text:"No cabe en el traje. Y no soltó la palanca: hay trescientos testigos de su niebla. Concedido."},
  {who:"fiscal",pose:"point",text:"Pero el traje apareció debajo de un catre. En el foso. Donde vive alguien que nadie conocía."},
  {who:"ines",pos:"defensa",mood:"serious",text:"Pío Susurro mide un metro cincuenta y cinco, fiscal. Ese traje le llega a las orejas."},
  {who:"fiscal",pos:"fiscalia",pose:"bigote",text:"Lo sé. Por eso no lo traigo como bailarín. Lo traigo como testigo. Ese hombre oyó el crimen, Valdivia."},
  {cmd:"negro", ms:800, pos:"estrado"},
  {who:"pio",pos:"estrado",mood:"shy",wait:400,text:"(Susurra) ..."},
  {who:"jueza",mood:"serious",text:"Señor Susurro. Hable lo más fuerte que pueda."},
  {who:"pio",mood:"whisper",text:"(Susurra) Esto es lo más fuerte que puedo, Su Señoría."},
  {cmd:"cross", ref:"p1"},
  // Justo nota la «pausa». No acusa todavía: sospecha ≠ prueba.
  {who:"ines",pos:"defensa",mood:"think",text:"(«Yo no te voy a dejar, Fausto. Pausa.» Alguien que dice «pausa» en voz alta. Como quien lee un libreto.)"},
  {who:"ines",mood:"think",text:"(Hay una sola persona en ese teatro que dice sus acotaciones en voz alta.)"},
  {who:"telmo",voz:true,name:"Galería",text:"[Tose]"},
  {who:"fiscal",pos:"fiscalia",mood:"sweat",text:"No es el acusado, de acuerdo. Pero una manera de hablar no es una prueba, Valdivia."},
  {who:"fiscal",pose:"cruzado",text:"Y si está pensando en quien creo, ese hombre estuvo en su cabina, a veinte metros del escenario, todo el último acto."},
  {who:"telmo",voz:true,name:"Galería",text:"[Una voz grave desde la galería] Su Señoría. Permítame."},
  {cmd:"negro", ms:800, pos:"estrado"},
  {who:"telmo",pos:"estrado",mood:"solemn",wait:400,text:"Telmo Bambalina. Director. Cuarenta años en este teatro. [Pausa] Alguien tiene que cerrar el telón como corresponde."},
  {who:"jueza",mood:"serious",text:"Adelante, señor Bambalina. Y le pido que no actúe."},
  {who:"telmo",mood:"proud",text:"[Se ajusta la bufanda] Nunca actúo, Su Señoría. Dirijo."},
  {cmd:"cross", ref:"t1"},
  {who:"fiscal",pos:"fiscalia",mood:"think",wait:400,text:"La cabina estaba vacía. Bien. ¿Y dónde estaba usted, señor Bambalina?"},
  {who:"telmo",pos:"estrado",mood:"solemn",text:"[Se ajusta la bufanda] Le cuento, fiscal. Y le cuento lo que oí. Porque oí, Su Señoría. Oí lo más hermoso."},
  {cmd:"cross", ref:"t2"},
  // Penna, competente: un verso que escribió él y un botón no prueban que bailó.
  {who:"fiscal",pos:"fiscalia",mood:"think",wait:500,text:"..."},
  {who:"fiscal",pose:"cafe",text:"Un verso que escribió él mismo. Un botón que no apretó. *sorbo* Indicios, Valdivia. Buenos. Pero indicios."},
  {cmd:"present", who:"fiscal", pos:"fiscalia", pose:"alto", tab:"pruebas", answer:["daga","traje"],
   text:"¿Tiene algo que ponga al director debajo de esa máscara? Algo que se pueda tocar.",
   prompt:"¿Qué prueba puede mostrar quién recibió la daga en el pecho?",
   wrong:[{who:"fiscal",pos:"fiscalia",pose:"cafe",text:"Eso no pone a nadie debajo de una máscara, Valdivia."},
          {who:"jueza",mood:"disappoint",damage:true,text:"No responde a la pregunta del fiscal, abogado."}],
   ok:[
    {who:"ines",pos:"defensa",pose:"papel",show:"daga",text:"La cápsula de Atilio. Receta nueva: betarraga y menta. [r]Mancha la piel una semana[/r]."},
    {who:"ines",pose:"papel",show:"traje",text:"El traje del bailarín tiene la mancha en el pecho. La cápsula reventó ahí. Sobre la piel de quien lo llevaba."},
    {who:"ines",pose:"point",text:"Fue hace cuatro días. Y hay alguien en esta sala que no se ha sacado la bufanda en cuatro días. Con veinticinco grados."},
    {who:"telmo",pos:"estrado",mood:"sweat",text:"[El director se agarra la bufanda con las dos manos]"},
    {who:"ines",pos:"defensa",pose:"point",anim:"slam",text:"Su Señoría. ¡Le pido que el director se saque la bufanda!"},
    {who:"jueza",mood:"serious",text:"...Investigador. Proceda."},
    {who:"eduardo",pos:"estrado",mood:"serious",text:"Con permiso, señor Bambalina. Esta vez lo leo todo. Hasta debajo de la bufanda."},
    {who:null,pos:"estrado",sfx:"badum",shake:1,text:"(Estuardo desenrolla la bufanda. Una vuelta. Dos. Tres. Del cuello al pecho, una mancha rosada.)"},
    {who:"eduardo",pos:"estrado",mood:"shock",text:"*snif* ...Menta."},
    {who:"atilio",voz:true,name:"Atilio",text:"¡Mi receta! ¡Betarraga y menta! ¡Una semana! ¡Se lo dije a todo el mundo!"}]},
  {who:"telmo",pos:"estrado",mood:"down",wait:800,text:"..."},
  {who:"telmo",mood:"solemn",text:"[El director se endereza. Se acomoda la camisa sobre la mancha] Sí. Bailé."},
  {who:"telmo",mood:"sad",text:"A las diez y cuarto bajé al foso por mi traje. Y lo encontré. A Fausto. Muerto. Adentro de mi sepulcro."},
  {who:"telmo",mood:"drama",text:"¿Y qué iba a hacer? ¿Suspender la última función? ¡Trescientas personas! [Pausa] La función no se suspende."},
  {who:"telmo",mood:"sad",text:"Me puse el traje. Bailé por él. Y lo dejé en su marca, para que muriera como Romío. Es todo lo que hice."},
  {who:"fiscal",pos:"fiscalia",mood:"smile",music:"suspenso",wait:400,text:"Gracias, señor Bambalina. Ahí está, Su Señoría. El cómplice. Un director que encubre."},
  {who:"fiscal",pose:"point",text:"Y la que mató sigue siendo la misma. La grabación termina a las 22:03. El cuerpo sube a las 22:10."},
  {who:"fiscal",pose:"alto",anim:"slam",shake:1,text:"¡Siete minutos sin testigos, con una carta de despido en la mano! ¡Y la hora de una radio a pilas no prueba nada!"},
  {cmd:"present", who:"fiscal", pos:"fiscalia", pose:"alto", tab:"pruebas", answer:"flash",
   text:"¿Dónde estaba el acusado cuando la víctima bajó a ese foso, Valdivia? Con un reloj de verdad.",
   prompt:"¿Qué prueba muestra dónde estaba Estrella cuando Fausto bajó al foso?",
   wrong:[{who:"fiscal",pos:"fiscalia",pose:"cafe",text:"Eso no dice dónde estaba el acusado a las 22:03. *sorbo*"},
          {who:"jueza",mood:"disappoint",damage:true,text:"Esa prueba no responde, abogado."}],
   ok:[
    {who:"ines",pos:"defensa",pose:"papel",show:"flash",text:"La foto del flash de Chayo. El reloj de la cámara, el mismo de las fotos de la función: [r]22:03[/r]."},
    {who:"ines",pose:"point",text:"Delante: Estrella, en la sala verde, guiñando un ojo. Y detrás, por la puerta abierta del pasillo..."},
    {who:"ines",pose:"point",text:"...Romío, de espaldas, bajando la escalera del foso. Fausto. Y detrás de él, [r]un brazo largo y una bufanda morada[/r]."},
    {who:"ines",pose:"papel",show:"hoja12",text:"«22:03 bajan dos al foso», anotó el apuntador. Aquí están los dos. ¡Y ninguno es mi cliente!"},
    {who:"rosa",voz:true,name:"Rosa",text:"¡Y a las diez y cuatro la niña pasó por mi lado! ¡Al escenario, llorando!"},
    {who:"atilio",voz:true,name:"Atilio",text:"¡Y a las diez y cinco estaba en el sepulcro! ¡Y no se movió más! ¡Calambre de testigo!"},
    {who:"telmo",pos:"estrado",mood:"shock",anim:"hit",text:"[El director mira la foto. Mira su bufanda, en las manos de Estuardo. No dice nada.]"}]},
  {who:"fiscal",pos:"fiscalia",mood:"down",wait:700,text:"..."},
  {who:"fiscal",mood:"respect",text:"...La fiscalía reconoce que el acusado no bajó a ese foso. Ni a las 22:03, ni después."},
  // El último bastión del culpable: «yo bajé, discutimos y me fui; lo mató el que vivía ahí».
  {who:"telmo",pos:"estrado",mood:"angry",music:"allegro",text:"¡Bajé detrás de él, sí! ¡Le fui a pedir mi daga! ¡Discutimos! ¡Y me fui!"},
  {who:"telmo",mood:"angry",text:"¡Había otro en ese foso, Su Señoría! ¡Uno que vive escondido ahí, que nadie conoce! ¡El apuntador!"},
  {who:"telmo",mood:"drama",shake:1,text:"¡Él escuchó la discusión! ¡Y cuando yo subí, lo mató! ¡Nadie puede probar lo contrario!"},
  {who:"pio",voz:true,name:"Pío",text:"(Susurra) ...¡Yo no...!"},
  {cmd:"present", who:"telmo", pos:"estrado", tab:"perfiles", answer:["pio","hoja12"],
   text:"¡Pruebe que no fue él, abogado! ¡Pruebe que en ese foso había solo dos voces!",
   prompt:"¿Qué muestra que Pío no fue el que discutió con Fausto?",
   wrong:[{who:"telmo",pos:"estrado",mood:"disdain",text:"[El director sonríe por primera vez en el día] Eso no dice nada del apuntador, joven."},
          {who:"jueza",mood:"disappoint",damage:true,text:"Esa prueba no responde al testigo, abogado."}],
   ok:[
    {who:"ines",pos:"defensa",pose:"papel",show:"hoja12",text:"«22:05 abajo discuten F.G. y otro, grave. 22:06 un golpe. Silencio.» Lo anotó Pío. Mientras pasaba."},
    {who:"ines",pose:"point",text:"Pío Susurro no tiene voz grave, director. No tiene voz. Nadie en ese teatro se la ha oído en treinta y cinco años."},
    {who:"ines",pose:"point",text:"El «otro» discutió en voz alta. Dijo «yo» dos veces. Dijo «pausa». ¡Y entre esa discusión y el golpe no bajó nadie más!"},
    {who:"ines",pos:"rayos",zoom:true,sfx:"drama",shake:2,text:"¡El que discutió con Fausto es el mismo que le dio el golpe! ¡Usted, Telmo Bambalina!"},
    {who:"telmo",pos:"estrado",mood:"shock",anim:"hit",text:"¡...!"}]},
  // Reconstrucción de Justo (pauta del dueño: la cierra Justo, no la confesión). Cada paso con su prueba.
  {who:"ines",pos:"defensa",pose:"papel",music:"variacion",show:"grabacion",text:"21:58. Fausto le grita en el pasillo: mañana entran las máquinas. Su baúl y su vitrina del 86, a la basura. «¡Se acabó!»"},
  {who:"ines",pose:"papel",show:"flash",text:"22:03. Fausto baja al foso con la daga de su vitrina, para tirarla al baúl. Usted baja detrás. Lo vio el flash."},
  {who:"ines",pose:"papel",show:"hoja12",text:"22:05. «Yo no te voy a dejar, Fausto. Pausa.» 22:06, un golpe. Lo oyó un hombre escondido detrás de las cajas."},
  {who:"ines",pose:"papel",show:"daga86",text:"22:10. Sube el cuerpo con el montacargas adentro del sepulcro. Con la daga. La niebla de Atilio tapa el ruido."},
  {who:"ines",pose:"papel",show:"traje",text:"Saca su traje del 86 y su máscara del baúl. Huelen a naftalina. Y deja el tablero de luces solo."},
  {who:"ines",pose:"papel",show:"libreto",text:"Baila. Besa a Tuyeta. Y le susurra el verso que Fausto le cortó. El suyo. «...mía»."},
  {who:"ines",pose:"papel",show:"fotos",text:"22:41:03. La cápsula le revienta en el pecho. A oscuras, veinte segundos: saca el cuerpo por la tapa, a la marca."},
  {who:"ines",pose:"papel",show:"traje",text:"Tira el traje en el rincón más oscuro del foso. Sin saber que ahí dormía alguien. Y desde esa noche... la bufanda."},
  {who:"ines",pos:"rayos",zoom:true,sfx:"drama",shake:2,text:"¡Usted bailó su último acto encima de su propio crimen, Telmo Bambalina!"},
  {who:"telmo",pos:"estrado",mood:"shock",wait:800,text:"..."},
  // Quiebre «Su última función» (hoja del dueño arte-original/caso3/telmo-quiebre.webp → tq1…tq16; alargada hacia abajo con
  // herramientas/alarga_hoja.py para que el corte quede bajo el estrado): la bufanda se corre y aparece la mancha, brazo al cielo,
  // se arranca la bufanda, se tapa la cara, cae, se levanta y hace su última reverencia.
  {cmd:"breakdown", who:"telmo", frames:["tq1","tq2","tq3","tq4","tq5","tq6","tq7","tq8","tq9","tq10","tq11","tq12","tq13","tq14","tq15","tq16"],
   dur:[450,500, 420,700, 650,550, 600,450, 400,650, 380,800, 600,700, 900,1300], tiembla:[9,10], cae:11, golpes:[3]},
  {cmd:"music", track:"tristeza"},
  {who:"telmo",pos:"estrado",mood:"vencido",wait:600,text:"[Pausa larga]"},
  {who:"telmo",mood:"vencido",text:"Le fui a pedir la daga. Era mía. Mi Romío, mi vitrina, mi baúl. Cuarenta años. Al camión de la basura."},
  {who:"telmo",mood:"vencido",text:"Se rio. «Tus versos de viejo, Telmo. Mañana, al camión. Tú también.»"},
  {who:"telmo",mood:"vencido",text:"Le dije: «Yo no te voy a dejar, Fausto». Y me oí decir «pausa». Como siempre. Como un tonto."},
  {who:"telmo",mood:"vencido",text:"Levantó la daga para echarme. Forcejeamos. No sé cuál de los dos la tenía. [Pausa] Después, sí supe."},
  {who:"telmo",mood:"vencido",text:"Faltaban treinta y cinco minutos para el último acto. Y yo hice lo único que sé hacer. Dirigí."},
  {who:"telmo",mood:"vencido",text:"Lo subí a mi sepulcro. Me puse mi traje. Y bailé. [Pausa] Fue la mejor función de mi vida. Y nadie lo sabrá nunca."},
  {who:"telmo",mood:"vencido",text:"Y le dije mi verso a Tuyeta. Treinta y ocho años esperando decirlo otra vez."},
  {who:"telmo",mood:"vencido",text:"Estrella. [Pausa] Usted no tenía que morirse en esta obra. Ni de mentira. Perdóneme."},
  {who:"estrella",pos:"estrado",mood:"cry",wait:600,text:"..."},
  {who:"estrella",mood:"cry",text:"Estrella... no lo perdona todavía, don Telmo. Pero esa noche usted bailó precioso. Eso es lo peor."},
  {who:"ines",pos:"defensa",mood:"down",text:"(Nadie en la sala dijo nada. Ni la galería. Ni Penna.)"},
  {who:"fiscal",pos:"fiscalia",mood:"respect",wait:500,text:"..."},
  {who:"fiscal",mood:"respect",text:"Su Señoría. La fiscalía retira la acusación contra Estrella Fugaz. Y pide la detención de Telmo Bambalina."},
  {who:"fiscal",mood:"respect",text:"Y deja constancia: la defensa encontró al muerto, al bailarín y la mano. Yo encontré un motivo y me quedé ahí."},
  {who:"jueza",mood:"serious",text:"Así se ordena. Telmo Bambalina quedará detenido. En cuanto al acusado..."},
  {cmd:"verdict", text:"NO CULPABLE", good:true},
  {cmd:"music", track:"victoria"},
  {who:"estrella",pos:"estrado",mood:"cry",text:"Estrella... está libre. [p]Y por primera vez en cuatro días, no sabe qué decir."},
  {who:"chayo",pos:"defensa",mood:"happy",sfx:"foto",text:"[f]¡Clic! Para el álbum. Con flash. Esta vez, a propósito."},
  // ===== EPÍLOGO =====
  {cmd:"location", text:"Una semana después\nTeatro El Telón de Aquiles", pos:"hall"},
  {who:"chayo",pos:"hall",mood:"smile",text:"Los del estacionamiento se echaron para atrás. «Mala prensa», dijeron. El teatro abre de nuevo."},
  {who:"eduardo",pos:"hall",mood:"smile",text:"¡Valdivia! Mire: anteojos de leer. Me los regaló la señorita Chayo. «Para la página dos», dijo."},
  {who:"chayo",pos:"hall",mood:"smug",text:"Y la tres. Que algún día va a haber página tres."},
  {who:"rosa",pos:"hall",mood:"smile",text:"Pío vive en mi casa ahora, mijito. Duerme en el sofá. Anota mis teleseries. Con la hora de la tele."},
  {who:"atilio",pos:"hall",mood:"proud",text:"Y yo le hice una cápsula sin betarraga a la niña. Solo menta. No mancha nada. Ochenta y dos kilos de alivio."},
  {who:"ines",pos:"hall",mood:"think",text:"(La vitrina del 86 sigue en su lugar. Sin la daga. Alguien dejó adentro una bufanda morada, doblada.)"},
  {cmd:"location", text:"Escenario · El último acto", pos:"escenario"},
  {who:"estrella",pos:"escenario",mood:"diva",text:"Esta noche, Tuyeta vuelve a morirse. Bonito. Por si es la última vez."},
  {who:"estrella",pos:"escenario",mood:"smile",text:"Y esta noche Romío habla. Pío le devolvió su verso al libreto. Dice que un verso no tiene la culpa."},
  {who:null,pos:"escenario",sfx:"murmullo",text:"(Aplausos. Larguísimos. En la concha, la lamparita está encendida. Y alguien sopla, bajito, el verso entero.)"},
  {cmd:"negro", ms:1200, pos:"negro"},
  {who:null,pos:"negro",text:"FIN DEL CASO 3 — «El último acto»."},
  {cmd:"end"},
];

return {titulo:"El último acto", numero:3, guardado:6,
  intro:"Frente a una sala llena, Tuyeta le clava una daga de utilería a Romío. Cae el telón. Romío no se levanta.",
  FISCAL:"fiscal", CHARS, BGLABELS, EVIDENCE, EVIMG, EVX, PROFILES, INV, CROSS, SCRIPT};
})());
