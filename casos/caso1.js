/* =====================================================================
   ACTA CERO — CASO 1: «CAÍDA FINAL»  (caso tutorial: solo juicio)
   Versión v10.1 (13 de diciembre de 2026): guion en docs/caso1-v10/caida-final-v10.md; auditoría y cambios en esa misma carpeta.

   LA VERDAD (expediente privado del autor; no va en el juego):
   - Don Tito (Héctor Badajo, 71) fue «El Badajo», campeón de la liga de 1991 al 2 de noviembre de 1999. Esa noche,
     el Toro (entonces de 18 años, su alumno: Tito le enseñó a caer) le quebró la rodilla y le ganó el título.
     Tito siempre creyó que fue un accidente. Don Ramón, el papá del Toro y dueño de la liga, le dio la campana
     y el martillo de bronce. Lleva 31 años tocando la Clotilde y nunca les contó a los cabros que fue luchador.
   - Siempre anda con su termo rojo y su tacita roja con asa («donde va uno, va el otro»). Cada 2 de noviembre le lleva
     al Toro un café en esa tacita: «no hay rencor».
   - 2-XI-2030, 22:00 intermedio. Tito se va por el pasillo con el termo y la tacita (cojea: tarda ~5 min).
     ~22:05 entra al camarín (en el juicio solo se prueba la franja de la autopsia, 22:00–22:15). El Toro (1,92 m), sentado en la banca amarrándose la bota derecha para la estelar:
     «Deje de traerme café, viejo. Ya está bueno. Esa noche yo sabía dónde pisar».
     Tito lo golpea una vez en la nuca con el martillo del delantal (cabeza redonda de 4 cm). La tacita cae junto
     a la banca; no la recoge. Vuelve a su silla (~22:12) y esconde el martillo bajo el faldón del ring, junto a la
     caja de herramientas.
   - 22:25 Chispita (solo en la ducha del camarín de visita) encuentra el cuerpo y levanta el cinturón. Grita.
   - 22:31 le piden a Tito que toque la Clotilde para calmar al público: toca con la llave inglesa de la caja (¡CLANK!; foto 2 de Chayo).
   - En el juicio declara haber visto a las 22:05 lo que vio todo el gimnasio a las 22:25 (Chispita con el cinturón).

   PREGUNTA DE CADA BLOQUE (y alcance de cada victoria):
   T1 ¿Vio Tito el golpe con el cinturón?        → No: la herida es redonda; el cinturón no es el arma.
   T2 ¿Con qué tocó la campana a las 22:31?       → Con una llave inglesa: su martillo «se perdió» en el intermedio.
   Fotos: tarjeta original para peritaje; Tito se reconoce en la foto 2, «esa noche».
   Elección: ¿quién pudo sacar el martillo?        → Según él, solo él (va abrochado). Plano: está bajo el ring → hallazgo.
   Fallas: sangre solo «del mismo grupo», ADN pendiente; nada pone a Tito en el camarín, y no tenía motivo.
   T3 ¿Tenía Tito una razón?                       → Fue campeón y perdió el título contra el Toro (reverso del cinturón).
   T4 ¿Entró Tito al camarín?                      → «La tacita no entró a ese camarín» (sale al presionar), pero hay una junto al cuerpo;
                                                     las fotos de Chayo la unen a él (21:30 en la mesa, 22:31 no). Él admite que entró.
   Contraataque: uno sesenta no alcanza una nuca de 1,92 → la bota sin amarrar: el Toro estaba sentado y agachado.
   ¿Él o el acusado?                               → Todo lo que lleva al arma lleva al testigo; contra el acusado solo «estuvo solo» (duda razonable).
   ¿Por qué esa noche?                             → El cinturón: 2-XI-1999; murió el 2-XI-2030. Reconstrucción → quiebre.
   Marcas: [r]palabra[/r] = rojo. Un texto que empieza con "(" es pensamiento.
   ===================================================================== */

