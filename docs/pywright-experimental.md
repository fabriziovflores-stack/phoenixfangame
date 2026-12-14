# ACTA CERO: modo experimental PyWright

Base: 5d8b4be46308f7d7f131abec8add2b8bf07b06e8. El juego habitual (index.html y prueba-final.html) no cambia.

- pywright.html: partida alternativa.
- prueba-pywright.html: atajos de escenas alternativos.
- js/acta/pywright-runtime.js: adaptación propia de ideas de PyWright; no se copian sus imágenes, sonidos ni código Python.
- Reloj de actualización compartido para texto y acciones; delta limitado a 100 ms, una letra como máximo por repintado.
- Blips existentes de ACTA CERO mediante SFX.blip, con intervalo mínimo de 55 ms entre caracteres audibles.
- Ciclo de boca de 100 ms por posición; se cierra durante puntuación, pausas y fin de texto.
- Secuencias en orden; una señal sonora se dispara al pintar su fotograma; si el recurso no aparece en 500 ms, se salta y contabiliza el fallo.
- Las acciones de entrada terminan antes de comenzar el texto; conserva los tiempos artísticos de base, etiquetas, marcas, paginación y controles.
- No sustituye los temporizadores de las cinemáticas, CSS, fundidos ni la implementación de audio. No cambia los casos ni recursos gráficos. Comparte las partidas guardadas originales; usar prueba-pywright.html para experimentar sin sobrescribir partidas.

Referencias: https://github.com/crxtrdude/pywright/blob/master/core/core.py (sprite.update, portrait, textbox.add_character/update, play_sound); https://github.com/crxtrdude/pywright/blob/master/core/libengine.py (delta temporal). PyWright: Saluk, licencia BSD de 3 cláusulas. No es el motor oficial de Nintendo DS.

Pruebas: node tests/acta.test.js y node tests/pywright-timing.test.js. Además, el runtime con hash FNV-1a eab050b3 se ejecutó en Chromium real con DOM, Canvas y Web Audio de prueba: texto, blips audibles en analizador, paginación, cancelación, tres cuadros y señal del segundo tras atasco artificial de 220 ms, recuperación de recurso ausente. El repositorio completo y los recursos originales no pudieron descargarse al entorno de navegador; no se ha probado una partida completa ni comparado su resultado con una ROM.

## Port JS, segunda etapa

Se porta la organización World (prioridad, orden, eliminación de objetos), Script (ejecución bloqueante, continuación única, cancelación) y caché Sound de PyWright a clases JavaScript. El adaptador ejecuta SCRIPT y play con los comandos del juego. El reloj de texto y acciones usa World. El audio corto reutiliza elementos HTMLAudio; se conserva SFX.blip original y el audio musical previo. Las partidas se separan con prefijo pywright_. Se incluye la licencia BSD original en docs/pywright-license.md.

Validación: core FNV-1a 4824a798 probado en Chromium con DOM, requestAnimationFrame y reproducción real de un WAV de prueba. Pruebas deterministas de core y texto/acciones. El adaptador completo y los casos con sus recursos no han sido ejecutados en Chromium. No se ha portado WrightScript completo, macros, Pygame, editor ni todos los objetos de PyWright; los comandos, menús, CSS, cinemáticas, fondos y expedientes siguen usando ACTA CERO.
