/* =====================================================================
   ACTA CERO — CASO 3: «EL ÚLTIMO ACTO»
   Versión 3 del dueño (10 de diciembre de 2026). Teatro «El Telón de Aquiles», Valparaíso. Obra: «Romío y Tuyeta».

   LA VERDAD (no se muestra en el juego):
   Hace dos meses, Fausto Galán (dueño del teatro, 1,88 m) empujó del andamio del balcón a Tomás Espina (22 años, hijo de
   Rosa), el Romío de los ensayos. Mintió: dijo que estaba en los camarines. Se quedó con el papel y borró del libreto el
   verso que Tomás había improvisado: «Por ti, Tuyeta, hasta la muerte es mía». La semana pasada se le escapó frente a
   Rosa: «Tu hijo se cayó solito, vieja. Yo lo vi desde arriba». Pío, en la concha, también lo oyó.
   La noche del estreno: 21:50 intermedio, Rosa reparte queque en la sala verde · 22:05 sale con un plato y el cuchillo
   · 22:07 apuñala a Fausto en su camarín y deja el plato · 22:10 por el foso lo mete en el sepulcro hueco (sobre el
   escotillón) con el cuchillo · 22:15 se pone el traje de ensayo de Tomás y la máscara · 22:20 último acto: danza muda;
   besa a Tuyeta en la frente y susurra el verso de Tomás · 22:41 la daga retráctil revienta su cápsula: la sangre falsa
   nueva (menta) mancha el traje de Tomás · 22:42 telón: cambia el cuerpo y baja por el escotillón · 22:45 el paramédico
   encuentra la sangre seca y ninguna sangre falsa · 23:00 el traje va al baúl de Rosa.
   Vueltas: (1) fin del Día 2: el Romío del último acto no era Fausto; (2) Día 4: Penna se burla de la mano y derrumba todo
   con la coartada del queque; (3) el hueco de cinco minutos; (4) ¿dónde quedó la sangre falsa? En el traje de Tomás.
   Regla: ninguna prueba nombra a la culpable; cada conclusión cruza al menos dos piezas.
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
  /* Solo se oyen en la cinemática de apertura (no tienen dibujo) */
  romio:   {name:"Romío",        skin:"#f0c8a8", hair:"#2a2420", suit:"#1f2a5a", accent:"#c8c8d8", style:"long",  voice:560, pos:"negro"},
  tuyeta:  {name:"Tuyeta",       skin:"#f4dcc8", hair:"#1a1418", suit:"#f4ecd8", accent:"#f4ecd8", style:"long",  voice:700, pos:"negro"},
  grito:   {name:"Público",      skin:"#f0c8a8", hair:"#2a2420", suit:"#3a3a3a", accent:"#c8c8c8", style:"slick", voice:880, pos:"negro"},
  guardia: {name:"Gendarme",     skin:"#d6a27a", hair:"#2a2420", suit:"#3a4a3a", accent:"#c8c8c8", style:"slick", voice:380, pos:"negro"},
};
/* Lugares sin fondo dibujado todavía: se ve un cartel provisorio con este nombre */
const BGLABELS = {oficina:"OFICINA DE JUSTO"};

const EVIDENCE = [
  {id:"credencial", icon:"🪪", name:"Credencial", desc:"Credencial de defensor penal público. Dos casos ganados.", read:"Mi tercer caso."},
];
const EVIMG = {credencial:"assets/pruebas/credencial.png", autopsia:"assets/pruebas/autopsia.png", paramedico:"assets/pruebas/paramedico.png",
  programa:"assets/pruebas/programa.png", daga:"assets/pruebas/daga.png", fotos:"assets/pruebas/fotos3.png", cuchillo:"assets/pruebas/cuchillo.png",
  cuaderno:"assets/pruebas/cuaderno.png", libreto:"assets/pruebas/libreto.png", traje:"assets/pruebas/traje.png"};
/* Las fichas dan datos, no conclusiones (pauta del dueño) */
const EVX = {
  autopsia:  {id:"autopsia", icon:"📄", name:"Informe de autopsia", tipo:"Documento", origen:"Carpeta de investigación",
              desc:"Fausto Galán. Herida de arma blanca en el pecho. Muerte entre las 21:50 y las 22:10."},
  paramedico:{id:"paramedico", icon:"🩺", name:"Informe del paramédico", tipo:"Documento", origen:"Carpeta de investigación",
              desc:"Llegada: 22:45. Sangre de la herida, seca. En el traje, solo sangre de la herida."},
  programa:  {id:"programa", icon:"🎭", name:"Programa de mano", tipo:"Impreso", origen:"Butaca de la platea",
              desc:"«Romío y Tuyeta». Intermedio: 21:50 a 22:10. Último acto: 22:20. Romío: Fausto Galán. Tuyeta: Estrella Fugaz. Nodriza: Rosa Espina."},
  daga:      {id:"daga", icon:"🗡️", name:"Daga de utilería", tipo:"Utilería", origen:"Escenario",
              desc:"Hoja retráctil. Cápsula de sangre falsa reventada. Olor a menta."},
  fotos:     {id:"fotos", icon:"📷", name:"Fotos de Chayo", tipo:"Fotografías", origen:"Cámara de Chayo, desde la platea",
              desc:"Primer acto: Romío levanta una copa con la derecha; el traje le queda justo. Último acto: Romío, con máscara, sostiene un frasco con la izquierda. El pantalón le arrastra. La manga izquierda tiene un zurcido."},
  cuchillo:  {id:"cuchillo", icon:"🔪", name:"Cuchillo", tipo:"Arma", origen:"Dentro del sepulcro de utilería",
              desc:"Cuchillo de cocina. Restos de manjar en la base de la hoja."},
  cuaderno:  {id:"cuaderno", icon:"📓", name:"Cuaderno del apuntador", tipo:"Cuaderno", origen:"Concha del apuntador · letra de Pío",
              desc:"Apuntes por función. Estreno, acto V: Tuyeta, 2 apuntes. Al margen, a lápiz: «Romío no dijo la línea final. Dijo otra: \"Por ti, Tuyeta, hasta la muerte es mía\"»."},
  libreto:   {id:"libreto", icon:"📒", name:"Libreto de ensayo", tipo:"Libreto", origen:"Archivo del director",
              desc:"Ensayos de septiembre. La escena final trae un verso que no está en el libreto del estreno: «Por ti, Tuyeta, hasta la muerte es mía». Contratapa, planilla de lecturas: Romío, T. Espina (casi todos los días); R. Espina (días 9 y 21); T. Bambalina (día 30)."},
  traje:     {id:"traje", icon:"🧥", name:"Traje de Romío (baúl)", tipo:"Vestuario", origen:"Baúl del camarín de Rosa Espina",
              desc:"Jubón azul de Romío, de talla más chica que el de Fausto. Manga izquierda zurcida. Mancha roja en el pecho, con olor a menta."},
};
const PROFILES = [
  {id:"ines",    who:"ines",    name:"Justo Valdivia",  desc:"Defensor penal público. Su tercer caso."},
  {id:"chayo",   who:"chayo",   name:"Rosario «Chayo» Catalán", desc:"Fotógrafa. Estaba en la platea la noche del estreno, con su cámara."},
  {id:"estrella",who:"estrella",name:"Estrella Fugaz",  desc:"Nombre artístico. 24 años. Hace de Tuyeta. Habla de sí en tercera persona."},
  {id:"fausto",  icon:"🕯️",     name:"Fausto Galán",    desc:"La víctima. Actor de teleseries y dueño del teatro. Hacía de Romío. Mide 1,88 m."},
  {id:"eduardo", who:"eduardo", name:"Eduardo Estuardo",desc:"Investigador de la Brigada. A cargo del caso."},
  {id:"fiscal",  who:"fiscal",  name:"Máximo Penna",    desc:"Fiscal. Le ganó Justo una vez. No piensa dejar que pase de nuevo."},
  {id:"jueza",   who:"jueza",   name:"Prudencia Fallo", desc:"Jueza. Exige prueba para cada afirmación."},
  {id:"rosa",    who:"rosa",    name:"Rosa Espina",     desc:"Actriz, 70 años. Hace de la nodriza. Mide 1,68 m. Le dice «mijito» a todo el mundo. Reparte queque.", hidden:true},
  {id:"tomasE",  icon:"🖼️",     name:"El muchacho de la foto", desc:"Foto en el tablero de la entrada del teatro. Alguien le cambia las flores todos los días.", hidden:true},
  {id:"telmo",   who:"telmo",   name:"Telmo Bambalina", desc:"Director de la compañía. Mide 1,92 m. Habla en acotaciones. Anota todo en su «cuaderno de dirección».", hidden:true},
  {id:"atilio",  who:"atilio",  name:"Atilio Trezzo",   desc:"Utilero. Lo pesa todo. Estrenó una receta de sangre falsa esa noche.", hidden:true},
  {id:"pio",     who:"pio",     name:"Pío Susurro",     desc:"Apuntador. Mide 1,55 m. Solo susurra. Anota cada apunte en un cuaderno desde 1990.", hidden:true},
];

