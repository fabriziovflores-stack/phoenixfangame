# ACTA CERO — guía para Claude Code

El dueño del proyecto **no programa**: escribe y diseña. Explícale los cambios en español simple,
sin jerga, y prueba siempre el juego completo antes de dar algo por terminado.

## Qué es
Juego de juicios en HTML/JS sin dependencias ni build. Se abre `index.html` y funciona.
Los scripts son clásicos (no módulos) y comparten ámbito global; **el orden de carga importa**:
`js/casos.js` → `casos/caso1.js` → `casos/caso2.js` → `casos/caso3.js` → `js/audio.js` → `js/sprites.js` → `js/assets.js` → `js/engine.js`
→ `js/investigacion.js` → `js/musica.js`.

**Varios casos:** cada `casos/casoN.js` se registra como `CASOS.casoN = (()=>{ ...; return {titulo, numero, intro, CHARS, ...}; })()`.
`useCase()` (js/casos.js) copia sus datos a las variables globales que usa el motor. La portada tiene botones
para elegir caso; cada caso guarda su partida aparte (`actacero_casoN_v1`). Personajes sin hoja de arte usan el
dibujo provisorio por código (`look` en CHARS). Lugares sin fondo muestran un cartel (`BGLABELS` del caso).

## Pantalla
**Versión HD = POST-PROYECTO** (pedido del dueño): está hecha pero guardada; `HD_DISPONIBLE=false` en js/casos.js esconde los botones
y el juego queda solo en NDS. Para retomarla, poner `true`. **Dos versiones** (botones en la portada, se guarda en `actacero_hd`): **NDS** = 256×192 con píxeles marcados (como la DS) y **HD** =
el doble (512×384) con los dibujos originales. En HD los lienzos miden el doble y el dibujo sigue en coordenadas 256×192 (`HD`, `hdSrc` en
js/casos.js). Imágenes HD en `assets/hd/`: fondos, cine, muebles y `pruebas/foto2324-grande.png` sueltos; los personajes van en **una hoja por
personaje** (`assets/hd/atlas/<quien>.png` + índice `assets/hd/atlas.js`, para no pasar el límite de archivos al publicar).
Para rehacerlos: `python3 herramientas/hd.py <quien>` (busca cada cuadro chico en las hojas de `arte-original/` y lo recorta al doble;
cuerpo del cuadro de boca cerrada + boca del de boca abierta) y luego `python3 herramientas/hd_atlas.py`. Los cuadros sueltos quedan en
`assets/hd/personajes/` (ignorada por git). Sin original exacto (jueza base/smile/talk, Chayo annoyed, Aurelio think, muebles del juzgado)
se usa el cuadro chico ampliado. Si falta una imagen HD, el juego usa la normal.
Formato Nintendo DS: dos pantallas 4:3. La escena se dibuja a **256×192** y se amplía con píxeles
marcados. Cambio de cámara = **corte directo** del fondo, sin fundido. **Tiempos (pauta del dueño, tabla `T` en engine.js):** letra 35 ms
(rápido 20, nervioso 50 si la cara es sweat/worried/panic, drama 75 en revelaciones); coma 100; punto 180; «...» 450;
`[p]` 450; cambio de cámara en el juicio 150 antes de hablar; personaje nuevo: fundido 300 (`ENTRADA_MS`) + 120 y habla;
animación previa 250; revelación (`sfx:"badum"` o `pos:"rayos"`) 650 de silencio; cambio de ubicación 750 (fundido a negro);
tarjeta de día 1100; mazo del inicio del juicio 1300. Una línea puede forzar `speed:"rapido"|"nervioso"|"drama"` o un número.
El dueño quiere el juego **pausado**. Al llegar por primera vez a un lugar
(cada día) sale el letrero de fecha · hora · lugar escrito letra por letra (`locCard`; `fecha`, `hora`, `paso` en INV.diaN).
El tecleo puede reemplazarse en «Mi música» (`sfx_lugar`).
**Letra:** «Igiari» de Caveras (la de Ace Attorney DS, con tildes, ñ, ¿ ¡ « »), en `assets/fuentes/igiari/` (licencia CC BY-NC-SA: sin fines de lucro y con crédito, ver docs/creditos.md; redistribuir la carpeta completa). Es la letra de todo el juego salvo los botones. En el cuadro de diálogo va a **16 px de la pantalla DS** (`6.25cqw`: un cuadradito de la letra = un píxel, como en la DS; a otro tamaño se ve borrosa), con el cuadro al estilo de la DS en español (video de referencia del dueño, `fragmento.mp4`): ancho completo, oscuro translúcido con borde fino gris claro, nombre en pestaña chica morada-azul. Al empezar un testimonio, su título sale en naranja centrado en el cuadro («- Título -», línea con `titulo:true`). La vida son cinco «!» azules (`assets/hud/vida.svg`); al perder una, parpadea y desaparece. Caben 3 renglones: una frase más larga se **parte sola en dos cuadros** (`partirFrase` en engine.js: corta en el último punto que deje caber la primera parte, si no en una coma, si no en un espacio; el jugador toca para ver el resto).
**Personajes fuera del juzgado** (lugares sin mueble delante: sala de espera, investigación): se usan los **dibujos de cerca** (`assets/cerca/<quien>.png` + índice `assets/cerca/atlas.js`, hechos con `python3 herramientas/cerca.py` desde los cuadros HD originales: 30 % más grandes, píxeles parejos, ya ubicados en la pantalla). `ALTURA` en ese script = a qué altura queda la cabeza de cada uno (pedido del dueño: Bárbara más alta que Chayo); nunca deja a la vista el corte de la cintura. Agrandar el dibujo chico deformaba los píxeles: no hacerlo. Si un cuadro no tiene versión de cerca, el normal se baja hasta el borde (`--baja` en style.css). (Se probó subirlos y difuminar el borde de abajo: al dueño no le gustó; no repetir.) El cuadro de texto es un poco más oscuro (`rgba(10,9,16,.72)`). Al agregar o cambiar caras: rehacer HD (`hd.py`, `hd_atlas.py`) y luego `cerca.py`. La vida solo se ve en el juicio (`vidaVisible`).
**Juzgado nuevo (como en Phoenix, `arte-original/juzgado-v2/`, `herramientas/juzgado_v2.py`):** fondos dorados, mesa de la defensa = solo el borde (la del dueño), fiscalía = defensa en espejo, mesas bajas (borde a ~84 % del alto). En defensa, fiscalía y estrado se usan los **dibujos del juicio** (`assets/juicio/`, `JUICIO_ATLAS`, `python3 herramientas/cerca.py ambos` hace cerca + juicio): mismo tamaño grande, centrados y corridos a su puesto por CSS (`data-cerca="2"`); la cintura siempre queda bajo la mesa. Al rehacer hojas grandes, correr `python3 herramientas/webp.py` (el juego carga las hojas en **.webp** sin pérdida, 37 % más livianas; los .png quedan para las herramientas) y subir `VER_GRANDE` en engine.js. **Jueza:** fondo y mesa del dueño (`arte-original/juzgado-v2/jueza-fondo.webp`, `jueza-mesa.webp` → `assets/fondos/juez.png`, `assets/muebles/juez.png`, al final de `juzgado_v2.py`, solo a 256×192).
**Vista general del juzgado** (`pos:"sala"`, capas del dueño en `arte-original/sala/`, `herramientas/sala.py` → `assets/sala/`): fondo → jueza chiquita → su mesa → Justo, Penna (y el testigo si el `negro` trae `testigo:"quien"`) → mesas, estrado y cuerdas (`SALA_POS` en engine.js). Justo, Penna y el público de adelante son figuras dibujadas por el dueño (`arte-original/sala-figuras/` → `python3 herramientas/sala_figuras.py` → `assets/sala/fig-*.png`; dónde se paran: `SALA_FIG`; el público va chiquito en los balcones de arriba, ya armado en `assets/sala/publico.png`). Sale al abrir cada juicio: `{cmd:"negro", pos:"sala", hold:1400}` antes del mazo (`hold` = cuánto se queda mirando); suena el murmullo del público (`murmullo.mp3`). La vista se dibuja siempre con las capas al doble (`assets/hd/sala/`, lienzo de 512×384 vía `bgRes`): chica se veía borrosa. El mazo (`gavel`) es un dibujo vectorial (`GAVEL_SVG` en engine.js) que golpea tres veces.
**Rendimiento:** al elegir el caso se precargan las hojas de todos sus personajes y la vista general (`precargarHojas`). La música va a 128 kbps.
**Sensación de consola (estudiada del original, código propio):** el temblor salta a posiciones al azar cada 2 cuadros (`shake(fuerza,ms)`: 0 suave 1 px, 1 normal 3 px, 2 fuerte 7 px; daño y quiebre = fuerte); `anim:"tremble"` (tiritar) dura solo esa frase: al empezar la siguiente se quita; la burbuja de ¡Objeción!/¡Un momento! dura 1000 ms, entra con doble destello blanco, la pantalla entera tiembla fuerte los primeros 650 ms (los destellos tapan los primeros 300: tiene que seguir después) (pedido del dueño: «que se mueva como en el fragmento») y esconde el cuadro de texto; en el contrainterrogatorio no se retrocede antes de la primera declaración (◀ oculto); la vida entra deslizándose desde la derecha al aparecer. Además: tras una burbuja el cuadro de texto sube deslizándose (`subeCuadro`); la flecha ▼ rebota rápido; el barrido de cámara dura 260 ms (`PAN_MS`); el veredicto cae letra por letra desde grande con golpe y destello; sonidos de menú sintetizados propios (`SFX.ok`, `atras`, `hoja`, `pestana`) al abrir/cerrar el expediente, cambiar de pestaña, pasar de página y pasar de declaración.
**Ritmo del ¡Protesto! (medido cuadro a cuadro del video del dueño, `fragmento.mp4`):** burbuja con doble destello y la música cortada en seco → un instante en el testigo → barrido → el que protesta queda en pose **sin cuadro de texto** (`T.trasBurbuja` 450 ms) → si la frase trae golpe en la mesa (`anim:"slam"` o `[a=slam]` al inicio), golpe + la prueba presentada aparece en la esquina (`T.trasGolpe` 500 ms; antes salía encima de la burbuja) → sube el cuadro y habla; Objection! entra tras el golpe. La primera reacción del testigo a una contradicción lleva destello y sacudón (`sacudeTestigo`, `sacudon:true`). `CAJA_ESPERA` mantiene el cuadro escondido mientras tanto. Al acertar un `senalar`, el «¡Toma ya!» deja el cuadro como antes.
Capas de la pantalla superior: fondo (`#bg`) → personaje (`#spr`) → mueble (`#desk`) → caja de texto.

