# ACTA CERO — Caso 1: «Caída final» · guion v10.1

Primera producción de TAKUMI Narrative Engine v10 (modo FULL PRODUCTION, configuración C2 con consultas puntuales al corpus de tutoriales).
**v10.1 = revisión quirúrgica** de la v10: misma historia, mismas pruebas, mismos cuatro contrainterrogatorios. Se corrigió la lógica (martillo, hora, inferencias, fotos, conclusión) y se recortó cerca de un 20 % del diálogo obligatorio. El detalle está en `cambios-narrativos.md` (sección 7) y en `auditoria-logica.md` (sección 12).
**Estado: propuesta.** No modifica `casos/caso1.js`. Ningún fragmento del laboratorio se reutilizó literalmente.

## Cómo leer este guion

| Marca | Significado (todo existe en el motor) |
|---|---|
| `JUSTO (sweat):` | Quién habla y con qué cara (`AMAP` de `js/engine.js`). Una pose va como `(pose:point)`. |
| `{…}` después de la cara | Extras de la línea: `slam`, `hit`, `tremble` (animación) · `sfx:badum` · `music:allegro` / `music:null` (corte) · `wait:600` · `show:autopsia` · `evidence:fotochayo` · `read:` (nueva lectura) · `damage` · `pos:rayos zoom` · `objecion` / `tomaya` (burbuja) · `auto:ms` |
| `(texto)` | Pensamiento (letra celeste). Si lo dice Chayo en el juicio, es susurro. |
| `[r]…[/r]` | Texto en rojo. |
| `▸` | Comando o acotación audiovisual: `cine`, `location`, `card`, `negro`, `gavel`, `cross`, `choice`, `present`, `senalar`, `breakdown`, `verdict`. |
| `NARRACIÓN:` | Línea sin personaje (`who:null`). |

Cada línea cabe en un cuadro de texto (≤120 caracteres). Las frases van en el español chileno del caso.

---

## 0. Plan del episodio (resumen; el detalle está en `cambios-narrativos.md` y `auditoria-logica.md`)

### La verdad (no cambia)
Don Tito (Héctor Badajo, 71) fue «El Badajo», campeón de la liga de 1991 al 2-XI-1999, cuando el Toro (18 años, su alumno) le quebró la rodilla y le ganó el título. Tito creyó siempre que fue un accidente y desde entonces, cada año, le lleva al Toro un café en su tacita roja. El 2-XI-2030, cerca de las 22:05, en el camarín, el Toro (sentado, amarrándose la bota derecha) se ríe del café: «Esa noche yo sabía dónde pisar». Tito lo golpea una vez en la nuca con su martillo de bronce. La taza cae. Tito vuelve a su silla, esconde el martillo bajo el faldón del ring y a las 22:31 toca la campana con la llave inglesa. A las 22:25 Chispita encuentra el cuerpo y levanta el cinturón.

*La hora exacta (22:05) es verdad del autor. En el juicio solo se demuestra lo que dicen las pruebas: muerte entre 22:00 y 22:15 (autopsia) y Tito en ese camarín durante el intermedio (su admisión y su taza), a la hora que él mismo dio. Es una inferencia fuerte, no un hecho, y el guion la trata así.*

### Pregunta y alcance de cada bloque
| Bloque | Pregunta | Lo que queda establecido | Tipo |
|---|---|---|---|
| Apertura | ¿Leyó Justo su carpeta? | Causa de muerte: golpe en la nuca; muerte entre 22:00 y 22:15 | Hecho |
| T1 «Lo que vi en el intermedio» | ¿Vio Tito el golpe con el cinturón? | El cinturón no pudo causar la herida; Tito no vio el golpe | Hecho |
| Fallas: otra arma | ¿Dónde estaba el acusado? | Sin coartada, pero nada lo pone con un arma | Hecho / límite |
| T2 «La Clotilde» | ¿Con qué tocó la campana a las 22:31? | A las 22:31 no tenía el martillo. Él dice que lo perdió en el intermedio | Hecho + declaración |
| Autenticación | ¿Las fotos son de esa noche? | Tarjeta original para peritaje; el testigo se reconoce en la foto, «esa noche» | Hecho (admisión) |
| Elección | ¿Quién pudo tener el martillo? | Solo él, **según su propia declaración** | Declaración (Fallas lo marca) |
| Plano | ¿Dónde está el martillo? | Bajo el faldón, junto a su silla | Hecho (receso) |
| Receso | ¿Es el arma? | Cabeza redonda de 4 cm, sangre del mismo grupo; ADN pendiente | Indicio fuerte |
| T3 «El Toro era mi amigo» | ¿Fue luchador? | Mintió; perdió el título la noche del 2-XI-1999 | Hecho |
| T4 «El intermedio» | ¿Entró al camarín? | Una taza roja junto al cuerpo; la suya faltaba de su mesa; él admite que entró | Inferencia → admisión |
| Altura | ¿Pudo alcanzar la nuca? | El Toro estaba agachado amarrándose la bota | Inferencia fuerte |
| ¿Él o el acusado? | ¿Qué une a cada uno con el golpe? | Todo lo que lleva al arma lleva al testigo; contra el acusado solo queda «estuvo solo» | **Duda razonable** (no condena al testigo) |
| Fecha | ¿Por qué esa noche? | 2-XI-1999 / 2-XI-2030: aniversario | Hecho (fechas) + inferencia |
| Reconstrucción y confesión | ¿Qué pasó? | Hipótesis de la defensa, paso a paso con su prueba; la confesión agrega lo que solo él sabía | Confesión (no reemplaza la prueba) |
| Veredicto | ¿Es culpable Chispita? | Absuelto: la prueba en su contra se cayó. Tito queda para otro juicio | Hecho procesal |

### Arco de cada personaje
| Personaje | Empieza | Lo cambia | Termina |
|---|---|---|---|
| Justo | Hincha escondido; cree que defender es «ganar» | Tener que acusar al viejo que le daba café | Entiende que su trabajo es acercarse a la verdad, aunque duela |
| Chayo | Fotógrafa mandada a una nota menor; se avergüenza de haber disparado durante el caos | Su foto «movida» es la que salva al cabro | Decide ella qué foto publica |
| Chispita | Novato que quiere el respeto de su maestro y que nunca pudo tocar el cinturón | Descubre que el hombre que lo consolaba lo dejó caer | Completa su pose por fin |
| Don Tito | Campanero querido, «el de la campana» | Cada mentira cae; su «¡Ding!» y su «m'hija» desaparecen | Dice «Su Señoría» bien por primera vez y se saca el delantal |
| Fallas | Seguro, irónico, rápido | Cada vez que pierde un punto, arma otro con lo que queda | Pide él mismo la absolución y anuncia que acusará a Tito |
| Jueza | Prueba a un novato | Hace ella las preguntas decisivas y recuerda la regla del inicio | Separa la absolución de la condena del testigo |

### Presupuesto de recursos (máximo de usos)
| Recurso | Dónde | Máx. |
|---|---|---|
| Menciones del tata (de Justo o de Tito) | Gimnasio (entrada vieja; pésame de Tito; el Badajo), T3 (un pensamiento). En el epílogo, solo el gesto de guardar la entrada | 4 |
| Pose del rayo | Gimnasio (el Toro la corta), juicio (la jueza la corta), veredicto (completa) | 3 |
| «¡Ding!» de Tito | Gimnasio, estrado, antes de T2. **Desaparece desde T3** | 4 |
| «m'hija» a la jueza | Estrado (dos), T1 (dos). Después de T3 la llama «Señora jueza»; en la confesión, «Su Señoría» | 4 |
| Café / tacita en pensamientos de Justo | Gimnasio (uno), T4 (uno, en la pista) | 2 |
| «Té» de Fallas | T4 | 1 |
| «Once días» | Sala de espera (uno), epílogo (uno, de Fallas) | 2 |
| «¡Cabro...!» de Tito | Solo en «¿Por qué esa noche?» | 1 |
| `sfx:badum` | Prólogo, T2 (llave), T3 (nombre), altura | 4 |
| `sfx:drama` | Prólogo (22:25), «¡Usted lo dio!», frase del Toro | 3 |
| Zoom sobre rayos | Clímax de la taza (dos), bota (uno), «¡Usted lo dio!» (uno) | 4 |
| Chayo corrigiendo a Justo | Solo en las fotos (es su oficio). En el resto se equivoca o pregunta | 1 |

---

# GUION

## PRÓLOGO · Cinemática «22:04»
*Nada en el prólogo identifica a quien entra al camarín: sin el café, sin la taza, sin el martillo, sin la espalda del visitante. Esas imágenes (`cafe`, `toro`, `golpe`, `suelo`) quedan guardadas para la reconstrucción del final, donde se ven por primera vez completas.*

▸ `music: null`
▸ `cine` img `afuera.jpg` · `recuerdo:false` · `sfx:murmullo`
NARRACIÓN: Sábado 2 de noviembre. 22:04.
▸ `cine` img `pasillo.jpg` · `parpadeo:true` · `text:""` · `auto:1800`
▸ `cine` img `cara1.jpg` · `who:toro`
EL TORO: ¡Ja! ¿Otra vez usted? Pase, pase. Y cierre la puerta.
▸ `cine` img `cara1.jpg` · `who:toro`
EL TORO: Todos los años lo mismo. Ya está bueno, ¿no le parece?
▸ `cine` img `cara2.jpg` · `who:toro` · `sfx:hit`
EL TORO: ...¿Qué hace?
▸ `cine` img `cara3.jpg` · `sfx:badum` · `text:""` · `auto:900`
▸ `cine` img `null` · `sfx:slam` · `flash` · `shake:2`
NARRACIÓN: ¡Tunc!
▸ `cine` img `bota.jpg` · `text:""` · `auto:2200`
▸ `cine` img `null` · `sfx:publico`
NARRACIÓN: Treinta y seis minutos antes...

---

## I-1 · EL GIMNASIO
▸ `music: investigacion`
▸ `location`: «Sábado 2 de noviembre de 2030 · 21:28 / Gimnasio del Club Los Halcones / Noche de lucha libre» · pos `gimnasio`

