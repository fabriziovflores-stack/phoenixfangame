# WrightScript en ACTA CERO (subconjunto experimental)

Abrir wrightscript.html. El guion editable está en casos/wrightscript-demo.txt; el archivo JS contiene la misma cadena para abrir el juego sin servidor. Modificar ambos o regenerar el JS con JSON.stringify. Los tres casos normales no cambian.

Comandos: texto entre comillas / textbox, char e=, emo, bg, mus, sfx after= volume=, pause (ticks de 1/60 s), shake, flash, set, setflag, delflag, flag (AND/OR, destino o ?, fail=), label, goto fail=, resume, addev/delev, present fail= noback, cross fail=, statement test=, endcross, clearcross. Marcas {n}, {p30}, {s}, {f}; las marcas [r] y otras de ACTA siguen disponibles. Se conserva la lógica de etiquetas press [tag] y [evidence] [tag]. El host utiliza IDs registrados de ACTA, no los archivos arbitrarios de otro fangame. La prueba de cross usa una línea de texto por statement, sin macros, y el recorrido de declaraciones se repite como en ACTA. No se porta fg, objetos libres, editor, macros, includes, variables internas ni WrightScript completo. No importar proyectos ajenos directamente.

Prueba: node tests/wrightscript.test.js. La prueba usa el intérprete real y un host simulado, recorre presión, revelación, error y solución. El adaptador de navegador usa el HUD, sprites, audio y expediente existentes; no se ha ejecutado el juego completo en navegador.

Referencia: https://github.com/crxtrdude/pywright/blob/master/core/engine/script.py ; licencia original docs/pywright-license.md.