## Formato del guion (`casos/caso1.js`, `casos/caso2.js`)
- `CHARS`: personajes (nombre visible, voz, posición: defensa/fiscalia/estrado/juez).
  Las claves internas son históricas: `ines` = Justo (protagonista), `testigo` = Llavín, `gerardo` = perfil de Llavín.
  `eduardo` = Eduardo Estuardo, investigador (aparece al final del Caso 1).
- `EVIDENCE` (expediente inicial) y `EVX` (pruebas que entran durante el caso). `read` = lectura inicial.
- `CROSS`: contrainterrogatorios. Cada declaración: `text`, `press` (líneas al presionar),
  `contra` (id o lista de ids de la prueba correcta) + `contraLines`, `adds` (agrega una declaración oculta, marcada `hidden:true`; hoy: Llavín «partí para la sala» → «ventana desde la calle»),
  `ends:true` (presionar esa declaración cierra el contrainterrogatorio), `mood`, `fiscal:[líneas]` (lo que dice Penna tras presionar
  esa declaración; si no hay, sale una del repertorio `FISCAL_PRESS` del caso, por turno: Penna interrumpe en cada presión).
  `early:{ids,lines}`: prueba correcta pero antes de tiempo; se muestran esas líneas sin castigo (hoy no se usa).
  `endsAfterLoop:true` en un testimonio sin contradicción = termina al completar la vuelta, pero solo cuando ya salieron sus declaraciones ocultas (hoy no se usa). **Pauta del dueño:** todo testimonio debe tener algo que encontrar; si no hay contradicción, una declaración oculta que sale al presionar (Ricky: «el segundo disparo sonó detrás de Leonel»; Bárbara oficina: «le expliqué qué pasa con una propiedad cuando su dueño muere»). `trampa:{ids,lines}` en una declaración = prueba tentadora pero equivocada, con castigo y líneas propias (hoy: contrato a Bárbara). `loopHint`: pista de Chayo al completar la primera vuelta (o la vuelta N con `hintLoops:N` en el testimonio); una línea con `ifHidden:"id"` solo sale si esa declaración sigue oculta.
- `DIRECT`: interrogatorios directos (la fiscalía pregunta, el jugador puede objetar). Cada pregunta: `text`,
  `a` (respuesta), `bad` (id del motivo en `OBJ_REASONS` si es tramposa), `ok` (objeción acertada), `miss`
  (pista si la deja pasar; la pregunta se repite sin castigo), `noObj` (comentario si objeta una pregunta limpia). `coach` = consejo que se muestra una sola vez después de la pregunta (tutorial).
  Motivo equivocado u objetar una pregunta limpia = penalización (`DIRECT_LINES`).
  **Pauta del dueño (como en Phoenix):** equivocarse en los momentos clave del juicio (presentar, elegir) quita vida (`damage:true`); `soft` solo fuera del juicio o en momentos íntimos.
- `SCRIPT`: lista de pasos. Una línea es `{who, mood, pose, anim, text}`. Comandos: `music`, `location`,
  `gavel`, `cross`, `direct`, `choice` (elegir respuesta, sin penalización; una opción con `then:[líneas]` es un camino propio y no se repite; con `pierde:true` se pierde el juicio de una vez y «Reintentar» vuelve a esa pregunta), `reacciones` (`list:[[quién,emoción],…]`, `ms`: se ve a cada uno sin texto, uno tras otro), `present` (presentar prueba o perfil),
  `breakdown`, `verdict`, `end`, `negro` (fundido a negro y vuelta, `ms`, `pos` = escena vacía al volver; sirve para llamar
  a un testigo: jueza «Llamaremos a…» → negro → el testigo aparece con `wait:ms` y saluda), `cine` (`img`, `text`, opcional `sfx`/`flash`/`shake`: imagen a pantalla completa (se dibuja al doble, 512×384),
  en `assets/cine/`; originales en `arte-original/cine/`. Además: `pan:{ms,desde,hasta}` = imagen más alta que la pantalla que la cámara recorre de arriba (0) a abajo (1); `anims:[{src,n,x,y,w,h,ms,loop,delay}]` = tiras de cuadros encima de la imagen (chorro de café, taza que rueda); `parpadeo:true` = tubo que titila; `gris:true` = recuerdo en blanco y negro con viñeta, grano y destello al entrar; `who` = alguien habla sobre la imagen sin verse; `text:""` + `auto:ms` = toma muda sin cuadro de texto; `recuerdo:false` = sin el sonido de recuerdo), `senalar` (`img`, `area:[x,y,ancho,alto]`, `ayuda`, `wrong`: la imagen ocupa la pantalla de arriba
  y hay que tocar el punto exacto; fallar quita vida; `zonas:[{area,wrong}]` da una respuesta propia según dónde tocó; hoy: tocar la bodega en el plano grande de la galería, `assets/pruebas/plano-galeria-grande.png`, dibujado con `herramientas/plano_galeria.py`). `present` con `soft:true` no castiga: al fallar muestra `wrong` y repite. `ordenar` (`palabra`, `extra` = letras de relleno; todo se mezcla al azar, `molde` con `{}`, `titulo`, `ayuda`, `wrong`): arriba el reverso de una foto a contraluz y abajo letras para tocar en orden; fallar no castiga (hoy: «LEONEL y yo, 2002» con el flash de Chayo, Caso 2, Día 4).
