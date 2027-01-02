/* Capítulo V (versión larga, ~22 min). Textos propios. */
window.HIST=window.HIST||{};
window.HIST.c5={t:"V · La flor del criterio",ini:"inicio",min:22,v2:true,
recap:h=>{const D={pregunta:"propusiste mirar juntos qué se sabe y qué no",seco:"le dijiste a Sol que era mentira",cuidar:"le ofreciste acompañarla en la práctica de riesgo y Lin lo frenó"},n=h.notes;return `<p><b>Lo que elegiste:</b> ante el vídeo sobre DMT, ${D[n.dmt]||"hiciste tu camino"}.</p><p><b>Lo que practicaste:</b> las tres preguntas (cuántos, comparado con qué, quién gana), aplicadas a algo que hayas visto o leído.</p><p><b>Tu línea del cuaderno:</b> ${n.c5?"«"+n.c5.replace(/</g,"&lt;")+"»":"(en blanco)"}</p>`},
sc:{
inicio:{t:"Un capullo",txt:[
"En la punta de una de las ramas hay un capullo cerrado. Lo ves desde el claro, recortado contra el cielo, y de repente te das cuenta de que nadie ha dicho nada de las hojas en semanas. Esto no es una hoja: es otra cosa. Una flor que se prepara.",
"Sol llega corriendo, con el móvil en la mano y la cara de quien ha descubierto algo enorme. —Tengo que enseñaros una cosa. Dani me ha mandado un vídeo nuevo. Dice que hay un estudio. Que la respiración libera DMT en el cerebro y que eso abre el tercer ojo. Con cifras y todo.",
h=>({escuchar:"Te mira con una mezcla de orgullo y nervios: —Hice lo que dijiste. Le pedí los datos. Me ha mandado esto.",decir:"Te mira con cierta cautela, como quien espera una regañina: —No me digas nada todavía. Solo míralo."}[h.notes.dani]||"Te tiende el móvil."),
"El vídeo dura cuatro minutos. Dani aparece de nuevo, esta vez con una pizarra detrás: flechas, un dibujo de un cerebro, una cifra en rojo. Habla de «la molécula del espíritu», de una glándula en el centro de la cabeza, de cómo la respiración rápida «activa» la liberación de una sustancia que se usa desde hace siglos en rituales. Todo con una seguridad tranquila que hace pensar en un profesor bueno.",
"Cuando termina, Sol te mira. Lin también, sin moverse. Teo tiene el lápiz apoyado en el papel, pero no escribe."],ch:[["Continuar","dmt"]]},
dmt:{t:"¿Qué le dices a Sol?",txt:[
"No es un vídeo tonto, y eso lo hace difícil. Hay cosas ciertas en él. Hay cosas que son solo hipótesis. Y hay cosas que son peligrosas, escondidas detrás de las otras.",
"Sol te mira esperando. Si dices «es mentira», se sentirá tonta. Si dices «qué interesante», quizá lo empuje a probar. Y si dices «haz lo que quieras», quizá lo haga sola, en su cuarto, sin que nadie la vea.",
"Tienes que decidir cómo se lo dices."],ch:[["«Es mentira, no lo hagas»","seco","dmt:seco"],["«Miremos qué se sabe y qué no»","pregunta","dmt:pregunta"],["«Si quieres probarlo, yo te acompaño»","cuidar","dmt:cuidar"]]},
seco:{t:"Un portazo",txt:[
"—Es mentira, Sol. No lo hagas —dices.",
"Sol se queda muy quieta. —¿Mentira? Hay un estudio. Lo ha dicho él.",
"—No he dicho que lo haya inventado todo. Digo que…",
"—Da igual —te corta, y guarda el móvil—. Siempre igual. Todos os creéis que sabéis más.",
"Se va hacia la cabaña. Teo se frota la cara. —Acertaste en lo de fondo. Pero Sol no ha oído el fondo, ha oído «eres tonta». Es lo que pasa cuando tienes razón por el camino equivocado.",
"Lin espera a que Sol se haya alejado. —Hay que ir detrás de ella, antes de que el vídeo le llegue sin nadie al lado. Y no con una corrección: con una pregunta."],ch:[["Ir detrás de Sol","pregunta"]]},
cuidar:{t:"Acompañar no es cuidar",txt:[
"—Si quieres probarlo, yo te acompaño —dices.",
"Sol sonríe, aliviada. —¡Lo sabía! Vamos esta tarde, ¿vale? Hay un rincón detrás de la cabaña.",
"Lin, que escuchaba sin intervenir, da un paso al frente. Su voz es suave, pero no hay duda en ella. —Escúchame bien, Sol, y tú también. Lo que el vídeo describe es respiración rápida y profunda seguida de retención del aire. Puede provocar mareo, hormigueo, pérdida de conocimiento. Si alguien se desmaya de pie, se cae, y no importa cuánta gente le acompañe: una caída es una caída. <span class=\"tag t-seg\">⛔ Con aviso</span>",
"Te mira a ti: —Acompañar a alguien en algo peligroso no lo hace menos peligroso. Hace que haya dos personas mirando cómo sale mal. Lo que puedes hacer por ella es otra cosa.",
"Sol baja la vista. —No pensé que…",
"—No pasa nada —dice Lin—. Por eso estamos aquí."],ch:[["Continuar","pregunta"]]},
pregunta:{t:"Mirar juntos",txt:[
h=>h.notes.dmt==="pregunta"?"—Miremos qué se sabe y qué no —dices—. Hay partes del vídeo que suenan bien. Vamos a separarlas.":"Más tarde, con los ánimos más calmados, Teo propone lo que debió hacerse desde el principio: separar el vídeo en partes, sin ganar ninguna discusión.",
"Sol te mira, algo desconfiada, y después sonríe. —¿Separarlas cómo?",
"Teo gira la libreta. —Ven. Las tres columnas.",
"Los tres trabajáis durante unos minutos con la hoja entre vosotros. Lin lee por encima del hombro y no interviene. Al final, la hoja dice, más o menos: <b>Cierto:</b> existe una molécula llamada DMT y se ha detectado en pequeñas cantidades en el cerebro de ratas. <b>Hipótesis:</b> qué función tendría esa molécula en el cuerpo, si tiene alguna (se han detectado trazas en fluidos humanos, pero su papel no está claro). <b>No demostrado:</b> que respirar rápido la libere en cantidades que cambien algo, que abra un «tercer ojo», que la glándula pineal sea el centro de todo eso. <b>Peligroso:</b> el método que recomienda.",
"Sol se queda mirando la hoja un buen rato. —Entonces, el vídeo no miente del todo —dice.",
"—No miente del todo —asiente Lin—. Y eso es lo que lo hace difícil. Las mentiras completas son fáciles de detectar. Lo difícil es cuando un poco de verdad envuelve mucho de lo otro."],nota:"En ratas se ha medido DMT en la corteza cerebral. En humanos se han detectado trazas en distintos fluidos, pero no hay una función demostrada; en ratas sin glándula pineal los niveles en cerebro no bajaron, lo que resta peso a la idea de la pineal como origen. Que la respiración rápida o la retención de aire libere DMT en cantidades relevantes es una hipótesis sin demostrar. 🔴 La glándula pineal y el «tercer ojo» son ideas de tradición y de divulgación, no hechos establecidos. Nada en esta historia trata de tomar sustancias.",ch:[["Continuar","lin"]]},
lin:{t:"Lo que Lin cuenta",txt:[
"Al atardecer, cuando Sol ha vuelto y todos os habéis sentado bajo el árbol, Lin deja de barrer y se sienta con las manos entre las rodillas. Tarda un rato en hablar.",
"—Hace muchos años tuve un maestro —dice—. No voy a darle nombre. Era carismático, cálido, y acertaba. Me decía cosas de mí que eran ciertas. Me enseñó a respirar, a quedarme quieta, a escuchar el cuerpo. Aprendí de él más de lo que me gusta admitir. Y después empezó a pedirme cosas.",
"Teo ha dejado el lápiz. Sol se ha quedado muy quieta.",
"—Primero, que dejara de hablar con una amiga que «no entendía». Luego, con mi hermana. Después, que le diera una parte de mis ahorros «para el proyecto». Yo lo hacía todo con la misma sensación: que por fin alguien me tomaba en serio. Tres años. Tardé en darme cuenta porque cada paso era pequeño.",
"—¿Cómo saliste? —pregunta Sol, casi en un susurro.",
"—Una tarde mi hermana me escribió: «no te pido que me des la razón, solo que me cuentes cómo estás». Lo leí cinco veces. Y me di cuenta de que hacía tres años que nadie me preguntaba eso sin querer algo a cambio.",
"Nadie dice nada. —Por eso —concluye Lin— cuando llegó el Maestro Rojo, no lo reconocí por su cara. Lo reconocí por cómo pide.",
"Teo cierra la libreta, despacio, y se queda un rato con la mano encima. Sol se acerca a Lin y apoya la cabeza en su hombro sin decir nada."],ch:[["Continuar","riesgos"]]},
riesgos:{t:"Lo que casi nadie cuenta",txt:[
"—Hay una cosa más que quiero que sepáis —dice Lin, cuando el silencio ya ha hecho su trabajo—, porque me la guardé demasiado tiempo. La meditación y la respiración intensa no son inocuas para todo el mundo. La investigadora Willoughby Britton ha documentado efectos adversos de la meditación: ansiedad, despersonalización, insomnio, dificultad para funcionar. <span class=\"tag t-inv\">🟢 Investigación</span>",
"—¿Cuánta gente? —pregunta Teo, con el lápiz otra vez en la mano.",
"—Una revisión de 2020 habló de alrededor de un 8 % de participantes con algún efecto adverso, con resultados muy distintos según el tipo de estudio (bastante menos en los experimentales, del orden del 4 %, y mucho más en los observacionales) —dice Lin—. No te fíes ciegamente de esa cifra; es una ayuda para pensar, no un dato cerrado. Lo que sí está claro es que existen, que a menudo remiten al parar o con ayuda, y que casi no se cuentan porque no venden.",
"—La regla de este valle —añade— es simple: gradual, sin retenciones forzadas, y parar ante un malestar que persiste. Y si algo así te ocurre, no es un fallo tuyo: es información. Lo hablas con un profesional."],
nota:"La cifra del 8 % procede de una revisión de efectos adversos de programas de meditación (Farias y colaboradores, 2020), con gran variabilidad entre estudios y definiciones. Los trabajos de Britton y colaboradores describen una variedad de efectos adversos, con un espectro amplio de gravedad. Ninguno de estos hallazgos significa que la meditación sea «peligrosa» en general: significa que conviene practicar con cuidado y con información.",
ch:[["Continuar","duda"]]},
duda:{t:"La duda sana",txt:[
"—Entonces, ¿no me creo nada? —pregunta Sol, con la voz ya sin prisa.",
"—Te crees lo que se sostiene, y dudas con cariño de lo demás —dice Lin—. Un estudio pequeño, una historia vívida o un maestro muy seguro de sí mismo nos convencen más de lo que deberían. Y eso no vale solo para los vídeos de internet. Algunos resultados famosos de la psicología dejaron de repetirse cuando otros equipos intentaron reproducirlos. Incluso lo moderno merece prudencia.",
"—Pero si dudo de todo, ¿cómo empiezo a hacer algo? —pregunta Sol.",
"—Por lo que cuesta poco y se puede deshacer —responde Teo, que es quien más lo ha pensado—. Una práctica de tres minutos se puede probar. Una respiración que puede desmayarte, no. Un maestro que te pide que vayas despacio y preguntes, puedes seguirlo. Uno que te pide que dejes de preguntar, no.",
"—Eso es lo más útil que he oído en todo el valle —dice Sol—. Sobre todo lo último."],ch:[["Continuar","lupa"]]},
lupa:{t:"El anuncio de Teo",txt:[
"Teo ha preparado una cosa. Desdobla un papel arrugado y lo pega con una chincheta al tronco. —Es inventado, pero lo he copiado de cientos que he visto. Leedlo.",
"El papel dice, en letras grandes: «ACTIVA TU GLÁNDULA PINEAL EN 21 DÍAS. El 93 % de nuestros alumnos notó más claridad mental. Método secreto de antiguos monjes, avalado por la ciencia. Plazas limitadas: solo hoy, 40 % de descuento». Debajo, una foto de un señor sonriente en bata blanca.",
"—Vamos con las tres preguntas —dice Teo, y las va escribiendo debajo—. ¿Cuántos y quién lo midió? «El 93 % de nuestros alumnos»: ¿cuántos alumnos? ¿Quién les preguntó, ellos mismos, los que pagaron y siguieron hasta el final? ¿Y los que abandonaron?",
"—Los que se fueron no aparecen —dice Sol, despacio.",
"—Eso se llama sesgo de supervivencia. Segunda: ¿comparado con qué? Si a cualquier grupo le dices durante tres semanas que se sienta, respire y tenga una rutina, es muy probable que muchos se sientan mejor, por la rutina, por las expectativas, o porque empezaron en un mal momento y, con el tiempo, algunos malos momentos mejoran por sí solos con el tiempo. Eso último tiene nombre: regresión a la media. Sin un grupo de comparación no sabes qué parte es el método.",
"—Y tercera: quién gana si lo creo —dice Lin, sin levantar la voz.",
"—El que vende, ahora mismo, con un «solo hoy» —dice Teo—. La prisa artificial es una de las señales más baratas y frecuentes.",
"Sol mira el papel, después a ti. —Lo curioso es que ninguna frase es exactamente mentira. «Avalado por la ciencia» puede querer decir que alguien citó un artículo alguna vez.",
"—Exacto. Ahí está el truco —dice Lin—. No te piden que creas algo falso, te piden que no preguntes. Cuando veas una frase a la que no se le puede hacer ninguna pregunta, sospecha de la frase.",
"Teo arranca el papel del tronco, lo dobla con cuidado y se lo guarda. —Lo guardo como museo. Para cuando alguien quiera comprarme la pineal."],
nota:"El «sesgo de supervivencia» y la «regresión a la media» son conceptos estándar de estadística y de investigación clínica. Explican por qué un testimonio o un «antes y después» sin grupo de comparación no demuestra que un método funcione. La glándula pineal regula el ritmo del sueño mediante la melatonina; las afirmaciones de «activarla» para abrir percepción especial no tienen respaldo científico.",
ch:[["Continuar","ej5"]]},
ej5:{t:"Ejercicio: las tres preguntas",ex:180,pautas:[[0,"Piensa en algo que hayas visto o leído sobre salud o prácticas del cuerpo. Puede ser un vídeo, un artículo, un consejo."],[35,"Pregunta 1: ¿cuántas personas lo han probado y quién lo ha medido? Responde lo que sepas; si no lo sabes, ya es una respuesta."],[85,"Pregunta 2: ¿comparado con qué? ¿Con nada, o con algo que ya funciona?"],[130,"Pregunta 3: ¿quién gana si yo lo creo?"],[165,"Anota, si quieres, qué etiqueta le darías hoy: 🟢, 🟡, 🔴 o ⛔. Sin prisa."]],txt:[
"—Hagamos el ejercicio de verdad —dice Teo—. Coged algo real, de vuestra vida. Un vídeo que os ha llegado, un consejo de un familiar, un anuncio que os ha hecho dudar.",
"El reloj te irá guiando por las tres preguntas. No hace falta llegar a una conclusión: basta con aprender a hacerlas.",
"<small>Este ejercicio no es de cuerpo, sino de cabeza. Si en algún momento te agobias, para; no hay nada que decidir hoy.</small>"],
ch:[["He terminado","video"]]},
video:{t:"Para ver: riesgos del método Wim Hof",txt:[
"—Un vídeo para que veas cómo se puede criticar algo con criterio —dice Teo—. Es de un canal de respiración en español. Habla de los riesgos del método Wim Hof y de lo que se sabe. Trece minutos. Míralo con las tres preguntas en la cabeza."],
vid:{u:"https://www.youtube.com/watch?v=kj3uDh2szng",t:"Riesgos del método Wim Hof (canal Respira!, ~13 min, en español)",n:"Un canal de respiración explica los riesgos del método Wim Hof (hiperventilación con retención). Es una opinión informada de un divulgador, no un estudio; sirve para ver cómo se argumenta una crítica y para contrastarla con las tres preguntas."},
ch:[["Continuar","cierre"]]},
cierre:{t:"Una línea para tu cuaderno",diary:true,txt:["—Una línea —dice Teo—: ¿qué dejarías fuera de lo que has oído hoy? Lo que no te encaja, lo que suena a venta, lo que no tiene respuesta a las tres preguntas. Lo que tú decidas."],ch:[["Continuar","fin"]]},
fin:{t:"La flor se abre",fin:true,txt:[
"El capullo se abre sin ruido. Es una flor amarilla con el centro verde, más pequeña de lo que esperabas, más real de lo que imaginabas. Lin la toca apenas con un dedo.",
h=>({pregunta:"Sol, a tu lado, susurra: —Creo que hoy he aprendido más de lo que he preguntado.",seco:"Sol no está a tu lado, pero la ves al fondo, sentada sola, con Teo. Hablan en voz baja. Cuando tú te acercas, ella levanta la vista y te hace un gesto pequeño. No es un perdón: es una puerta entornada.",cuidar:"Sol se sienta a tu lado, un poco más callada que de costumbre. —Gracias por no dejarme —dice, sin mirarte—. Y perdón por hacerte la pregunta rara."}[h.notes.dmt]||"Sol se sienta a tu lado."),
"—Falta el fruto —dice Lin—. Y el fruto madura despacio."]}
}};
