/* Capítulo III (versión larga, ~22 min). Textos propios. */
window.HIST=window.HIST||{};
window.HIST.c3={t:"III · El tronco y los ríos",ini:"inicio",min:19,v2:true,
recap:h=>{const S={cuidar:"acompañaste a Sol al médico del pueblo",seguir:"seguiste la práctica mientras Sol descansaba"},P={plantas:"le pediste a Lin algo para "+({dormir:"dormir",calma:"calmarte",curio:"tu curiosidad"}[h.notes.motiv]||"ti")};const n=h.notes;return `<p><b>Lo que elegiste:</b> ${S[n.sol]||"atendiste a Sol a tu manera"}.</p><p><b>Lo que practicaste:</b> el recorrido del cuerpo, de los pies a la cabeza, notando sin cambiar nada.</p><p><b>Tu línea del cuaderno:</b> ${n.c3?"«"+n.c3.replace(/</g,"&lt;")+"»":"(en blanco)"}</p>`},
sc:{
inicio:{t:"Sol se sienta de golpe",txt:[
"Sol no ha dormido bien. Se nota en cómo pisa, en cómo se frota la nuca cada pocos pasos. Ha salido antes que nadie a practicar, sin desayunar, con los auriculares puestos y el pelo recogido con prisa. Cuando llegas al claro, la ves a medio movimiento: un brazo arriba, el otro a medio caer. Entonces se detiene, se lleva la mano a la frente y se sienta en la hierba como si alguien le hubiera quitado el suelo.",
"—Estoy bien, estoy bien —dice, antes de que nadie pregunte—. Es que me he mareado un poco.",
"Lin llega antes que tú. No corre, pero cruza el claro más deprisa de lo que le has visto nunca. Se agacha junto a Sol y le habla con una voz tranquila y muy clara: —Siéntate con la espalda apoyada. Respira normal, sin forzar. ¿Hay dolor en el pecho, opresión, visión borrosa, hormigueo? —Sol niega con la cabeza—. Bien. Bebe un poco de agua, despacio.",
h=>h.notes.prisa==="rapido"?"Sol se frota la rodilla derecha, que sigue algo hinchada desde ayer. —Es la rodilla y el mareo, todo junto, mira qué suerte —intenta bromear.":"Sol intenta sonreír, pero tiene la cara pálida.",
"—Escúchame —dice Lin—. Esto es lo que quiero que todos tengáis claro, y lo digo ahora porque es el momento de decirlo: si hay un mareo que no pasa, dolor en el pecho, falta de aire, un desmayo o un malestar que persiste, no se espera a ver qué pasa. Se pide ayuda, y ante dolor de pecho, falta de aire o un desmayo, se llama al 112 sin esperar. Aquí no hay ninguna medalla por aguantar.",
"Teo ha dejado la libreta y le sostiene la cantimplora. Nadie dice nada durante un minuto largo. Poco a poco el color le vuelve a la cara a Sol."],ch:[["Continuar","decide"]]},
decide:{t:"¿Qué haces?",txt:[
"Cuando pasa el susto, Lin te mira a ti. —Sol se ha mareado, y quizá solo sea el ayuno y el madrugón. O no. Yo no lo sé, y ninguno de nosotros es médico. Hay un consultorio en el pueblo; andando son tres cuartos de hora, así que lo razonable es que antes coma algo, descanse un rato y vayáis en el coche de Teo.",
"Sol protesta: —No hace falta, de verdad. Puedo seguir.",
"Tú decides qué le dices."],ch:[["Acompañarla al consultorio","cuidar","sol:cuidar"],["Dejar que descanse y seguir con la práctica","seguir","sol:seguir"]]},
cuidar:{t:"Camino al pueblo",txt:[
"Sol come un poco de pan y fruta, espera un cuarto de hora sentada, y luego salís los dos en el coche de Teo por un camino de tierra que baja entre olivos. Sol va callada casi todo el trayecto. A medio trayecto, suelta: —Me da rabia. Llevo meses queriendo hacer las cosas bien y lo hago siempre mal: demasiado deprisa, demasiado fuerte.",
"—No lo haces mal —dices—. Lo haces con ganas.",
"—Es lo mismo —contesta, sin ganas de discutir.",
"En el consultorio la atiende una médica joven. Le toma la tensión, le pregunta si ha comido, si ha dormido, si ha tenido algo parecido antes. No encuentra nada alarmante; le dice que coma antes de hacer ejercicio, que duerma más y que vuelva si se repite.  A la vuelta, Sol camina algo más ligera. —Gracias por venir —dice—. Me habría ido sola y me habría quedado callada.",
"Hay algo que cambia entre vosotros esa tarde. No es una gran confesión, solo la sensación de que, si algo le pasa, te lo dirá."],ch:[["Volver al claro","rios"]]},
seguir:{t:"Tú sigues",txt:[
"Sol acaba aceptando descansar a la sombra, con la espalda contra el tronco y los ojos cerrados. Tú sigues con la práctica, un poco inquieto; cada pocos minutos miras de reojo para comprobar que respira con normalidad.",
"Al cabo de una hora se levanta, dice que ya está bien y que tiene un hambre enorme. Lin la mira con atención. —Come algo, y mañana, si repite, vamos al consultorio. Sin discusión.",
"Sol asiente. No hay drama. Pero algo en la mirada de Lin te dice que esta conversación no ha terminado, y que quizá la próxima vez convenga no esperar tanto."],ch:[["Continuar","rios"]]},
rios:{t:"Los ríos del tronco",txt:[
"Por la tarde, ya con Sol comida y de mejor humor, Lin dibuja en el suelo, con una rama, cinco líneas que suben desde las raíces hasta el tronco. Las separa con pequeños círculos.",
"—Esto es un mapa —dice—. La medicina tradicional china representa el cuerpo como un paisaje de ríos y órganos. Cinco órganos principales, cada uno con una emoción, una estación y un «canal» por el que fluye lo que ellos llaman <i>qi</i>. Hígado y enfado. Corazón y alegría, o inquietud. Bazo y preocupación. Pulmón y tristeza. Riñón y miedo.",
"Teo levanta la mano, como en clase. —¿Y eso está probado?",
"—Es un marco de la tradición <span class=\"tag t-trad\">🟡 Tradición</span> —dice Lin—. No está demostrado que una emoción cause una enfermedad en un órgano determinado, ni que existan canales como estructuras físicas. Tampoco sirve para diagnosticar. Pero tiene una utilidad práctica: te da un vocabulario para observarte. Cuando llevas tres días preocupado y notas el estómago raro, alguien ya había dibujado esa relación hace dos mil años. Y quizá no esté tan equivocada como para despreciarla: la preocupación sostenida y el malestar digestivo se acompañan en la experiencia de mucha gente.",
"—Un mapa no es el territorio —dice Teo, casi para sí.",
"—Eso es. Úsalo como el mapa de una ciudad que no conoces: para orientarte, no para discutir con la ciudad."],
nota:"La relación órgano-emoción de la medicina china es un marco simbólico, no anatomía. Lo que la ciencia sí estudia es la relación entre el estrés, las emociones y el sistema digestivo (el llamado eje intestino-cerebro), con resultados diversos y aún en investigación.",
ch:[["Continuar","cuerpo"]]},
cuerpo:{t:"El cuerpo avisa",txt:[
"Teo deja de escribir. Por primera vez desde que le conoces parece incómodo. —Tengo un nudo en el estómago desde que llegué. Lo apunté el primer día y no se ha ido. No sé por qué.",
"Lin le mira con cariño, sin lástima. —El neurólogo António Damasio defiende desde hace décadas que las señales del cuerpo —el nudo en el estómago, el corazón rápido— influyen en cómo decidimos, aunque no nos demos cuenta. Es una hipótesis influyente y discutida, no un hecho cerrado. <span class=\"tag t-trad\">🟡</span> Lo que sí es razonable es que observar esas señales te ayuda a notar cuándo estás tenso o cuándo algo no te encaja.",
"—¿Y si no sientes nada? —pregunta Sol—. Yo nunca noto nada hasta que me mareo.",
"—Entonces la práctica es mirar antes del mareo —dice Lin—. Hay personas que notan mucho y personas que notan poco, y ninguna es mejor. Pero se puede entrenar. Y una advertencia: sentirte tranquilo no demuestra que estés bien. El cuerpo puede estar mal sin avisar, y puede avisar sin estar mal. Ante dolor, mareo o un malestar que persiste, el criterio no es «cómo me siento», es «lo consulto con un profesional».",
"Teo se frota el estómago sin darse cuenta. —O sea: observar sí, diagnosticarme yo solo, no.",
"—Exacto."],
nota:"La llamada «hipótesis del marcador somático» de Damasio propone que las señales corporales participan en la toma de decisiones. Tiene apoyo en algunos estudios y críticas en otros. Lo que aquí se usa es solo su idea práctica: prestar atención a las señales del cuerpo como una fuente de información más.",
ch:[["Continuar","latido"]]},
latido:{t:"El latido sin pulsera",txt:[
"Teo ha traído una cosa del pueblo: una cajita de cerillas, nada más. —Un experimento de cinco minutos, sin aparatos —dice—. Siéntate y quédate quieto. Sin tomarte el pulso, sin mirar el reloj: ¿puedes notar tu latido? No hace falta que lo cuentes bien; solo decir si lo notas o no.",
"Lo intentas. Al principio no hay nada, después, en el pecho o en la yema de los dedos, un golpe sordo, débil, a su ritmo. Sol dice que ella lo nota en las orejas. Teo dice que él solo lo nota cuando se acuerda de que le da miedo no notarlo, y os reís los tres.",
"—A esto los investigadores lo llaman <i>interocepción</i>: la percepción de lo que pasa dentro del cuerpo —explica Lin—. Se ha estudiado con una prueba sencilla: se le pide a la persona que cuente sus latidos durante un rato sin tomarse el pulso y se compara con lo que registra un aparato. Unas personas aciertan bastante, otras muy poco, y la mayoría estamos en medio. <span class=\"tag t-inv\">🟢 Investigación</span> Hay trabajos que relacionan esta capacidad con cómo vivimos la ansiedad y las emociones, pero la relación no es simple, y la prueba del latido se discute como medida. No significa que notar más el latido te haga mejor persona, ni que no notarlo sea un fallo.",
"—Entonces, ¿para qué sirve? —pregunta Sol.",
"—Para darte cuenta de que el cuerpo está ahí hablando bajito todo el tiempo. Casi siempre lo tapamos con ruido. Lo único que te pido es que esta semana, una vez al día, pares diez segundos y te preguntes: ¿qué noto ahora mismo en el cuerpo? Sin arreglarlo. Una palabra basta: «tensión», «calor», «cansancio», «nada». Ese «nada» también vale.",
"Teo abre la cajita y reparte tres cerillas sin encender. —Una por cada vez que lo hagas hoy. Al final del día las cuentas. Si sobran, sobran.",
"Sol guarda la suya en el bolsillo como si fuera una moneda de la suerte. Lin la mira y no dice nada, y eso también es una forma de aprobar."],
nota:"La «interocepción» es la percepción de las señales internas del cuerpo (latido, respiración, hambre…). La prueba de contar latidos es una de las medidas más usadas, aunque se critica que mezcle la atención con la estimación del pulso. Las relaciones con la ansiedad y la regulación emocional se estudian, con resultados mixtos. Esto es un ejercicio de atención, no un test para diagnosticar nada.",
ch:[["Continuar","ej3"]]},
ej3:{t:"Ejercicio: el recorrido",ex:180,pautas:[[0,"Siéntate o túmbate con comodidad. Cierra los ojos o deja la mirada suave. Respira con normalidad."],[20,"Lleva la atención a los pies. ¿Frío, calor, peso, hormigueo, nada? Solo nómbralo."],[50,"Sube despacio: pantorrillas, rodillas, muslos, caderas. Sin intentar cambiar nada."],[85,"Vientre y pecho. ¿Algún nudo, presión, vacío, calor?"],[120,"Hombros, cuello, mandíbula. Si hay tensión, notarla ya es suficiente."],[155,"Cara y cabeza. Un momento de quietud con todo el cuerpo a la vez."]],txt:[
"—Vamos a hacer algo sencillo —dice Lin—: recorrer el cuerpo de los pies a la cabeza y ver qué hay. Teo, tú también. Sol, si notas mareo o cansancio, te tumbas.",
"No se trata de relajarse ni de sentir algo especial. Se trata de mirar con interés, como quien pasa por una casa conocida y repara por primera vez en un cuadro.",
"<small>Si aparece dolor, opresión en el pecho o mareo que no pasa, para y consulta a un profesional. Esto no es un diagnóstico.</small>"],
nota:"Este ejercicio se parece al «escaneo corporal» de los programas de atención plena. 🟢 Los programas de reducción del estrés basados en mindfulness lo incluyen y tienen estudios con efectos pequeños a moderados en estrés, con los límites habituales. Esta versión es breve y sin metas.",
ch:[["He terminado","video"]]},
video:{t:"Para ver: respiración abdominal guiada",txt:[
"—Si quieres practicar esto con una voz que te acompañe, aquí tienes una guía de respiración abdominal —dice Lin—. Son unos ocho minutos. Puedes hacerla sentado o tumbado. Mira solo el principio si no tienes tiempo, pero hazla entera alguna vez.",
"—Fíjate en una cosa —añade Teo—: no te pide retener el aire en ningún momento, ni hacer nada raro. Si alguna guía lo hace, cambia de guía."],
vid:{u:"https://www.youtube.com/watch?v=eP3VHiqmelc",t:"Respiración diafragmática: relajación guiada (Amanda Guadamillas, ~8 min, en español)",n:"Práctica guiada de respiración abdominal, por la nariz, con una mano en el pecho y otra en el abdomen. Sin retención y sin promesas médicas."},
ch:[["Continuar","plantas"]]},
plantas:{t:"El puesto del mercado",txt:[
"Al día siguiente bajáis al pueblo los tres, aprovechando que Sol tiene que recoger algo en la farmacia. En la plaza hay un puesto de hierbas secas, con frascos de colores y una señora sonriente que despacha a una cola de vecinos.",
h=>"Aprovechas que nadie te escucha y le preguntas a Lin en voz baja: —¿Algo para "+({dormir:"dormir",calma:"calmarme",curio:"probar"}[h.notes.motiv]||"probar")+"? ¿Alguna infusión, una planta?",
"Lin tarda un poco en responder. Mira el puesto, luego a ti. —Te voy a decir lo que puedo y lo que no. No voy a recomendarte que tomes ninguna planta. Eso no lo decido yo: lo decide tu médico o tu farmacéutico, sobre todo si tomas medicación, estás embarazado o tienes algún problema de salud. Las plantas no son inocuas por ser naturales; pueden interactuar con medicamentos y algunas tienen efectos en el hígado o en el corazón. <span class=\"tag t-seg\">⛔ Aviso</span>",
"—Lo que sí puedo contarte es cómo se mira esto —continúa—. Algunas plantas tienen una monografía europea de uso tradicional: significa que, por su larga historia de uso, se acepta como uso tradicional, no como tratamiento demostrado. <span class=\"tag t-trad\">🟡 Tradición</span> Otras, poquísimas, tienen estudios clínicos. Y la mayoría de lo que se vende con promesas grandes no tiene ni lo uno ni lo otro. <span class=\"tag t-no\">🔴</span>",
"La vendedora, que os ha oído, se acerca con un frasco: —Este le va de maravilla para los nervios, llévese uno.",
"—¿Qué evidencia hay? —pregunta Teo, sin levantar la voz.",
"—Eh… ya lo dice la gente —responde, y sigue con la cola.",
"Lin sonríe a medias. —Pues eso. «Lo dice la gente» es la primera columna de tu libreta, Teo, no la tercera."],
nota:"En Europa existen monografías de uso tradicional para algunas plantas (por ejemplo tila, hinojo, diente de león, espino albar, cola de caballo) y, para otras, estudios, como el hibisco. Todas tienen precauciones e interacciones y nunca sustituyen un tratamiento. Si quieres usar una planta, consúltalo antes con tu médico o farmacéutico.",
ch:[["Continuar","cierre"]]},
cierre:{t:"Una línea para tu cuaderno",diary:true,txt:["Camino de vuelta, Teo te pasa la libreta abierta por una página en blanco. —Una línea: ¿dónde notaste más tensión hoy? Cualquier sitio vale. La mandíbula, el estómago… Puede que dentro de un mes te sirva."],ch:[["Continuar","fin"]]},
fin:{t:"El tronco sube",fin:true,txt:[
"A la mañana siguiente el tronco ha crecido otro palmo. Desde el claro se ve cómo se ensancha, y bajo la corteza hay unas venas finas de color más oscuro, como ríos pequeños. Quizá es la luz. Quizá no.",
h=>h.notes.sol==="cuidar"?"Sol aparece con una sonrisa que antes no tenía, con un bocadillo en cada mano. —Te he traído uno. Lo prometido es deuda —dice, y te lo tiende sin más explicación.":"Sol aparece con un bocadillo en cada mano y la cara de quien ha dormido ocho horas. —Mañana voy al consultorio, ¿vale? Lo prometo. Pero hoy, a por todo —dice, con una media sonrisa.",
"Lin mira la corteza. —Ahora, las ramas. Y con ellas, la mente. Ahí es donde más cosas raras se dicen."]}
}};