- **Ritmo como en la DS** (ver el video de referencia del dueño): dentro del texto, `[p]` = pausa, `[m=emoción]` = cambia la cara
  a mitad de frase, `[a=slam|hit|tremble]` = animación, `[s]` = temblor, `[f]` = destello. Los «...» se escriben lento.
  Cuando alguien interrumpe (burbuja o golpe en la mesa) y cambia la cámara entre defensa/estrado/fiscalía, hay un **barrido**
  rápido (`PAN_MS` en engine.js; 0 = todo corte directo; `pan:false` en una línea lo evita). `pos:"rayos"` = primer plano
  dramático con rayos azules. Al terminar un testimonio la escena se oscurece. Al empezar un testimonio cae el letrero dibujado «Testimonio del Testigo» (`assets/hud/titulo-*.png`, `logoCard`); antes de un
  contrainterrogatorio o un interrogatorio de Penna, el letrero rojo sale arriba y **al mismo tiempo** el enfrentamiento en la pantalla de abajo
  (`logoCard(img,título,fin,true)`; recreado del video de referencia del dueño: el letrero entra partido en dos mitades, brillo,
  nombre escrito en franja oscura, sale separándose en diagonal; abajo destello blanco al final. Caras de Justo y Penna en dos franjas, `assets/hud/vs_*.png`, recortadas con `herramientas/vs.py`).
  La **primera vez** que sale cada letrero en la partida **no se puede saltar**: la música se calla y suena `testimonio.wav`; dura lo mismo que ese sonido (`LOGO_MS`). Desde la segunda vez es más corto (`LOGO_CORTO`) y se salta tocando la pantalla (decidido con el dueño, para no cortar el ritmo). Etiqueta de esquina: Testimonio /
  Contrainterrogatorio / Interrogatorio. Preferir cuadros cortos y reacciones breves («¡¿Q-qué?!», «Mmm...»).
- En una línea: `evidence:"id"` hace entrar la prueba al expediente (el juego se detiene, baja el panel y
  espera al jugador); `read:["id","nueva lectura"]` reinterpreta una prueba; `damage:true` penaliza;
  `music:null` corta la música; `auto:ms` = la línea pasa sola después de escribirse (sin tocar); un `present` sin `soft` puede traer su propio `wrong` (con `damage`); `phone:true` = la persona habla por teléfono (no se la ve, nombre con 📞); `confetti:true` lanza confeti sobre la escena; `show:"id"` muestra en grande una prueba que ya está en el expediente. `sale:true` deja la escena vacía (alguien se fue); `voz:true` = se oye a alguien que no está en escena (sin 📞). `desc:["id","texto"]` cambia el texto de la ficha (se guarda en `G.notes["desc:id"]`). `[r]texto[/r]` = rojo. Un texto que empieza con `(` es pensamiento (letra celeste). Solo en Justo la boca queda quieta; en los demás es un susurro y la boca se mueve.
- `INV` (investigación; formato completo al inicio de `js/investigacion.js`): `{cmd:"invest", ref:"dia1"}` abre la
  investigación: lugares con Examinar / Hablar / Presentar / Moverse; termina cuando se cumple `done` (pruebas/marcas).
  `req:{flags,ev,not}` condiciona lugares, personas, temas y objetos. En `present`, la clave `"id:again"` es lo que dice la persona si se le muestra la misma prueba otra vez, y `id:{req, lines, no}` hace que la prueba solo sirva cuando se cumple `req` (si no, dice `no`). **Silencio**: un tema con `silence` se rompe
  presentando pruebas en orden (`steps`); fallar quita vida (en la investigación nunca baja de 1).
  En líneas: `flag:"x"` marca algo, `meet:"id"` agrega un perfil marcado `hidden:true`.
  **Examinar = tocar el lugar** (como en la DS): cada objeto lleva `area:[x,y,ancho,alto]` en coordenadas 256×192; se toca
  la **pantalla de arriba** (el cuadro de texto se esconde mientras se examina; la mirilla es `#mira`). Sin fondo dibujado o sin `area`, se usa una lista. **Una sola persona por lugar**
  (si hay varias en `people`, se muestra la primera cuyo `req` se cumple). En la investigación **a Justo no se le ve**:
  sus líneas se leen sobre el lugar o sobre la persona presente.
  **Los lugares se abren de a uno**: cada lugar tiene `req` atado a una conversación o hallazgo (el dueño no quiere todo
  abierto desde el inicio), Justo dice adónde ir, y al abrirse sale el aviso «🚶 Nuevo lugar».
  **Como en Phoenix (video de referencia del dueño, `fragmento2.mp4`):** con el menú, las listas o examinando, la pantalla de arriba queda limpia (sin cuadro de texto); la vida no se ve en la investigación salvo durante un **Silencio** (`G.silencio`); Moverse muestra la miniatura de cada lugar (con más de 3, en grilla de 3 columnas: `#controls.muchos`); los temas ya conversados llevan ✔ verde.
  **💭 Pensar** (botón de la investigación): Justo dice qué le falta, usando `hints` del día ({idPruebaOMarca: texto}).
  Los archivos de index.html llevan `?v=<versión>` para que el celular no use copias viejas.
  Cada persona de un lugar reacciona a Justo: `hello` (la primera vez que la ve, también si aparece más tarde)
  y `back` (al volver al lugar). En la investigación, quien habla queda en el fondo del lugar actual, no en su puesto del juzgado.
  `{cmd:"card", t1:"— Día 1 —", t2:"Investigación"}` muestra la tarjeta de día. `breakdown` acepta `who` y `seq`
  (lista de emociones que se pasan como animación; Malva usa `c3`…`c8`, su hoja de colapso, sin boca animada).
- **Expediente al estilo DS** (`openRecord`/`renderRecord`): grilla 4×2 con el nombre de la elegida arriba; tocarla otra vez abre su ficha
  (dibujo, nombre, `tipo`, `origen` y abajo `desc`), con ◀ ▶ para pasar de una a otra. **Las fichas dan datos, no conclusiones** (pauta del dueño:
  que el jugador infiera); la lectura solo aparece cuando el juicio la cambió (`read` en una línea → `G.notes`). Al presentar: primero ¡Objeción!,
  la prueba aparece arriba después.
- Una prueba con `ver:"ruta.png"` muestra el botón «🔍 Ver en grande» en el expediente: la imagen ocupa la pantalla de
  arriba (`verPrueba`). El plano de la casona (`assets/pruebas/plano.png`) se dibujó a partir de los hechos del caso.
- Emociones disponibles por personaje: ver `AMAP` en `js/engine.js`. Si usas una que no existe, cae a `normal`.

## Reglas de escritura (del dueño; ver `docs/brief-de-guion.md`)
- Construir primero la verdad y planificar de atrás hacia adelante. Misterio justo: toda pista aparece antes de exigirla.
- Ninguna confesión reemplaza a la demostración. La fiscalía es competente. La jueza exige prueba para cada afirmación.
- Una idea por cuadro de texto, **máximo ~120 caracteres**. Chilenismos moderados. Sin chistes en los momentos dolorosos.
- Después de cada prueba nueva, alguien la comenta (humor o pista al pasar).
- El Caso 1 es tutorial: **solo juicio**. La investigación se estrena en el Caso 2.

