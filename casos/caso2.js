/* =====================================================================
   ACTA CERO — CASO 2: «DOS DISPAROS EN CERRO CONCEPCIÓN»
   Versión 14 del dueño («versión simple»). La v11 está en el historial de git.

   LA VERDAD (no se muestra en el juego):
   Malva le mintió a su padre: «Ricky viene armado». Cuando Ricky abrió la puerta (con la llave de cruz en la mano:
   se le había pinchado un neumático), Leonel le gritó y disparó el revólver .38 (la bala quedó en el marco).
   En el mismo instante, Malva, desde el pasillo, le disparó a su padre por la espalda con la pistola 9 mm de él,
   escondida en el ruido. Ricky vio el fogonazo y las tacitas del delantal en el espejo del perchero, y huyó
   (a las 23:45 su camioneta atropelló a Chayo). Malva, con el pelo suelto, corrió a la pieza de Tadeo (Aurelio vio
   la melena) y dejó la pistola en su mochila. Tadeo fingió dormir y vio el delantal.
   La mente detrás: Bárbara Plusvalía. Quería comprarle la casona a Malva. Tadeo es hijo secreto de Leonel
   (la madre, Soledad Fuegos, cobraba una pensión: «S. F. — Pto. Williams» en el libro de cuentas), y un hijo
   que mata a su padre no hereda. Contrato firmado a las 22:05, entrega al día siguiente.

   Cronología: 21:00 Leonel echa a Bárbara (Malva la guarda en la oficina) · 21:45 Tadeo firma «Fuegos, Puerto
   Williams» · 22:05 contrato · 22:10 té a Tadeo (la frazada: «aquí no estás solo») · 23:16 sale Bárbara en taxi y oye
   a Malva decirle a Leonel «Ricky viene armado» · 23:41 los dos disparos · 23:42 huye Ricky · 23:45 Chayo atropellada.

   Cuatro vueltas: (1) fin del Día 2: Tadeo grita «¡Yo lo maté!»; (2) Día 4: la confesión se cae (Penna objeta también);
   (3) «¡Ya sé que vienes armado!»: el tiroteo fue fabricado, las tacitas eran el delantal de Malva;
   (4) el flash de Chayo revela «Leonel y yo»: Tadeo es hermano de Malva; Bárbara cae por su propio contrato.
   Pauta: nada se regala (cada giro lo provoca el jugador; los testigos solo confirman después) y mostrar, no contar.
   ===================================================================== */