NARRACIÓN: Fila tres. Un joven de corbata sostiene una entrada vieja, amarilla de tanto guardarla.
JUSTO (down): («Para el Justito. La próxima la gritamos juntos».)
JUSTO (smile): (Llegué, tata. Con veinte años de atraso. Y con corbata, por si alguien de la pega me ve.)
CHAYO (pose:camara): Agacha la cabeza. Me tapas medio ring.
JUSTO (normal): ¿No que venías a trabajar?
CHAYO (annoyed): Vengo a trabajar. Mi editor me castigó con «la lucha libre de barrio» por llegar tarde dos veces.
CHAYO (happy) {sfx:foto}: (¡Clic!) Para el álbum.
JUSTO (shock) {hit}: ¡Oye! ¡Esa no! ¡Si alguien de la Defensoría ve eso...!
CHAYO (smug): «Defensor público, hincha secreto». Con fecha y hora: el diario me obliga a imprimirlas en todas.
JUSTO (facepalm): (Ni un mes en el cargo. Y ya tengo prontuario. Con fecha y hora.)

TITO (happy): ¡Arriba, Clotilde! ¡Despierta, mi reina!
▸ `cine` img `null` · `sfx:campana`
NARRACIÓN: ¡DING!
CHAYO (surprise): ¿«Clotilde»? ¿Le puso nombre a la campana?
JUSTO (smile): Se llama así desde antes que yo naciera. Y el que la toca es Don Tito.
TITO (happy): ...¿Y ese flaco de corbata? ¡No me diga! ¡El cabro del café con leche!
TITO (happy): Se me dormía en la tercera pelea. Y el caballero que lo traía me pedía un cafecito «pa' que aguante».
TITO (proud): Con harta leche, mijita, no me mire así. En la lucha libre no se duerme nadie. ¡Ding!
TITO (sad) {wait:300}: ...Supe lo de su tata, m'hijo. Siempre en la fila tres. Siempre el primero en gritar.
JUSTO (down) {wait:400}: ...
TITO (happy): Ya, tome. Por los viejos tiempos.
NARRACIÓN: Don Tito sirve café de un termo rojo en una tacita roja con asa.
JUSTO (smile): (Igual de dulce que hace veinte años. E igual de hirviendo.)
TITO (proud): Mi termo y mi tacita. Treinta y un años conmigo. Donde va uno, va el otro.
CHAYO (happy) {sfx:foto}: (¡Clic!) Usted, la campana y la tacita. Ya tengo título: «El campanero».
TITO (happy): ¡Sáqueme el lado bueno, mijita! ...Es el mismo que el malo, pero peinado.
JUSTO (think): Mi tata decía que el mejor que pisó este ring fue uno al que le decían «El Badajo».
JUSTO (think): Un día no volvió más. Nadie supo por qué.
TITO (smile): Los de antes eran de otra madera, m'hijo. De esos ya no quedan.

ANIMADOR {voz:true · speed:rapido}: ¡Y ahora, desde el rincón rojo... el campeón, el dueño, el único... ¡EL TOOOORO BUSTOS!
EL TORO (normal) {sfx:publico}: Tranquilos, tranquilos. Mi pelea es la estelar, a las diez y veinte. Antes dejo jugar a los niños.
NARRACIÓN: El Toro lleva el cinturón de campeón al hombro y lo palmotea para que lo vea el gimnasio entero.
CHISPITA (pose:ring): ¡Maestro! ¿Vio mi entrada nueva? ¡La ensayé toda la semana!
CHISPITA (pose:rayo): ¡Rayo que no—!
EL TORO (laugh): Ya, ya, guárdate los fuegos artificiales. El título no es para disfraces de pila.
CHISPITA (beg): ¿Me deja tocar el cinturón, aunque sea? Una vez. Para la suerte.
EL TORO (serious): Este no se toca, cabro. Se gana. Y tú todavía no le has ganado ni al Plateado.
TITO (sad): Ya, Rubén. No sea así con el cabro.
EL TORO (normal): A los cabros hay que endurecerlos, Tito. ¿O usted no me endureció a mí?
TITO (sad) {wait:300}: ...Ya no me acuerdo, Rubén.

ANIMADOR {voz:true}: ¡Primera pelea de la noche! ¡El Plateado contra... Chispita!
CHAYO (think): Le apuesto un almuerzo al plateado. Tiene cara de ganador.
JUSTO (smug): Acepto. (Tiene cara de envoltorio de chocolate.)
CHISPITA (pose:puno) {slam}: ¡Esta va por el que me aplauda!
▸ `cine` img `null` · `sfx:publico` · `shake`
NARRACIÓN: Llaves, saltos, una tijera voladora. El público enloquece.
▸ `cine` img `null` · `sfx:slam` · `flash` · `shake`
NARRACIÓN: El Plateado cae a la lona.
▸ `cine` img `null` · `sfx:campana`
NARRACIÓN: ¡DING!
CHAYO (annoyed): ...Ya. Te debo un almuerzo.
EL PLATEADO (down): El Plateado exige la revancha. Y que alguien apriete ese tensor, que casi me mato.
NARRACIÓN {sfx:clank}: Don Tito, sin pararse de su silla, mete la mano bajo el faldón del ring, saca una llave inglesa y aprieta el tensor.
CHAYO (smile): Eso es oficio. Ni se paró.
NARRACIÓN: Chispita le tiende la mano al Plateado. El Plateado lo piensa. Se la acepta.
JUSTO (smile): ¡DALE, CHISPITAAA!
CHISPITA (pose:apunta): ¡Fila tres! ¡Esa fue por usted, el de corbata!

ANIMADOR {voz:true}: ¡Intermedio de veinte minutos! ¡Sopaipillas con pebre en la entrada!
NARRACIÓN: Medio gimnasio se amontona en la entrada. Al otro lado, Don Tito toma su termo y su tacita.
NARRACIÓN: Se va por el pasillo del fondo. Despacio. Cojea.
▸ `music: null`
▸ `cine` img `null`
NARRACIÓN: 22:20. La estelar debería empezar. El animador mira hacia el pasillo.
▸ `cine` img `null` · `sfx:drama` · `shake`
NARRACIÓN: 22:25.
CHISPITA {voz:true · speed:rapido} {tremble}: ¡AYUDA! ¡EL MAESTRO NO SE MUEVE!
NARRACIÓN: Chayo se para con la cámara. La gente que vuelve corriendo de la entrada la empuja contra el ring.
ANIMADOR {voz:true · speed:rapido}: ¡Calma! ¡Calma, por favor! ¡Don Tito, la campana, que se calmen!
▸ `cine` img `null` · `sfx:clank` · `flash` · `shake`
NARRACIÓN: ¡CLANK!
CHAYO (surprise) {sfx:foto}: (¡Clic!) ¡No me empujen! ¡NO ME EMPUJEN!
JUSTO (think): (...¿Esa fue la Clotilde? Sonó como una olla.)
▸ `cine` img `null`
NARRACIÓN: 22:40. Llega Carabineros.
CHISPITA (cry) {speed:rapido}: ¡Yo no fui! ¡Estaba en el suelo! ¡Yo solo levanté el cinturón!
JUSTO (serious): (Lo están esposando. Y nadie se le acerca. Ni sus compañeros. Ni el Plateado.)
NARRACIÓN: Justo mete la mano al bolsillo. Toca la entrada vieja. Después, la credencial.
JUSTO (serious): Disculpe, cabo. Justo Valdivia, Defensoría Penal Pública.
JUSTO (serious): Cristóbal. No digas nada más hasta hablar con tu abogado.
CHISPITA (sweat): ¿Y-y quién es mi abogado?
JUSTO (sweat) {wait:400}: ......Parece que yo.
CHAYO (worried): Justo... es tu primer caso. Y es un homicidio.
JUSTO (serious): Ya sé. Pero alguien se tenía que acercar.
▸ `music: null`
▸ `card`: «Caso 1» / «Caída final»

---

## I-2 · SALA DE ESPERA (antes del juicio)
▸ `music: espera`
▸ `location`: «Lunes 11 de noviembre · 08:40 / Tribunal / Sala de espera» · pos `lobby`

CHAYO (normal): Nueve días sin dormir. Se te nota. ¿La jefa te dejó el caso o te lo robaste?
JUSTO (sweat): Me tiró la carpeta por la cabeza. «¡Once días, Valdivia! ¡Un homicidio!»
JUSTO (smile): Después la recogió y me la pasó. «Usted estaba ahí. Y el cabro no tiene a nadie más.»
CHISPITA (surprise): ¡Don Justo! ¡Vino! ¡El de corbata de la fila tres!
JUSTO (sweat): Más bajo, por favor. Y sin «don». Tengo veintisiete.
CHISPITA (beg): Esa noche todos se alejaron de mí. Usted fue el primero que se acercó.
CHISPITA (down): Después, en la puerta, Don Tito me pasó café en un vasito de plástico. Le temblaban las manos.
CHISPITA (down): «La tacita anda perdida, como yo», me dijo.
JUSTO (normal): Cuéntame el intermedio. Todo. Aunque te parezca tonto.
CHISPITA (down): Me fui a la ducha del camarín de visita. Solo. Como a las diez y veinte me mandaron a buscar al maestro.
CHISPITA (cry): Estaba en el suelo, al lado de la banca. Y el cinturón, tirado al lado de él.
JUSTO (normal): ¿Por qué lo levantaste?
CHISPITA (down) {wait:500}: ...Porque nunca me lo había dejado tocar.
CHISPITA (cry): Fue lo primero que pensé. El maestro ahí, en el suelo... y yo pensando en eso. Qué vergüenza.
JUSTO (normal): ¿Cuánto tiempo llevas en ese gimnasio, Chispita?
CHISPITA (happy): ¡Siete años! Entré a los quince, barriendo la lona. Después me dejaron subirme.
CHISPITA (normal): El que me enseñó a caer fue Don Tito. Con rodilla mala y todo, me acomodaba los pies con la mano.