## Arte
Las hojas de personajes son cuadrículas 4×4 sobre verde croma, en **pares**: boca cerrada / boca abierta.
Proceso (scripts en `herramientas/`, escritos para un entorno puntual: adaptar rutas antes de usarlos):
1. Quitar el croma. 2. Cuadro «hablando» = cuadro de boca cerrada + solo la boca del otro (así el cuerpo no tiembla).
3. Igualar el tamaño y la posición de la cabeza entre emociones. 4. Reducir a 256×192 con color de 15 bits.
Pruebas del Caso 1 con ilustración del dueño (`arte-original/pruebas-caso1/`: fotos de Chayo, martillo, cinturón y su reverso, escena): `python3 herramientas/pruebas_caso1_arte.py` (lo llama también `pruebas_caso1.py`).
Los PNG de `assets/` ya están procesados: se dibujan tal cual.
Justo (**siempre mira a la derecha**): base/smug/sweat/shock/think/point de `arte-original/justo-perfil-b.png` (+ `justo-apunta.png`,
cuadros `ap1`…`ap16` para levantar el brazo; hoy salen de la hoja `arte-original/justo-apunta-v3.png` (la v2 era `justo-apunta-v2.jpg`) con `herramientas/justo_apunta2.py`, que también arma `point`/`pointTalk`; su versión grande: `X2=1 OUT=<carpeta> python3 herramientas/justo_apunta2.py` y luego `SOLO=ines HD_EXTRA=<carpeta> python3 herramientas/cerca.py ambos`, con la misma carpeta de las caras E y F. En el juicio el brazo estirado no cabía y la mano quedaba fuera: antes de `cerca.py` se corre `python3 herramientas/justo_brazo.py <carpeta>` (en los cuadros donde el brazo se pasa, Justo se echa un poco atrás y la manga se acorta; la mano no se toca), y en el juicio Justo va 28 px más a la izquierda en su lienzo (`CORRE_JUICIO` en cerca.py) con el CSS devolviéndolo a su lugar («Justo en el juicio» en style.css), para que el borde del lienzo coincida con el de la pantalla). Hojas nuevas 4×2 en pares exactos:
`justo-v2-b.png` (cruzado, serious, sad, confused), `justo-v2-c.png` (slam, hit, relieved, angry2), `justo-v2-d.png` (ld1–ld4 =
animación de ponerse los lentes y tomar el papel; papel y papelThink en pares). Se procesan con
`ANCHOR=cell REFK=<1|5> FACER=1 SHEET=… GX=4 GY=2 TABLA=justoB|C|D HH=110 HEADY=… python3 herramientas/penna4.py CARPETA <tam> 0 -45`
(tamaño/posición igualados al `base.png` actual: cabeza arriba en y=13, ancho ~58). Sus dibujos grandes (juicio y de cerca) sin pasar por la versión HD: el mismo comando con `X2=1` y otra carpeta (sale al doble, 512×384) y luego `SOLO=ines HD_EXTRA=<esa carpeta> python3 herramientas/cerca.py ambos` (hoy así se hicieron las hojas E y F: nuca, decidido, sombra, desesperado, frente, farol, idea, conmovido). Sin dibujo grande, una cara sale más chica en el juzgado. Emociones: ver `AMAP.ines` (think = brazos
cruzados, confused, serious, sad, relieved, hit = golpeado por la objeción); poses `point`, `papel`, `papelThink`, `slam`.
Los cuadros vienen corridos a la izquierda para que el brazo al apuntar salga entero; el CSS (`#sprite[data-who=ines]`) compensa.
Penna (mira a la izquierda): cinco hojas 4×2 en pares exactos, `arte-original/penna-v6-a…e.jpg`:
A base/proud/cafe/point · B shock/sweat/angry/facepalm · C cross/think/stop/respect · E smug/twirl/pull/hair (se arregla el bigote,
se tira y se saca un pelo) · D de frente (frente_base/smile/cafe/shock, para fuera del juicio). Se calibran al mismo tamaño
con `ANCHOR=cell REFK=1 SHEET=… GX=4 GY=2 TABLA=pennaA…E HH=110 HEADY=19 python3 herramientas/penna4.py CARPETA <tam> 0 <dx>`
(tamaños y dx en el historial de git; cabeza arriba en y=20, nuca en x=167, ancho ~40). Emociones: ver `AMAP.fiscal`
(proud = mentón arriba, respect = reconoce con respeto); poses `point`, `cafe`, `cruzado`, `alto`, `bigote`, `tirar`, `pelo`.

Llavín (`testigo`): hojas animadas 4×4 `arte-original/llavin-gestos.jpg` (k1–k16: llaves, cruzar brazos, parpadeo) y
`llavin-colapso.jpg` (b1–b16: colapso), procesadas con `herramientas/llavin_anim.py` (calzadas a `base.png`; `blink.png` = solo los ojos
cerrados pegados en la cara actual). Pose `llaves` (sube y hace sonar las llaves; al hablar alternan k5/k6; **al dueño no le gustó: no se usa**), `cry` = b14/b13 (llora con la gorra),
`breakdown` con `frames:[...]`, `ms`, `cae` (cuadro donde se desploma). Las declaraciones de un testimonio también aceptan `pose`.

**Víctor Fallas** (`fallas`, fiscal del **Caso 1**; reemplaza a Penna en ese caso, Penna sigue en el Caso 2): **solo usa las hojas `arte-original/fallas-v2-a.webp` y `-b.webp`** (4×2 en pares; pedido del dueño: se borraron todos sus dibujos antiguos de `fallas.jpg`, la corbata al viento y sus poses). Caras: `v2altivo` (= base/talk; normal, smug, disdain, proud, lecture), `v2serio` (serious, glare, down, think), `v2nervioso` (sweat), `v2furioso` (angry), `v2shock`, `v2lentes` (glasses), `v2risa` (laugh), `v2derrota`. Gestos: hojas `fallas-v2-g.webp` (g_apunta, g_alto, g_gemelo, g_corbata) y `-h.webp` (g_dedo, g_lentes, g_golpe, g_golpeado): `BOCA=entero python3 herramientas/hoja.py arte-original/fallas-v2-g.webp fallas 4x2 .330 145.3 -15.7 "g_apunta:1/2,…"`; poses `point`, `alto`, `cuff`, `corbata`, `dedo`, `lentes`, `slam` y caras `golpeado`/`hit` (ver `AMAP.fallas`). Mira a la derecha: en la fiscalía el juego lo da vuelta (`flip`; en la vista general `SALA_POS.fallas`, sexto valor = 1). Comandos:
`BOCA=entero python3 herramientas/hoja.py arte-original/fallas-v2-a.webp fallas 4x2 0.332 132.2 -9.9 "v2altivo:1/2,v2serio:3/4,v2nervioso:5/6,v2furioso:7/8"` (hoy con escala .3088, x 131.9, y -8.2; la hoja b con .3088 136.2 -9.8: achicados para que la cabeza calce con los demás) y `BOCA=entero python3 herramientas/hoja.py arte-original/fallas-v2-b.webp fallas 4x2 0.332 136.8 -11.6 "v2shock:1/2,v2lentes:3/4,v2risa:5/6,v2derrota:7/8"`; luego copiar v2altivo(Talk) a base/talk. Lo que NO funcionó (no repetir): armar caras con piezas sueltas sobre una cabeza en blanco, y cabezas sueltas pegadas sobre un cuerpo.
**Bocas de los personajes nuevos (Fallas, Chispita, Tito, Plateado, Toro, `HOJA_PY` en cerca.py):** se hacen con `BOCA=entero` (el cuadro de boca abierta completo, calzado por la cara: así baja la mandíbula) y cerca.py NO les vuelve a recortar la boca (el recorte fijo los dejaba con la mandíbula quieta o sin abrir la boca). Además cerca.py les limpia el borde (restos del verde) y les pone un contorno oscuro de 1 píxel como el de Justo (`contorno`). Todo personaje nuevo hecho con hoja.py va en `HOJA_PY`.
**Fiscal de cada caso:** `FISCAL:"fallas"` en el caso (js/casos.js → global `FISCAL`);
el motor lo usa en las protestas automáticas, el interrogatorio directo, el enfrentamiento (`vs_<fiscal>.png`) y la vista general.
**Tamaño (pedido del dueño): todos los personajes nuevos deben calzar con los demás** (cabeza del mismo tamaño que la de Llavín, Tadeo o Penna; comparar antes de dar por listo). Escalas actuales: Chispita .365 (y 19.8; rayo igual; ring .263 y -0.6), Tito .378 (y 15.3, hoja `tito-v2.png`), Plateado .399 (y 6.35), Toro .331 (y 6.96). **Personajes del Caso 1 «Caída final»** (hojas del dueño en cuadrícula pareja sobre verde): `herramientas/hoja.py <hoja> <quien> <GX>x<GY> <escala> <x> <y> "nombre:cerrado/abierto,…"`
recorta cada celda, la pone en el mismo lugar de la pantalla y arma el hablar pegando solo la boca (calzada por la cara); escribe chico y HD.
Después: `hd_atlas.py`, `peq_atlas.py`, `cerca.py ambos` y los .webp. Comandos usados:
`BOCA=entero FACE=1 … chispita.jpg chispita 4x4 .5 128 36 "base:1/2,happy:3/4,surprise:5/6,sweat:7/8,down:9/10,cry:11/12,beg:13/14,angry:15/16"`,
`… chispita-rayo.jpg chispita 4x4 .5 128 36 "rayo1:1,…,rayo16:16"`, `… chispita-ring.jpg chispita 2x3 .36 128 8 "ring:1/2,ringFist:3/4,ringPoint:5/6"`,
`FACE=1 … tito.jpg tito 4x4 .46 128 48 "base:1/2,happy:3/4,proud:5/6,sweat:7/8,shock:9/10,sad:11/12,cry:13/14,think:15/16"`,
`FACE=1 … plateado.jpg plateado 4x2 .42 128 6 "base:3/4,drama:1/2,shock:5/6,down:7/8"`, `BOCA=entero FACE=1 … toro.png toro 2x3 .36 128 6 "base:1/2,serious:3/4,laugh:5/6"` (El Toro: la hoja del dueño venía sobre blanco, `toro-original.png`; `toro.png` es la misma con el fondo pasado a verde, rellenando desde los bordes de cada celda salvo el de abajo, donde está el cuerpo cortado). Chispita: pose `rayo` (entra con rayo1–rayo11, `TRANS.chispita`),
poses de ring `ring`, `puno`, `apunta` (solo en el gimnasio). El animador no tiene dibujo (habla con `voz:true`).
Sonidos sintetizados del caso: `campana` (¡DING!), `clank` (llave inglesa), `bzz` (chicharra), `publico`.
Tadeo: `arte-original/tadeo-carta.jpg` (4×4) → `c1`…`c16` con `herramientas/tadeo_carta.py` (calzado a `down.png`; sube de a poco para que el mesón del locutorio no tape la carta). Pose `carta` (entra con c1–c12: se saca el gorro y saca la carta; habla con c13/c14) y pose `gorro` (c15/c16: sin gorro, triste). Pasar de `gorro` a `carta` repite la animación: no hacerlo.

