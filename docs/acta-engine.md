# ACTA Engine 0.1.0

Abrir index.html en navegador; no requiere build. Pruebas lógicas: node tests/engine.test.js (Node 18+). Los tests simulan DOM y temporizadores; no validan gráficos o sonido reales.

## Casos
Registrar cada paquete con ACTA.registerCase({id,title,label,version,characters,evidence,extraEvidence,profiles,evidenceImages,crosses,wrong,script}). Cargar el archivo antes de engine.js. El selector aparece si hay más de un caso; también se admite ?case=caso2. Los recursos legacy siguen globales; los nuevos clips se registran por personaje. Los mensajes gameOverLines y wrongPresent permiten reemplazar los textos específicos del Caso 1.

## Animación
En js/acta/characters.js hay un ejemplo comentado. Cada grupo (normal, mood o pose:nombre) admite idle, talk y blink; actions admite acciones con nombre. Los clips contienen frames (ruta o {src,rect,duration,x,y,width,height,sound}), frameDuration en milisegundos, loop:true para bucle infinito, loops:N para N repeticiones y hold:true para mantener el último cuadro. ACTA.sheetFrames calcula recortes de una cuadrícula. sound identifica una función SFX. Mantener un anclaje común en los dibujos. Las imágenes actuales siguen funcionando; los movimientos nuevos requieren arte nuevo. El comando breakdown admite who,pos,mood,action,duration; si no hay clip conserva la secuencia antigua.

## Guardado
Estado consistente anterior a cada paso principal, por caso y versión. Reanudar repite ese paso, no una línea interna. Reintentar tras derrota restaura el último desafío con vida completa y evidencia de ese punto. Los guardados válidos antiguos del Caso 1 se pueden leer. No hay sincronización entre dispositivos.

## Alcance
Primera etapa de refactor, no un motor completamente desacoplado. Pendientes: prueba visual real, investigación, cámara panorámica, editor visual, recursos nuevos, migración del renderizador y audio. Se mantienen cortes directos y resolución 256x192. Inspiración conceptual: PyWright core/core.py (cuadrícula, bucles, duración y sonido por fotograma). Implementación JavaScript original; no se incorporan código ni recursos de PyWright/Capcom.
