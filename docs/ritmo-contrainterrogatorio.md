# Ritmo de contrainterrogatorio — 2026-12-15

Fuente: archivo original script-0.bin (104598 bytes, SHA-256 d5738bcaf798a1e5f7a00be9d19510753f8832589760c9eda09a25c83e67161c), leído directamente con nds-script-format.cjs. Los números de sección son índices desde cero. No se incorporan textos ni recursos comerciales.

## Observaciones del archivo original

- 3 entradas a contrainterrogatorio (secciones 37, 62, 79): 0029(1), 006F con argumento variable, wait(20), speed(2), texto de título, wait(100), paragraph(0002), speed(255), wait(30), hideRecord(0), music. Hay diferencias de fundido antes de cada entrada; no es un ritual idéntico en las tres.
- 22 retornos 0029(2) (secciones 48–58, 69–75, 84–87). Todos tienen hideTextbox(1), 0012 con modo oscuro, wait, selección de personaje/fondo/nombre, 0012(257,1,31), wait(15), 0029(2), salto. En 19: 0012(513,1,31), wait(7). En 3 (48,69,84): 0012(514,1,31), wait(15). La espera explícita total es 22 o 30 cuadros respectivamente. La duración real del blend puede diferir; no hemos analizado ARM9.
- 20 declaraciones (38–47, 63–68, 80–83): selección de personaje, texto, halt(0015). No se ordena fundido entre declaraciones. Una contiene wait(20) dentro del texto (80). El speed(255) anterior a los bloques es observable; su interpretación DS no está confirmada.
- Todos los 50 barridos del BIN llevan wait(30), confirmado en análisis anterior.
- Referencia comparativa GBA: atasro2/pwaa1 src/court.c (QuestioningMain/QuestioningHoldIt/UpdateQuestioningMenuSprites) bloquea la entrada durante blend y usa temporizador 0x40 para Hold It seguido de scroll 0x1E. src/main.c StartHardwareBlend/UpdateHardwareBlend usa modos 1/2 (oscurecer/quitar oscuridad) y 3/4 (aclarar), con pasos de BLDY; src/script_commands.c Command0B traduce 255 a 3. No afirmar identidad de ARM9.

## Diagnóstico ACTA

Antes: dim() atenuaba durante 700 ms pero soltaba inmediatamente el callback al iniciar la salida; showStatement() cortaba directamente al testigo tras presión/errores; velocidad por defecto 35 ms; HUD esperaba 20 cuadros al completar texto. La burbuja ya duraba 1000+70 ms y cámara 30 cuadros, por lo que no se añadió otra espera arbitraria encima.

Ahora: perfil CROSS_PACING en engine.js. El reloj pinta opacidad por tick y bloquea input, limpia el cuadro, cambia escena en negro y revela el testigo antes de escribir. Retornos de reacción usan 7+15 cuadros; retorno con pista de vuelta completa 15+15. Entrada usa un fade ACTA de 25+7 y 30 cuadros de reposo al salir del título antes de música/tutorial. Estas duraciones usan esperas del guion como pauta visual, no una reproducción del BLDY original. El fade de entrada no pretende replicar 006F ni la espera de título 100 exacta. La tarjeta conserva su duración existente. Texto de testimonio/contrainterrogatorio y reacciones normales asociadas a ese proceso usa 3 cuadros (~50.15ms) en lugar de 35ms; velocidad especial, nerviosismo y pausas escritas conservan prioridad. No se modifica el ritmo general de investigación ni se inserta un fade entre declaraciones navegadas.

## Pruebas y límites

Pruebas aisladas con código real y DOM simulado: 9 suites aprobadas (frame-clock, ritmo-nds, ritmo-direccion, camara-nds, cross-nds, hud-nds, music-cut, nds-flow-engine, cross-pacing). La nueva prueba confirma 7+15, 15+15, bloqueo, pausa, cancelación, navegación sin fade y velocidad explícita. Se añadió al test Chromium de minijuicio verificación de los 3 eventos de fade y sus ticks. Se corrigió además una carrera del automatizador: el botón crossAdvance puede desaparecer cuando el texto acaba naturalmente; ahora se acciona el botón actual solo en fase writing. No confundir ese fallo del test con fallo confirmado del juego. Chromium pendiente de resultado en el momento de redactar.

Comparación en el mismo selector: ?escena=minijuicio&ritmo=nds frente a ?escena=minijuicio&ritmo=actual (este último también desactiva otras mejoras del perfil de ritmo NDS, no es el main histórico). Sin cambios al guion de los casos. No se mide tiempo físico de altavoz, LCD ni emulador DS.

## Revisión del fundido (15 diciembre, segunda iteración)

Relectura local del BIN original, SHA verificado: 19 retornos usan 0012(513,1,31), wait(7), y tres 0012(514,1,31), wait(15); todos usan 0012(257,1,31), wait(15) para la vuelta. Las esperas de guion no prueban la duración del blend. En GBA, Command12 descompone el primer argumento en modo y delay, y UpdateHardwareBlend incrementa/decrementa BLDY entre 0 y 16 según delay y delta. Con delta 1 y delay 1/2 esto supone 16/32 actualizaciones partiendo del extremo opuesto, mientras que el input de QuestioningMain se bloquea durante blend. Referencia: https://github.com/atasro2/pwaa1/blob/master/src/main.c (blob 0a7c5b49df5e3bdf30c3db60724ece75cad0e0f1), src/script_commands.c y src/court.c. No es una medición ARM9: el script puede solapar acciones y la cadencia efectiva de actualización DS es desconocida.

ACTA revisado: oscurecer 16 cuadros (32 en vuelta con pista), negro 8 cuadros, aclarar 16 cuadros. Total 40/56 cuadros (669/936ms). Entrada 25+8+16 (819ms). Los 8 cuadros en negro son ajuste de dirección propio; los 16 niveles discretos y los tiempos de rampa toman GBA como referencia, no como equivalencia demostrada con DS. Se mantiene la navegación sin fade. Prueba de reloj con DOM simulado aprobada: transición, pausa, navegación, cancelación durante negro y velocidades. CI gráfica aún no confirmada.