Chayo (Rosario «Chayo» Catalán, practicante y acompañante de Justo; **reemplazó a Coté**, que ya no existe): dos hojas 4×2 en pares
exactos, `arte-original/chayo-v2-a.png` (normal, happy, surprise, think) y `chayo-v2-b.png` (worried, smug, annoyed, point):
`FRONT=1 MOUTHDX=4 SHEET=… GX=4 GY=2 TABLA=chayoA|chayoB HH=110 HEADY=22 python3 herramientas/penna4.py CARPETA 30 0 0`.
Hablar = el cuadro de boca abierta completo, alineado. Todas sus emociones del guion se reparten entre esas 8 (ver `AMAP.chayo`);
`camara`/`foto`/`lentes` hoy no tienen dibujo propio (la cámara ya cuelga en su diseño). Voz femenina.

## Pantalla de abajo (HUD)
**Hoy se usa la versión 2** (pedido del dueño: el panel anterior le disgustaba): estilo DS dibujado con código al final de `css/style.css` («Pantalla de abajo v2»): fondo azul con rayas finas, barra oscura arriba (letrero con punto naranja, sonido, guardar y «Expediente» dorado), botones grandes color crema con borde oscuro (Presentar/Protestar en naranja-rojo), al avanzar un botón redondo ▶ al centro (toda la pantalla sirve). Letra Igiari, la misma de los diálogos (6.25cqw los botones, 4.6875cqw lo chico). El diseño anterior sigue en los archivos de abajo por si se quiere volver.
Diseño anterior del dueño en `assets/hud/` (originales en `arte-original/hud/`): `panel.jpg` (fondo 4:3 armado del panel), `botones.png`
(Examinar/Mover/Hablar/Presentar × normal/encima/apretado/apagado; clase `hudimg k0..k3`), `brillo.png` (8 cuadros), `expediente.png`,
`dialogo.png` (recuadro de continuar), `flecha.png`. El letrero de arriba a la izquierda (`#hudlabel`) dice Investigación / Juicio / etc.

## Música
Archivos del juego en `assets/musica/` (`MUSIC_GAME` en assets.js; recreaciones del dueño, ver docs/creditos.md): `interrogatorio` =
Moderato, `allegro` (contrainterrogatorios tensos), `logica` (suena sola cuando la jueza pide deducir, `choice`), `objecion` (suena
sola al acertar una contradicción o una prueba), `persecucion` = Cornered, `corte` = Trial (abre el juicio), `espera` = Courtroom Lobby, `suspenso` = Suspense (cinemáticas, entrada de Penna en el Caso 1),
`detencion` = Jailer's Elegy (locutorio del Caso 2). `tristeza` = Brokenhearted Maya (quiebre triste de Llavín en el Caso 1). `verdad` = Telling the Truth, `variacion` = Pursuit ~ Cornered (Variation) (golpe final: al presentar la lona, ¡Objeción! + golpe en la mesa en silencio, y en la frase siguiente entra con el zoom mientras Justo habla; suena sin cortes hasta el veredicto).
En una línea, `zoom:true` (con `pos:"rayos"`) = primer plano que se acerca de golpe mientras el personaje habla; si la línea siguiente también lleva zoom, se mantiene.
`{cmd:"zoom", who, mood, pose, music, ms}` = primer plano de golpe sobre rayos con la música que entra en ese instante (sin texto, no se salta).
**Pauta del dueño:** primer testimonio de cada testigo = Moderato; cuando sube la tensión = Allegro; el testimonio suena con su canción
desde la primera lectura. **Sistema de música del dueño (estilo Ace Attorney):** la música no cambia por cada clic (presionar, expediente o prueba equivocada no la tocan;
si se pide la que ya suena, no se reinicia). **Objeción acertada:** la música se corta EN SECO; si Justo golpea la mesa en la primera frase, Objection! entra justo después del golpe (pedido del dueño), y si no, Justo dice su primera frase en silencio y en la
segunda entra Objection! (`conMusica`; no poner `music:null` en esa primera frase: impide que entre Objection!; si la primera frase trae su propia `music`, se respeta). Cambio con burbuja o `cut:true` = corte seco;
cambios de escena = fundido. **Penna contraataca** = corte + Suspense (o silencio). **Cornered** solo como premio (las pruebas encajan);
**Cornered Variation** solo en la escalada final (la lona). `investigacion` = Investigation ~ Opening (Caso 2). `victoria` = **tema de victoria compuesto por el dueño** (`assets/musica/victoria.mp3`): suena desde «No culpable» **hasta el final del caso** (pedido del dueño: después del veredicto no se cambia ni se corta la música en el epílogo). Todas las canciones son versiones con instrumentos originales de DS (SSEQ) que aportó el dueño. **Cornered, Cornered Variation y Telling the Truth no se interrumpen**: mientras suenan, Objection!/Logic and Trick no entran (`MUSICA_TENSA`).
`present` acepta `music` (null = silencio) y `choice` acepta `pickMusic` (al elegir bien); `breakdown` con `keepMusic:true` no corta la música.
Al cambiar de canción (o a silencio) la que termina se apaga con un **fundido** (`FADE_MS` en audio.js; dos reproductores `musicEls`).
Para probar: si solo cambia `casos/casoN.js`, basta recorrer ese caso; si cambia `js/`, recorrer todos.
Un lugar de la investigación puede tener su propia `music` (vuelve la del día al salir). Sin archivo, cada tema cae a la melodía sintetizada
(`TRACKS` en `js/audio.js`, con `TRACK_ALIAS`). El jugador puede elegir canciones de su dispositivo
en «🎵 Mi música» (portada; `js/musica.js`, guardadas solo en su navegador con IndexedDB). También opcional: archivos en `musica-local/` (ignorada por git,
nunca se sube ni se publica) activando `MUSICA_LOCAL` y `MUSIC_FILES` en `js/assets.js`. Si falta un archivo, suena la melodía propia.