CHAYO (worried): Justo. Te traje algo. Esa noche saqué fotos mientras pasaba todo.
CHAYO (worried): Mi editor dijo que estaban «muy movidas». A mí me dio vergüenza haberlas sacado. El dedo apretaba solo.
CHAYO (normal) {evidence:fotochayo}: Toma. A lo mejor a ti te sirven.
▸ *El juego se detiene: el panel baja y entra la prueba «Fotos de Chayo (2)» al expediente.*
CHAYO (smug): Míralas en grande. Para algo me subí a una silla.
CHAYO (normal): Tu jefa me dejó sentarme contigo en la defensa. Traje la tarjeta original, por si alguien duda.
CHAYO (worried): Y el testigo de la fiscalía... es Don Tito. Dicen que está destrozado.
JUSTO (down): (Don Tito. Declarando contra el cabro que le enseñó a caer.)

▸ `music: null`
FALLAS (pose:cuff) {wait:500}: Usted debe ser Valdivia.
FALLAS (pose:cuff): Víctor Fallas. Doce años de fiscal. Le ahorro la mañana.
FALLAS (serious): Arma, motivo y oportunidad. Su cliente tiene las tres.
FALLAS (pose:point): El cinturón en la mano. Humillado esa noche frente a quinientas personas. Y solo, veinticinco minutos.
JUSTO (serious): Un cinturón en la mano, fiscal. Todavía no sabemos si es el arma.
FALLAS (pose:corbata): Lea bien su carpeta, joven. Yo leí la mía dos veces.
FALLAS (normal) {sale:true · wait:400}: ...
CHAYO (smug): ¿Ese es el fiscal? Da más miedo que el Toro. Y sin máscara.
JUSTO (sweat): (Sí usa. Se llama corbata.)

---

## C-1 · APERTURA DEL JUICIO
▸ `negro` · `pos:sala` · `hold:1400` (vista general; murmullo del público)
▸ `gavel`
▸ `music: corte`

JUEZA (gavel): Se abre la audiencia contra Cristóbal Leiva, acusado del homicidio de Rubén Bustos.
JUEZA (normal): Abogado Valdivia. Su primera audiencia, según mi registro.
JUSTO (sweat): S-sí, Su Señoría. (¿Se nota tanto?)
JUEZA (serious): Se nota. Tiene la credencial colgada al revés.
JUSTO (shock) {hit}: ¡...!
JUEZA (serious): Una regla, entonces. La fiscalía prueba la culpa. Usted no tiene que probar la inocencia.
JUEZA (serious): Lo que tiene que hacer es mostrarme dónde la prueba de la fiscalía no se sostiene.
CHISPITA (pose:rayo) {pos:estrado}: ¡Rayo que no—!
JUEZA (confused): Acusado. ¿Qué es eso?
CHISPITA (sweat) {pos:estrado}: ...La pose del rayo. Me sale sola cuando me pongo nervioso.
JUEZA (serious): En mi sala no le sale. Fiscal Fallas.
FALLAS (pose:corbata): Seré breve, Su Señoría. El caso también lo es.
FALLAS (serious) {evidence:autopsia}: Sábado 2 de noviembre. En el intermedio de la función, Rubén Bustos muere de un golpe en la nuca.
FALLAS (serious) {evidence:escena}: En el camarín principal. Así lo encontró Carabineros a las 22:40.
JUSTO (down): (Nunca había visto una foto así. No de alguien que vi vivo hace nueve días.)
FALLAS (normal) {evidence:plano}: El plano del gimnasio, para orientarnos.
FALLAS (pose:point) {evidence:cinturon}: Y a las 22:25, el acusado, de pie junto al cuerpo... con esto en las manos.
FALLAS (pose:point): Sangre de la víctima en la placa. Huellas del acusado en la correa.
FALLAS (serious): Lo humilló esa noche delante de todos. Y en el intermedio estuvo solo, veinticinco minutos.
JUEZA (think): Abogado. Antes de seguir, quiero saber si leyó su carpeta.
JUSTO (shock) {hit}: ¡C-claro, Su Señoría! ¡Dos veces! ...Una y media.
FALLAS (laugh): Una y media. Yo, dos. Ya vamos ganando.

▸ `choice` · who `jueza` (serious) · **sin castigo (primera elección del juego)**
JUEZA: Según la autopsia, ¿qué causó la muerte?
- «Lo estrangularon con el cinturón.» →
  JUEZA (disappoint): ¿Estrangulado? La autopsia está en su expediente, abogado. Ábrala y léala.
  JUSTO (sweat): (El expediente. Arriba. ...Leer, Justo. Leer.)
- «Se golpeó al caer del ring.» →
  FALLAS (disdain): ¿Del ring? Murió en el camarín, Valdivia. Al otro lado del pasillo.
  JUEZA (serious): El informe está en su expediente. Revíselo antes de contestar.
- **«Un golpe en la nuca, con un objeto contundente.»** (correcta) →
  JUSTO (serious): Un golpe en la nuca, de arriba hacia abajo. Entre las diez y las diez y cuarto.
  JUEZA (smile): La media lectura alcanzó. Continúe, fiscal.

FALLAS (pose:lentes): La fiscalía no necesita adivinar lo que pasó, Su Señoría. Alguien lo vio.
JUSTO (shock) {hit}: (¡¿Un testigo?!)
FALLAS (pose:cuff): La fiscalía llama a Héctor Badajo, campanero de la liga.
JUSTO (think): (¿Badajo? ...¿Ese es el apellido de Don Tito?)

---

## C-2 · DON TITO AL ESTRADO
▸ `negro` · `ms:800` · `pos:estrado`
TITO (happy) {wait:600}: ¡Buenos días, m'hija!
JUEZA (serious): «Su Señoría», testigo.
TITO (sweat): Perdón. Buenos días, Su Señoría m'hija.
JUEZA (serious): Nombre y ocupación.
TITO (proud): Héctor Badajo. Setenta y uno. Treinta y un años tocando la campana en el Club Los Halcones.
TITO (happy): ¡Ding!, empieza la pelea. ¡Ding!, se acabó. Sin la Clotilde no pelea nadie.
TITO (sad) {wait:400}: Cabro... perdóname. Tengo que decir lo que vi. Aunque me duela.
JUSTO (sweat): (Llora por el acusado. Si hubiera jurado, ya estaríamos perdidos.)
FALLAS (serious): Testigo. Lo que vio en el intermedio. Despacio y en orden.
JUSTO (panic): (¿Y ahora? En la universidad el contrainterrogatorio era un ramo de un semestre. Lo pasé con un cuatro.)
CHAYO (pose:point) {pos:defensa}: (Si algo no te calza, [r]presiónalo[/r]: pídele que lo explique. Preguntar no cuesta nada.)
CHAYO (worried) {pos:defensa}: (Si choca con una prueba, [r]preséntala[/r]. Si fallas, la jueza te anota. Esos «!» de arriba.)
JUSTO (sweat): (¿Y tú cómo sabes eso?)
CHAYO (smug) {pos:defensa}: (Cubrí tribunales dos semanas. Antes de que me mandaran a la lucha libre.)

▸ `cross t1` — **«Lo que vi en el intermedio»** · `music: interrogatorio` (Moderato)

**Primera prueba equivocada (`firstWrong`, sin castigo):**
JUEZA (serious): Abogado. Esa prueba no dice nada contra esa frase.
JUEZA (serious): Es su primera audiencia: esta vez no lo anoto. La próxima, sí.
FALLAS (disdain): Qué generosa, Su Señoría. A mí nunca me regaló una.
JUSTO (sweat): (Una frase. Una prueba que diga lo contrario. Nada de disparar al aire.)

**Pista al completar la primera vuelta (`loopHint`):**
JUSTO (think) {ifHidden:c2}: («Vi al cabro pegarle». ¿Pegarle cómo? Si no se lo pregunto, no lo va a decir.)
JUSTO (think): (Una placa de cinturón contra una nuca... ¿Qué dice la autopsia de esa herida?)

**a** — «En el intermedio me fui al baño. El del fondo, al lado del camarín grande.»
- Presionar:
  JUSTO (normal): ¿Por qué ese? Queda al otro lado del gimnasio.
  TITO (smile): Porque el de la entrada estaba repleto, m'hijo. Todos iban por las sopaipillas.
  FALLAS (disdain): Valdivia. Si va a investigar los baños del gimnasio, avíseme y pido un receso.

**b** — «Como a las diez y cinco oí un golpe seco. ¡Tunc!»
- Presionar:
  JUSTO (normal): ¿Cómo sabe que eran las diez y cinco?
  TITO (normal): El intermedio empieza a las diez. Yo me demoro cinco minutos en cruzar el gimnasio.
  TITO (sad): Por la rodilla. Es de vieja data.

**c** (sad) — «Me asomé a la puerta y vi al cabro pegarle al Toro con el cinturón.» · `adds:c2`
- Presionar:
  JUSTO (normal): ¿Pegarle cómo? ¿Con qué parte del cinturón?
  TITO (proud): ¡Con la placa, pues! ¡La grandota, la del campeón!
  TITO (proud) {slam}: ¡De arriba! ¡En la nuca! ¡Pum!
  JUEZA (shock): Testigo. Mi estrado no es parte de la reconstitución.
  TITO (sweat): Perdón, m'hija. Me entusiasmé.
  FALLAS (pose:cuff): Muy gráfico. Que conste en la declaración, Su Señoría.
  ▸ *Se agrega la declaración c2.*
- Presentar autopsia o cinturón en esta declaración (`early`, sin castigo; el motor lo muestra aunque c2 ya exista, por eso las líneas sirven en ambos casos):
  JUSTO (sweat): (Espera. Aquí dice «con el cinturón». No dice con qué parte, ni cómo.)
  JUSTO (think): (Para que una prueba lo contradiga, primero él tiene que decir cómo. ¿Lo dijo en alguna parte?)

**c2** (proud, oculta) — «Con la placa, de arriba, en la nuca. Así mismito fue.» · `contra: autopsia | cinturon`
- Presionar:
  JUSTO (normal): ¿Con la placa? ¿Está seguro?
  TITO (proud): Como que me llamo Héctor. La placa grande, m'hijo. La cuadrada.
  JUSTO (think): (Cuadrada...)
- **Presentar autopsia o cinturón → T1 acertada (abajo).**

