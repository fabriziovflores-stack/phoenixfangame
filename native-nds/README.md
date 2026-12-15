# ACTA CERO: prueba con motor comercial Nintendo DS

Abrir native-nds/index.html mediante HTTP(S), seleccionar una copia legítima propia de Phoenix Wright: Ace Attorney DS. No se incluye ROM ni BIOS. Se eligió DeSmuME de EmulatorJS para no exigir los BIOS externos indicados para melonDS. Al jugar, se descarga el emulador desde su CDN; no se incorpora código del motor comercial en ACTA.

## Primera intervención real
La utilidad lee la tabla de archivos NitroFS y el archivo mes_all*.bin. Extrae un script LZ10/LZ11, muestra secuencias de glifos candidatos, y permite reemplazar una secuencia de igual número de glifos con verificación de offset y bytes. Solo acepta AGYE/AGYP/AGYX y la estructura reconocida. Los candidatos no son un desensamblado: confirmar el texto con PhoenixTools antes de usar un offset, porque los argumentos de comandos pueden parecer glifos. Si el script recomprimido crece, se amplía el contenedor mes_all, se corrigen los offsets de sus entradas siguientes, se reubica el archivo en relleno disponible o al final de la ROM, y se actualizan FAT, tamaño usado, capacidad si procede y CRC de cabecera. Los demás scripts y ejecutables ARM permanecen idénticos. No se modifica el archivo original ni se sube al repositorio. La copia modificada es local; no redistribuirla.

Fuentes: https://github.com/Missingmew/phoenixtools/blob/master/extract-mes_all-bin.c, https://github.com/Missingmew/phoenixtools/blob/master/scripting/charsets.c, https://emulatorjs.org/docs/systems/nintendo-ds/, https://emulatorjs.org/docs/cdn/. PhoenixTools cuenta con script-dis y script-as para examinar instrucciones y reconstruir scripts; no se han compilado ni incluido aquí. No se han convertido sprites, audio, contrainterrogatorios o casos completos de ACTA. No se ha hecho un parche distribuible de un caso.

Pruebas: node tests/native-nds.test.js. Fixtures sintéticos verifican compresión/descompresión LZ10 y LZ11, búsqueda, modificación local y conservación del resto de bytes. No se ha ejecutado una ROM real ni el emulador en este entorno; se requiere una ROM aportada por el usuario. El emulador y la vista previa externa aún no se han comprobado de extremo a extremo.

## Prueba preconfigurada Valparaíso
Se incorpora únicamente el delta de 17 bytes del script aportado por el usuario. La página busca el guion exacto mediante SHA-256 antes de aplicar el cambio y vuelve a comprobar el hash del resultado. No publica el script comercial ni exige descargar el BIN. Requiere la ROM original de la que se extrajo; ya no se exige que la compresión quepa en el bloque previo. Validación de tokens y flujo con fixture simulado, no arranque real.

## Corrección de ampliación
Pruebas sintéticas fuerzan crecimiento con LZ10/LZ11, verifican otros scripts y archivos intactos, reutilización de relleno FF, ampliación al final y CRC de cabecera. No se ha probado el arranque de una ROM real. Referencia de cabecera: https://github.com/devkitPro/ndstool y https://dsibrew.org/wiki/NDS_Format.
