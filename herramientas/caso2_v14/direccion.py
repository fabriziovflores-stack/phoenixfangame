"""Puesta en escena del caso 2 HD. Una indicación ocupa un paso, incluso con varios cortes.
Cada reacción indica personaje, gesto, milisegundos y, opcionalmente, sonido.
Las claves son las indicaciones internas del libreto, nunca texto del jugador.
"""
PLANOS = {
    'Bluff se palpa los bolsillos. Remi señala la copa del sombrero.':
        {'amplia': True, 'objeto': 'gafas', 'mostrarAlFinal': True, 'reacciones': [['bluff', 'pensativo', 650], ['remi', 'senalando', 1700]]},
    'Un recorte en el cristal de la puerta. «EL REGRESO DE MAGNUM». Debajo, en letra pequeña, «y su aprendiz». Un dedo empuja desde el otro lado para enderezarlo.':
        {'esperaMuda': 1350, 'sfx': 'paginas', 'detalle': 'titular'},
    'El titular queda oculto tras el travesaño de la puerta. Solo se ve «y su aprendiz».':
        {'esperaMuda': 1250, 'sfx': 'objetos', 'detalle': 'aprendiz'},
    'Desdobla el periódico. En el margen lleva dibujadas seis manos sosteniendo una misma taza.':
        {'sfx': 'paginas', 'detalle': 'titular', 'reacciones': [['remi', 'dibujando', 1250]]},
    'Remi la inclina sobre el fregadero. Cae un disco de café frío.':
        {'reacciones': [['remi', 'atenta', 350], ['remi', 'sobresalto', 420]]},
    'Remi vuelve la taza para leer la marca en la base.':
        {'reacciones': [['remi', 'sospecha', 500]]},
    'Remi sigue frotando la taza. Ya está limpia.':
        {'reacciones': [['remi', 'impaciente', 580]]},
    'Remi seca la taza. Cross abre el armario.':
        {'sfx': 'objetos', 'reacciones': [['remi', 'satisfecha', 450]]},
    'Un tintineo. Ninguno de los dos suelta la taza.':
        {'reacciones': [['remi', 'tension', 640]]},
    'Cross prueba a abrir la puerta. Pega en el respaldo.':
        {'reacciones': [['remi', 'sobresalto', 410]]},
    'Cross deja una nota sobre el escritorio.':
        {'esperaMuda': 460, 'sfx': 'lapiz'},
    'Antes de echar la llave vuelve y escribe un título en otra hoja.':
        {'esperaMuda': 540, 'sfx': 'lapiz'},
    'Al otro lado del cristal, la señora se quita el chaleco y sube a un autobús.':
        {'sfx': 'puerta', 'reacciones': [['remi', 'sorprendida', 350], ['remi', 'reojo', 440]]},
    'La puerta se abre. Sale un empleado con una hilera de carros.':
        {'esperaMuda': 510, 'sfx': 'puerta'},
    'La puerta se cierra.':
        {'esperaMuda': 360, 'sfx': 'clac'},
    'Cross se agacha.':
        {'amplia': True, 'objeto': 'monedas', 'esperaMuda': 1850, 'sfx': 'objetos'},
    'Un fotógrafo alza la cámara. Remi saluda con tres dedos por encima de la cabeza de Cross.':
        {'amplia': True, 'objeto': 'orejas', 'destello': True, 'reacciones': [['remi', 'orgullosa', 2100]]},
    'El hombre ve el periódico bajo el brazo de Remi. Comprueba que el as de diamantes se vea bien.':
        {'sfx': 'paginas', 'reacciones': [['desconocido', 'sospecha', 570]]},
    'Bluff da la vuelta al sobre que asoma de su bolsillo. En el dorso hay cuatro nombres y otras tantas cantidades.':
        {'sfx': 'paginas', 'reacciones': [['bluff', 'sobre', 630]]},
    'El inspector la mira con un poco más de interés.':
        {'reacciones': [['bluff', 'sospecha', 680]]},
    'Se saca un sobre de la chaqueta y lo pone boca abajo.':
        {'sfx': 'objetos', 'reacciones': [['bluff', 'sobre', 550]]},
    'Se cuadra con todas sus fuerzas. Saluda a la gorra de un guardia, colgada en la pared.':
        {'reacciones': [['recluso', 'firme', 390], ['recluso', 'saludo', 570]]},
    'Reaper alisa las rodillas del pantalón. Se han quedado marcadas las dos manos.':
        {'reacciones': [['reaper', 'cabizbajo', 640]]},
    'Una tarjeta. Un soldado con cara de niño, cubierto de nieve, junto a un rifle enorme.':
        {'sfx': 'paginas', 'reacciones': [['remi', 'inspirada', 1050]]},
    'Levanta la mano, muy serio.':
        {'reacciones': [['reaper', 'alza', 380]]},
    'Reaper se quita un guante con los dientes. Apoya el papel en la repisa del otro lado del cristal.':
        {'sfx': 'paginas', 'reacciones': [['reaper', 'firme', 430]]},
    'Reaper escribe: «ACEPTO. REAPER». Tarda. Tiene el papel a dos dedos de los ojos.':
        {'objeto': 'nota', 'reacciones': [['reaper', 'cabizbajo', 1100]]},
    'Reaper firma y se la devuelve enseguida.':
        {'objeto': 'tarjeta', 'reacciones': [['reaper', 'presumido', 1040]]},
    'Remi abre bien la credencial y acerca la foto al cristal. Reaper se inclina hasta tocar el vidrio con la nariz.':
        {'reacciones': [['remi', 'orgullosa', 370], ['reaper', 'nervioso', 590]]},
    'Reaper se cuadra. El guardia, con la gorra en la mano, acaba devolviéndole el saludo.':
        {'reacciones': [['reaper', 'saludo', 630]]},
    'Bluff saca una copia del papel. Le pone a Cross el original en el bolsillo izquierdo de la chaqueta.':
        {'sfx': 'paginas', 'reacciones': [['bluff', 'sobre', 600]]},
    'Bluff se aleja a hablar con el agente de la puerta.':
        {'reacciones': [['bluff', 'saludo', 510]]},
    'Al guardar su libreta, la tarjeta firmada cae delante del agente. Él la recoge por los dos cantos.':
        {'sfx': 'objetos', 'objeto': 'tarjeta', 'reacciones': [['remi', 'sobresalto', 1040]]},
    'Bluff hace ademán de irse. Cross sigue en medio de la puerta.':
        {'reacciones': [['bluff', 'saludo', 390], ['bluff', 'seriedad', 460]]},
    'Le hace sitio.':
        {'reacciones': [['bluff', 'guino', 770]]},
    'Un hombre con audífonos tiene la oreja pegada a la pared del avión.':
        {'reacciones': [['audifonos', 'firme', 640]]},
    'La mirada de Hertz permanece fija en la boca de Cross.':
        {'reacciones': [['hertz', 'firme', 720]]},
    'Mira hacia la cocina. Vuelve a mirar a Cross. Mira hacia la cocina.':
        {'reacciones': [['hertz', 'nervioso', 450], ['hertz', 'firme', 390], ['hertz', 'nervioso', 540]]},
    'Remi saca el lápiz, muy despacio.':
        {'sfx': 'lapiz', 'reacciones': [['remi', 'reojo', 520], ['remi', 'dibujando', 670]]},
    'Rasgueo de lápiz.':
        {'reacciones': [['remi', 'dibujando', 520]]},
    'Se quita los audífonos y les saca las pilas.':
        {'sfx': 'clic', 'objeto': 'pilas', 'reacciones': [['hertz', 'cabizbajo', 1040]]},
    'Hertz se va, mirando su dibujo.':
        {'reacciones': [['hertz', 'entusiasmo', 600]]},
    'Hertz cierra la credencial junto a su oído. La abre y vuelve a cerrarla.':
        {'objeto': 'credencial', 'reacciones': [['hertz', 'firme', 360], ['hertz', 'presumido', 460, 'clac']]},
    'Clac.':
        {'reacciones': [['hertz', 'alza', 360]]},
    'Una puerta abierta junto a la cocina. Adentro hay un teléfono verde y una repisa abatible. En la puerta, un pasador con dos muescas.':
        {'amplia': True, 'objeto': 'pasador', 'esperaToque': True, 'esperaMuda': 480},
    'Remi levanta el auricular. Un timbre al otro lado.':
        {'reacciones': [['remi', 'atenta', 620]]},
    'Cross cuelga.':
        {'esperaMuda': 310},
    'Cuando Remi saca el sobre, algo golpea el travesaño del asiento.':
        {'reacciones': [['remi', 'sobresalto', 450]]},
    'Un estuche negro, apenas más largo que un dedo, encajado entre la red y el travesaño. Remi levanta la red con el lápiz.':
        {'objeto': 'estuche', 'reacciones': [['remi', 'sospecha', 1040]]},
    'Abre la libreta en una página en blanco y copia el contorno a tamaño natural. Un agente recoge el estuche.':
        {'reacciones': [['remi', 'dibujando', 650]]},
    'Remi vuelve a leer la carta de Ana, de rodillas en el pasillo.':
        {'objeto': 'carta', 'reacciones': [['remi', 'preocupada', 1040]]},
    'Cross deja pasar un momento. Remi lo mira de reojo.':
        {'reacciones': [['remi', 'reojo', 730]]},
    'Remi se quita un zapato y le enseña el tacón.':
        {'sfx': 'objetos', 'detalle': 'tacon', 'reacciones': [['remi', 'senalando', 430], ['remi', 'burlona', 820]]},
    'Un agente les despeja el paso hasta el banco de la bodega. Cross deja la chaqueta en el D3.':
        {'reacciones': [['remi', 'complice', 390]]},
    'Cross regresa sin aliento.':
        {'sfx': 'clic', 'detalle': 'doce', 'reacciones': [['remi', 'dibujando', 1040]]},
    'Levanta el zapato de antes. Cross mira el tacón, la escalera y el reloj.':
        {'detalle': 'tacon', 'reacciones': [['remi', 'satisfecha', 1250]]},
    'Segundo intento. Ocho segundos desde el banco de la bodega.':
        {'sfx': 'clic', 'detalle': 'ocho', 'reacciones': [['remi', 'reojo', 1040]]},
    'Tercer intento. Seis segundos.':
        {'detalle': 'seis', 'reacciones': [['remi', 'sorprendida', 350], ['remi', 'dibujando', 690, 'lapiz']]},
    'Cross mira su pie. Lo retira.':
        {'reacciones': [['remi', 'reojo', 410]]},
    'Cross guarda la bolsa.':
        {'esperaMuda': 310, 'sfx': 'objetos'},
    'Una hebra de lana azul marino ha quedado prendida en el gancho de Stone.':
        {'amplia': True, 'objeto': 'lana', 'esperaToque': True, 'reacciones': [['remi', 'atenta', 480]]},
    'En el cartel hay una mano que deja caer una colilla. Debajo alguien ha escrito a lápiz «Cuarto aviso. El capitán».':
        {'esperaMuda': 1250, 'detalle': 'aviso'},
    'Se acerca sin tocarla.':
        {'reacciones': [['remi', 'sospecha', 480]]},
    'Una mano deja caer una colilla. El extremo dibujado está chamuscado.':
        {'esperaMuda': 1250, 'detalle': 'aviso'},
    'Cuelga el capitán por su lado. Cross encaja el auricular en la horquilla. Queda torcido. Tiene que empujarlo con el pulgar.':
        {'esperaMuda': 670, 'eco': 410},
    'Al echar la cabeza hacia atrás deja al descubierto dos rayas oscuras encima de la ceja. Se baja el pelo de un manotazo.':
        {'reacciones': [['bertha', 'sorpresa', 480], ['bertha', 'frustracion', 630]]},
    'La oficial humedece el pulgar y frota hacia el lado equivocado.':
        {'reacciones': [['bertha', 'frustracion', 420], ['remi', 'reojo', 380]]},
    'La oficial se palpa los dos bolsillos.':
        {'sfx': 'objetos', 'reacciones': [['bertha', 'contrarreloj', 450], ['bertha', 'sorpresa', 490]]},
    'Bertha le indica a Remi con el mentón que mida la distancia hasta la puerta. Espera a que se aleje.':
        {'reacciones': [['bertha', 'acusacion', 400], ['remi', 'atenta', 390], ['bertha', 'firme', 450]]},
    'Por primera vez desde que entró, deja que el cronómetro le cuelgue del cuello.':
        {'sfx': 'clic', 'reacciones': [['bertha', 'firme', 830]]},
    'Se engancha el cronómetro a la camisa.':
        {'sfx': 'clic', 'reacciones': [['bertha', 'cuenta', 560]]},
    'Alguien apoya unas cajas en el suelo, con cuidado. Bertha se cuadra de golpe.':
        {'reacciones': [['bertha', 'firme', 400]]},
    'Al salir, Bertha endosa a Cross una caja vacía. Cross la recibe sin dejar de mirar a Nora.':
        {'reacciones': [['bertha', 'acusacion', 480], ['comandante', 'serenidad', 600]]},
    'Las cambia ahí mismo. Enciende una linterna. Enciende la otra. Las apaga. Vuelve a encender la primera.':
        {'destello': True, 'reacciones': [['bertha', 'cuenta', 420], ['bertha', 'contrarreloj', 370, 'clic'], ['bertha', 'cuenta', 450, 'clic']]},
    'Le pone a Cross las pilas viejas en la mano.':
        {'sfx': 'objetos', 'objeto': 'gastadas', 'reacciones': [['bertha', 'acusacion', 1040]]},
    'Cross la deja en el suelo.':
        {'esperaMuda': 320},
    'Un gruñido de estómago. Larguísimo.':
        {'sfx': 'badum', 'tiembla': 0, 'reacciones': [['remi', 'sobresalto', 370], ['remi', 'tension', 620], ['remi', 'reojo', 350]]},
    'En el interior de la tapa hay dos sobres de sal pegados con cinta. Nora los despega y se los guarda.':
        {'sfx': 'objetos', 'detalle': 'sal', 'reacciones': [['comandante', 'serenidad', 1450]]},
    'Cross se descubre a medio levantar.':
        {'reacciones': [['comandante', 'sorpresa', 480]]},
    'Cross cierra la tapa. La vuelve a abrir y coloca la mitad del pan en la caja de Remi.':
        {'sfx': 'objetos', 'reacciones': [['remi', 'sorprendida', 390], ['remi', 'satisfecha', 610]]},
    'En la salida, Bluff espera con una bolsa abierta. Cross entrega el diario y firma el recibo.':
        {'sfx': 'lapiz', 'objeto': 'diario', 'reacciones': [['bluff', 'sobre', 1040]]},
    'A cambio, conserva una copia certificada.':
        {'esperaMuda': 510, 'sfx': 'paginas', 'objeto': 'copia'},
    'En la salida, Bluff espera con una bolsa abierta. Cross se abrocha el bolsillo y sigue de largo.':
        {'sfx': 'clic', 'reacciones': [['bluff', 'sobre', 450], ['bluff', 'sospecha', 590]]},
    'Nora la lee. Le da la vuelta. Vuelve a empezar.':
        {'objeto': 'carta', 'reacciones': [['comandante', 'serenidad', 640], ['comandante', 'sorpresa', 400, 'paginas'], ['comandante', 'serenidad', 600]]},
    'Al devolverle la bolsita a Cross, Nora la sostiene un instante más de la cuenta.':
        {'objeto': 'fosforo', 'reacciones': [['comandante', 'serenidad', 1040]]},
    'Cross mete el pulgar debajo del hilo.':
        {'objeto': 'credencial', 'reacciones': [['comandante', 'sorpresa', 460]]},
    'Nora saca un costurero del tamaño de una moneda.':
        {'sfx': 'clic', 'reacciones': [['comandante', 'serenidad', 490]]},
    'Dos puntadas y un nudo. Nora corta el hilo con los dientes.':
        {'objeto': 'credencial', 'reacciones': [['comandante', 'serenidad', 510], ['comandante', 'burla', 510, 'clac']]},
    'Cross se asoma por detrás de ella.':
        {'reacciones': [['remi', 'reojo', 510]]},
    'Remi le pone un panecillo en la mano. Reaper lo parte por la mitad y le ofrece un trozo.':
        {'reacciones': [['remi', 'complice', 390], ['reaper', 'entusiasmo', 590]]},
    'Cross abre la copia por el título.':
        {'esperaMuda': 670, 'sfx': 'paginas', 'objeto': 'copia'},
    'Cross deja la mano sobre el bolsillo, sin sacar nada.':
        {'reacciones': [['remi', 'atenta', 600]]},
    'Un guardia hace girar una llave. Remi se interpone entre la puerta y el guardia.':
        {'reacciones': [['remi', 'sobresalto', 420], ['remi', 'senalando', 510]]},
    'Weasley firma una hoja de la libreta. Repasa la tilde. Guarda la hoja para terminar la ese antes de entrar.':
        {'detalle': 'firma', 'reacciones': [['reaper', 'cabizbajo', 1250]]},
    'Se la guarda en el bolsillo del pecho. Se lo abotona.':
        {'sfx': 'clic', 'objeto': 'carta', 'reacciones': [['reaper', 'firme', 1040]]},
    'Un aviso. Los guardias abren la puerta.':
        {'reacciones': [['remi', 'tension', 530]]},
    'Antes de abrir, Remi engancha la punta de la corbata con dos dedos y la mete debajo del cuello de la camisa.':
        {'amplia': True, 'objeto': 'corbata-dentro', 'objetoFinal': 'corbata-puesta', 'sfx': 'objetos', 'reacciones': [['remi', 'atenta', 1250], ['remi', 'satisfecha', 1200]]},
    'Se abre la puerta. La punta sale por el otro lado.':
        {'amplia': True, 'objeto': 'corbata-fuera', 'reacciones': [['remi', 'sobresalto', 690], ['remi', 'decepcionada', 1080]]},
    'El periódico se pliega en cuatro. El hombre trata de metérselo en un bolsillo interior. Sobran dos dedos de papel.':
        {'sfx': 'paginas', 'detalle': 'titular', 'reacciones': [['rival', 'lectura', 370], ['rival', 'reposo', 880]]},
    'El juez se quita las gafas. Se las vuelve a poner.':
        {'reacciones': [['juez', 'pensativo', 490], ['juez', 'incredulidad', 490]]},
    'Pausa. El secretario hace girar el lápiz.':
        {'esperaMuda': 680, 'sfx': 'lapiz'},
    'El fiscal mira la silla vacía junto a Cross. Despliega el periódico hasta la mitad. Comprueba algo en el titular.':
        {'sfx': 'paginas', 'detalle': 'titular', 'reacciones': [['fiscal', 'pensativo', 480], ['fiscal', 'lectura', 770]]},
    'Remi le quita el periódico al ujier antes de que llegue a la mesa de la defensa.':
        {'sfx': 'paginas', 'detalle': 'aprendiz', 'reacciones': [['remi', 'sobresalto', 350], ['remi', 'enfadada', 900]]},
    'Remi mira el reverso. En el crucigrama, horizontal de once letras, hay tres soluciones escritas una encima de otra.':
        {'sfx': 'paginas', 'detalle': 'crucigrama', 'reacciones': [['remi', 'sospecha', 420], ['remi', 'inspirada', 830]]},
    'Raskolnikov se ha inclinado sobre la mesa. El juez levanta las cejas.':
        {'reacciones': [['fiscal', 'presion', 1180], ['juez', 'incredulidad', 490]]},
    'Weasley se pone de pie.':
        {'sfx': 'objetos', 'reacciones': [['reaper', 'firme', 190], ['reaper', 'saludo', 450]], 'movimiento': 'levantarse'},
    'Se sienta.':
        {'reacciones': [['reaper', 'cabizbajo', 440]], 'movimiento': 'sentarse'},
    'El cabo se levanta de un salto.':
        {'sfx': 'objetos', 'reacciones': [['reaper', 'saludo', 360]], 'movimiento': 'levantarse'},
    'Vuelve a sentarse.':
        {'reacciones': [['reaper', 'cabizbajo', 360]], 'movimiento': 'sentarse'},
    'La silla del acusado chirría. Se detiene a medio camino.':
        {'sfx': 'clac', 'reacciones': [['reaper', 'alza', 380], ['reaper', 'nervioso', 630]], 'movimiento': 'amago'},
    'Cross se da cuenta de que sigue señalando la foto. Lo baja.':
        {'reacciones': [['justo', 'normal', 500]]},
    'El fiscal se inclina hacia el secretario.':
        {'reacciones': [['fiscal', 'pensativo', 510]]},
    'Reaper retira la mano de la barandilla.':
        {'reacciones': [['reaper', 'cabizbajo', 510]]},
    'Bluff suelta el as. Vuelve a torcerse. El fiscal lo mira.':
        {'reacciones': [['bluff', 'nervios', 380], ['fiscal', 'ironia', 430]]},
    'Remi esconde una sonrisa detrás de la libreta.':
        {'reacciones': [['remi', 'escondida', 580]]},
    'El inspector le ayuda a despegar la bolsa.':
        {'sfx': 'objetos', 'reacciones': [['bluff', 'sobre', 500]]},
    'Cross mira al acusado. Reaper ha desabrochado el bolsillo de su camisa.':
        {'reacciones': [['justo', 'pensativo', 420], ['reaper', 'nervioso', 700]]},
    'El juez anota algo en un papel aparte. El fiscal espera.':
        {'sfx': 'lapiz', 'reacciones': [['juez', 'pensativo', 580], ['fiscal', 'reposo', 500]]},
    'Cuatro cabezas se vuelven hacia ella. La oficial se queda mirando al frente.':
        {'reacciones': [['juez', 'derecha', 450], ['fiscal', 'pensativo', 410], ['justo', 'pensativo', 390], ['remi', 'reojo', 390], ['bertha', 'firme', 810]]},
    'Cross mete la mano en el bolsillo. Bluff sigue su mano con la vista.':
        {'reacciones': [['justo', 'pensativo', 430], ['bluff', 'sospecha', 680]]},
    'Bluff la apoya sobre la mesa. Dos bufandas y el puño curvo de un paraguas.':
        {'detalle': 'bolsa', 'reacciones': [['bluff', 'sobre', 1250]]},
    'Murmullos del público.':
        {'reacciones': [['justo', 'nervios', 840]]},
    'Pasa una hoja. Silencio.':
        {'objeto': 'diario', 'reacciones': [['justo', 'documento', 1040]]},
    'Bluff se quita el sombrero. Le pasa un dedo por dentro del ala.':
        {'reacciones': [['bluff', 'pensativo', 640]]},
    'Se detiene. Lee el final para sí.':
        {'reacciones': [['bluff', 'sobre', 920]]},
    'Bluff lee. Cuando vuelve a su sitio lleva el sombrero en la mano.':
        {'sfx': 'paginas', 'reacciones': [['bluff', 'seriedad', 890]]},
    'El fiscal retira la mano de la bolsa.':
        {'reacciones': [['fiscal', 'reposo', 550]]},
    'El secretario entrega a la defensa una copia de la página nueve con la foto del diario.':
        {'sfx': 'paginas', 'objeto': 'diario', 'reacciones': [['justo', 'documento', 1040]]},
    'El juez espera. El secretario también.':
        {'reacciones': [['juez', 'incredulidad', 830]]},
    'El secretario le ofrece una. El juez borra. Sopla. Todavía se lee a través del papel.':
        {'sfx': 'lapiz', 'reacciones': [['juez', 'pensativo', 470], ['juez', 'preocupacion', 530]]},
    'El fiscal deja de pasar páginas. Bluff lo mira.':
        {'reacciones': [['fiscal', 'lectura', 350], ['bluff', 'sospecha', 610]]},
    'El inspector se rasca debajo de la barbilla.':
        {'reacciones': [['bluff', 'pensativo', 500]]},
    'Bluff se baja el ala del sombrero.':
        {'reacciones': [['bluff', 'nervios', 480]]},
    'Remi alarga la mano para recogerla. El fiscal se la pasa al juez.':
        {'objeto': 'tarjeta', 'reacciones': [['remi', 'entusiasmada', 480], ['fiscal', 'ironia', 435], ['juez', 'pregunta', 570]]},
    'El juez le devuelve el documento al fiscal. Éste lo sostiene entre dos dedos.':
        {'sfx': 'paginas', 'objeto': 'nota', 'reacciones': [['juez', 'pregunta', 410], ['fiscal', 'lectura', 640]]},
    'El fiscal devuelve el documento a la mesa de la defensa.':
        {'sfx': 'paginas', 'objeto': 'nota', 'reacciones': [['fiscal', 'argumento', 440], ['justo', 'documento', 840]]},
    'Remi, muy despacio, baja la mano.':
        {'reacciones': [['remi', 'senalando', 680], ['remi', 'decepcionada', 820]]},
    'En la primera fila, Gean se cubre la boca con las dos bufandas.':
        {'detalle': 'bufandas', 'reacciones': [['hertz', 'suplica', 1250]]},
    'El juez aparta el micrófono del borde de su mesa. Cesa el zumbido.':
        {'sfx': 'clic', 'reacciones': [['juez', 'preocupacion', 520]]},
    'Hertz despega la punta mojada de la camisa.':
        {'reacciones': [['hertz', 'nervioso', 520]]},
    'El fiscal saca un caramelo del bolsillo. Lo desliza por la mesa.':
        {'detalle': 'caramelo', 'reacciones': [['fiscal', 'ironia', 520]]},
    'El caramelo golpea los dientes de Hertz. Reaper baja la vista.':
        {'reacciones': [['hertz', 'suplica', 370], ['reaper', 'cabizbajo', 560]]},
    'Se saca el caramelo y busca un papel para envolverlo.':
        {'sfx': 'paginas', 'reacciones': [['hertz', 'nervioso', 430]]},
    'Mira al fiscal.':
        {'reacciones': [['fiscal', 'reposo', 590]]},
    'El secretario entrega a la defensa el parte de cabina.':
        {'esperaMuda': 440, 'sfx': 'paginas', 'objeto': 'parte'},
    'Golpea el micrófono con la palma. El juez da un salto. La taza se vuelca.':
        {'reacciones': [['hertz', 'alza', 370], ['juez', 'sorpresa', 570, 'tazas']]},
    'Hertz sigue mirando hacia delante mientras estira a ciegas una mano hacia un asiento vacío.':
        {'reacciones': [['hertz', 'alza', 470], ['hertz', 'cabizbajo', 820]]},
    'En la mesa del juez hay una segunda taza.':
        {'sfx': 'tazas', 'reacciones': [['juez', 'advertencia', 580]]},
    'Se da dos palmadas en la rodilla.':
        {'reacciones': [['hertz', 'firme', 250], ['hertz', 'saludo', 360, 'objetos']]},
    'El público empieza a murmurar.':
        {'reacciones': [['hertz', 'nervioso', 540]]},
    'Gean se quita el auricular que le quedaba puesto. Lo deja con la almohadilla hacia arriba.':
        {'sfx': 'objetos', 'reacciones': [['hertz', 'cabizbajo', 740]]},
    'Clic. Alguien en la última fila ya ha puesto en marcha el cronómetro.':
        {'reacciones': [['bertha', 'contrarreloj', 470]]},
    'El juez tantea por debajo de la mesa con la muñeca.':
        {'reacciones': [['juez', 'pensativo', 490], ['juez', 'preocupacion', 440]]},
    'La oficial se vuelve hacia el juez.':
        {'reacciones': [['bertha', 'firme', 410], ['juez', 'pregunta', 370]]},
    'El pulgar de Bertha se queda inmóvil.':
        {'reacciones': [['bertha', 'contrarreloj', 690], ['bertha', 'firme', 440]]},
    'Guarda una linterna detrás de la otra.':
        {'sfx': 'objetos', 'reacciones': [['bertha', 'frustracion', 510]]},
    'Deja el cronómetro sobre la barandilla. Sigue contando.':
        {'sfx': 'cronometro', 'reacciones': [['bertha', 'cuenta', 530], ['bertha', 'firme', 770]]},
    'Levanta la palma, rígida. Esta vez la mano termina el gesto, empujando el aire hacia atrás.':
        {'esperaMuda': 390},
    'Dos siluetas de perfil. Bertha lleva el pelo recogido altísimo. La cabeza de Stone apenas le llega a la nariz.':
        {'sfx': 'lapiz', 'reacciones': [['remi', 'dibujando', 1210]]},
    'Cross busca la mirada de Reaper. El cabo le sonríe y levanta un pulgar.':
        {'reacciones': [['justo', 'pensativo', 370], ['reaper', 'entusiasmo', 540]]},
    'El juez le hace una seña al secretario. Remi deja escapar el aire.':
        {'reacciones': [['juez', 'izquierda', 450], ['remi', 'satisfecha', 550]]},
    'El juez asiente. Reaper se vuelve hacia la defensa.':
        {'reacciones': [['juez', 'asentimiento', 830], ['reaper', 'presumido', 470]]},
    'El secretario moja la punta de la pluma.':
        {'esperaMuda': 390, 'sfx': 'lapiz'},
    'Cross saca las dos fichas. Esta vez se las enseña primero a Reaper.':
        {'sfx': 'paginas', 'objeto': 'PERFILES', 'reacciones': [['justo', 'documento', 850], ['reaper', 'firme', 630]]},
    'Baja el brazo.':
        {'reacciones': [['justo', 'normal', 600]]},
    'Bertha se lleva una mano a la boca.':
        {'reacciones': [['bertha', 'sorpresa', 780]]},
    'El ujier lleva la carpeta hasta la mesa del fiscal. Al pasar junto a la defensa, Raskolnikov la deja abierta por el examen de vista.':
        {'sfx': 'paginas', 'objeto': 'carpeta', 'reacciones': [['fiscal', 'lectura', 1040]]},
    'Hertz recorre la lámina con el dedo. Se detiene en la E de la última fila.':
        {'reacciones': [['hertz', 'alza', 490], ['hertz', 'cabizbajo', 780]]},
    'El juez toma el cartón del ujier y lo gira. Reaper mantiene los ojos fijos en el mismo lugar.':
        {'reacciones': [['juez', 'pensativo', 490], ['reaper', 'firme', 960]]},
    'Nadie dice nada. Bertha le arrebata el cartón al ujier y lo gira para comprobar la penúltima línea.':
        {'objeto': 'LAM', 'reacciones': [['bertha', 'sorpresa', 610], ['bertha', 'contrarreloj', 840, 'paginas']]},
    'El cronómetro sigue corriendo sobre la barandilla.':
        {'sfx': 'cronometro', 'reacciones': [['bertha', 'firme', 1200]]},
    'Se pone de pie. El guardia extiende el brazo tarde.':
        {'sfx': 'objetos', 'reacciones': [['reaper', 'firme', 420], ['reaper', 'suplica', 750]], 'movimiento': 'levantarse'},
}