**d** — «El Toro cayó al lado de la banca. No se movió más.»
- Presionar:
  JUSTO (normal): ¿Se acercó a ayudarlo?
  TITO (sad): No me atreví. He visto caer a mucha gente, m'hijo.
  TITO (down): Esa no era una caída de ring.

**e** (sad) — «Del susto me volví a mi silla. No le dije a nadie hasta que llegó Carabineros.»
- Presionar:
  JUSTO (normal): ¿Por qué no avisó a nadie?
  TITO (cry): ¡Porque quiero al cabro, pues! ¿Quién quiere ser el que lo acusa?
  CHISPITA (cry) {pos:estrado}: Don Tito...
  JUSTO (down): (Llora por él. Y con cada lágrima lo hunde un poco más.)

### T1 acertada (`contraLines`)
JUSTO (pose:slam) {objecion · slam}: ¡Con esa placa, no, Don Tito!
JUSTO (pose:papel) {show:autopsia}: La autopsia. La herida de la nuca es [r]circular[/r]. Cuatro centímetros.
JUSTO (pose:papel) {show:cinturon}: Y la placa de este cinturón es un rectángulo de veinte por catorce. Con esquinas.
JUSTO (pose:point): ¡Un golpe con esto no deja un círculo!
TITO (sweat): B-bueno... le daría de ladito, pues. De canto.
FALLAS (pose:cuff): Bien pensado, testigo. De canto, una placa de bronce corta como un hacha, Valdivia.
JUEZA (think): Mmm... ¿Abogado?
JUSTO (panic): (De canto... El canto es una línea. Una línea recta...)
JUSTO (pose:slam) {objecion · slam}: ¡De canto deja una raya! ¡Y esto es un [r]círculo[/r]!
TITO (shock) {hit}: ¡¿Ah?!
JUEZA (serious): Testigo. Una sola pregunta. ¿Usted [r]vio[/r] el golpe?
TITO (sweat) {wait:600}: ......
TITO (sad): Vi al cabro con el cinturón en las manos. Y al Rubén en el suelo.
TITO (sad): Lo del golpe... lo puse yo. Con el susto.
TITO (cry): ¡Pero es lo que tuvo que pasar, m'hija!
JUEZA (disappoint): No me diga lo que tuvo que pasar, testigo. Dígame lo que vio.
FALLAS (serious): Concedido: el testigo completó lo que no vio. Pero esa placa tiene sangre de la víctima, Valdivia.
JUSTO (serious): Porque estaba en el suelo, junto al cuerpo. Mi cliente la levantó de ahí. Lo dijo esa misma noche.
JUEZA (serious) {read:["cinturon","Su placa no pudo causar esa herida."]}: Que conste: el testigo no vio el golpe. Y esa placa no pudo causar la herida.
CHISPITA (happy) {pos:estrado}: ¡Eso, don Ju—!
CHISPITA (down) {pos:estrado}: (Don Tito está llorando.) ...Perdón.

---

## C-3 · EL CONTRAATAQUE DE FALLAS: «OTRA ARMA»
JUSTO (smug): (Sin cinturón no hay arma. Y sin arma no hay caso. Ya puedo ir pidiendo la absoluci—)
FALLAS (pose:dedo) {objecion · music:suspenso · cut}: ¡Objeción!
FALLAS (pose:cuff): Le regalo el cinturón, joven. De recuerdo.
FALLAS (pose:point): Si no fue el cinturón, fue otra cosa. Y esa cosa no estaba en el camarín: alguien se la llevó.
FALLAS (pose:lentes): Su cliente estuvo solo veinticinco minutos, en un gimnasio lleno de rincones. Alcanza para esconder un piano.
CHISPITA (sweat) {pos:estrado}: ¡¿Un piano?! ¡Si yo no toco ni la flauta!
JUEZA (serious): Es una figura, acusado.

▸ `choice` · who `fallas` (pose:point) · **con castigo**
FALLAS: ¿Dónde estuvo su cliente entre las diez y las diez y veinticinco, Valdivia?
- «En la ducha. Hay testigos.» →
  FALLAS (disdain): ¿Testigos? Su cliente declaró que estaba solo. Primera hoja de la carpeta, Valdivia.
  JUEZA (disappoint) {damage}: No afirme lo que no puede respaldar, abogado.
- «En el ring, celebrando.» →
  FALLAS (laugh): El ring estuvo vacío todo el intermedio. Lo vio el gimnasio entero.
  JUEZA (disappoint) {damage}: Abogado. No invente.
- **«No puedo probarlo. Pero nada lo pone en el camarín con un arma.»** (correcta) →
  JUSTO (serious): No puedo probarlo. Estaba solo. Pero estar solo no es estar en el camarín con un arma.
  JUEZA (serious): Estar solo no prueba nada, fiscal. Pero falta un arma. Si alguien sabe algo de ella, este es el momento.

▸ `music: null`
CHISPITA (down) {pos:estrado}: Don Justo... ¿me van a meter preso?
JUSTO (think): (¿Qué había en ese gimnasio antes del intermedio que después ya no estaba?)

▸ `choice` · who `jueza` (serious) · sin castigo
JUEZA: Abogado. ¿Tiene algo que preguntarle al testigo? ¿Sobre qué?
- «Que repita lo que vio.» →
  FALLAS (disdain): ¿Otra vez? Ya se lo desarmó, Valdivia. ¿Quiere desarmarlo de nuevo, más lento?
  JUEZA (serious): Eso ya quedó en acta. Busque algo nuevo.
- «Su relación con la víctima.» →
  JUEZA (serious): Quizás más adelante. Ahora la pregunta es un arma. ¿Qué sabe el testigo de un arma?
  JUSTO (sweat): (Un arma... Algo que estuvo ahí antes del intermedio, y después no.)
- **«Su trabajo esa noche: la campana.»** (correcta) →
  JUSTO (serious): La campana, Su Señoría. Esa noche, después del intermedio, sonó distinta.
  JUEZA (confused): ¿Y usted cómo sabe cómo sonó?
  JUSTO (sweat) {wait:400}: ...Estaba en la fila tres.
  FALLAS (laugh): ¿El defensor es hincha? Eso explica la corbata.
  CHISPITA (happy) {pos:estrado}: ¡Es el más hincha! ¡Gritaba más que mi mamá!
  JUEZA (serious): Anotado. Testigo, cuéntenos su trabajo de esa noche.
  TITO (happy): ¡La Clotilde! Con todo gusto. ¡Ding!

---

## C-4 · «LA CLOTILDE»
▸ `cross t2` — **«La Clotilde»** · `music: allegro`
*Sin pista de Chayo antes: el jugador aplica solo lo que aprendió en T1.*

**Pista al completar la primera vuelta (`loopHint`):**
JUSTO (think): («Todas», dice. Pero a las diez y media esa campana sonó rara. ¿Hay algo que muestre con qué la tocó?)

**a** (smile) — «Treinta y un años con la Clotilde y con mi martillito de bronce.»
- Presionar:
  JUSTO (normal): ¿Cómo es ese martillo?
  TITO (proud): Bronce macizo. Cabecita redonda. ¡Suena como los ángeles, m'hijo!
  JUEZA (serious): El martillo, testigo. Los ángeles no están citados.
  TITO (proud): Así de grande. Cabe en la mano. Cabeza redonda, como una nuez.
  JUSTO (normal): ¿De dónde lo sacó?
  TITO (sad): Me lo regaló don Ramón, el papá del Rubén. Cuando empecé en la campana.
  TITO (sad): Fue bueno conmigo. Tenía sus razones.

**b** — «Cuando no toco, va abrochado en el bolsillo del delantal. Nadie más lo toca.»
- Presionar:
  JUSTO (normal): ¿Y cuando va al baño? ¿Lo deja en la mesa?
  TITO (proud): ¡Ni muerto, m'hijo! Va abrochado. Con presilla y botón.
  TITO (happy): No se cae ni haciendo la vertical. Y yo hacía la vertical, antes.
  JUEZA (confused): ¿Usted hacía la vertical?
  TITO (sweat) {wait:300}: ...Antes, le digo. De joven.
  FALLAS (disdain): La fiscalía no tiene objeciones a la vertical del testigo.

**c** (smile) — «Esa noche toqué todas las campanadas con mi martillito. De la primera a la última.» · `contra: fotochayo`
- Presionar:
  JUSTO (normal): ¿Todas? ¿También la de las diez y media, cuando pidieron calma?
  TITO (happy): ¡Esa también! ¡Bien firmecita!
  FALLAS (disdain): ¿Ahora interroga campanadas, Valdivia? ¿Cito a la Clotilde a declarar?
  JUEZA (serious): No me tiente, fiscal.
  JUSTO (think): (Firmecita... Yo estaba ahí. No sonó a campana. Sonó a olla.)
- **Presentar las fotos de Chayo → T2 acertada.**

**d** — «Después me quedé en mi silla, al lado de la Clotilde, hasta que llegó Carabineros.»
- Presionar:
  JUSTO (normal): ¿No se movió de ahí? ¿Ni un poco?
  TITO (sweat): Con esta rodilla, uno no se para si no es necesario, m'hijo.
  JUSTO (think): (Es cierto. Para apretar el tensor tampoco se paró. Metió la mano bajo el ring, nomás.)