## Sonidos
Efectos en archivo en `assets/sonidos/` (`SFX_FILES` en js/assets.js; código abierto según el dueño, ver `docs/creditos.md`):
daño, golpe, prueba nueva, recuerdo (cinemática), revelación (nueva lectura), golpe en la mesa, error, grito (quiebre)
y `badum` (golpe dramático: se pone a mano en una línea con `sfx:"badum"`), `drama` (Dramapound, más fuerte: `sfx:"drama"`), `knock` (mazo de la jueza), `foto` (cámara de Chayo, `sfx:"foto"`); `hit` (anim:"hit") usa `shock.mp3`.
Voz de los diálogos: `assets/sonidos/blip.mp3` (creado por el dueño; `BLIP_FILE`), con el tono de `voice` de cada personaje.
Voces femeninas (`VOCES_FEM` en audio.js: Chayo, Zoila, jueza, Malva, Bárbara) usan `assets/sonidos/blip_f.wav` (`BLIP_F_FILE`).
Objeción y testimonio: `objecion.wav` y `testimonio.wav`. **Voz de Justo** (ElevenLabs, del dueño): cuando la burbuja es de Justo (`who:"ines"`) suena una mezcla ya hecha de su voz con `objecion.wav` debajo: `justo-protesto-mix.mp3` (objeción), `justo-momento-mix.mp3` («¡Un momento!») y `justo-tomaya-mix.mp3` («¡Toma ya!») (`SFX_FILES.justoObj`/`justoHold`/`justoTake`, `vozJusto` en engine.js). Mezcla con ffmpeg: voz con graves cortados, presencia +4 dB en 3 kHz y compresor; objeción −7 dB con un hueco en 1,2–2,5 kHz para que no tape la voz y bajando sola cuando él habla (sidechain); las voces sueltas `justo-protesto.mp3`/`justo-momento.mp3` quedan como originales. El «¡Protesto!» de Justo **corta la música en seco** (salvo Cornered/Variation/Telling the Truth); si al volver al testimonio o a la pregunta nadie puso otra canción, vuelve la de antes (`MUS_VUELVE`, `vuelveMusica`). **¡Toma ya!** (pedido del dueño): al presentar una prueba fuera del contrainterrogatorio (`present`, también la prueba equivocada), la burbuja de Justo pasa sola de «objecion» a «tomaya» (`tomaYa` en engine.js); también al acertar un `senalar` en el juicio (tocar el plano o la foto; `grito:false` lo evita; en la investigación no grita); en el contrainterrogatorio sigue «¡Protesto!». **Burbujas dibujadas por el dueño** (`arte-original/burbujas/burbujas-dueno.png` → `assets/burbujas/protesto.png`, `un-momento.png`, `toma-ya.png`, recortadas del fondo verde azulado; cubren casi toda la pantalla de arriba, sin girar). **Golpe en la mesa** = `deskslam.mp3` (Desk Slam del dueño, sin el silencio inicial). **La música espera el golpe:** si una línea con música nueva trae `anim:"slam"` o `[a=slam]`, la canción entra 380 ms después del golpe (`MUS_TRAS_GOLPE`, `GOLPE_MUS_MS`). El cuadro de texto ya no vuelve a subir solo: la clase `sube` se quita al terminar. Los demás siguen con `objecion.wav`. Estos tres son recreaciones del dueño, que declara tener permiso
(ver docs/creditos.md). Todo se puede reemplazar desde «Mi música».
El tecleo de los letreros sigue sintetizado (el archivo que se ofreció era el de Ace Attorney; se usa solo vía «Mi música»).
Orden: archivo elegido por el jugador en «Mi música» → archivo del juego → sonido sintetizado.
Los artefactos publicados tienen un tope de 512 archivos: los cuadros chicos de personajes se publican juntos en **una hoja por personaje** (`assets/personajes/atlas/<quien>.png` + `assets/personajes/atlas.js`, `python3 herramientas/peq_atlas.py`; en el repo siguen sueltos porque las herramientas los usan; al rehacer, subir `VER_PEQ` en engine.js; las caras `face.png` siguen sueltas); los fondos, muebles y cinemáticas HD se sacaron de ahí (la versión HD está apagada; al retomarla, volver a subirlos). Al publicar cambios, subir el número `?v=` de index.html y prueba-final.html. Los dos artefactos publicados (juego y prueba) tienen sus propios archivos: una imagen nueva hay que subirla a **los dos** (a la prueba le faltaban los personajes del Caso 2 y por eso Tadeo no aparecía).

## Guardado
`localStorage`, clave `actacero_casoN_vX` (X = `guardado` del caso; el Caso 1 va en `v3`: subirlo cuando el guion cambie de forma, para que una partida vieja no caiga en otro punto). Guarda el paso del guion, pruebas, lecturas y penalizaciones.

## Cómo probar
**Siempre antes de publicar**, aunque el cambio sea mínimo: `for f in js/*.js casos/*.js; do node --check $f; done` y abrir el
juego tocando «Nueva partida» (un error de sintaxis en un archivo deja el juego sin arrancar).
`prueba-final.html` = el juego con atajos (`SALTOS`) a momentos clave de los dos casos (Caso 1 «Caída final»: sala de espera, los cuatro testimonios, tocar el plano, clímax, las botas, «Apúnteme» (tocar la bota), «¿Por qué esa noche?» y la reconstrucción); no toca la partida guardada. Al cambiar el guion, revisar que cada atajo siga cayendo donde dice.
No hay tests en el repo. Antes de entregar: recorrer el caso completo (ruta ganadora, una prueba equivocada,
una respuesta equivocada y la derrota) con un navegador automatizado y confirmar que no hay errores de consola.

## Siguientes pasos sugeridos
1. Caso 2 = **v14 «versión simple»** del dueño (10 de diciembre de 2026; la v11 está en el historial de git). La verdad, la cronología y las
   cuatro vueltas están al inicio de `casos/caso2.js`. Día 1 investigación (locutorio → casona → oficina/pieza/vecino → comisaría) · Día 2 juicio:
   Estuardo «tiroteo de frente» (autopsia: nuca) → Penna interroga a Tadeo → Aurelio «ventana» (plano) → «melena» (perfil de Tadeo: rapado)
   → todos miran a Bárbara → «¡Yo lo maté!» · Día 3 investigación (Tadeo confiesa; Chayo y el flash; bala en el marco, Ricky y la llave de cruz,
   Malva con el termo y la frazada; contrato en Hoteles Mirador) · Día 4: Tadeo «confiesa mal» (autopsia, luego pistola; Penna protesta junto
   con Justo) → Ricky (llave de cruz; tacitas en el espejo; perfil de Chayo) → ¿quién disparó primero? → Bárbara (video) → presentar el libro de
   cuentas → Malva (perfil/plano: tacitas; plano: el fondo) → foto + flash (`ordenar` LEONEL) → libro (S. F.) → quiebre → Bárbara (contrato dos veces).
   Contradicciones en varios pasos con `sigue`/`revela`/`requiere`. Guardado `actacero_caso2_v2`. Pendiente del dueño: ilustraciones (cinemática,
   espejo con destello, Malva tapando a Tadeo, página del libro de cuentas, lapicera de oro, revólver, llave de cruz).
