# Estudio de ablación (fase final del Laboratorio)

## Qué mide
Cuál de los componentes de la versión «calibrada» mejora las escenas. No se agregó ningún aprendizaje nuevo para este estudio.

## Las cuatro configuraciones (congeladas en `componentes/`)
| | Contexto común + resumen Skill v9 | Extractos del corpus pertinentes | `criterio.md` + biblioteca de candidatos |
|---|---|---|---|
| **C0** | ✔ | | |
| **C1** | ✔ | ✔ | |
| **C2** | ✔ | | ✔ |
| **C3** | ✔ | ✔ | ✔ |

- **Corpus:** un archivo por prueba, `componentes/corpus/I.md` a `IV.md`.
  - Son extractos en inglés del corpus de la skill.
  - No traen nada de «Caída final».
  - El corpus no incluye las respuestas a cada presión de un contrainterrogatorio: se avisa en el archivo.
- **`criterio.md` y `biblioteca-candidatos.md`:** copias congeladas de `preferencias/criterio.md` y `preferencias/candidatos.md` al cierre del ejercicio 008.
  - Los ejemplos van rotulados como **candidatos no aprobados**.
  - Se avisa que vienen de otro caso y que no se reutilicen.
- **Mismo texto final para las cuatro:** las reglas comunes (`encargos/comun.md`) y el encargo de la prueba.

## Los cuatro encargos inéditos (`encargos/`)
| Prueba | Tipo | Premisa |
|---|---|---|
| I | Investigación | Lavandería «La Espuma»: la boleta del vestido y los sietes cruzados |
| II | Juicio | Bingo de la junta de vecinos: «las monedas sonaron» contra el libro de tesorería; contraataque de Fallas; foto de las 20:10 |
| III | Conversación cotidiana | Sala de fotocopias del tribunal: números 47 y 48, el escáner sin fila, la Abuela atascada |
| IV | Escena emocional | Chayo recibe un contrato fijo y deja de sentarse con la defensa |

- No hay escenas de «Caída final» ni premisas usadas antes en el laboratorio.
- Única coincidencia lejana: la prueba 01 mencionaba unas etiquetas de lavandería, en otro contexto.
- En el juicio (II) están fijados de antemano el misterio, las pruebas, las presiones, los errores, las opciones y la solución.

## Control experimental
- **Mismo modelo y mismo comando** para las 16 generaciones. Están anotados en `resultados/privado/clave-privada.json`.
- **Contextos independientes:**
  - Cada generación es una sesión aparte de `claude -p`, sin herramientas, en un directorio temporal nuevo.
  - Ninguna configuración ve las instrucciones, las respuestas ni los resultados de otra.
- **Una sola generación por prompt.** No se eligió la mejor de varias.
- **Orden de lectura en cuadrado latino:** cada configuración aparece una vez en cada posición (A, B, C, D) a lo largo de las cuatro pruebas. Las filas, las columnas y las etiquetas del cuadrado se barajaron con una semilla, también anotada en la clave.
- **Todo queda guardado** para auditar:
  - Los prompts exactos están en `resultados/privado/prompts/`.
  - Sus huellas sha256 y las de cada componente están en la clave.
- Las respuestas se entregan **tal como salieron**. No se evaluaron ni se corrigieron.

## Cómo evaluar
1. Lee `resultados/comparacion-1-I.md` a `comparacion-4-IV.md`. Cada uno trae las cuatro versiones y la plantilla con los nueve criterios.
2. **No abras `resultados/privado/`** hasta haber evaluado las cuatro pruebas.
3. Con las notas listas, se revela la clave y se decide qué componentes entran en la v10.

## Comandos
```
python3 ablacion.py preparar --model claude-opus-5-5   # ya ejecutado (no se vuelve a sortear)
python3 ablacion.py generar --paralelo 4               # ya ejecutado
python3 ablacion.py armar
```

## Incidente durante la generación
- **IV-D:** el primer intento no devolvió ningún texto, porque la sesión se cortó cuando se reinició el entorno.
- Se volvió a lanzar **ese único prompt**, sin cambios.
- No hubo dos versiones entre las cuales elegir: la que se entrega es la única que existe.
- Las otras 15 salieron al primer intento.