### T2 acertada
JUSTO (pose:slam) {objecion · slam}: ¡Esa campanada no la dio con su martillo!
JUSTO (pose:papel) {show:fotochayo}: Foto uno. 21:30. Usted toca la Clotilde con su martillo de bronce.
JUSTO (pose:papel) {sfx:badum}: Foto dos. [r]22:31[/r]. La misma campana. Pero lo que tiene en la mano es una... [r]llave inglesa[/r].
TITO (shock) {hit · sfx:murmullo}: ¡¿Ah?!
JUEZA (serious): Testigo. Explíquelo.
TITO (sweat): ¡E-es que la Clotilde tiene sus mañas! ¡A veces quiere fierro!
FALLAS (pose:alto) {objecion}: ¡Objeción! Su Señoría, esa hora la imprime una cámara. Se cambia con dos botones.
FALLAS (pose:point): ¿Quién nos asegura que esa foto es de esa noche? ¿Y no de otro sábado? ¿De otro año?
JUSTO (panic): (¡Ugh! ¿Cómo pruebo la hora de una cámara que ni siquiera es mía?)
CHAYO (annoyed) {pos:defensa}: Su Señoría. Las fotos salen de esta tarjeta. La original, con todas las de esa noche, en orden.
CHAYO (normal) {pos:defensa}: Que la revise un perito. Los numeritos se cambian. La tarjeta no miente.
JUEZA (serious): Se peritará. Pero en esta sala hay alguien que sabe si esa foto es de esa noche.
JUEZA (serious): Testigo. ¿Es usted el de la foto? ¿Es esa noche?
TITO (sweat) {wait:600}: ......Soy yo. Esa noche. Con la gente encima, después del grito.
FALLAS (glare) {wait:400}: ...Retiro la objeción. Por ahora.
CHAYO (smug) {pos:defensa}: (Te debía un almuerzo. Ahora tú me debes uno. Estamos a mano.)
JUSTO (pose:point): Don Tito. ¿Dónde estaba su martillo a las diez y media?
TITO (sweat) {wait:300}: Se me... se me perdió, m'hijo. En el intermedio.
JUSTO (pose:point): ¿Se le perdió? ¿Abrochado, con presilla y botón?
TITO (sweat): ¡Si supiera dónde, no estaría perdido, pues!
JUSTO (pose:papel) {show:autopsia}: Un martillo de cabeza redonda se pierde en el intermedio. Y en el intermedio alguien muere de un golpe redondo.
JUEZA (shock) {read:["fotochayo","A las 22:31 tocó con una llave inglesa. El testigo dice que el martillo se le perdió en el intermedio."]}: ¡...!

### Después de T2: ¿quién tuvo el martillo?
▸ `music: suspenso`
FALLAS (pose:alto): Joven, joven. Un martillo perdido no es un arma. Es un martillo perdido.
FALLAS (pose:point): Y si se perdió en el intermedio, cualquiera pudo recogerlo. Su cliente, por ejemplo.

▸ `choice` · who `fallas` (pose:dedo) · **con castigo**
FALLAS: Según lo declarado, ¿quién pudo tener ese martillo en el intermedio?
- «Cualquiera: se le pudo caer en el pasillo.» →
  TITO (proud): ¿Caérseme? ¡Si va abrochado, m'hijo!
  JUEZA (disappoint) {damage}: El testigo declaró que lo lleva abrochado, abogado.
- «Cualquiera: estaba en la mesa, a la vista.» →
  TITO (proud): ¿En la mesa? ¡Nunca! El martillo va en el delantal.
  JUEZA (disappoint) {damage}: El propio testigo dijo lo contrario.
- «El acusado: estuvo en el camarín.» →
  FALLAS (laugh): Gracias, Valdivia. Ya no necesito alegato.
  CHISPITA (cry) {pos:estrado}: ¡¿Don Justo?!
  JUEZA (disappoint) {damage}: Abogado. ¿Está seguro de qué lado está?
- **«Según él, solo él: lo lleva abrochado en el delantal.»** (correcta) →
  JUSTO (pose:slam) {slam}: Lo dijo él: va abrochado y [r]nadie más lo toca[/r]. Si salió del delantal, lo sacó el dueño del delantal.
  TITO (sweat) {wait:600}: ...

FALLAS (pose:point): «Lo dijo él». Usó la palabra del testigo para acusar al testigo, Valdivia.
FALLAS (pose:lentes): Eso no es un hecho. Es una declaración. Y un martillo que no aparece no es un arma.
JUEZA (serious): El fiscal tiene razón. Hay una sola manera de salir de dudas: encontrar ese martillo.
FALLAS (pose:alto): Carabineros revisó el camarín principal, el pasillo, el baño y el camarín de visita. Esa misma noche. Nada.
FALLAS (pose:dedo): ¿Dónde está, entonces? Indíquelo en el plano, joven. Si puede.

▸ `senalar` · img `plano-gimnasio-grande.png` · área correcta: bajo el faldón, junto a la mesa de la campana
- ayuda: «Toca en el plano el lugar donde debería buscarse el martillo.»
- Zonas ya revisadas (camarín principal, pasillo, baño, camarín de visita: el fiscal las nombró una por una):
  FALLAS (disdain): Le acabo de decir que eso se revisó esa misma noche, Valdivia.
  JUEZA (disappoint) {damage}: Escuche antes de señalar, abogado.
- Zona del ring, lejos de la campana (sin castigo):
  JUEZA (serious): ¿Bajo el ring? Es un ring grande, abogado. ¿Qué parte, exactamente?
  JUSTO (think): (¿Qué parte tenía a mano sin pararse de su silla?)
- Cualquier otro punto (sin castigo):
  FALLAS (disdain): ¿Ahí? ¿A la vista de quinientas personas?
  JUEZA (serious): Un lugar concreto, abogado. Donde el testigo pudiera dejarlo sin que nadie lo viera.

**Acierto:**
JUSTO (pose:slam) {slam · music:null · cut}: ¡Debajo del ring! ¡Al lado de la Clotilde!
FALLAS (laugh) {music:persecucion}: ¿Debajo del ring? ¿Y por qué ahí, si se puede saber?
JUSTO (pose:papel): Porque él mismo lo dijo: después del intermedio [r]no se movió de su silla[/r].
JUSTO (pose:papel) {show:plano}: Y el faldón llega al suelo. Debajo, junto a su silla, la caja de herramientas.
JUSTO (pose:point) {show:fotochayo}: De ahí sacó la llave inglesa a las 22:31, sin pararse. Si el martillo tenía que quedar a mano...
TITO (shock) {hit}: ¡...!
FALLAS (sweat): S-Su Señoría, esto es una corazonada. ¡Una corazonada de hincha!
JUEZA (think): ¿Por qué no se revisó bajo el ring, fiscal?
FALLAS (serious): Porque la escena era el camarín. Alrededor del ring había quinientas personas sentadas, esperando declarar.
JUEZA (serious): Una corazonada que se comprueba en veinte minutos. Se ordena revisar bajo el ring. Receso.
JUSTO (bluff): (...Si no está ahí, me como la corbata. La mía y la del fiscal.)
▸ `gavel`

---

## RECESO · SALA DE ESPERA
▸ `music: espera`
▸ `location`: «10:50 / Tribunal / Sala de espera» · pos `lobby`

CHISPITA (sweat): Don Justo... ¿Don Tito le pegó al maestro?
JUSTO (down): No lo sé, Chispita. Sé que no estaba donde dijo que estaba. Nada más.
CHISPITA (down): Cuando yo empecé, me caía como saco de papas. Me dolía hasta el pelo.
CHISPITA (happy): Él me decía: «Barbilla al pecho, espalda redonda, y la palma contra la lona. Que suene, cabro.»
CHISPITA (down): Y yo le pegaba a la lona hasta que me ardía la mano. Y él aplaudía desde su silla.
CHAYO (annoyed): Mi editor ahora quiere «la foto del juicio». Las mismas que me rechazó por movidas.
JUSTO (normal): ¿Se las vas a mandar?
CHAYO (think): No sé. Una cosa es que sirvan acá. Otra es poner la cara de Don Tito en la portada.
JUSTO (sweat): Yo tengo un problema más chico. Si el martillo no está bajo el ring, me como la corbata.
CHAYO (smug): Si te la comes, esa foto sí la publico.
CHISPITA (happy): ¡Yo le paso sal!
▸ `music: null`
NARRACIÓN: Un funcionario se asoma a la puerta. «Se reanuda la audiencia.»

---

## C-5 · REANUDACIÓN: EL MARTILLO
▸ `location`: «11:10 / Reanudación» · pos `juez`
JUEZA (serious): Bajo el faldón del ring, junto a la caja de herramientas, se encontró un martillo de bronce.
JUSTO (smile): (...La corbata se salva.)
JUEZA (serious) {evidence:martillo}: Cabeza redonda de cuatro centímetros. En la cabeza, sangre del mismo grupo que la víctima.
▸ `music: suspenso`
FALLAS (serious): «Del mismo grupo», Valdivia. Mismo grupo no es misma persona.
FALLAS (pose:lentes) {show:autopsia}: O positivo. Lo tiene casi media sala. El ADN tarda semanas.
FALLAS (pose:point): Ese martillo prueba dónde estaba esta mañana. No dónde estaba en el intermedio.
FALLAS (pose:point): Le concedo que el testigo lo escondió. La gente asustada esconde cosas.
FALLAS (pose:slam) {slam}: ¡Pero nada pone a ese hombre en el camarín! ¡A su cliente lo vio el gimnasio entero junto al cuerpo!
FALLAS (pose:cuff): Y un hombre no mata a su patrón de treinta años sin una razón. ¿Cuál sería, Valdivia?
TITO (cry) {tremble}: ¡El Rubén era como mi hijo!
JUEZA (serious): Entonces dígalo en su declaración, testigo. Bajo juramento.
JUSTO (think): (Dos preguntas, entonces. ¿Tenía una razón? ¿Y entró a ese camarín?)

---

## C-6 · «EL TORO ERA MI AMIGO»
▸ `cross t3` — **«El Toro era mi amigo»** · `music: tristeza`
*Desde aquí Don Tito ya no dice «¡Ding!».*

**Pista al completar la primera vuelta (`loopHint`):**
JUSTO (think): («Nunca fui luchador». ¿Habrá quedado escrito en alguna parte quién peleó en esa liga?)

**a** (sad) — «Al Rubén lo conozco desde que era un cabro de diez años, colgado de las cuerdas.»
- Presionar:
  JUSTO (normal): ¿Y quién le enseñó a luchar?
  TITO (sweat): Su papá, pues. Don Ramón. ¿Quién más?
  FALLAS (pose:cuff): La defensa interroga la infancia de la víctima. Avíseme cuando lleguemos a este siglo.