/* ---------- INVESTIGACIÓN (formato en js/investigacion.js) ---------- */
const INV = {
  /* ===================== DÍA 1 ===================== */
  dia1: {
    start:"locutorio", music:"investigacion", fecha:"13 de junio", hora:9*60, paso:25,
    done:{ev:["fotos","programa","paramedico","daga"], flags:["rosa_queque","habla_telmo","habla_estrella","habla_penna"]},
    hints:{
      fotos:"(Chayo estaba en la platea con su cámara. Tengo que verla.)",
      programa:"(En la platea quedaron cosas de anoche. Debería mirar las butacas.)",
      paramedico:"(La carpeta de investigación la tiene Estuardo, en el escenario.)",
      daga:"(La carpeta de investigación la tiene Estuardo, en el escenario.)",
      rosa_queque:"(La señora Rosa me invitó a la sala verde. Queda queque, dijo.)",
      habla_telmo:"(El director anda por la entrada atendiendo a la prensa. Debería hablar con él.)",
      habla_estrella:"(Estrella todavía no me cuenta qué pasó en el último acto.)",
      habla_penna:"(Penna está en la comisaría. Debería escuchar lo que tiene.)"},
    end:[{cmd:"negro", ms:900, pos:"negro"},
         {who:"ines",pos:"negro",mood:"think",text:"(Trescientos testigos vieron a Tuyeta clavar la daga.)"},
         {who:"ines",pos:"negro",mood:"think",text:"(Pero Estrella dice que sintió «algo raro». Y una daga de utilería no mata a nadie.)"},
         {who:"ines",pos:"negro",mood:"serious",text:"(Mañana es el juicio.)"}],
    places:{
      hall:{name:"Teatro El Telón de Aquiles — entrada", req:{flags:["habla_estrella"]}, moves:["platea","locutorio"],
        people:[{who:"rosa", req:{not:["rosa_sala"]},
                 hello:[{who:"rosa",name:"???",text:"..."},
                        {who:null,text:"(Una señora de cofia blanca le cambia el agua a un florero, frente al tablero de avisos.)"},
                        {who:"rosa",name:"???",mood:"smile",text:"Mi niño."},
                        {who:"ines",mood:"think",text:"(No dijo nada más. Ni me miró.)"}]},
                {who:"telmo", req:{flags:["rosa_sala"]},
                 hello:[{who:"telmo",name:"???",mood:"drama",text:"[Entra el director. Se lleva la mano al pecho.]"},
                        {who:"telmo",mood:"solemn",meet:"telmo",text:"Telmo Bambalina, director. [Pausa larga] Ya no hay más entrevistas."},
                        {who:"ines",mood:"sweat",text:"No soy periodista. Soy el abogado de Estrella Fugaz."},
                        {who:"telmo",mood:"drama",text:"[Se ilumina] ¡Ah! El abogado de mi Tuyeta. Pase, pase."}],
                 back:[{who:"telmo",mood:"solemn",text:"[Vuelve el abogado. El director suspira.]"}]}],
        enter:[{who:"chayo",voz:true,text:"Yo me adelanto a la platea, Justo. Ahí dejé mis cosas anoche."},
               {who:"ines",mood:"think",text:"(Un teatro antiguo de Valparaíso. Alfombra roja, taquilla de madera, olor a encierro.)"}],
        examine:[
          {id:"tablero", t:"El tablero", area:[96,30,72,80], lines:[
            {who:"ines",mood:"think",text:"(Avisos del elenco. Horarios de ensayo. Y en el centro, la foto de un muchacho sonriente.)"},
            {who:"ines",mood:"think",meet:"tomasE",flag:"vio_foto",text:"(Debajo, un ramo de flores frescas. Alguien las cambia todos los días.)"}]},
          {id:"taquilla", t:"La taquilla", area:[0,40,70,110], lines:[
            {who:"ines",mood:"think",text:"(Un letrero escrito a mano: «Funciones suspendidas hasta nuevo aviso».)"}]},
          {id:"alfombra", t:"La alfombra", area:[70,140,120,52], lines:[
            {who:"ines",mood:"think",text:"(Gastada en el centro. Cien años de gente entrando a ver morir a Romío.)"}]},
        ],
        talk:[
          {id:"r_quien", who:"rosa", t:"¿Quién es usted?", lines:[
            {who:"rosa",mood:"smile",meet:"rosa",text:"Rosa Espina, mijito. La nodriza. La que cuida a Tuyeta en la obra."},
            {who:"rosa",mood:"smile",text:"Y fuera de la obra también. A Estrella le coso los vestidos desde que llegó."},
            {who:"ines",text:"Soy el abogado de Estrella. Justo Valdivia."},
            {who:"rosa",mood:"laugh",flag:"r_quien",text:"¿Abogado? ¡Tan jovencito! Coma algo, mijito, está muy flaco."}]},
          {id:"r_foto", who:"rosa", t:"La foto", req:{flags:["vio_foto"]}, lines:[
            {who:"rosa",mood:"down",wait:400,text:"..."},
            {who:"rosa",mood:"smile",text:"Mi niño."},
            {who:"ines",mood:"think",text:"(Lo mismo de antes. Y otra vez nada más.)"}]},
          {id:"r_noche", who:"rosa", t:"La noche del estreno", req:{flags:["r_quien"]}, lines:[
            {who:"rosa",mood:"down",text:"Ay, mijito. Qué noche. Pobre Estrella."},
            {who:"rosa",mood:"smile",text:"Yo hice queque con manjar para todo el elenco. Quedó un poco, en la sala verde."},
            {who:"rosa",mood:"smile",flag:"rosa_sala",text:"Vaya después. Le guardo un pedazo. Ahora voy a ver si queda agua caliente."},
            {who:null,sale:true,text:"(Se fue por el pasillo, con el florero vacío.)"}]},
          {id:"t_obra", who:"telmo", t:"La obra", lines:[
            {who:"telmo",mood:"drama",text:"«Romío y Tuyeta». Un amor imposible entre los Montoya y los Capuchino de Valparaíso."},
            {who:"telmo",mood:"solemn",text:"Por tradición de la compañía, a Tuyeta la hace un hombre. Y el público jamás se entera."},
            {who:"telmo",mood:"drama",flag:"t_obra",text:"[Brazo al cielo] Y Estrella es la mejor Tuyeta que ha tenido este teatro."}]},
          {id:"t_fausto", who:"telmo", t:"Fausto Galán", req:{flags:["t_obra"]}, lines:[
            {who:"telmo",mood:"solemn",text:"[Elige las palabras] Un actor de televisión. Y dueño del teatro."},
            {who:"telmo",mood:"angry",text:"[Se da vuelta] Le pagaba el sueldo a todos. Así que hacía de Romío. Así de simple."},
            {who:"ines",mood:"think",text:"(No dijo «buen actor». Ni «buena persona».)"}]},
          {id:"t_noche", who:"telmo", t:"Esa noche", req:{flags:["t_obra"]}, lines:[
            {who:"telmo",mood:"read",text:"[Abre un cuaderno gastado] Yo anoto todo lo que pasa en mis funciones. Todo."},
            {who:"telmo",mood:"read",text:"[Lee] «Último acto: impecable. Telón. Silencio. Aplausos. El público aún no sabe.»"},
            {who:"telmo",mood:"shame",text:"[Se tapa la cara con la bufanda] Mi estreno. Mi obra. Y en el piso, un muerto de verdad."},
            {who:"ines",mood:"think",flag:"habla_telmo",text:"(Su «cuaderno de dirección». Anota todo, dice.)"}]},
        ],
        present:{
          rosa:{default:[{who:"rosa",mood:"smile",text:"Ay, mijito, yo de esas cosas no entiendo. ¿Le traigo un tecito?"}]},
          telmo:{fotos:[{who:"telmo",mood:"drama",text:"[Mira las fotos] La luz azul... la niebla... [Suspira] Es hermoso."}],
                 default:[{who:"telmo",mood:"disdain",text:"[El director mira el objeto sin interés.]"}]}}},

      platea:{name:"Platea", req:{flags:["r_quien"]}, moves:["hall","escenario"],
        people:[{who:"chayo",
           hello:[{who:"chayo",mood:"worried",text:"Aquí me senté anoche. Fila doce."},
                  {who:"chayo",mood:"down",text:"Vine a sacar fotos del estreno. Para el diario de la universidad. Y mira lo que saqué."}],
           back:[{who:"chayo",mood:"think",text:"Sigo aquí. No me puedo sacar esa escena de la cabeza."}]}],
        examine:[
          {id:"butaca", t:"La butaca", area:[56,146,40,36], lines:[
            {who:"ines",mood:"think",evidence:"programa",text:"(Un programa de mano olvidado en una butaca.)"},
            {who:"chayo",mood:"smug",text:"El intermedio, la hora del último acto, el reparto entero. Te lo regalo. Yo tengo diez."}]},
          {id:"telon", t:"El telón", area:[57,0,199,124], lines:[
            {who:"ines",mood:"think",text:"(Rojo, pesado, cerrado. Anoche cayó sobre un muerto.)"}]},
          {id:"palco", t:"Los palcos", area:[0,0,55,134], lines:[
            {who:"ines",mood:"think",text:"(Palcos dorados. Desde ahí arriba, con la niebla, solo se verían siluetas.)"}]},
        ],
        talk:[
          {id:"c_fotos", who:"chayo", t:"Tus fotos", lines:[
            {who:"chayo",mood:"think",text:"Saqué una en el primer acto y otra en el último. Con flash. Me retaron."},
            {who:"chayo",mood:"smug",evidence:"fotos",text:"Las imprimí anoche. Toma."},
            {who:"ines",mood:"think",text:"(En la segunda, Romío lleva una máscara blanca. Entre la niebla casi no se ve nada más.)"},
            {who:"chayo",mood:"annoyed",text:"El acomodador me quiso quitar la cámara. Le dije que era periodismo. Mentí a medias."}]},
          {id:"c_escena", who:"chayo", t:"El último acto", lines:[
            {who:"chayo",mood:"think",text:"Niebla, una luz azul. Tuyeta dormida sobre un sepulcro. Romío bailaba alrededor, en silencio."},
            {who:"chayo",mood:"think",text:"Se arrodilló junto a ella. Le susurró algo. No se entendió."},
            {who:"chayo",mood:"down",text:"Tuyeta despertó y le clavó la daga. Telón. Aplausos. Y cuando subió el telón..."},
            {who:"chayo",mood:"down",flag:"c_escena",text:"Romío no se levantó. Alguien gritó. Y ahí se acabó la obra."}]},
          {id:"c_estrella", who:"chayo", t:"Estrella Fugaz", req:{flags:["c_escena"]}, lines:[
            {who:"chayo",mood:"worried",text:"Lo vi salir esposado por la entrada de artistas. Todavía con el vestido de Tuyeta."},
            {who:"chayo",mood:"serious",text:"Justo, ese cabro no mató a nadie. Lo vi en la cara. Defiéndelo."},
            {who:"chayo",mood:"annoyed",text:"Y no me mires así. Con el vestido y la peluca, cualquiera se equivoca."},
            {who:"ines",mood:"serious",text:"(Primero, la escena del crimen. El escenario.)"}]},
        ],
        present:{chayo:{
          fotos:[{who:"chayo",mood:"smug",text:"Mis obras maestras. Bueno. Mis obras regulares. Había mucha niebla."}],
          default:[{who:"chayo",mood:"think",text:"¿Y eso? No me dice nada, Justo."}]}}},

      escenario:{name:"Escenario", req:{flags:["c_escena"], ev:["fotos"]}, moves:["platea","salaverde"],
        people:[{who:"eduardo", req:{not:["edu_fue"]},
                 back:[{who:"eduardo",mood:"sweat",text:"¿Otra vez, Valdivia? Mire, pero no toque. Y no pise la niebla. Bueno, ya no hay."}]},
                {who:"atilio", req:{flags:["edu_fue"]},
                 hello:[{who:"atilio",name:"???",mood:"think",text:"Trescientos cuarenta gramos. Ni uno más."},
                        {who:"atilio",mood:"proud",meet:"atilio",text:"Atilio Trezzo, utilero. Estaba pesando la copa del primer acto. Nunca se sabe."}],
                 back:[{who:"atilio",mood:"think",text:"Abogado. ¿Me trae algo para pesar?"}]}],
        enter:[{who:"eduardo",name:"???",mood:"serious",text:"¡Alto! Escena del crimen. No pasa n..."},
               {who:"eduardo",mood:"shock",text:"¡Valdivia! ¡El de la lucha libre y el de Cerro Concepción!"},
               {who:"eduardo",mood:"smile",text:"Edu Estuardo. Me tocó otra vez. Parece que usted y yo estamos destinados."},
               {who:"ines",mood:"sweat",text:"(Ojalá no.)"}],
        examine:[
          {id:"sepulcro", t:"El sepulcro", area:[88,90,84,60], lines:[
            {who:"ines",mood:"think",text:"(Un sepulcro de piedra de utilería, enorme. Ahí dormía Tuyeta en el último acto.)"},
            {who:"ines",mood:"think",text:"(Flores marchitas, velas. Y una cinta policial alrededor.)"}]},
          {id:"concha", t:"La concha", area:[112,160,40,32], lines:[
            {who:"ines",mood:"think",text:"(Una concha de apuntador, al borde del escenario. Adentro hay un cojín gastado y nadie.)"}]},
          {id:"luces", t:"La luz azul", area:[90,0,80,50], lines:[
            {who:"ines",mood:"think",text:"(Un solo foco azul, colgado sobre el sepulcro. Con la niebla, debía verse como un sueño.)"}]},
        ],
        talk:[
          {id:"e_carpeta", who:"eduardo", t:"La carpeta de investigación", lines:[
            {who:"eduardo",mood:"write",text:"Fausto Galán, 38 años. Herida de arma blanca en el pecho. Lo encontraron aquí, junto al sepulcro."},
            {who:"eduardo",mood:"sweat",text:"La autopsia todavía no llega. Los forenses andan con pega atrasada."},
            {who:"eduardo",evidence:"paramedico",text:"El informe del paramédico de turno. Llegó a las 22:45."},
            {who:"eduardo",evidence:"daga",text:"Y la daga de utilería. La que usó el acusado."},
            {who:"eduardo",mood:"sweat",text:"Huela, huela. Huele a menta. No me pregunte por qué."},
            {who:"eduardo",mood:"sweat",flag:"edu_fue",text:"Ah, y el utilero quería hablar con usted. Yo me voy al juzgado. ¡Suerte, Valdivia!"}]},
          {id:"a_daga", who:"atilio", t:"La daga", lines:[
            {who:"atilio",mood:"smell",text:"¿Siente? Menta. Mi receta nueva. La estrené anoche."},
            {who:"atilio",mood:"proud",text:"La sangre falsa de antes olía a jarabe. El elenco vomitaba. Ahora, frescura."},
            {who:"atilio",mood:"think",text:"La hoja se esconde en el mango y la cápsula revienta. Funcionó perfecto. Como siempre."},
            {who:"ines",mood:"think",flag:"a_daga",text:"(Si la cápsula reventó, la sangre falsa tuvo que caer en algún lado.)"}]},
          {id:"a_sepulcro", who:"atilio", t:"El sepulcro", req:{flags:["a_daga"]}, lines:[
            {who:"atilio",mood:"proud",text:"Utilería de una obra antigua. Ochenta y dos kilos. Lo pesé con una balanza de feria."},
            {who:"atilio",mood:"angry",text:"Los carabineros no me dejan tocarlo. ¡A mí! Que lo conozco por dentro."},
            {who:"ines",mood:"think",text:"(¿Por dentro?)"}]},
        ],
        present:{
          eduardo:{default:[{who:"eduardo",text:"No me muestre cosas, Valdivia. Yo trabajo para la fiscalía. Más o menos."}]},
          atilio:{daga:[{who:"atilio",mood:"smell",text:"Mi niña. Revienta la cápsula, se esconde la hoja. Ni un rasguño. Huela."}],
                  default:[{who:"atilio",mood:"think",text:"Mmm. Eso no lo pesé. Déjeme ver... no. No es mío."}]}}},

      salaverde:{name:"Sala verde", req:{flags:["edu_fue"]}, moves:["escenario","locutorio"],
        people:[{who:"rosa",
           hello:[{who:"rosa",mood:"smile",text:"¡Mijito! Llegó justo. Siéntese."},
                  {who:null,text:"(Toma el cuchillo con la mano izquierda y corta un trozo de queque con manjar.)"},
                  {who:"rosa",mood:"queque",flag:"rosa_queque",text:"Coma, coma. Que ese fiscal de bigote no lo agarre con la guatita vacía."},
                  {who:"ines",mood:"think",text:"(Corta con la izquierda. Y el queque está buenísimo.)"}],
           back:[{who:"rosa",mood:"queque",text:"¿Otro pedacito, mijito?"}]}],
        examine:[
          {id:"mesa", t:"La mesa", area:[70,110,120,50], lines:[
            {who:"ines",mood:"think",text:"(Restos de queque con manjar, tazas, servilletas. El intermedio quedó congelado aquí.)"}]},
          {id:"reloj", t:"El reloj", area:[110,10,40,40], lines:[
            {who:"ines",mood:"think",text:"(Un reloj de pared. Anda dos minutos adelantado, como todos los relojes de teatro.)"}]},
          {id:"afiches", t:"Los afiches", area:[0,20,70,90], lines:[
            {who:"ines",mood:"think",text:"(Obras viejas de la compañía. En una, «Hamlet», el sepulcro de anoche sale en la foto.)"}]},
        ],
        talk:[
          {id:"r_estrella", who:"rosa", t:"Estrella", lines:[
            {who:"rosa",mood:"sly",text:"Mi niña. Bueno, mi niño. Usted me entiende."},
            {who:"rosa",mood:"smile",text:"Le coso los vestidos. Y antes de cada función le doy un beso en la frente. Para la suerte."},
            {who:"rosa",mood:"down",text:"Anoche la suerte no alcanzó."}]},
          {id:"r_fausto", who:"rosa", t:"Fausto Galán", lines:[
            {who:"rosa",mood:"smile",text:"Ay, mijito. Era como era. Encantador con el público."},
            {who:"rosa",mood:"down",text:"Y con nosotros... bueno. A Estrella le decía «Tuyeta con nuez». Delante de todos."},
            {who:"ines",mood:"think",text:"(Lo dijo sin dejar de sonreír.)"}]},
          {id:"r_intermedio", who:"rosa", t:"El intermedio", lines:[
            {who:"rosa",mood:"smile",text:"Repartí el queque aquí, a todo el elenco. Media hora de risas."},
            {who:"rosa",mood:"smile",text:"Después me fui a mi camarín. La nodriza muere en el cuarto acto; en el último no salgo."},
            {who:"ines",mood:"think",text:"(La nodriza no sale en el final.)"}]},
        ],
        present:{rosa:{
          fotos:[{who:"rosa",mood:"smile",text:"¡Ay, qué lindas! Pero con tanta niebla no se ve nada, mijito."}],
          daga:[{who:"rosa",mood:"down",text:"Guarde eso, mijito. Esas cosas no se le muestran a una vieja."}],
          default:[{who:"rosa",mood:"queque",text:"Yo de esas cosas no entiendo, mijito. Coma."}]}}},

      locutorio:{name:"Centro de detención — locutorio", music:"detencion", moves:["hall","comisaria"],
        enter:[{who:"chayo",voz:true,mood:"worried",text:"Gracias por venir tan temprano, Justo. No pegué un ojo en toda la noche."},
               {who:"chayo",voz:true,mood:"down",text:"Anoche estaba en el teatro. Vi morir a un actor en pleno escenario. Frente a trescientas personas."},
               {who:"chayo",voz:true,mood:"worried",text:"Y se llevaron detenida a Estrella. La entrevisté en el intermedio... Justo, no es una asesina."},
               {who:"ines",mood:"serious",text:"(Un muerto con trescientos testigos. Y mi cliente es el que tenía la daga.)"}],
        people:[{who:"estrella",
           hello:[{who:"estrella",mood:"down",text:"..."},
                  {who:"estrella",mood:"surprise",text:"¿La chica del flash? ¿Qué hace aquí?"},
                  {who:"chayo",voz:true,mood:"worried",text:"Le traje un abogado. El mejor que conozco. Bueno... el único."},
                  {who:"ines",text:"Justo Valdivia. Vengo a defenderla."},
                  {who:"estrella",mood:"down",meet:"estrella",text:"Estrella mató a alguien, abogado."},
                  {who:"estrella",mood:"cry",text:"La daga falló. Estrella lo sintió entrar. Estrella lo mató."}],
           back:[{who:"estrella",mood:"down",text:"Volvió. Estrella pensó que no volvería."}]}],
        talk:[
          {id:"s_quien", who:"estrella", t:"¿Quién es usted?", lines:[
            {who:"estrella",mood:"diva",text:"Estrella Fugaz. Nombre artístico. El verdadero... es de pueblo. No importa."},
            {who:"estrella",mood:"down",text:"Estrella llegó a Valparaíso a los dieciocho. Con una maleta y un abanico."},
            {who:"ines",mood:"think",flag:"s_quien",text:"(Habla de sí en tercera persona. Y hoy le tiembla la voz.)"}]},
          {id:"s_noche", who:"estrella", t:"El último acto", req:{flags:["s_fausto"]}, lines:[
            {who:"estrella",mood:"think",text:"Tuyeta duerme sobre el sepulcro. Estrella tiene los ojos cerrados toda la escena."},
            {who:"estrella",mood:"think",text:"Romío baila. No se ve nada; solo se oye la música y la niebla."},
            {who:"estrella",mood:"sweat",text:"Al final, Tuyeta despierta y clava la daga. Estrella lo ha hecho cien veces."},
            {who:"estrella",mood:"fear",flag:"habla_estrella",text:"Pero anoche Romío no se levantó. Y Estrella... Estrella sintió algo raro. Nervios, nada más."},
            {who:"chayo",voz:true,mood:"serious",text:"Justo, vamos al teatro. Te muestro dónde pasó todo."},
            {who:"ines",mood:"serious",text:"(Primero, el lugar. Después, la comisaría: Penna ya debe tener su versión.)"}]},
          {id:"s_fausto", who:"estrella", t:"Fausto Galán", req:{flags:["s_quien"]}, lines:[
            {who:"estrella",mood:"angry",text:"«Tuyeta con nuez». Así le decía a Estrella. Todos los días. Delante de todos."},
            {who:"chayo",voz:true,mood:"think",text:"¿Con nuez? ¿Qué nuez?"},
            {who:"estrella",mood:"down",wait:500,text:"..."},
            {who:"estrella",mood:"diva",text:"Esta, cariño. [p]La del cuello. [p]La nuez de Adán."},
            {who:"chayo",voz:true,mood:"surprise",sfx:"badum",shake:1,text:"¡¿Q-qué?! ¡¿Eres... hombre?!"},
            {who:"chayo",voz:true,mood:"surprise",text:"¡Te entrevisté! ¡Te dije «señorita» como cinco veces!"},
            {who:"estrella",mood:"wink",text:"Y Estrella no te corrigió ninguna. Es el secreto de la compañía. El público nunca lo sabe."},
            {who:"estrella",mood:"down",text:"Fausto sí lo sabía. Y lo gritaba en los ensayos. Para que doliera."},
            {who:"ines",mood:"sweat",desc:["estrella","El acusado. Actor, 24 años. Hace de Tuyeta; en la compañía lo saben, el público no. Habla de sí mismo en tercera persona."],text:"(Defenderlo, entonces. Anotado.)"},
            {who:"estrella",mood:"down",flag:"s_fausto",text:"Pero Estrella no lo odiaba tanto. No para... esto."}]},
          {id:"s_tomas", who:"estrella", t:"El muchacho de la foto", req:{flags:["vio_foto","s_quien"]}, lines:[
            {who:"estrella",mood:"down",wait:500,text:"..."},
            {who:"estrella",mood:"cry",text:"Tomás. Era el Romío de los ensayos. El mejor amigo de Estrella."},
            {who:"estrella",mood:"down",text:"Se cayó del andamio del balcón, hace dos meses. Ahí Fausto se quedó con el papel."},
            {who:"ines",mood:"down",desc:["tomasE","Tomás. Era el Romío de los ensayos y el mejor amigo de Estrella. Murió al caer del andamio del balcón, hace dos meses."],text:"(Un muchacho que se cayó. Y un papel que cambió de dueño.)"}]},
        ],
        present:{estrella:{
          daga:[{who:"estrella",mood:"fear",text:"¡Aleje eso! Estrella no quiere verla nunca más."}],
          fotos:[{who:"estrella",mood:"think",text:"Estrella nunca se ve desde afuera. Qué triste se ve la escena."}],
          default:[{who:"estrella",mood:"down",text:"Estrella no sabe nada de eso, abogado."}]}}},

      comisaria:{name:"Comisaría", req:{flags:["habla_estrella"]}, moves:["locutorio"],
        people:[{who:"fiscal",
           hello:[{who:"fiscal",pose:"cafe",text:"Valdivia. Lo esperaba. *sorbo*"},
                  {who:"fiscal",mood:"smug",text:"Esta vez, nada de casonas con pasillos oscuros. Esta vez tengo trescientos testigos."}],
           back:[{who:"fiscal",pose:"cafe",text:"¿Todavía aquí? Vaya a dormir, Valdivia. Mañana lo necesito despierto. *sorbo*"}]}],
        talk:[
          {id:"p_caso", who:"fiscal", t:"El caso", lines:[
            {who:"fiscal",pose:"point",text:"Trescientas personas vieron a Tuyeta clavarle una daga a Romío. Romío no se levantó."},
            {who:"fiscal",pose:"bigote",text:"Trescientos testigos, Valdivia. ¿Cuántos tiene usted?"},
            {who:"ines",mood:"serious",text:"La daga era de utilería. Una hoja que se esconde en el mango."},
            {who:"fiscal",pose:"cafe",flag:"habla_penna",text:"Y aun así, Romío no se levantó. Mañana le explico por qué. *sorbo*"},
            {who:"fiscal",mood:"smug",text:"¿La autopsia? Atrasada. No la necesito: la hora la vieron trescientas personas."},
            {who:"ines",mood:"sweat",text:"(Está demasiado tranquilo. Ya tiene su versión armada.)"}]},
        ],
        present:{fiscal:{default:[{who:"fiscal",pose:"cafe",text:"Guárdelo para mañana, Valdivia. Me gusta ganar con público."}]}}},
    }},

  /* ===================== DÍA 3 ===================== */
  dia3: {
    start:"escenario", music:"investigacion", fecha:"15 de junio", hora:9*60+50, paso:25,
    done:{ev:["cuaderno","libreto"], flags:["vio_plato","vio_baul","beso_recuerdo"]},
    hints:{
      cuaderno:"(El apuntador estaba en la concha durante toda la función. Tiene que haber oído algo.)",
      libreto:"(Telmo guarda todo en su archivo. ¿Habrá algo de los ensayos?)",
      vio_plato:"(El camarín de Fausto. Ahí murió, si la autopsia tiene razón.)",
      vio_baul:"(La señora Rosa me invitó a su camarín. Debería pasar.)",
      beso_recuerdo:"(Estrella dijo que sintió «algo raro». Tengo que preguntarle qué.)"},
    end:[{cmd:"negro", ms:900, pos:"negro"},
         {who:"ines",pos:"negro",mood:"think",text:"(Un verso borrado. Un plato intacto. Un baúl que huele a menta.)"},
         {who:"ines",pos:"negro",mood:"down",text:"(Y una señora que se ríe mientras cose.)"},
         {who:"ines",pos:"negro",mood:"serious",text:"(Mañana termina la obra.)"}],
    places:{
      escenario:{name:"Escenario", moves:["concha","archivo","foso"],
        enter:[{who:"ines",mood:"think",text:"(Sin niebla y sin luz azul, el escenario es solo un piso de tablas viejas.)"}],
        examine:[
          {id:"sepulcro3", t:"El sepulcro", area:[88,90,84,60], lines:[
            {who:"ines",mood:"think",text:"(Ahora sé que está hueco. Por dentro, alguien podría acostarse.)"},
            {who:"ines",mood:"think",text:"(Y debajo, el escotillón. Una trampa que baja al foso.)"}]},
          {id:"concha3", t:"La concha", area:[112,160,40,32], lines:[
            {who:"ines",mood:"think",flag:"vio_concha",text:"(Hoy hay luz adentro. Alguien está en la concha.)"}]},
        ]},
      concha:{name:"Concha del apuntador", moves:["escenario"],
        people:[{who:"pio",
           hello:[{who:"pio",name:"???",mood:"whisper",text:"(Susurra) ...¿Sí?"},
                  {who:"ines",text:"Buenos días. Soy el abogado de Estrella Fugaz."},
                  {who:"pio",mood:"shy",meet:"pio",text:"(Susurra) Pío Susurro. Apuntador. No hable tan fuerte, que hay eco."},
                  {who:"ines",mood:"sweat",text:"(No hay nadie más en el teatro.)"}],
           back:[{who:"pio",mood:"whisper",text:"(Susurra) Shh. Volvió."}]}],
        examine:[
          {id:"atril", t:"El atril", area:[90,90,80,50], lines:[
            {who:"ines",mood:"think",text:"(Un atril, una lámpara chica. Desde aquí se ven las tablas a la altura de los ojos.)"}]},
          {id:"abertura", t:"La abertura", area:[40,20,180,60], lines:[
            {who:"ines",mood:"think",text:"(Por la abertura se ve la base del sepulcro. A menos de dos metros.)"}]},
        ],
        talk:[
          {id:"pi_cuaderno", who:"pio", t:"Su trabajo", lines:[
            {who:"pio",mood:"write",text:"(Susurra) Le soplo el texto al que se le olvida. Y lo anoto. Todo."},
            {who:"pio",mood:"smile",evidence:"cuaderno",text:"(Susurra) Anoto todo desde 1990. Tome. Mi cuaderno de esta temporada."},
            {who:"ines",mood:"think",text:"(Rayitas a lápiz, función por función. Y algo escrito al margen, en el estreno.)"},
            {who:"pio",mood:"shy",flag:"pi_cuaderno",text:"(Susurra) Devuélvamelo después. Sin él no sé quién soy."}]},
          {id:"pi_estreno", who:"pio", t:"El estreno", req:{flags:["pi_cuaderno"]}, lines:[
            {who:"pio",mood:"whisper",text:"(Susurra) Desde aquí no se ve nada con la niebla. Pero se oye todo."},
            {who:"pio",mood:"down",text:"(Susurra) Romío pasó muy cerca. Me dio... no sé. Un escalofrío."}]},
          {id:"pi_tomas", who:"pio", t:"Tomás", req:{flags:["pi_cuaderno","vio_foto"]}, lines:[
            {who:"pio",mood:"sad",text:"(Susurra) El niño Tomás. Nunca necesitó un apunte. Ni uno."},
            {who:"pio",mood:"sad",text:"(Susurra) A veces cambiaba una línea. Le salían mejor que las del libreto."},
            {who:"ines",mood:"think",text:"(Pío aprieta el cuaderno contra el pecho.)"}]},
        ],
        present:{pio:{
          cuaderno:[{who:"pio",mood:"shy",text:"(Susurra) Mi cuaderno. Cuídemelo, por favor."}],
          default:[{who:"pio",mood:"fear",text:"(Susurra) No sé. No sé. No me pregunte a mí."}]}}},

      archivo:{name:"Archivo del director", req:{ev:["cuaderno"]}, moves:["escenario","camarinfausto"],
        people:[{who:"telmo",
           hello:[{who:"telmo",mood:"read",text:"[El director revisa cajas viejas. No levanta la vista.]"},
                  {who:"telmo",mood:"solemn",text:"Abogado. [Pausa] Aquí guardo cuarenta años de teatro."}],
           back:[{who:"telmo",mood:"solemn",text:"[Sale el polvo. Entra el abogado.]"}]}],
        examine:[
          {id:"mascaras", t:"Las máscaras", area:[160,20,90,70], lines:[
            {who:"ines",mood:"think",text:"(Máscaras colgadas. Una de duelo, blanca y lisa, igual a la de la foto de Chayo.)"},
            {who:"telmo",mood:"solemn",text:"La de repuesto. La otra la tiene la policía. Estaba junto al cuerpo."}]},
          {id:"cajon", t:"El cajón", area:[80,120,90,40], lines:[
            {who:"ines",mood:"think",flag:"vio_cajon",text:"(Un cajón con llave, entreabierto. Adentro, un libreto anillado.)"}]},
        ],
        talk:[
          {id:"t_libreto", who:"telmo", t:"El cajón con llave", req:{flags:["vio_cajon"]}, lines:[
            {who:"telmo",mood:"shame",text:"[Baja la voz] Los ensayos de septiembre. Antes del accidente."},
            {who:"telmo",mood:"solemn",evidence:"libreto",text:"[Se lo entrega con las dos manos] Llévelo. Ya no lo puedo leer."},
            {who:"ines",mood:"think",text:"(Una escena final distinta a la del programa. Y una planilla en la contratapa.)"},
            {who:"telmo",mood:"angry",flag:"t_libreto",text:"[Se da vuelta] Fausto borró ese verso antes del estreno. «Cursi», dijo."}]},
          {id:"t_mascara", who:"telmo", t:"La máscara", lines:[
            {who:"telmo",mood:"drama",text:"[Brazo al cielo] ¡La máscara de duelo! Fausto se negó en todos los ensayos."},
            {who:"telmo",mood:"proud",text:"Y en el estreno, por fin, la usó. Lo anoté. Fue lo último bueno que hizo."}]},
        ],
        present:{telmo:{
          cuaderno:[{who:"telmo",mood:"disdain",text:"[El director mira el cuaderno ajeno con celos.] Pío anota rayitas. Yo anoto arte."}],
          default:[{who:"telmo",mood:"read",text:"[Lo mira por encima de los anteojos. No dice nada.]"}]}}},

      camarinfausto:{name:"Camarín de Fausto Galán", req:{ev:["libreto"]}, moves:["archivo","camarinrosa"],
        enter:[{who:"ines",mood:"think",text:"(Espejo con ampolletas. Fotos de Fausto pegadas en el marco. Todas de Fausto.)"}],
        examine:[
          {id:"alfombra", t:"La alfombra", area:[10,141,246,51], lines:[
            {who:"ines",mood:"think",text:"(Recién lavada. Todavía está húmeda. Huele a cloro.)"},
            {who:"ines",mood:"think",flag:"vio_alfombra",text:"(¿Quién lava una alfombra la noche de un estreno?)"}]},
          {id:"plato", t:"El plato", area:[212,86,44,36], lines:[
            {who:"ines",mood:"think",text:"(Sobre la mesa, un plato con un trozo de queque con manjar. Sin tocar.)"},
            {who:"ines",mood:"think",flag:"vio_plato",text:"(Alguien le trajo queque a Fausto. Y él nunca alcanzó a comerlo.)"}]},
          {id:"espejo", t:"Las fotos del espejo", area:[68,14,130,62], lines:[
            {who:"ines",mood:"think",text:"(Fausto sonriendo. Fausto de traje. Fausto en la playa. Ni una sola foto del elenco.)"}]},
          {id:"perchero", t:"El perchero", area:[0,4,57,164], lines:[
            {who:"ines",mood:"think",text:"(Vacío. El traje de Romío lo tenía puesto él. Ahora lo tiene la policía.)"}]},
        ]},

      camarinrosa:{name:"Camarín de Rosa Espina", req:{flags:["vio_plato"]}, moves:["camarinfausto","locutorio"],
        people:[{who:"rosa",
           hello:[{who:"rosa",mood:"smile",text:"¡Mijito! Pase, pase. Estoy terminando un vestido para Estrella. Para cuando salga."},
                  {who:null,text:"(Cose con la izquierda, rápido, sin mirar la aguja.)"}],
           back:[{who:"rosa",mood:"smile",text:"Siéntese, mijito. Hay té."}]}],
        examine:[
          {id:"baul", t:"El baúl", area:[180,110,76,60], lines:[
            {who:"ines",mood:"think",text:"(Un baúl antiguo de madera, con candado. Huele a algo fresco. ¿Menta?)"},
            {who:"rosa",mood:"smile",flag:"vio_baul",text:"Ahí guardo cosas de mi niño, mijito. No se abre."},
            {who:"rosa",mood:"smile",text:"La única llave la llevo yo. Al cuello, con la medallita de la virgen. Nunca me la saco."},
            {who:"ines",mood:"think",text:"(Lo dijo sonriendo. Y siguió cosiendo.)"}]},
          {id:"foto", t:"El tocador", area:[90,40,60,60], lines:[
            {who:"ines",mood:"think",text:"(Una foto enmarcada, boca abajo.)"}]},
          {id:"maquina", t:"La máquina de coser", area:[20,90,80,60], lines:[
            {who:"ines",mood:"think",text:"(Un vestido de volantes a medio hacer. Del tamaño de Estrella.)"}]},
        ],
        talk:[
          {id:"r_cuento", who:"rosa", t:"Estrella", lines:[
            {who:"rosa",mood:"smile",text:"¿Le cuento algo? En su primera función, Estrella se cayó del escenario. ¡A la platea!"},
            {who:"rosa",mood:"smile",text:"Y siguió actuando desde la primera fila, sentado en la falda de un caballero."},
            {who:"rosa",mood:"smile",text:"El caballero le dio la réplica. ¡Y se sabía el texto! Era el abonado más viejo del teatro."},
            {who:"ines",mood:"smile",text:"Jajaja. ¿Y qué hizo Telmo?"},
            {who:"rosa",mood:"smile",text:"Lo anotó en su cuaderno. «[Imprevisto. Funciona. Repetir]»."},
            {who:"ines",mood:"think",text:"(Hace tiempo que no me reía así. Es la persona más cálida de este teatro.)"}]},
          {id:"r_nino", who:"rosa", t:"Su niño", req:{flags:["vio_baul"]}, lines:[
            {who:"rosa",mood:"down",wait:500,text:"..."},
            {who:"rosa",mood:"smile",text:"Hay cosas que una no cuenta, mijito. Ni a los abogados buenos mozos."},
            {who:"ines",mood:"think",text:"(Cortó el hilo con los dientes. Y se le cayó la aguja.)"}]},
        ],
        present:{rosa:{
          libreto:[{who:"rosa",mood:"down",text:"Los ensayos de septiembre... Guárdelo, mijito. Eso es de otro tiempo."}],
          cuaderno:[{who:"rosa",mood:"smile",text:"¡El cuaderno de Pío! Ese hombre anota hasta los estornudos."}],
          default:[{who:"rosa",mood:"smile",text:"Ay, mijito, yo de esas cosas no entiendo."}]}}},

      foso:{name:"Foso bajo el escenario", req:{flags:["vio_concha"]}, moves:["escenario"],
        examine:[
          {id:"escotillon", t:"El escotillón", area:[100,0,80,70], lines:[
            {who:"ines",mood:"think",text:"(La trampa abierta. Justo encima está el sepulcro hueco.)"},
            {who:"ines",mood:"think",text:"(Desde aquí abajo, alguien podría entrar al sepulcro sin que nadie lo viera.)"}]},
          {id:"escalera", t:"La escalera", area:[10,40,60,140], lines:[
            {who:"ines",mood:"think",text:"(Una escalera de mano. Al fondo, un pasillo que sale hacia los camarines.)"}]},
          {id:"polvo", t:"El piso", area:[80,140,120,52], lines:[
            {who:"ines",mood:"think",text:"(Polvo y aserrín. Y una marca larga, como de algo pesado que arrastraron.)"}]},
        ]},

      locutorio:{name:"Centro de detención — locutorio", req:{flags:["vio_baul"]}, music:"detencion", moves:["camarinrosa"],
        people:[{who:"estrella",
           hello:[{who:"estrella",mood:"down",text:"Abogado. Estrella no durmió. Cada vez que cierra los ojos, sube el telón."}],
           back:[{who:"estrella",mood:"down",text:"Estrella sigue aquí. ¿Adónde iría?"}]}],
        talk:[
          {id:"s_raro", who:"estrella", t:"«Algo raro»", lines:[
            {who:"estrella",mood:"think",text:"Estrella dijo que sintió algo raro. Es... una tontera."},
            {who:"estrella",pose:"beso",text:"Romío me besó en la frente."},
            {who:"estrella",mood:"cry",text:"Fausto nunca me besaba. Telmo marcó un beso en la mano. Uno solo. Y Fausto ni eso."},
            {who:"estrella",mood:"cry",flag:"beso_recuerdo",text:"Estrella pensó que... que era el fantasma de Tomás."},
            {who:"ines",mood:"down",text:"(Un beso en la frente.)"}]},
        ],
        present:{estrella:{
          libreto:[{who:"estrella",mood:"cry",text:"Los ensayos con Tomás... Ese verso lo inventó él. A Estrella le daba risa. Y frío."}],
          default:[{who:"estrella",mood:"down",text:"Estrella no sabe nada de eso, abogado."}]}}},
    }},
};

