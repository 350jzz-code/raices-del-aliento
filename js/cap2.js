/* Capítulo II (versión larga, ~22 min). Textos propios. */
window.HIST=window.HIST||{};
window.HIST.c2={t:"II · Echar raíces",ini:"inicio",min:20,v2:true,
recap:h=>{const P={rapido:"te lanzaste con Sol a ir deprisa",lento:"pediste empezar por lo básico",lin2:"le preguntaste a Lin antes de lanzarte"},M={m1:"te quedaste a escuchar al Maestro Rojo",m2:"le preguntaste al Maestro Rojo quién lo avalaba",m3:"os apartasteis del Maestro Rojo"};const n=h.notes;return `<p><b>Lo que elegiste:</b> con Sol, ${P[n.prisa]||"seguiste tu ritmo"}; ante el Maestro Rojo, ${M[n.maestro]||"seguiste tu camino"}.</p><p><b>Lo que practicaste:</b> el árbol que respira, brazos y aire al ritmo del cuerpo, sin retener; y una segunda vuelta tras ver la demostración.</p><p><b>Tu línea del cuaderno:</b> ${n.c2?"«"+n.c2.replace(/</g,"&lt;")+"»":"(en blanco)"}</p>`},
sc:{
inicio:{t:"Niebla en el claro",txt:[
"Amanece con niebla. Del árbol sin hojas cuelga ahora un hilo fino que baja hasta el suelo: una raíz que se hunde en la tierra, muy despacio, como si buscara algo. Lin está descalza sobre la hierba mojada, inmóvil, con los ojos casi cerrados.",
h=>"Teo te recibe con la libreta abierta. —Ayer escribiste: «"+(h.notes.c1?h.notes.c1.replace(/</g,"&lt;"):"…")+"». Lo he releído por si te sirve volver a ello."+({a1:" El brote sigue con la punta seca; Lin dice que es normal.",a2:" Y el brote sigue verde. Lo miro cada mañana, no te lo voy a negar.",a3:" Y el brote sigue verde. Lo miro cada mañana, no te lo voy a negar."}[h.notes.atajo]||""),
"—Hoy no vamos a subir nada —dice Lin, sin abrir los ojos—. Los árboles primero crecen hacia abajo. Antes de cualquier rama hay que tener dónde agarrarse. Hoy hablamos de los pies.",
"Te descalzas sin que nadie te lo pida. La hierba está fría y mojada, y notas el suelo de una forma que hacía años que no notabas. Es una sensación tonta, casi infantil, y te gusta."],ch:[["Continuar","pies"]]},
pies:{t:"Por qué empezar por los pies",txt:[
"—Todo el mundo quiere empezar por arriba —dice Lin, abriendo por fin los ojos—. Por la cabeza, por la respiración, por la mente. Nadie quiere hablar de los pies. Y casi todo lo que se llama «equilibrio», físico o de otro tipo, se construye desde abajo.",
"—¿Por qué? —pregunta Teo, ya con el lápiz.",
"—Por algo muy sencillo: el cuerpo es un sistema de palancas que se apoya sobre dos superficies del tamaño de una hoja de papel. Si las sientes y repartes bien el peso, el resto se organiza. Si no, el cuerpo compensa con tensión en rodillas, caderas, hombros, cuello. A veces, aprender a apoyar bien los pies alivia esa tensión de arriba; no siempre, pero merece probarlo. 🟡",
"—La tradición lo llama <i>arraigarse</i> <span class=\"tag t-trad\">🟡 Tradición</span> —sigue—. Dice que el peso «baja» y la mente se asienta. Yo te lo digo de otra manera: si estás de pie y sientes el suelo, es más difícil quedarte en tu cabeza dando vueltas a lo mismo. Compruébalo.",
"Pruebas. Los pies contra la hierba fría, el peso repartido entre el talón, la base del dedo gordo y la base del meñique. Rodillas ligeramente flojas. Respiras. Algo se asienta, de verdad, aunque no sabrías decir qué.",
"—Y ahora —dice Lin— vamos a hacer algo con esa sensación."],
nota:"Caminar descalzo en un suelo seguro despierta la planta del pie. La tradición lo vincula a «cargarse de energía de la tierra»: eso no está demostrado 🔴. Lo que sí es razonable es que entrena el equilibrio y la sensibilidad del pie. Cuidado con el frío, los cristales y, si tienes diabetes o poca sensibilidad en los pies, consúltalo antes.",
ch:[["Continuar","sol"]]},
sol:{t:"Sol tiene prisa",txt:[
"El ruido llega antes que ella: pasos rápidos por el camino, una mochila que se cae, una risa que no pide disculpas. Sol entra en el claro como quien entra en su casa, una mujer de veintitantos con el pelo revuelto, una sudadera que parece puesta del revés y unas zapatillas que no se ha atado.",
"—¿Es aquí? Me han dicho que aquí enseñan qigong. He visto un vídeo de ocho ejercicios con nombres chulísimos, «tensar el arco para disparar al águila», eso está bien. ¿Me enseñáis la serie entera? Yo ya sé moverme, bailo desde los seis años. ¿Cuántas repeticiones, veinte, treinta?",
"Teo levanta una ceja sin soltar el lápiz. Lin sonríe sin moverse. Empiezas a entender que Sol va a ser un pequeño huracán, de los que te caen bien a la tercera conversación y te agotan a la décima.",
"—Me llamo Sol —dice, ahora sí, mirándote—. Pon los brazos así. Enséñame lo que sabes.",
"Hay algo contagioso en su energía. Una parte de ti quiere dejarse arrastrar."],ch:[["«Vamos deprisa»","rapido","prisa:rapido"],["«Primero lo básico, ¿no?»","lento","prisa:lento"],["Preguntar a Lin","lin2","prisa:lin2"]]},
rapido:{t:"Tu rodilla opina",txt:[
"Te lanzas con Sol. Brazos arriba, piernas abajo, una y otra vez, cada vez más deprisa, riéndoos. A la décima repetición notas un pinchazo en la rodilla. No es fuerte, pero es claro.",
"Sol, que no lo ha notado, sigue. Lin se acerca, sin prisa, y pone una mano en tu hombro. —Eso que sientes es información, no un examen. Un dolor en una articulación es señal de parar, no de aguantar. Aquí trabajamos a un ritmo en el que puedas reírte mientras lo haces. Es una regla práctica de quien enseña, no una cifra científica.",
"Sol se detiene, por fin. Tiene la cara roja. Se sienta de golpe en la hierba, frotándose la rodilla derecha. —Uy. A mí también me ha dado un tirón.",
"Lin os mira a los dos sin reproche. —Es la manera más común de aprender esto, y la más cara. Vamos a hacerlo de otra forma."],ch:[["Parar y respirar","brocado"]]},
lento:{t:"Primero lo básico",txt:[
"—Primero lo básico, ¿no? —dices.",
"Sol resopla, pero se ríe. —Vale, vale. Pero que sea divertido.",
"—Lo será —dice Lin—. Bailas desde los seis años, ¿verdad? ¿Te acuerdas de la primera vez que el cuerpo se movió sin que tú lo mandaras? Eso se parece más a esto que a una tabla de ejercicios.",
"Sol se queda callada un segundo. —No lo había pensado así."],ch:[["Continuar","baile"]]},
lin2:{t:"Lo que dice Lin",txt:[
"—¿Tú qué opinas, Lin? —preguntas.",
"—Las repeticiones importan menos que cómo las haces —dice Lin—. Treinta movimientos hechos con prisa entrenan la prisa. Tres hechos con atención entrenan la atención. Y lo segundo es lo que quieres.",
"—Además, yo no puedo ver desde aquí cómo te colocas. Lo mejor es que te grabes y te mires, o que alguien te corrija en persona. Un vídeo enseña, pero no corrige.",
"Sol resopla con una sonrisa: —Vale. Pero que no sea aburrido."],ch:[["Continuar","baile"]]},
baile:{t:"Baile y quietud",txt:[
"Sol se descalza sin que nadie se lo pida, y enseña cómo baila: un giro de cadera, una onda que sube por la columna, los brazos como cintas. En dos segundos parece otra persona. Tú, de pie a su lado, te sientes un poste.",
"—Bonito —dice Lin—. Ahora hazme lo mismo, pero a un tercio de velocidad y con los ojos casi cerrados.",
"Sol lo intenta. Se tambalea. Se ríe. Lo vuelve a intentar y, a la segunda, algo cambia: se queda más quieta por dentro que por fuera. —Esto es más difícil de lo que parece —admite.",
"—Porque te obliga a sentir lo que antes el impulso tapaba —dice Lin—. El movimiento rápido te deja esconderte. El lento no.",
"Teo escribe algo. Cuando lo lees por encima, pone: «Sol, calladísima, 40 s. Récord.»"],ch:[["Continuar","brocado"]]},
brocado:{t:"El brocado de ocho piezas",txt:[
"Lin os sienta a los tres en círculo, sobre la hierba, ya algo menos húmeda. El sol empieza a abrirse paso entre la niebla.",
"—Lo que vamos a aprender se llama <b>Baduanjin</b>, «ocho piezas del brocado de seda». Es una serie de ocho ejercicios suaves, de pie, que se practica desde hace siglos en China, aunque la versión que se enseña hoy es moderna, estandarizada hace unas décadas. Los nombres son poéticos: «sostener el cielo con las manos», «tensar el arco», «mirar hacia atrás». Cada uno trabaja el cuerpo de una manera: estirar, girar, flexionar, equilibrar.",
"—¿Y funciona? —pregunta Teo, que por una vez pregunta lo mismo que tú pensabas.",
"—Depende de lo que esperes. Una revisión de 2023 reunió 14 ensayos, con algo más de mil personas de mediana edad y mayores, y sus autores concluyen que el Baduanjin puede mejorar el equilibrio y la condición física. <span class=\"tag t-inv\">🟢 Investigación</span> Eso sí: pocos ensayos, muestras pequeñas y calidad mejorable. Es ejercicio de baja intensidad y ayuda en lo que ayuda ese tipo de ejercicio: movilidad, fuerza suave, equilibrio, cierta calma. Quien te diga que cura enfermedades no tiene con qué probarlo.",
"—En mayores, el tai chi, primo cercano del Baduanjin, sí ha mostrado reducir el número de personas que sufren caídas, según la revisión Cochrane de 2019.",
"—Lo de «ocho» es solo un número. Lo importante es aprender una pieza bien antes de pasar a la siguiente. Se aprende mejor con profesor, o grabándote. Yo te lo describo; tu cuerpo lo tiene que comprobar."],
nota:"Revisión de Lin y colaboradores (BMC Complementary Medicine and Therapies, 2023): 14 ensayos aleatorizados, 1.048 participantes; concluyen que el Baduanjin puede mejorar equilibrio y condición física, con calidad metodológica variable. Revisión Cochrane 2019 sobre prevención de caídas en mayores: el tai chi reduce el número de personas que se caen (RR 0,80). Ninguna de estas prácticas sustituye a un tratamiento.",
ch:[["Continuar","errores"]]},
errores:{t:"Tres errores que casi todos cometemos",txt:["—Antes de empezar —dice Lin—, tres errores. Los hemos cometido todos, yo la primera, y conviene reconocerlos pronto.","—<b>El primero: apretar para hacerlo bien.</b> Crees que concentrarte es tensar. Aprietas la mandíbula, los hombros, las manos. Pero lo que se busca es lo contrario: firmeza sin dureza. Un truco: si notas que la lengua está pegada al paladar con fuerza, suéltala.","—<b>El segundo: bloquear las rodillas.</b> Con las piernas rectas del todo, el peso cae sobre las articulaciones. Unos milímetros de flexión las protegen y dejan que los músculos trabajen. No hace falta que se note desde fuera.","—<b>El tercero: contener la respiración sin darte cuenta.</b> Pasa casi siempre que alguien se concentra. De repente llevas diez segundos sin respirar. Si te ocurre, no te castigues: suelta el aire y sigue. Aquí nunca retenemos el aire a propósito.","Teo apunta los tres errores y, al lado, una pregunta: «¿Cuál cometo yo?». Lo tacha enseguida y escribe: «Los tres.»","—Una comprobación breve —dice Lin—. Ponte de pie y lleva la atención a tu mandíbula, a tus rodillas y a tu respiración, en ese orden. Tres segundos cada una. ¿Alguna de las tres estaba como acabo de contar?","Lo pruebas. La mandíbula, apretada. Las rodillas, sí, bloqueadas. La respiración, por suerte, ahí, sin dramas. Dos de tres. No está mal para empezar."],ch:[["Continuar","ej2"]]},
ej2:{t:"Ejercicio: el árbol que respira",ex:180,pautas:[[0,"Pies a la anchura de los hombros, rodillas flojas, hombros caídos. Brazos a los lados."],[20,"Sube los brazos despacio, como abrazando un globo, mientras tomas aire por la nariz. Unos 4 segundos; no esperes al reloj."],[30,"Sin pausa arriba, baja los brazos y suelta el aire, un poco más largo. Repite a tu ritmo, con ciclos de 8-10 segundos."],[80,"Sigue con el ritmo que pida tu cuerpo. Sin llegar al límite, sin retener el aire en ningún punto."],[120,"Mira cómo apoyas los pies. Si hay tensión en la mandíbula o los hombros, suéltala."],[160,"Dos vueltas más, muy despacio. Después, quédate quieto un momento."]],txt:[
"—Levantaos —dice Lin—. Los tres. Sol, tú también, aunque ya hayas estado a tope.",
"Lin camina entre vosotros, ajustando sin tocar. —Mira cómo apoyas los pies. Cómo están los hombros. Ahora el globo pesa un poco menos.",
"El reloj te irá guiando paso a paso. Unas cuantas repeticiones, con el ritmo que pida tu cuerpo, <b>sin retener el aire</b> y sin llegar al límite.",
"<small>Si algo duele, te mareas o te cansas, para y siéntate. Eso es parte del ejercicio, no un fallo. No hay que hacerlo perfecto.</small>"],
nota:"Este es el gesto de la primera pieza del Baduanjin, simplificado. La tradición lo llama «sostener el cielo con las manos». Lo que puedes comprobar tú es cómo se mueven tus hombros y tu columna, y si respiras sin apretar.",
ch:[["He terminado","video"]]},
video:{t:"Para ver: las dos primeras piezas",txt:[
"Sol, que sigue a tu lado, susurra: —Oye, esto es casi como un baile, pero más lento.",
"—Míralo en vídeo —dice Lin—. Hay una demostración muy clara de las ocho piezas. Mira solo las dos primeras, de 0:43 a 3:50, unos tres minutos. Fíjate en tres cosas: cómo se mueven los pies, dónde miran los ojos y cuánto dura cada movimiento. No los copies todavía. Primero mira.",
"—Y apunta qué diferencias ves con lo que acabas de hacer —añade Teo—. Es la mejor manera de corregirse sin profesor."],
vid:{u:"https://www.youtube.com/watch?v=rSzpTLQap0o&t=43s",t:"Baduanjin · demostración de Faye Yip (versión estándar CHQA) · mira de 0:43 a 3:50 (en inglés, nombre de cada pieza en pantalla)",n:"Una demostración de la serie estándar de ocho piezas. No hay instrucciones habladas: es solo la demostración, así que conviene mirarla dos veces y compararla con lo que sientes tú."},
ch:[["Continuar","ej2b"]]},
ej2b:{t:"Segunda vuelta",ex:120,pautas:[[0,"Vuelve a la primera pieza, ahora con lo que has visto. Pies firmes."],[20,"Antes de subir los brazos, dobla ligeramente las rodillas desde la ingle, como si la pelvis fuera un cuenco lleno de agua que no quieres volcar."],[50,"Sube los brazos despacio con la inhalación (unos 4 segundos) y baja con la exhalación, sin pausas. Repite a tu ritmo; el reloj no manda sobre tu respiración."],[85,"Nota si la zona baja del vientre está suelta o apretada. Si te falta aire o te mareas, para y respira normal."]],txt:[
"—Otra vez, pero ahora con algo nuevo —dice Lin—: la cadera. Se dobla desde la ingle, no desde la espalda. La tradición lo llama <i>kua</i>. <span class=\"tag t-trad\">🟡 Tradición</span>",
"Lo pruebas. La diferencia es sutil pero real: la espalda queda más larga y las piernas trabajan sin que el peso se vaya a las rodillas.",
"<small>Si notas dolor de espalda, de rodillas o molestia en la zona pélvica, para. Si te interesa profundizar en la zona baja del abdomen, un fisioterapeuta de suelo pélvico puede ayudarte mejor que esta historia.</small>"],
nota:"La tradición dice que esa zona baja del vientre puede estar tensa por hábito (apretar, contener), y que conviene dejarla suelta. 🟡 Que exista tensión excesiva en el suelo pélvico es un problema reconocido en fisioterapia, pero eso no demuestra la explicación tradicional.",
ch:[["Continuar","maestro"]]},
maestro:{t:"El Maestro Rojo",txt:[
"La tarde se va deshaciendo. Lin ha ido a buscar agua y estáis practicando los tres cuando aparece un hombre por el camino. Una túnica roja, una barba recortada con cuidado, un bastón que lleva más de adorno que de apoyo. Camina despacio, como quien sabe que le miran.",
"—No os paréis —dice con una voz cálida y grave—. Hacía tiempo que no veía a nadie practicar con tanto gusto. Tú —y te señala a ti—: tienes los hombros más altos de lo que crees. Los llevas como un abrigo. Suéltalos.",
"Es verdad. Lo habías notado esa misma mañana. Lo suelta de pasada, con una sonrisa, y te descoloca lo acertado que suena.",
"—Me llaman el Maestro Rojo —sigue—. Vengo de un linaje que no se nombra. Puedo corregir en un año lo que a vosotros os llevaría diez. Solo hay una condición: obediencia. Si dudáis de mí, el camino se cierra. Y lo que enseño es para quien se compromete de verdad: dejad los médicos que os dicen que no podéis, y no habléis de esto con vuestra familia, que no lo entendería.",
"Sol se ha puesto de pie de un salto, fascinada. Teo ha cerrado la libreta, despacio. El Maestro Rojo te mira a ti, solo a ti."],ch:[["Quedarte a escucharle, tiene algo de razón","m1","maestro:m1"],["Preguntarle quién lo avala","m2","maestro:m2"],["Mirar a Lin y a Teo","m3","maestro:m3"]]},
m1:{t:"Lo cierto y lo que no",txt:[
"Te quedas un instante más de lo necesario. Lo de los hombros era cierto. Y precisamente por eso, lo demás te suena casi razonable.",
"Teo se pone a tu lado, serio, sin levantar la voz. —Acertó una cosa verdadera y la usó de llave. Después pidió tres cosas a la vez: obediencia, dejar al médico, callarte ante tu familia. Una sola de ellas ya sería señal de alarma.",
"Lin ha vuelto con un cubo de agua. No dice nada al principio. —Un buen profesor te deja preguntar —dice al fin—, no te aísla y no te pide que dejes el médico. <span class=\"tag t-seg\">⛔ Aviso de seguridad</span>",
"El Maestro Rojo sonríe con los labios, no con los ojos. —Qué poca fe. —Y se va camino abajo sin mirar atrás. Sol se queda mirándole hasta que desaparece."],nota:"Varios libros de este mundo cuentan maestros que engañan, retienen información o empujan al aislamiento; sus propios autores lo reconocen. Si algo así te pasa, habla con alguien de confianza o con un profesional.",ch:[["Continuar","despues"]]},
m2:{t:"La pregunta",txt:[
"—¿Quién lo avala, y qué se ha medido? —preguntas.",
"El Maestro Rojo se queda un segundo con la sonrisa congelada. —¿Avalar? Mi linaje se avala solo. Los resultados hablan.",
"—¿Qué resultados? ¿De cuántas personas? —insiste Teo, con el lápiz levantado.",
"El hombre se ríe sin ganas, gira sobre los talones y se va. Sol silba. —Eso fue un mate.",
"Teo te enseña la libreta: «Preguntó. Se fue. Dato.»"],ch:[["Continuar","despues"]]},
m3:{t:"Un paso atrás",txt:[
"Os miráis. Nadie dice nada, pero os apartáis del hombre a la vez, como si hubierais leído el mismo guion. Sol, fascinada, tarda un segundo más en dar el paso. Pero lo da.",
"El Maestro Rojo insiste un rato, baja más la voz, habla de «elegidos» y de «quien duda pierde». Después, al ver que nadie responde, recoge el bastón y se marcha por donde vino."],ch:[["Continuar","despues"]]},
despues:{t:"Lo que Lin no dice",txt:[
"Lin deja el cubo en el suelo. No dice nada durante un rato. Tiene los ojos fijos en el punto donde el camino gira y el hombre desaparece, más tiempo del necesario. Algo en su cara cambia, apenas: una sombra, una arruga que antes no estaba.",
"—¿Lo conocías? —pregunta Teo, con cuidado.",
"—No —responde Lin—. Pero conozco su manera de hablar. —Y no dice más.",
"Os quedáis los tres un momento en silencio. Sol, por una vez, no tiene nada que añadir. Teo apunta algo que no quiere que veas.",
"—El suelo es lo primero y lo último —dice Lin al fin, recogiendo la escoba—. Se puede enseñar mucho y prometer mucho, pero si no sientes el suelo, lo que te prometan no lo vas a poder usar."],ch:[["Continuar","cierre"]]},
cierre:{t:"Una línea para tu cuaderno",diary:true,txt:["Teo te alcanza la libreta, abierta por una página nueva. —Una línea: ¿cómo sentiste los pies hoy? No hace falta que sea profundo. Puede ser «fríos». Lo importante es que lo escribas tú."],ch:[["Continuar","fin"]]},
fin:{t:"La raíz baja",fin:true,txt:[
"Esa noche, bajo el árbol, la raíz del hilo toca por fin el suelo. Lo ves con la última luz: un hilo que hace un rato colgaba se hunde ahora en la tierra como si siempre hubiera estado ahí.",
h=>({rapido:"Sol duerme apoyada en su mochila, con la rodilla derecha un poco hinchada. —Mañana la miramos —dice Lin, sin drama—. Es un aviso, no una tragedia.",lento:"Sol duerme apoyada en su mochila, por fin en silencio.",lin2:"Sol duerme apoyada en su mochila, por fin en silencio."}[h.notes.prisa]||"Sol duerme apoyada en su mochila."),
"Teo repasa su libreta a la luz de una vela. Lin, a lo lejos, sigue mirando el camino por el que se fue el hombre de la túnica roja.",
"—Mañana subimos un poco —dice, sin volverse—. Por dentro, el árbol tiene ríos."]}
}};
