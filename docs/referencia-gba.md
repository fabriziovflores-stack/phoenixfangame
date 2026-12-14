# ACTA CERO — referencia GBA

Base: 5d8b4be46308f7d7f131abec8add2b8bf07b06e8. PyWright y WrightScript no están en esta rama.

Prueba de comportamiento propia sobre el motor original de ACTA: tiempo base de 3 fotogramas por carácter (~50,23 ms), espera de texto en unidades de ~16,74 ms con requestAnimationFrame, alternancia de blips normales y blip por carácter audible a velocidad superior a 4 cuadros de espera. No se altera SFX.blip ni se cambian los archivos de audio, gráficos, casos o mecánicas. Conserva las pausas artísticas de ACTA y aproxima las duraciones al fotograma más cercano. No sustituye el reloj de los otros componentes, el hardware de GBA ni el intérprete completo comercial.

Referencias: https://github.com/atasro2/pwaa1/blob/master/src/script_main.c (InitScriptContext/AdvanceScriptContext, líneas 180–299); https://github.com/atasro2/pwaa1/blob/master/src/main.c (AgbMain y VBlankIntr). El código de Capcom no se incluye. El proyecto pwaa1 requiere agbcc y compilación nativa GBA, no ejecuta JavaScript. No se pudo descargar/compilar el proyecto en el entorno actual.

Pruebas: node tests/acta.test.js y node tests/gba-dialog.test.js (temporizadores, DOM y SFX simulados; no reproduce audio real). Abrir prueba-final.html para probar el testimonio de Don Tito. No se ha verificado el juego completo en navegador ni comparado visualmente con una ROM.
