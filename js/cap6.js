/* Capítulo VI (versión larga, ~22 min). Textos propios. */
window.HIST=window.HIST||{};
window.HIST.c6={t:"VI · El fruto",ini:"inicio",min:20,v2:true,
recap:h=>{const n=h.notes,P={resp:"tres minutos de respiración y atención",pie:"la primera pieza del Baduanjin",cinco:"las cinco cosas"},C={man:"por la mañana",noc:"por la noche"},M={sueno:"cómo duermes",tension:"cuánta tensión notas",animo:"cómo te sientes"};return `<p><b>Tu experimento:</b> ${P[n.exp]||"tu práctica"}, ${C[n.cuando]||"a tu hora"}, midiendo ${M[n.mide]||"lo que tú decidas"}.</p><p><b>Lo que escribiste:</b> ${n.c6?"«"+n.c6.replace(/</g,"&lt;")+"»":"(en blanco)"}</p>`},
sc:{
inicio:{t:"Primeros frutos",txt:[
"Del centro de la flor cuelga algo redondo, todavía verde. Lo ves desde el claro al amanecer, recortado contra un cielo limpio, y te detienes a mirarlo más rato del que esperabas. Hace seis días no había nada. Hace seis días eras otra persona, o eso te parece.",
"Sol, Teo y tú os sentáis debajo. Hay silencio, pero de los cómodos. Lin está un poco apartada, con las manos en el regazo, mirando el fruto como se mira un buen final.",
"—El fruto no se persigue —dice—: se madura. Aquí se juntan las raíces: un cuerpo que siente, una respiración tranquila, la atención y el criterio. Las grandes tradiciones —y algún nombre famoso que oirás por ahí— ya no son dogmas, sino conversaciones. Conversaciones en las que tú ya sabes qué preguntar.",
"Teo abre la libreta, pasa unas páginas y se aclara la garganta. —Antes de seguir, una cosa. He estado releyendo lo que escribiste."],ch:[["Continuar","libreta"]]},
libreta:{t:"Lo que escribiste",txt:[
"Teo lee en voz alta, con un tono que no le habías oído: sin ironía, con cuidado.",
h=>"—Primer día: «"+(h.notes.c1?h.notes.c1.replace(/</g,"&lt;"):"…")+"». Segundo: «"+(h.notes.c2?h.notes.c2.replace(/</g,"&lt;"):"…")+"». Tercero: «"+(h.notes.c3?h.notes.c3.replace(/</g,"&lt;"):"…")+"». Cuarto: «"+(h.notes.c4?h.notes.c4.replace(/</g,"&lt;"):"…")+"». Quinto: «"+(h.notes.c5?h.notes.c5.replace(/</g,"&lt;"):"…")+"».",
"Cuando termina, cierra la libreta. —Ni una sola es brillante —dice—. Y ninguna es falsa. Eso, aquí, vale más. Si alguna está en blanco, también vale: un hueco honesto es mejor que una frase bonita.",
"Sol sonríe. —A mí me gusta la segunda.",
h=>({dormir:"—Viniste por dormir —dice Lin—. No te voy a decir si duermes mejor. Eso lo sabrás tú dentro de unas semanas, con datos. Pero hoy ya no estás donde estabas.",calma:"—Viniste por calma —dice Lin—. No te voy a decir si estás más calmado. Eso lo sabrás tú dentro de unas semanas, con datos. Pero hoy ya no estás donde estabas.",curio:"—Viniste por curiosidad —dice Lin—. Creo que se te ha quedado. Eso, en este valle, es lo más valioso."}[h.notes.motiv]||"—Hoy ya no estás donde estabas —dice Lin.")],ch:[["Continuar","hilos"]]},
hilos:{t:"Cabos sueltos",txt:[
"Antes de seguir, Teo repasa lo que quedó abierto, como quien cierra ventanas antes de salir.",
h=>({cuidar:"—Sol: fuiste al consultorio, y desde entonces nos avisa cuando algo no va bien. Eso es lo que hace que una comunidad sea segura: que nadie aguante callado.",seguir:"—Sol: aquel mareo se quedó en un susto, pero tú y yo sabemos que pudo no serlo. La próxima vez, consultorio sin discutir."}[h.notes.sol]||"—Sol tuvo su susto en el tronco."),
h=>({escuchar:"—Dani: le pediste datos en lugar de un veredicto. Sol aprendió más de eso que de cualquier sermón.",decir:"—Dani: le dijiste lo que pensabas, sin rodeos. Sol se enfadó, pero se acordó. A veces la claridad incomoda primero y sirve después."}[h.notes.dani]||"—Dani sigue ahí, en su pantalla."),
h=>({m1:"—El Maestro Rojo: te fuiste con él a un paseo y volviste con más preguntas que respuestas. Bien.",m2:"—El Maestro Rojo: dudaste de él en voz alta. No es fácil dudar de quien te cae bien.",m3:"—El Maestro Rojo: te quedaste con lo cierto que dijo sobre los hombros y lo dejaste a él. Eso es criterio."}[h.notes.maestro]||"—El Maestro Rojo ya no está en el valle."),
"Sol alza la mano. —Yo quiero aplicar las tres preguntas a lo siguiente que me llegue, antes de que me lo cuente nadie. Y si es un vídeo de Dani, también.",
"Teo sonríe por una vez sin ironía. —Yo tuve una época en la que creí todo lo que sonaba bien. Por eso llevo la libreta. No es para apuntar lo que creo: es para apuntar lo que comprobé."],ch:[["Continuar","jung"]]},
jung:{t:"La imaginación activa",txt:[
"—Ahora quiero hablaros de dos cosas que no vamos a practicar aquí, y una que sí —dice Lin—. La primera es la imaginación activa, de Jung. Consiste en dialogar con las imágenes que aparecen en tu mente —un lugar, un personaje, una figura de un sueño— manteniendo la conciencia despierta. No es dejarse llevar. Es mirar la imagen y preguntarle, con curiosidad, qué quiere.",
"—¿Funciona? —pregunta Sol.",
"—Mucha gente la encuentra útil, y Jung la consideró un método valioso. <span class=\"tag t-trad\">🟡 Tradición</span> Pero no es una técnica con estudios que la respalden como tratamiento. Se puede practicar con calma, y si aparece algo difícil, mejor hacerlo con alguien que acompañe: un psicoterapeuta, por ejemplo. No es un juego, y quien la practica a solas con una herida sin cerrar puede acabar más removido de lo que esperaba.",
"Teo asiente. —Que no sea más que un conocimiento de momento, entonces.",
"—Eso es. La guardáis como se guarda una herramienta que no necesitáis hoy."],
nota:"La imaginación activa es una técnica de la psicología analítica de Jung. No tiene ensayos clínicos que demuestren eficacia como tratamiento. Si decides explorarla, busca un profesional formado en psicología analítica o en psicoterapia.",
ch:[["Continuar","grof"]]},
grof:{t:"El umbral",txt:[
"—La segunda —dice Lin— es la respiración holotrópica, que desarrollaron Stanislav y Christina Grof. Una sesión larga, en grupo, con respiración intensa, música y un equipo de facilitadores formados. Los propios Grof insisten en un contexto seguro y en compañía entrenada. <span class=\"tag t-seg\">⛔ Con aviso</span>",
"Sol levanta la mano. —¿Y por qué no la hacemos?",
"—Porque es una práctica intensa, de horas, que puede provocar estados emocionales fuertes, y tiene contraindicaciones —responde Lin—: problemas de corazón, epilepsia, embarazo, ciertos problemas psicológicos. No es algo que se haga en un claro con tres amigos. Si algún día os interesa de verdad, es una conversación para tener con un profesional, no con un vídeo.",
"Teo apunta. —Aquí es solo conocimiento, ¿vale? No práctica.",
"—Aquí es solo conocimiento. Lo sabéis, sabéis por qué existe, y sabéis por qué no la hacemos."],
nota:"La respiración holotrópica es una práctica en grupo con facilitadores formados. Hay contraindicaciones médicas (enfermedad cardiovascular, epilepsia, embarazo, ciertos trastornos psicológicos) y estudios limitados sobre su eficacia y seguridad. Por eso no forma parte de este recorrido.",
ch:[["Continuar","bosque"]]},
bosque:{t:"El fruto del bosque",txt:[
"—Y la tercera, la que sí vamos a hacer —dice Lin, poniéndose de pie—, viene de una botánica y escritora, Robin Wall Kimmerer, miembro de la nación potawatomi. Propone algo muy sencillo: atender al lugar donde vives y devolver algo a cambio. Mirar una planta. Aprender su nombre. Darle las gracias.",
"Sol se ríe: —¿Las gracias a una planta?",
"—Puedes dárselas a lo que quieras —dice Lin, sin ofenderse—. A ti, a la vida, al aire. No necesita creencias ni promete poderes. <span class=\"tag t-trad\">🟡 Tradición</span> Es una práctica de atención y de relación con lo que te rodea. Hay estudios que asocian pasar tiempo en la naturaleza con menos estrés y mejor ánimo, de efectos modestos. <span class=\"tag t-inv\">🟢</span> Pero no lo hacemos por eso: lo hacemos porque es una manera de mirar sin querer nada.",
"Os levantáis los tres. Hay un arbusto pequeño junto al claro, con hojas brillantes y unas flores diminutas que nadie había mirado en semanas."],
nota:"Robin Wall Kimmerer es autora de «Una trenza de hierba sagrada». Su propuesta de «reciprocidad» con el entorno es una reflexión, no un método clínico. Las revisiones sobre tiempo en la naturaleza y salud mental muestran asociaciones con menos estrés, con calidad de evidencia variable.",
ch:[["Continuar","ej6"]]},
ej6:{t:"Ejercicio: una planta",ex:180,pautas:[[0,"Siéntate cerca de una planta, un árbol o un trozo de hierba. Respira con normalidad."],[30,"Mírala con calma: formas, colores, pequeños detalles. ¿Hay algún insecto?"],[80,"Si sabes cómo se llama, dilo en voz baja. Si no, invéntale un nombre provisional. Luego lo buscas."],[125,"Piensa en algo que esa planta te da sin que se lo pidas: sombra, aire, color. Dale las gracias, a ella o a lo que quieras."],[165,"Respira una vez más. Mira otra vez la planta. Notas algo distinto de cuando empezaste?"]],txt:[
"Os separáis unos metros. Cada uno elige una planta, un árbol, un trozo de tierra.",
"El reloj te irá guiando. No hace falta hacerlo bien; basta con mirar.",
"<small>Si no puedes salir, hazlo con una planta de casa o desde una ventana. Cuidado con plantas desconocidas: mirar no es tocar ni probar.</small>"],
ch:[["He terminado","ritmo"]]},
ritmo:{t:"Cuando falle el ánimo",txt:[
"Antes de que te vayas, Lin te ofrece una última cosa, y es quizá la más útil: —Lo más probable es que hacia la tercera semana se te olvide un día. Luego dos. Y pensarás que ya lo has estropeado.",
"—¿Cuánto tarda en hacerse hábito? —pregunta Sol, práctica.",
"—Se ha estudiado. Un trabajo conocido, de 2009, siguió a casi un centenar de personas que se propusieron un hábito sencillo de su vida diaria, como beber un vaso de agua o caminar un rato. De mediana, tardaron alrededor de dos meses en hacerlo casi sin pensar, pero con una variación enorme: desde unas semanas hasta muchos meses. Y lo que más llama la atención: faltar un día suelto no estropeó el proceso. <span class=\"tag t-inv\">🟢 Investigación</span> Una muestra pequeña y de hábitos sencillos: no la apliques al pie de la letra a prácticas más complejas. Pero el mensaje es claro: la paciencia es parte del método.",
"Teo levanta el lápiz. —Entonces, reglas de bolsillo.",
"Las escribe mientras Lin las dicta, y terminan así:",
"<b>Uno.</b> Hazlo tan pequeño que sea ridículo no hacerlo: tres minutos valen más que treinta que nunca llegan.<br><b>Dos.</b> Pégalo a algo que ya haces: después del café, antes de lavarte los dientes.<br><b>Tres.</b> Si faltas un día, no compenses al siguiente: retoma el tamaño normal.<br><b>Cuatro.</b> Revisa el experimento cada dos semanas, no cada día. Mirar el resultado todos los días es la mejor manera de desanimarse.<br><b>Cinco.</b> Si algo te incomoda de verdad —mareo, dolor, una angustia que no se va—, paras y lo hablas con un profesional. Eso no es abandonar: es cuidar el experimento.",
"Sol lo copia en su mano con bolígrafo. —Para que no se me pierda.",
"—Eso también cuenta como método —dice Lin—. Mejor una regla escrita en la mano que una filosofía entera guardada en la cabeza."],
nota:"El estudio mencionado es Lally y colaboradores (2009, European Journal of Social Psychology): 96 voluntarios, hábitos sencillos, una mediana de unos 66 días para alcanzar la automaticidad, con un rango muy amplio (de 18 a 254 días). Cifras dadas de memoria; conviene contrastarlas con el artículo. Mayoría de hábitos simples; no se puede extrapolar sin más a prácticas corporales o meditativas.",
ch:[["Continuar","experimento"]]},
experimento:{t:"Tu experimento",txt:[
"Lin saca de la mochila una hoja en blanco, doblada en cuatro. —Ahora, lo más importante. Lo que te llevas de aquí no es un conjunto de ideas. Es un experimento tuyo, de ocho semanas. Elige <b>qué</b> practicas, <b>cuándo</b> y <b>qué mides</b>.",
"—Una cosa, una sola —añade Teo—. Si eliges tres, a la segunda semana has abandonado dos.",
"Lin te mira. —Tú sabes lo que te ha ido mejor. Decide."],ch:[["Tres minutos de respiración y atención","cuando","exp:resp"],["La primera pieza del Baduanjin","cuando","exp:pie"],["Las cinco cosas (respiración, cuerpo, pensamientos, emociones, sonidos)","cuando","exp:cinco"]]},
cuando:{t:"¿Cuándo?",txt:["—Ahora, el momento —dice Teo—. Uno que puedas sostener sin heroicidades. Mejor poco y todos los días que mucho y de vez en cuando."],ch:[["Por la mañana","mide","cuando:man"],["Por la noche, antes de dormir","mide","cuando:noc"]]},
mide:{t:"¿Qué mides?",txt:["—Y por último, qué vas a comprobar —dice Lin—. Algo que puedas responder en un minuto, sin instrumentos. Anótalo cada día en una línea."],ch:[["Cómo duermo","plan","mide:sueno"],["Cuánta tensión noto","plan","mide:tension"],["Cómo me siento","plan","mide:animo"]]},
plan:{t:"Tu plan de ocho semanas",diary:true,txt:[
h=>{const P={resp:"tres minutos de respiración y atención",pie:"la primera pieza del Baduanjin",cinco:"las cinco cosas"},C={man:"por la mañana",noc:"por la noche"},M={sueno:"cómo duermes",tension:"cuánta tensión notas",animo:"cómo te sientes"};return "Queda así: <b>"+(P[h.notes.exp]||"…")+"</b>, <b>"+(C[h.notes.cuando]||"…")+"</b>, midiendo <b>"+(M[h.notes.mide]||"…")+"</b>, durante ocho semanas."},
"Escribe abajo tu plan con tus palabras, en una o dos frases: qué vas a hacer, cuándo y qué vas a mirar. Y una condición: si un día no lo haces, no pasa nada. El experimento no se rompe por faltar un día; se rompe si lo abandonas por vergüenza.",
"Al final de las ocho semanas, comparas con honestidad: ¿cambió algo? ¿Qué? Si no cambió, es un dato. <span class=\"tag t-trad\">🟡</span> Un experimento de una sola persona no prueba causa y efecto, pero te da datos propios, que es más de lo que tienen la mayoría de los vídeos que vas a ver."],ch:[["Lo he escrito","video"]]},
video:{t:"Para ver: la postura de pie",txt:[
"—Una práctica para después de tus ocho semanas, no para ahora: no la añadas todavía —dice Lin—: estar de pie, quieto, como un árbol. En la tradición se llama <i>zhan zhuang</i>. Aquí tienes un vídeo en español, de nueve minutos, que explica cómo colocar el cuerpo. Míralo con calma; es una práctica sencilla, pero la postura importa."],
vid:{u:"https://www.youtube.com/watch?v=UgBCks_brbM",t:"Zhan Zhuang Qigong: abrazar el árbol (Alquimia Interna, ~9 min, en español)",n:"Cómo colocar el cuerpo de pie en la postura del árbol. El autor habla de «equilibrio emocional» desde la tradición: eso no está demostrado. Empieza con pocos minutos y sin forzar; si notas dolor o mareo, para."},
ch:[["Continuar","despedida"]]},
despedida:{t:"Un fruto",txt:[
"Pasan los días. El fruto engorda despacio y va cambiando de verde a dorado. Sol baila debajo, ahora sin prisa, con un paso que ha aprendido aquí. Teo anota, y a veces deja de anotar. Tú practicas lo tuyo.",
"Una tarde, Lin recoge el fruto con las dos manos. —No lo he arrancado —dice—: se ha soltado solo. Así funciona.",
"Lo parte en dos. Dentro hay una semilla pequeña, oscura, brillante, y Lin te la pone en la mano sin decir nada.",
"A lo lejos, entre los árboles, te parece ver por un momento una chaqueta brillante. Da media vuelta y se aleja. Teo la ha visto también; se miran un segundo y se ríen los dos.",
"—Ahora la historia es tuya —dice Lin—. Vuelve cuando quieras. Siempre hay una raíz más."],ch:[["Continuar","fin"]]},
fin:{t:"El fruto madura",fin:true,last:true,txt:[
"Has llegado al final de la historia. No es un final: es un punto de partida con semilla. Lo que se guarda no es lo que has leído, sino lo que has probado y lo que has decidido dudar.",
"Tu experimento de ocho semanas está en marcha. Tu cuaderno, en la libreta de Teo. Y en el inicio tienes la caja «cómo te sientes hoy», por si quieres seguir apuntando."]}
}};