**b** — «Yo nunca fui luchador. Siempre fui el de la campana.» · `contra: cinturon`
- Presionar:
  JUSTO (normal): Chispita dice que usted le enseñó a caer.
  TITO (sweat): ¡De palabra nomás! Treinta años mirando, uno aprende.
  TITO (proud): Es fácil: barbilla al pecho, espalda redonda, y la palma abierta contra la lona. ¡PLAF!
  TITO (sweat) {wait:300}: ...Así me han contado.
  JUEZA (think): Muy bien contado, testigo.
  CHISPITA (down) {pos:estrado}: (Así mismito me lo enseñó. Con la mano en mi espalda...)
- **Presentar el cinturón → T3 acertada.**

**c** (sad) — «Nunca tuve una razón para hacerle daño. Él mandaba y yo tocaba.»
- Presionar:
  JUSTO (normal): ¿Nunca discutieron?
  TITO (sad): Uno no discute con el dueño del ring, m'hijo. Uno toca cuando le dicen.
  JUEZA (serious): No le preguntaron eso, testigo. ¿Discutieron o no?
  TITO (sad) {wait:400}: ...No. Nunca.

**d** (cry) — «Por eso me duele decir lo que dije. Pero yo digo lo que vi.»
- Presionar:
  JUSTO (normal): Lo que vio ya resultó no ser un golpe, Don Tito.
  TITO (cry) {wait:400}: ...Lo que creí ver, entonces.

### T3 acertada
JUSTO (pose:slam) {objecion · slam}: ¡Usted sí subió a un ring, Don Tito! ¡Y no a tocar la campana!
JUSTO (pose:papel) {show:cinturon}: El reverso del cinturón. Aquí están grabados los campeones de la liga.
JUSTO (pose:papel) {sfx:badum}: De 1991 al 2 de noviembre de 1999: [r]Héctor «El Badajo» Badajo[/r].
TITO (shock) {hit · sfx:murmullo}: ¡...!
JUEZA (think): Badajo. Su apellido, testigo.
TITO (sad) {wait:500}: Mi apellido. Lo de «El» lo puso el público.
JUSTO (think): (El Badajo. El mejor, decía mi tata. Y yo tomándome su café a cinco metros, sin saberlo.)
CHISPITA (surprise) {pos:estrado}: ¿Don Tito era... el Badajo? ¿El campeón?
TITO (sad) {wait:600}: Era, cabro. Era.
JUSTO (pose:papel): Campeón hasta el [r]2 de noviembre de 1999[/r]. Y desde esa misma noche, el campeón fue...
JUSTO (pose:papel) {read:["cinturon","Fue de Don Tito hasta el 2-XI-1999. Desde esa noche, el campeón fue el Toro."]}: [r]Rubén «El Toro» Bustos[/r].

### Después de T3
▸ `music: suspenso`
FALLAS (serious) {wait:500}: Eso no está en mi carpeta. Ahí dice «campanero». Nada más.
FALLAS (glare): Testigo. Usted juró decir la verdad. Y le mintió a este tribunal sobre su propia vida.
TITO (sad): Eso no era asunto de nadie, señor fiscal.
JUEZA (serious): Bajo juramento, todo lo que se le pregunta es asunto de este tribunal. Queda anotado.
FALLAS (pose:cuff): Bien. Mintió sobre su pasado. Eso le cuesta su credibilidad. No lo convierte en asesino.
FALLAS (pose:point): Después trabajó treinta y un años para esa familia. Si quería venganza, tuvo once mil noches. ¿Por qué esa?
JUSTO (sweat): (Tiene razón: un rencor no explica esa noche. Primero lo otro, entonces. ¿Entró a ese camarín?)
TITO (sad) {wait:400}: ...Señora jueza. ¿Me deja contar el intermedio? Paso a paso.
TITO (sad): Para que el cabro de la fila tres deje de imaginarse cosas.
JUSTO (awkward): (El cabro de la fila tres soy yo.)
JUEZA (serious): Concedido. El intermedio, testigo. Exactamente como fue.

---

## C-7 · «EL INTERMEDIO»
▸ `cross t4` — **«El intermedio»** · `music: allegro`

**Pista al completar la primera vuelta (`loopHint`):**
JUSTO (think) {ifHidden:a2}: (En la foto de Chayo, el termo y la taza están juntos. ¿Y en el intermedio? Tengo que preguntarle.)
JUSTO (think): (Esa taza roja... ¿Dónde vi yo una taza roja que no estaba en su mesa?)

**a** — «Fui al baño con mi termo. A mi edad, el café va conmigo a todas partes.» · `adds:a2`
- Presionar:
  JUSTO (normal): ¿Y su tacita? En la foto de Chayo está al lado del termo.
  TITO (proud): ¡Donde va el termo, va la tacita, m'hijo! Treinta y un años juntos.
  TITO (proud): Si los dejo solos en la mesa, me los toman. ¡Ni a misa los separo!
  JUEZA (normal): Es razonable. Que conste en el testimonio.
  ▸ *Se agrega la declaración a2.*

**a2** (proud, oculta) — «La tacita anduvo conmigo: en la puerta y en el baño. A ese camarín no entró.» · `contra: escena`
- Presionar:
  JUSTO (normal): ¿Está seguro? ¿Ni un momento?
  TITO (proud): Segurito. Yo no pierdo nada, m'hijo.
  JUSTO (think): («Yo no pierdo nada». Esta mañana se le perdió el martillo.)
- Presentar las fotos de Chayo en esta declaración (`early`, sin castigo: la foto dos no muestra dónde quedó la taza):
  JUSTO (think): (A las 22:31 la taza ya no está en su mesa. Pero él no dijo que volviera. Dijo que no entró al camarín.)
  JUSTO (think): (¿Qué muestra lo que había dentro de ese camarín?)
- **Presentar la foto de la escena → T4 acertada.**

**b** — «Al camarín no entré. Me asomé desde la puerta, nomás.»
- Presionar:
  JUSTO (normal): ¿Seguro? ¿Ni un paso?
  TITO (sweat): Con esta rodilla, ¿para qué voy a entrar donde no me llaman?
  FALLAS (serious): El testigo respondió, Valdivia. No entró. Siguiente.
- Presentar la foto de la escena en esta declaración (`early`, sin castigo; vale antes y después de que exista a2):
  JUSTO (pose:point) {objecion}: ¡En el camarín hay una taza roja, junto al cuerpo!
  FALLAS (disdain): ¿Y? Una taza no camina sola, pero tampoco tiene nombre. ¿Qué dijo el testigo de su taza?
  JUSTO (sweat): (Tiene razón. Primero tiene que decir algo él de su taza.)

**c** (sad) — «Esa noche ni hablé con el Rubén. Hacía años que casi no hablábamos.»
- Presionar:
  JUSTO (normal): ¿Desde cuándo?
  TITO (sad): Desde que se hizo dueño. Los dueños no conversan con el de la campana.

**d** — «Volví a mi silla. Y de ahí no me moví hasta que llegó Carabineros.»
- Presionar:
  JUSTO (normal): ¿Le convidó café a alguien?
  TITO (sad): Al cabro, en la puerta, cuando se lo llevaban. En un vasito de plástico.
  JUSTO (normal): ¿En un vasito? ¿Y su tacita?
  TITO (sweat) {wait:400}: ...Porque la tacita es mía, pues.
  JUSTO (think): (Eso no es una respuesta. Es una puerta cerrada.)

### T4 acertada
JUSTO (pose:slam) {objecion · slam}: ¿No entró? ¡Entonces explíqueme esto!
JUSTO (pose:papel) {show:escena}: El camarín, a las 22:40. Junto a la banca, al lado del cuerpo...
JUSTO (pose:papel): [r]Una taza roja con asa. Volcada. Con café.[/r]
TITO (sweat): ¡E-esa no es la mía! ¡Será del Rubén! ¡De cualquiera!
FALLAS (smug): Hay tazas rojas en todas las cocinas de Chile, Valdivia. Yo mismo tengo dos.
JUEZA (confused): ¿Usted toma café en taza roja, fiscal?
FALLAS (sweat): ...Té. Y eso no está en discusión.

▸ `present` · who `fallas` (pose:alto) · tab pruebas · answer `fotochayo` · `music:null`
FALLAS: ¿Va a acusar a un hombre de setenta y un años por la vajilla? Demuestre que esa taza es suya, joven.
- prompt: «Presenta la prueba que une esa taza roja con Don Tito.»
- Prueba equivocada:
  FALLAS (disdain): ¿Eso une la taza con el testigo? Yo veo loza y nervios.
  JUEZA (disappoint) {damage}: Eso no responde la pregunta, abogado.
- **Acierto (CLÍMAX 1). La burbuja pasa sola a «¡Toma ya!».** El golpe y la burbuja, en silencio; la música entra en la frase siguiente.
  JUSTO (pose:slam) {tomaya · slam}: ¡Con las fotos de Chayo!
  JUSTO (pose:point) {pos:rayos · zoom · music:variacion}: ¡Esa taza no salió de cualquier cocina! ¡Salió de la mesa de la campana!
  JUSTO (pose:papel) {show:fotochayo}: Foto uno, 21:30. En su mesa, el termo... [r]y una taza roja con asa[/r].
  JUSTO (pose:papel): Foto dos, 22:31. Usted ya volvió del intermedio. El termo está. ¿Y la taza que nunca se separa del termo?
  JUSTO (pose:point): ¡No está! ¡Y en el camarín, junto al Toro, hay una igual!
  TITO (sweat): ¡Y-yo...! ¡Se me pudo quedar en el baño!
  JUSTO (pose:point): ¿Y del baño caminó sola hasta el lado del Toro?
  CHISPITA (down) {pos:estrado}: «La tacita anda perdida, como yo». Eso me dijo usted en la puerta, Don Tito. Esa misma noche.
  JUSTO (pose:point) {pos:rayos · zoom}: ¡Usted entró a ese camarín con café, Don Tito! ¡Y volvió sin su taza!
  TITO (cry) {tremble · shake}: ¡Aaah...!