3. Caso 1 = «Caída final» **v10.1** (13 de diciembre de 2026; guion, auditoría y cambios en `docs/caso1-v10/`; versiones anteriores en el historial de git).
   Lucha libre: «El Toro» Bustos muere en el intermedio; acusado Chispita (**en el juicio siempre habla desde el estrado**, `pos:"estrado"`: pedido del dueño) (encontrado con el cinturón); testigo y culpable Don Tito = Héctor
   «El Badajo» Badajo, ex campeón al que el Toro le quebró la rodilla el 2-XI-1999 (Tito creía que fue accidente; cada aniversario le llevaba
   café en su taza roja; esa noche el Toro le dijo «yo sabía dónde pisar»). La verdad completa está al inicio de casos/caso1.js.
   **Cinemática de apertura** (dibujos del dueño en `arte-original/cine-caso1/`, `python3 herramientas/cine_caso1.py` → `assets/cine/caso1/`): desde la v10.1 el prólogo no identifica al visitante: afuera, pasillo, las tres caras del Toro (habla él, `who:"toro"`), ¡Tunc!, la bota. El café, el Toro en la banca, el golpe y la taza en el suelo **se ven por primera vez en la reconstrucción de Justo, en blanco y negro** (`gris:true`, pedido del dueño). Gimnasio (**mostrar, no contar** — pedido del dueño: la entrada vieja del abuelo de Justo, Chayo, castigada por su editor, le saca una foto «con fecha y hora»,
   Don Tito lo reconoce y le sirve café en la taza roja, Chayo saca la foto 1; a las 22:40, cuando esposan a Chispita y nadie se le acerca,
   Justo se ofrece como defensor) y sala de espera (la jefa le tiró la carpeta y después se la pasó) → «Lo que vi en el intermedio» (autopsia o cinturón) → elección de la jueza → «La Clotilde» (fotos de Chayo:
   llave inglesa) → elección «¿quién pudo tener el martillo?» → tocar bajo el ring en el plano → receso: martillo → «El Toro era mi amigo»
   (reverso del cinturón: placas de campeones) → «El intermedio» (foto de la escena: taza roja) → presentar las fotos de Chayo (la taza
   estaba en su mesa y desapareció; clímax con ¡Objeción! en silencio y Cornered Variation con zoom) → contraataque de Tito y Fallas
   (uno sesenta contra uno noventa y dos, golpe de arriba hacia abajo: Suspense) → presentar la foto de la escena → la jueza no entiende («¿Dónde? Apúnteme») → tocar en la foto la bota
   sin amarrar (`senalar`; estaba sentado) → Telling the Truth entra con la explicación de Justo y sigue hasta el veredicto → Tito y Fallas: «un café no es un crimen, falta el motivo» → presentar el cinturón (2 de noviembre: aniversario de la rodilla, 31 años exactos) → «¿Para quién era ese café?» → **reconstrucción de Justo** (pauta del dueño: la cierra Justo, no la confesión; cada paso con su prueba en pantalla, Tito solo reacciona; remata «¡Usted lo dio!») → quiebre → Tito solo dice lo que nadie más sabía (lo que le dijo el Toro) → absolución. Guardado `actacero_caso1_v11`. **v10.1 (lógica):** las fotos de Chayo se autentican con la tarjeta original (peritaje) y con Tito reconociéndose en la foto; la hora del golpe sale de la autopsia (22:00–22:15), no de las «diez y cinco» de Tito; tras la bota, «¿Qué une al testigo con ese golpe, y no a su cliente?» → el arma (duda razonable, no condena a Tito); hay sala de espera en el receso; T4 a2 = «la tacita no entró a ese camarín» (las fotos ahí dan pista sin castigo); en el plano castigan solo las cuatro zonas que Fallas nombra como revisadas. Quiebre de Don Tito «La cuenta de tres» (idea del dueño):
   `arte-original/tito-quiebre.png` → `q1`…`q16` con `python3 herramientas/hoja.py arte-original/tito-quiebre.png tito 4x4 .378 128 15.3 "q1:1,…,q16:16"`
   (cuadros sueltos: van también en `ART.tito` de js/assets.js y en `AMAP.tito`; `vencido` = q16). `breakdown` acepta `dur` (ms por cuadro),
   `golpes` (cuadros con golpe seco: rodilla y las tres palmadas) y `tiembla:[desde,hasta]`. Pendiente del dueño, imágenes de la pelea (hoy texto sobre negro) e ilustraciones de las pruebas (hoy dibujos provisorios de `herramientas/pruebas_caso1.py`).
4. Caso 3 = **«El último acto»** (**v12 «el muerto que bailó»**, 11 de diciembre de 2026, con la skill v9 y el método documentado de Takumi;
   expediente — verdad, cronología, quién sabe qué, deducciones D1–D12, ruta y auditoría — en `docs/caso3-v12-expediente.md`; v11 y anteriores en el historial de git).
   Teatro El Telón de Aquiles, «Romío y Tuyeta», última función antes de la demolición. Acusado Estrella Fugaz (`estrella`, habla en tercera persona: nunca dice «yo»);
   víctima Fausto Galán (dueño, el Romío de la obra). **Pedido del dueño: lo interesante es que el muerto ya estaba muerto y salió bailando.** **Culpable Telmo**
   (`telmo`, director, 1,92 m, bufanda morada, dice sus acotaciones en voz alta, fue Romío en 1986): mató a Fausto en el foso en el intermedio (22:06), lo subió con
   el montacargas al sepulcro hueco y bailó él con su traje y máscara del 86; la cápsula nueva de Atilio (betarraga y menta, mancha una semana) le reventó en el pecho.
   **Penna nunca cambia de acusado** (siempre Estrella; después, «con un cómplice»): la sospecha sobre otros la levantan la defensa, los testigos y el jugador.
   Día 1 (locutorio → entrada/Telmo → platea/Chayo → escenario/Estuardo y Atilio → concha/Pío, sala verde/Rosa → fiscalía) · Día 2: Estuardo `e1` (fotos: la cápsula
   revienta) y `e1b` (paramédico: sangre seca) → elección «el muerto no recibió la daga» → autopsia (21:55–22:10) → Penna: lo mató antes y un cómplice bailó → Rosa `r1`
   (grabación: el grito no era para Estrella; contestó una voz grave) → señalar el sepulcro en el plano → montacargas → se suspende · Día 3 (escenario/Atilio:
   montacargas → foso/Estuardo: catre, traje bajo el catre → concha/Pío: silencio traje → cuaderno = hoja del 12 → archivo/Telmo: cuaderno de dirección; camarín de Fausto:
   libreto; sala verde/Rosa → locutorio: naftalina y la foto del flash) · Día 4: Atilio `a1` (vanidad: «el traje me queda» → traje o perfil) → Pío `p1` («Yo... pausa»
   → perfil de Estrella u hoja) → Telmo `t1` (apagón de 20 s) y `t2` (el verso que nadie pudo oír → plano) → presentar daga o traje (la bufanda: mancha rosada) → flash
   (Estrella en la sala verde mientras bajan Fausto y la bufanda) → «fue el apuntador» → perfil de Pío u hoja → reconstrucción de Justo → quiebre. Guardado `actacero_caso3_v6`. **Pauta del dueño: una sola contradicción por testimonio** (como en Phoenix: el testigo se corrige y da un testimonio nuevo); nada de «todavía no» (`requiere`).
   Pruebas provisorias hechas con código en `herramientas/pruebas_caso3.py` (grabadora, hoja del 12, flash; la daga de 1986 usa el cuchillo). Plano: `herramientas/plano_teatro.py`.
   **Quiebre de Telmo** «Su última función» (`arte-original/caso3/telmo-quiebre.webp` → `tq1`…`tq16`; `vencido` = tq16, sin bufanda): la hoja viene cortada más arriba que su base, así que se alarga hacia abajo con `python3 herramientas/alarga_hoja.py arte-original/caso3/telmo-quiebre.webp 4x4 80 arte-original/caso3/telmo-quiebre-larga.png 12` y luego `hoja.py … telmo-quiebre-larga.png telmo 4x4 .32 131.4 17.8 "tq1:1,…,tq16:16"` (tq12 se baja 30 px a mano: cae detrás del estrado). **Fausto** (`fausto.webp`, `hoja.py … fausto 4x2 .26 136 8 "base:1/2,grito:3/4,galan:5/6,mascara:7/8"`, BOCA=entero FACE=1). Para hacer sus dibujos grandes sin tocar las hojas HD: `SOLO=fallas,telmo,fausto python3 herramientas/cerca.py ambos` (usa los cuadros grandes sueltos de hoja.py). Pendiente del dueño (arte): foto del flash, hoja del 12, daga de 1986, grabadora.
   **Pauta del dueño (como en el Samurái): los testigos se pasan la pelota** — cada contradicción deja una pregunta que el mismo testigo (o al que él señala) responde en un testimonio nuevo; cada acierto tiene su golpe. **Los desafíos los lanza el rival (Penna, el testigo o la culpable), no la jueza.**
   **Arte del Caso 3 v2 (hojas «con más cuerpo» del dueño, `arte-original/caso3/<quien>-v2.png`, 4×4 sobre verde):** `BOCA=entero FACE=1 hoja.py` con escala pio .40, atilio .385, telmo .365, rosa .355, estrella .435 (la y calza la cabeza con el `base.png` anterior). Caras nuevas: Pío `escucha`/`molesto`, Atilio `nariz`/`anota`, Telmo `lentes`/`risa`. Las animaciones viejas de Estrella (abanico, beso) se borraron: las poses caen en `base`/`guino`. Lo de abajo es la versión anterior.
   **Arte del Caso 3** (`arte-original/caso3/`): Telmo, Pío y Atilio venían sobre blanco: `python3 herramientas/blanco_a_verde.py <hoja> 4x3 <salida>`
   y luego `BOCA=entero FACE=1 hoja.py` (telmo .34 y 18, pio .34 y 18, atilio .33 y 21; Rosa: `rosa.png` 4x4 .32 128 34 "base:1/2,risa:3/4,secreto:5/6,queque:7/8,enojo:9/10,miedo:11/12,triste:13/14,firme:15/16"; emociones en `AMAP.rosa`: smile, laugh, sly, queque, angry, shock, down, serious). Estrella venía en cuadros sueltos con fondo transparente:
   `herramientas/estrella_hoja.py` los junta (la hoja que arma no se sube a git: correrlo antes) y `ALFA=1 BOCA=entero FACE=1 hoja.py arte-original/caso3/estrella-hoja.png estrella 8x4 .20 128 32 …`
   (poses `abanico` y `beso` con animación en `TRANS.estrella`). Fondos: `herramientas/fondos_caso3.py` (escenario, concha, camarinrosa, salaverde,
   archivo, hall, foso, platea, camarinfausto; ya no hay `BGLABELS` salvo la oficina). Pruebas: `herramientas/pruebas_caso3.py` (las fotos de Chayo son provisorias).
   **Apertura:** primero la pausa del intermedio (sala verde: Chayo entrevista a Estrella; pasa Pío sin hablar; se oye a Rosa, a Telmo «¡Pío, esa lamparita!» y a Fausto gritando «¡se acabó!»), y recién después el último acto y la muerte. **Secretos que no se adelantan (pauta del dueño):** la autopsia llega en medio del Día 2 (la trae Estuardo) y que Estrella es hombre: Chayo lo cree mujer («señorita») hasta que en el locutorio Estrella explica «Tuyeta con nuez». **Pauta del dueño para todos los casos: el primer contacto de Justo con el caso es siempre el centro de detención, hablando con el acusado junto a Chayo; ahí empieza la investigación.**
   **Cinemática de apertura** (dibujos del dueño en `arte-original/cine-caso3/`, `python3 herramientas/cine_caso3.py` → `assets/cine/caso3/`: teatro, Tuyeta dormida, danza, beso, daga, telón, hallazgo); **mostrar, no contar** (pauta del dueño): sin narrador, solo imagen, música, sonido y lo que se dice en la obra (Romío susurra «...mía», Tuyeta, el grito del público, que tienen `CHARS` sin dibujo). Como en el Caso 1 (pedido del dueño: nada de cámara suave): cortes entre dibujos (máscara, ojos, mano) y tiras cuadro a cuadro del dueño sobre verde (`llama.png` = solo la llama, puesta sobre cada vela de los dibujos; `mancha.png` = la sangre que crece bajo Romío) y el telón que cae y sube (`cortina`). El motor también tiene `camara`, `niebla`, `haz` y `cuadros` (ver `cine` en engine.js), hoy sin usar. En toda cinemática, una toma muda (`text:""` + `auto`) esconde el cuadro de texto.
   Pendiente del dueño (además de lo de la v12): las dos fotos de Chayo,
   sonidos (telón, aplausos, niebla, abanico, susurro, balanza, caja de música).

