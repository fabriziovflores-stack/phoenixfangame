# Cierre de la fase inicial del Laboratorio de diálogos

**Fecha:** 13 de diciembre de 2026.
**Decisión del director:** la fase inicial de ocho competencias queda **terminada**. No se agregan más aprendizajes mientras dure el estudio de ablación.

## Las ocho competencias trabajadas
| Ej. | Competencia | Pruebas | Calibrada | Base | Empate |
|---|---|---|---|---|---|
| 001 | Presentación de testigo (+ transferencia, prueba 09) | 01, 09 | 2 | 0 | 0 |
| 002 | Conversación cotidiana | 02 | 0 | 1 | 0 |
| 003 | Humor de relación con objetos | 10–16 | 6 | 1 | 0 |
| 004 | Objeción y contraataque | 17 | 1 | 0 | 0 |
| 005 | Transición de tono | 18 | 1 | 0 | 0 |
| 006 | Monólogo interno y desconcierto | 19–24 | 4 | 1 | 1 |
| 007 | Reacciones y cambio de iniciativa | 25–29 | 3 | 2 | 0 |
| 008 | Despedida y emoción | 30–33 | 4 | 0 | 0 |
| | **Total** | **27** | **21** | **5** | **1** |

Las cuentas completas y sus límites están en `preferencias/control-acumulado.md`. Lo principal:
- La versión calibrada ganó 21 de 27 comparaciones.
- **Diez resultados se decidieron por medio punto o menos.**
- Hay un posible efecto de orden de lectura: la letra B ganó 11 de 17 en las pruebas sorteadas.
- La calibrada mezclaba tres cosas a la vez: el corpus, las observaciones del director y el material específico de cada prueba. Todavía **no sabemos qué parte ayuda**. Eso es lo que mide el estudio de ablación.

## Qué queda guardado y en qué estado
| Archivo | Contenido | Estado |
|---|---|---|
| `preferencias/criterio.md` | Observaciones del director, ronda por ronda | Provisional |
| `preferencias/candidatos.md` | Fragmentos que funcionaron, con su función y correcciones de continuidad | Candidatos, **no aprobados** |
| `preferencias/registro.csv` | Una fila por prueba | Provisional |
| `preferencias/aprobadas.jsonl` | Ejemplos aprobados | Vacío: el director todavía no aprueba ninguno |
| `notas/caida-final-posibles-problemas-logicos.md` | Posibles problemas lógicos del Caso 1 | Informe aparte. **El misterio no se modificó** |
| `resultados/ronda*/` | Estudios del corpus (fase A y B) y comparaciones ciegas | — |

## Defectos que siguen abiertos al cerrar la fase
- Repetición de recursos emocionales, humorísticos y audiovisuales entre escenas consecutivas (008).
- Patrones repetidos por personaje: Chispita celebra y lo reprenden; Chayo corrige a Justo; la jueza resume; Fallas concede → «pero» → pregunta (007).
- Café y taza roja repetidos; metáforas temáticas evidentes; heroísmo grandilocuente; pensamientos que explican lo que el jugador ya vio (006).
- Continuidad de horas y días:
  - Las fotos de Chayo llegan a Justo el lunes 11 de noviembre a las 08:40.
  - Del crimen al juicio pasan nueve días, no «una semana».

## Siguiente paso
El **estudio de ablación** está en `ablacion/` (ver `ablacion/LEEME.md`).
Después de que el director lo evalúe, se decidirá qué componentes entran en la v10.
La TAKUMI Narrative Engine v10 **no se construye todavía**.
