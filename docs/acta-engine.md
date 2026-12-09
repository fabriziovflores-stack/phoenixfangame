# ACTA Engine 0.2.0 — integración sobre la rama de Claude

Base: b7f0aca22af7b6db4cdaf0920a85e1b2f15a74b0 (claude/relaxed-newton-za65yc). No fusionar la antigua v0.1: es de una versión anterior del juego.

## Casos
Los dos casos completos se registran con ACTA.registerCase("casoN", datos). Se conservaron íntegros sus objetos y sus diálogos, investigaciones, pruebas, guion y referencias; solo cambió la llamada de registro. CASOS es un alias de ACTA.cases, y useCase sigue siendo el adaptador del motor del juego. Cada selección clona el expediente inicial para que no contamine la siguiente partida. No se convierte el guion a otro lenguaje ni se elimina ninguna mecánica existente.

## Animación
js/acta/animation.js calcula fotogramas, duración individual y repeticiones. La reproducción de transiciones usa ese reloj y conserva los atlas existentes y sus recortes. js/acta/clips.js registra la corbata de Fallas usando los ocho cuadros existentes, solo cuando está quieto en expresión normal y no habla. Habla y parpadeos conservan su sistema anterior. El primer uso de una hoja puede requerir que se cargue; los fotogramas no disponibles conservan el renderizado anterior.
ACTA.registerClip("personaje","idle:normal",{frames:["base","otro"],frameDuration:120,loop:true}) registra claves existentes de ART. Alternativamente usar ACTA.sheetFrames(ruta,{columns,rows,count,durations}) para hojas con celdas 256x192. El soporte de hojas externas usa el encuadre normal, no genera por sí solo variantes de cerca, juicio ni HD. Las acciones antiguas mantienen su mecanismo; las transiciones aceptan cuadros con duración individual.

## Animation Studio
Abrir studio/animation.html desde el mismo directorio del juego. Carga una imagen local, configura cuadrícula y croma, ajusta escala y anclaje, corrige X/Y y duración por fotograma y previsualiza. Exporta una hoja PNG transparente, JSON y el registro JS. La alineación por contorno es aproximada; no restaura rasgos que cambien en una imagen generada. La integración de nuevos recursos requiere guardar la hoja bajo assets/personajes/<id>/ y añadir el registro a js/acta/clips.js, verificar el resultado y regenerar atlas si corresponde.

## Guardado
Se conservan las claves y el formato actual de los dos casos. Se rechazan guardados inválidos (incluida vida cero) y se evita duplicar pruebas restauradas. No es un nuevo sistema de guardado exacto.

## Validación
node tests/acta.test.js: valida el registro de ambos casos, referencias de interrogatorios, pruebas, lugares de investigación, expedientes independientes, clips y sintaxis. La integración preserva el motor de Claude, incluyendo investigación, cámara y audio. Las comprobaciones no sustituyen un recorrido completo en navegador de ambos casos, que sigue pendiente antes de publicar. No hay imágenes nuevas ni se reescribe la historia. PyWright es solo inspiración conceptual; código propio.

## Animation Studio 0.2
Selecciona cuadros con las casillas, asigna tipo (idle, talk, blink, action) y expresión (normal, sweat, shock, etc.). Exporta todos los clips de la hoja. Alineación: fija referencia, marca zona de cara y ejecuta la comparación de píxeles; las coincidencias débiles quedan sin editar. El modo de contorno y los controles X/Y son alternativas. La superposición permite inspección visual; deshacer conserva hasta 20 cambios. La herramienta de boca recorta un rectángulo del donante sobre una copia del base, sin tocar el resto. Crear par de boca añade automáticamente una copia cerrada y una abierta al clip talk correspondiente, preservando los cuadros originales; el orden es el de la hoja. Los clips registrados se usan cuando la expresión coincide y no hay una pose explícita. Las acciones action:nombre se activan con anim:nombre; deben tener duración finita. El editor no cambia arte ni aplica IA. La validación de dibujo y encuadre en juego sigue siendo manual.