ACTA.registerCase("caso1", (()=>{
const CHARS = {
  ines:    {name:"Justo",          skin:"#f0c39d", hair:"#3b2416", suit:"#1f3a6b", accent:"#e6c34a", style:"long",  voice:820, pos:"defensa"},
  chayo:   {name:"Chayo",          skin:"#f0c8a8", hair:"#6a3a22", suit:"#9a2a38", accent:"#f2a0b0", style:"long",  voice:980, pos:"defensa"},
  chispita:{name:"Chispita",       skin:"#c98f62", hair:"#141414", suit:"#22264a", accent:"#f2d21a", style:"messy", voice:600, pos:"estrado"},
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
             desc:"Foto 1, 21:30: Don Tito toca la campana con un martillo de bronce de cabeza redonda. En la mesa, su termo rojo y una taza roja con asa.\nFoto 2, 22:31: toca la campana con una llave inglesa. En la mesa, el termo rojo.\nLa hora la imprime la cámara."},
  autopsia: {id:"autopsia", icon:"📋", name:"Informe de autopsia", tipo:"Informe", origen:"Servicio Médico Legal",
             desc:"Rubén Bustos, 49. Estatura: 1,92 m. Grupo sanguíneo O+. Muerte entre 22:00 y 22:15.\nUn golpe en la nuca, de arriba hacia abajo, con un objeto contundente. Herida [r]circular, de 4 cm de diámetro[/r], sin bordes rectos."},
  escena:   {id:"escena", icon:"📷", name:"Foto de la escena", tipo:"Fotografía", origen:"Carabineros", ver:"assets/pruebas/escena-grande.webp",
             desc:"Camarín principal, 22:40. La víctima boca abajo junto a la banca. Sus botas: la izquierda, bien amarrada; la derecha, con los cordones a medio pasar por los ojales.\nJunto a la banca, una taza roja con asa, volcada, y café derramado."},
  plano:    {id:"plano", icon:"🗺️", name:"Plano del gimnasio", tipo:"Plano", origen:"Club Los Halcones", ver:"assets/pruebas/plano-gimnasio-grande.png",
             desc:"Ring al centro, con faldón de tela hasta el suelo. Mesa de la campana en una esquina del ring; bajo el faldón, la caja de herramientas.\nCamarín principal y baño al fondo del pasillo. Duchas en el camarín de visita."},
  cinturon: {id:"cinturon", icon:"🏆", name:"Cinturón de campeón", tipo:"Objeto", origen:"Carabineros", ver:"assets/pruebas/cinturon-grande.webp",
             desc:"Cinturón de la liga. Placa metálica rectangular de 20 × 14 cm, de esquinas rectas.\nSangre de la víctima en la placa. Huellas del acusado. Al reverso, los nombres de los campeones."},
  martillo: {id:"martillo", icon:"🔨", name:"Martillo de la campana", tipo:"Objeto", origen:"Tribunal (receso)",
             desc:"Martillo de bronce, cabeza redonda de 4 cm.\nHallado bajo el faldón del ring, junto a la caja de herramientas. En la cabeza, sangre grupo O+. ADN: pendiente (semanas)."},
};
const PROFILES = [
  {id:"ines",     who:"ines",     name:"Justo Valdivia", desc:"Defensor penal público, 27 años. Once días en el cargo. Fanático secreto de la lucha libre."},
  {id:"chayo",    who:"chayo",    name:"Rosario «Chayo» Catalán", desc:"Fotoperiodista, 27 años. Compañera de curso de Justo desde primero básico. Fotografiaba la función para una nota."},
  {id:"chispita", who:"chispita", name:"Cristóbal «Chispita» Leiva", desc:"El acusado. Luchador novato de 22 años. Siete años en el gimnasio, primero barriendo. Alumno del Toro."},
  {id:"fallas",   who:"fallas",   name:"Víctor Fallas", desc:"Fiscal. Doce años de carrera."},
  {id:"jueza",    who:"jueza",    name:"Jueza Ossandón", desc:"Preside el tribunal."},
  {id:"tito",     who:"tito",     name:"Héctor «Don Tito» Badajo", desc:"71 años. Campanero de la liga hace treinta y un años. Único testigo."},
  {id:"toro",     who:"toro",     name:"«El Toro» Rubén Bustos", desc:"La víctima. 49 años. Campeón y dueño de la liga."},
];

/* Fallas interviene solo donde el guion lo dice (fiscal:[...] en la declaración); FISCAL_PRESS vacío. */
const FISCAL_PRESS = [];

const WRONG = [
  [{who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Esta prueba contradice esa declaración!"},
   {who:"jueza",mood:"confused",wait:300,text:"..."},
   {who:"jueza",mood:"confused",text:"¿En qué punto, abogado?"},
   {who:"ines",mood:"sweat",text:"En el punto... en el punto en que..."},
   {who:"ines",mood:"panic",text:"(...En ningún punto. Ay, no.)"},
   {who:"fallas",pose:"dedo",text:"Eso no fue una objeción, Valdivia. Fue un estornudo."},
   {who:"jueza",mood:"disappoint",damage:true,text:"Lo anoto como una objeción infundada."}],
  [{who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Su Señoría, mire esto!"},
   {who:"jueza",mood:"serious",text:"Lo estoy mirando. No veo qué tiene que ver con lo que acaba de declarar el testigo."},
   {who:"tito",mood:"think",text:"Yo tampoco, m'hijo. Y eso que tengo lentes."},
   {who:"fallas",mood:"disdain",text:"Presentar por presentar no es defender, Valdivia. Es hacer bulto."},
   {who:"jueza",mood:"disappoint",damage:true,text:"Objeción infundada."},
   {who:"ines",mood:"down",text:"(Calma. ¿Qué dijo exactamente? ¿Y qué dice la prueba?)"}],
];

/* ---------- T-1: la herida contra la placa (sirve la autopsia o el cinturón) ---------- */
const T1_OK = [
  {who:"ines",bubble:"objecion",pose:"slam",anim:"slam",text:"[v=5]¡Con esa placa,[p=10][v=3] no, Don Tito!"},
  {who:"ines",pose:"papel",text:"La [ev=autopsia]autopsia.[p=15] La herida de la nuca es [v=5][r]circular[/r].[p=15][bgm=objecion][v=3] Cuatro centímetros."},
  {who:"ines",pose:"papel",text:"Y la placa de este [ev=cinturon]cinturón es un rectángulo de veinte por catorce. Con esquinas."},
  {who:"ines",pose:"point",text:"¡Un golpe con esto[p=10][v=2] no deja un círculo!"},
  {who:"tito",mood:"sweat",text:"B-bueno... le daría de ladito, pues. De canto."},
  {who:"fallas",pose:"cuff",text:"Bien pensado, testigo. De canto, una placa de bronce corta como un hacha, Valdivia."},
  {who:"jueza",mood:"think",text:"Mmm... ¿Abogado?"},
  {who:"ines",mood:"panic",text:"[v=5](De canto... El canto es una línea.[p=20] Una línea recta...)"},
  {who:"ines",bubble:"objecion",pose:"slam",anim:"slam",text:"¡De canto deja una raya! ¡Y [ev=autopsia]esto es un [r]círculo[/r]!"},
  {who:"tito",mood:"shock",anim:"hit",text:"¡¿Ah?!"},
  {who:"jueza",mood:"serious",evHide:true,text:"Testigo.[p=15] Una sola pregunta.[p=20] ¿Usted [v=6][r]vio[/r][v=3] el golpe?"},
  {who:"tito",mood:"sweat",wait:600,text:"......"},
  {who:"tito",mood:"sad",text:"Vi al cabro con el cinturón en las manos. Y al Rubén en el suelo."},
  {who:"tito",mood:"sad",text:"[v=5]Lo del golpe... [p=15]lo puse yo.[p=20] Con el susto."},
  {who:"tito",mood:"cry",text:"¡Pero es lo que tuvo que pasar, m'hija!"},
  {who:"jueza",mood:"disappoint",text:"No me diga lo que tuvo que pasar, testigo. Dígame lo que vio."},
  {who:"fallas",mood:"serious",text:"Concedido: el testigo completó lo que no vio. Pero esa placa tiene sangre de la víctima, Valdivia."},
  {who:"ines",mood:"serious",text:"Porque estaba en el suelo, junto al cuerpo. Mi cliente la levantó de ahí. Lo dijo esa misma noche."},
  {who:"jueza",mood:"serious",read:["cinturon","Su placa no pudo causar esa herida."],text:"Que conste: el testigo no vio el golpe. Y esa placa no pudo causar la herida."},
  {who:"chispita",pos:"estrado",mood:"happy",evHide:true,text:"¡Eso, don Ju—!"},
  {who:"chispita",pos:"estrado",mood:"down",text:"(Don Tito está llorando.) ...Perdón."},
];

/* ---------- T-2: «toqué todas las campanadas con mi martillito» contra las fotos de Chayo ---------- */
const T2_OK = [
  {who:"ines",bubble:"objecion",pose:"slam",anim:"slam",text:"[v=3]¡Esa campanada[p=10] [v=2]no la dio con su martillo!"},
  {who:"ines",pose:"papel",text:"[ev=fotochayo]Foto uno.[p=10] 21:30. Usted toca la Clotilde con su martillo de bronce."},
  {who:"ines",pose:"papel",sfx:"badum",text:"Foto dos.[p=10] [r]22:31[/r]. La misma campana.[p=15] Pero lo que tiene en la mano es una... [p=15][v=5][r]llave inglesa[/r].[p=10][bgm=objecion]"},
  {who:"tito",mood:"shock",anim:"hit",sfx:"murmullo",text:"¡¿Ah?!"},
  {who:"jueza",mood:"serious",evHide:true,text:"Testigo. Explíquelo."},
  {who:"tito",mood:"sweat",text:"¡E-es que la Clotilde tiene sus mañas! ¡A veces quiere fierro!"},
  {who:"fallas",bubble:"objecion",pose:"alto",text:"¡Objeción! Su Señoría, esa hora la imprime una cámara. Se cambia con dos botones."},
  {who:"fallas",pose:"point",text:"¿Quién nos asegura que esa foto es de esa noche? ¿Y no de otro sábado? ¿De otro año?"},
  {who:"ines",mood:"panic",text:"(¡Ugh! ¿Cómo pruebo la hora de una cámara que ni siquiera es mía?)"},
  // Autenticación: Chayo no jura; entrega la tarjeta original (peritaje) y el testigo se reconoce en la foto.
  {who:"chayo",pos:"defensa",mood:"annoyed",text:"Su Señoría. Las fotos salen de esta tarjeta. La original, con todas las de esa noche, en orden."},
  {who:"chayo",pos:"defensa",mood:"normal",text:"Que la revise un perito. Los numeritos se cambian. La tarjeta no miente."},
  {who:"jueza",mood:"serious",text:"Se peritará. Pero en esta sala hay alguien que sabe si esa foto es de esa noche."},
  {who:"jueza",mood:"serious",text:"Testigo. ¿Es usted el de la foto? ¿Es esa noche?"},
  {who:"tito",mood:"sweat",wait:600,text:"......Soy yo. Esa noche. Con la gente encima, después del grito."},
  {who:"fallas",mood:"glare",wait:400,text:"...Retiro la objeción. Por ahora."},
  {who:"chayo",pos:"defensa",mood:"smug",text:"(Te debía un almuerzo. Ahora tú me debes uno. Estamos a mano.)"},
  {who:"ines",pose:"point",text:"Don Tito. ¿Dónde estaba su martillo a las diez y media?"},
  {who:"tito",mood:"sweat",wait:300,text:"Se me... se me perdió, m'hijo. En el intermedio."},
  {who:"ines",pose:"point",text:"¿Se le perdió? ¿Abrochado, con presilla y botón?"},
  {who:"tito",mood:"sweat",text:"¡Si supiera dónde, no estaría perdido, pues!"},
  {who:"ines",pose:"papel",show:"autopsia",text:"Un martillo de cabeza redonda se pierde en el intermedio. Y en el intermedio alguien muere de un golpe redondo."},
  {who:"jueza",mood:"shock",read:["fotochayo","A las 22:31 tocó con una llave inglesa. El testigo dice que el martillo se le perdió en el intermedio."],text:"¡...!"},
];

/* ---------- T-3: «nunca fui luchador» contra el reverso del cinturón ---------- */
const T3_OK = [
  {who:"ines",bubble:"objecion",pose:"slam",anim:"slam",text:"¡Usted sí subió a un ring, Don Tito![p=10] [v=2]¡Y no a tocar la campana!"},
  {who:"ines",pose:"papel",text:"El reverso del [ev=cinturon]cinturón. Aquí están grabados los campeones de la liga."},
  {who:"ines",pose:"papel",sfx:"badum",text:"De 1991 al 2 de noviembre de 1999:[p=20] [v=5][r]Héctor «El Badajo» Badajo[/r].[p=10][bgm=objecion]"},
  {who:"tito",mood:"shock",anim:"hit",sfx:"murmullo",text:"¡...!"},
  {who:"jueza",mood:"think",text:"Badajo. Su apellido, testigo."},
  {who:"tito",mood:"sad",wait:500,evHide:true,text:"Mi apellido. Lo de «El» lo puso el público."},
  {who:"ines",mood:"think",text:"(El Badajo. El mejor, decía mi tata. Y yo tomándome su café a cinco metros, sin saberlo.)"},
  {who:"chispita",pos:"estrado",mood:"surprise",text:"¿Don Tito era... el Badajo? ¿El campeón?"},
  {who:"tito",mood:"sad",wait:600,text:"Era, cabro. Era."},
  {who:"ines",pose:"papel",text:"Campeón hasta el [r]2 de noviembre de 1999[/r]. Y desde esa misma noche, el campeón fue..."},
  {who:"ines",pose:"papel",read:["cinturon","Fue de Don Tito hasta el 2-XI-1999. Desde esa noche, el campeón fue el Toro."],text:"[r]Rubén «El Toro» Bustos[/r]."},
];

/* ---------- T-4: «la tacita no entró a ese camarín» contra la taza de la escena ---------- */
const T4_OK = [
  {who:"ines",bubble:"objecion",pose:"slam",anim:"slam",text:"¿No entró?[p=10] [v=2]¡Entonces explíqueme esto!"},
  {who:"ines",pose:"papel",text:"El [ev=escena]camarín, a las 22:40. Junto a la banca, al lado del cuerpo..."},
  {who:"ines",pose:"papel",text:"[v=5][r]Una taza roja con asa.[p=15] Volcada.[p=10] Con café.[/r][p=15][bgm=objecion]"},
  {who:"tito",mood:"sweat",text:"¡E-esa no es la mía! ¡Será del Rubén! ¡De cualquiera!"},
  {who:"fallas",mood:"smug",text:"Hay tazas rojas en todas las cocinas de Chile, Valdivia. Yo mismo tengo dos."},
  {who:"jueza",mood:"confused",evHide:true,text:"¿Usted toma café en taza roja, fiscal?"},
  {who:"fallas",mood:"sweat",text:"...Té. Y eso no está en discusión."},
];

const CROSS = {
  t1: {
    who:"tito", title:"Lo que vi en el intermedio", music:"interrogatorio",
    firstWrong:[
      {who:"jueza",mood:"serious",text:"Abogado. Esa prueba no dice nada contra esa frase."},
      {who:"jueza",mood:"serious",text:"Es su primera audiencia: esta vez no lo anoto. La próxima, sí."},
      {who:"fallas",mood:"disdain",text:"Qué generosa, Su Señoría. A mí nunca me regaló una."},
      {who:"ines",mood:"sweat",text:"(Una frase. Una prueba que diga lo contrario. Nada de disparar al aire.)"}],
    loopHint:[
      {who:"ines",mood:"think",ifHidden:"c2",text:"(«Vi al cabro pegarle». ¿Pegarle cómo? Si no se lo pregunto, no lo va a decir.)"},
      {who:"ines",mood:"think",text:"(Una placa de cinturón contra una nuca... ¿Qué dice la autopsia de esa herida?)"}],
    statements:[
      {id:"a", text:"En el intermedio me fui al baño. El del fondo, al lado del camarín grande.",
       press:[{who:"ines",text:"¿Por qué ese? Queda al otro lado del gimnasio."},
              {who:"tito",mood:"smile",text:"Porque el de la entrada estaba repleto, m'hijo. Todos iban por las sopaipillas."},
              {who:"fallas",mood:"disdain",text:"Valdivia. Si va a investigar los baños del gimnasio, avíseme y pido un receso."}]},
      {id:"b", text:"Como a las diez y cinco oí un golpe seco. ¡Tunc!",
       press:[{who:"ines",text:"¿Cómo sabe que eran las diez y cinco?"},
              {who:"tito",text:"El intermedio empieza a las diez. Yo me demoro cinco minutos en cruzar el gimnasio."},
              {who:"tito",mood:"sad",text:"Por la rodilla. Es de vieja data."}]},
      {id:"c", mood:"sad", text:"Me asomé a la puerta y vi al cabro pegarle al Toro con el cinturón.",
       press:[{who:"ines",text:"¿Pegarle cómo? ¿Con qué parte del cinturón?"},
              {who:"tito",mood:"proud",text:"¡Con la placa, pues! ¡La grandota, la del campeón!"},
              {who:"tito",mood:"proud",anim:"slam",text:"¡De arriba! ¡En la nuca! ¡Pum!"},
              {who:"jueza",mood:"shock",text:"Testigo. Mi estrado no es parte de la reconstitución."},
              {who:"tito",mood:"sweat",text:"Perdón, m'hija. Me entusiasmé."},
              {who:"fallas",pose:"cuff",text:"Muy gráfico. Que conste en la declaración, Su Señoría."}],
       adds:"c2",
       early:{ids:["autopsia","cinturon"], lines:[
              {who:"ines",mood:"sweat",text:"(Espera. Aquí dice «con el cinturón». No dice con qué parte, ni cómo.)"},
              {who:"ines",mood:"think",text:"(Para que una prueba lo contradiga, primero él tiene que decir cómo. ¿Lo dijo en alguna parte?)"}]}},
      {id:"c2", hidden:true, mood:"proud", text:"Con la placa, de arriba, en la nuca. Así mismito fue.",
       press:[{who:"ines",text:"¿Con la placa? ¿Está seguro?"},
              {who:"tito",mood:"proud",text:"Como que me llamo Héctor. La placa grande, m'hijo. La cuadrada."},
              {who:"ines",mood:"think",text:"(Cuadrada...)"}],
       contra:["autopsia","cinturon"], contraLines:T1_OK},
      {id:"d", text:"El Toro cayó al lado de la banca. No se movió más.",
       press:[{who:"ines",text:"¿Se acercó a ayudarlo?"},
              {who:"tito",mood:"sad",text:"No me atreví. He visto caer a mucha gente, m'hijo."},
              {who:"tito",mood:"down",text:"Esa no era una caída de ring."}]},
      {id:"e", mood:"sad", text:"Del susto me volví a mi silla. No le dije a nadie hasta que llegó Carabineros.",
       press:[{who:"ines",text:"¿Por qué no avisó a nadie?"},
              {who:"tito",mood:"cry",text:"¡Porque quiero al cabro, pues! ¿Quién quiere ser el que lo acusa?"},
              {who:"chispita",pos:"estrado",mood:"cry",text:"Don Tito..."},
              {who:"ines",mood:"down",text:"(Llora por él. Y con cada lágrima lo hunde un poco más.)"}]},
    ]
  },
  t2: {
    who:"tito", title:"La Clotilde", music:"allegro",
    loopHint:[{who:"ines",mood:"think",text:"(«Todas», dice. Pero a las diez y media esa campana sonó rara. ¿Hay algo que muestre con qué la tocó?)"}],
    statements:[
      {id:"a", mood:"smile", text:"Treinta y un años con la Clotilde y con mi martillito de bronce.",
       press:[{who:"ines",text:"¿Cómo es ese martillo?"},
              {who:"tito",mood:"proud",text:"Bronce macizo. Cabecita redonda. ¡Suena como los ángeles, m'hijo!"},
              {who:"jueza",mood:"serious",text:"El martillo, testigo. Los ángeles no están citados."},
              {who:"tito",mood:"proud",text:"Así de grande. Cabe en la mano. Cabeza redonda, como una nuez."},
              {who:"ines",text:"¿De dónde lo sacó?"},
              {who:"tito",mood:"sad",text:"Me lo regaló don Ramón, el papá del Rubén. Cuando empecé en la campana."},
              {who:"tito",mood:"sad",text:"Fue bueno conmigo. Tenía sus razones."}]},
      {id:"b", text:"Cuando no toco, va abrochado en el bolsillo del delantal. Nadie más lo toca.",
       press:[{who:"ines",text:"¿Y cuando va al baño? ¿Lo deja en la mesa?"},
              {who:"tito",mood:"proud",text:"¡Ni muerto, m'hijo! Va abrochado. Con presilla y botón."},
              {who:"tito",mood:"happy",text:"No se cae ni haciendo la vertical. Y yo hacía la vertical, antes."},
              {who:"jueza",mood:"confused",text:"¿Usted hacía la vertical?"},
              {who:"tito",mood:"sweat",wait:300,text:"...Antes, le digo. De joven."},
              {who:"fallas",mood:"disdain",text:"La fiscalía no tiene objeciones a la vertical del testigo."}]},
      {id:"c", mood:"smile", text:"Esa noche toqué todas las campanadas con mi martillito. De la primera a la última.",
       press:[{who:"ines",text:"¿Todas? ¿También la de las diez y media, cuando pidieron calma?"},
              {who:"tito",mood:"happy",text:"¡Esa también! ¡Bien firmecita!"},
              {who:"fallas",mood:"disdain",text:"¿Ahora interroga campanadas, Valdivia? ¿Cito a la Clotilde a declarar?"},
              {who:"jueza",mood:"serious",text:"No me tiente, fiscal."},
              {who:"ines",mood:"think",text:"(Firmecita... Yo estaba ahí. No sonó a campana. Sonó a olla.)"}],
       contra:"fotochayo", contraLines:T2_OK},
      {id:"d", text:"Después me quedé en mi silla, al lado de la Clotilde, hasta que llegó Carabineros.",
       press:[{who:"ines",text:"¿No se movió de ahí? ¿Ni un poco?"},
              {who:"tito",mood:"sweat",text:"Con esta rodilla, uno no se para si no es necesario, m'hijo."},
              {who:"ines",mood:"think",text:"(Es cierto. Para apretar el tensor tampoco se paró. Metió la mano bajo el ring, nomás.)"}]},
    ]
  },
  t3: {
    who:"tito", title:"El Toro era mi amigo", music:"tristeza",
    loopHint:[{who:"ines",mood:"think",text:"(«Nunca fui luchador». ¿Habrá quedado escrito en alguna parte quién peleó en esa liga?)"}],
    statements:[
      {id:"a", mood:"sad", text:"Al Rubén lo conozco desde que era un cabro de diez años, colgado de las cuerdas.",
       press:[{who:"ines",text:"¿Y quién le enseñó a luchar?"},
              {who:"tito",mood:"sweat",text:"Su papá, pues. Don Ramón. ¿Quién más?"},
              {who:"fallas",pose:"cuff",text:"La defensa interroga la infancia de la víctima. Avíseme cuando lleguemos a este siglo."}]},
      {id:"b", text:"Yo nunca fui luchador. Siempre fui el de la campana.",
       press:[{who:"ines",text:"Chispita dice que usted le enseñó a caer."},
              {who:"tito",mood:"sweat",text:"¡De palabra nomás! Treinta años mirando, uno aprende."},
              {who:"tito",mood:"proud",text:"Es fácil: barbilla al pecho, espalda redonda, y la palma abierta contra la lona. ¡PLAF!"},
              {who:"tito",mood:"sweat",wait:300,text:"...Así me han contado."},
              {who:"jueza",mood:"think",text:"Muy bien contado, testigo."},
              {who:"chispita",pos:"estrado",mood:"down",text:"(Así mismito me lo enseñó. Con la mano en mi espalda...)"}],
       contra:"cinturon", contraLines:T3_OK},
      {id:"c", mood:"sad", text:"Nunca tuve una razón para hacerle daño. Él mandaba y yo tocaba.",
       press:[{who:"ines",text:"¿Nunca discutieron?"},
              {who:"tito",mood:"sad",text:"Uno no discute con el dueño del ring, m'hijo. Uno toca cuando le dicen."},
              {who:"jueza",mood:"serious",text:"No le preguntaron eso, testigo. ¿Discutieron o no?"},
              {who:"tito",mood:"sad",wait:400,text:"...No. Nunca."}]},
      {id:"d", mood:"cry", text:"Por eso me duele decir lo que dije. Pero yo digo lo que vi.",
       press:[{who:"ines",text:"Lo que vio ya resultó no ser un golpe, Don Tito."},
              {who:"tito",mood:"cry",wait:400,text:"...Lo que creí ver, entonces."}]},
    ]
  },
  t4: {
    who:"tito", title:"El intermedio", music:"allegro",
    loopHint:[{who:"ines",mood:"think",ifHidden:"a2",text:"(En la foto de Chayo, el termo y la taza están juntos. ¿Y en el intermedio? Tengo que preguntarle.)"},
              {who:"ines",mood:"think",text:"(Esa taza roja... ¿Dónde vi yo una taza roja que no estaba en su mesa?)"}],
    statements:[
      {id:"a", text:"Fui al baño con mi termo. A mi edad, el café va conmigo a todas partes.",
       press:[{who:"ines",text:"¿Y su tacita? En la foto de Chayo está al lado del termo."},
              {who:"tito",mood:"proud",text:"¡Donde va el termo, va la tacita, m'hijo! Treinta y un años juntos."},
              {who:"tito",mood:"proud",text:"Si los dejo solos en la mesa, me los toman. ¡Ni a misa los separo!"},
              {who:"jueza",text:"Es razonable. Que conste en el testimonio."}],
       adds:"a2"},
      {id:"a2", hidden:true, mood:"proud", text:"La tacita anduvo conmigo: en la puerta y en el baño. A ese camarín no entró.",
       press:[{who:"ines",text:"¿Está seguro? ¿Ni un momento?"},
              {who:"tito",mood:"proud",text:"Segurito. Yo no pierdo nada, m'hijo."},
              {who:"ines",mood:"think",text:"(«Yo no pierdo nada». Esta mañana se le perdió el martillo.)"}],
       // Las fotos de Chayo no contradicen esta frase (no muestran dónde quedó la taza): pista sin castigo.
       early:{ids:["fotochayo"], lines:[
              {who:"ines",mood:"think",text:"(A las 22:31 la taza ya no está en su mesa. Pero él no dijo que volviera. Dijo que no entró al camarín.)"},
              {who:"ines",mood:"think",text:"(¿Qué muestra lo que había dentro de ese camarín?)"}]},
       contra:"escena", contraLines:T4_OK},
      {id:"b", text:"Al camarín no entré. Me asomé desde la puerta, nomás.",
       press:[{who:"ines",text:"¿Seguro? ¿Ni un paso?"},
              {who:"tito",mood:"sweat",text:"Con esta rodilla, ¿para qué voy a entrar donde no me llaman?"},
              {who:"fallas",mood:"serious",text:"El testigo respondió, Valdivia. No entró. Siguiente."}],
       early:{ids:["escena"], lines:[
              {who:"ines",bubble:"objecion",pose:"point",text:"¡En el camarín hay una taza roja, junto al cuerpo!"},
              {who:"fallas",mood:"disdain",text:"¿Y? Una taza no camina sola, pero tampoco tiene nombre. ¿Qué dijo el testigo de su taza?"},
              {who:"ines",mood:"sweat",text:"(Tiene razón. Primero tiene que decir algo él de su taza.)"}]}},
      {id:"c", mood:"sad", text:"Esa noche ni hablé con el Rubén. Hacía años que casi no hablábamos.",
       press:[{who:"ines",text:"¿Desde cuándo?"},
              {who:"tito",mood:"sad",text:"Desde que se hizo dueño. Los dueños no conversan con el de la campana."}]},
      {id:"d", text:"Volví a mi silla. Y de ahí no me moví hasta que llegó Carabineros.",
       press:[{who:"ines",text:"¿Le convidó café a alguien?"},
              {who:"tito",mood:"sad",text:"Al cabro, en la puerta, cuando se lo llevaban. En un vasito de plástico."},
              {who:"ines",text:"¿En un vasito? ¿Y su tacita?"},
              {who:"tito",mood:"sweat",wait:400,text:"...Porque la tacita es mía, pues."},
              {who:"ines",mood:"think",text:"(Eso no es una respuesta. Es una puerta cerrada.)"}]},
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

/* ---------- Guion principal (v10.1: docs/caso1-v10/caida-final-v10.md) ---------- */
const L="lobby", GYM="gimnasio";
const C1="assets/cine/caso1/";
const CHORRO=[{src:C1+"chorro.png", n:4, x:84, y:70, w:21, h:43, ms:110, loop:true}];
const CHARCO=[{src:C1+"charco.png", n:4, x:30, y:122, w:84, h:32, ms:550, delay:600},
              {src:C1+"taza.png", n:4, x:16, y:84, w:58, h:52, ms:170}];
const SCRIPT = [
  // ===== PRÓLOGO · CINEMÁTICA «22:04» =====
  // Nada identifica a quien entra al camarín. Los dibujos del café, la taza, el golpe y el suelo se guardan para la reconstrucción.
  {cmd:"music", track:null},
  {cmd:"cine", img:C1+"afuera.jpg", recuerdo:false, sfx:"murmullo", text:"Sábado 2 de noviembre. 22:04."},
  {cmd:"cine", img:C1+"pasillo.jpg", parpadeo:true, text:"", auto:1800},
  {cmd:"cine", img:C1+"cara1.jpg", who:"toro", text:"¡Ja! ¿Otra vez usted? Pase, pase. Y cierre la puerta."},
  {cmd:"cine", img:C1+"cara1.jpg", who:"toro", text:"Todos los años lo mismo. Ya está bueno, ¿no le parece?"},
  {cmd:"cine", img:C1+"cara2.jpg", who:"toro", sfx:"hit", text:"...¿Qué hace?"},
  {cmd:"cine", img:C1+"cara3.jpg", sfx:"badum", text:"", auto:900},
  {cmd:"cine", img:null, sfx:"slam", flash:true, shake:2, text:"¡Tunc!"},
  {cmd:"cine", img:C1+"bota.jpg", text:"", auto:2200},
  {cmd:"cine", img:null, sfx:"publico", text:"Treinta y seis minutos antes..."},

  // ===== I-1 · EL GIMNASIO (mostrar, no contar) =====
  {cmd:"music", track:"investigacion"},
  {cmd:"location", text:"Sábado 2 de noviembre de 2030 · 21:28\nGimnasio del Club Los Halcones\nNoche de lucha libre", pos:GYM},
  {who:null,pos:GYM,text:"Fila tres. Un joven de corbata sostiene una entrada vieja, amarilla de tanto guardarla."},
  {who:"ines",pos:GYM,mood:"down",text:"(«Para el Justito. La próxima la gritamos juntos».)"},
  {who:"ines",pos:GYM,mood:"smile",text:"(Llegué, tata. Con veinte años de atraso. Y con corbata, por si alguien de la pega me ve.)"},
  {who:"chayo",pos:GYM,pose:"camara",text:"Agacha la cabeza. Me tapas medio ring."},
  {who:"ines",pos:GYM,text:"¿No que venías a trabajar?"},
  {who:"chayo",pos:GYM,mood:"annoyed",text:"Vengo a trabajar. Mi editor me castigó con «la lucha libre de barrio» por llegar tarde dos veces."},
  {who:"chayo",pos:GYM,mood:"happy",sfx:"foto",text:"(¡Clic!) Para el álbum."},
  {who:"ines",pos:GYM,mood:"shock",anim:"hit",text:"¡Oye! ¡Esa no! ¡Si alguien de la Defensoría ve eso...!"},
  {who:"chayo",pos:GYM,mood:"smug",text:"«Defensor público, hincha secreto». Con fecha y hora: el diario me obliga a imprimirlas en todas."},
  {who:"ines",pos:GYM,mood:"facepalm",text:"(Ni un mes en el cargo. Y ya tengo prontuario. Con fecha y hora.)"},
  {who:"tito",pos:GYM,mood:"happy",text:"¡Arriba, Clotilde! ¡Despierta, mi reina!"},
  {cmd:"cine", img:null, sfx:"campana", text:"¡DING!"},
  {who:"chayo",pos:GYM,mood:"surprise",text:"¿«Clotilde»? ¿Le puso nombre a la campana?"},
  {who:"ines",pos:GYM,mood:"smile",text:"Se llama así desde antes que yo naciera. Y el que la toca es Don Tito."},
  {who:"tito",pos:GYM,mood:"happy",text:"...¿Y ese flaco de corbata? ¡No me diga! ¡El cabro del café con leche!"},
  {who:"tito",pos:GYM,mood:"happy",text:"Se me dormía en la tercera pelea. Y el caballero que lo traía me pedía un cafecito «pa' que aguante»."},
  {who:"tito",pos:GYM,mood:"proud",text:"Con harta leche, mijita, no me mire así. En la lucha libre no se duerme nadie. ¡Ding!"},
  {who:"tito",pos:GYM,mood:"sad",wait:300,text:"...Supe lo de su tata, m'hijo. Siempre en la fila tres. Siempre el primero en gritar."},
  {who:"ines",pos:GYM,mood:"down",wait:400,text:"..."},
  {who:"tito",pos:GYM,mood:"happy",text:"Ya, tome. Por los viejos tiempos."},
  {who:null,pos:GYM,text:"Don Tito sirve café de un termo rojo en una tacita roja con asa."},
  {who:"ines",pos:GYM,mood:"smile",text:"(Igual de dulce que hace veinte años. E igual de hirviendo.)"},
  {who:"tito",pos:GYM,mood:"proud",text:"Mi termo y mi tacita. Treinta y un años conmigo. Donde va uno, va el otro."},
  {who:"chayo",pos:GYM,mood:"happy",sfx:"foto",text:"(¡Clic!) Usted, la campana y la tacita. Ya tengo título: «El campanero»."},
  {who:"tito",pos:GYM,mood:"happy",text:"¡Sáqueme el lado bueno, mijita! ...Es el mismo que el malo, pero peinado."},
  {who:"ines",pos:GYM,mood:"think",text:"Mi tata decía que el mejor que pisó este ring fue uno al que le decían «El Badajo»."},
  {who:"ines",pos:GYM,mood:"think",text:"Un día no volvió más. Nadie supo por qué."},
  {who:"tito",pos:GYM,mood:"smile",text:"Los de antes eran de otra madera, m'hijo. De esos ya no quedan."},
  {who:"animador",voz:true,pos:GYM,speed:"rapido",text:"¡Y ahora, desde el rincón rojo... el campeón, el dueño, el único... ¡EL TOOOORO BUSTOS!"},
  {who:"toro",pos:GYM,sfx:"publico",text:"Tranquilos, tranquilos. Mi pelea es la estelar, a las diez y veinte. Antes dejo jugar a los niños."},
  {who:null,pos:GYM,text:"El Toro lleva el cinturón de campeón al hombro y lo palmotea para que lo vea el gimnasio entero."},
  {who:"chispita",pos:GYM,pose:"ring",text:"¡Maestro! ¿Vio mi entrada nueva? ¡La ensayé toda la semana!"},
  {who:"chispita",pos:GYM,pose:"rayo",text:"¡Rayo que no—!"},
  {who:"toro",pos:GYM,mood:"laugh",text:"Ya, ya, guárdate los fuegos artificiales. El título no es para disfraces de pila."},
  {who:"chispita",pos:GYM,mood:"beg",text:"¿Me deja tocar el cinturón, aunque sea? Una vez. Para la suerte."},
  {who:"toro",pos:GYM,mood:"serious",text:"Este no se toca, cabro. Se gana. Y tú todavía no le has ganado ni al Plateado."},
  {who:"tito",pos:GYM,mood:"sad",text:"Ya, Rubén. No sea así con el cabro."},
  {who:"toro",pos:GYM,text:"A los cabros hay que endurecerlos, Tito. ¿O usted no me endureció a mí?"},
  {who:"tito",pos:GYM,mood:"sad",wait:300,text:"...Ya no me acuerdo, Rubén."},
  {who:"animador",voz:true,pos:GYM,text:"¡Primera pelea de la noche! ¡El Plateado contra... Chispita!"},
  {who:"chayo",pos:GYM,mood:"think",text:"Le apuesto un almuerzo al plateado. Tiene cara de ganador."},
  {who:"ines",pos:GYM,mood:"smug",text:"Acepto. (Tiene cara de envoltorio de chocolate.)"},
  {who:"chispita",pos:GYM,pose:"puno",anim:"slam",text:"¡Esta va por el que me aplauda!"},
  {cmd:"cine", img:null, sfx:"publico", shake:true, text:"Llaves, saltos, una tijera voladora. El público enloquece."},
  {cmd:"cine", img:null, sfx:"slam", flash:true, shake:true, text:"El Plateado cae a la lona."},
  {cmd:"cine", img:null, sfx:"campana", text:"¡DING!"},
  {who:"chayo",pos:GYM,mood:"annoyed",text:"...Ya. Te debo un almuerzo."},
  {who:"plateado",pos:GYM,mood:"down",text:"El Plateado exige la revancha. Y que alguien apriete ese tensor, que casi me mato."},
  {who:null,pos:GYM,sfx:"clank",text:"Don Tito, sin pararse de su silla, mete la mano bajo el faldón del ring, saca una llave inglesa y aprieta el tensor."},
  {who:"chayo",pos:GYM,mood:"smile",text:"Eso es oficio. Ni se paró."},
  {who:null,pos:GYM,text:"Chispita le tiende la mano al Plateado. El Plateado lo piensa. Se la acepta."},
  {who:"ines",pos:GYM,mood:"smile",text:"¡DALE, CHISPITAAA!"},
  {who:"chispita",pos:GYM,pose:"apunta",text:"¡Fila tres! ¡Esa fue por usted, el de corbata!"},
  {who:"animador",voz:true,pos:GYM,text:"¡Intermedio de veinte minutos! ¡Sopaipillas con pebre en la entrada!"},
  {who:null,pos:GYM,text:"Medio gimnasio se amontona en la entrada. Al otro lado, Don Tito toma su termo y su tacita."},
  {who:null,pos:GYM,text:"Se va por el pasillo del fondo. Despacio. Cojea."},
  {cmd:"music", track:null},
  {cmd:"cine", img:null, text:"22:20. La estelar debería empezar. El animador mira hacia el pasillo."},
  {cmd:"cine", img:null, sfx:"drama", shake:true, text:"22:25."},
  {who:"chispita",voz:true,pos:GYM,speed:"rapido",anim:"tremble",text:"¡AYUDA! ¡EL MAESTRO NO SE MUEVE!"},
  {who:null,pos:GYM,text:"Chayo se para con la cámara. La gente que vuelve corriendo de la entrada la empuja contra el ring."},
  {who:"animador",voz:true,pos:GYM,speed:"rapido",text:"¡Calma! ¡Calma, por favor! ¡Don Tito, la campana, que se calmen!"},
  {cmd:"cine", img:null, sfx:"clank", flash:true, shake:true, text:"¡CLANK!"},
  {who:"chayo",pos:GYM,mood:"surprise",sfx:"foto",text:"(¡Clic!) ¡No me empujen! ¡NO ME EMPUJEN!"},
  {who:"ines",pos:GYM,mood:"think",text:"(...¿Esa fue la Clotilde? Sonó como una olla.)"},
  {cmd:"cine", img:null, text:"22:40. Llega Carabineros."},
  {who:"chispita",pos:GYM,mood:"cry",speed:"rapido",text:"¡Yo no fui! ¡Estaba en el suelo! ¡Yo solo levanté el cinturón!"},
  {who:"ines",pos:GYM,mood:"serious",text:"(Lo están esposando. Y nadie se le acerca. Ni sus compañeros. Ni el Plateado.)"},
  {who:null,pos:GYM,text:"Justo mete la mano al bolsillo. Toca la entrada vieja. Después, la credencial."},
  {who:"ines",pos:GYM,mood:"serious",text:"Disculpe, cabo. Justo Valdivia, Defensoría Penal Pública."},
  {who:"ines",pos:GYM,mood:"serious",text:"Cristóbal. No digas nada más hasta hablar con tu abogado."},
  {who:"chispita",pos:GYM,mood:"sweat",text:"¿Y-y quién es mi abogado?"},
  {who:"ines",pos:GYM,mood:"sweat",wait:400,text:"......Parece que yo."},
  {who:"chayo",pos:GYM,mood:"worried",text:"Justo... es tu primer caso. Y es un homicidio."},
  {who:"ines",pos:GYM,mood:"serious",text:"Ya sé. Pero alguien se tenía que acercar."},
  {cmd:"music", track:null},
  {cmd:"card", t1:"Caso 1", t2:"Caída final"},

  // ===== I-2 · SALA DE ESPERA (antes del juicio) =====
  {cmd:"music", track:"espera"},
  {cmd:"location", text:"Lunes 11 de noviembre · 08:40\nTribunal\nSala de espera", pos:L},
  {who:"chayo",pos:L,text:"Nueve días sin dormir. Se te nota. ¿La jefa te dejó el caso o te lo robaste?"},
  {who:"ines",pos:L,mood:"sweat",text:"Me tiró la carpeta por la cabeza. «¡Once días, Valdivia! ¡Un homicidio!»"},
  {who:"ines",pos:L,mood:"smile",text:"Después la recogió y me la pasó. «Usted estaba ahí. Y el cabro no tiene a nadie más.»"},
  {who:"chispita",pos:L,mood:"surprise",text:"¡Don Justo! ¡Vino! ¡El de corbata de la fila tres!"},
  {who:"ines",pos:L,mood:"sweat",text:"Más bajo, por favor. Y sin «don». Tengo veintisiete."},
  {who:"chispita",pos:L,mood:"beg",text:"Esa noche todos se alejaron de mí. Usted fue el primero que se acercó."},
  {who:"chispita",pos:L,mood:"down",text:"Después, en la puerta, Don Tito me pasó café en un vasito de plástico. Le temblaban las manos."},
  {who:"chispita",pos:L,mood:"down",text:"«La tacita anda perdida, como yo», me dijo."},
  {who:"ines",pos:L,text:"Cuéntame el intermedio. Todo. Aunque te parezca tonto."},
  {who:"chispita",pos:L,mood:"down",text:"Me fui a la ducha del camarín de visita. Solo. Como a las diez y veinte me mandaron a buscar al maestro."},
  {who:"chispita",pos:L,mood:"cry",text:"Estaba en el suelo, al lado de la banca. Y el cinturón, tirado al lado de él."},
  {who:"ines",pos:L,text:"¿Por qué lo levantaste?"},
  {who:"chispita",pos:L,mood:"down",wait:500,text:"...Porque nunca me lo había dejado tocar."},
  {who:"chispita",pos:L,mood:"cry",text:"Fue lo primero que pensé. El maestro ahí, en el suelo... y yo pensando en eso. Qué vergüenza."},
  {who:"ines",pos:L,text:"¿Cuánto tiempo llevas en ese gimnasio, Chispita?"},
  {who:"chispita",pos:L,mood:"happy",text:"¡Siete años! Entré a los quince, barriendo la lona. Después me dejaron subirme."},
  {who:"chispita",pos:L,text:"El que me enseñó a caer fue Don Tito. Con rodilla mala y todo, me acomodaba los pies con la mano."},
  {who:"chayo",pos:L,mood:"worried",text:"Justo. Te traje algo. Esa noche saqué fotos mientras pasaba todo."},
  {who:"chayo",pos:L,mood:"worried",text:"Mi editor dijo que estaban «muy movidas». A mí me dio vergüenza haberlas sacado. El dedo apretaba solo."},
  {who:"chayo",pos:L,evidence:"fotochayo",text:"Toma. A lo mejor a ti te sirven."},
  {who:"chayo",pos:L,mood:"smug",text:"Míralas en grande. Para algo me subí a una silla."},
  {who:"chayo",pos:L,text:"Tu jefa me dejó sentarme contigo en la defensa. Traje la tarjeta original, por si alguien duda."},
  {who:"chayo",pos:L,mood:"worried",text:"Y el testigo de la fiscalía... es Don Tito. Dicen que está destrozado."},
  {who:"ines",pos:L,mood:"down",text:"(Don Tito. Declarando contra el cabro que le enseñó a caer.)"},
  {cmd:"music", track:null},
  {who:"fallas",pos:L,pose:"cuff",wait:500,text:"Usted debe ser Valdivia."},
  {who:"fallas",pos:L,pose:"cuff",text:"Víctor Fallas. Doce años de fiscal. Le ahorro la mañana."},
  {who:"fallas",pos:L,mood:"serious",text:"Arma, motivo y oportunidad. Su cliente tiene las tres."},
  {who:"fallas",pos:L,pose:"point",text:"El cinturón en la mano. Humillado esa noche frente a quinientas personas. Y solo, veinticinco minutos."},
  {who:"ines",pos:L,mood:"serious",text:"Un cinturón en la mano, fiscal. Todavía no sabemos si es el arma."},
  {who:"fallas",pos:L,pose:"corbata",text:"Lea bien su carpeta, joven. Yo leí la mía dos veces."},
  {who:"fallas",pos:L,wait:400,sale:true,text:"..."},
  {who:"chayo",pos:L,mood:"smug",text:"¿Ese es el fiscal? Da más miedo que el Toro. Y sin máscara."},
  {who:"ines",pos:L,mood:"sweat",text:"(Sí usa. Se llama corbata.)"},

  // ===== C-1 · APERTURA DEL JUICIO =====
  {cmd:"negro", ms:1000, pos:"sala", hold:1400},
  {cmd:"gavel"},
  {cmd:"music", track:"corte"},
  {who:"jueza",mood:"gavel",text:"Se abre la audiencia contra Cristóbal Leiva, acusado del homicidio de Rubén Bustos."},
  {who:"jueza",text:"Abogado Valdivia. Su primera audiencia, según mi registro."},
  {who:"ines",mood:"sweat",text:"[v=5]S-sí, Su Señoría.[p=15][v=3] (¿Se nota tanto?)"},
  {who:"jueza",mood:"serious",text:"Se nota.[p=10] Tiene la credencial colgada al revés."},
  {who:"ines",mood:"shock",anim:"hit",text:"¡...!"},
  {who:"jueza",mood:"serious",text:"Una regla, entonces. La fiscalía prueba la culpa. Usted no tiene que probar la inocencia."},
  {who:"jueza",mood:"serious",text:"Lo que tiene que hacer es mostrarme dónde la prueba de la fiscalía no se sostiene."},
  {who:"chispita",pos:"estrado",pose:"rayo",text:"¡Rayo que no—!"},
  {who:"jueza",mood:"confused",text:"Acusado. ¿Qué es eso?"},
  {who:"chispita",pos:"estrado",mood:"sweat",text:"...La pose del rayo. Me sale sola cuando me pongo nervioso."},
  {who:"jueza",mood:"serious",text:"En mi sala no le sale. Fiscal Fallas."},
  {who:"fallas",pose:"corbata",text:"Seré breve, Su Señoría. El caso también lo es."},
  {who:"fallas",mood:"serious",evidence:"autopsia",text:"Sábado 2 de noviembre. En el intermedio de la función, Rubén Bustos muere de un golpe en la nuca."},
  {who:"fallas",mood:"serious",evidence:"escena",text:"En el camarín principal. Así lo encontró Carabineros a las 22:40."},
  {who:"ines",mood:"down",text:"(Nunca había visto una foto así. No de alguien que vi vivo hace nueve días.)"},
  {who:"fallas",evidence:"plano",text:"El plano del gimnasio, para orientarnos."},
  {who:"fallas",pose:"point",evidence:"cinturon",text:"Y a las 22:25, el acusado, de pie junto al cuerpo... con esto en las manos."},
  {who:"fallas",pose:"point",text:"Sangre de la víctima en la placa. Huellas del acusado en la correa."},
  {who:"fallas",mood:"serious",text:"Lo humilló esa noche delante de todos. Y en el intermedio estuvo solo, veinticinco minutos."},
  {who:"jueza",mood:"think",text:"Abogado. Antes de seguir, quiero saber si leyó su carpeta."},
  {who:"ines",mood:"shock",anim:"hit",text:"¡C-claro, Su Señoría! ¡Dos veces! ...Una y media."},
  {who:"fallas",mood:"laugh",text:"Una y media. Yo, dos. Ya vamos ganando."},
  {cmd:"choice", who:"jueza", mood:"serious", text:"Según la autopsia, ¿qué causó la muerte?",
   options:[
    {t:"Lo estrangularon con el cinturón.", w:[
      {who:"jueza",mood:"disappoint",text:"¿Estrangulado? La autopsia está en su expediente, abogado. Ábrala y léala."},
      {who:"ines",mood:"sweat",text:"(El expediente. Arriba. ...Leer, Justo. Leer.)"}]},
    {t:"Se golpeó al caer del ring.", w:[
      {who:"fallas",mood:"disdain",text:"¿Del ring? Murió en el camarín, Valdivia. Al otro lado del pasillo."},
      {who:"jueza",mood:"serious",text:"El informe está en su expediente. Revíselo antes de contestar."}]},
    {t:"Un golpe en la nuca, con un objeto contundente.", ok:true},
   ],
   ok:[
    {who:"ines",mood:"serious",text:"Un golpe en la nuca, de arriba hacia abajo. Entre las diez y las diez y cuarto."},
    {who:"jueza",mood:"smile",text:"La media lectura alcanzó. Continúe, fiscal."},
   ]},
  {who:"fallas",pose:"lentes",text:"La fiscalía no necesita adivinar lo que pasó, Su Señoría. Alguien lo vio."},
  {who:"ines",mood:"shock",anim:"hit",text:"(¡¿Un testigo?!)"},
  {who:"fallas",pose:"cuff",text:"La fiscalía llama a Héctor Badajo, campanero de la liga."},
  {who:"ines",mood:"think",text:"(¿Badajo? ...¿Ese es el apellido de Don Tito?)"},

  // ===== C-2 · DON TITO AL ESTRADO =====
  {cmd:"negro", ms:800, pos:"estrado"},
  {who:"tito",mood:"happy",wait:600,text:"¡Buenos días, m'hija!"},
  {who:"jueza",mood:"serious",text:"«Su Señoría», testigo."},
  {who:"tito",mood:"sweat",text:"Perdón. Buenos días, Su Señoría m'hija."},
  {who:"jueza",mood:"serious",text:"Nombre y ocupación."},
  {who:"tito",mood:"proud",text:"Héctor Badajo. Setenta y uno. Treinta y un años tocando la campana en el Club Los Halcones."},
  {who:"tito",mood:"happy",text:"¡Ding!, empieza la pelea. ¡Ding!, se acabó. Sin la Clotilde no pelea nadie."},
  {who:"tito",mood:"sad",wait:400,text:"Cabro... perdóname. Tengo que decir lo que vi. Aunque me duela."},
  {who:"ines",mood:"sweat",text:"(Llora por el acusado. Si hubiera jurado, ya estaríamos perdidos.)"},
  {who:"fallas",mood:"serious",text:"Testigo. Lo que vio en el intermedio. Despacio y en orden."},
  {who:"ines",mood:"panic",text:"(¿Y ahora? En la universidad el contrainterrogatorio era un ramo de un semestre. Lo pasé con un cuatro.)"},
  {who:"chayo",pos:"defensa",pose:"point",text:"(Si algo no te calza, [r]presiónalo[/r]: pídele que lo explique. Preguntar no cuesta nada.)"},
  {who:"chayo",pos:"defensa",mood:"worried",text:"(Si choca con una prueba, [r]preséntala[/r]. Si fallas, la jueza te anota. Esos «!» de arriba.)"},
  {who:"ines",mood:"sweat",text:"(¿Y tú cómo sabes eso?)"},
  {who:"chayo",pos:"defensa",mood:"smug",text:"(Cubrí tribunales dos semanas. Antes de que me mandaran a la lucha libre.)"},
  {cmd:"cross", ref:"t1"},

  // ===== C-3 · EL CONTRAATAQUE DE FALLAS: «OTRA ARMA» =====
  {who:"ines",mood:"smug",text:"(Sin cinturón no hay arma. Y sin arma no hay caso. Ya puedo ir pidiendo la absoluci—)"},
  {who:"fallas",bubble:"objecion",pose:"dedo",music:"suspenso",cut:true,text:"¡Objeción!"},
  {who:"fallas",pose:"cuff",text:"Le regalo el cinturón, joven. De recuerdo."},
  {who:"fallas",pose:"point",text:"Si no fue el cinturón, fue otra cosa. Y esa cosa no estaba en el camarín: alguien se la llevó."},
  {who:"fallas",pose:"lentes",text:"Su cliente estuvo solo veinticinco minutos, en un gimnasio lleno de rincones. Alcanza para esconder un piano."},
  {who:"chispita",pos:"estrado",mood:"sweat",text:"¡¿Un piano?! ¡Si yo no toco ni la flauta!"},
  {who:"jueza",mood:"serious",text:"Es una figura, acusado."},
  {cmd:"choice", who:"fallas", pose:"point", text:"¿Dónde estuvo su cliente entre las diez y las diez y veinticinco, Valdivia?",
   options:[
    {t:"En la ducha. Hay testigos.", w:[
      {who:"fallas",mood:"disdain",text:"¿Testigos? Su cliente declaró que estaba solo. Primera hoja de la carpeta, Valdivia."},
      {who:"jueza",mood:"disappoint",damage:true,text:"No afirme lo que no puede respaldar, abogado."}]},
    {t:"En el ring, celebrando.", w:[
      {who:"fallas",mood:"laugh",text:"El ring estuvo vacío todo el intermedio. Lo vio el gimnasio entero."},
      {who:"jueza",mood:"disappoint",damage:true,text:"Abogado. No invente."}]},
    {t:"No puedo probarlo. Pero nada lo pone en el camarín con un arma.", ok:true},
   ],
   ok:[
    {who:"ines",mood:"serious",text:"No puedo probarlo. Estaba solo. Pero estar solo no es estar en el camarín con un arma."},
    {who:"jueza",mood:"serious",text:"Estar solo no prueba nada, fiscal. Pero falta un arma. Si alguien sabe algo de ella, este es el momento."},
   ]},
  {cmd:"music", track:null},
  {who:"chispita",pos:"estrado",mood:"down",text:"Don Justo... ¿me van a meter preso?"},
  {who:"ines",mood:"think",text:"(¿Qué había en ese gimnasio antes del intermedio que después ya no estaba?)"},
  {cmd:"choice", who:"jueza", mood:"serious", text:"Abogado. ¿Tiene algo que preguntarle al testigo? ¿Sobre qué?",
   options:[
    {t:"Que repita lo que vio.", w:[
      {who:"fallas",mood:"disdain",text:"¿Otra vez? Ya se lo desarmó, Valdivia. ¿Quiere desarmarlo de nuevo, más lento?"},
      {who:"jueza",mood:"serious",text:"Eso ya quedó en acta. Busque algo nuevo."}]},
    {t:"Su relación con la víctima.", w:[
      {who:"jueza",mood:"serious",text:"Quizás más adelante. Ahora la pregunta es un arma. ¿Qué sabe el testigo de un arma?"},
      {who:"ines",mood:"sweat",text:"(Un arma... Algo que estuvo ahí antes del intermedio, y después no.)"}]},
    {t:"Su trabajo esa noche: la campana.", ok:true},
   ],
   ok:[
    {who:"ines",mood:"serious",text:"La campana, Su Señoría. Esa noche, después del intermedio, sonó distinta."},
    {who:"jueza",mood:"confused",text:"¿Y usted cómo sabe cómo sonó?"},
    {who:"ines",mood:"sweat",wait:400,text:"...Estaba en la fila tres."},
    {who:"fallas",mood:"laugh",text:"¿El defensor es hincha? Eso explica la corbata."},
    {who:"chispita",pos:"estrado",mood:"happy",text:"¡Es el más hincha! ¡Gritaba más que mi mamá!"},
    {who:"jueza",mood:"serious",text:"Anotado. Testigo, cuéntenos su trabajo de esa noche."},
    {who:"tito",mood:"happy",text:"¡La Clotilde! Con todo gusto. ¡Ding!"},
   ]},

  // ===== C-4 · «LA CLOTILDE» =====
  {cmd:"cross", ref:"t2"},
  {cmd:"music", track:"suspenso"},
  {who:"fallas",pose:"alto",text:"Joven, joven. Un martillo perdido no es un arma. Es un martillo perdido."},
  {who:"fallas",pose:"point",text:"Y si se perdió en el intermedio, cualquiera pudo recogerlo. Su cliente, por ejemplo."},
  {cmd:"choice", who:"fallas", pose:"dedo", text:"Según lo declarado, ¿quién pudo tener ese martillo en el intermedio?",
   options:[
    {t:"Cualquiera: se le pudo caer en el pasillo.", w:[
      {who:"tito",mood:"proud",text:"¿Caérseme? ¡Si va abrochado, m'hijo!"},
      {who:"jueza",mood:"disappoint",damage:true,text:"El testigo declaró que lo lleva abrochado, abogado."}]},
    {t:"Cualquiera: estaba en la mesa, a la vista.", w:[
      {who:"tito",mood:"proud",text:"¿En la mesa? ¡Nunca! El martillo va en el delantal."},
      {who:"jueza",mood:"disappoint",damage:true,text:"El propio testigo dijo lo contrario."}]},
    {t:"El acusado: estuvo en el camarín.", w:[
      {who:"fallas",mood:"laugh",text:"Gracias, Valdivia. Ya no necesito alegato."},
      {who:"chispita",pos:"estrado",mood:"cry",text:"¡¿Don Justo?!"},
      {who:"jueza",mood:"disappoint",damage:true,text:"Abogado. ¿Está seguro de qué lado está?"}]},
    {t:"Según él, solo él: lo lleva abrochado en el delantal.", ok:true},
   ],
   ok:[
    {who:"ines",pose:"slam",anim:"slam",text:"Lo dijo él: va abrochado y [r]nadie más lo toca[/r]. Si salió del delantal, lo sacó el dueño del delantal."},
    {who:"tito",mood:"sweat",wait:600,text:"..."},
   ]},
  {who:"fallas",pose:"point",text:"«Lo dijo él». Usó la palabra del testigo para acusar al testigo, Valdivia."},
  {who:"fallas",pose:"lentes",text:"Eso no es un hecho. Es una declaración. Y un martillo que no aparece no es un arma."},
  {who:"jueza",mood:"serious",text:"El fiscal tiene razón. Hay una sola manera de salir de dudas: encontrar ese martillo."},
  {who:"fallas",pose:"alto",text:"Carabineros revisó el camarín principal, el pasillo, el baño y el camarín de visita. Esa misma noche. Nada."},
  {who:"fallas",pose:"dedo",text:"¿Dónde está, entonces? Indíquelo en el plano, joven. Si puede."},
  // Plano: las cuatro zonas que Fallas acaba de nombrar castigan; el resto del ring y cualquier otro punto dan pista.
  {cmd:"senalar", img:"assets/pruebas/plano-gimnasio-grande.png", area:[160,120,50,30],
   ayuda:"Toca en el plano (pantalla de arriba) el lugar donde debería buscarse el martillo.",
   zonas:(()=>{ const revisado=[
       {who:"fallas",mood:"disdain",text:"Le acabo de decir que eso se revisó esa misma noche, Valdivia."},
       {who:"jueza",mood:"disappoint",damage:true,text:"Escuche antes de señalar, abogado."}];
     return [
       {area:[10,10,50,92], wrong:revisado},      // camarín de visita (duchas)
       {area:[60,10,90,36], wrong:revisado},      // camarín principal
       {area:[150,10,96,36], wrong:revisado},     // baño
       {area:[10,46,236,16], wrong:revisado},     // pasillo
       {area:[94,74,86,68], wrong:[               // el ring, lejos de la campana
         {who:"jueza",mood:"serious",text:"¿Bajo el ring? Es un ring grande, abogado. ¿Qué parte, exactamente?"},
         {who:"ines",mood:"think",text:"(¿Qué parte tenía a mano sin pararse de su silla?)"}]},
     ]; })(),
   wrong:[{who:"fallas",mood:"disdain",text:"¿Ahí? ¿A la vista de quinientas personas?"},
          {who:"jueza",mood:"serious",text:"Un lugar concreto, abogado. Donde el testigo pudiera dejarlo sin que nadie lo viera."}]},
  {who:"ines",pose:"slam",anim:"slam",music:null,cut:true,text:"¡Debajo del ring! ¡Al lado de la Clotilde!"},
  {who:"fallas",mood:"laugh",music:"persecucion",text:"¿Debajo del ring? ¿Y por qué ahí, si se puede saber?"},
  {who:"ines",pose:"papel",text:"Porque él mismo lo dijo: después del intermedio [r]no se movió de su silla[/r]."},
  {who:"ines",pose:"papel",show:"plano",text:"Y el faldón llega al suelo. Debajo, junto a su silla, la caja de herramientas."},
  {who:"ines",pose:"point",show:"fotochayo",text:"De ahí sacó la llave inglesa a las 22:31, sin pararse. Si el martillo tenía que quedar a mano..."},
  {who:"tito",mood:"shock",anim:"hit",text:"¡...!"},
  {who:"fallas",mood:"sweat",text:"S-Su Señoría, esto es una corazonada. ¡Una corazonada de hincha!"},
  {who:"jueza",mood:"think",text:"¿Por qué no se revisó bajo el ring, fiscal?"},
  {who:"fallas",mood:"serious",text:"Porque la escena era el camarín. Alrededor del ring había quinientas personas sentadas, esperando declarar."},
  {who:"jueza",mood:"gavel",evHide:true,text:"Una corazonada que se comprueba en veinte minutos. Se ordena revisar bajo el ring. Receso."},
  {who:"ines",mood:"bluff",text:"(...Si no está ahí, me como la corbata. La mía y la del fiscal.)"},
  {cmd:"gavel"},

  // ===== RECESO · SALA DE ESPERA =====
  {cmd:"music", track:"espera"},
  {cmd:"location", text:"10:50\nTribunal\nSala de espera", pos:L},
  {who:"chispita",pos:L,mood:"sweat",text:"Don Justo... ¿Don Tito le pegó al maestro?"},
  {who:"ines",pos:L,mood:"down",text:"No lo sé, Chispita. Sé que no estaba donde dijo que estaba. Nada más."},
  {who:"chispita",pos:L,mood:"down",text:"Cuando yo empecé, me caía como saco de papas. Me dolía hasta el pelo."},
  {who:"chispita",pos:L,mood:"happy",text:"Él me decía: «Barbilla al pecho, espalda redonda, y la palma contra la lona. Que suene, cabro.»"},
  {who:"chispita",pos:L,mood:"down",text:"Y yo le pegaba a la lona hasta que me ardía la mano. Y él aplaudía desde su silla."},
  {who:"chayo",pos:L,mood:"annoyed",text:"Mi editor ahora quiere «la foto del juicio». Las mismas que me rechazó por movidas."},
  {who:"ines",pos:L,text:"¿Se las vas a mandar?"},
  {who:"chayo",pos:L,mood:"think",text:"No sé. Una cosa es que sirvan acá. Otra es poner la cara de Don Tito en la portada."},
  {who:"ines",pos:L,mood:"sweat",text:"Yo tengo un problema más chico. Si el martillo no está bajo el ring, me como la corbata."},
  {who:"chayo",pos:L,mood:"smug",text:"Si te la comes, esa foto sí la publico."},
  {who:"chispita",pos:L,mood:"happy",text:"¡Yo le paso sal!"},
  {cmd:"music", track:null},
  {who:null,pos:L,text:"Un funcionario se asoma a la puerta. «Se reanuda la audiencia.»"},

  // ===== C-5 · REANUDACIÓN: EL MARTILLO =====
  {cmd:"location", text:"11:10\nReanudación", pos:"juez"},
  {who:"jueza",mood:"serious",text:"Bajo el faldón del ring, junto a la caja de herramientas, se encontró un martillo de bronce."},
  {who:"ines",mood:"smile",text:"(...La corbata se salva.)"},
  {who:"jueza",mood:"serious",evidence:"martillo",text:"Cabeza redonda de cuatro centímetros. En la cabeza, sangre del mismo grupo que la víctima."},
  {cmd:"music", track:"suspenso"},
  {who:"fallas",mood:"serious",text:"«Del mismo grupo», Valdivia. Mismo grupo no es misma persona."},
  {who:"fallas",pose:"lentes",show:"autopsia",text:"O positivo. Lo tiene casi media sala. El ADN tarda semanas."},
  {who:"fallas",pose:"point",text:"Ese martillo prueba dónde estaba esta mañana. No dónde estaba en el intermedio."},
  {who:"fallas",pose:"point",text:"Le concedo que el testigo lo escondió. La gente asustada esconde cosas."},
  {who:"fallas",pose:"slam",anim:"slam",evHide:true,text:"¡Pero nada pone a ese hombre en el camarín! ¡A su cliente lo vio el gimnasio entero junto al cuerpo!"},
  {who:"fallas",pose:"cuff",text:"Y un hombre no mata a su patrón de treinta años sin una razón. ¿Cuál sería, Valdivia?"},
  {who:"tito",mood:"cry",anim:"tremble",text:"¡El Rubén era como mi hijo!"},
  {who:"jueza",mood:"serious",text:"Entonces dígalo en su declaración, testigo. Bajo juramento."},
  {who:"ines",mood:"think",text:"(Dos preguntas, entonces. ¿Tenía una razón? ¿Y entró a ese camarín?)"},

  // ===== C-6 · «EL TORO ERA MI AMIGO» (desde aquí Don Tito ya no dice «¡Ding!») =====
  {cmd:"cross", ref:"t3"},
  {cmd:"music", track:"suspenso"},
  {who:"fallas",mood:"serious",wait:500,text:"Eso no está en mi carpeta. Ahí dice «campanero». Nada más."},
  {who:"fallas",mood:"glare",text:"Testigo. Usted juró decir la verdad. Y le mintió a este tribunal sobre su propia vida."},
  {who:"tito",mood:"sad",text:"Eso no era asunto de nadie, señor fiscal."},
  {who:"jueza",mood:"serious",text:"Bajo juramento, todo lo que se le pregunta es asunto de este tribunal. Queda anotado."},
  {who:"fallas",pose:"cuff",text:"Bien. Mintió sobre su pasado. Eso le cuesta su credibilidad. No lo convierte en asesino."},
  {who:"fallas",pose:"point",text:"Después trabajó treinta y un años para esa familia. Si quería venganza, tuvo once mil noches. ¿Por qué esa?"},
  {who:"ines",mood:"sweat",text:"(Tiene razón: un rencor no explica esa noche. Primero lo otro, entonces. ¿Entró a ese camarín?)"},
  {who:"tito",mood:"sad",wait:400,text:"...Señora jueza. ¿Me deja contar el intermedio? Paso a paso."},
  {who:"tito",mood:"sad",text:"Para que el cabro de la fila tres deje de imaginarse cosas."},
  {who:"ines",mood:"awkward",text:"(El cabro de la fila tres soy yo.)"},
  {who:"jueza",mood:"serious",text:"Concedido. El intermedio, testigo. Exactamente como fue."},

  // ===== C-7 · «EL INTERMEDIO» =====
  {cmd:"cross", ref:"t4"},
  {cmd:"present", who:"fallas", pose:"alto", tab:"pruebas", answer:"fotochayo", music:null,
   text:"¿Va a acusar a un hombre de setenta y un años por la vajilla? Demuestre que esa taza es suya, joven.",
   prompt:"Presenta la prueba que une esa taza roja con Don Tito.",
   wrong:[{who:"fallas",mood:"disdain",text:"¿Eso une la taza con el testigo? Yo veo loza y nervios."},
          {who:"jueza",mood:"disappoint",damage:true,text:"Eso no responde la pregunta, abogado."}],
   // CLÍMAX: ¡Toma ya! y golpe en la mesa en silencio; en la frase siguiente entra Cornered (Variation) con el primer plano
   ok:[{who:"ines",bubble:"objecion",pose:"slam",anim:"slam",text:"¡Con las fotos de Chayo!"},
       {who:"ines",pos:"rayos",zoom:true,pose:"point",music:"variacion",text:"¡Esa taza no salió de cualquier cocina! ¡Salió de la mesa de la campana!"},
       {who:"ines",pose:"papel",show:"fotochayo",text:"Foto uno, 21:30. En su mesa, el termo... [r]y una taza roja con asa[/r]."},
       {who:"ines",pose:"papel",text:"Foto dos, 22:31. Usted ya volvió del intermedio. El termo está. ¿Y la taza que nunca se separa del termo?"},
       {who:"ines",pose:"point",text:"¡No está! ¡Y en el camarín, junto al Toro, hay una igual!"},
       {who:"tito",mood:"sweat",text:"¡Y-yo...! ¡Se me pudo quedar en el baño!"},
       {who:"ines",pose:"point",text:"¿Y del baño caminó sola hasta el lado del Toro?"},
       {who:"chispita",pos:"estrado",mood:"down",text:"«La tacita anda perdida, como yo». Eso me dijo usted en la puerta, Don Tito. Esa misma noche."},
       {who:"ines",pos:"rayos",zoom:true,pose:"point",text:"¡Usted entró a ese camarín con café, Don Tito! ¡Y volvió sin su taza!"},
       {who:"tito",mood:"cry",anim:"tremble",shake:true,text:"¡Aaah...!"}]},
  // CONTRAATAQUE del testigo (la música se corta)
  {who:"tito",mood:"proud",music:null,cut:true,wait:400,text:"...¡Ya está bueno, m'hijo!"},
  {who:"tito",mood:"sweat",text:"Ya. Entré. Le llevé un café. ¿Y qué? Míreme. Uno sesenta. Y una rodilla que no se dobla hace treinta y un años."},
  {who:"tito",mood:"sweat",text:"El Rubén medía uno noventa y dos. ¿Cómo le iba a pegar yo en la nuca? ¿De un salto?"},
  {who:"ines",mood:"shock",anim:"hit",sfx:"badum",text:"¡...!"},
  {cmd:"music", track:"suspenso"},
  {who:"fallas",pose:"point",show:"autopsia",text:"Golpe en la nuca, [r]de arriba hacia abajo[/r]. A un hombre de uno noventa y dos, de pie, primero hay que bajarlo."},
  {who:"fallas",pose:"lentes",text:"Su cliente es luchador: lo bota de una llave y le pega en el suelo. El testigo cojea. Haga la cuenta."},
  {who:"ines",mood:"sweat",wait:600,evHide:true,text:"(...¿Y quién dijo que el Toro estaba de pie?)"},
  {cmd:"present", who:"tito", mood:"proud", tab:"pruebas", answer:"escena", music:null,
   text:"¡A ver, m'hijo! ¡Muéstreme cómo, si es tan sabido!",
   prompt:"Presenta la prueba que muestra cómo estaba el Toro cuando lo golpearon.",
   wrong:[{who:"fallas",mood:"disdain",text:"Eso no le baja la cabeza a nadie, Valdivia."},
          {who:"jueza",mood:"disappoint",damage:true,text:"No responde la pregunta, abogado."},
          {who:"ines",mood:"sweat",text:"(¿Y si el Toro no estaba de pie? ¿Qué estaba haciendo antes de la estelar?)"}],
   ok:[{who:"ines",bubble:"objecion",pose:"slam",anim:"slam",text:"¡El Toro no estaba de pie!"},
       {who:"fallas",mood:"disdain",text:"En esa foto está en el suelo, Valdivia. Como todos los muertos."},
       {who:"jueza",mood:"think",text:"Yo también veo a un hombre en el suelo. Si usted ve otra cosa, apúntemela en la foto."}]},
  {cmd:"senalar", img:"assets/pruebas/escena-grande.webp", area:[70,134,62,44],
   ayuda:"Toca en la foto el detalle que muestra que el Toro no estaba de pie.",
   zonas:[{area:[70,108,28,26], wrong:[{who:"jueza",mood:"serious",text:"Una bota bien amarrada. ¿Qué tiene de raro, abogado?"},
                                       {who:"ines",mood:"sweat",text:"(Bien amarrada... ¿Y la otra?)"}]},
          {area:[34,145,24,20], wrong:[{who:"fallas",mood:"smug",text:"La taza otra vez. Ya entendimos que el testigo es descuidado con la loza."},
                                       {who:"ines",mood:"sweat",text:"(La taza ya hizo su parte. Lo que importa ahora es cómo estaba el Toro.)"}]},
          {area:[14,74,122,34], wrong:[{who:"jueza",mood:"serious",text:"Una banca. Que haya una banca no dice que alguien estuviera sentado en ella, abogado."},
                                       {who:"ines",mood:"sweat",text:"(¿Qué muestra que la estaba usando? ¿Qué hace un luchador ahí, antes de su pelea?)"}]}],
   wrong:[{who:"jueza",mood:"disappoint",damage:true,text:"Ahí no veo nada que me diga cómo estaba la víctima, abogado."},
          {who:"ines",mood:"sweat",text:"(¿Qué hace un luchador en el camarín, minutos antes de su pelea?)"}]},
  {who:"ines",pose:"point",music:"verdad",text:"Aquí. [r]La bota derecha[/r]. Los cordones, a medio pasar. La izquierda, bien amarrada."},
  {who:"fallas",mood:"disdain",text:"Los cordones se sueltan al caer, Valdivia. Cualquier luchador lo sabe."},
  {who:"ines",pose:"point",text:"Se desamarran, fiscal. Pero no se salen solos de los ojales. Esa bota no se alcanzó a amarrar."},
  {who:"ines",pose:"point",text:"El Toro se la estaba amarrando para la estelar de las diez y veinte. Inclinado, con la cabeza hacia adelante."},
  {who:"jueza",mood:"think",text:"Sentado en la banca, o con el pie sobre ella. Da lo mismo: agachado."},
  {who:"ines",pos:"rayos",zoom:true,pose:"point",text:"¡Y así, su nuca queda al alcance de cualquiera que esté de pie! ¡Aunque mida uno sesenta!"},
  {who:"fallas",mood:"sweat",wait:600,text:"...De arriba hacia abajo. Sí. Así también calza."},
  // ¿ÉL O EL ACUSADO? (Telling the Truth sigue sonando). No es una dicotomía: es lo que une a cada uno con el arma.
  {who:"fallas",pose:"point",text:"Agachado, al Toro lo alcanzaba cualquiera. También un luchador que estuvo solo veinticinco minutos."},
  {who:"fallas",pose:"lentes",text:"Usted le quitó al testigo una imposibilidad. A su cliente no le quitó nada."},
  {who:"ines",mood:"shock",anim:"hit",text:"(¡...! La bota dice cómo. No dice quién.)"},
  {cmd:"choice", who:"fallas", pose:"dedo", text:"¿Qué une al testigo con ese golpe, y no a su cliente? Una cosa, Valdivia. Una sola.",
   options:[
    {t:"Que Don Tito mintió.", w:[
      {who:"fallas",mood:"disdain",text:"Mentir no es matar, Valdivia. Si lo fuera, faltarían cárceles."},
      {who:"jueza",mood:"disappoint",damage:true,text:"Eso habla de su credibilidad, abogado. No lo une con ningún golpe."}]},
    {t:"Que mi cliente estaba en la ducha.", w:[
      {who:"fallas",mood:"laugh",text:"¿Solo y sin testigos? Ya hablamos de eso esta mañana."},
      {who:"jueza",mood:"disappoint",damage:true,text:"No repita lo que no puede probar."}]},
    {t:"Que mi cliente no tiene fuerza para un golpe así.", w:[
      {who:"chispita",pos:"estrado",mood:"angry",text:"¡Oiga! ¡Le gané al Plateado!"},
      {who:"jueza",mood:"disappoint",damage:true,text:"El acusado discrepa, abogado. Y yo también."}]},
    {t:"El arma: todo lo que lleva al martillo lleva al testigo.", ok:true},
   ],
   ok:[
    {who:"ines",pose:"papel",show:"martillo",text:"El arma, fiscal. Cabeza redonda, como la herida. Escondida junto a la silla del testigo."},
    {who:"ines",pose:"papel",show:"fotochayo",text:"En su mano a las 21:30. Fuera de su mano a las 22:31. Y en medio, él con su taza en ese camarín."},
    {who:"ines",pose:"point",text:"¿Y mi cliente? Lo único que lo unía a un arma era el cinturón. Y el cinturón no pudo causar la herida."},
    {who:"fallas",mood:"glare",text:"Indicios, Valdivia. Ni el ADN ha llegado. ¿Pretende que se condene al testigo con eso?"},
    {who:"jueza",mood:"serious",text:"Aquí no se juzga al testigo, fiscal. Se juzga a quien usted acusó."},
    {who:"jueza",mood:"serious",text:"Y contra el acusado le queda que estuvo solo. Ya dijimos lo que eso prueba."},
    {who:"fallas",mood:"serious",wait:600,text:"..."},
   ]},
  // ¿POR QUÉ ESA NOCHE? (el cinturón: 2 de noviembre, el aniversario)
  {who:"tito",mood:"sweat",text:"...¡Un café no es un crimen, m'hijo! ¡Yo le llevo café a todos los cabros!"},
  {who:"fallas",mood:"serious",text:"Y la fiscalía no retira una acusación por un café, Su Señoría. La defensa probó que entró, y que pudo. No por qué."},
  {who:"fallas",mood:"glare",text:"Once mil noches. Sigo preguntando. ¿Por qué esa?"},
  {cmd:"present", who:"fallas", mood:"glare", tab:"pruebas", answer:"cinturon",
   text:"¿Por qué ese café, Valdivia? ¿Por qué esa noche y no otra? Pruébelo.",
   prompt:"Presenta la prueba que muestra qué significaba esa noche para Don Tito.",
   wrong:[{who:"fallas",mood:"disdain",text:"Eso ya lo vimos, Valdivia. Le pregunté por qué esa noche."},
          {who:"jueza",mood:"disappoint",damage:true,text:"Eso no responde por qué, abogado."},
          {who:"ines",mood:"sweat",text:"(¿Qué fecha era esa noche? ¿Pasó algo más en esa misma fecha, otro año?)"}],
   ok:[{who:"ines",bubble:"objecion",pose:"point",text:"¡Porque esa noche era un aniversario!"},
       {who:"ines",pose:"papel",show:"cinturon",text:"«El Badajo», campeón hasta el [r]2 de noviembre de 1999[/r]. La noche en que perdió el título."},
       {who:"ines",pose:"point",text:"El Toro murió el [r]2 de noviembre de 2030[/r]. Treinta y un años exactos."},
       {who:"tito",mood:"sweat",text:"¡E-eso es una casualidad, m'hijo! ¡El café se lo llevo a todos!"},
       {who:"chispita",pos:"estrado",mood:"down",wait:400,text:"...A todos en un vasito, Don Tito. En la tacita roja, solo al maestro."},
       {who:"chispita",pos:"estrado",mood:"down",text:"Siete años lo vi. Una vez al año, a principios de noviembre. Con la tacita, hasta el camarín grande."},
       {who:"tito",mood:"shock",anim:"hit",text:"¡Cabro...!"},
       {who:"ines",mood:"serious",text:"Usted declaró que esa noche [r]«ni habló con el Rubén»[/r]. Pero le llevó la tacita del año."},
       {who:"fallas",mood:"think",wait:500,text:"...El mismo día, treinta y un años después. Eso ya no es una coincidencia que la fiscalía pueda defender."}]},
  {who:"tito",mood:"sweat",wait:600,text:"...Usted no sabe nada de esa noche, m'hijo. Nada."},
  {who:"ines",mood:"down",wait:500,text:"Tiene razón. No sé lo que se dijeron. Pero sé lo que dicen las pruebas."},
  {who:"ines",mood:"down",text:"(Si me equivoco, le arruino lo que le queda a un viejo que me daba café con leche. Si me callo, se lo arruino al cabro.)"},
  {who:"ines",mood:"determined",text:"Su Señoría. Permítame reconstruir lo que pasó en el intermedio."},
  {who:"jueza",mood:"serious",text:"Adelante, abogado. Cada paso, con su prueba. Y lo que no tenga prueba, dígalo."},

  // ===== C-8 · LA RECONSTRUCCIÓN DE JUSTO (en blanco y negro sobre los dibujos que el prólogo escondió) =====
  // Sin hora exacta del golpe: la franja de la autopsia y lo que Don Tito mismo declaró.
  {who:"ines",pose:"papel",show:"fotochayo",text:"21:30. Usted toca la Clotilde con su martillo. En la mesa, el termo y [r]la taza roja[/r]."},
  {cmd:"cine", img:C1+"pasillo.jpg", gris:true, who:"ines", text:"22:00. Intermedio. Usted toma el termo y la taza y se va al fondo. Cinco minutos para cruzar, dijo usted."},
  {cmd:"cine", img:C1+"toro.jpg", gris:true, who:"ines", show:"escena", text:"Camarín principal. El Toro, en la banca. Una bota amarrada... y la otra, [r]no[/r]."},
  {cmd:"cine", img:C1+"cafe.jpg", gris:true, who:"ines", show:"cinturon", anims:CHORRO, text:"Usted le sirve café en la taza roja. El café del aniversario, según indica la fecha."},
  {cmd:"cine", img:C1+"cara1.jpg", gris:true, who:"ines", evHide:true,text:"Algo pasó en ese camarín. Algo que oyeron solo ustedes dos. Eso [r]no lo dice ninguna prueba[/r]."},
  {cmd:"cine", img:C1+"golpe.jpg", gris:true, who:"ines", show:"autopsia", pan:{ms:1400}, text:"Lo que sí dicen: entre las diez y las diez y cuarto. Él agachado, usted de pie. Un golpe en la nuca."},
  {cmd:"cine", img:C1+"golpe.jpg", gris:true, who:"ines", show:"martillo", pan:{desde:0,hasta:0}, text:"Cabeza redonda, cuatro centímetros. Su martillo. El que «nadie más toca»."},
  {cmd:"cine", img:null, who:"ines", sfx:"slam", flash:true, shake:2, text:"¡Tunc!"},
  {cmd:"cine", img:C1+"suelo.jpg", gris:true, who:"ines", anims:CHARCO, text:"La taza cae junto a la banca. El café se derrama. Usted no la recoge."},
  {who:"ines",pose:"papel",show:"plano",text:"Vuelve a su silla con el termo. El martillo, bajo el faldón, al lado de la caja de herramientas."},
  {who:"tito",mood:"cry",wait:300,text:"..."},
  {who:"ines",pose:"papel",text:"22:25. Chispita encuentra al Toro y levanta el cinturón. Eso fue lo que usted «vio». Lo mismo que vio el gimnasio."},
  {who:"ines",pose:"papel",show:"fotochayo",text:"22:31. Le piden la campana. El martillo está escondido. Toca con la llave. [r]¡CLANK![/r]"},
  {who:"ines",pos:"rayos",zoom:true,pose:"point",sfx:"drama",evHide:true,text:"¡Usted no oyó ese golpe desde la puerta, Don Tito![p=20] ¡[v=5][r]Usted lo dio[/r]!"},
  // Quiebre «La cuenta de tres» (hoja del dueño arte-original/tito-quiebre.png → q1…q16): retrocede como golpeado, toma su
  // vieja guardia, le tiemblan los puños, la rodilla le falla, y se rinde golpeando el estrado tres veces, cada vez más débil.
  {cmd:"breakdown", who:"tito", frames:["q1","q2","q3","q4","q5","q6","q7","q8","q9","q10","q11","q12","q13","q14","q15","q16"],
   dur:[260,320, 380,380, 260,300, 420,520, 380,500, 650,450, 750,450, 900,1300], tiembla:[4,5], cae:10, golpes:[6,12,14], keepMusic:true},

  // ===== C-9 · LO QUE SOLO ÉL SABÍA =====
  {who:"tito",mood:"vencido",wait:900,text:"..."},
  {who:"tito",mood:"vencido",wait:600,text:"...Se rio de la taza."},
  {who:"tito",mood:"vencido",text:"Treinta y un años llevándole un café. Para que supiera que no le guardaba rencor. Fue un accidente, creía yo."},
  {who:"tito",mood:"vencido",sfx:"drama",shake:true,text:"«Deje de traerme café, viejo. Ya está bueno. Esa noche [r]yo sabía dónde pisar[/r].»"},
  {who:"tito",mood:"vencido",wait:600,text:"No me acuerdo de sacar el martillo. Me acuerdo del ruido."},
  {who:"tito",mood:"vencido",text:"Después vi al cabro con el cinturón en las manos. Y pensé: nadie va a preguntar por el viejo de la campana."},
  {who:"tito",mood:"vencido",text:"No le pido que me entienda, Su Señoría. Le estoy contando lo que hice."},
  {who:null,text:"Don Tito se desabrocha el delantal. Lo dobla con cuidado y lo deja sobre el estrado."},
  {who:"chispita",pos:"estrado",mood:"down",text:"...Usted me enseñó a caer, Don Tito."},
  {who:"chispita",pos:"estrado",mood:"cry",text:"Y esa noche me dio café en la puerta, mientras me llevaban. Por algo que hizo usted."},
  {who:"tito",mood:"cry",text:"Perdóname, cabro. No tengo nada más que decirte. Solo eso."},
  {who:"fallas",mood:"derrota",wait:900,text:"Su Señoría. La fiscalía retira la acusación contra Cristóbal Leiva y solicita su absolución."},
  {who:"fallas",mood:"serious",text:"Y pide que se remitan los antecedentes del testigo al Ministerio Público. Con el ADN del martillo, cuando llegue."},
  {who:"jueza",mood:"serious",text:"Así se hará. Contra el acusado quedaban un cinturón que no es el arma y un testimonio que el testigo retiró."},
  {who:"jueza",mood:"serious",text:"Lo que hizo el señor Badajo lo decidirá otro juicio, con su propia prueba."},
  {who:"jueza",mood:"gavel",text:"Respecto de Cristóbal Leiva, este tribunal dicta veredicto [p=20][v=5][r]absolutorio[/r]."},
  {cmd:"gavel"},
  {cmd:"verdict", text:"NO CULPABLE", good:true},
  {cmd:"music", track:"victoria"},
  {who:"chispita",pos:"estrado",mood:"surprise",text:"¿Señora jueza? ¿Ahora sí puedo...?"},
  {who:"jueza",mood:"smile",text:"...Una vez."},
  {who:"chispita",pos:"estrado",pose:"rayo",confetti:true,text:"¡RAYO QUE NO AVISA!"},

  // ===== C-10 · SALA DE ESPERA, DESPUÉS DEL JUICIO (la música de victoria sigue hasta el final) =====
  {cmd:"location", text:"Lunes 11 de noviembre · 12:30\nTribunal\nSala de espera", pos:L},
  {who:"chispita",pos:L,mood:"happy",text:"¡Don Justo! ¡Le debo una! ¡Le debo veinte!"},
  {who:"ines",pos:L,mood:"sweat",text:"Me debes cero. Es mi pega. Y ya te dije: sin «don»."},
  {who:"chispita",pos:L,mood:"happy",text:"¡Venga a la próxima función! ¡En primera fila!"},
  {who:"ines",pos:L,mood:"smile",text:"Prefiero la fila tres."},
  {who:"chispita",pos:L,mood:"down",text:"¿Y quién va a tocar la Clotilde ahora?"},
  {who:"chispita",pos:L,text:"Voy a pedir tocarla yo, en las peleas que no me toquen. Alguien tiene que saber cómo suena."},
  {who:"chispita",pos:L,mood:"down",text:"Barbilla al pecho, espalda redonda... Eso también me lo enseñó él. Eso no se lo devuelvo."},
  {who:null,pos:L,text:"Chispita se despide con la mano y sale corriendo. A medio pasillo se da vuelta y vuelve a despedirse."},
  {who:"fallas",pos:L,mood:"serious",wait:500,text:"Valdivia."},
  {who:"fallas",pos:L,text:"El juicio del señor Badajo lo voy a pedir yo. Con el ADN y con la prueba completa."},
  {who:"fallas",pos:L,pose:"cuff",text:"Y la próxima vez que alguien me traiga una placa de bronce, la mido antes de abrir la boca."},
  {who:"fallas",pos:L,mood:"serious",text:"Doce años de fiscal, y hoy aprendí algo de alguien con once días. No se acostumbre."},
  {who:"fallas",pos:L,wait:400,sale:true,text:"..."},
  {who:"ines",pos:L,mood:"down",text:"(Esta mañana creía que mi pega era sacar al cabro. Y lo saqué. Pero para eso tuve que hundir a Don Tito.)"},
  {who:"ines",pos:L,mood:"down",text:"[v=5](Nadie me avisó que acercarse[p=15] iba a doler tanto.)"},
  {who:"chayo",pos:L,mood:"annoyed",text:"Mi editor otra vez. Ahora quiere la foto del juicio para la portada."},
  {who:"ines",pos:L,text:"¿Cuál le vas a mandar?"},
  {who:"chayo",pos:L,mood:"think",text:"La del campanero. La de las 21:30."},
  {who:"ines",pos:L,mood:"confused",text:"¿Esa? ¿Después de todo?"},
  {who:"chayo",pos:L,text:"Lo que hizo va en el texto. La foto es de lo que era antes. Las dos cosas son ciertas."},
  {who:null,pos:L,text:"Justo saca del bolsillo la entrada vieja. La mira un momento y la guarda al lado de la credencial."},
  {who:"chayo",pos:L,mood:"smug",sfx:"foto",text:"(¡Clic!) Y esta, para tu jefa. «Defensor público, primera absolución». Con fecha y hora."},
  {who:"ines",pos:L,mood:"shock",anim:"hit",text:"¡Chayo!"},
  {who:"chayo",pos:L,mood:"happy",text:"Me debes un almuerzo. El de hoy, no el de la apuesta."},
  {who:"ines",pos:L,mood:"sweat",text:"¿No que estábamos a mano?"},
  {who:"chayo",pos:L,mood:"smug",text:"Estábamos. Pero ganaste. Y el que gana, invita."},
  {who:null,pos:L,text:"FIN DEL CASO 1 — «Caída final»."},
  {cmd:"end"},
];

return {titulo:"Caída final", numero:1, guardado:11,
  intro:"Noche de lucha libre en un gimnasio de barrio. En el intermedio, la estrella de la liga aparece muerta. Y un novato con el cinturón en la mano.",
  FISCAL:"fallas", CHARS, EVIDENCE, EV0, EVIMG, EVX, PROFILES, WRONG, FISCAL_PRESS, CROSS, OBJ_REASONS, DIRECT, DIRECT_LINES, SCRIPT,
  BGLABELS:{}};
})());