ACTA.registerCase("caso2", (()=>{

const CHARS = {
  ines:   {name:"Justo",          skin:"#f0c39d", hair:"#3b2416", suit:"#1f3a6b", accent:"#e6c34a", style:"long",  voice:820, pos:"defensa"},
  chayo:  {name:"Chayo",          skin:"#f0c8a8", hair:"#6a3a22", suit:"#9a2a38", accent:"#f2a0b0", style:"long",  voice:980, pos:"hospital"},
  fiscal: {name:"Fiscal Penna",   skin:"#f2cfac", hair:"#7a5230", suit:"#6b1d2a", accent:"#e2b23c", style:"slick", voice:300, pos:"fiscalia"},
  jueza:  {name:"Jueza",          skin:"#dba97f", hair:"#d9d9d9", suit:"#17171c", accent:"#f2f2f2", style:"bun",   voice:620, pos:"juez"},
  eduardo:{name:"Estuardo",       skin:"#d6a27a", hair:"#3a2e26", suit:"#c8a878", accent:"#b8502a", style:"messy", voice:360, pos:"estrado"},
  tadeo:  {name:"Tadeo",          skin:"#e2b48c", hair:"#2a2420", suit:"#3f6b52", accent:"#c8c8c8", style:"messy", voice:560, pos:"defensa",
           look:{eye:"#4a6a8a",outfit:"hoodie"}},
  malva:  {name:"Malva",          skin:"#efc6a2", hair:"#4a2a1e", suit:"#8a5a7a", accent:"#f4ecd8", style:"long",  voice:880, pos:"estrado",
           look:{eye:"#6a4a3a",outfit:"cardigan",fem:1}},
  rocky:  {name:"Ricky",          skin:"#c48a62", hair:"#1a1a1a", suit:"#3a4a5a", accent:"#d84a2a", style:"messy", voice:260, pos:"estrado",
           look:{eye:"#3a2a1a",outfit:"hoodie"}},
  aurelio:{name:"Aurelio",        skin:"#e8c0a0", hair:"#e0e0e0", suit:"#6a5a3a", accent:"#a08050", style:"slick", voice:700, pos:"estrado",
           look:{eye:"#5a5a5a",outfit:"cardigan"}},
  enfermera:{name:"Enfermera",   skin:"#f0c8a8", hair:"#3a2a20", suit:"#e8eef4", accent:"#88b8d8", style:"bun",   voice:900, pos:"negro"},
  barbara:{name:"Bárbara",        skin:"#f2d2b8", hair:"#1a1410", suit:"#2a2a3a", accent:"#d0b060", style:"long",  voice:760, pos:"estrado",
           look:{eye:"#3a4a3a",outfit:"blazer",fem:1}},
};
/* Lugares sin fondo dibujado todavía: se ve un cartel provisorio con este nombre */
const BGLABELS = {oficina:"OFICINA DE JUSTO", hospital:"HOSPITAL VAN BUREN", locutorio:"LOCUTORIO · COMISARÍA",
  casona:"CASONA FERRADA", pieza:"PIEZA DE TADEO", aurelio:"CASA DE AURELIO", comisaria:"COMISARÍA",
  taller:"TALLER DE RICKY", oficinahostal:"OFICINA DEL HOSPEDAJE", mirador:"OFICINAS HOTELES MIRADOR"};

const EVIDENCE = [
  {id:"credencial", icon:"🪪", name:"Credencial", desc:"Credencial de defensor penal público. Un caso ganado.", read:"Mi segundo caso."},
];
/* Imágenes: revólver, llave de cruz y libro de cuentas usan por ahora dibujos provisorios (pendientes del dueño) */
const EVIMG = {credencial:"assets/pruebas/credencial.png", plano:"assets/pruebas/plano.png", pistola:"assets/pruebas/pistola.png",
  autopsia:"assets/pruebas/autopsia.png", revolver:"assets/pruebas/bala38.png", video:"assets/pruebas/video.png",
  fotomadre:"assets/pruebas/fotomadre.png", libro:"assets/pruebas/libro.png", llavecruz:"assets/pruebas/llave.png",
  contrato:"assets/pruebas/contrato.png", carta:"assets/pruebas/carta.png"};
/* Las fichas describen; no interpretan (pauta del dueño) */
const EVX = {
  autopsia: {id:"autopsia", icon:"📄", name:"Informe de autopsia", tipo:"Documento", origen:"Carpeta de investigación",
             desc:"Leonel Ferrada, 61 años. Causa de muerte: un disparo. Orificio de entrada en la nuca."},
  video:    {id:"video", icon:"📹", name:"Video municipal", tipo:"Grabación", origen:"Cámara de calle Templeman",
             desc:"Cámara de calle Templeman. 23:16: un taxi se aleja de la casona. 23:42: una camioneta roja baja a alta velocidad."},
  plano:    {id:"plano", icon:"🗺️", ver:"assets/pruebas/plano.png", name:"Plano de la casona", tipo:"Plano", origen:"Pared de la pieza del fondo",
             desc:"Entrada con perchero de espejo frente a la puerta. Pasillo. Cocina. Oficina. Al fondo, la pieza de huéspedes, sin ventana a la calle."},
  libro:    {id:"libro", icon:"📒", name:"Libro de cuentas", tipo:"Cuaderno", origen:"Oficina del hospedaje · letra de Malva",
             desc:"Entre otras anotaciones: «S. F. — Pto. Williams» (pago mensual) y «R. González — vence 14/3, 23:30»."},
  fotomadre:{id:"fotomadre", icon:"🖼️", name:"Foto de una mujer", tipo:"Fotografía", origen:"Mochila del acusado",
             desc:"Una mujer joven frente a un hostal. Al reverso: «L—— y yo, 2002». El nombre está tachado."},
  pistola:  {id:"pistola", icon:"🔫", name:"Pistola 9 mm", tipo:"Arma", origen:"Mochila del acusado",
             desc:"Pistola 9 mm. Encontrada en la mochila del acusado. Inscrita a nombre de Leonel Ferrada."},
  revolver: {id:"revolver", icon:"🔩", name:"Revólver .38", tipo:"Arma", origen:"Junto a la mano de la víctima",
             desc:"Revólver .38, junto a la mano de la víctima. Le falta una bala."},
  llavecruz:{id:"llavecruz", icon:"🔧", name:"Llave de cruz", tipo:"Herramienta", origen:"Entrada de la casona",
             desc:"Llave de cruz oxidada. Hallada entre los maceteros del primer escalón de la casona."},
  contrato: {id:"contrato", icon:"📃", name:"Contrato Mirador", tipo:"Documento", origen:"Oficinas de Hoteles Mirador",
             desc:"Promesa de compraventa de la Casona Ferrada. Vendedora: Malvina Ferrada. Compradora: Bárbara Plusvalía. Firmada el 14 de marzo a las 22:05. Entrega: 15 de marzo."},
  carta:    {id:"carta", icon:"✉️", name:"Carta de la madre", tipo:"Carta", origen:"Gorro de Tadeo",
             desc:"«Tadeo: busca a Leonel Ferrada, en Valparaíso. Es tu padre. Perdóname por no decírtelo antes.»"},
};
const PROFILES = [
  {id:"ines",   who:"ines",   name:"Justo Valdivia",   desc:"Defensor penal público. Su segundo caso. Esta vez, sin Chayo a su lado."},
  {id:"chayo",  who:"chayo",  name:"Rosario «Chayo» Catalán", desc:"Fotógrafa y compañera de Justo. Atropellada a las 23:45 en calle Templeman. El auto huyó."},
  {id:"tadeo",  who:"tadeo",  name:"Tadeo Fuegos",     desc:"El acusado. 18 años, de Puerto Williams. Mochilero. Rapado; siempre con gorro de lana."},
  {id:"leonel", icon:"🕯️",    name:"Leonel Ferrada",   desc:"La víctima. 61 años. Dueño de la Casona Ferrada. Prestaba plata a interés."},
  {id:"eduardo",who:"eduardo",name:"Eduardo Estuardo", desc:"Investigador de la Brigada. A cargo del caso."},
  {id:"fiscal", who:"fiscal", name:"Máximo Penna",     desc:"Fiscal. Dieciocho juicios, dieciocho condenas."},
  {id:"jueza",  who:"jueza",  name:"Prudencia Fallo",  desc:"Jueza. Exige prueba para cada afirmación."},
  {id:"malva",  who:"malva",  name:"Malva Ferrada", desc:"Malvina Ferrada, hija de la víctima. Administra el hospedaje. Delantal de tacitas; pelo largo, recogido.", hidden:true},
  {id:"barbara",who:"barbara",name:"Bárbara Plusvalía",desc:"Dueña de Hoteles Mirador. Pelo largo y negro. Quería comprar la casona.", hidden:true},
  {id:"aurelio",who:"aurelio",name:"Aurelio Mirón",    desc:"Vecino de enfrente. 70 años. Binoculares alemanes.", hidden:true},
  {id:"rocky",  who:"rocky",  name:"Ricardo «Ricky» González", desc:"Mecánico. Dueño de una camioneta roja, «la Colorina».", hidden:true},
];

/* ---------- INVESTIGACIÓN (formato en js/investigacion.js) ---------- */
const INV = {
  /* ===================== DÍA 1 ===================== */
  dia1: {
    start:"locutorio", music:"investigacion", fecha:"15 de marzo", hora:9*60+40, paso:25,
    done:{ev:["autopsia","video","plano","libro","fotomadre"], flags:["vio_aurelio","habla_malva","habla_penna","t_frazada"]},
    hints:{
      autopsia:"(La defensa tiene derecho a ver la carpeta de investigación. La tiene el investigador, en la casona.)",
      video:"(La defensa tiene derecho a ver la carpeta de investigación. La tiene el investigador, en la casona.)",
      plano:"(No he revisado la pieza de Tadeo rincón por rincón. La pared, por ejemplo.)",
      fotomadre:"(Las cosas de Tadeo en su pieza... no las revisé todas.)",
      libro:"(La oficina del hospedaje. Ahí se llevan las cuentas de la casa.)",
      t_frazada:"(No le he preguntado a Tadeo qué es lo último que recuerda de esa noche.)",
      vio_aurelio:"(El vecino de enfrente mira todo. ¿Qué habrá visto esa noche?)",
      habla_malva:"(Todavía no sé casi nada de la casona ni de la familia Ferrada.)",
      habla_penna:"(Penna está en la comisaría. Debería escuchar lo que tiene contra Tadeo.)"},
    end:[{cmd:"negro", ms:900, pos:"negro"},
         {who:"ines",pos:"negro",mood:"think",text:"(Un muerto, dos disparos, una pistola en la mochila de un cabro que vino de turista.)"},
         {who:"ines",pos:"negro",mood:"down",text:"(Chayo le leería las manos a ese cabro. Hoy tengo que leerlas yo.)"},
         {who:"ines",pos:"negro",mood:"serious",text:"(Mañana es el juicio.)"}],
    places:{
      locutorio:{name:"Locutorio de la comisaría", music:"detencion", moves:["casona","comisaria"],
        people:[{who:"tadeo", back:[{who:"tadeo",mood:"down",text:"¿Volvió, abogado? Aquí sigo."}]}],
        enter:[{who:"tadeo",name:"???",mood:"sweat",meet:"tadeo",text:"...¿Usted es el abogado? ¿El del diario?"},
               {who:"ines",text:"Justo Valdivia, defensor. ¿Tadeo Fuegos?"},
               {who:"tadeo",mood:"down",text:"Sí... Gracias por venir. Los otros ni contestaron."}],
        talk:[
          {id:"t_quien", who:"tadeo", t:"¿Quién eres?", lines:[
            {who:"tadeo",text:"Tadeo Fuegos. De Puerto Williams."},
            {who:"tadeo",text:"Tres días de ferry y bus. Llegué antenoche."},
            {who:"ines",mood:"think",flag:"t_quien",text:"(Puerto Williams. El fin del mundo, literal.)"}]},
          {id:"t_noche", who:"tadeo", t:"Esa noche", lines:[
            {who:"tadeo",text:"Llegué a la casona como a las diez menos cuarto. Me anoté en un libro y me dieron una pieza."},
            {who:"tadeo",mood:"shock",text:"Desperté con un carabinero encima. Dicen que en mi mochila había una pistola."},
            {who:"tadeo",mood:"down",flag:"sabe_casona",text:"La Casona Ferrada, en Cerro Concepción. Ahí arrendaba."},
            {who:"ines",mood:"serious",text:"(La Casona Ferrada. Tengo que verla con mis propios ojos.)"}]},
          {id:"t_por", who:"tadeo", t:"¿Por qué viniste a Valparaíso?", req:{flags:["t_quien"]}, lines:[
            {who:"tadeo",mood:"sweat",text:"Por... turismo. Eso."},
            {who:"ines",mood:"think",text:"(Se bajó el gorro hasta las cejas.)"},
            {who:"ines",mood:"serious",text:"Te pregunto una sola vez, Tadeo. ¿Tú lo hiciste?"},
            {who:"tadeo",mood:"down",wait:500,text:"...No, abogado. No lo hice."},
            {who:"ines",mood:"think",text:"(Esta vez el gorro no se movió.)"}]},
          {id:"t_leonel", who:"tadeo", t:"Don Leonel", req:{flags:["sabe_casona"]}, lines:[
            {who:"tadeo",mood:"down",text:"Casi ni me saludó."},
            {who:"tadeo",mood:"think",text:"Me miró un rato largo... como si me hubiera visto antes. Y se fue a su oficina."},
            {who:"ines",mood:"think",text:"(¿Un rato largo?)"}]},
          {id:"t_ultimo", who:"tadeo", t:"Lo último que recuerdas", req:{flags:["sabe_casona"]}, lines:[
            {who:"tadeo",mood:"think",text:"La señora Malva me llevó un té a la pieza. Hacía frío."},
            {who:"tadeo",mood:"smile",text:"Me tapó con una frazada gruesa y me dijo: «Aquí no estás solo»."},
            {who:"tadeo",mood:"down",flag:"t_frazada",text:"Hace un año que nadie me decía algo así."},
            {who:"ines",mood:"down",text:"(...)"}]},
        ],
        present:{tadeo:{
          fotomadre:[{who:"tadeo",mood:"angry",text:"¡¿Por qué anda con eso?! Es mía."},
                     {who:"ines",mood:"think",text:"(Otra vez el gorro hasta las cejas.)"}],
          "fotomadre:again":[{who:"tadeo",mood:"down",text:"No quiero hablar de ella, abogado."}],
          default:[{who:"tadeo",text:"No sé qué es eso, abogado."}]}}},

      casona:{name:"Casona Ferrada — entrada", req:{flags:["sabe_casona"]}, moves:["pieza","oficinahostal","aurelio","comisaria","locutorio"],
        people:[{who:"eduardo", req:{not:["edu_fue"]}, back:[{who:"eduardo",mood:"sweat",text:"¿Otra vez usted, Valdivia? Mire, pero no toque."}]}],
        enter:[{who:"eduardo",name:"???",mood:"serious",text:"Alto ahí. Escena del crimen. No pasa nadie."},
               {who:"ines",text:"Soy el abogado defensor del acusado."},
               {who:"eduardo",mood:"think",text:"Usted... yo lo conozco."},
               {who:"eduardo",mood:"shock",text:"¡Es el joven que le ganó al fiscal Fallas! ¡El de la lucha libre!"},
               {who:"eduardo",mood:"smile",text:"Edu Estuardo, Brigada de Investigación. Un gusto, Valdivia."},
               {who:"ines",mood:"sweat",text:"(¿Y qué son esos ropajes?)"}],
        examine:[
          {id:"puerta", t:"La puerta", area:[2,14,24,150], lines:[
            {who:"ines",mood:"think",text:"(Cinta policial. Y en el marco... algo brilla. Desde aquí no alcanzo a verlo.)"}]},
          {id:"calle", t:"La calle", area:[26,30,36,100], lines:[
            {who:"ines",mood:"think",text:"(Adoquines, casas de colores, una escalera que baja al plan.)"},
            {who:"ines",mood:"shock",flag:"vio_cortina",text:"(Al frente, en el segundo piso, una cortina se movió. Alguien está mirando.)"}]},
          {id:"flores", t:"Los maceteros", area:[160,50,22,34], lines:[
            {who:"ines",mood:"think",text:"(Geranios en el primer escalón. Alguien los riega todos los días.)"}]},
          {id:"pasillo", t:"El pasillo", area:[206,10,50,120], req:{flags:["pasar"]}, lines:[
            {who:"ines",mood:"think",text:"(Largo y oscuro. Aunque afuera haya sol, aquí no llega.)"},
            {who:"ines",mood:"think",flag:"vio_pasillo",text:"(Al fondo, una pieza de huéspedes. A un lado, una puerta: «Oficina».)"}]},
          {id:"perchero", t:"El perchero", area:[72,40,32,80], req:{flags:["pasar"]}, lines:[
            {who:"ines",mood:"think",text:"(Un perchero antiguo con espejo, justo frente a la puerta.)"},
            {who:"ines",mood:"think",text:"(Me veo yo... y detrás de mí, el pasillo entero.)"}]},
          {id:"mostrador", t:"El mostrador", area:[104,62,76,58], req:{flags:["pasar"]}, lines:[
            {who:"ines",mood:"think",text:"(El registro de llegada. Última firma: «Fuegos, Puerto Williams. 21:45».)"}]},
        ],
        talk:[
          {id:"e_escena", who:"eduardo", t:"¿Qué pasó aquí?", lines:[
            {who:"eduardo",mood:"sweat",text:"No le puedo contar mucho, o el fiscal me ahorca. Pero tiene derecho a investigar."},
            {who:"ines",text:"¿Quién es el fiscal?"},
            {who:"eduardo",text:"Apenas supo que usted defendía al muchacho, abrió la puerta de su oficina y gritó..."},
            {who:"eduardo",mood:"shock",text:"«¡Protesto! ¡El novato que le ganó a Fallas es todo mío!»"},
            {who:"ines",mood:"sweat",text:"(Esa forma de decir «protesto»... Penna.)"},
            {who:"eduardo",flag:"e_escena",text:"Dieciocho juicios, dieciocho condenas. Suerte, Valdivia."}]},
          {id:"e_carpeta", who:"eduardo", t:"La carpeta de investigación", req:{flags:["e_escena"]}, lines:[
            {who:"eduardo",text:"Víctima en el umbral, boca abajo. Dos disparos, casi al mismo tiempo."},
            {who:"eduardo",evidence:"autopsia",text:"La autopsia. Esto ya lo tiene la fiscalía."},
            {who:"eduardo",evidence:"video",flag:"pasar",text:"Y el video de la cámara municipal de calle Templeman."},
            {who:"eduardo",mood:"write",text:"Las armas se quedan con la fiscalía hasta el juicio. Puede pasar a mirar."},
            {who:"eduardo",mood:"sweat",flag:"edu_fue",text:"Me voy a la comisaría. Si va para allá, tenga cuidado: está él."}]},
        ],
        present:{eduardo:{default:[{who:"eduardo",text:"No me muestre cosas, Valdivia. Yo trabajo para la fiscalía."}]}}},

      oficinahostal:{name:"Oficina del hospedaje", req:{flags:["vio_pasillo"]}, music:"detencion", moves:["casona","pieza"],
        people:[{who:"malva",
           hello:[{who:"malva",mood:"shock",text:"¡Ay! Me asustó. Estaba ordenando las cuentas..."},
                  {who:"malva",mood:"down",meet:"malva",text:"Soy Malva. La hija de... de don Leonel."},
                  {who:"malva",mood:"smile",text:"Usted es el abogado del muchacho. ¿Le sirvo un tecito?"}],
           back:[{who:"malva",mood:"smile",text:"Abogado. ¿Otro tecito?"}]}],
        examine:[
          {id:"libro1", t:"El cuaderno abierto", area:[128,96,58,20], lines:[
            {who:"ines",mood:"think",evidence:"libro",text:"(Un libro de cuentas. Letra redonda, todo anotado al peso.)"},
            {who:"malva",mood:"smile",text:"Las cuentas de la casa las llevo yo. Desde los veinte años."}]},
          {id:"cuadro1", t:"El cuadro", area:[180,12,52,50], lines:[
            {who:"ines",mood:"think",text:"(Una pintura antigua del puerto.)"},
            {who:"malva",mood:"smile",text:"La pintó mi abuelo. Él construyó esta casa."}]},
          {id:"ventana1", t:"La ventana", area:[16,0,64,96], lines:[
            {who:"ines",mood:"think",text:"(Vista al cerro. Desde aquí no se ve ni la entrada ni el pasillo.)"}]},
          {id:"cajon1", t:"El escritorio", area:[148,140,70,42], lines:[
            {who:"ines",mood:"think",text:"(Un cajón con llave. Con la cerradura intacta.)"}]},
        ],
        talk:[
          {id:"m_casa", who:"malva", t:"La casona", lines:[
            {who:"malva",text:"Era de mi abuelo. Mi papá la hizo hospedaje. Yo la administro."},
            {who:"malva",mood:"smile",flag:["habla_malva","m_esanoche"],text:"Desayunos, sábanas, cuentas... y el té. Siempre el té."}]},
          {id:"m_noche", who:"malva", t:"Esa noche", req:{flags:["m_esanoche"]}, lines:[
            {who:"malva",mood:"sweat",text:"Yo estaba en la cocina, lavando tazas. Sentí los disparos..."},
            {who:"ines",mood:"think",text:"(La taza le tintinea en el platillo.)"},
            {who:"malva",mood:"down",text:"Y me escondí. Pensé que habían entrado a robar."}]},
          {id:"m_papa", who:"malva", t:"Su padre", req:{flags:["m_esanoche"]}, lines:[
            {who:"malva",mood:"down",text:"Era duro. Prestaba plata y la cobraba. Mucha gente le debía."},
            {who:"malva",mood:"down",text:"Pero era mi papá."}]},
          {id:"m_tadeo", who:"malva", t:"Tadeo", req:{flags:["m_esanoche"]}, lines:[
            {who:"malva",text:"Un muchacho tranquilo. Le llevé su té, como a todos."},
            {who:"malva",mood:"down",text:"Nunca pensé que él..."},
            {who:"ines",mood:"down",text:"No siga si no puede."}]},
          {id:"m_vecino", who:"malva", t:"Los vecinos", lines:[
            {who:"malva",mood:"smile",flag:"vio_cortina",text:"Don Aurelio, el de enfrente. Ve todo con sus binoculares. Todo."}]},
        ],
        present:{malva:{
          libro:[{who:"malva",mood:"smile",text:"Mis cuentas. Si quiere, se lo presto. No tengo nada que esconder."}],
          fotomadre:[{who:"malva",mood:"sweat",text:"No sé quién es. Es del muchacho, ¿no? Guárdela."},
                     {who:"ines",mood:"think",text:"(La taza otra vez. Tlin, tlin.)"}],
          default:[{who:"malva",mood:"sweat",text:"No sé qué decirle de eso, abogado."}]}}},

      pieza:{name:"Pieza del fondo", req:{flags:["pasar"]}, moves:["casona","oficinahostal"],
        examine:[
          {id:"plano", t:"El plano de la pared", area:[202,36,46,40], lines:[
            {who:"ines",mood:"think",evidence:"plano",text:"(Plano de evacuación de la casona. Me lo llevo.)"}]},
          {id:"mochila", t:"La mochila", area:[212,94,42,58], lines:[
            {who:"ines",mood:"think",text:"(Ropa, un saco de dormir, un mapa de la Patagonia lleno de anotaciones.)"},
            {who:"ines",mood:"think",evidence:"fotomadre",text:"(Y una foto vieja en el bolsillo de adelante.)"}]},
          {id:"cama", t:"La frazada", area:[112,78,84,52], lines:[
            {who:"ines",mood:"think",text:"(Una frazada gruesa, tejida a mano. Con un borde de lana roja.)"},
            {who:"ines",mood:"think",text:"(Esto no es de hostal.)"}]},
          {id:"taza", t:"La taza del velador", area:[200,84,13,14], lines:[
            {who:"ines",mood:"think",text:"(Una taza con restos de té frío.)"}]},
          {id:"puertap", t:"La puerta", area:[0,16,44,146], lines:[
            {who:"ines",mood:"think",text:"(Desde aquí se ve todo el pasillo, hasta la entrada.)"}]},
        ]},

      aurelio:{name:"Casa de Aurelio Mirón", req:{flags:["vio_cortina"]}, moves:["casona"],
        examine:[
          {id:"a_ventana", t:"La ventana", area:[168,10,72,98], lines:[
            {who:"ines",mood:"think",text:"(La Casona Ferrada, justo enfrente. Se ve la puerta perfecta.)"},
            {who:"ines",mood:"think",text:"(Si la puerta está abierta, se ve también un buen trecho del pasillo.)"}]},
          {id:"a_cuaderno", t:"El cuaderno de la mesita", area:[196,108,28,16], lines:[
            {who:"ines",mood:"think",text:"(Patentes, horas. «Martes: el cartero llegó tarde. Otra vez».)"},
            {who:"aurelio",mood:"sweat",text:"¡Eso es privado! Es... el guion del programa."}]},
          {id:"a_sillon", t:"El sillón", area:[112,80,60,56], lines:[
            {who:"ines",mood:"think",text:"(Hundido con la forma exacta de una persona. Apuntando a la ventana.)"}]},
        ],
        people:[{who:"aurelio", back:[{who:"aurelio",mood:"smile",text:"¡Volvemos al aire! ¿Otra pregunta para Radio Mirón?"}]}],
        enter:[{who:"aurelio",name:"???",mood:"shock",text:"¡Aquí Radio Mirón, informando! ¡Un joven de terno sube a mi casa!"},
               {who:"ines",mood:"sweat",text:"Abogado. Defensor. Y usted... ¿transmite?"},
               {who:"aurelio",mood:"smug",meet:"aurelio",text:"En mi cabeza, joven. Aurelio Mirón. Vecino y vigilante del barrio, sin sueldo."}],
        talk:[
          {id:"a_vio", who:"aurelio", t:"¿Qué vio esa noche?", lines:[
            {who:"aurelio",text:"¡Radio Mirón, edición especial! 23:16: un taxi se va de la casona."},
            {who:"aurelio",mood:"shock",flag:"vio_aurelio",text:"23:41: ¡pum-pum! Dos fogonazos. Y una camioneta roja que se manda cerro abajo."},
            {who:"aurelio",mood:"smug",text:"El resto, en el juicio. Me citaron, ¿sabe? Como testigo estrella."}]},
          {id:"a_ferrada", who:"aurelio", t:"Los Ferrada", lines:[
            {who:"aurelio",text:"Don Leonel prestaba plata. Cobraba caro y cobraba puntual."},
            {who:"aurelio",mood:"smile",text:"La Malva, en cambio, un amor. Siempre con su delantal, de arriba para abajo."}]},
          {id:"a_bino", who:"aurelio", t:"Los binoculares", lines:[
            {who:"aurelio",mood:"smug",text:"Alemanes. De mi suegro. Se ve hasta el puerto."},
            {who:"ines",mood:"sweat",text:"(Y la vida de todos los vecinos, seguro.)"}]},
        ],
        present:{aurelio:{
          video:[{who:"aurelio",mood:"smug",text:"¡Igualito a lo que vi yo! Pero en mi versión hay más emoción."}],
          default:[{who:"aurelio",mood:"confused",text:"¿Y eso? Déjeme ver con los binoculares... no, igual no sé."}]}}},

      comisaria:{name:"Comisaría", req:{flags:["edu_fue"]}, moves:["locutorio","casona"],
        examine:[
          {id:"c_mural", t:"El diario mural", area:[30,0,92,62], lines:[
            {who:"ines",mood:"think",text:"(Recortes de diario. «Fiscal Penna: dieciocho de dieciocho».)"}]},
          {id:"c_bandera", t:"La bandera", area:[0,0,28,110], lines:[
            {who:"ines",mood:"think",text:"(Un poco desteñida, pero bien planchada.)"}]},
        ],
        people:[{who:"fiscal",
          hello:[{who:"fiscal",mood:"serious",wait:400,text:"...Así que usted es el famoso Valdivia."},
                 {who:"ines",text:"Fiscal Penna."},
                 {who:"fiscal",mood:"smug",text:"Le ganó a Fallas. Felicitaciones. Fallas pierde con cualquiera."},
                 {who:"fiscal",pose:"bigote",text:"Yo no."}],
          back:[{who:"fiscal",pose:"cafe",text:"¿Todavía por aquí? *sorbo*"}]}],
        talk:[
          {id:"p_caso", who:"fiscal", t:"El caso", lines:[
            {who:"fiscal",mood:"serious",text:"Un homicidio, Valdivia. No un cinturón de lucha libre. Esta vez hay una vida en juego."}]},
          {id:"p_acusado", who:"fiscal", t:"Tadeo", lines:[
            {who:"fiscal",text:"Llega en la noche. Esa misma noche hay un muerto en la puerta. Y el arma, en su mochila."},
            {who:"fiscal",pose:"cafe",text:"Yo no creo en coincidencias. *sorbo*"}]},
          {id:"p_camioneta", who:"fiscal", t:"La camioneta del video", req:{ev:["video"]}, lines:[
            {who:"fiscal",pose:"cruzado",text:"Una camioneta que pasa por una calle. Todavía no es un delito."},
            {who:"fiscal",mood:"smug",flag:"habla_penna",text:"Cuando encuentre algo mejor, venga a verme. Le invito un café."}]},
        ],
        present:{fiscal:{default:[{who:"fiscal",mood:"smug",text:"Guárdese eso para el juicio, colega."}]}}},
    }},

  /* ===================== DÍA 3 (después de la confesión) ===================== */
  dia2: {
    start:"locutorio", music:"investigacion", fecha:"17 de marzo", hora:9*60+10, paso:25,
    done:{ev:["llavecruz","contrato"], flags:["t_noqui","chayo_flash","bala_marco","termo","echado"]},
    hints:{
      t_noqui:"(Tadeo confesó. Tengo que escucharlo... aunque no quiera.)",
      chayo_flash:"(Chayo sabe de fotos. La foto de la mochila tiene un nombre tachado...)",
      bala_marco:"(El revólver disparó una bala. ¿Dónde quedó? En la casona, la puerta...)",
      llavecruz:"(Ricky dijo que perdió herramientas esa noche. ¿Dónde se le habrán caído?)",
      termo:"(Malva anda por la casona. No he hablado con ella hoy.)",
      contrato:"(La tarjeta de Bárbara Plusvalía. Las oficinas de Hoteles Mirador.)",
      echado:"(La tarjeta de Bárbara Plusvalía. Las oficinas de Hoteles Mirador.)"},
    end:[{cmd:"negro", ms:900, pos:"negro"},
         {who:"ines",pos:"negro",mood:"think",text:"(Una bala en el marco. Una llave de cruz. Un contrato firmado a las 22:05.)"},
         {who:"ines",pos:"negro",mood:"serious",text:"(Y un cliente que jura que mató a alguien de frente.)"},
         {who:"ines",pos:"negro",mood:"serious",music:"suspenso",text:"(Mañana, Tadeo. Aunque tenga que defenderte de ti mismo.)"}],
    places:{
      locutorio:{name:"Locutorio de la comisaría", music:"detencion", moves:["hospital"],
        people:[{who:"tadeo", back:[{who:"tadeo",mood:"down",text:"...Ya le dije que no me defienda, abogado."}]}],
        enter:[{who:"tadeo",mood:"down",wait:500,text:"..."},
               {who:"ines",mood:"serious",text:"Tadeo."},
               {who:"tadeo",mood:"angry",text:"No me defienda más, abogado. Yo lo hice."}],
        talk:[
          {id:"t_como", who:"tadeo", t:"¿Cómo lo hiciste?", lines:[
            {who:"tadeo",mood:"down",text:"Salí de la pieza. Él estaba en la puerta."},
            {who:"tadeo",mood:"angry",text:"Le disparé de frente, con una pistola que traje del sur."},
            {who:"ines",mood:"think",text:"(No me mira. Y el gorro le tapa hasta las cejas.)"},
            {who:"ines",mood:"serious",text:"Tadeo. ¿A quién estás cuidando?"},
            {who:"tadeo",mood:"down",wait:500,flag:"t_noqui",text:"...A nadie. Váyase, por favor."},
            {who:"ines",mood:"think",text:"(Chayo. Necesito a Chayo.)"}]},
        ],
        present:{tadeo:{
          autopsia:[{who:"tadeo",mood:"sweat",text:"Yo... estaba oscuro. No me acuerdo bien."},
                    {who:"ines",mood:"think",text:"(No se acuerda de cómo mató a un hombre... pero se acuerda de que fue de frente.)"}],
          pistola:[{who:"tadeo",mood:"angry",text:"Esa. La traje del sur. Ya le dije."}],
          fotomadre:[{who:"tadeo",mood:"cry",text:"¡Deje a mi mamá fuera de esto!"}],
          default:[{who:"tadeo",mood:"down",text:"No importa, abogado. Ya está."}]}}},

      hospital:{name:"Hospital Van Buren", req:{flags:["t_noqui"]}, moves:["locutorio","casona"],
        people:[{who:"chayo",
          hello:[{who:"chayo",mood:"surprise",text:"¡Justo! Lo vi en la tele. ¿Confesó? ¿En serio?"},
                 {who:"ines",mood:"down",text:"En serio. Y jura que disparó de frente."},
                 {who:"chayo",mood:"think",text:"La autopsia dice nuca. Alguien está mintiendo... y no es el muerto."}],
          back:[{who:"chayo",mood:"smile",text:"¿Me trajiste algo que mirar?"}]}],
        talk:[
          {id:"h_pierna", who:"chayo", t:"Tu pierna", lines:[
            {who:"chayo",mood:"annoyed",text:"Muleta, dos semanas. Y el de la camioneta, feliz de la vida."},
            {who:"chayo",mood:"smile",text:"Mañana me dan el alta. Aunque tenga que salir saltando en un pie."}]},
        ],
        present:{chayo:{
          fotomadre:[
            {who:"chayo",mood:"surprise",show:"fotomadre",text:"Esta foto... está tachada a lápiz pasta, encima de grafito."},
            {who:"chayo",mood:"think",text:"El grafito brilla distinto. Con un flash bien de lado, saldría lo de abajo."},
            {who:"ines",text:"¿Puedes hacerlo ahora?"},
            {who:"chayo",mood:"annoyed",text:"Mi cámara está en el auto de mi mamá. Mañana. Me dan el alta y voy al juicio."},
            {who:"chayo",pose:"point",flag:"chayo_flash",text:"Guárdala bien. Y si alguien pregunta quién es esa mujer, me llamas."}],
          "fotomadre:again":[{who:"chayo",pose:"point",text:"Mañana, Justo. Flash de lado. Confía en mí."}],
          video:[{who:"chayo",mood:"angry",text:"¡Esa camioneta! 23:42 bajando por Templeman... A mí me pasaron por encima a las 23:45."},
                 {who:"ines",mood:"think",text:"(Tres minutos.)"}],
          default:[{who:"chayo",mood:"think",text:"Mmm... eso no me dice nada. ¿No tienes una foto?"}]}}},

      casona:{name:"Casona Ferrada — entrada", req:{flags:["t_noqui"]}, moves:["hospital","mirador"],
        people:[{who:"rocky", req:{flags:["ricky_llega"], not:["ricky_fue"]}},
                {who:"malva", req:{flags:["ricky_fue"]},
                 hello:[{who:"malva",mood:"down",text:"Abogado. No esperaba verlo."},
                        {who:"ines",mood:"think",text:"(Está llenando un termo. Y tiene una frazada doblada sobre el brazo.)"}],
                 back:[{who:"malva",mood:"down",text:"...Abogado."}]}],
        enter:[
          {who:"ines",mood:"think",show:"revolver",text:"(El revólver de Leonel. Le falta una bala.)"},
          {who:"ines",mood:"think",music:"logica",text:"(Si disparó desde la puerta... ¿dónde terminó esa bala?)"},
          {cmd:"senalar", img:"assets/pruebas/plano-victima.png", area:[28,150,40,24],
           ayuda:"Toca el lugar de la casona donde debería haber quedado la bala del revólver.",
           wrong:[{who:"ines",mood:"think",text:"(No... Leonel estaba en el umbral, mirando hacia la calle. Otra vez.)"}]},
          {who:"ines",mood:"serious",text:"(La puerta. Ese brillo de ayer...)"},
          {who:"ines",mood:"shock",flag:"bala_marco",text:"(¡Una bala! Incrustada en el marco, por el lado de afuera.)"},
          {desc:["revolver","Revólver .38, junto a la mano de la víctima. Le falta una bala. Bala .38 incrustada en el marco exterior de la puerta."],
           show:"revolver",text:"Ficha actualizada: «Revólver .38»."},
          {who:"ines",mood:"think",music:"investigacion",text:"(Afuera se estaciona una camioneta. Roja.)"},
          {who:"rocky",name:"???",mood:"sweat",text:"Permiso... ¿Está doña Malva?"},
          {who:"ines",text:"¿Quién la busca?"},
          {who:"rocky",mood:"normal",meet:"rocky",flag:"ricky_llega",text:"Ricardo González. Ricky. Y ella es la Colorina. Mi camioneta."}],
        examine:[
          {id:"puerta2", t:"La puerta", area:[2,14,24,150], lines:[
            {who:"ines",mood:"think",text:"(El agujero de la bala, en el marco de afuera. A la altura de una cabeza.)"}]},
          {id:"perchero2", t:"El perchero", area:[72,40,32,80], lines:[
            {who:"ines",mood:"think",text:"(El espejo del perchero. Desde la puerta se ve el pasillo, en el reflejo.)"}]},
          {id:"flores2", t:"Los maceteros", area:[160,50,22,34], req:{flags:["k_herr"]}, lines:[
            {who:"ines",mood:"think",text:"(Entre los geranios del primer escalón... algo de fierro.)"},
            {who:"ines",mood:"shock",evidence:"llavecruz",flag:"vio_llave",text:"(¡Una llave de cruz! Oxidada.)"},
            {who:"rocky",mood:"shock",text:"¡Mi llave! ¡La andaba buscando!"},
            {who:"ines",mood:"serious",text:"Se queda conmigo, señor González. Por ahora."}],
           again:[{who:"ines",mood:"think",text:"(Ahí estaba la llave de cruz.)"}]},
        ],
        talk:[
          {id:"k_quien", who:"rocky", t:"¿Qué hace aquí?", lines:[
            {who:"rocky",mood:"down",text:"Vengo a darle el pésame a la Malvita. Y a ver si... la deuda..."},
            {who:"rocky",mood:"sweat",text:"No, no, el pésame no más. Uno es de buena familia."},
            {who:"ines",mood:"think",flag:"k1",text:"(¿La deuda?)"}]},
          {id:"k_noche", who:"rocky", t:"Esa noche", req:{flags:["k1"]}, lines:[
            {who:"rocky",mood:"shock",text:"¿Esa noche? ¡Yo no estaba!"},
            {who:"ines",mood:"think",text:"(Camioneta roja. 23:42. Bajando por Templeman.)"},
            {who:"rocky",mood:"sweat",text:"Bueno... pasé. Pasando. Y vi cosas raras, abogado. Tacitas volando."},
            {who:"ines",mood:"confused",text:"¿Tacitas?"},
            {who:"rocky",mood:"beg",flag:"k2",text:"¡Tacitas! Le juro. No le cuente a nadie, me van a creer loco."}]},
          {id:"k_colorina", who:"rocky", t:"La Colorina", req:{flags:["k2"]}, lines:[
            {who:"rocky",mood:"smile",text:"Mi niña. Roja, lindísima, todavía no la termino de pagar."},
            {who:"rocky",mood:"down",text:"Esa noche se me pinchó un neumático subiendo el cerro. Y perdí herramientas."},
            {who:"rocky",mood:"sweat",flag:"k_herr",text:"Con el susto se me cayó todo. No sé ni dónde."},
            {who:"ines",mood:"think",text:"(¿Con el susto?)"}]},
          {id:"k_juicio", who:"rocky", t:"Mañana, en el juicio", req:{ev:["llavecruz"]}, lines:[
            {who:"ines",mood:"serious",text:"Señor González, mañana lo van a citar a declarar."},
            {who:"rocky",mood:"shock",text:"¡¿Yo?!"},
            {who:"ines",mood:"serious",text:"Su camioneta sale en un video a las 23:42. Si no lo cita la fiscalía, lo cito yo."},
            {who:"rocky",mood:"down",text:"...Ya. Pero que conste que yo no le hice nada a nadie."},
            {who:"ines",mood:"think",sale:true,flag:"ricky_fue",text:"(Se fue sin darle el pésame a nadie.)"}]},
        ],
        present:{
          rocky:{
            video:[{who:"rocky",mood:"shock",anim:"hit",text:"¡La Colorina! ¡Salió en la tele municipal!"},
                   {who:"rocky",mood:"sweat",text:"Estaba apurado, nada más. ¡Bajar rápido no es delito!"}],
            default:[{who:"rocky",mood:"sweat",text:"¡Yo de eso no sé nada, abogado!"}]},
          malva:{
            default:[{who:"malva",mood:"down",text:"Ahora no, abogado. Por favor."}]}},
        },

      mirador:{name:"Oficinas Hoteles Mirador", req:{flags:["termo"]}, moves:["casona"],
        people:[{who:"barbara", req:{flags:["vio_compra"], not:["echado"]}}],
        enter:[{who:"ines",mood:"think",text:"(La secretaria me dijo que pasara y esperara. No hay nadie.)"}],
        examine:[
          {id:"m_escritorio", t:"El escritorio", area:[0,92,118,100], lines:[
            {who:"ines",mood:"think",text:"(Carpetas, planos de hoteles... y una carpeta con mi cara.)"},
            {who:"ines",mood:"think",text:"(Y debajo, un papel con un timbre de notario.)"},
            {who:"ines",mood:"shock",evidence:"contrato",text:"(«Promesa de compraventa. Casona Ferrada».)"},
            {who:"barbara",mood:"smug",flag:"vio_compra",text:"¿Se le perdió algo en mi escritorio, joven?"},
            {who:"ines",mood:"shock",anim:"hit",text:"¡Señora Plusvalía!"},
            {who:"barbara",mood:"smile",text:"Siéntese. Me gusta conversar con gente que sabe buscar."},
            {who:"barbara",mood:"smug",text:"Dígame, ¿cuánto vale usted, joven?"},
            {who:"ines",mood:"serious",text:"No estoy en venta, señora."},
            {who:"barbara",mood:"smile",text:"Todo está en venta. Las casonas, las firmas, los abogados de la Defensoría."},
            {who:"barbara",mood:"smug",text:"Lo que cambia es el precio."}],
           again:[{who:"ines",mood:"think",text:"(Ahí estaba el contrato.)"}]},
        ],
        talk:[
          {id:"b_contrato", who:"barbara", t:"El contrato", lines:[
            {who:"ines",mood:"serious",show:"contrato",text:"Esto dice «firmado el 14 de marzo, a las 22:05»."},
            {who:"barbara",mood:"smile",text:"Soy puntual. Anoto la hora de todo. Es un buen hábito."},
            {who:"ines",mood:"think",text:"(22:05. A esa hora Leonel estaba vivo.)"},
            {who:"barbara",mood:"angry",text:"Y ahora salga de mi oficina."},
            {who:"barbara",pose:"point",anim:"slam",text:"¡SEGURIDAD!"},
            {who:"ines",mood:"sweat",anim:"hit",sale:true,flag:"echado",text:"¡Suéltenme! ¡Puedo irme solo!"}]},
        ],
        present:{barbara:{default:[{who:"barbara",mood:"smug",text:"Eso no vale nada, joven. Y yo sé de precios."}]}}},
    }},
};
/* Malva en la casona (Día 3): conversación que abre las oficinas de Hoteles Mirador */
INV.dia2.places.casona.talk.push(
  {id:"o_termo", who:"malva", t:"¿Para quién es eso?", req:{flags:["ricky_fue"]}, lines:[
    {who:"malva",mood:"down",text:"¿El termo? Para el muchacho. En la comisaría hace frío."},
    {who:"malva",mood:"down",text:"Y la frazada. Se la voy a llevar."},
    {who:"ines",mood:"think",text:"(No me mira a los ojos.)"},
    {who:"ines",mood:"serious",text:"Señora Malva, ¿usted conoce a la señora Plusvalía?"},
    {who:"malva",mood:"sweat",text:"Quería comprar la casa. Mi papá no quiso. Nada más."},
    {who:"ines",mood:"think",text:"(La taza ya no está. Pero el termo le tiembla en las manos.)"},
    {who:"ines",mood:"think",flag:"termo",text:"(La tarjeta de Plusvalía. Hoteles Mirador. Es hora de hacerle una visita.)"}]});

/* ---------- CONTRAINTERROGATORIOS ---------- */
const CROSS = {
  /* ===== Día 2 ===== */
  e1: {who:"eduardo", title:"La escena del crimen", music:"interrogatorio",
    loopHint:[{who:"ines",mood:"think",text:"(«De frente». ¿Qué dice exactamente la autopsia?)"}],
    statements:[
      {id:"a", text:"Llegamos a las 23:52. La hija de la víctima nos esperaba en la puerta, llorando.",
       press:[{who:"ines",text:"¿Quién llamó a Carabineros?"},{who:"eduardo",text:"Ella misma. A las 23:44."}]},
      {id:"b", text:"Don Leonel estaba en el umbral, boca abajo. Junto a su mano, un revólver.",
       press:[{who:"ines",text:"¿Un revólver? ¿De la víctima?"},{who:"eduardo",mood:"write",text:"Inscrito a su nombre. Con una bala menos."},
              {who:"ines",mood:"think",text:"(Leonel también disparó.)"}]},
      {id:"c", text:"Fue un tiroteo de frente: el muchacho le disparó desde la puerta y don Leonel respondió.", contra:"autopsia",
       press:[{who:"ines",text:"¿De frente? ¿Está seguro?"},{who:"eduardo",mood:"sweat",text:"Dos disparos, cara a cara. Es lo más lógico, ¿no?"}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Un tiroteo de frente es imposible!"},
        {who:"ines",pose:"papel",show:"autopsia",text:"La autopsia dice: orificio de entrada [r]en la nuca[/r]."},
        {who:"ines",pose:"point",text:"Leonel estaba en el umbral, mirando a la calle. ¡La bala vino desde adentro, por la espalda!"},
        {who:"eduardo",mood:"shock",anim:"hit",text:"¡¿La nuca?!"},
        {who:"fiscal",mood:"serious",wait:300,text:"..."},
        {who:"fiscal",pose:"bigote",text:"Bien visto. Entonces el acusado no le disparó de frente."},
        {who:"fiscal",pose:"point",text:"Salió de su pieza, caminó por el pasillo y le disparó [r]por la espalda[/r]. Igual de muerto."},
        {who:"ines",mood:"sweat",text:"(Me la devolvió. Y peor que antes.)"},
        {who:"fiscal",mood:"smug",text:"Investigador, entregue las armas al tribunal."},
        {who:"eduardo",evidence:"revolver",text:"El revólver de la víctima. Le falta una bala."},
        {who:"eduardo",evidence:"pistola",text:"Y la pistola 9 mm. Estaba en la mochila del acusado."},
        {who:"fiscal",pose:"cafe",text:"Inscrita a nombre de la víctima, por cierto. El muchacho se la robó y la usó. *sorbo*"}]},
    ]},
  a1: {who:"aurelio", title:"Radio Mirón, edición especial", music:"allegro",
    loopHint:[{who:"ines",mood:"think",text:"(¿Desde la casa de enfrente se puede ver la pieza del fondo? Revisa el plano.)"}],
    statements:[
      {id:"a", mood:"smug", text:"¡Aquí Radio Mirón! Yo miro la calle todas las noches. Por seguridad, ah.",
       press:[{who:"ines",text:"¿Todas las noches?"},{who:"aurelio",mood:"smug",text:"Y algunas tardes. Y las mañanas de feria."}]},
      {id:"b", text:"23:16, un taxi. 23:41, ¡pum-pum! Dos fogonazos en la puerta, y la camioneta roja escapando.",
       press:[{who:"ines",text:"¿Dos fogonazos en la puerta?"},{who:"aurelio",text:"Uno en la puerta. Y otro más adentro, casi al tiro."},
              {who:"ines",mood:"think",text:"(Más adentro...)"}]},
      {id:"c", text:"Y después vi al de la mochila en la ventana de su pieza, con algo en la mano.", contra:"plano", sigue:true, revela:["d"],
       press:[{who:"ines",text:"¿Qué tenía en la mano?"},{who:"aurelio",text:"Algo oscuro. Brillante. ¡Una pistola, pues!"}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"Señor Mirón, ¿la ventana de qué pieza?"},
        {who:"ines",pose:"papel",show:"plano",text:"La pieza del fondo [r]no tiene ventana a la calle[/r]."},
        {who:"aurelio",mood:"shock",anim:"hit",text:"¿No? ¡Pero si yo vi...!"},
        {who:"aurelio",mood:"sweat",text:"Bueno... la puerta de la casona quedó abierta, ¿ya? Algo vi por ahí."},
        {who:"jueza",mood:"serious",text:"Corrija su testimonio, señor Mirón. Con precisión."}]},
      {id:"d", hidden:true, text:"Por la puerta abierta vi una melena larga y oscura correr por el pasillo, hacia el fondo.", contra:"tadeo", requiere:"c",
       press:[{who:"ines",text:"¿Una melena?"},{who:"aurelio",mood:"smug",text:"Larga, oscura, al viento. Como de comercial de champú."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Esa melena no pudo ser de mi cliente!"},
        {who:"ines",pose:"papel",show:"tadeo",text:"Tadeo Fuegos está [r]rapado[/r]. Siempre con gorro de lana."},
        {who:"tadeo",pos:"defensa",mood:"sweat",text:"...Es verdad. Me lo corté en el ferry."},
        {who:"aurelio",pos:"estrado",mood:"shock",anim:"hit",text:"¡Rapado como huevo!"},
        {who:"jueza",mood:"shock",text:"Entonces... ¿quién corría por ese pasillo?"}]},
    ]},

  /* ===== Día 4 ===== */
  t2: {who:"tadeo", title:"Cómo lo maté", music:"interrogatorio", fiscal:false,
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) Dice «de frente». ¿No tenías un papel que decía otra cosa?"},
              {who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) Y fíjate de dónde dice que sacó el arma."}],
    statements:[
      {id:"a", mood:"down", text:"Esa noche salí de mi pieza y caminé por el pasillo hasta la entrada.",
       press:[{who:"ines",text:"¿A qué hora?"},{who:"tadeo",mood:"sweat",text:"No sé. Tarde."},
              {who:"ines",mood:"think",text:"(El gorro, hasta las cejas.)"}]},
      {id:"b", mood:"angry", text:"Don Leonel estaba en la puerta. Le disparé de frente.", contra:"autopsia", sigue:true,
       press:[{who:"ines",text:"¿De frente? ¿Te miró?"},{who:"tadeo",mood:"angry",text:"¡Sí! Me miró. Y yo disparé."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Tadeo, la bala entró por la nuca!"},
        {who:"ines",pose:"papel",show:"autopsia",text:"Si Leonel te miraba, ¿cómo le disparaste en la nuca?"},
        {who:"tadeo",mood:"shock",anim:"hit",text:"¡...!"},
        {who:"tadeo",mood:"sweat",text:"Me... me equivoqué. Se dio vuelta. Eso."},
        {who:"ines",mood:"think",text:"(Sigue. Hay algo más que no calza.)"}]},
      {id:"c", text:"La pistola la traje del sur, en la mochila. Era mía.", contra:"pistola", requiere:"b",
       antes:[{who:"ines",mood:"think",text:"(Todavía no. Primero lo de «de frente».)"}],
       press:[{who:"ines",text:"¿Tuya? ¿Desde Puerto Williams?"},{who:"tadeo",mood:"angry",text:"¡Mía! Tres días de ferry con ella."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"slam",anim:"slam",text:"¡Esa pistola nunca estuvo en el sur!"},
        {who:"ines",pose:"papel",show:"pistola",text:"Está [r]inscrita a nombre de Leonel Ferrada[/r]. Era de la víctima."},
        {who:"fiscal",pos:"fiscalia",bubble:"objecion",pose:"point",anim:"slam",text:"¡Protesto!"},
        {who:"ines",pos:"defensa",mood:"shock",anim:"hit",text:"¡¿Qué?!"},
        {who:"fiscal",pos:"fiscalia",pose:"point",text:"¡Protesto porque el acusado está confesando MAL!"},
        {who:"fiscal",pose:"alto",text:"De frente, no. Del sur, no. La fiscalía no condena a nadie con una confesión falsa."},
        {who:"jueza",mood:"serious",text:"Ha lugar. Este tribunal no puede aceptar esa confesión."},
        {who:"ines",pos:"defensa",mood:"relieved",text:"(Penna... me ayudó.)"},
        {who:"fiscal",pos:"fiscalia",mood:"smug",text:"No se ilusione. No es una victoria suya, Valdivia..."},
        {who:"fiscal",pose:"point",text:"...es una derrota de su cliente. Mintió bajo juramento. Y alguien le enseñó a hacerlo."},
        {who:"tadeo",pos:"estrado",mood:"down",text:"..."},
        {who:"ines",pos:"defensa",mood:"think",text:"(Tadeo se bajó el gorro hasta tapar los ojos.)"}]},
    ]},
  r2: {who:"rocky", title:"La Colorina y la puerta", music:"interrogatorio", fiscal:false,
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) «Ya sé que vienes armado»... ¿Y venía armado o no?"},
              {who:"chayo",pos:"defensa",mood:"annoyed",text:"(En voz baja) Y eso de «sin tocar a nadie»... yo tengo una opinión."}],
    statements:[
      {id:"a", text:"Mi deuda con don Leonel vencía esa noche, a las 23:30. Fui a pedirle más plazo.",
       press:[{who:"ines",text:"¿Llegó a las 23:30?"},
              {who:"rocky",mood:"sweat",text:"Un poco tarde. Se me pinchó un neumático subiendo el cerro."},
              {who:"ines",mood:"think",text:"(Un neumático pinchado...)"}]},
      {id:"b", text:"Abrí la puerta y don Leonel me gritó: «¡Ya sé que vienes armado!»", contra:"llavecruz", sigue:true,
       press:[{who:"ines",text:"¿Usted venía armado?"},{who:"rocky",mood:"shock",text:"¡No! Bueno... traía algo en la mano. Pero no un arma."},
              {who:"fiscal",pos:"fiscalia",pose:"bigote",text:"«Algo en la mano». La fiscalía queda tranquilísima."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Eso que traía en la mano!"},
        {who:"ines",pose:"papel",show:"llavecruz",text:"Una llave de cruz. Estaba entre los maceteros de la entrada."},
        {who:"rocky",pos:"estrado",mood:"shock",text:"¡Eso! ¡Para el neumático! Ni me acordé de soltarla."},
        {who:"ines",pos:"defensa",mood:"serious",text:"Desde adentro, a oscuras, una llave de cruz parece un arma. Pero hay algo más raro."},
        {who:"ines",pose:"point",text:"Leonel gritó «ya sé» antes de ver nada. Alguien se lo había dicho."},
        {who:"ines",pose:"slam",anim:"slam",text:"¿Quién le dijo a Leonel que Ricky venía armado?"},
        {who:"fiscal",pos:"fiscalia",mood:"think",wait:400,text:"..."},
        {who:"jueza",mood:"serious",text:"Una buena pregunta. Testigo, continúe."}]},
      {id:"c", text:"Él disparó, yo me tiré al suelo. Detrás de él hubo otro fogonazo... y tacitas volando.",
       press:[{who:"ines",text:"¿Tacitas?"},
              {who:"rocky",mood:"beg",text:"¡Tacitas! Le juro. Chiquititas, de colores. En el aire."},
              {who:"jueza",mood:"smile",text:"Silencio en la sala."},
              {who:"fiscal",pos:"fiscalia",mood:"laugh",text:"¡Ja! ¿Y también un servicio de té completo, señor González?"},
              {who:"rocky",pos:"estrado",mood:"angry",text:"¡Lo vi en el espejo del perchero, fiscal! ¡Detrás de don Leonel!"},
              {who:"ines",pos:"defensa",mood:"think",text:"(El espejo del perchero... justo frente a la puerta.)"}]},
      {id:"d", text:"Me subí a la Colorina y me fui. Sin tocar a nadie, se lo juro.", contra:"chayo", requiere:"b",
       antes:[{who:"ines",mood:"think",text:"(Todavía no. Primero tengo que saber qué pasó en esa puerta.)"}],
       press:[{who:"ines",text:"¿Sin tocar a nadie?"},{who:"rocky",mood:"sweat",text:"A nadie. Bajé rapidito no más."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Sí tocó a alguien!"},
        {who:"ines",pose:"papel",show:"chayo",text:"A las 23:45, en calle Templeman, una camioneta atropelló a Rosario Catalán."},
        {who:"chayo",pos:"defensa",mood:"angry",text:"¡Hola! ¡Aquí la tocada!"},
        {who:"ines",mood:"sweat",text:"(Levantó la muleta. Como espada.)"},
        {who:"rocky",pos:"estrado",mood:"shock",anim:"hit",text:"¡¿Usted era la...?!"},
        {who:"rocky",mood:"beg",text:"¡Perdón, señorita! ¡No la vi! ¡Iba muerto de miedo!"},
        {who:"fiscal",pos:"fiscalia",mood:"serious",text:"Eso se investigará aparte. Pero el testigo ya no nos sirve como sospechoso."},
        {who:"fiscal",pose:"cruzado",text:"Estaba afuera, en el suelo, con una llave de cruz. La bala entró por la nuca, desde adentro."}]},
    ]},
  b1: {who:"barbara", title:"Me fui temprano", music:"interrogatorio", fiscal:false,
    loopHint:[{who:"ines",mood:"think",text:"(«A las nueve». ¿La cámara de la calle dice lo mismo?)"}],
    statements:[
      {id:"a", mood:"smug", text:"Cené con el señor Ferrada. Rechazó mi oferta y me echó.",
       press:[{who:"ines",text:"¿Cuánto le ofreció?"},{who:"barbara",mood:"smile",text:"El triple. Hay gente que no sabe sumar."}]},
      {id:"b", text:"Me fui de la casona a las nueve en punto. Anoto la hora de todo.", contra:"video",
       press:[{who:"ines",text:"¿En punto?"},{who:"barbara",mood:"smug",text:"Mi reloj vale más que su sueldo de un año, joven. No se atrasa."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Su reloj se atrasó dos horas y dieciséis minutos!"},
        {who:"ines",pose:"papel",show:"video",text:"La cámara de Templeman: un taxi se aleja de la casona [r]a las 23:16[/r]."},
        {who:"barbara",mood:"think",wait:400,text:"..."},
        {who:"barbara",mood:"smile",text:"Ah, sí. Ese taxi. Me quedé conversando con Malva. Luego fui a un bar del plan."},
        {who:"barbara",mood:"smug",text:"A las 23:41 estaba pidiendo mi segundo pisco sour. Pregúntele al barman."},
        {who:"fiscal",pos:"fiscalia",mood:"serious",text:"Lo confirmamos ayer. El barman la recuerda. Dejó mala propina."},
        {who:"ines",pos:"defensa",mood:"think",text:"(Entonces no disparó. Pero estuvo en la casona hasta las 23:16.)"}]},
    ]},
  m4: {who:"malva", title:"Esa noche, en la cocina", music:"allegro", fiscal:false,
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) Ricky vio tacitas en el espejo. ¿Quién anda con tacitas encima?"},
              {who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) Y el vecino vio una melena corriendo hacia el fondo. ¿Qué hay al fondo?"}],
    statements:[
      {id:"a", mood:"smile", text:"Le llevé su té al muchacho y volví a la cocina. Siempre hay tazas que lavar.",
       press:[{who:"ines",text:"¿A qué hora le llevó el té?"},{who:"malva",mood:"smile",text:"Como a las diez. Hacía frío."}]},
      {id:"b", text:"Cuando sonaron los disparos, yo estaba en la cocina. Lavando tazas.", contra:["malva","plano"], sigue:true,
       press:[{who:"ines",text:"¿Segura?"},{who:"malva",mood:"sweat",text:"Segura."},
              {who:"ines",mood:"think",text:"(Tlin, tlin. La taza.)"}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Usted no estaba en la cocina!"},
        {who:"ines",pose:"papel",show:"plano",text:"Frente a la puerta hay un perchero con espejo. Desde la entrada, en él se ve el pasillo."},
        {who:"ines",pose:"point",text:"Ricky vio en ese espejo, detrás de Leonel, un fogonazo... [r]y tacitas[/r]."},
        {who:"ines",pose:"slam",anim:"slam",show:"malva",text:"¡Las tacitas de su delantal, señora Malva!"},
        {who:"malva",mood:"shock",anim:"hit",text:"¡...!"},
        {who:"fiscal",pos:"fiscalia",mood:"shock",pose:"cafe",text:"*sorbo*... ¡¿cof?!"},
        {who:"malva",pos:"estrado",mood:"sweat",text:"Yo... salí al pasillo al oír el primer disparo. Me asusté."},
        {who:"malva",mood:"sweat",text:"Pero no pasé de ahí."}]},
      {id:"c", text:"Nunca fui al fondo de la casa. Nunca entré a la pieza del muchacho.", contra:"plano", requiere:"b",
       press:[{who:"ines",text:"¿Ni para ver si estaba bien?"},{who:"malva",mood:"down",text:"Tenía miedo. Llamé a Carabineros."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Alguien corrió hacia el fondo!"},
        {who:"ines",pose:"papel",show:"plano",text:"El señor Mirón vio una melena larga correr por el pasillo, hacia el fondo."},
        {who:"ines",pose:"point",text:"Y al fondo hay una sola cosa: [r]la pieza de Tadeo[/r]."},
        {who:"malva",mood:"angry",text:"¡Mi pelo estaba recogido! ¡Siempre está recogido!"},
        {who:"tadeo",pos:"defensa",mood:"down",wait:500,text:"...No esa noche."},
        {who:"ines",pos:"defensa",mood:"shock",text:"¡¿Tadeo?!"},
        {who:"tadeo",mood:"cry",text:"Yo no estaba durmiendo. Fingí. Entró a mi pieza y dejó algo en mi mochila."},
        {who:"tadeo",mood:"cry",text:"Con el pelo suelto. Llevaba el delantal de tacitas."},
        {who:"malva",pos:"estrado",mood:"panic",text:"..."}]},
    ]},
  b2: {who:"barbara", title:"Yo no sabía nada", music:"allegro", fiscal:false,
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) Esta señora anota la hora de todo. ¿No tenías un papel suyo con hora?"}],
    statements:[
      {id:"a", mood:"disdain", text:"Esa noche hablé con Malva de cosas de mujeres. Lloró por su padre.",
       press:[{who:"ines",text:"¿Una hora y media de cosas de mujeres?"},{who:"barbara",mood:"smug",text:"Usted no sabría, joven."}]},
      {id:"b", text:"Lo que Malva hizo, lo hizo sola. Yo no sabía nada.", contra:"contrato", sigue:true, revela:["d"],
       press:[{who:"ines",text:"¿Nada de nada?"},{who:"barbara",mood:"smile",text:"Ni que había café en esa casa. Solo té."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Usted sabía lo suficiente como para firmar!"},
        {who:"ines",pose:"papel",show:"contrato",text:"Promesa de compraventa. Vendedora: [r]Malvina Ferrada[/r]. Firmada a las 22:05."},
        {who:"ines",pose:"point",text:"¡A las 22:05 Leonel estaba vivo! ¿Cómo iba Malva a vender una casa que era de su padre?"},
        {who:"barbara",mood:"sweat",text:"..."},
        {who:"fiscal",pos:"fiscalia",bubble:"objecion",pose:"alto",anim:"slam",text:"¡Protesto! Eso es perfectamente legal, Valdivia."},
        {who:"fiscal",pose:"cruzado",text:"Una promesa puede firmarse para cuando la vendedora herede. Algún día. No prueba nada."},
        {who:"barbara",pos:"estrado",mood:"smile",text:"Gracias, Máximo. Eso iba a decir."}]},
      {id:"d", hidden:true, text:"Era una promesa para cuando Malva heredara. Algún día, en el futuro. Nada más.", contra:"contrato", requiere:"b",
       press:[{who:"ines",text:"¿Algún día?"},{who:"barbara",mood:"smug",text:"Los negocios son pacientes, joven."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"slam",anim:"slam",text:"¡«Algún día» era al día siguiente!"},
        {who:"ines",pose:"papel",show:"contrato",text:"Fecha de entrega: [r]15 de marzo[/r]. Al otro día de la firma."},
        {who:"ines",pose:"point",text:"Para entregar la casona el 15, Leonel tenía que morir el 14. ¡Y Tadeo tenía que cargar con la culpa!"},
        {who:"ines",pose:"point",text:"Un hijo que mata a su padre no hereda. ¡Así la casona quedaba entera para Malva... y para usted!"},
        {who:"fiscal",pos:"fiscalia",mood:"shock",pose:"cafe",text:"..."},
        {who:"fiscal",mood:"shock",anim:"hit",sfx:"hit",text:"*¡CRASH!*"},
        {who:"ines",pos:"defensa",mood:"sweat",text:"(Se le cayó el café.)"}]},
    ]},
};

/* ---------- Interrogatorios directos (la fiscalía pregunta; el jugador puede protestar) ---------- */
const DIRECT = {
  p_tadeo: {title:"La fiscalía interroga a Tadeo Fuegos", music:"interrogatorio",
    tutorial:[{who:"ines",mood:"think",text:"(Penna va a interrogar a Tadeo. Si le sopla la respuesta o da algo por hecho: protesto.)"}],
    questions:[
      {who:"fiscal", text:"¿De dónde viene, Tadeo?",
       a:[{who:"tadeo",pos:"estrado",text:"De Puerto Williams."}]},
      {who:"fiscal", text:"¿Y qué lo trajo a Valparaíso?",
       a:[{who:"tadeo",pos:"estrado",mood:"sweat",text:"Turismo. La arquitectura."},
          {who:"ines",pos:"defensa",mood:"think",text:"(El gorro, hasta las cejas. Otra vez.)"}]},
      {who:"fiscal", mood:"smug", text:"Usted vio a don Leonel esa noche y le tuvo rabia al tiro, ¿cierto?", bad:"sugiere",
       a:[{who:"tadeo",pos:"estrado",mood:"down",text:"...Sí. Digo, no. No sé."}],
       miss:[{who:"ines",mood:"think",text:"(Un momento. Penna le dictó la respuesta. Eso se protesta.)"}],
       ok:[{who:"jueza",mood:"think",text:"Ha lugar. Fiscal, reformule."},
           {who:"fiscal",pose:"cruzado",text:"¿Qué le pareció don Leonel?"},
           {who:"tadeo",pos:"estrado",mood:"down",text:"Casi ni me saludó. Me miró un rato largo y se fue."}]},
      {who:"fiscal", pose:"point", text:"¿Y cuándo le robó la pistola del escritorio?", bad:"supone",
       a:[{who:"tadeo",pos:"estrado",mood:"shock",text:"¡¿Qué?! Yo no..."}],
       miss:[{who:"ines",mood:"think",text:"(¿Quién probó que Tadeo robó algo? Nadie. Penna lo dio por hecho.)"}],
       ok:[{who:"jueza",mood:"serious",text:"Ha lugar. Fiscal, no traspase sus límites."},
           {who:"fiscal",pose:"cruzado",text:"Reformulo. ¿Había visto antes esta pistola?"},
           {who:"tadeo",pos:"estrado",mood:"sweat",text:"Nunca. Hasta que me la mostraron los carabineros."}]},
      {who:"fiscal", text:"¿Qué hizo después de tomarse el té?",
       a:[{who:"tadeo",pos:"estrado",mood:"down",text:"Me acosté. Desperté con un carabinero encima."}]},
    ],
    end:[{who:"fiscal",pose:"bigote",text:"No más preguntas. El acusado no recuerda nada... qué conveniente."}]},
  p_aurelio: {title:"La fiscalía interroga a Aurelio Mirón", music:"interrogatorio",
    questions:[
      {who:"fiscal", text:"Señor Mirón, ¿desde dónde observaba la calle esa noche?",
       a:[{who:"aurelio",pos:"estrado",mood:"smug",text:"Desde mi ventana, segundo piso. Con mis binoculares alemanes. ¡Radio Mirón al aire!"}]},
      {who:"fiscal", pose:"point", text:"Y desde ahí vio claramente al acusado con el arma, ¿no es así?", bad:"sugiere",
       a:[{who:"aurelio",pos:"estrado",mood:"smile",text:"¡Clarito!"}],
       miss:[{who:"ines",mood:"sweat",text:"(Penna le puso la respuesta en la boca. Aurelio solo dijo «sí». Eso se protesta.)"}],
       ok:[{who:"jueza",mood:"serious",text:"Ha lugar. Fiscal, no le sople las respuestas a su testigo."},
           {who:"fiscal",pose:"cruzado",text:"Reformulo: ¿qué vio esa noche?"},
           {who:"aurelio",pos:"estrado",mood:"think",text:"¡Uf! Muchas cosas. Se las cuento en orden."}]},
    ]},
};

/* ---------- Guion ---------- */
const SCRIPT = [
  // ===== CINEMÁTICA (imágenes pendientes del dueño: por ahora pantalla negra con texto) =====
  {cmd:"music", track:"suspenso"},
  {cmd:"cine", img:null, text:"14 de marzo. Cerro Concepción. 23:41."},
  {cmd:"cine", img:null, text:"Una silueta en el umbral de una casona, de espaldas al pasillo."},
  {cmd:"cine", img:null, text:"Afuera, una voz: «No... no podré pagarle.»"},
  {cmd:"cine", img:null, text:"«¡Ya sé que vienes armado!»"},
  {cmd:"cine", img:null, sfx:"drama", flash:true, shake:true, text:"¡PAM-PAM!"},
  {cmd:"cine", img:null, flash:true, text:"(En el espejo del perchero, un destello.)"},
  {cmd:"cine", img:null, text:"Una camioneta roja baja el cerro a toda velocidad."},
  {cmd:"cine", img:null, sfx:"thud", shake:true, text:"Y choca con algo."},
  {cmd:"music", track:null},
  {cmd:"cine", img:null, wait:900, text:"(...)"},
  {cmd:"cine", img:null, text:"*Ring, ring.*"},
  {who:"enfermera",pos:"negro",phone:true,name:"???",text:"Buenas noches. ¿Don Justo Valdivia?"},
  {who:"ines",pos:"negro",text:"Sí, con él."},
  {who:"enfermera",pos:"negro",phone:true,text:"Lo llamo del hospital. Una amiga suya está aquí."},
  {who:"ines",pos:"negro",mood:"shock",text:"¡¿Quéeee?!"},
  // ===== DÍA 1 =====
  {cmd:"card", t1:"— Día 1 —", t2:"Investigación"},
  {cmd:"location", text:"15 de marzo · 8:10\nHospital Van Buren", pos:"hospital"},
  {who:"chayo",pos:"hospital",mood:"annoyed",text:"Ya, deja de mirarme así. Se me salió la rodilla, nada más."},
  {who:"ines",pos:"hospital",mood:"serious",text:"¿Te acuerdas de algo? ¿Cualquier cosa?"},
  {who:"chayo",pos:"hospital",mood:"think",text:"Unas luces que me encandilaron en calle Templeman. Alcancé a tirarme hacia atrás..."},
  {who:"chayo",pos:"hospital",mood:"annoyed",text:"Y no vi la patente. Yo. Con mi ojo fotográfico. Estoy furiosa."},
  {who:"ines",pos:"hospital",mood:"smile",text:"Furiosa por la patente. No por la rodilla."},
  {who:"chayo",pos:"hospital",mood:"smug",text:"La rodilla se arregla. La foto que no saqué, no."},
  {who:"ines",pos:"hospital",mood:"shock",text:"(El teléfono. Número desconocido.)"},
  {who:"tadeo",pos:"hospital",phone:true,name:"???",text:"Hola... ¿Justo Valdivia? Vi su nombre en el diario. Lo de la lucha libre."},
  {who:"tadeo",pos:"hospital",phone:true,name:"???",text:"Estoy detenido. Dicen que maté a un hombre."},
  {who:"tadeo",pos:"hospital",phone:true,name:"???",wait:400,text:"...No tengo a nadie."},
  {who:"ines",pos:"hospital",mood:"serious",text:"¿Cómo se llama?"},
  {who:"tadeo",pos:"hospital",phone:true,name:"???",text:"Tadeo Fuegos. Estoy en la comisaría de Cerro Alegre."},
  {who:null,pos:"hospital",text:"(Cortó.)"},
  {who:"chayo",pos:"hospital",mood:"surprise",text:"¿Quién era?"},
  {who:"ines",pos:"hospital",mood:"down",text:"Alguien que no tiene a nadie."},
  {who:"chayo",pos:"hospital",mood:"serious",text:"Entonces anda. Yo de aquí no me muevo. Literal."},
  {who:"chayo",pos:"hospital",mood:"smile",text:"Y si de paso encuentras al de la camioneta, me cuentas. Con detalles."},
  {who:"ines",pos:"hospital",mood:"serious",text:"(Esta vez, solo.)"},
  {cmd:"invest", ref:"dia1"},

  // ===== DÍA 2: JUICIO =====
  {cmd:"card", t1:"— Día 2 —", t2:"Juicio"},
  {cmd:"music", track:"espera"},
  {cmd:"location", text:"16 de marzo · 9:30\nJuzgado de Garantía de Valparaíso\nSala de espera", pos:"lobby"},
  {who:"ines",pos:"lobby",mood:"serious",text:"(Sin Chayo. Sin foto de la buena suerte.)"},
  {who:"barbara",pos:"lobby",name:"???",mood:"smug",text:"¿Usted es el defensor del mochilero? Qué joven."},
  {who:"barbara",pos:"lobby",mood:"smile",meet:"barbara",text:"Bárbara Plusvalía. Hoteles Mirador. Vengo a mirar. Me gustan los remates."},
  {who:"barbara",pos:"lobby",mood:"smug",text:"Mi tarjeta. Por si algún día quiere ganar plata de verdad."},
  {who:"ines",pos:"lobby",mood:"think",text:"(Pelo largo, negro. Perfume caro. Anotó la hora en su agenda cuando me saludó.)"},
  {cmd:"music", track:null},
  {cmd:"negro", ms:1000, pos:"sala", hold:1400},
  {cmd:"gavel"},
  {cmd:"music", track:"corte"},
  {who:"jueza",mood:"gavel",text:"Se abre la audiencia. Causa contra Tadeo Fuegos, por homicidio."},
  {who:"fiscal",pose:"bigote",text:"Máximo Penna, por la fiscalía. Dieciocho juicios, dieciocho condenas."},
  {who:"fiscal",pose:"cafe",text:"Hoy, diecinueve. *sorbo*"},
  {who:"ines",mood:"sweat",text:"(No está confiado. Está preparado. Eso es peor.)"},
  {who:"fiscal",mood:"serious",text:"14 de marzo, 23:41. Dos disparos en la puerta de la Casona Ferrada. Muere don Leonel Ferrada."},
  {who:"fiscal",pose:"point",text:"El arma apareció en la mochila del único huésped. Llamo al investigador Eduardo Estuardo."},
  {cmd:"negro", ms:800, pos:"estrado"},
  {who:"eduardo",pos:"estrado",wait:400,text:"Eduardo Estuardo, 45 años. Brigada de Investigación. Amigo del fiscal Penna."},
  {who:"fiscal",pos:"fiscalia",mood:"disdain",text:"Jamás he sido su amigo."},
  {who:"eduardo",pos:"estrado",mood:"sweat",text:"Colega, entonces."},
  {cmd:"cross", ref:"e1"},
  {who:"jueza",mood:"serious",text:"La teoría cambia, pero el arma sigue en la mochila del acusado."},
  {who:"fiscal",pose:"point",text:"Exacto. La fiscalía llama al estrado al acusado, Tadeo Fuegos."},
  {cmd:"negro", ms:900, pos:"estrado"},
  {who:"tadeo",pos:"estrado",mood:"down",wait:500,text:"..."},
  {cmd:"direct", ref:"p_tadeo"},
  {who:"jueza",mood:"serious",text:"¿La fiscalía tiene algún testigo de lo ocurrido?"},
  {who:"fiscal",pose:"bigote",text:"Tengo al mejor testigo de Cerro Concepción, Su Señoría. Aurelio Mirón, vecino de enfrente."},
  {cmd:"negro", ms:800, pos:"estrado"},
  {who:"aurelio",pos:"estrado",mood:"smug",text:"¡Buenos días, Valparaíso! Aurelio Mirón, setenta años, vecino. ¡Radio Mirón!"},
  {who:"jueza",mood:"confused",text:"...¿Radio qué?"},
  {cmd:"direct", ref:"p_aurelio"},
  {cmd:"cross", ref:"a1"},
  {cmd:"reacciones", list:[["fiscal","think"],["jueza","think"],["ines","think"]], ms:700},
  {who:null,text:"(Murmullos. Varias cabezas se dan vuelta hacia la galería.)"},
  {who:"barbara",voz:true,name:"Bárbara",text:"..."},
  {who:"ines",mood:"think",text:"(Pelo largo y negro. Bárbara Plusvalía, en la primera fila.)"},
  {who:"fiscal",bubble:"objecion",pose:"alto",anim:"slam",text:"¡Alto ahí! Sé lo que está pensando la sala."},
  {who:"fiscal",pose:"point",show:"video",text:"La señora Plusvalía se fue en ese taxi de las 23:16. Veinticinco minutos antes de los disparos."},
  {who:"ines",mood:"serious",text:"Un taxi, Su Señoría. No quién iba adentro."},
  {who:"fiscal",mood:"shock",anim:"hit",text:"¡...!"},
  {who:"barbara",voz:true,name:"Bárbara",text:"Qué muchacho tan entretenido."},
  {who:"jueza",mood:"serious",text:"Este tribunal querrá escuchar a la señora Plusvalía. Y a todos los que estuvieron esa noche..."},
  {who:"tadeo",pos:"defensa",mood:"cry",music:null,cut:true,anim:"slam",text:"¡Basta!"},
  {who:"tadeo",pos:"defensa",mood:"cry",shake:2,sfx:"drama",text:"¡Basta! ¡Yo lo maté!"},
  {who:"ines",mood:"shock",anim:"hit",text:"¡¿Tadeo?!"},
  {who:"fiscal",pos:"fiscalia",pose:"cafe",wait:300,text:"*sorb...*"},
  {who:"fiscal",mood:"shock",anim:"hit",sfx:"hit",text:"*¡CRASH!*"},
  {who:"ines",pos:"defensa",mood:"sweat",text:"(A Penna se le cayó el café.)"},
  {who:"jueza",mood:"shock",text:"¡Orden en la sala!"},
  {who:"jueza",mood:"serious",text:"Una confesión, a esta altura, debe examinarse con cuidado. Se suspende la audiencia por dos días."},
  {cmd:"gavel"},
  {cmd:"music", track:"suspenso"},
  {cmd:"location", text:"Juzgado de Garantía de Valparaíso\nSala de espera", pos:"lobby"},
  {who:"ines",pos:"lobby",mood:"down",text:"(Lo tenía. Lo tenía, y se entregó solo.)"},
  {who:"fiscal",pos:"lobby",mood:"serious",text:"Valdivia."},
  {who:"fiscal",pos:"lobby",pose:"cruzado",text:"Una confesión así no me gusta. Me gana el juicio... pero no me gusta."},
  {who:"fiscal",pos:"lobby",pose:"bigote",text:"Descubra a quién protege su cliente. O lo descubriré yo."},

  // ===== DÍA 3 =====
  {cmd:"card", t1:"— Día 3 —", t2:"Investigación"},
  {cmd:"invest", ref:"dia2"},

  // ===== DÍA 4: JUICIO FINAL =====
  {cmd:"card", t1:"— Día 4 —", t2:"Juicio final"},
  {cmd:"music", track:"espera"},
  {cmd:"location", text:"18 de marzo · 9:30\nJuzgado de Garantía de Valparaíso\nSala de espera", pos:"lobby"},
  {who:"chayo",pos:"lobby",mood:"happy",sfx:"foto",text:"[f]¡CLICK!"},
  {who:"ines",pos:"lobby",mood:"shock",anim:"hit",text:"¡Chayo! ¿Y la muleta?"},
  {who:"chayo",pos:"lobby",mood:"smug",text:"Aquí. Sirve para caminar y para apuntar. Y traje la cámara."},
  {who:"chayo",pos:"lobby",mood:"serious",text:"Hoy no se va nadie de esa sala con mentiras. Vamos."},
  {cmd:"music", track:null},
  {cmd:"negro", ms:1000, pos:"sala", hold:1200},
  {cmd:"gavel"},
  {cmd:"music", track:"corte"},
  {who:"jueza",mood:"serious",text:"Se reanuda la audiencia. El acusado ha confesado. Este tribunal quiere oírlo bajo juramento."},
  {who:"fiscal",pose:"cruzado",text:"La fiscalía está de acuerdo. Que hable."},
  {cmd:"negro", ms:900, pos:"estrado"},
  {who:"tadeo",pos:"estrado",mood:"down",text:"..."},
  {cmd:"cross", ref:"t2"},
  {who:"jueza",mood:"serious",text:"Entonces el acusado no disparó... o no quiere decir cómo. ¿Quién más estuvo en esa puerta?"},
  {who:"fiscal",pose:"point",show:"video",text:"Una camioneta roja, a las 23:42. La fiscalía la encontró: es de Ricardo González."},
  {who:"fiscal",pose:"point",text:"Le debía plata a la víctima. Llamo a declarar al señor González."},
  {cmd:"negro", ms:900, pos:"estrado"},
  {who:"rocky",pos:"estrado",mood:"sweat",text:"Ricardo González, mecánico. Y dueño de la Colorina. Mi camioneta."},
  {cmd:"cross", ref:"r2"},
  {cmd:"choice", who:"jueza", mood:"think", text:"Abogado. Hubo dos disparos. ¿Quién disparó primero?",
   options:[
    {t:"Leonel Ferrada", ok:true},
    {t:"Ricky González", w:[
      {who:"fiscal",pos:"fiscalia",bubble:"objecion",anim:"slam",text:"¿Con una llave de cruz? Póngase serio, Valdivia."},
      {who:"jueza",mood:"disappoint",damage:true,text:"No hay arma del señor González en este caso, abogado."}]},
    {t:"Tadeo Fuegos", w:[
      {who:"chayo",pos:"defensa",mood:"annoyed",text:"¡Justo! ¡Es tu cliente!"},
      {who:"jueza",mood:"disappoint",damage:true,text:"La defensa acusando a su defendido. Lo anoto, abogado."}]},
   ],
   ok:[
    {who:"ines",pose:"papel",show:"revolver",text:"Leonel. A su revólver le falta una bala. Y esa bala está en el marco de la puerta, por fuera."},
    {who:"ines",pose:"point",text:"Leonel le disparó a Ricky. Falló. Y en ese mismo instante, alguien le disparó a él... desde atrás."},
    {who:"fiscal",pos:"fiscalia",mood:"think",text:"...Escondido en el ruido."},
    {who:"fiscal",pose:"cruzado",text:"Bien. Pero sigue la pregunta del abogado: ¿quién le dijo a Leonel que Ricky venía armado?"},
    {who:"fiscal",mood:"smug",text:"La fiscalía tiene una respuesta sencilla: el acusado. Estaba en la casa."},
    {who:"jueza",mood:"serious",text:"Antes, quiero escuchar a la señora Plusvalía. Estuvo en esa casa hasta las 23:16."}]},
  {cmd:"negro", ms:900, pos:"estrado"},
  {who:"barbara",pos:"estrado",mood:"smug",text:"Bárbara Plusvalía, Hoteles Mirador. Que sea rápido; mi hora cuesta más que este edificio."},
  {cmd:"cross", ref:"b1"},
  {cmd:"present", who:"fiscal", pos:"fiscalia", mood:"smug", tab:"pruebas", answer:"libro",
   text:"Igual queda la pregunta. Alguien le advirtió a Leonel. Yo digo: el acusado. ¿Usted qué dice, Valdivia?",
   prompt:"¿Quién sabía que Ricky llegaría esa noche?",
   wrong:[{who:"fiscal",pose:"bigote",text:"¿Y eso qué tiene que ver con quién sabía de la visita?"},
          {who:"jueza",mood:"disappoint",damage:true,text:"Abogado, conteste la pregunta."}],
   ok:[
    {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Tadeo no podía saberlo!"},
    {who:"ines",pose:"papel",show:"libro",text:"El libro de cuentas de la casona: «R. González — vence 14/3, 23:30»."},
    {who:"ines",pose:"point",text:"Tadeo llegó esa misma noche, a las 21:45. Nadie le mostró este libro."},
    {who:"ines",pose:"slam",anim:"slam",text:"¡Y está escrito con la letra de [r]Malva Ferrada[/r]!"},
    {who:"fiscal",pos:"fiscalia",mood:"shock",anim:"hit",text:"¡...!"},
    {who:"barbara",pos:"estrado",mood:"think",wait:400,text:"..."},
    {who:"barbara",mood:"smile",text:"Bueno. Ya que el joven insiste."},
    {who:"barbara",mood:"smug",text:"Al salir, a las 23:16, oí a Malva decírselo a su padre: «Ricky viene armado»."},
    {who:"ines",pos:"defensa",mood:"shock",text:"(Lo dijo como si diera la hora.)"},
    {who:"ines",pos:"rayos",zoom:true,sfx:"drama",shake:2,text:"¡El tiroteo fue [r]fabricado[/r]!"},
    {who:"ines",pos:"rayos",zoom:true,text:"Alguien preparó a Leonel para disparar... ¡para esconder un segundo disparo en el ruido!"},
    {who:"jueza",mood:"shock",text:"Que suba al estrado Malva Ferrada."}]},
  {cmd:"negro", ms:900, pos:"estrado"},
  {who:"malva",pos:"estrado",mood:"smile",text:"Malvina Ferrada. Traje té para todos. Hace frío en esta sala."},
  {who:"jueza",mood:"smile",text:"...Muy amable."},
  {who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) Justo. Le tiembla la taza."},
  {cmd:"cross", ref:"m4"},
  {who:"fiscal",pos:"fiscalia",mood:"serious",text:"Un momento. Supongamos que la testigo disparó."},
  {who:"fiscal",pose:"point",text:"¿Por qué culpar a un mochilero que no conocía? ¡No tiene sentido!"},
  {cmd:"present", who:"fiscal", pos:"fiscalia", mood:"serious", tab:"pruebas", answer:"fotomadre",
   text:"¿Qué tiene que ver el acusado con esta familia, Valdivia?",
   prompt:"¿Qué une a Tadeo con la familia Ferrada?",
   wrong:[{who:"fiscal",pose:"cruzado",text:"Eso no une a nadie con nadie."},
          {who:"jueza",mood:"disappoint",damage:true,text:"Abogado, se lo descuento."}],
   ok:[
    {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Esta foto estaba en la mochila de Tadeo!"},
    {who:"ines",pose:"papel",show:"fotomadre",text:"Al reverso: «L—— y yo, 2002». El nombre está tachado. Pero..."},
    {who:"chayo",pos:"defensa",mood:"smug",pose:"point",text:"Pero con flash de lado, el grafito brilla. Préstamela."},
    {who:"chayo",pos:"defensa",mood:"happy",sfx:"foto",text:"[f]¡CLICK!"},
    {cmd:"ordenar", palabra:"LEONEL", extra:"RAMI", molde:"{} y yo, 2002",
     titulo:"Con el flash, bajo la tinta brillan letras sueltas. No todas son del nombre.",
     ayuda:"Toca en orden las letras del nombre tachado (seis letras). Sobran algunas.",
     wrong:[{who:"chayo",pos:"defensa",mood:"think",text:"Mmm... así no dice nada. Prueba otro orden."}]},
    {desc:["fotomadre","Una mujer joven frente a un hostal. Al reverso, con flash: «Leonel y yo, 2002»."],
     show:"fotomadre",text:"Ficha actualizada: «Foto de una mujer»."},
    {who:"ines",pos:"defensa",pose:"point",text:"«[r]Leonel[/r] y yo, 2002»."},
    {who:"fiscal",pos:"fiscalia",mood:"shock",anim:"hit",text:"¡¿Leonel?!"},
    {who:"fiscal",mood:"serious",text:"...¿Y quién es esa mujer?"}]},
  {cmd:"present", who:"jueza", mood:"serious", tab:"pruebas", answer:"libro",
   text:"Abogado. ¿Puede probar quién es esa mujer?",
   prompt:"¿Qué prueba dice quién es la mujer de la foto?",
   wrong:[{who:"jueza",mood:"disappoint",damage:true,text:"Eso no dice quién es esa mujer, abogado."}],
   ok:[
    {who:"ines",pose:"papel",show:"libro",text:"El libro de cuentas: «S. F. — Pto. Williams». Un pago mensual."},
    {who:"ines",pose:"point",text:"S. F.: [r]Soledad Fuegos[/r]. La madre de Tadeo. Con un hostal en Puerto Williams."},
    {who:"ines",pos:"rayos",zoom:true,sfx:"drama",shake:2,text:"¡Tadeo es hijo de Leonel Ferrada! ¡Es el [r]hermano[/r] de Malva!"},
    {who:"tadeo",pos:"defensa",mood:"cry",text:"..."},
    {who:"malva",pos:"estrado",mood:"panic",shake:1,text:"Lo supe... cuando firmó el libro. «Fuegos, Puerto Williams»."},
    {who:"malva",mood:"panic",text:"Y mi papá lo miró... como nunca me miró a mí."}]},
  {cmd:"breakdown", who:"malva", seq:["c3","c4","c5","c6","c7","c8"]},
  {who:null,pos:"estrado",sfx:"hit",text:"(La taza se le cae de las manos.)"},
  {who:"malva",pos:"estrado",mood:"c8",text:"Dieciocho años anoté esa plata..."},
  {who:"malva",mood:"c8",text:"...sin saber para quién era."},
  {who:"tadeo",pos:"defensa",mood:"cry",text:"Usted me dijo que aquí no estaba solo."},
  {who:"malva",pos:"estrado",mood:"c8",wait:600,text:"...Y era verdad. Por una noche."},
  {who:"ines",pos:"defensa",mood:"down",text:"(Por eso Tadeo confesó. La frazada. El té. Fue la única que lo trató como familia.)"},
  {who:"ines",mood:"serious",text:"(Pero alguien más estuvo en esa oficina. Con una lapicera de oro.)"},
  {who:"jueza",mood:"serious",text:"Que vuelva al estrado la señora Plusvalía."},
  {cmd:"negro", ms:900, pos:"estrado"},
  {who:"barbara",pos:"estrado",mood:"disdain",text:"Qué familia tan triste. Yo solo quería comprar una casa."},
  {cmd:"cross", ref:"b2"},
  {who:"barbara",pos:"estrado",mood:"shock",shake:1,text:"¡...!"},
  {who:"barbara",mood:"sweat",text:"Cuánto. Dígame cuánto, Valdivia. A usted, a la jueza, al bigote. Tengo plata para todos."},
  {who:"barbara",mood:"angry",sfx:"hit",shake:2,text:"*¡RAAAS!* (Rompe el contrato en dos.)"},
  {who:"jueza",mood:"serious",anim:"slam",text:"Esta sala no está en venta, señora."},
  {who:"fiscal",pos:"fiscalia",mood:"respect",text:"Su Señoría. La fiscalía pide la detención de Bárbara Plusvalía, como autora intelectual."},
  {who:"fiscal",pose:"cruzado",text:"Y de Malvina Ferrada, como autora material. El contrato roto también es prueba. Lo vi firmado."},
  {who:"ines",pos:"defensa",mood:"think",text:"(Penna... se arregló el bigote. Pero esta vez no sonríe.)"},
  {who:"jueza",mood:"serious",text:"Así se ordena. En cuanto al acusado..."},
  {cmd:"verdict", text:"NO CULPABLE", good:true},
  {cmd:"music", track:"victoria"},
  {who:"tadeo",pos:"defensa",mood:"smile",text:"...Gracias, abogado."},
  {who:"chayo",pos:"defensa",mood:"happy",sfx:"foto",text:"[f]¡CLICK! Para el álbum."},
  // ===== EPÍLOGO =====
  {cmd:"location", text:"Juzgado de Garantía de Valparaíso\nSala de espera", pos:"lobby"},
  {cmd:"music", track:"espera"},
  {who:"tadeo",pos:"lobby",mood:"down",text:"Abogado. Hay algo que no le mostré."},
  {who:"tadeo",pos:"lobby",pose:"carta",evidence:"carta",text:"La carta de mi mamá. La traía en el gorro."},
  {who:"ines",pos:"lobby",mood:"down",text:"«Es tu padre. Perdóname por no decírtelo antes.»"},
  {who:"tadeo",pos:"lobby",pose:"carta",text:"Vine a conocerlo. Me miró un rato largo... y se fue a su oficina."},
  {who:"tadeo",pos:"lobby",pose:"carta",text:"Yo creo que me reconoció. Quiero creer eso."},
  {who:"chayo",pos:"lobby",mood:"down",text:"..."},
  {who:"ines",pos:"lobby",mood:"serious",text:"No estás solo, Tadeo. Eso no se lo inventó nadie."},
  {cmd:"negro", ms:700, pos:"lobby"},
  {who:"barbara",pos:"lobby",mood:"smug",text:"Valdivia."},
  {who:"ines",pos:"lobby",mood:"serious",text:"...Señora Plusvalía. Linda pulsera."},
  {who:"barbara",pos:"lobby",mood:"smile",text:"Las esposas pasan, joven. Los abogados también."},
  {who:"barbara",pos:"lobby",mood:"smug",music:null,cut:true,text:"Su padre era taxista, ¿verdad?"},
  {who:"ines",pos:"lobby",mood:"shock",anim:"hit",sfx:"badum",text:"¡...!"},
  {who:"barbara",pos:"lobby",mood:"smile",text:"Qué pequeña es esta ciudad. Nos vemos."},
  {cmd:"negro", ms:1200, pos:"negro"},
  {who:null,pos:"negro",text:"FIN DEL CASO 2 — «Dos disparos en Cerro Concepción»."},
  {cmd:"end"},
];

return {titulo:"Dos disparos en Cerro Concepción", numero:2, guardado:2,
  intro:"Dos disparos en la misma noche. Un mochilero que no tiene a nadie. Y Chayo en el hospital: esta vez, Justo está solo.",
  CHARS, BGLABELS, EVIDENCE, EVIMG, EVX, PROFILES, INV, CROSS, DIRECT, SCRIPT};
})());