### El contraataque de Don Tito
TITO (proud) {music:null · cut · wait:400}: ...¡Ya está bueno, m'hijo!
TITO (sweat): Ya. Entré. Le llevé un café. ¿Y qué? Míreme. Uno sesenta. Y una rodilla que no se dobla hace treinta y un años.
TITO (sweat): El Rubén medía uno noventa y dos. ¿Cómo le iba a pegar yo en la nuca? ¿De un salto?
JUSTO (shock) {hit · sfx:badum}: ¡...!
▸ `music: suspenso`
FALLAS (pose:point) {show:autopsia}: Golpe en la nuca, [r]de arriba hacia abajo[/r]. A un hombre de uno noventa y dos, de pie, primero hay que bajarlo.
FALLAS (pose:lentes): Su cliente es luchador: lo bota de una llave y le pega en el suelo. El testigo cojea. Haga la cuenta.
JUSTO (sweat) {wait:600}: (...¿Y quién dijo que el Toro estaba de pie?)

▸ `present` · who `tito` (proud) · tab pruebas · answer `escena` · `music:null`
TITO: ¡A ver, m'hijo! ¡Muéstreme cómo, si es tan sabido!
- prompt: «Presenta la prueba que muestra cómo estaba el Toro cuando lo golpearon.»
- Prueba equivocada:
  FALLAS (disdain): Eso no le baja la cabeza a nadie, Valdivia.
  JUEZA (disappoint) {damage}: No responde la pregunta, abogado.
  JUSTO (sweat): (¿Y si el Toro no estaba de pie? ¿Qué estaba haciendo antes de la estelar?)
- **Acierto:**
  JUSTO (pose:slam) {tomaya · slam}: ¡El Toro no estaba de pie!
  FALLAS (disdain): En esa foto está en el suelo, Valdivia. Como todos los muertos.
  JUEZA (think): Yo también veo a un hombre en el suelo. Si usted ve otra cosa, apúntemela en la foto.

▸ `senalar` · img `escena-grande.webp` · área correcta: la bota derecha con los cordones sueltos
- ayuda: «Toca en la foto el detalle que muestra que el Toro no estaba de pie.»
- Zona bota izquierda (sin castigo):
  JUEZA (serious): Una bota bien amarrada. ¿Qué tiene de raro, abogado?
  JUSTO (sweat): (Bien amarrada... ¿Y la otra?)
- Zona taza (sin castigo):
  FALLAS (smug): La taza otra vez. Ya entendimos que el testigo es descuidado con la loza.
  JUSTO (sweat): (La taza ya hizo su parte. Lo que importa ahora es cómo estaba el Toro.)
- Zona banca (sin castigo):
  JUEZA (serious): Una banca. Que haya una banca no dice que alguien estuviera sentado en ella, abogado.
  JUSTO (sweat): (¿Qué muestra que la estaba usando? ¿Qué hace un luchador ahí, antes de su pelea?)
- Cualquier otro punto:
  JUEZA (disappoint) {damage}: Ahí no veo nada que me diga cómo estaba la víctima, abogado.
  JUSTO (sweat): (¿Qué hace un luchador en el camarín, minutos antes de su pelea?)

**Acierto:**
JUSTO (pose:point) {music:verdad}: Aquí. [r]La bota derecha[/r]. Los cordones, a medio pasar. La izquierda, bien amarrada.
FALLAS (disdain): Los cordones se sueltan al caer, Valdivia. Cualquier luchador lo sabe.
JUSTO (pose:point): Se desamarran, fiscal. Pero no se salen solos de los ojales. Esa bota no se alcanzó a amarrar.
JUSTO (pose:point): El Toro se la estaba amarrando para la estelar de las diez y veinte. Inclinado, con la cabeza hacia adelante.
JUEZA (think): Sentado en la banca, o con el pie sobre ella. Da lo mismo: agachado.
JUSTO (pose:point) {pos:rayos · zoom}: ¡Y así, su nuca queda al alcance de cualquiera que esté de pie! ¡Aunque mida uno sesenta!
FALLAS (sweat) {wait:600}: ...De arriba hacia abajo. Sí. Así también calza.

### ¿Él o el acusado?
*Telling the Truth sigue sonando (no se interrumpe).*
FALLAS (pose:point): Agachado, al Toro lo alcanzaba cualquiera. También un luchador que estuvo solo veinticinco minutos.
FALLAS (pose:lentes): Usted le quitó al testigo una imposibilidad. A su cliente no le quitó nada.
JUSTO (shock) {hit}: (¡...! La bota dice cómo. No dice quién.)

▸ `choice` · who `fallas` (pose:dedo) · **con castigo**
FALLAS: ¿Qué une al testigo con ese golpe, y no a su cliente? Una cosa, Valdivia. Una sola.
- «Que Don Tito mintió.» →
  FALLAS (disdain): Mentir no es matar, Valdivia. Si lo fuera, faltarían cárceles.
  JUEZA (disappoint) {damage}: Eso habla de su credibilidad, abogado. No lo une con ningún golpe.
- «Que mi cliente estaba en la ducha.» →
  FALLAS (laugh): ¿Solo y sin testigos? Ya hablamos de eso esta mañana.
  JUEZA (disappoint) {damage}: No repita lo que no puede probar.
- «Que mi cliente no tiene fuerza para un golpe así.» →
  CHISPITA (angry) {pos:estrado}: ¡Oiga! ¡Le gané al Plateado!
  JUEZA (disappoint) {damage}: El acusado discrepa, abogado. Y yo también.
- **«El arma: todo lo que lleva al martillo lleva al testigo.»** (correcta) →
  JUSTO (pose:papel) {show:martillo}: El arma, fiscal. Cabeza redonda, como la herida. Escondida junto a la silla del testigo.
  JUSTO (pose:papel) {show:fotochayo}: En su mano a las 21:30. Fuera de su mano a las 22:31. Y en medio, él con su taza en ese camarín.
  JUSTO (pose:point): ¿Y mi cliente? Lo único que lo unía a un arma era el cinturón. Y el cinturón no pudo causar la herida.
  FALLAS (glare): Indicios, Valdivia. Ni el ADN ha llegado. ¿Pretende que se condene al testigo con eso?
  JUEZA (serious): Aquí no se juzga al testigo, fiscal. Se juzga a quien usted acusó.
  JUEZA (serious): Y contra el acusado le queda que estuvo solo. Ya dijimos lo que eso prueba.
  FALLAS (serious) {wait:600}: ...

### «¿Por qué esa noche?»
TITO (sweat): ...¡Un café no es un crimen, m'hijo! ¡Yo le llevo café a todos los cabros!
FALLAS (serious): Y la fiscalía no retira una acusación por un café, Su Señoría. La defensa probó que entró, y que pudo. No por qué.
FALLAS (glare): Once mil noches. Sigo preguntando. ¿Por qué esa?

▸ `present` · who `fallas` (glare) · tab pruebas · answer `cinturon`
FALLAS: ¿Por qué ese café, Valdivia? ¿Por qué esa noche y no otra? Pruébelo.
- prompt: «Presenta la prueba que muestra qué significaba esa noche para Don Tito.»
- Prueba equivocada:
  FALLAS (disdain): Eso ya lo vimos, Valdivia. Le pregunté por qué esa noche.
  JUEZA (disappoint) {damage}: Eso no responde por qué, abogado.
  JUSTO (sweat): (¿Qué fecha era esa noche? ¿Pasó algo más en esa misma fecha, otro año?)
- **Acierto** (la música sigue: Telling the Truth):
  JUSTO (pose:point) {tomaya}: ¡Porque esa noche era un aniversario!
  JUSTO (pose:papel) {show:cinturon}: «El Badajo», campeón hasta el [r]2 de noviembre de 1999[/r]. La noche en que perdió el título.
  JUSTO (pose:point): El Toro murió el [r]2 de noviembre de 2030[/r]. Treinta y un años exactos.
  TITO (sweat): ¡E-eso es una casualidad, m'hijo! ¡El café se lo llevo a todos!
  CHISPITA (down) {pos:estrado · wait:400}: ...A todos en un vasito, Don Tito. En la tacita roja, solo al maestro.
  CHISPITA (down) {pos:estrado}: Siete años lo vi. Una vez al año, a principios de noviembre. Con la tacita, hasta el camarín grande.
  TITO (shock) {hit}: ¡Cabro...!
  JUSTO (serious): Usted declaró que esa noche [r]«ni habló con el Rubén»[/r]. Pero le llevó la tacita del año.
  FALLAS (think) {wait:500}: ...El mismo día, treinta y un años después. Eso ya no es una coincidencia que la fiscalía pueda defender.

TITO (sweat) {wait:600}: ...Usted no sabe nada de esa noche, m'hijo. Nada.
JUSTO (down) {wait:500}: Tiene razón. No sé lo que se dijeron. Pero sé lo que dicen las pruebas.
JUSTO (down): (Si me equivoco, le arruino lo que le queda a un viejo que me daba café con leche. Si me callo, se lo arruino al cabro.)
JUSTO (determined): Su Señoría. Permítame reconstruir lo que pasó en el intermedio.
JUEZA (serious): Adelante, abogado. Cada paso, con su prueba. Y lo que no tenga prueba, dígalo.

---

## C-8 · LA RECONSTRUCCIÓN DE JUSTO
*Los dibujos que el prólogo escondió (`toro`, `cafe`, `golpe`, `suelo`) aparecen ahora por primera vez, en blanco y negro (`gris:true`). Cada paso muestra su prueba. Justo no da una hora exacta del golpe: da la franja de la autopsia y lo que Don Tito mismo dijo. Don Tito solo reacciona.*