# El generador valida que estas marcas solo cambien pausas y actuación.
FRASES = {
    ('remi', '¡Un número doble! ¡Con póster!'):
        '¡Un número doble! [p=190][m=orgullosa]¡Con póster!',
    ('remi', 'Bueno. Queda el de la puerta.'):
        'Bueno. [p=190][m=pensativa]Queda el de la puerta.',
    ('desconocido', 'Corrijo. Buenísimos.'):
        'Corrijo. [p=190][m=guino]Buenísimos.',
    ('bluff', 'No me digas eso, mujer. Ahora, si jugamos, te voy a mirar la nariz.'):
        'No me digas eso, mujer. [p=190][m=sospecha]Ahora, si jugamos, te voy a mirar la nariz.',
    ('reaper', 'Sí, señorita. Perdón.'):
        'Sí, señorita. [p=190][m=cabizbajo]Perdón.',
    ('reaper', 'Señor Hayes. Si habla con Hertz, dígale que la ventana era suya. Él lo entenderá.'):
        'Señor Hayes. Si habla con Hertz, dígale que la ventana era suya. [p=190][m=nervioso]Él lo entenderá.',
    ('hertz', 'Y si quieren saber quién la arregló, yo. En cuatro minutos. La otra vez tardé nueve.'):
        'Y si quieren saber quién la arregló, yo. [p=190][m=entusiasmo]En cuatro minutos. La otra vez tardé nueve.',
    ('hertz', '... ¿Y Weasley? ¿Come bien?'):
        '... [p=190][m=cabizbajo]¿Y Weasley? ¿Come bien?',
    ('hertz', 'Weasley estuvo once segundos sin respirar. Los conté. Casi me ahogo yo.'):
        'Weasley estuvo once segundos sin respirar. Los conté. [p=190][m=suplica]Casi me ahogo yo.',
    ('hertz', 'Hoy no voy a oír nada. Voy a mirar esto.'):
        'Hoy no voy a oír nada. [p=190][m=entusiasmo]Voy a mirar esto.',
    ('hertz', 'El fiscal. Habla muy poco. Pero cómo suena.'):
        'El fiscal. Habla muy poco. [p=190][m=entusiasmo]Pero cómo suena.',
    ('remi', 'Doce segundos. Por ahí ya te vi la cabeza. Ahora quiero saber cuándo se te empieza a oír.'):
        'Doce segundos. Por ahí ya te vi la cabeza. [p=190][m=inspirada]Ahora quiero saber cuándo se te empieza a oír.',
    ('remi', 'Ya. Es mucho pedir. Voy yo.'):
        'Ya. Es mucho pedir. [p=190][m=complice]Voy yo.',
    ('bertha', 'Mi linterna. Me temblaba el pulso. Se me cayó.'):
        'Mi linterna. Me temblaba el pulso. [p=190][m=firme]Se me cayó.',
    ('comandante', 'No es una orden. Es la cena.'):
        'No es una orden. [p=190][m=burla]Es la cena.',
    ('bertha', '¡PESCADO! ... Si queda.'):
        '¡PESCADO! ... [p=190][m=frustracion]Si queda.',
    ('remi', '¡Gracias! Uy. La mía dice «Weasley».'):
        '¡Gracias! [p=190][m=sorprendida]Uy. La mía dice «Weasley».',
    ('remi', 'Me han dado ocho páginas. ¡Ocho! Anoche las puse en fila en el pasillo y para entrar en el baño tuve que...'):
        'Me han dado ocho páginas. [p=190][m=entusiasmada]¡Ocho! Anoche las puse en fila en el pasillo y para entrar en el baño tuve que...',
    ('remi', 'Nos quedan dos cosas. ¡Rapidísimo! Ponga aquí «Para Tomás». Con ese al final.'):
        'Nos quedan dos cosas. ¡Rapidísimo! [p=190][m=dibujando]Ponga aquí «Para Tomás». Con ese al final.',
    ('rival', 'Se me había caído un gemelo. Tenía veintiséis años.'):
        'Se me había caído un gemelo. [p=190][m=ironia]Tenía veintiséis años.',
    ('remi', 'Precisamente. ¿Tú has visto la del juez?'):
        'Precisamente. [p=190][m=burlona]¿Tú has visto la del juez?',
    ('fiscal', 'Vine a sentarme frente a un rey, y me han puesto un peón.'):
        'Vine a sentarme frente a un rey, [p=190][m=ironia]y me han puesto un peón.',
    ('justo', '¡Tengo nombre! ¡Me llamo Cross Hayes!'):
        '¡Tengo nombre! [p=190][m=grito]¡Me llamo Cross Hayes!',
    ('fiscal', 'Lo sé. Sale aquí. Al lado de la escoba.'):
        'Lo sé. Sale aquí. [p=190][m=lectura]Al lado de la escoba.',
    ('fiscal', '...Por favor.'):
        '...[p=190][m=pensativo]Por favor.',
    ('juez', '¿A oscuras? ¿Y le dio?'):
        '¿A oscuras? [p=190][m=sorpresa]¿Y le dio?',
    ('fiscal', 'Al volver la luz lo vieron ir hacia la bodega. Así lo encontraron.'):
        'Al volver la luz lo vieron ir hacia la bodega. [p=190][m=lectura]Así lo encontraron.',
    ('bluff', '¿Suya? Pues ponía también «Pasta de dientes». Se la guardo, si quiere.'):
        '¿Suya? [p=190][m=guino]Pues ponía también «Pasta de dientes». Se la guardo, si quiere.',
    ('remi', '¡Otra vez! ¡Haz que ponga esa cara otra vez!'):
        '¡Otra vez! [p=190][m=entusiasmada]¡Haz que ponga esa cara otra vez!',
    ('fiscal', 'Qué hacía el abogado de la defensa si lo encontraba. Esperaba a otro.'):
        'Qué hacía el abogado de la defensa si lo encontraba. [p=190][m=reposo]Esperaba a otro.',
    ('juez', '¿Yo? ¡Oh! Gracias.'):
        '¿Yo? ¡Oh! [p=190][m=comprension]Gracias.',
    ('hertz', 'Ahí. Ahí volvió a respirar Weasley.'):
        'Ahí. [p=190][m=cabizbajo]Ahí volvió a respirar Weasley.',
    ('hertz', '¡Gracias! Tardé un mes en conseguirlo.'):
        '¡Gracias! [p=190][m=presumido]Tardé un mes en conseguirlo.',
    ('hertz', 'Perdón. ¿Se ha mojado los pies?'):
        'Perdón. [p=190][m=suplica]¿Se ha mojado los pies?',
    ('hertz', '...así que le puse el pie aquí, en la rodilla. Tiré con las dos manos y entonces, ¡BUM! Salté y me di aquí arriba.'):
        '...así que le puse el pie aquí, en la rodilla. Tiré con las dos manos y entonces, [p=190][m=alza]¡BUM! Salté y me di aquí arriba.',
    ('bertha', 'Diecinueve. A los diecinueve sigo despierta.'):
        'Diecinueve. [p=190][m=frustracion]A los diecinueve sigo despierta.',
    ('bertha', '¡AL DESPEGAR! ¡Por si se iba la...!'):
        '¡AL DESPEGAR! [p=190][m=sorpresa]¡Por si se iba la...!',
    ('justo', '...Que no lo condenen hoy.'):
        '...[p=190][m=firme]Que no lo condenen hoy.',
}