/* ---------- CONTRAINTERROGATORIOS ---------- */
const CROSS = {
  /* ===== Día 2 ===== */
  e1: {who:"eduardo", title:"La muerte de Romío", music:"interrogatorio",
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) Justo. El paramédico llegó cuatro minutos después. ¿Qué anotó de la herida?"}],
    statements:[
      {id:"a", text:"22:20. Empieza el último acto. Tuyeta duerme sobre el sepulcro y Romío baila a su alrededor.",
       press:[{who:"ines",text:"¿Usted estaba en la función?"},{who:"eduardo",mood:"write",text:"No. Pero tengo trescientos testigos y un programa de mano. Me basta."}]},
      {id:"b", text:"22:41. Tuyeta despierta y le clava la daga en el pecho. Cae el telón.",
       press:[{who:"ines",text:"Una daga de utilería. La hoja se esconde."},{who:"eduardo",mood:"sweat",text:"Esa sí. Pero la herida es de verdad. Así que hubo otra arma: el cuchillo."}]},
      {id:"c", text:"Al subir el telón, Romío no se levantó. Tenía una herida real en el pecho.",
       press:[{who:"ines",text:"¿Quién lo examinó?"},{who:"eduardo",text:"El paramédico de turno. Llegó a las 22:45. Cuatro minutos después."}]},
      {id:"d", text:"Fausto Galán murió a las 22:41. Recién apuñalado, frente a trescientas personas.", contra:"paramedico",
       press:[{who:"ines",text:"¿«Recién»?"},{who:"eduardo",mood:"sweat",text:"Recién, pues. Cayó el telón y no se paró más. ¿Qué más recién que eso?"}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¿«Recién apuñalado»? ¡Imposible!"},
        {who:"ines",pose:"papel",show:"paramedico",text:"El paramédico llegó a las 22:45. Y anotó: sangre de la herida, [r]seca[/r]."},
        {who:"ines",pose:"point",text:"Una herida en el pecho no se seca en cuatro minutos. ¡Esa herida era mucho más vieja!"},
        {who:"eduardo",mood:"shock",anim:"hit",text:"¡¿S-seca?!"},
        {who:"fiscal",pos:"fiscalia",mood:"shock",text:"¡...!"},
        {who:"fiscal",pose:"cafe",wait:400,text:"...*sorbo* Muy bien. Supongamos que la herida es vieja."},
        {who:"fiscal",pose:"point",text:"Entonces explíqueme esto: a las 22:20, Romío salió a escena. Y bailó veinte minutos."},
        {who:"fiscal",pose:"alto",anim:"slam",text:"¿Con el pecho abierto? ¿Trescientas personas aplaudieron a un muerto que bailaba?"},
        {who:"ines",pos:"defensa",mood:"sweat",anim:"hit",text:"¡...!"},
        {who:"jueza",mood:"serious",text:"Abogado. O la herida es vieja, o Romío bailó. Las dos cosas no pueden ser ciertas."},
        {who:"ines",pos:"defensa",mood:"think",text:"(Pero las dos lo son. Entonces algo en esa escena no es lo que parece.)"},
        {who:"fiscal",pos:"fiscalia",pose:"bigote",text:"La fiscalía llama al director, Telmo Bambalina. Que él le cuente quién bailó, Valdivia."}]},
    ]},
  t1: {who:"telmo", title:"La puesta en escena", music:"allegro",
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) Justo, mis fotos. Mira bien al Romío de la segunda. De la cabeza a los pies."}],
    statements:[
      {id:"a", mood:"solemn", text:"[Mano al pecho] El último acto es mi obra maestra. Niebla. Una sola luz azul.",
       press:[{who:"ines",text:"¿Se veía bien desde la platea?"},{who:"telmo",mood:"drama",text:"[Ofendido] Se veía SUBLIME. Ver bien es para los noticieros."}]},
      {id:"b", mood:"drama", text:"[Brazo al cielo] Romío danza veinte minutos en silencio alrededor del sepulcro. «La muerte no habla».",
       press:[{who:"ines",text:"¿En silencio? ¿No dice nada?"},{who:"telmo",mood:"read",text:"Una sola frase, al final, en un susurro: «Muero, y en tus ojos muero contento»."},
              {who:"telmo",mood:"solemn",text:"Desde la cabina no se oye. Pero la dice. [Pausa] Siempre la dice."}]},
      {id:"c", mood:"proud", text:"Esa noche Fausto, por fin, usó la máscara de duelo. Lo pedí en cada ensayo.",
       press:[{who:"ines",text:"¿Por fin? ¿Antes no la usaba?"},
              {who:"telmo",mood:"angry",text:"[Se da vuelta] «Nadie le tapa la cara a Fausto Galán». Eso decía. En todos los ensayos."},
              {who:"telmo",mood:"proud",text:"Y en el estreno, sin decir nada, se la puso. [Se emociona] Al fin me escuchó."},
              {who:"ines",mood:"think",text:"(Se negó todos los ensayos... y justo esa noche cambió de idea.)"}]},
      {id:"d", mood:"proud", text:"Y su traje, cosido a su medida, le calzaba como un guante. ¡Era Fausto, de pies a cabeza!", contra:"fotos",
       press:[{who:"ines",text:"¿Cómo sabe que era él? Tenía la cara tapada."},
              {who:"telmo",mood:"angry",text:"[Ofendido] Cuarenta años en el teatro, joven. Reconozco un traje a cincuenta metros."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Ese traje no le calzaba como un guante!"},
        {who:"ines",pose:"papel",show:"fotos",text:"La foto del último acto. Mire los pies de Romío: [r]el pantalón le arrastra[/r]."},
        {who:"ines",pose:"papel",show:"fotos",text:"En el primer acto, el mismo Romío: el traje le queda justo. En el último, le sobra tela."},
        {who:"ines",pose:"point",text:"Fausto mide 1,88. Para que a él le arrastre un pantalón... ¡El que bailó era más bajo!"},
        {who:"telmo",pos:"estrado",mood:"shock",anim:"hit",text:"[Se le cae la bufanda.]"},
        {who:"ines",pos:"defensa",mood:"serious",text:"Por eso la herida estaba seca. Fausto no bailó esos veinte minutos."},
        {who:"ines",pos:"rayos",zoom:true,sfx:"drama",shake:2,text:"¡Cuando empezó el último acto, Fausto Galán [r]ya estaba muerto[/r]!"},
        {who:"ines",pos:"rayos",zoom:true,text:"¡Y el Romío que bailó con su máscara, el que recibió la daga... era otra persona!"},
        {who:"fiscal",pos:"fiscalia",pose:"cafe",wait:300,text:"*sorb...*"},
        {who:"fiscal",mood:"shock",anim:"hit",sfx:"hit",text:"*¡CRASH!*"},
        {who:"ines",pos:"defensa",mood:"sweat",text:"(A Penna se le cayó el café. Otra vez.)"}]},
      {id:"e", mood:"drama", text:"Tuyeta despierta, la daga, ¡telón! Al subir, Romío yace. Aplausos.",
       press:[{who:"ines",text:"Entre que cae el telón y que vuelve a subir... ¿qué pasa en el escenario?"},
              {who:"telmo",mood:"sweat",text:"[Duda] ¿Qué va a pasar? Lo de siempre. [Pausa] Eso no importa."}]},
    ]},

  /* ===== Día 4 ===== */
  p1: {who:"pio", title:"La última línea", music:"interrogatorio",
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) Pío anota todo. ¿Qué anotó al margen en el estreno?"}],
    statements:[
      {id:"a", mood:"whisper", text:"(Susurra) Pío Susurro. Apuntador. Treinta y seis años en la concha.",
       press:[{who:"ines",text:"Más fuerte, por favor."},{who:"pio",mood:"fear",text:"(Susurra) No puedo. No me sale. Nunca me ha salido."},
              {who:"jueza",mood:"confused",text:"El tribunal... lo escucha. Más o menos."}]},
      {id:"b", mood:"write", text:"(Susurra) En el último acto estuve atento, como siempre. Con el cuaderno abierto.",
       press:[{who:"ines",text:"¿Veía la escena?"},{who:"pio",mood:"whisper",text:"(Susurra) Con la niebla, no. Pero la oía. Una concha sirve para oír."}]},
      {id:"c", text:"(Susurra) Romío dijo la línea final como siempre: «Muero, y en tus ojos muero contento».", contra:"cuaderno",
       press:[{who:"ines",text:"¿Está seguro?"},{who:"pio",mood:"shy",text:"(Susurra) Es la línea. Siempre es la línea."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Señor Susurro, usted mismo anotó otra cosa!"},
        {who:"ines",pose:"papel",show:"cuaderno",text:"Al margen, en el estreno: «[r]Romío no dijo la línea final. Dijo otra[/r]»."},
        {who:"ines",pose:"point",text:"Y la copió: «Por ti, Tuyeta, hasta la muerte es mía»."},
        {who:"pio",mood:"fear",anim:"hit",text:"(Susurra) ¡Ay!"},
        {who:"pio",mood:"sad",text:"(Susurra) Lo anoté... y se me olvidó. Tanto alboroto después."},
        {who:"fiscal",pos:"fiscalia",pose:"cafe",text:"*sorbo* Un actor cambió una línea. Qué escándalo. Fausto improvisaba siempre."}]},
    ]},
  r1: {who:"rosa", title:"La nodriza no sale en el final", music:"allegro",
    loopHint:[{who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) Justo. Mira mis fotos. ¿Con qué mano tiene el frasco Romío en la segunda?"}],
    statements:[
      {id:"a", mood:"smile", text:"Ay, mijito, ¿queque? Traje para la señora jueza también.",
       press:[{who:"ines",text:"Señora Espina, por favor, conteste."},{who:"jueza",mood:"smile",text:"...Está muy bueno, abogado. Siga."}]},
      {id:"b", text:"La nodriza muere de pena en el cuarto acto. En el quinto no salgo.",
       press:[{who:"ines",text:"¿Y dónde estaba durante el quinto?"},{who:"rosa",mood:"smile",text:"A eso voy, mijito. No me apure, que tengo setenta años."}]},
      {id:"c", text:"Durante el último acto estaba en mi camarín, cosiendo un vestido para Estrella.", contra:"fotos",
       press:[{who:"ines",text:"¿Alguien la vio?"},{who:"rosa",mood:"smile",text:"La aguja y el hilo, mijito. Y la virgencita."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Señora Espina, hay algo que no calza en el último acto!"},
        {who:"ines",pose:"papel",show:"fotos",text:"En el primer acto, Romío levanta la copa con la [r]derecha[/r]."},
        {who:"ines",pose:"papel",show:"fotos",text:"En el último, Romío sostiene el frasco con la [r]izquierda[/r]."},
        {who:"ines",pose:"point",text:"Y usted, señora, corta el queque y cose con la izquierda. Usted es [r]zurda[/r]."},
        {who:"rosa",mood:"shock",anim:"hit",text:"¡Ay, mijito!"},
        {who:"jueza",mood:"shock",text:"¿La defensa insinúa que esta señora hizo de Romío?"}]},
      {id:"d", mood:"smile", text:"Además, mijito, yo no le haría daño ni a una mosca. Pregúntele a cualquiera.",
       press:[{who:"ines",text:"¿Ni a Fausto Galán?"},{who:"rosa",mood:"down",wait:400,text:"...Ni a Fausto Galán, mijito."}]},
    ]},
  t2: {who:"telmo", title:"Cuaderno de dirección", music:"allegro",
    loopHint:[{who:"chayo",pos:"defensa",mood:"worried",text:"(En voz baja) Ese cuaderno lo anota TODO. Presiónalo: algo más tiene que decir del intermedio.",ifHidden:"c"}],
    statements:[
      {id:"a", mood:"read", text:"[Lee] 21:50. Baja el telón del cuarto acto. Intermedio. El elenco va a la sala verde.",
       press:[{who:"ines",text:"¿Usted también?"},{who:"telmo",mood:"read",text:"[Lee] «El director come queque. Dos trozos. Delicioso». [Pausa] Lo anoto todo."}]},
      {id:"b", mood:"read", text:"[Lee] 21:50 a 22:10. La nodriza reparte queque en la sala verde. Veinte testigos.", adds:"c",
       press:[{who:"ines",text:"¿Todo el intermedio? ¿No salió ni un minuto?"},
              {who:"telmo",mood:"read",text:"[Hojea] Un momento... [Ajusta los anteojos] Aquí hay algo más."}]},
      {id:"c", hidden:true, mood:"read", text:"[Lee] 22:05. La nodriza sale con un plato «para el niño de la tele».", contra:"cuchillo",
       press:[{who:"ines",text:"¿«El niño de la tele»?"},{who:"telmo",mood:"solemn",text:"Así le decía a Fausto. [Pausa] Ella. Solo ella."}],
       contraLines:[
        {who:"ines",bubble:"objecion",pose:"slam",anim:"slam",text:"¡La coartada tiene un hueco, Su Señoría!"},
        {who:"ines",pose:"papel",show:"cuchillo",text:"Este cuchillo estaba dentro del sepulcro. En la base de la hoja: [r]manjar[/r]."},
        {who:"ines",pose:"point",text:"El cuchillo del queque. El que la señora Espina usó en la sala verde."},
        {who:"ines",pose:"papel",show:"autopsia",text:"A las 22:05 salió con un plato y el cuchillo. La autopsia permite la muerte hasta las [r]22:10[/r]."},
        {who:"ines",pose:"point",text:"Y en el camarín de Fausto quedó un plato con queque con manjar. [r]Sin tocar[/r]."},
        {who:"ines",pos:"rayos",zoom:true,sfx:"drama",shake:2,text:"¡Cinco minutos, Su Señoría! ¡Suficientes para matar a un hombre!"},
        {who:"rosa",pos:"estrado",voz:true,name:"Rosa",text:"..."},
        {who:"fiscal",pos:"fiscalia",mood:"shock",anim:"hit",text:"¡...!"}]},
      {id:"d", mood:"drama", text:"[Lee] 22:20. Último acto. Fausto con la máscara, al fin. ¡Bravo!",
       press:[{who:"ines",text:"¿Usted vio a Fausto ponerse la máscara?"},{who:"telmo",mood:"sweat",text:"[Duda] Lo vi... con ella puesta. Ya en escena. Desde la cabina."}]},
    ]},
};

/* ---------- Guion ---------- */
const SCRIPT = [
  // ===== CINEMÁTICA (dibujos del dueño: arte-original/cine-caso3/ → herramientas/cine_caso3.py) =====
  // Mostrar, no contar (pauta del dueño): sin narrador; solo imagen, música, sonido y lo que se dice en la obra.
  // Como en el Caso 1: cortes entre dibujos y tiras cuadro a cuadro encima (llamas de las velas, la mancha que crece).
  {cmd:"cine", img:"assets/cine/caso3/teatro.jpg", recuerdo:false, sfx:"murmullo", text:"", auto:3000},
  // El intermedio (pedido del dueño): Chayo entrevista a Estrella antes del último acto. Sin adelantar nada (pedido del dueño):
  // Chayo cree que Estrella es mujer (le dice «señorita»; Estrella no la corrige) y la nodriza reparte queque (coartada del Día 4).
  {cmd:"music", track:"espera"},
  {cmd:"location", text:"12 de junio · 22:00\nTeatro El Telón de Aquiles\nSala verde · Intermedio", pos:"salaverde"},
  {who:"chayo",pos:"salaverde",mood:"happy",text:"¡Estrella Fugaz! Chayo Catalán, del diario de la universidad. ¿Dos minutos? Prometo no usar flash."},
  {who:"estrella",pos:"salaverde",pose:"abanico",mood:"diva",text:"Estrella siempre tiene dos minutos para la prensa. Y el flash... Estrella lo perdona."},
  {who:"chayo",pos:"salaverde",mood:"think",text:"Señorita Estrella, ¿cómo se prepara una para morir en escena todas las noches?"},
  {who:"estrella",pos:"salaverde",mood:"smug",text:"...[p]Señorita.[p] Qué amable, cariño."},
  {who:"estrella",pos:"salaverde",mood:"diva",text:"Estrella no se prepara. Respira hondo, cierra los ojos... y es Tuyeta."},
  {who:"chayo",pos:"salaverde",mood:"smug",text:"¿Y su Romío? Dicen que Fausto Galán es más lindo en la tele que en persona."},
  {who:"estrella",pos:"salaverde",mood:"angry",text:"Fausto Galán no ensaya. Llega, se mira al espejo y pide aplausos."},
  {who:"estrella",pos:"salaverde",mood:"disdain",text:"Pero el público lo adora. Y el teatro es suyo. Así que Romío es él."},
  {who:"chayo",pos:"salaverde",mood:"surprise",text:"Uy. ¿No se llevan bien?"},
  {who:"estrella",pos:"salaverde",mood:"wink",text:"Estrella se lleva bien con todo el mundo, cariño. Con algunos, desde lejos."},
  {who:"rosa",name:"???",voz:true,pos:"salaverde",text:"¡Queque con manjar, chiquillos! ¡Sírvanse, que hay para todos!"},
  {who:"estrella",pos:"salaverde",mood:"happy",text:"Esa es la nodriza. Hace el mejor queque de Valparaíso. Estrella engorda solo de olerlo."},
  {who:"telmo",name:"???",voz:true,pos:"salaverde",text:"[Desde la cabina] ¡Veinte minutos para el último acto! ¡Tuyeta, a su sepulcro!"},
  {who:"estrella",pos:"salaverde",mood:"smile",text:"El deber llama. Estrella tiene que ir a morirse... digo, a dormirse."},
  {who:"chayo",pos:"salaverde",mood:"happy",sfx:"foto",flash:true,text:"¡Clic! ¡Ay, perdón! Se me escapó el flash."},
  {who:"estrella",pos:"salaverde",mood:"wink",text:"Estrella lo sabía. Nadie se resiste."},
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
  // Pauta del dueño: el primer contacto de Justo con el caso es siempre el centro de detención, con el acusado (y Chayo).
  {cmd:"invest", ref:"dia1"},

  // ===== DÍA 2: JUICIO =====
  // Una sola línea de razonamiento: herida seca (paramédico) → ¿bailó un muerto? → el traje le arrastra (fotos) → ya estaba
  // muerto y bailó otro → ¿dónde estaba el cuerpo? (cuchillo dentro del sepulcro) → el cambio en veinte segundos → Penna da vuelta
  // la deducción contra Estrella (dormía encima del sepulcro) y la autopsia confirma el intermedio. Termina con la defensa contra las cuerdas.
  {cmd:"card", t1:"— Día 2 —", t2:"Juicio"},
  {cmd:"music", track:"espera"},
  {cmd:"location", text:"14 de junio · 9:30\nJuzgado de Garantía de Valparaíso\nSala de espera", pos:"lobby"},
  {who:"chayo",pos:"lobby",mood:"serious",text:"Esta vez llego entera. Sin muletas y con cámara. ¿Listo?"},
  {who:"ines",pos:"lobby",mood:"serious",text:"Listo. Penna tiene trescientos testigos. Yo tengo una daga que huele a menta."},
  {who:"chayo",pos:"lobby",mood:"smug",text:"Y a mí. Que valgo por doscientos."},
  {cmd:"music", track:null},
  {cmd:"negro", ms:1000, pos:"sala", hold:1400},
  {cmd:"gavel"},
  {cmd:"music", track:"corte"},
  {who:"jueza",mood:"gavel",text:"Se abre la audiencia. Causa contra Estrella Fugaz, por el homicidio de Fausto Galán."},
  {who:"fiscal",pose:"bigote",text:"Máximo Penna, por la fiscalía. Vengo a cerrar un caso que se cierra solo."},
  {who:"fiscal",pose:"point",text:"Trescientas personas vieron al acusado clavar un arma en el pecho de la víctima."},
  {who:"jueza",mood:"think",text:"¿Y la autopsia, fiscal?"},
  {who:"fiscal",pose:"cafe",text:"Atrasada, Su Señoría. Los forenses quieren medir no sé qué temperaturas. *sorbo*"},
  {who:"fiscal",pose:"bigote",text:"No la necesito. La hora de la muerte la vieron trescientas personas: las 22:41."},
  {who:"fiscal",pose:"point",evidence:"cuchillo",text:"Y el arma: un cuchillo de cocina. Lo encontramos anoche dentro del sepulcro de utilería."},
  {who:"jueza",mood:"confused",text:"¿Dentro? ¿Cómo puede haber algo dentro de una piedra?"},
  {who:"fiscal",pose:"cafe",text:"No es piedra, Su Señoría. Es madera pintada. Un escondite cómodo... justo debajo del acusado."},
  {who:"chayo",pos:"defensa",mood:"think",text:"(En voz baja) Tiene algo café pegado en la base. ¿Manjar?"},
  {who:"ines",pos:"defensa",mood:"think",text:"(¿Manjar? Raro, para un arma.)"},
  {who:"fiscal",pos:"fiscalia",pose:"cafe",text:"Llamo al investigador Eduardo Estuardo. *sorbo*"},
  {cmd:"negro", ms:800, pos:"estrado"},
  {who:"eduardo",pos:"estrado",wait:400,text:"Eduardo Estuardo, Brigada de Investigación. Tercera vez que me toca con el abogado Valdivia."},
  {who:"fiscal",pos:"fiscalia",mood:"disdain",text:"Nadie le preguntó."},
  {cmd:"cross", ref:"e1"},
  {cmd:"negro", ms:800, pos:"estrado"},
  {who:"telmo",pos:"estrado",mood:"drama",meet:"telmo",text:"[Entra el director. Se detiene. Mira al público. Hace una reverencia.]"},
  {who:"jueza",mood:"confused",text:"...Su nombre, por favor."},
  {who:"telmo",pos:"estrado",mood:"solemn",text:"Telmo Bambalina. Director. Sesenta años. [Pausa] Cuarenta en el teatro."},
  {who:"fiscal",pos:"fiscalia",pose:"point",text:"Señor Bambalina. ¿Quién bailó el último acto?"},
  {who:"telmo",pos:"estrado",mood:"drama",text:"[Ofendido] ¡Fausto Galán! ¿Quién más? [A la jueza] Le cuento la escena, Su Señoría."},
  {cmd:"cross", ref:"t1"},
  {who:"fiscal",pos:"fiscalia",mood:"sweat",text:"...Otra persona. ¿Y el cadáver, Valdivia? ¿Dónde estaba Fausto mientras su doble bailaba?"},
  {who:"fiscal",pose:"point",text:"Trescientas personas miraban ese escenario. Al subir el telón, ahí estaba Fausto. Muerto."},
  {who:"fiscal",pose:"alto",anim:"slam",text:"¿Por dónde entró? ¿Por la boletería?"},
  {who:"jueza",mood:"serious",text:"El fiscal tiene un punto. Si Fausto no bailó, su cuerpo estaba en alguna parte. Muéstreme dónde."},
  {cmd:"present", who:"jueza", mood:"serious", tab:"pruebas", answer:"cuchillo",
   text:"¿Dónde estaba el cuerpo de Fausto Galán durante el último acto?",
   prompt:"¿Qué prueba muestra dónde estaba el cuerpo?",
   wrong:[{who:"fiscal",pos:"fiscalia",pose:"cafe",text:"*sorbo* Eso no esconde un cadáver, Valdivia."},
          {who:"jueza",mood:"disappoint",damage:true,text:"Eso no dice dónde estaba el cuerpo, abogado."}],
   ok:[
    {who:"ines",pose:"papel",show:"cuchillo",text:"El arma que mató a Fausto. La fiscalía la encontró [r]dentro del sepulcro[/r]."},
    {who:"ines",pose:"point",text:"El arma del crimen escondida en el sepulcro. Y en ese escenario no hay otro lugar donde esconder a un hombre."},
    {who:"jueza",mood:"shock",text:"¿Un hombre entero... dentro de ese sepulcro? ¿Cabe?"},
    {who:"fiscal",pos:"fiscalia",mood:"sweat",text:"..."},
    {who:"ines",pos:"defensa",mood:"serious",text:"Hay alguien en la galería que lo sabe, Su Señoría. El utilero. Ese sepulcro lo conoce por dentro."}]},
  {cmd:"negro", ms:800, pos:"estrado"},
  {who:"atilio",pos:"estrado",mood:"proud",meet:"atilio",text:"Atilio Trezzo, utilero. Cincuenta años. Ochenta y cuatro kilos. Lo pesé esta mañana."},
  {who:"jueza",mood:"confused",text:"...Gracias por el dato. ¿Cabe una persona en ese sepulcro?"},
  {who:"atilio",pos:"estrado",mood:"think",text:"Acostada, sí. Es de una obra vieja: «Hamlet». Una caja hueca."},
  {who:"atilio",mood:"proud",text:"Y está puesto justo encima del escotillón. Una trampa que baja al foso. Era para que el muerto desapareciera."},
  {who:"atilio",mood:"think",text:"Tiene palanca: el fondo se inclina y lo de adentro sale solo. Ni yo levanto a un hombre sin esa palanca."},
  {who:"ines",pos:"defensa",mood:"think",text:"(Una trampa al foso. Entonces el cuerpo pudo entrar desde abajo, sin que nadie lo viera.)"},
  {who:"ines",mood:"serious",text:"Señor Bambalina. Cuando cae el telón, ¿qué pasa en el escenario? Y esta vez, la verdad."},
  {who:"telmo",voz:true,name:"Telmo",text:"[Baja la voz] Tuyeta corre a cambiarse. El escenario queda vacío veinte segundos."},
  {who:"telmo",voz:true,name:"Telmo",text:"[Se tapa con la bufanda] Los tramoyistas esperan en las patas. Con la niebla no ven ni sus zapatos."},
  {cmd:"music", track:"persecucion"},
  {who:"ines",pos:"defensa",pose:"point",text:"Entonces así fue, Su Señoría. Fausto murió antes del último acto."},
  {who:"ines",pose:"papel",show:"cuchillo",text:"Su cuerpo esperaba dentro del sepulcro, con el cuchillo. Desde antes de que subiera el telón."},
  {who:"ines",pose:"papel",show:"fotos",text:"Un doble con su máscara y su traje bailó veinte minutos. Recibió la daga. Cayó el telón."},
  {who:"ines",pos:"rayos",zoom:true,text:"¡Y en esos veinte segundos, sacó el cuerpo del sepulcro, lo dejó en su lugar... y bajó por el escotillón!"},
  {who:"jueza",mood:"shock",text:"¡Un cambio de cuerpos... frente a trescientas personas!"},
  {who:null,sfx:"murmullo",text:"(Murmullos en la galería.)"},
  // Penna da vuelta la deducción de la defensa: el cuerpo estuvo bajo Tuyeta.
  {who:"fiscal",pos:"fiscalia",mood:"serious",music:null,wait:600,text:"..."},
  {who:"fiscal",pose:"cafe",text:"Bravo. Bravísimo, Valdivia."},
  {who:"fiscal",pose:"bigote",music:"suspenso",text:"Acaba de probar que el cadáver estuvo dentro del sepulcro todo el último acto."},
  {who:"fiscal",pose:"point",text:"¿Y quién durmió encima de ese sepulcro todo el último acto? ¿Quién corrió detrás del telón en esos veinte segundos?"},
  {who:"fiscal",pose:"alto",anim:"slam",shake:1,text:"¡Tuyeta! ¡Su cliente, Valdivia!"},
  {who:"fiscal",pose:"bigote",text:"¿Y el que bailó? Un cómplice. Lo acepto. La fiscalía ya tiene a quien durmió sobre el muerto."},
  {who:"ines",pos:"defensa",mood:"shock",anim:"hit",text:"¡...!"},
  {who:"estrella",pos:"estrado",mood:"shock",text:"Estrella dormía... encima de..."},
  {who:"estrella",mood:"fear",wait:500,text:"...de Fausto."},
  {who:"ines",pos:"defensa",mood:"sweat",text:"(Cada pieza la puse yo. Y Penna las dio vuelta todas contra Estrella.)"},
  {who:"eduardo",voz:true,name:"Estuardo",text:"¡Su Señoría, perdón! Me acaba de llegar algo. Es de los forenses."},
  {cmd:"negro", ms:700, pos:"estrado"},
  {who:"eduardo",pos:"estrado",mood:"write",evidence:"autopsia",text:"El informe de autopsia. Con la hora de la muerte."},
  {who:"jueza",mood:"serious",text:"Léala, investigador."},
  {who:"eduardo",mood:"sweat",speed:"drama",text:"«Muerte entre las 21:50 y las 22:10.»"},
  {who:"ines",pos:"defensa",mood:"think",text:"(El intermedio. La herida seca tenía razón.)"},
  {who:"fiscal",pos:"fiscalia",pose:"point",text:"El intermedio. Veinte minutos en que todo el elenco anduvo suelto por el teatro. Incluido su cliente."},
  {who:"chayo",pos:"defensa",mood:"angry",anim:"slam",text:"¡Estrella estaba conmigo en la sala verde! ¡Le hice una entrevista!"},
  {who:"fiscal",pos:"fiscalia",pose:"bigote",text:"¿Cuánto duró esa entrevista, señorita?"},
  {who:"chayo",pos:"defensa",mood:"worried",wait:400,text:"...Dos minutos."},
  {who:"fiscal",pos:"fiscalia",pose:"cafe",text:"Dos minutos de veinte. *sorbo*"},
  {who:"jueza",mood:"serious",text:"Abogado. Usted demostró que Fausto Galán no murió en escena. Este tribunal lo reconoce."},
  {who:"jueza",mood:"serious",text:"Pero ahora la fiscalía tiene un intermedio, un sepulcro... y a su cliente acostada encima."},
  {who:"estrella",pos:"estrado",mood:"think",text:"..."},
  {who:"ines",pos:"defensa",mood:"think",text:"(Estrella se llevó la mano a la frente. Como si recordara algo.)"},
  {who:"jueza",mood:"serious",text:"Mañana quiero un nombre. Quién bailó bajo esa máscara. Con pruebas."},
  {who:"jueza",mood:"gavel",text:"Si la defensa no lo trae, este tribunal decidirá con lo que tiene. Y hoy, lo que tiene apunta al acusado."},
  {cmd:"gavel"},
  {cmd:"location", text:"Juzgado de Garantía de Valparaíso\nSala de espera", pos:"lobby"},
  {who:"chayo",pos:"lobby",mood:"worried",text:"Justo... tus pruebas. Penna las usó todas contra Estrella."},
  {who:"ines",pos:"lobby",mood:"down",text:"Probé que Fausto ya estaba muerto. Y de paso, que pasó media hora bajo mi cliente."},
  {who:"fiscal",pos:"lobby",mood:"serious",text:"Valdivia."},
  {who:"fiscal",pos:"lobby",pose:"cruzado",text:"Un doble con máscara es una buena historia. Le doy eso. Pero una historia no es una prueba."},
  {who:"fiscal",pos:"lobby",pose:"bigote",text:"Tráigame un nombre. Y algo que lo amarre. O mañana su cliente vuelve a ser Tuyeta... con nuez."},
  {who:"ines",pos:"lobby",mood:"serious",text:"(Un solo día. Alguien más bajo que Fausto, que conocía el sepulcro por dentro. Y que bailó con un muerto.)"},

  // ===== DÍA 3 =====
  {cmd:"card", t1:"— Día 3 —", t2:"Investigación"},
  {cmd:"invest", ref:"dia3"},

  // ===== DÍA 4: JUICIO FINAL =====
  {cmd:"card", t1:"— Día 4 —", t2:"Juicio final"},
  {cmd:"music", track:"espera"},
  {cmd:"location", text:"16 de junio · 9:30\nJuzgado de Garantía de Valparaíso\nSala de espera", pos:"lobby"},
  {who:"chayo",pos:"lobby",mood:"happy",sfx:"foto",text:"[f]¡CLICK! Para la suerte."},
  {who:"ines",pos:"lobby",mood:"smile",text:"Pensé que la foto de la suerte era antes de entrar a la sala."},
  {who:"chayo",pos:"lobby",mood:"serious",text:"Esta es extra. Hoy la necesitas doble."},
  {cmd:"music", track:null},
  {cmd:"negro", ms:1000, pos:"sala", hold:1200},
  {cmd:"gavel"},
  {cmd:"music", track:"corte"},
  {who:"jueza",mood:"serious",text:"Se reanuda la audiencia. La pregunta sigue en pie: ¿quién hizo de Romío en el último acto?"},
  {who:"ines",mood:"serious",text:"Su Señoría, la defensa llama al apuntador de la compañía. Pío Susurro."},
  {who:"fiscal",pos:"fiscalia",pose:"cafe",text:"Un apuntador. *sorbo* Adelante. Me encanta el suspenso."},
  {cmd:"negro", ms:800, pos:"estrado"},
  {who:"pio",pos:"estrado",mood:"fear",meet:"pio",text:"(Susurra) ..."},
  {who:"jueza",mood:"confused",text:"¿Perdón?"},
  {cmd:"cross", ref:"p1"},
  {cmd:"present", who:"fiscal", pos:"fiscalia", mood:"smug", tab:"pruebas", answer:"libreto",
   text:"Fausto improvisaba. Un actor de teleseries cambia líneas como cambia de bronceado. ¿Y?",
   prompt:"¿Qué prueba que ese verso no era una improvisación de Fausto?",
   wrong:[{who:"fiscal",pose:"bigote",text:"Eso no tiene nada que ver con un verso."},
          {who:"jueza",mood:"disappoint",damage:true,text:"Abogado, el fiscal le hizo una pregunta precisa."}],
   ok:[
    {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Ese verso no lo improvisó nadie esa noche!"},
    {who:"ines",pose:"papel",show:"libreto",text:"El libreto de los ensayos de septiembre: «Por ti, Tuyeta, hasta la muerte es mía»."},
    {who:"ines",pose:"point",text:"El verso existía. Y [r]se borró antes del estreno[/r]. Fausto mismo lo borró. «Cursi», dijo."},
    {who:"ines",pos:"rayos",zoom:true,text:"¡Quien dijo ese verso se sabía la [r]versión de los ensayos[/r]!"},
    {who:"fiscal",pos:"fiscalia",mood:"think",text:"...Bien. Pero en esos ensayos había treinta personas. Actores, técnicos, el que barre."},
    {who:"fiscal",pose:"point",text:"Cualquiera de ellos pudo oír ese verso. ¿Va a acusar a todo el elenco, Valdivia?"}]},
  {cmd:"present", who:"jueza", mood:"serious", tab:"pruebas", answer:"libreto",
   text:"Abogado. ¿Puede probar quién se sabía esa versión? Saberse un verso no es oírlo una vez.",
   prompt:"¿Qué muestra quién leyó la escena final en los ensayos?",
   wrong:[{who:"jueza",mood:"disappoint",damage:true,text:"Eso no dice quién se sabía el verso, abogado."}],
   ok:[
    {who:"ines",pose:"papel",show:"libreto",text:"La contratapa del libreto. La planilla de lecturas de la escena final."},
    {who:"ines",pose:"point",text:"Romío: «T. Espina», casi todos los días. Pero además, dos nombres más."},
    {who:"ines",pose:"papel",text:"«[r]R. Espina[/r]», días 9 y 21. «[r]T. Bambalina[/r]», día 30."},
    {who:"ines",pose:"point",text:"Y el apuntador, que se sabe todas las líneas de memoria."},
    {who:"jueza",mood:"think",text:"T. Espina... ¿quién es?"},
    {who:"ines",mood:"down",text:"Tomás Espina. El Romío de los ensayos. Murió hace dos meses al caer de un andamio."},
    {who:"fiscal",pos:"fiscalia",mood:"serious",text:"Entonces quedan tres: la nodriza, el director y el apuntador."},
    {who:"fiscal",pose:"cruzado",text:"Y la fiscalía va a defender a cada uno."},
    {who:"fiscal",pose:"cafe",text:"El director, ya lo dijo usted: el doble era más bajo que Fausto. Y Bambalina mide 1,92. Queda fuera."},
    {who:"telmo",voz:true,name:"Telmo",text:"[Se endereza, ofendido.] Uno noventa y dos y medio."},
    {who:"fiscal",pose:"bigote",text:"Entonces el apuntador. Bajito, se sabe todas las líneas y estaba a dos metros del sepulcro."}]},
  {cmd:"present", who:"fiscal", pos:"fiscalia", mood:"smug", tab:"pruebas", answer:"cuaderno",
   text:"El apuntador mide 1,55. El pantalón le arrastraría hasta la rodilla. ¿Qué tiene contra eso?",
   prompt:"¿Qué prueba que Pío Susurro no hizo de Romío?",
   wrong:[{who:"fiscal",pose:"cafe",text:"Eso no saca a nadie de la concha. *sorbo*"},
          {who:"jueza",mood:"disappoint",damage:true,text:"Abogado, eso no excluye al apuntador."}],
   ok:[
    {who:"ines",bubble:"objecion",pose:"point",anim:"slam",text:"¡Pío Susurro no se movió de la concha!"},
    {who:"ines",pose:"papel",show:"cuaderno",text:"Su cuaderno: «Estreno, acto V: [r]Tuyeta, 2 apuntes[/r]»."},
    {who:"ines",pose:"point",text:"En el último acto le sopló el texto a Tuyeta dos veces. Desde la concha. No pudo estar bailando."},
    {who:"estrella",voz:true,name:"Estrella",text:"Es verdad. Estrella se trabó dos veces. Qué vergüenza."},
    {who:"fiscal",pos:"fiscalia",mood:"sweat",text:"..."},
    {who:"jueza",mood:"serious",text:"Entonces queda una sola persona en esa planilla."},
    {who:"ines",mood:"serious",text:"La defensa llama a declarar a Rosa Espina. La nodriza."}]},
  {cmd:"negro", ms:900, pos:"estrado"},
  {who:"rosa",pos:"estrado",mood:"smile",text:"Rosa Espina, mijito. Setenta años. Actriz. Traje queque para todos."},
  {who:"jueza",mood:"smile",text:"...Qué amable."},
  {who:"chayo",pos:"defensa",mood:"worried",text:"(En voz baja) Justo... es la señora más buena del teatro."},
  {who:"ines",pos:"defensa",mood:"down",text:"(Lo sé.)"},
  {cmd:"cross", ref:"r1"},
  {who:"fiscal",pos:"fiscalia",pose:"cafe",text:"*sorbo* Valdivia. ¿Podría tomar esta taza, por favor?"},
  {who:"ines",pos:"defensa",mood:"confused",text:"...¿Para qué?"},
  {who:"fiscal",pos:"fiscalia",mood:"smug",text:"Tómela. Por favor."},
  {who:null,pos:"defensa",text:"(Justo toma la taza. Con la izquierda: en la derecha tiene sus papeles.)"},
  {who:"fiscal",pos:"fiscalia",pose:"bigote",text:"¡Magnífico! Acaba de demostrar que usted es una actriz de setenta años."},
  {who:null,sfx:"murmullo",text:"(Risas en la galería.)"},
  {who:"ines",pos:"defensa",mood:"sweat",anim:"hit",text:"¡...!"},
  {who:"fiscal",pos:"fiscalia",pose:"point",text:"Cualquiera toma algo con la izquierda si tiene la otra mano ocupada. Romío tenía una capa. Y una daga cerca."},
  {who:"fiscal",pose:"alto",text:"Si va a acusar a una señora que reparte queque, traiga algo mejor que una mano."},
  {who:"jueza",mood:"serious",text:"El fiscal tiene razón, abogado. Una mano no basta."},
  {who:"ines",mood:"serious",text:"Su Señoría. Pido que declare el acusado. Una sola cosa."},
  {cmd:"negro", ms:800, pos:"estrado"},
  {who:"estrella",pos:"estrado",mood:"down",text:"..."},
  {who:"ines",pos:"defensa",mood:"serious",text:"Estrella. Dijiste que esa noche sentiste algo raro. Dilo aquí."},
  {who:"estrella",pos:"estrado",pose:"beso",text:"Romío me besó en la frente."},
  {who:"estrella",mood:"cry",text:"Fausto nunca me besaba. Telmo marcó un beso en la mano. Y Romío me besó en la frente."},
  {who:"estrella",mood:"cry",wait:500,text:"Solo una persona me besa así. Antes de cada función. Para la suerte."},
  {who:null,pos:"estrado",text:"(Estrella mira a Rosa. Rosa baja la vista.)"},
  {who:"fiscal",pos:"fiscalia",mood:"serious",text:"Un beso no es una prueba, joven."},
  {who:"fiscal",pose:"cruzado",text:"Y la fiscalía tiene algo que sí lo es. Llamo de nuevo al director. Con su cuaderno."},
  {cmd:"negro", ms:800, pos:"estrado"},
  {who:"telmo",pos:"estrado",mood:"read",text:"[El director abre su cuaderno de dirección. Se pone los anteojos. Carraspea.]"},
  {who:"fiscal",pos:"fiscalia",pose:"point",text:"La víctima murió en el intermedio. Y la señora pasó todo el intermedio frente a veinte personas."},
  {who:"fiscal",pose:"bigote",text:"Si no estaba con Fausto cuando murió, no lo mató. Fin."},
  {who:"ines",pos:"defensa",mood:"sweat",text:"(La coartada del queque. Si es cierta, se cae todo.)"},
  {cmd:"cross", ref:"t2"},
  {who:"fiscal",pos:"fiscalia",mood:"sweat",text:"...Cinco minutos."},
  {who:"fiscal",pose:"cruzado",text:"Bien. Cinco minutos, un cuchillo de cocina, una mano izquierda, un beso. Todo indirecto, Valdivia."},
  {who:"fiscal",pose:"point",text:"¿Tiene una sola prueba de que esa señora estaba bajo la máscara cuando el acusado clavó la daga?"},
  {cmd:"choice", who:"jueza", mood:"think", text:"Abogado. La cápsula de la daga reventó a las 22:41. ¿Dónde quedó esa sangre falsa?",
   options:[
    {t:"En el traje de Fausto", w:[
      {who:"fiscal",pos:"fiscalia",pose:"cafe",text:"El paramédico dice lo contrario. Usted mismo lo presentó. *sorbo*"},
      {who:"jueza",mood:"disappoint",damage:true,text:"En el traje de la víctima solo había sangre de la herida, abogado."}]},
    {t:"En el traje de quien hizo de Romío", ok:true},
    {t:"En el piso del escenario", w:[
      {who:"atilio",voz:true,name:"Atilio",text:"¡Imposible! La cápsula revienta contra el pecho. Lo calculé al gramo."},
      {who:"jueza",mood:"disappoint",damage:true,text:"El utilero parece saber más que la defensa, abogado."}]},
   ],
   ok:[
    {who:"ines",pose:"papel",show:"daga",text:"La daga revienta contra el pecho de Romío. La sangre falsa mancha su traje."},
    {who:"ines",pose:"papel",show:"paramedico",text:"Pero en el traje de Fausto no había. Entonces hay [r]otro traje de Romío[/r]. El del impostor."},
    {who:"ines",pose:"papel",show:"fotos",text:"Y ese traje tiene que llevar un [r]zurcido en la manga izquierda[/r]. Como en la foto del último acto."},
    {who:"fiscal",pos:"fiscalia",mood:"shock",text:"¡...!"}]},
  {cmd:"choice", who:"jueza", mood:"serious", text:"Si ese traje existe... ¿dónde está, abogado?",
   pickMusic:"variacion",
   options:[
    {t:"En el camarín de Fausto", w:[
      {who:"ines",mood:"think",text:"(No. El perchero de Fausto estaba vacío. Lo vi yo mismo.)"},
      {who:"jueza",mood:"disappoint",damage:true,text:"La policía revisó ese camarín, abogado. No había nada."}]},
    {t:"En el foso", w:[
      {who:"eduardo",voz:true,name:"Estuardo",text:"Revisamos el foso entero. Polvo, cuerdas y una escalera."},
      {who:"jueza",mood:"disappoint",damage:true,text:"Ya se revisó el foso, abogado."}]},
    {t:"En el baúl del camarín de Rosa", ok:true},
   ],
   ok:[
    {who:"ines",bubble:"objecion",pose:"slam",anim:"slam",text:"¡En el baúl del camarín de Rosa Espina!"},
    {who:"ines",pos:"rayos",zoom:true,text:"Un baúl con candado. «Cosas de mi niño». ¡Y huele a [r]menta[/r]!"},
    {who:"rosa",pos:"estrado",mood:"shock",anim:"hit",text:"¡Mijito, no!"},
    {who:"jueza",mood:"serious",anim:"slam",text:"Investigador Estuardo. Traiga ese baúl. Ahora."}]},
  {cmd:"negro", ms:1400, pos:"estrado"},
  {who:"eduardo",pos:"estrado",mood:"sweat",text:"*uf* *uf* El baúl, Su Señoría. Lo abrimos con un alicate."},
  {who:"eduardo",mood:"write",evidence:"traje",text:"Adentro había esto. Un traje de Romío."},
  {who:"ines",pos:"defensa",pose:"papel",show:"fotos",text:"Más chico que el de Fausto. La manga izquierda, zurcida. Igual que en la foto del último acto."},
  {who:"ines",pose:"point",text:"Y en el pecho, una mancha roja. Señor Trezzo, ¿puede acercarse?"},
  {who:"atilio",pos:"estrado",mood:"serious",text:"*snif* *snif*"},
  {who:"atilio",mood:"shock",text:"Menta. Mi receta."},
  {who:"atilio",mood:"serious",sfx:"badum",text:"No existía antes de anoche. Solo hay una cápsula en el mundo con esta sangre. Y reventó a las 22:41."},
  {who:"fiscal",pos:"fiscalia",mood:"shock",anim:"hit",text:"¡...!"},
  {who:"fiscal",pose:"alto",anim:"slam",text:"¡Un baúl en un camarín! Cualquiera del elenco pudo esconder ese traje ahí para culpar a la señora."},
  {cmd:"choice", who:"jueza", mood:"serious", text:"¿Pudo cualquiera guardar ese traje en el baúl, abogado?",
   options:[
    {t:"Sí, cualquiera del elenco", w:[
      {who:"chayo",pos:"defensa",mood:"annoyed",text:"¡Justo! ¡Le estás dando la razón a Penna!"},
      {who:"jueza",mood:"disappoint",damage:true,text:"Entonces la defensa no tiene nada, abogado."}]},
    {t:"Solo quien tiene la llave", ok:true},
    {t:"La policía lo dejó ahí", w:[
      {who:"eduardo",voz:true,name:"Estuardo",text:"¡Oiga! ¡Nosotros lo abrimos, no lo llenamos!"},
      {who:"jueza",mood:"disappoint",damage:true,text:"Acusar a la policía sin pruebas no ayuda a su cliente, abogado."}]},
   ],
   ok:[
    {who:"ines",pose:"point",text:"El candado estaba intacto. El investigador lo tuvo que abrir con un alicate."},
    {who:"ines",pose:"papel",text:"Y la única llave cuelga del cuello de la señora Espina. «Nunca me la saco», me dijo."},
    {who:"rosa",pos:"estrado",mood:"shock",text:"..."},
    {who:null,pos:"estrado",text:"(Rosa se lleva la mano al cuello. A la medallita. Y a la llave.)"}]},
  {who:"ines",pos:"rayos",zoom:true,sfx:"drama",shake:2,text:"¡Quien llevaba este traje recibió la daga a las 22:41! ¡Y estaba en el baúl de [r]Rosa Espina[/r]!"},
  {cmd:"negro", ms:800, pos:"estrado"},
  {who:"rosa",pos:"estrado",mood:"down",wait:600,text:"..."},
  {who:"rosa",mood:"down",text:"Démelo, mijito. Por favor."},
  {cmd:"breakdown", who:"rosa"},
  {cmd:"music", track:"tristeza"},
  {who:null,pos:"estrado",text:"(Rosa abraza el traje. Se saca la cofia. El pelo gris le cae suelto.)"},
  {who:"rosa",pos:"estrado",mood:"serious",speed:"drama",text:"«Por ti, Tuyeta... hasta la muerte es mía.»"},
  {who:"estrella",voz:true,name:"Estrella",text:"Esa voz... Esa es la voz."},
  {who:"rosa",pos:"estrado",mood:"cry",text:"Era de mi Tomás. Yo le zurcí esta manga después de la caída."},
  {who:"rosa",mood:"cry",text:"Fausto dijo que esa tarde estaba en los camarines. Que no vio nada."},
  {who:"rosa",mood:"serious",text:"La semana pasada se le escapó: «Tu hijo se cayó solito, vieja. Yo lo vi desde arriba»."},
  {who:"rosa",mood:"serious",text:"Desde arriba, mijito. Desde el andamio. Donde dijo que nunca estuvo."},
  {cmd:"negro", ms:700, pos:"estrado"},
  {who:"pio",pos:"estrado",mood:"firm",text:"Yo también lo oí."},
  {who:"jueza",mood:"shock",text:"¡¿El apuntador habló fuerte?!"},
  {who:"pio",pos:"estrado",mood:"firm",text:"Lo oí desde la concha. Y no dije nada. Treinta y seis años anotando todo... y eso no lo anoté."},
  {cmd:"negro", ms:700, pos:"estrado"},
  {who:"rosa",pos:"estrado",mood:"down",text:"A lo mejor no quiso empujarlo. A lo mejor fue un arrebato."},
  {who:"rosa",mood:"serious",text:"Pero mintió dos meses mirándome a la cara. Comiéndose mi queque."},
  {who:"rosa",mood:"cry",text:"Estrella. Mi niño."},
  {who:"rosa",mood:"cry",text:"Te besé en la frente como lo besaba a él. Nunca quise que te culparan."},
  {who:"rosa",mood:"down",text:"Una daga de utilería no mata a nadie. Pensé que nadie te iba a culpar."},
  {who:"rosa",mood:"serious",text:"Solo quería que el verso de mi Tomás se dijera en el estreno. Aunque fuera con mi voz."},
  {who:"rosa",mood:"cry",wait:500,text:"Perdóname, mi niño."},
  {who:"estrella",voz:true,name:"Estrella",text:"..."},
  {who:"ines",pos:"defensa",mood:"down",text:"(Nadie en la sala dijo nada. Ni el público. Ni Penna.)"},
  {who:"fiscal",pos:"fiscalia",mood:"respect",wait:500,text:"..."},
  {who:"fiscal",mood:"respect",text:"Su Señoría. La fiscalía retira la acusación contra Estrella Fugaz."},
  {who:"ines",pos:"defensa",mood:"think",text:"(Dejó el café sobre la mesa. Y por una vez, no dijo nada ingenioso.)"},
  {who:"jueza",mood:"serious",text:"Así se ordena. Rosa Espina quedará detenida. En cuanto al acusado..."},
  {cmd:"verdict", text:"NO CULPABLE", good:true},
  {cmd:"music", track:"victoria"},
  {who:"estrella",pos:"estrado",pose:"abanico",text:"Estrella... Estrella brilla otra vez."},
  {who:"chayo",pos:"defensa",mood:"happy",sfx:"foto",text:"[f]¡CLICK! Para el álbum."},
  // ===== EPÍLOGO =====
  {cmd:"location", text:"Una semana después\nTeatro El Telón de Aquiles", pos:"hall"},
  {who:"chayo",pos:"hall",mood:"smile",text:"Funciones de nuevo. Llenas. Hasta Penna compró entrada. Dijo que era «por trabajo»."},
  {who:"telmo",pos:"hall",mood:"shame",text:"[Confiesa, ante la prensa] Se parece un poquito a una obra inglesa. Un poquito."},
  {who:"ines",pos:"hall",mood:"sweat",text:"(Un poquito.)"},
  {cmd:"location", text:"Escenario · Fin del último acto", pos:"escenario"},
  {who:"estrella",pos:"escenario",pose:"abanico",text:"Esta noche, Tuyeta no está sola en el escenario."},
  {who:"estrella",pos:"escenario",mood:"cry",text:"Esta función es para Tomás Espina. El mejor Romío que tuvo este teatro."},
  {who:null,pos:"escenario",sfx:"murmullo",text:"(Aplausos. Larguísimos.)"},
  {who:"pio",pos:"escenario",mood:"whisper",text:"(Le susurra a Justo) ...telón."},
  {cmd:"negro", ms:1200, pos:"negro"},
  {who:null,pos:"negro",text:"FIN DEL CASO 3 — «El último acto»."},
  {cmd:"end"},
];

return {titulo:"El último acto", numero:3, guardado:2,
  intro:"Frente a trescientas personas, Tuyeta le clava una daga de utilería a Romío. Cae el telón. Romío no se levanta.",
  FISCAL:"fiscal", CHARS, BGLABELS, EVIDENCE, EVIMG, EVX, PROFILES, INV, CROSS, SCRIPT};
})());