JUSTO (pose:papel) {show:fotochayo}: 21:30. Usted toca la Clotilde con su martillo. En la mesa, el termo y [r]la taza roja[/r].
▸ `cine` img `pasillo.jpg` · `gris` · who `ines`
JUSTO: 22:00. Intermedio. Usted toma el termo y la taza y se va al fondo. Cinco minutos para cruzar, dijo usted.
▸ `cine` img `toro.jpg` · `gris` · who `ines` · `show:escena`
JUSTO: Camarín principal. El Toro, en la banca. Una bota amarrada... y la otra, [r]no[/r].
▸ `cine` img `cafe.jpg` · `gris` · who `ines` · `show:cinturon` · anims `chorro.png`
JUSTO: Usted le sirve café en la taza roja. El café del aniversario, según indica la fecha.
▸ `cine` img `cara1.jpg` · `gris` · who `ines`
JUSTO: Algo pasó en ese camarín. Algo que oyeron solo ustedes dos. Eso [r]no lo dice ninguna prueba[/r].
▸ `cine` img `golpe.jpg` · `gris` · who `ines` · `show:autopsia` · `pan:{ms:1400}`
JUSTO: Lo que sí dicen: entre las diez y las diez y cuarto. Él agachado, usted de pie. Un golpe en la nuca.
▸ `cine` img `golpe.jpg` · `gris` · who `ines` · `show:martillo` · `pan:{desde:0,hasta:0}`
JUSTO: Cabeza redonda, cuatro centímetros. Su martillo. El que «nadie más toca».
▸ `cine` img `null` · who `ines` · `sfx:slam` · `flash` · `shake:2`
JUSTO: ¡Tunc!
▸ `cine` img `suelo.jpg` · `gris` · who `ines` · anims `charco.png`, `taza.png`
JUSTO: La taza cae junto a la banca. El café se derrama. Usted no la recoge.
JUSTO (pose:papel) {show:plano}: Vuelve a su silla con el termo. El martillo, bajo el faldón, al lado de la caja de herramientas.
TITO (cry) {wait:300}: ...
JUSTO (pose:papel): 22:25. Chispita encuentra al Toro y levanta el cinturón. Eso fue lo que usted «vio». Lo mismo que vio el gimnasio.
JUSTO (pose:papel) {show:fotochayo}: 22:31. Le piden la campana. El martillo está escondido. Toca con la llave. [r]¡CLANK![/r]
JUSTO (pose:point) {pos:rayos · zoom · sfx:drama}: ¡Usted no oyó ese golpe desde la puerta, Don Tito! ¡[r]Usted lo dio[/r]!

▸ `breakdown` · who `tito` · frames `q1`…`q16` · `dur:[260,320,380,380,260,300,420,520,380,500,650,450,750,450,900,1300]` · `tiembla:[4,5]` · `cae:10` · `golpes:[6,12,14]` · `keepMusic:true`
*(«La cuenta de tres»: retrocede como golpeado, toma su vieja guardia, le tiemblan los puños, la rodilla le falla y golpea el estrado tres veces, cada vez más débil.)*

---

## C-9 · LO QUE SOLO ÉL SABÍA
TITO (vencido) {wait:900}: ...
TITO (vencido) {wait:600}: ...Se rio de la taza.
TITO (vencido): Treinta y un años llevándole un café. Para que supiera que no le guardaba rencor. Fue un accidente, creía yo.
TITO (vencido) {sfx:drama · shake}: «Deje de traerme café, viejo. Ya está bueno. Esa noche [r]yo sabía dónde pisar[/r].»
TITO (vencido) {wait:600}: No me acuerdo de sacar el martillo. Me acuerdo del ruido.
TITO (vencido): Después vi al cabro con el cinturón en las manos. Y pensé: nadie va a preguntar por el viejo de la campana.
TITO (vencido): No le pido que me entienda, Su Señoría. Le estoy contando lo que hice.
NARRACIÓN: Don Tito se desabrocha el delantal. Lo dobla con cuidado y lo deja sobre el estrado.
CHISPITA (down) {pos:estrado}: ...Usted me enseñó a caer, Don Tito.
CHISPITA (cry) {pos:estrado}: Y esa noche me dio café en la puerta, mientras me llevaban. Por algo que hizo usted.
TITO (cry): Perdóname, cabro. No tengo nada más que decirte. Solo eso.

FALLAS (derrota) {wait:900}: Su Señoría. La fiscalía retira la acusación contra Cristóbal Leiva y solicita su absolución.
FALLAS (serious): Y pide que se remitan los antecedentes del testigo al Ministerio Público. Con el ADN del martillo, cuando llegue.
JUEZA (serious): Así se hará. Contra el acusado quedaban un cinturón que no es el arma y un testimonio que el testigo retiró.
JUEZA (serious): Lo que hizo el señor Badajo lo decidirá otro juicio, con su propia prueba.
JUEZA (gavel): Respecto de Cristóbal Leiva, este tribunal dicta veredicto [r]absolutorio[/r].
▸ `gavel`
▸ `verdict` «NO CULPABLE» · good
▸ `music: victoria` (sigue sin cortes hasta el final del caso)
CHISPITA (surprise) {pos:estrado}: ¿Señora jueza? ¿Ahora sí puedo...?
JUEZA (smile): ...Una vez.
CHISPITA (pose:rayo) {pos:estrado · confetti}: ¡RAYO QUE NO AVISA!

---

## C-10 · SALA DE ESPERA, DESPUÉS DEL JUICIO
▸ `location`: «Lunes 11 de noviembre · 12:30 / Tribunal / Sala de espera» · pos `lobby`

CHISPITA (happy): ¡Don Justo! ¡Le debo una! ¡Le debo veinte!
JUSTO (sweat): Me debes cero. Es mi pega. Y ya te dije: sin «don».
CHISPITA (happy): ¡Venga a la próxima función! ¡En primera fila!
JUSTO (smile): Prefiero la fila tres.
CHISPITA (down): ¿Y quién va a tocar la Clotilde ahora?
CHISPITA (normal): Voy a pedir tocarla yo, en las peleas que no me toquen. Alguien tiene que saber cómo suena.
CHISPITA (down): Barbilla al pecho, espalda redonda... Eso también me lo enseñó él. Eso no se lo devuelvo.
NARRACIÓN: Chispita se despide con la mano y sale corriendo. A medio pasillo se da vuelta y vuelve a despedirse.

FALLAS (serious) {wait:500}: Valdivia.
FALLAS (normal): El juicio del señor Badajo lo voy a pedir yo. Con el ADN y con la prueba completa.
FALLAS (pose:cuff): Y la próxima vez que alguien me traiga una placa de bronce, la mido antes de abrir la boca.
FALLAS (serious): Doce años de fiscal, y hoy aprendí algo de alguien con once días. No se acostumbre.
FALLAS (normal) {sale:true · wait:400}: ...
JUSTO (down): (Esta mañana creía que mi pega era sacar al cabro. Y lo saqué. Pero para eso tuve que hundir a Don Tito.)
JUSTO (down): (Nadie me avisó que acercarse iba a doler tanto.)

CHAYO (annoyed): Mi editor otra vez. Ahora quiere la foto del juicio para la portada.
JUSTO (normal): ¿Cuál le vas a mandar?
CHAYO (think): La del campanero. La de las 21:30.
JUSTO (confused): ¿Esa? ¿Después de todo?
CHAYO (normal): Lo que hizo va en el texto. La foto es de lo que era antes. Las dos cosas son ciertas.
NARRACIÓN: Justo saca del bolsillo la entrada vieja. La mira un momento y la guarda al lado de la credencial.
CHAYO (smug) {sfx:foto}: (¡Clic!) Y esta, para tu jefa. «Defensor público, primera absolución». Con fecha y hora.
JUSTO (shock) {hit}: ¡Chayo!
CHAYO (happy): Me debes un almuerzo. El de hoy, no el de la apuesta.
JUSTO (sweat): ¿No que estábamos a mano?
CHAYO (smug): Estábamos. Pero ganaste. Y el que gana, invita.
NARRACIÓN: FIN DEL CASO 1 — «Caída final».
▸ `end`

---

## ANEXO A · RESPUESTAS GENÉRICAS A UNA PRUEBA EQUIVOCADA EN UN CONTRAINTERROGATORIO (`WRONG`)
*El motor elige una al azar. Ambas quitan vida.*

**Variante 1**
JUSTO (pose:point) {objecion · slam}: ¡Esta prueba contradice esa declaración!
JUEZA (confused) {wait:300}: ...
JUEZA (confused): ¿En qué punto, abogado?
JUSTO (sweat): En el punto... en el punto en que...
JUSTO (panic): (...En ningún punto. Ay, no.)
FALLAS (pose:dedo): Eso no fue una objeción, Valdivia. Fue un estornudo.
JUEZA (disappoint) {damage}: Lo anoto como una objeción infundada.

**Variante 2**
JUSTO (pose:point) {objecion · slam}: ¡Su Señoría, mire esto!
JUEZA (serious): Lo estoy mirando. No veo qué tiene que ver con lo que acaba de declarar el testigo.
TITO (think): Yo tampoco, m'hijo. Y eso que tengo lentes.
FALLAS (disdain): Presentar por presentar no es defender, Valdivia. Es hacer bulto.
JUEZA (disappoint) {damage}: Objeción infundada.
JUSTO (down): (Calma. ¿Qué dijo exactamente? ¿Y qué dice la prueba?)
*Nota: Don Tito no tiene cara `confused`; se usa `think`. Desde T3, para no contradecir la desaparición de sus muletillas, conviene la variante 1.*

## ANEXO B · DERROTA
Al quedar sin «!», el motor muestra (texto general del motor, igual para todos los casos):
JUEZA (serious): La defensa ha perdido toda credibilidad ante este tribunal.
JUEZA (serious): Se declara al acusado...
▸ `verdict` «CULPABLE» → botón Reintentar.

## ANEXO C · FICHAS DEL EXPEDIENTE
Las pruebas no cambian (mismos datos, misma imagen). Solo se propone ajustar dos perfiles:
- **Chispita:** «El acusado. Luchador novato de 22 años. Siete años en el gimnasio, primero barriendo. Alumno del Toro.»
- **Don Tito:** sin cambios («71 años. Campanero de la liga hace treinta y un años. Único testigo.»).

Lecturas nuevas (`read`) durante el juicio. Cada una dice solo lo que quedó demostrado o declarado, no la conclusión:
| Momento | Prueba | Nueva lectura |
|---|---|---|
| T1 acertada | cinturon | Su placa no pudo causar esa herida. |
| T2 acertada | fotochayo | A las 22:31 tocó con una llave inglesa. El testigo dice que el martillo se le perdió en el intermedio. |
| T3 acertada | cinturon | Fue de Don Tito hasta el 2-XI-1999. Desde esa noche, el campeón fue el Toro. |
