# Auditoría integral de contrainterrogatorio — AGYX / ACTA

## Procedencia y alcance
ROM aportada por el usuario, edición europea AGYX, 67 108 864 bytes. SHA-256: 09a1156aea4e79d6a3f8ba4f717bdb224708500a869a76e8ce01cb89a840c4bd. ARM9: offset 0x4000, carga 0x02000000, entrada 0x02000800, tamaño 0xCC018; SHA-256 97202bf6f8c5143a0e0b45b7818f85d7b3af85f9b0d8f163f308030f769a0e3c. mes_all.bin SHA-256 0e69e64054db9264196d32a6e2a4b4b4024c70bd10982a0410acc38945567993. Extracción local NitroFS y LZ10; 111 bloques analizados, agrupados en 37 tríos lingüísticos, sin diferencias en las firmas estructurales examinadas. 3855 secciones en una variante por grupo. No se distribuye la ROM, textos ni código desensamblado. Reproducir auditoría de guiones con node tools/audit-pwaa-cross.cjs original.nds. No es un recorrido dinámico exhaustivo ni prueba de emulador.

## Inventario
17 grupos contienen inicialización de contrainterrogatorio. 55 instrucciones 29(1); 366 retornos 29(2); 313 instrucciones 0F en 306 secciones con 15 (más cuatro fuera de estas); 43 llevan flag 1. No equivalen necesariamente a 55 testimonios jugables únicos ni 313 declaraciones únicas.

| Grupo (base cero) | Entradas | Presiones | Retornos |
|---:|---:|---:|---:|
| 0 | 3 | 20 | 22 |
| 2 | 5 | 27 | 31 |
| 4 | 5 | 31 | 33 |
| 6 | 5 | 28 | 30 |
| 8 | 5 | 31 | 33 |
| 10 | 2 | 14 | 17 |
| 12 | 5 | 27 | 30 |
| 14 | 3 | 19 | 20 |
| 16 | 3 | 14 | 20 |
| 19 | 2 | 12 | 18 |
| 20 | 2 | 11 | 15 |
| 21 | 1 | 9 | 13 |
| 25 | 3 | 14 | 15 |
| 26 | 3 | 17 | 21 |
| 31 | 3 | 15 | 16 |
| 32 | 2 | 11 | 14 |
| 33 | 3 | 13 | 14 |

Clasificación estática conservadora de 313 destinos de presión: 187 salto directo a siguiente declaración, 9 a la misma, 11 a otra declaración no adyacente, 1 salto lejano, 66 secciones con decisiones o condiciones, 39 sin instrucción de retorno en esa sección (pueden continuar hacia otras secciones). No es distribución de frecuencia de partidas. Primer episodio: 16 siguientes, 3 mismas, 1 salto lejano. La unidad de retorno es la sección, no un índice circular universal.

## ARM9: direcciones virtuales verificadas por desensamblado local
- Tabla de 128 manejadores en 0x020B2C28; despacho indexado 0x02024720. Despacho ordinario bloqueado por blend activo en 0x020246C8 salvo excepción por flag 0x10000.
- 0F: 0x0202A574 almacena destino de presión en contexto +0x58 y flag en +0x5A. 15: 0x0202A2F0 detiene ejecución y habilita estado de espera de jugador. 29: 0x020295E8 gestiona entrada/retorno y otros estados. 2C: 0x02029464 almacena siguiente sección en +0x4C; 35: 0x020290AC salto condicional.
- 0B: 0x0202A71C almacena velocidad en byte y traduce 255 a 3. Contador de glifo en 0x02024790. 0C: 0x0202A688 contador de espera de 8 bits y condiciones de omisión.
- 12: 0x0202A460 separa modo e intervalo del primer argumento, delta y máscara de los siguientes; selecciona pantalla. 0x0201807C prepara estado. 0x02017D14 actualiza; 0x02017E04 modo 2 incrementa oscuridad hasta 16 y 0x02017D80 modo 1 reduce hasta 0. Intervalo 1, 2 o 4, delta 1: 16, 32 o 64 actualizaciones.
- Control jugador 0x0202DE18; avance 0x0202DF44 usa siguiente sección; retroceso 0x0202DF6C calcula anterior y comprueba límite inicial. Presión 0x0202DFB4 verifica destino; 0x0202DFE4 flash; 0x0202E008 contador 57; 0x0202DC94 cuenta; 0x0202DD10 inicia barrido de 30; 0x0202DD44 espera fin; flag distingue aparición/deslizamiento del cuadro; 0x0202DD90 carga destino. Presentación abre otro proceso (0x0202E060); falta estudiar adjudicación completa.
- Los tiempos son actualizaciones lógicas inferidas, aproximadas a 59,8261 Hz. No se ha medido pantalla/voz en emulador ni todas las excepciones de carga/flags.

## Fundidos
366 retornos: 147 pares cercanos 12(513,1,31),wait7,12(257,1,31),wait15; 214 pares 12(514,1,31),wait15,12(257,1,31),wait15; cuatro rápidos sin espera 15 inmediata posterior, uno 12(516,1,31),wait25,12(257,1,31),wait15. La asociación es estática al par precedente más próximo, no una traza de ejecución. El bloqueo ordinario explica por qué sumar blend y esperas: modelo rápido 16+7+16+15=54; lento 32+15+16+15=78; raro 64+25+16+15=120 actualizaciones. Sustituye aproximaciones previas de 40/56 cuadros. ACTA usa 54/78, no reproduce aún variantes raras automáticamente.

## Auditoría ACTA
| Caso | Contrainterrogatorios | Declaraciones | Ocultas |
|---|---:|---:|---:|
| Caída Final | 4 | 19 | 2 |
| Caso 2 | 7 | 22 | 2 |
| Caso 3 | 7 | 27 | 3 |
| Total | 18 | 68 | 7 |

68 tienen presión; ninguna tenía pressReturn explícito. 5 revelaciones por presión, 2 por contradicción parcial, 23 declaraciones con contradicción (18 completas, 5 parciales), 5 prerequisitos. Motor anterior regresaba a misma declaración salvo revelaciones. Ahora ritmo NDS avanza a siguiente visible por defecto; revelación y destinos explícitos conservan prioridad; última se mantiene hasta avance del jugador, error de prueba conserva declaración. No implica que todas las rutas originales sigan esta política. Modo anterior preservado con ritmo=actual. Caso 1 rápido, casos 2/3 y retorno de vuelta lento: decisión de diseño ACTA, no correspondencia demostrada con episodios comerciales. returnFade permite override. No se tocaron guiones de los casos.
 
## Cambios y verificación
Motor: niveles discretos, fade y esperas separados, escena cambia durante negro, cuadro bloqueado hasta finalizar, navegación común sin fade, vuelta con fade. nds-flow.js: política de retorno; nds-script.js: speed 255 alias confirmado. Selector: unmomento-normal, unmomento-final, unmomento; fade=fast/slow para checkpoints. Cache arm9cross1. Diez suites lógicas en ejecución aislada de JS con mocks y nueva suite cross-all-cases: 68 presiones, 5 revelaciones, 18 contradicciones completas, 5 parciales, 5 bloqueos por prerequisito y 68 errores de evidencia vuelven a la misma declaración (primera alternativa de prueba por declaración). Suite unificada de speed alias también aprobada. CI de Chromium todavía en ejecución al redactar; no se confirma despliegue Pages. Pendientes: duración real de burbuja/flash/voz (ACTA aún usa 1000+70 ms y espera de cuadro propia), semántica completa de flag de presión, presentación y penalización originales, títulos, evidencia y trazas dinámicas en emulador. No afirmar fidelidad integral del motor.
