# ACTA CERO NDS autónomo — primer segmento ejecutable

Abrir nds-autonomo.html. No requiere ROM, emulador, PyWright, engine.js ni juego comercial. Usa únicamente los recursos existentes de ACTA y el primer contrainterrogatorio real de Caída final.

## Evidencia de ingeniería inversa
El archivo original aportado por el autor mide 104598 bytes. Su tabla tiene 116 palabras de 32 bits; 114 offsets de sección dentro del archivo y dos entradas finales de datos especiales (5505026 y 7340034). Primer offset: 468. Primeros opcodes: 00, 6B, 1F, 69. El diálogo italiano está codificado en glifos de 16 bits. No se incluye el archivo comercial en GitHub. No se recibió un ARM9.bin ni ROM, por lo que no se ha descompilado el ejecutable de NDS. Datos contrastados con PhoenixTools (scripting/commands.c, charsets.c, ir_emit.c), que documenta formatos de instrucciones pero no implementa el motor entero.

## Qué funciona
Compilación a cabecera y tabla de offsets de 32 bits, instrucciones y glifos de 16 bits; recursos numéricos propios; intérprete de sección con puntero, contador de velocidad y espera, salto, color, final de sección, página bloqueante, pausa, voz, fondo, personaje con animaciones de boca/idle, música, sonido, evidencia, sacudida y animación básica. Exportación del guion de ACTA como BIN de ese formato. El código usa IDs propios, no admite ejecutar arbitrariamente guiones comerciales. La frecuencia lógica se aproxima al refresco NDS. El reproductor es una implementación original, no una transposición literal del ARM9. Parte de la semántica está adaptada al navegador; no se garantiza equivalencia de cada comando, fuente, animación o ritmo.

T1 usa sus declaraciones originales, ramas de presión, declaración oculta c2, contradicción con autopsia/cinturón, ruta de respuesta temprana y respuesta equivocada. Se conserva el texto de las ramas. El controlador de contrainterrogatorio, el reparto de páginas, la interfaz canvas y la gestión del expediente son propios, no una descompilación de procesos comerciales. El tratamiento de los castigos, animaciones y música está simplificado; no es el caso entero. No se modifican los tres casos ni el motor estable.

Pruebas: node tests/nds-autonomous.test.js; se ejecutan todas las secciones compiladas en JS con host simulado y se comprueba la cadencia, espera, avance y color. Además, node tests/nds-player.test.js simula DOM, canvas, audio y reloj para recorrer los controles reales del reproductor: navegación, presión, declaración oculta y presentación correcta. No se ha ejecutado un navegador con recursos completos. El enlace de vista previa no está verificado.

Referencias: https://github.com/Missingmew/phoenixtools/blob/master/scripting/commands.c ; https://github.com/Missingmew/phoenixtools/blob/master/scripting/charsets.c ; https://github.com/Missingmew/phoenixtools/blob/master/scripting/ir_emit.c .