## ACTA Engine 0.2 (integración)
Consultar docs/acta-engine.md. Los dos casos usan ACTA.registerCase con el mismo contenido; CASOS sigue disponible. El orden actualizado está en index.html y prueba-final.html. Ejecutar node tests/acta.test.js antes de integrar. Animation Studio está en studio/animation.html. Mantener las pruebas visuales completas descritas arriba.
Un clip `idle:<emoción>` (js/acta/clips.js) reemplaza al personaje mientras está quieto: sus cuadros deben calzar con la cara de esa emoción o el personaje salta al dejar de hablar. La corbata de Fallas (corbata1–8) está a otra escala: quedó como clip `corbata` (no idle) hasta que el dueño haga una hoja de idle desde `base.png`.

## Laboratorio de diálogos (herramienta del dueño)
`herramientas/laboratorio-dialogos/` (ver su README): ejercicios y pruebas A/B para juzgar escenas escritas; `python3 lab.py run|review|report`.
No toca el juego ni la skill. `referencias/` y `ejercicios/` traen extractos en inglés de Ace Attorney, solo como referencia (permitido por el dueño: proyecto personal sin fines de lucro, autorización por correo; ver docs/creditos.md). Se suben al repo; los `resultados/` quedan locales.
Las preferencias (`preferencias/criterio.md`, `aprobadas.jsonl`) las aprueba solo el dueño; no anotar ahí juicios propios.

## Versión nueva HD (rama `claude/trilogy-hd`)
`hd.html` + `js-hd/motor.js` + `casos-hd/` (pantalla 1920×1080, aparte del motor DS). Personajes: `python3 herramientas/personaje_hd.py <carpeta con frames/ y clips/> arte-original-hd/<quien>/gestos.json <quien>`
(Raskolnikov: carpeta `arte-original-hd/raskolnikov/02_ANIMACIONES_CORREGIDAS`). `gestos.json` se escribe a mano mirando los dibujos: qué parte del clip es entrada, base, parpadeo, boca y salida; **los tiempos de los clips del dueño no se inventan ni se cambian**, y la herramienta avisa si algún dibujo queda sin usar. La posición de cada dibujo sale de `manifest_original.json` (`stage.registration`) y del `offset`/`dx` de los clips.
**Ritmo medido en la DS:** 3 cuadros por letra (~50 ms), blip letra por medio, coma 10 cuadros, punto 20. La boca cambia solo cuando suena un blip y se cierra en las pausas; el texto espera a que termine la entrada del gesto. Todos los hombres usan el mismo blip.
`_lugar` en `gestos.json` = [escala, x, y]: todos los personajes quedan con la cabeza del mismo tamaño y el corte de abajo fuera de la pantalla (Justo 1.1, Raskolnikov 1.21, Mentor 1.15; al agregar uno, comparar ojos-mentón). **Mentor** (rizos, barba, chaqueta coral y corbata suelta; los anteriores quedaron sin usar en `arte-original-hd/mentor-anterior/` —sombrero y capa— y `mentor-chaqueta/` —pelo canoso, terracota con `_tono`—): `python3 herramientas/personaje_hd.py arte-original-hd/mentor arte-original-hd/mentor/gestos.json mentor`. Viene en 1440×1080 (`_res` 2.8125; es la resolución ideal para los personajes nuevos) y en dos vistas: en el guion se escribe solo `gesto:"consejo"` y el motor elige `tribunal_consejo` detrás de una mesa o `frente_consejo` en lo demás (`buscaGesto`). En sus dibujos de tribunal el centro del cuerpo está en x=965 y no en 720: por eso `_tribunal` lleva x=-87. Gestos: normal (boca y parpadeo), consejo, pensativo, risa, sorpresa, determinacion, suspiro (pose fija) y `protesto` (mano en pistola, con boca; **solo existe detrás de una mesa**). Fondos en `assets-hd/fondos/` (`fondo:` en una línea del guion).
**Tribunal HD:** `python3 herramientas/tribunal_hd.py` (de `arte-original-hd/tribunal/`). Puestos: `defensa`, `fiscalia` (la defensa en espejo), `estrado`, `ayudante` (mesa al lado de la defensa); cada personaje trae el suyo (`puesto` en `personajes`) y una línea puede cambiarlo (`puesto:"estrado"`). `lugar:"tribunal"` entra al tribunal; `fondo:"ruta"` sale a otro lugar. `barrido:true` = barrido rápido de cámara (solo al interrumpir; lo demás, corte directo). El barrido dura 30 cuadros (500 ms; 650 de defensa a fiscalía): la escena sale con su personaje, la sala pasa borrosa y entra la otra con el suyo ya en pose (`pintaBarrido` en motor.js; `panorama.webp` y `barrido.webp`). Detrás de una mesa se usa `_tribunal` de `gestos.json` en vez de `_lugar`.
