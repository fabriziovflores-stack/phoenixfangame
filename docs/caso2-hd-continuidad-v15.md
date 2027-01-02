# La Muerte Blanca · Continuidad del A82

Guía de dirección con la solución del caso. Para el texto del jugador, consultar el [guion v15](caso2-hd-la-muerte-blanca-v15.md). El generador de HD conserva su directorio histórico y adapta los capítulos I a IV.

## El apagón del 22 de mayo

Las horas impresas proceden del mismo reloj del puesto de mando. Los segundos intermedios son una distribución posible para montar los planos. El jugador solo necesita las horas certificadas y el orden de las voces. No mostrar un reloj junto al disparo.

| Hora | Acción | Cómo puede saberlo la defensa |
|---|---|---|
| Antes de las 03:00 | Nora esconde las hojas, deja el rifle cargado y entrega el estuche vacío a Weasley. Abel baja a fumar. Bertha usa la chaqueta de Abel para cubrir las linternas. | Hertz, el forro de la caja, el estuche del D3 y las declaraciones de Bertha, Weasley y Nora. |
| 03:00:00 | Se interrumpe la alimentación de la cabina. Hertz activa el rearme. La línea telefónica conserva corriente. | Parte de cabina y registrador. |
| Durante el corte | Nora baja. Cierra desde dentro. Un único movimiento del pasador con dos saltos. Stone le confía el fósforo. Hertz intenta quitarle la bota a Reaper. | Prólogo y declaraciones. El sonido por sí solo no identifica la puerta. |
| 03:03:32 | Nora levanta el auricular de la bodega. El contador pasa de 00 a 01. El capitán reconoce a Nora. | Registro y declaración del capitán. El origen se deduce más tarde con la rejilla y el soporte. |
| Hasta las 03:03:54 | Nora pasa el teléfono a Abel y vuelve a la puerta. Él pide dos personas. El capitán cursa un pedido de dos oficiales. | El capitán conoce el pedido. Solo Nora conoce de antemano a quién iba destinado el abogado. |
| 03:03:55 | Se imprime el resguardo. El capitán lee «dos». | Copias de tierra y cabina. |
| 03:03:56 | Abel corrige «uno». Nora dispara desde la puerta. La bala alcanza el micrófono descolgado y la caja junto al banco. | La respuesta tiene que ser posterior a la impresión. El segundo exacto del disparo queda sin certificar. |
| 03:03:57 | Nora suelta el arma y vuelve hacia el banco. Arriba, la bota alcanza a Bertha. | El careo acredita la posición de los pasajeros. El ruido por sí solo no fija la hora del disparo. |
| 03:03:58 | El capitán pregunta si lo reciben. Nora recoge el auricular. | Declaración del capitán y confesión. |
| 03:03:59 | Nora encaja el auricular. Termina la conexión. | Registrador. Colgar no aumenta el contador. |
| 03:04:00 | Regresa la luz. Reaper sigue en el D3, Hertz a sus pies y Bertha al fondo. Nora aún está abajo. | Careo y registrador. |
| Después | Nora abre y sube. Reaper mira el diario, lo guarda y confunde la señal de Bertha. Ella se oculta en el baño. Nora espera en el descansillo. Reaper pasa junto a ella. | Testimonios y posterior confesión. |
| Hallazgo y aterrizaje | El capitán fotografía a Reaper junto a Stone. Al aterrizar, el capitán y Bluff apartan la caja para el médico. | Foto anterior al traslado y acta de la página 32. La caja ya tenía la abolladura. |

## Qué demuestra cada intervalo

- **Un segundo** separa el fin de la conexión del regreso de la luz. Sirve para discutir quién colgó. El tirador podría haber dejado a otra persona al teléfono.
- **Menos de cinco segundos** separan la última palabra de Abel y la luz. El límite se obtiene comparando la enmienda del resguardo con la tira. La velocidad a la que cuenta el capitán es irrelevante.
- **5,8 segundos** fue el mejor tiempo observado al cruzar el umbral con carrera previa, sin rifle, con luz y la puerta abierta. Basta tocar el D3. En la oscuridad todos tardaron más de nueve segundos. La fiscalía retira el cargo al valorar el ensayo y los testimonios juntos. El ensayo no establece un límite universal.
- **La confesión viene después**. Al retirar el cargo, la defensa aún no puede elegir qué partes de la declaración de Nora son verdaderas. La pregunta de Reaper por el estuche mantiene abierta la conversación.

## Comprobación del montaje

Regenerar desde la raíz con `(cd herramientas/caso2_v14 && python3 arma.py)`. Las referencias numéricas apuntan a la v15. Si se intercalan líneas en los capítulos I a IV, ajustar esas referencias. Las siete exclamaciones que imprime el control «fuera» se representan mediante las burbujas de juicio.

Ejecutar `node tests/caso2-hd.test.js` y `node tests/acta.test.js`. La partida de la v15 usa una clave propia porque cambió el orden de pasos del motor. Conserva la partida anterior en su clave original.
