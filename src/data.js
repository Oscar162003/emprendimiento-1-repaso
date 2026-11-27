// Contenido del curso Emprendimiento I (UTEC) — Semanas 9 a 15
// Fuente: diapositivas de clase (sesiones virtuales y presenciales).
const CURSO = {
  nombre: "Emprendimiento I",
  universidad: "UTEC",
  semanas: [
  /* ======================================================= S09 */
  {
    id: "s09", num: 9,
    unidad: "Unidad 4 · Proponer: propuesta de valor y MVP",
    titulo: "Una promesa que se entiende sola",
    subtitulo: "Escribir la propuesta de valor y verificarla en campo con desconocidos",
    color: "#00a6d6",
    objetivos: [
      "Virtual: escribir una propuesta que un desconocido entiende sin explicación adicional.",
      "Presencial: verificar en campo si la propuesta se entiende sin explicación y corregirla con el resultado."
    ],
    clave: [
      "Fórmula: Para [persona con el problema] hacemos [esto] para que consiga [beneficio concreto].",
      "El beneficio se cobra en tiempo, plata o riesgo evitado; si no se mide, es una opinión.",
      "Los verbos y las métricas hacen el trabajo; los adjetivos de la lista negra se tachan.",
      "La frase se prueba con desconocidos: si preguntan qué quisiste decir, es un dato para reescribirla.",
      "Cambiar de problema no tiene penalidad: se evalúa el proceso, no la lealtad al problema viejo."
    ],
    secciones: [
      { h: "Por qué importa: una mala promesa hunde a un buen producto", html: `
        <p><b>Quibi</b> levantó <b>US$1,750 millones</b> y cerró en <b>seis meses</b>: el público nunca pudo explicar qué era. Una promesa que no se entiende hunde incluso al producto mejor financiado.</p>
        <p><b>El botón de US$300 millones:</b> el diseñador Jared Spool cambió un solo botón de un e-commerce, de “Registrarse” a “Continuar”, y las ventas subieron US$300 millones al año. El error original: los ingenieros asumieron que era fácil; nadie había probado la frase con usuarios reales.</p>
        <p class="nota">Si tu propuesta necesita que estés al lado explicándola… ¿qué pasará cuando no estés?</p>` },
      { h: "La fórmula de 3 partes", html: `
        <div class="formula">Para <span>[la persona con este problema]</span> hacemos <span>[esto]</span> para que consiga <span>[beneficio concreto]</span>.</div>
        <p><b>Ajuste problema–solución</b> (Osterwalder et al., 2014): el “hacemos esto” es el puente entre el problema y el beneficio. Si la tercera casilla (beneficio) no resuelve la primera (problema), el producto fracasa. La fórmula fuerza el alineamiento.</p>
        <p>La promesa “B” del ejercicio (“Soluciones integrales e innovadoras que transforman la experiencia…”) no es mala redacción: es la redacción por defecto de quien todavía no sabe qué promete. En cambio, A (“Guarda tu plata en el celular y paga en cualquier bodega escaneando un código…”) y C (“Quédate en la casa de una persona real… pagando menos que un hotel”) se adivinan sin explicación.</p>` },
      { h: "El beneficio medible y sus 3 monedas", html: `
        <p>Toda promesa B2B o B2C real se cobra en una de tres monedas (Aulet, 2013): <b>1. Tiempo</b> (ahorrado), <b>2. Plata</b> (ahorrada o ganada), <b>3. Riesgo</b> (evitado). Sin medición, es una opinión: <i>“si no se mide en ninguna, es un adjetivo esperando turno”.</i></p>
        <table class="t"><tr><th>Humo (eslogan)</th><th>Fuego (promesa medible)</th></tr>
        <tr><td>“La mejor forma de pedir tu comida favorita de manera rápida y segura.”</td><td>“Tu comida en tu puerta en <b>30 minutos</b>, o el pedido es gratis.” → los 30 minutos son <b>la moneda</b>.</td></tr></table>
        <p>Pregunta de aplicación: ¿tu solución devuelve tiempo, genera plata o elimina riesgo? ¿Cómo lo vas a medir?</p>` },
      { h: "La lista negra: fricción cognitiva", html: `
        <p>Los adjetivos son un mecanismo de defensa cuando el fundador teme que su producto suene muy simple. Son ruido, no valor. <b>Prohibidas:</b></p>
        <p class="chips"><s>Innovador</s> <s>Disruptivo</s> <s>Integral / 360</s> <s>De alta calidad</s> <s>Revolucionario</s> <s>Único en el mercado</s> <s>Fácil / El mejor</s></p>
        <table class="t"><tr><th>Ruido</th><th>Señal</th></tr>
        <tr><td>“Ofrecemos soluciones integrales 360 y servicios de calidad superior para optimizar sus procesos corporativos.”</td><td>“<b>Automatiza</b> tu contabilidad en <b>5 minutos</b> y ahorra <b>20 horas</b> al mes.”</td></tr></table>
        <p><b>El lapicero rojo:</b> toma la frase de tu equipo, tacha sin piedad cualquier adjetivo de la lista negra. Los verbos y las métricas deben hacer el trabajo.</p>` },
      { h: "La prueba con desconocidos (The Mom Test, Fitzpatrick 2013)", html: `
        <ol><li><b>Leer la frase una sola vez.</b></li><li><b>Cero contexto previo.</b></li><li><b>Prohibido decir “lo que quise decir es…”.</b></li></ol>
        <p><b>La frase no se defiende: se suelta.</b> Si el desconocido pregunta qué quisiste decir, la frase perdió — y eso es un dato, no una derrota.</p>
        <h4>Protocolo de campo (sesión presencial)</h4>
        <ol><li>Aborda a un desconocido (no amigos, no profesores) y pídele solo su nombre de pila.</li>
        <li>Lee tu frase una sola vez, sin preámbulos ni introducciones.</li>
        <li>Marca 3 casillas mentales: ¿Entendió sin que le expliques? ¿Pudo repetirla con sus propias palabras? ¿Supo identificar para quién es el producto?</li>
        <li>No vendas. No aclares dudas. Solo observa.</li></ol>
        <p><b>Regla de oro:</b> “El silencio después de leer es parte del protocolo”. Si el usuario se queda callado o confundido, anótalo. <b>Quien explica su idea, contamina su propia prueba.</b></p>
        <div class="formula">Rúbrica de validación: 1 punto por casilla × 3 casillas × 3 sujetos = <span>puntaje sobre 9</span></div>
        <p>Si el puntaje es menor a 9, la promesa vuelve a la mesa de diseño. En la pizarra se registra: equipo, puntaje /9 y <b>la palabra exacta donde se trabaron</b> (la mayor evidencia de aprendizaje). Pista: las frases ganadoras no tienen complejidad, tienen claridad.</p>` },
      { h: "Trabajo aplicado → Entrega E6 y PC2", html: `
        <ol><li><b>Escribir:</b> 3 versiones distintas de la promesa usando estrictamente la fórmula de 3 partes.</li>
        <li><b>Filtrar:</b> verificarlas contra la lista negra con el “lapicero rojo” y elegir la más limpia.</li>
        <li><b>Probar:</b> prueba en campo con 3 desconocidos del campus; calcular el puntaje sobre 9.</li>
        <li><b>Corregir:</b> usar la evidencia para pivotar o refinar la redacción (conservar la versión original al lado para comparar la evolución).</li></ol>
        <p>Armado final de la plantilla E6: versión corregida limpia de la lista negra; nombre de pila de los 3 desconocidos y lugar exacto donde se les abordó; puntaje final /9; palabra donde se trabaron. Es la base de la <b>Entrega E6</b> y del <b>Criterio 1 de la rúbrica de la Feria de Proyectos (PC2)</b>.</p>
        <p class="nota"><b>Hack Founder #8:</b> “Explicar simple no es bajar el nivel, es dominar el tema.” Si no puedes explicar tu propuesta de forma sencilla, no es que el usuario no entienda; es que tú aún no la has entendido.</p>` }
    ],
    flashcards: [
      ["¿Cuál es la fórmula de 3 partes de la propuesta de valor?", "Para [persona con este problema] hacemos [esto] para que consiga [beneficio concreto]."],
      ["¿Cuáles son las 3 “monedas” del beneficio medible (Aulet, 2013)?", "Tiempo (ahorrado), plata (ahorrada o ganada) y riesgo (evitado). Sin medición, es una opinión."],
      ["¿Qué es el “ajuste problema–solución”?", "Que el beneficio (casilla 3) resuelva el problema (casilla 1); “hacemos esto” es el puente. Si no se alinean, el producto fracasa (Osterwalder et al., 2014)."],
      ["Humo vs. Fuego", "Humo = eslogan con adjetivos (“la mejor forma… rápida y segura”). Fuego = promesa medible (“en 30 minutos o es gratis”)."],
      ["Palabras de la lista negra", "Innovador, disruptivo, integral/360, de alta calidad, revolucionario, único en el mercado, fácil/el mejor."],
      ["¿Por qué los fundadores usan adjetivos?", "Son un mecanismo de defensa cuando temen que su producto suene muy simple (fricción cognitiva)."],
      ["Las 3 reglas de la prueba con desconocidos", "Leer la frase una sola vez; cero contexto previo; prohibido decir “lo que quise decir es…”."],
      ["Las 3 casillas de la rúbrica de validación", "¿Entendió sin explicación? ¿Pudo repetirla con sus palabras? ¿Supo decir a quién le serviría?"],
      ["¿Cómo se calcula el puntaje de la prueba de campo?", "1 punto por casilla × 3 casillas × 3 sujetos = sobre 9. Menos de 9 → la promesa vuelve a la mesa de diseño."],
      ["Regla de oro del protocolo", "El silencio después de leer es parte del protocolo. Quien explica su idea contamina su propia prueba."],
      ["Caso Quibi", "Levantó US$1,750 millones y cerró en seis meses: el público nunca pudo explicar qué era."],
      ["Caso del botón de US$300 millones", "Jared Spool cambió “Registrarse” por “Continuar”; nadie había probado la frase con usuarios reales."],
      ["¿Qué entregable se arma con esta sesión?", "La plantilla E6 (y es evidencia del Criterio 1 de la rúbrica de la Feria de Proyectos, PC2)."]
    ],
    quiz: [
      { q: "¿Cuál de estas frases cumple mejor la fórmula de 3 partes?", o: ["Somos una plataforma innovadora y disruptiva para estudiantes.", "Para estudiantes que pierden horas buscando dónde imprimir, mostramos impresoras abiertas cerca para que impriman en menos de 10 minutos.", "La mejor app de impresión del Perú, rápida y segura.", "Soluciones integrales 360 para la vida universitaria."], a: 1, e: "Tiene persona con problema, acción concreta y un beneficio medible (tiempo). Las demás son humo y usan palabras de la lista negra." },
      { q: "Según Aulet (2013), un beneficio real se cobra en…", o: ["Calidad, diseño o marca", "Tiempo, plata o riesgo evitado", "Satisfacción, lealtad o recomendación", "Innovación, escala o tecnología"], a: 1, e: "Las 3 monedas: tiempo ahorrado, plata ahorrada/ganada y riesgo evitado. Si no se mide en ninguna, es un adjetivo esperando turno." },
      { q: "Durante la prueba con desconocidos, el usuario pone cara de confusión. ¿Qué haces?", o: ["Le explicas brevemente lo que quisiste decir", "Lees la frase otra vez más despacio", "Guardas silencio y anotas la confusión", "Le muestras el prototipo para que entienda"], a: 2, e: "Regla de oro: el silencio es parte del protocolo. Quien explica su idea contamina su propia prueba. La confusión es un dato." },
      { q: "Un equipo obtiene 6/9 en la prueba de campo. ¿Qué corresponde?", o: ["Presentar igual: 6/9 es aprobatorio", "La promesa vuelve a la mesa de diseño y se reescribe con lo que enseñó la calle", "Repetir la prueba con amigos para subir el puntaje", "Agregar más adjetivos para que suene mejor"], a: 1, e: "Si el puntaje es menor a 9, la promesa vuelve a la mesa de diseño; se reescribe basándose en dónde se trabaron los desconocidos." },
      { q: "¿Qué se registra en la pizarra además del puntaje /9?", o: ["El nombre del producto", "La palabra exacta donde se trabaron los usuarios", "Cuánto pagarían los usuarios", "La edad de los entrevistados"], a: 1, e: "Equipo, puntaje /9 y la palabra exacta donde se trabaron: es la mayor evidencia de aprendizaje. Cero excusas, solo data empírica." },
      { q: "¿Qué enseña el caso Quibi?", o: ["Que se necesita más financiamiento para triunfar", "Que una promesa que no se entiende hunde incluso al producto mejor financiado", "Que el video corto no tiene mercado", "Que hay que lanzar más rápido"], a: 1, e: "US$1,750 millones levantados y cierre en seis meses: el público nunca pudo explicar qué era." },
      { q: "¿Cuál NO es una de las 3 casillas de la rúbrica de validación?", o: ["¿Entendió sin explicación?", "¿Pudo repetirla con sus palabras?", "¿Dijo que lo compraría?", "¿Supo decir a quién le serviría?"], a: 2, e: "La rúbrica mide comprensión, no intención de compra: entender, repetir con sus palabras e identificar para quién es." },
      { q: "“Ofrecemos soluciones integrales 360 de calidad superior” es un ejemplo de…", o: ["Señal", "Ruido", "Promesa medible", "Ajuste problema–solución"], a: 1, e: "Es ruido: solo adjetivos de la lista negra. La señal sería algo como “Automatiza tu contabilidad en 5 minutos y ahorra 20 horas al mes”." },
      { q: "Si después de la prueba el equipo decide cambiar de problema…", o: ["Pierde puntos por falta de consistencia", "No tiene penalidad: se evalúa el proceso, no la lealtad al problema viejo", "Debe empezar el curso desde la unidad 1", "Solo puede hacerlo con autorización del jurado"], a: 1, e: "Cambiar de problema no tiene penalidad; lo que se evalúa es el proceso basado en evidencia." },
      { q: "¿A quién se debe abordar en la prueba de campo?", o: ["A amigos que den feedback honesto", "A profesores expertos", "A desconocidos reales del campus", "A familiares, que conocen el proyecto"], a: 2, e: "Tres desconocidos por equipo: no amigos, no profesores. Gente real, sin contexto previo." }
    ]
  },
  /* ======================================================= S10 */
  {
    id: "s10", num: 10,
    unidad: "Unidad 4 · Proponer: propuesta de valor y MVP",
    titulo: "MVP: lo más barato que responde tu duda",
    subtitulo: "Elegir el tipo de MVP y construirlo en una sola sesión",
    color: "#2a7de1",
    objetivos: [
      "Virtual: elegir la forma más barata de poner algo delante de un usuario y justificar la elección.",
      "Presencial (laboratorio): construir en una sesión algo que un usuario pueda ver o usar."
    ],
    clave: [
      "El MVP siempre responde una duda.",
      "Se elige por lo barato, no por su parecido al producto final.",
      "Se empieza y se termina hoy mismo: feo, pero terminado.",
      "Cada elemento debe validar la hipótesis crítica; la promesa debe ser visible en el prototipo.",
      "La validación se mide en conducta, no en opiniones."
    ],
    secciones: [
      { h: "Casos de arranque", html: `
        <p><b>Dropbox:</b> cuando se lanzó, el producto no existía. Era un <b>video de tres minutos</b> mostrando cómo funcionaría; decenas de miles de personas dejaron su correo esa misma semana. Validaron la necesidad antes de construir, ahorraron meses de desarrollo: el video fue su MVP y su prueba de demanda.</p>
        <p><b>Airbnb no empezó programando:</b> los fundadores fotografiaron su propio departamento y subieron una página básica (<b>Concierge MVP</b>). La tecnología compleja vino solo después de comprobar que alguien pagaba por la experiencia manual.</p>
        <p class="nota">¿Cuánto tienen que construir para saber si alguien lo quiere? ¿Qué estás puliendo que nadie te ha pedido todavía? El perfeccionismo es el enemigo de la validación.</p>` },
      { h: "¿Qué es un MVP?", html: `
        <div class="formula">Es <span>lo mínimo</span> que pueden poner delante de un usuario <span>para aprender algo</span>.</div>
        <p>No es una versión beta. No es una excusa para hacer las cosas mal.</p>` },
      { h: "Las 4 formas de MVP y cuándo sirve cada una", html: `
        <table class="t"><tr><th>Forma</th><th>Qué es</th><th>Cuándo sirve (la duda)</th></tr>
        <tr><td><b>1. Dibujo en papel</b></td><td>Pantallas o flujo dibujados a mano, una hoja por paso; el usuario “toca” el papel y ustedes cambian la hoja.</td><td>Si la duda es si el usuario <b>entiende y quiere usar el flujo</b>.</td></tr>
        <tr><td><b>2. Página de una sola pantalla</b></td><td>La promesa de la E6, una imagen descriptiva y un botón “Quiero esto”; registra el clic o pide el correo.</td><td>Si la duda es si alguien <b>lo quiere antes de verlo terminado</b>.</td></tr>
        <tr><td><b>3. Hacerlo a mano</b> (concierge / Wizard of Oz)</td><td>El usuario cree que interactúa con un sistema complejo; en realidad son ustedes con WhatsApp y una hoja de cálculo.</td><td>Si la duda es si <b>el servicio completo vale la pena</b> para el cliente.</td></tr>
        <tr><td><b>4. Video</b></td><td>Clip de 60 a 90 segundos mostrando cómo funcionaría; cierra con un llamado claro a dejar contacto.</td><td>Cuando <b>construir es muy caro, pero mostrarlo es muy barato</b>.</td></tr></table>` },
      { h: "El criterio de elección", html: `
        <div class="formula">No elijan el MVP que más se parezca a su producto final. <span>Elijan el más barato que responda la duda más grande del equipo.</span></div>
        <p><b>La duda de casi todos:</b> ¿alguien quiere esto lo suficiente como para hacer algo? (anotarse, pedir información, sacar la billetera, volver).</p>
        <p><b>Dos objeciones típicas del docente:</b></p>
        <ul><li>“Haremos una web con registro, pagos y panel” → Alto ahí: eso es un producto. Su versión hoy es solo una pantalla y un botón.</li>
        <li>“Elegimos papel porque es más fácil” → Alto ahí: el tipo de MVP se ajusta a la duda que tienen, no a su ley del mínimo esfuerzo.</li></ul>` },
      { h: "Laboratorio: construir en una sesión", html: `
        <p><b>Reglas del encuadre:</b> (1) el papel es la opción por defecto y está perfectamente bien, nadie tiene que programar; (2) a la hora establecida se para: lo que exista físicamente es el prototipo final. Construcción en <b>63 minutos</b>: materiales mínimos, máxima velocidad.</p>
        <h4>Las 3 preguntas del docente</h4>
        <ol><li><b>“¿Qué duda responde esto que estás agregando?”</b> Si el detalle no valida una hipótesis crítica (Build–Measure–Learn), bórralo (ej.: 20 minutos eligiendo la paleta de colores).</li>
        <li><b>“¿Se termina hoy?”</b> Si tu plan requiere software, herramientas o permisos que no están en el aula, recorta el alcance ahora.</li>
        <li><b>“¿Dónde está la promesa?”</b> La frase central de la E6 debe ser visible en la cosa: la primera hoja de papel, el titular de la pantalla o el segundo cero del video.</li></ol>
        <h4>Hora de demos (60 segundos, cero diapositivas)</h4>
        <ol><li><b>Contexto:</b> una línea con la promesa leída tal cual.</li><li><b>La demo:</b> el papel se hojea, la página se navega, el video corre o el servicio se actúa con un voluntario (Wizard of Oz).</li><li><b>Campana:</b> fin, sin excepciones al segundo 60.</li></ol>
        <p>El salón no aplaude: <b>anota</b> en un post-it su reacción más honesta al prototipo ajeno.</p>
        <p class="nota"><b>Hack #9: Dale menos tiempo.</b> El trabajo se estira hasta llenar todo el tiempo que le des. En 63 minutos se construyó lo que antes tomaba un mes: no fue magia, fue el cronómetro.</p>` },
      { h: "El encargo: Entrega E7", html: `
        <p>Antes de la sesión virtual de la S11: mostrar el prototipo a <b>5 personas</b> y registrar <b>conducta</b> (The Mom Test): qué hicieron, dónde se trabaron, qué dijeron textualmente. <b>Reacciones, no opiniones:</b> que te digan “está bonito” pesa cero.</p>` }
    ],
    flashcards: [
      ["Definición de MVP según el curso", "Lo mínimo que pueden poner delante de un usuario para aprender algo. No es una beta ni una excusa para hacer las cosas mal."],
      ["Criterio para elegir el tipo de MVP", "El más barato que responda la duda más grande del equipo, no el que más se parezca al producto final."],
      ["MVP en papel: ¿cuándo sirve?", "Cuando la duda es si el usuario entiende y quiere usar el flujo."],
      ["Página de una sola pantalla: ¿qué lleva y cuándo sirve?", "Promesa E6 + imagen + botón “Quiero esto” (registra clic o correo). Sirve si la duda es si alguien lo quiere antes de verlo terminado."],
      ["MVP “hacerlo a mano” (concierge / Wizard of Oz)", "El usuario cree usar un sistema complejo, pero son ustedes con WhatsApp y Excel. Sirve si la duda es si el servicio completo vale la pena."],
      ["MVP en video: ¿cuándo sirve?", "Clip de 60–90 s con llamado a dejar contacto; cuando construir es muy caro pero mostrar es muy barato."],
      ["¿Qué validó Dropbox con su video?", "La demanda: decenas de miles dejaron su correo antes de que el producto existiera."],
      ["¿Cómo empezó Airbnb?", "Concierge MVP: fotografiaron su propio departamento y subieron una página básica; la tecnología vino después."],
      ["Las 3 preguntas del docente en el laboratorio", "¿Qué duda responde esto que agregas? ¿Se termina hoy? ¿Dónde está la promesa?"],
      ["Estructura de la demo de 60 s", "Contexto (promesa leída tal cual) → Demo (la cosa funcionando) → Campana."],
      ["Hack #9", "Dale menos tiempo: el trabajo se estira hasta llenar el tiempo disponible."],
      ["¿Qué pide la E7?", "Mostrar el prototipo a 5 personas y registrar conducta y fricción (qué hicieron, dónde se trabaron, qué dijeron textualmente), nunca cortesía."]
    ],
    quiz: [
      { q: "Un equipo quiere saber si su servicio de asesorías completo vale la pena para el cliente antes de programar nada. ¿Qué MVP conviene?", o: ["Video de 90 segundos", "Hacerlo a mano (concierge con WhatsApp y hoja de cálculo)", "App completa con pagos", "Encuesta de satisfacción"], a: 1, e: "Si la duda es si el servicio completo vale la pena, se hace a mano: el usuario lo vive como si fuera un sistema, pero detrás están ustedes." },
      { q: "Construir el producto es carísimo (hardware), pero mostrar cómo funcionaría es barato. ¿Qué MVP?", o: ["Papel", "Video de 60–90 s con llamado a dejar contacto", "Concierge", "Página con registro, pagos y panel"], a: 1, e: "El video sirve cuando construir es muy caro pero mostrarlo es muy barato (caso Dropbox)." },
      { q: "“Elegimos papel porque es más fácil.” ¿Qué responde el docente?", o: ["Correcto, el papel siempre es la mejor opción", "El tipo de MVP se ajusta a la duda que tienen, no a la ley del mínimo esfuerzo", "Deben programar al menos una pantalla", "El papel no se acepta en la E7"], a: 1, e: "El criterio es la duda: el más barato que responda la duda más grande, no el más cómodo." },
      { q: "¿Cuál es la “duda de casi todos” los equipos?", o: ["¿Cuánto costará la app?", "¿Alguien quiere esto lo suficiente como para hacer algo?", "¿Qué colores usar?", "¿Quién será el CEO?"], a: 1, e: "La duda es si alguien quiere esto lo suficiente como para actuar: anotarse, pedir información, sacar la billetera o volver." },
      { q: "En el laboratorio, un integrante lleva 20 minutos eligiendo la paleta de colores. Pregunta del docente:", o: ["¿Se termina hoy?", "¿Qué duda responde esto que estás agregando?", "¿Dónde está la promesa?", "¿Cuánto cuesta?"], a: 1, e: "Pregunta #1: si el detalle no valida una hipótesis crítica (Build–Measure–Learn), se borra." },
      { q: "¿Dónde debe estar visible la promesa de la E6 en un MVP en video?", o: ["En los créditos finales", "En el segundo cero del video", "En la descripción de YouTube", "No es necesario mostrarla"], a: 1, e: "Pregunta #3: la promesa debe ser visible en la cosa: primera hoja del papel, titular de la pantalla o segundo cero del video." },
      { q: "Para la E7, un usuario dice “¡está bonito!”. ¿Cuánto pesa como evidencia?", o: ["Mucho: es feedback positivo", "Cero: se registran reacciones y conducta, no opiniones de cortesía", "La mitad de un registro", "Depende de si es amigo"], a: 1, e: "Reacciones, no opiniones. “Está bonito” pesa cero; importa qué hicieron, dónde se trabaron y qué dijeron textualmente." },
      { q: "¿Cuál es la estructura de la demo en el laboratorio?", o: ["Diapositivas de problema, solución y mercado", "Contexto (promesa), demo de la cosa funcionando y campana a los 60 s", "Video de 5 minutos y preguntas", "Pitch con inversionistas"], a: 1, e: "Cero diapositivas: una línea con la promesa, se muestra la cosa funcionando y campana sin excepciones al segundo 60." },
      { q: "“Haremos una web con registro, pagos y panel” como MVP. Esto es…", o: ["Un buen MVP", "Un producto; hoy su versión debería ser una pantalla y un botón", "Un concierge", "Un prototipo en papel"], a: 1, e: "Alto ahí: eso es un producto, no un MVP." },
      { q: "¿Qué enseña el Hack #9 “Dale menos tiempo”?", o: ["Que hay que trabajar de noche", "Que el trabajo se estira hasta llenar el tiempo que le des; el límite multiplica el avance", "Que los MVP deben durar un mes", "Que los usuarios no tienen tiempo"], a: 1, e: "El tiempo limitado multiplica el avance: en 63 minutos se construyó lo que antes tomaba un mes." }
    ]
  },
  /* ======================================================= S11 */
  {
    id: "s11", num: 11,
    unidad: "Unidad 5 · Sostener y salir: negocio, números y voz",
    titulo: "El negocio en seis casillas",
    subtitulo: "Crear vs. capturar valor, la casilla roja y quién usa, decide y paga",
    color: "#7a4fd6",
    objetivos: [
      "Virtual: describir un negocio completo en una hoja y distinguir quién usa, quién decide y quién paga.",
      "Presencial: modelar el negocio propio en una hoja e identificar la casilla de la que menos se está seguro."
    ],
    clave: [
      "Crear valor y capturarlo: un producto resuelve un problema; un negocio, además, logra que alguien pague.",
      "La casilla roja no es la más difícil de llenar, sino la que si está equivocada compromete la viabilidad.",
      "En B2B o institucional, quien usa, quien decide y quien paga suelen ser personas distintas.",
      "Preguntar «¿Y después qué?» revela supuestos ocultos; costos y precios se respaldan con cotizaciones."
    ],
    secciones: [
      { h: "Crear valor vs. capturar valor", html: `
        <p>Tu correo electrónico es gratis para ti, pero operarlo cuesta millones: pagan las marcas (publicidad), los algoritmos (extracción de datos) y las empresas (cuentas corporativas). <b>Crea el valor por un lado; captura la plata por el otro.</b></p>
        <table class="t"><tr><th>Crear valor</th><th>Capturar valor</th></tr>
        <tr><td>Resolver un problema real. Beneficio percibido por el usuario (<i>use value</i>).</td><td>Lograr que el cliente pague. Ingresos y rentabilidad (<i>exchange value</i>).</td></tr></table>
        <p class="nota">¿Puede un negocio crear muchísimo valor y morir “agradecido” por sus usuarios? Sí: ocurre cuando los fundadores dominan la ingeniería del producto pero ignoran la estrategia de captura de valor.</p>` },
      { h: "El mapa completo en seis casillas", html: `
        <table class="t"><tr><th>#</th><th>Casilla</th><th>Qué va</th></tr>
        <tr><td>1</td><td>Quién es el cliente</td><td>El segmento específico. <b>Se copia</b>: es la persona definida en el bloque de segmentación ya validado.</td></tr>
        <tr><td>2</td><td>Qué le ofrecemos</td><td>La propuesta de valor. <b>Se copia</b>: es la promesa E6 ya iterada y corregida.</td></tr>
        <tr><td>3</td><td>Cómo llegamos a él</td><td>Canal: por dónde se entera de que existimos y cómo recibe lo que hacemos (físico o digital).</td></tr>
        <tr><td>4</td><td>Qué hacemos nosotros</td><td>La actividad central, no delegable, que se ejecuta todos los días. <b>Una sola</b> actividad crítica, no ocho.</td></tr>
        <tr><td>5</td><td>Qué nos cuesta</td><td>Los <b>dos o tres</b> grandes rubros estructurales que se llevan la plata mes a mes.</td></tr>
        <tr><td>6</td><td>Cómo cobramos</td><td>El mecanismo de captura de valor + un monto tentativo (ej.: S/15 al mes o 10% por transacción). Ese monto todavía es una hipótesis.</td></tr></table>
        <p><b>La casilla 6 determina si tienen un negocio o un hobby.</b> Es donde el curso entero suele estar flojo.</p>
        <p class="nota">Las casillas 3, 4 y 5 son “la maquinaria operativa que hace rodar el negocio”. Usar 6 casillas prácticas para actuar, no nueve recuadros teóricos para filosofar.</p>` },
      { h: "Cinco mecanismos para capturar la plata (casilla 6)", html: `
        <ul><li><b>Venta por unidad:</b> el modelo clásico de la bodega.</li><li><b>Suscripción:</b> el acceso recurrente de Netflix.</li><li><b>Comisión:</b> el peaje de una pasarela de pagos.</li><li><b>Publicidad:</b> el espacio vendido en la radio.</li><li><b>Freemium:</b> el embudo de conversión de Spotify.</li></ul>` },
      { h: "Dos anatomías: la bodega vs. Yape", html: `
        <table class="t"><tr><th>Casilla</th><th>Bodega de la esquina</th><th>Yape (plataforma)</th></tr>
        <tr><td>1. Cliente</td><td>Vecinos en un radio de cuatro cuadras</td><td>Dos lados simultáneos: quien paga y la bodega que cobra</td></tr>
        <tr><td>2. Oferta</td><td>Lo de siempre a un minuto de distancia; fiado si te conocen</td><td>Pagar y cobrar al instante, moviendo plata sin billetes</td></tr>
        <tr><td>3. Canal</td><td>La esquina misma (ubicación física)</td><td>El QR impreso en cada bodega y la fuerza del banco</td></tr>
        <tr><td>4. Actividad</td><td>Comprar por mayor, vender por menor</td><td>Desarrollo tecnológico y operación segura de millones de transacciones</td></tr>
        <tr><td>5. Costos</td><td>Mercadería, alquiler, su tiempo</td><td>Servidores, talento técnico, infraestructura, marketing masivo</td></tr>
        <tr><td>6. Cobro</td><td>Margen por unidad: compra a S/2.00 y vende a S/2.50</td><td>Al usuario, cero. Captura por datos, vitrina comercial y servicios financieros al comercio</td></tr></table>
        <p>La bodega crea y captura valor en el mismo acto de la venta. Yape construyó su casilla 6 años después, operando a pérdida porque tenía un banco gigante sosteniéndola. <b>Ustedes no tienen un banco detrás: su proyecto debe parecerse más a la bodega.</b></p>` },
      { h: "La casilla roja: el supuesto más riesgoso", html: `
        <p>No es la casilla más difícil de llenar: es aquella que, <b>si resulta incorrecta en la realidad, comprometería la viabilidad y supervivencia de todo el proyecto</b>. Es el pilar estructural más débil del modelo. Suele ser la número 6.</p>
        <div class="formula">Incertidumbre extrema → <span>Foco del riesgo (casilla roja)</span> → Hipótesis a validar</div>
        <p>Marcar la casilla roja es solo el diagnóstico; esa incertidumbre debe convertirse de inmediato en una <b>hipótesis medible</b> para testearla en el mercado.</p>` },
      { h: "Quién usa, quién decide, quién paga", html: `
        <p>La casilla “Cliente” suele esconder tres roles: <b>quién usa</b> (consume el valor), <b>quién decide</b> (evalúa y aprueba) y <b>quién paga</b> (financia la transacción).</p>
        <ul><li><b>Roles que coinciden (modelos simples):</b> en la bodega, el vecino tiene sed (usa), elige la marca (decide) y saca su billetera (paga). Un solo cerebro, una sola fricción.</li>
        <li><b>Roles que se separan (B2B o institucional):</b> en productos educativos, corporativos o institucionales casi siempre son personas o departamentos diferentes, y cada uno requiere incentivos distintos.</li></ul>
        <table class="t"><tr><th>Software para universidades</th><th>Busca…</th></tr>
        <tr><td>Usa: el estudiante</td><td>Interfaz rápida, útil y sin fricciones</td></tr>
        <tr><td>Decide: el comité académico</td><td>Cumplimiento de currícula, métricas de retención y prestigio</td></tr>
        <tr><td>Paga: el departamento de compras</td><td>Eficiencia en costos, licencias por volumen y ROI comprobable</td></tr></table>` },
      { h: "Hack #10: «¿Y después qué?»", html: `
        <p>Ante cualquier decisión del modelo, pregúntate “¿y después qué?” <b>al menos tres veces</b>. Revela las frágiles condiciones de comportamiento que sostienen tu modelo.</p>
        <p><b>Ejemplo:</b> Decidimos cobrar por suscripción → ¿y después qué? El usuario debe aceptar pagar cada mes → ¿y después qué? Debe percibir valor de manera recurrente, no solo una vez → ¿y después qué? Debemos lograr que vuelva a usar la solución constantemente (<b>retención</b>). Una simple “decisión de precio” esconde un reto masivo de comportamiento.</p>` },
      { h: "Entrega E8 (parte 1) y tarea", html: `
        <ol><li>Completar las seis casillas del negocio propio, con la <b>realidad actual</b> (lo construido y validado hasta hoy; no inventar funciones futuras).</li>
        <li><b>Consenso absoluto:</b> una única versión final del modelo por equipo.</li>
        <li>Marcar visiblemente la casilla roja.</li>
        <li>Redactar un párrafo que justifique por qué esa casilla es la principal incertidumbre y el mayor riesgo de viabilidad.</li></ol>
        <p><b>Tarea innegociable: traer dos números reales</b> — (1) ¿cuánto cuesta hacer exactamente una unidad de lo que ofrecen? (2) ¿cuánto cuesta algo parecido en el mercado hoy? Con cotización, pantallazo o boleta: nada de memoria ni inventos. Sin ellos, el laboratorio de la S12 no se puede hacer.</p>` }
    ],
    flashcards: [
      ["Crear valor vs. capturar valor", "Crear: resolver un problema real (use value). Capturar: lograr que el cliente pague; ingresos y rentabilidad (exchange value)."],
      ["Las seis casillas del modelo", "1 Quién es el cliente · 2 Qué le ofrecemos · 3 Cómo llegamos a él · 4 Qué hacemos nosotros · 5 Qué nos cuesta · 6 Cómo cobramos."],
      ["¿Qué casillas “se copian” y de dónde?", "La 1 (segmento ya validado) y la 2 (promesa E6 ya iterada)."],
      ["¿Qué casilla separa un negocio de un hobby?", "La 6: cómo cobramos (captura directa de valor)."],
      ["Los 5 mecanismos de cobro", "Venta por unidad (bodega), suscripción (Netflix), comisión (pasarela de pagos), publicidad (radio), freemium (Spotify)."],
      ["¿Qué es la casilla roja?", "El supuesto más riesgoso: la casilla que, si está equivocada, compromete la viabilidad del proyecto. No es la más difícil de llenar."],
      ["Los tres roles dentro del “cliente”", "Quién usa (consume el valor), quién decide (evalúa y aprueba), quién paga (financia la transacción)."],
      ["¿Cuándo se separan los roles?", "En modelos B2B o institucionales: suelen ser personas o áreas distintas con incentivos propios."],
      ["Hack #10", "Preguntar “¿Y después qué?” al menos tres veces para desenterrar supuestos ocultos."],
      ["¿Por qué el proyecto debe parecerse a la bodega y no a Yape?", "Yape operó a pérdida años con un banco detrás; ustedes no tienen ese respaldo: deben capturar valor desde el inicio."],
      ["Casilla 4: ¿cuántas actividades?", "Una sola actividad crítica, no delegable, que se ejecuta todos los días; no ocho."],
      ["Casilla 6: ¿cómo debe expresarse?", "Forma concreta de monetización + monto tentativo (ej. S/15 al mes o 10% por transacción), sabiendo que es una hipótesis."]
    ],
    quiz: [
      { q: "¿Qué es la casilla roja?", o: ["La casilla más difícil de llenar", "La casilla que, si resulta incorrecta, compromete la viabilidad de todo el proyecto", "La casilla de costos", "La casilla que el profesor marca como error"], a: 1, e: "No es la más difícil de llenar; es el supuesto más riesgoso, el pilar estructural más débil del modelo." },
      { q: "En un software para universidades, ¿quién decide?", o: ["El estudiante", "El comité académico", "El departamento de compras", "El rector siempre"], a: 1, e: "Usa: el estudiante. Decide: el comité académico (currícula, retención, prestigio). Paga: compras (costos, licencias, ROI)." },
      { q: "Spotify con plan gratuito y plan premium es un ejemplo de…", o: ["Venta por unidad", "Comisión", "Freemium", "Publicidad pura"], a: 2, e: "Freemium: el embudo de conversión de Spotify." },
      { q: "¿Qué casilla “determina si tienen un negocio o un hobby”?", o: ["Casilla 1: cliente", "Casilla 3: canal", "Casilla 5: costos", "Casilla 6: cómo cobramos"], a: 3, e: "La casilla 6 es la captura directa de valor; la forma en que se diseña separa construir una empresa de financiar un hobby caro." },
      { q: "En la bodega, ¿cómo captura valor (casilla 6)?", o: ["Publicidad en la radio", "Margen por unidad: compra a S/2.00 y vende a S/2.50", "Suscripción mensual de vecinos", "Datos de los clientes"], a: 1, e: "Venta por unidad con margen; crea y captura valor en el mismo acto de la venta." },
      { q: "Para llenar la E8, un equipo agrega funciones que planea construir el próximo año. ¿Es correcto?", o: ["Sí, el modelo debe mostrar la visión", "No: debe basarse en la realidad actual, lo construido y validado hasta hoy", "Solo en la casilla 6", "Sí, si lo aprueba el equipo"], a: 1, e: "Regla de la E8: reflejar fielmente lo construido y validado; no inventar funciones futuras." },
      { q: "¿Cuál es el propósito del Hack “¿Y después qué?”?", o: ["Planificar el marketing", "Desenterrar supuestos ocultos de comportamiento detrás de cada decisión", "Calcular el punto de equilibrio", "Elegir el nombre de la startup"], a: 1, e: "Preguntarlo al menos 3 veces revela condiciones frágiles, por ejemplo que una suscripción exige retención." },
      { q: "¿Qué dos números reales se pidieron traer para la S12?", o: ["Número de seguidores y likes", "Costo de hacer una unidad y precio de algo parecido en el mercado", "Inversión inicial y valor de la empresa", "Ventas del año y utilidad neta"], a: 1, e: "Costo unitario y precio de referencia del mercado, con cotización, pantallazo o boleta: nada de memoria." },
      { q: "Gmail es gratis para el usuario. ¿Qué principio ilustra?", o: ["Que el valor no se puede capturar", "Crea el valor por un lado; captura la plata por otro", "Que la publicidad no funciona", "Que todo producto debe ser gratis"], a: 1, e: "Pagan marcas, algoritmos (datos) y empresas (cuentas corporativas)." },
      { q: "Modelo simple donde usa, decide y paga la misma persona:", o: ["Software para hospitales", "Vecino comprando una gaseosa en la bodega", "Plataforma educativa para colegios", "ERP para una minera"], a: 1, e: "En la bodega hay un solo cerebro y una sola fricción: el vecino usa, decide y paga." }
    ]
  },
  /* ======================================================= S12 */
  {
    id: "s12", num: 12,
    unidad: "Unidad 5 · Sostener y salir: negocio, números y voz",
    titulo: "Evidencia y números",
    subtitulo: "Experimentos de bajo costo + margen unitario, punto de equilibrio y pricing",
    color: "#14a06f",
    calculadora: true,
    objetivos: [
      "Presencial: diseñar un experimento de bajo costo con el adoptante temprano, fijar el criterio de éxito antes de ejecutarlo y decidir si perseverar, iterar, pivotar o parar según la evidencia.",
      "Virtual: calcular el margen unitario y el punto de equilibrio, evaluar cómo cambian ante variaciones de precio y costos, y proponer un precio sustentado en fuentes verificables."
    ],
    clave: [
      "El éxito se define antes, no después: el número de éxito va en la ficha antes de salir a validar.",
      "Busca comportamientos; ignora opiniones y métricas de vanidad.",
      "Haz cosas que no escalan: primeros clientes a mano, en canales directos.",
      "Margen unitario = Precio − Costo variable unitario. Punto de equilibrio = Costos fijos ÷ Margen unitario.",
      "El precio sale del valor que percibe el cliente (WTP), no solo de tus costos."
    ],
    secciones: [
      { h: "Parte A · Construir a ciegas vs. descubrir con evidencia", html: `
        <p>¿Estás invirtiendo en construir algo que nadie quiere, o descubriendo qué necesita realmente el mercado? <b>Entusiasmo, opinión de tu equipo y esfuerzo previo → no son evidencia.</b></p>
        <h4>Anatomía de un experimento</h4>
        <table class="t"><tr><th>Pieza</th><th>Pregunta</th><th>Regla</th></tr>
        <tr><td>Hipótesis</td><td>¿Qué creemos que es cierto?</td><td>Específica y <b>falsable</b>. Ambigua: “A los estudiantes les gustará nuestra app”. Clara: “Los estudiantes universitarios usarán nuestra app para buscar tutorías”.</td></tr>
        <tr><td>Acción</td><td>¿Qué paso concreto daremos hoy?</td><td>El esfuerzo de menor costo para probar la hipótesis. No construyas la app: landing page o concierge MVP.</td></tr>
        <tr><td>Evidencia</td><td>¿Qué datos reales recogeremos?</td><td>Comportamiento real, no opiniones futuras: dinero entregado, correos registrados, tiempo invertido.</td></tr>
        <tr><td>Criterio de éxito</td><td>¿Cuál es nuestra meta innegociable?</td><td>La métrica exacta que divide éxito y fracaso. Ej.: 15 registros de 50 contactos.</td></tr></table>
        <p class="nota"><b>La trampa del éxito retrospectivo:</b> si defines el éxito después de ver los resultados, tu cerebro siempre encontrará una manera conveniente de interpretar los datos para justificar el esfuerzo invertido.</p>` },
      { h: "Métricas de vanidad vs. evidencia útil", html: `
        <p>Likes, visualizaciones, seguidores y opiniones educadas (“qué buena idea, avísame cuando salga”) te hacen sentir bien y simulan tracción, pero no miden un cambio de comportamiento ni pagan las cuentas. <b>El silencio o los likes no son validación.</b></p>
        <table class="t"><tr><th>Vanidad</th><th>Evidencia útil</th></tr>
        <tr><td>“Me gusta” en Facebook</td><td>Tasa de conversión de clics a registros</td></tr>
        <tr><td>Tráfico general del sitio web</td><td>Usuarios activos diarios usando la función principal</td></tr>
        <tr><td>“Compraría tu producto en el futuro”</td><td>Pre-compra o adelanto en efectivo hoy</td></tr></table>
        <p>Escalera de evidencia: (1) responder un mensaje pidiendo información → (2) dejar datos en un formulario → (3) depósito, pre-pago o carta de intención. <b>Una buena métrica exige fricción:</b> si al usuario no le cuesta tiempo, dinero o reputación, la evidencia es débil.</p>` },
      { h: "Las 4 decisiones y cómo leer las respuestas", html: `
        <p>Datos (evidencia) → <b>Perseverar · Iterar · Pivotar · Parar</b>. Las decisiones se basan en la evidencia, no en el ego, el entusiasmo del equipo ni los costos hundidos.</p>
        <ul><li><b>Perseverar:</b> la evidencia superó el criterio de éxito; la hipótesis se valida. Escalar el experimento o pasar a la siguiente hipótesis crítica.</li>
        <li><b>Iterar:</b> la evidencia está cerca del criterio. El problema es real, pero la propuesta necesita ajustes menores (mensaje, precio o canal). Se repite la prueba.</li>
        <li><b>Pivotar:</b> la evidencia muestra que la hipótesis central no se sostiene; se cambia un componente de fondo (segmento, problema o solución). Pivotar frente a la evidencia no es fracasar.</li>
        <li><b>Parar:</b> la evidencia está lejos del criterio; detenerse a tiempo ahorra meses de desarrollo inútil.</li></ul>
        <table class="t"><tr><th>Respuesta del canal</th><th>Cómo leerla</th></tr>
        <tr><td><b>Interés</b>: respuestas, preguntas, conversiones</td><td>Evidencia fuerte</td></tr>
        <tr><td><b>Rechazo</b>: “No me interesa”</td><td>Evidencia valiosa: ahorra tiempo</td></tr>
        <tr><td><b>Silencio</b></td><td>No es evidencia positiva: asume que el problema no es lo suficientemente doloroso</td></tr></table>` },
      { h: "Adoptantes tempranos y canales directos", html: `
        <p><b>Adoptantes tempranos:</b> el subconjunto hiperespecífico de personas que necesitan tu solución <b>hoy</b>. Son los únicos dispuestos a perdonar errores, usar prototipos manuales y dar feedback honesto.</p>
        <p>No necesitas campañas masivas: ve a donde ya está tu segmento (redes personales, WhatsApp, LinkedIn, comunidades de nicho, foros, visitas). <b>El canal debe permitir interacción directa y no automatizada.</b></p>
        <table class="t"><tr><th>Si tu adoptante es…</th><th>Tu canal</th></tr>
        <tr><td>B2B (una empresa)</td><td>LinkedIn, correos directos, visitas institucionales</td></tr>
        <tr><td>B2C (consumidor final)</td><td>Grupos de Facebook, WhatsApp, eventos locales, foros</td></tr></table>` },
      { h: "Ficha de prueba y ficha de aprendizaje", html: `
        <table class="t"><tr><th>Ficha de prueba</th><th>Ficha de aprendizaje</th></tr>
        <tr><td>1. <b>Creemos que…</b> (hipótesis y público objetivo)</td><td>1. <b>Creíamos que…</b> (hipótesis original y su público)</td></tr>
        <tr><td>2. <b>Para verificarlo haremos…</b> (acción, canal y número de personas a contactar)</td><td>2. <b>Observamos…</b> (datos duros, evidencia cuali/cuanti)</td></tr>
        <tr><td>3. <b>Mediremos…</b> (evidencia esperada)</td><td>3. <b>Aprendimos que…</b> (interpretación basada en evidencia)</td></tr>
        <tr><td>4. <b>Estaremos en lo cierto si…</b> (número de éxito)</td><td>4. <b>Por lo tanto, haremos…</b> (perseverar / iterar / pivotar / parar + próximos pasos)</td></tr></table>
        <h4>Auditoría entre equipos: ¿qué buscar?</h4>
        <ul><li>¿La hipótesis es demasiado vaga o intenta abarcar a “todo el mundo”?</li><li>¿El criterio de éxito es débil o subjetivo? (“que nos digan que sí” vs. “5 pagos realizados”)</li><li>¿La métrica es de vanidad o requiere esfuerzo del usuario?</li><li>¿La prueba exige construir software cuando podría hacerse manual?</li></ul>
        <p><b>Errores frecuentes:</b> probar con la persona equivocada (familia y amigos en vez del segmento real) y pruebas demasiado costosas (semanas desarrollando una app cuando un formulario de Google respondía la misma hipótesis). La ilusión de la perfección es el enemigo del aprendizaje rápido.</p>
        <p class="nota"><b>Prueba de fuego: economía unitaria.</b> No solo validas si quieren el producto, sino si puedes captar a esos clientes a un costo sostenible. Si adquirir al cliente (CAC) cuesta más que el valor que te generará en el tiempo (LTV), el modelo falla aunque el producto sea excelente.</p>` },
      { h: "Parte B · Costos fijos, margen unitario y punto de equilibrio", html: `
        <p>Puedes crear una solución brillante (valor de uso), pero si tu precio y estructura de costos son deficientes, no retendrás el capital necesario para sobrevivir (captura de valor).</p>
        <p><b>Costos fijos (“el reloj que no se detiene”):</b> constantes aunque vendas 0 o 10,000 unidades: alquiler, licencias de software, sueldos. Exigen volumen para diluirse; si no, asfixian la liquidez.</p>
        <p><b>Costos variables:</b> cambian con cada unidad vendida: insumos, empaque, comisión de pasarela, logística.</p>
        <div class="formula">Margen unitario (de contribución) = <span>Precio − Costo variable unitario</span></div>
        <div class="formula">Punto de equilibrio (unidades) = <span>Costos fijos ÷ Margen unitario</span></div>
        <p><b>Ejemplo del café:</b> precio $3, insumos $1 → margen unitario $2. Con alquiler de $2,000 al mes, necesitas vender <b>1,000 cafés</b> solo para “comprar el derecho a existir”. Desde el café 1,001, cada unidad genera $2 de utilidad operativa (si costos y precios se mantienen).</p>
        <p>En el gráfico, a la izquierda del punto de equilibrio hay pérdida (los costos superan a los ingresos) y a la derecha, ganancia. Todo negocio empieza el primer día del mes en el área roja; la velocidad con que cruzas la intersección define tu sostenibilidad.</p>` },
      { h: "Sensibilidad: ¿qué mueve el punto de equilibrio?", html: `
        <table class="t"><tr><th>Cambio</th><th>Margen unitario</th><th>Punto de equilibrio</th></tr>
        <tr><td>Subes el precio (costos iguales)</td><td>Sube</td><td><b>Baja</b>: necesitas vender menos</td></tr>
        <tr><td>Inflación en costos variables (proveedores, empaque, comisiones)</td><td>Se comprime</td><td><b>Sube</b>: debes vender más solo para quedar en cero</td></tr>
        <tr><td>Escalas la estructura (nueva sede, más personal fijo, licencias)</td><td>Igual</td><td><b>Salta</b> hacia arriba</td></tr></table>
        <p>Soluciones a la inflación: optimizar procesos y reducir mermas, negociar volumen con proveedores o trasladar el costo al precio final.</p>
        <p><b>Psicología del consumidor:</b> cambiar el precio no es solo Excel; pone a prueba la <b>elasticidad</b>. Una subida pequeña (ej. +5%) puede generar saltos grandes en utilidad (ej. +30%), pero si el producto es muy elástico y el valor percibido no sube, la demanda se destruye.</p>
        <p><b>Vender 10% más vs. subir el precio 10%:</b> con más unidades suben también los costos variables y el desgaste; con más precio, los costos variables quedan idénticos y el 100% de la subida va a utilidad. Defender el valor (precio) suele ser superior a perseguir volumen puro.</p>
        <div class="ejemplo"><b>Ejemplo numérico</b> (café: P = $3, CVu = $1, CF = $2,000, ventas actuales 1,500 unidades → utilidad = 1,500 × 2 − 2,000 = <b>$1,000</b>)<br>
        Opción A, +10% unidades (1,650): 1,650 × 2 − 2,000 = <b>$1,300</b> (+30%).<br>
        Opción B, +10% precio ($3.3, MU = 2.3): 1,500 × 2.3 − 2,000 = <b>$1,450</b> (+45%), suponiendo que el volumen no cae.</div>` },
      { h: "Pricing: el piso, el techo y el punto dulce", html: `
        <p>El mayor error es fijar el precio solo con costos internos (costo + 20%). <b>El precio debe basarse en el valor económico que el cliente percibe</b> (disposición de pago, <i>Willingness to Pay</i>, WTP), que se descubre saliendo del edificio y validando con experimentos reales.</p>
        <div class="formula">Piso = estructura económica (cubre costos variables, CAC y la operación) · <span>Punto dulce</span> · Techo = WTP (valor económico, social y emocional percibido)</div>
        <p><b>Criterios internos:</b> estructura de costos (regla de supervivencia: nunca vender sostenidamente por debajo del costo variable); margen esperado (para financiar crecimiento, I+D y retornos); capacidad operativa (si estás al 100%, un precio más alto filtra la demanda y optimiza el margen).</p>
        <p><b>Contexto externo:</b> alternativas existentes (cuánto tiempo, dinero o esfuerzo gasta hoy el cliente para resolverlo: tu principal competidor); competencia directa (no para copiar su precio, sino para entender el <b>anclaje mental</b> del cliente); valor percibido / ROI (ponle un número a lo que realmente vendes).</p>
        <p><b>Fuentes válidas:</b> cotizaciones formales y tarifas oficiales; comprobantes históricos de empresas similares; métricas de pilotos, landing pages o campañas semilla (CPC, CAC); entrevistas grabadas y encuestas de disposición de pago; cartas de intención (LOI).</p>` },
      { h: "Taller de estrés y errores clásicos", html: `
        <p>Calcula tu punto de equilibrio base y recalcúlalo en tres escenarios: <b>(1) Inflación:</b> costo variable +15%. <b>(2) Guerra de precios:</b> bajas el precio un X%. <b>(3) Escalamiento:</b> costos fijos +20% por marketing y personal. Luego audita tus fuentes (cero opiniones) y da un veredicto: ¿el precio cubre el CAC y los fijos? ¿qué variable es el mayor riesgo del primer año?</p>
        <ol><li><b>Confundir fijos con variables</b> (alquiler como variable o comisión de pasarela como fijo).</li>
        <li><b>Pricing por imitación ciega:</b> la competencia puede tener economías de escala o estar perdiendo dinero a propósito.</li>
        <li><b>Ignorar costos ocultos:</b> mermas, devoluciones, horas de soporte técnico o impuestos.</li>
        <li><b>El mito del volumen:</b> si tu margen es negativo o no cubre el CAC, vender más te quiebra más rápido.</li>
        <li><b>Punto de equilibrio de fantasía:</b> supuestos optimistas sin soporte empírico.</li>
        <li><b>Olvidar el CAC</b> (relación LTV:CAC).</li></ol>` }
    ],
    flashcards: [
      ["Las 4 piezas de un experimento", "Hipótesis (qué creemos) · Acción (paso más barato) · Evidencia (datos reales) · Criterio de éxito (meta innegociable)."],
      ["¿Qué es una hipótesis falsable?", "Específica y comprobable: “Los estudiantes universitarios usarán nuestra app para buscar tutorías” (no “les gustará nuestra app”)."],
      ["La trampa del éxito retrospectivo", "Definir el éxito después de ver los datos: el cerebro siempre los interpretará a conveniencia. El criterio se fija antes."],
      ["Métricas de vanidad (ejemplos)", "Likes, visualizaciones, seguidores, tráfico general, “lo compraría en el futuro”."],
      ["¿Qué hace fuerte a una métrica?", "La fricción: que al usuario le cueste tiempo, dinero o reputación (ej. pre-pago o carta de intención)."],
      ["Perseverar vs. iterar", "Perseverar: superó el criterio, escalar o pasar a la siguiente hipótesis. Iterar: estuvo cerca; ajustar mensaje, precio o canal y repetir."],
      ["¿Cómo se interpreta el silencio del usuario?", "No es evidencia positiva: asume que el problema no es lo suficientemente doloroso."],
      ["Adoptantes tempranos", "Subconjunto hiperespecífico que necesita la solución hoy; perdona errores, usa prototipos manuales y da feedback honesto."],
      ["Canales B2B vs. B2C", "B2B: LinkedIn, correos directos, visitas. B2C: grupos de Facebook, WhatsApp, eventos locales, foros. Siempre directos y no automatizados."],
      ["Las 4 partes de la ficha de prueba", "Creemos que… · Para verificarlo haremos… · Mediremos… · Estaremos en lo cierto si…"],
      ["Las 4 partes de la ficha de aprendizaje", "Creíamos que… · Observamos… · Aprendimos que… · Por lo tanto, haremos… (perseverar/iterar/pivotar/parar)."],
      ["Fórmula del margen unitario", "Margen unitario = Precio − Costo variable unitario (margen de contribución)."],
      ["Fórmula del punto de equilibrio", "PE (unidades) = Costos fijos ÷ Margen unitario."],
      ["Café: P = $3, CV = $1, CF = $2,000. ¿PE?", "MU = $2 → PE = 2,000 / 2 = 1,000 cafés al mes."],
      ["Efecto de subir costos fijos 20%", "El margen unitario no cambia, pero el punto de equilibrio sube 20% (salta)."],
      ["¿Qué es WTP?", "Willingness to Pay: disposición de pago. El precio debe salir del valor que percibe el cliente, no solo del costo + margen."],
      ["El punto dulce del pricing", "Entre el piso (costos variables, CAC, operación) y el techo (disposición de pago del cliente)."],
      ["LTV vs. CAC", "Si adquirir un cliente (CAC) cuesta más que el valor que genera en el tiempo (LTV), el modelo falla aunque el producto sea excelente."]
    ],
    quiz: [
      { q: "Precio $20, costo variable unitario $12, costos fijos mensuales $4,000. ¿Punto de equilibrio?", o: ["200 unidades", "333.3333 unidades", "500 unidades", "250 unidades"], a: 2, e: "MU = 20 − 12 = 8 → PE = 4,000 / 8 = 500 unidades." },
      { q: "Con los mismos datos (P $20, CVu $12, CF $4,000), el costo variable sube 15%. ¿Nuevo PE?", o: ["500 unidades", "Aprox. 588.2353 → 589 unidades", "Aprox. 645.1613 → 646 unidades", "460 unidades"], a: 2, e: "CVu = 12 × 1.15 = 13.8 → MU = 6.2 → 4,000 / 6.2 = 645.1613 → se necesitan 646 unidades." },
      { q: "Si suben los costos fijos 20% y no cambian precio ni costo variable…", o: ["El margen unitario baja", "El punto de equilibrio sube 20% y el margen unitario queda igual", "El punto de equilibrio baja", "No pasa nada"], a: 1, e: "El margen por producto sigue igual, pero el PE salta: PE = CF/MU, y CF creció 20%." },
      { q: "¿Cuál es evidencia útil y no métrica de vanidad?", o: ["1,200 likes en Instagram", "“Qué buena idea, avísame cuando salga”", "8 pre-pagos de 40 contactados", "5,000 visitas a la web"], a: 2, e: "Los pre-pagos implican fricción (dinero): comportamiento real. Lo demás simula tracción." },
      { q: "¿Cuándo debe fijarse el criterio de éxito?", o: ["Después de ver los resultados", "Antes de ejecutar la prueba", "Cuando el jurado lo pida", "Solo si la prueba sale bien"], a: 1, e: "El éxito se define antes; si se define después, cualquier dato parece bueno (trampa del éxito retrospectivo)." },
      { q: "La evidencia quedó cerca del criterio: el problema es real, pero el mensaje no convence del todo. ¿Decisión?", o: ["Perseverar", "Iterar", "Pivotar", "Parar"], a: 1, e: "Iterar: ajustes menores en mensaje, precio o canal y se repite la prueba." },
      { q: "Enviaste 60 mensajes y nadie respondió. ¿Cómo se interpreta?", o: ["Como evidencia positiva: nadie dijo que no", "El silencio no es evidencia positiva: el problema puede no ser lo suficientemente doloroso", "Hay que esperar un mes", "Que el producto es perfecto"], a: 1, e: "El silencio no valida; asume que el problema no duele lo suficiente." },
      { q: "¿Cuál es un error de “prueba demasiado costosa”?", o: ["Usar un formulario de Google", "Desarrollar una app durante semanas cuando un formulario respondía la misma hipótesis", "Hacer un concierge MVP", "Usar una landing page"], a: 1, e: "Usa la prueba más barata que responda la hipótesis; la perfección es enemiga del aprendizaje rápido." },
      { q: "¿Cuál es el error de fijar el precio como “costo + 20%”?", o: ["Que es muy alto", "Que ignora el valor que el cliente percibe (disposición de pago)", "Que no cubre costos", "Ninguno: es lo recomendado"], a: 1, e: "El precio debe basarse en el valor económico percibido (WTP), equilibrando el piso (costos) y el techo (WTP)." },
      { q: "Para tu precio, ¿para qué sirve mirar a la competencia directa?", o: ["Para copiar su precio exacto", "Para entender el anclaje mental del cliente sobre lo caro o barato", "Para bajar siempre 10%", "No sirve"], a: 1, e: "Copiar a ciegas es un error: pueden tener economías de escala o perder dinero a propósito." },
      { q: "Clasifica: la comisión de la pasarela de pagos por cada venta es…", o: ["Costo fijo", "Costo variable", "Inversión", "Utilidad"], a: 1, e: "Varía con cada venta. Confundirla con un costo fijo rompe la matemática del punto de equilibrio." },
      { q: "¿Qué canal es adecuado para un adoptante temprano B2B?", o: ["Anuncios masivos en TV", "LinkedIn, correos directos y visitas institucionales", "Bots automáticos de mensajería", "Vallas publicitarias"], a: 1, e: "El canal debe permitir interacción directa y no automatizada." },
      { q: "¿Qué dice la regla de supervivencia del pricing?", o: ["Nunca vender sostenidamente por debajo del costo variable", "Siempre vender más barato que la competencia", "Precio = costo × 2", "Subir el precio cada mes"], a: 0, e: "La estructura de costos es el piso absoluto." },
      { q: "Café: P $3, CVu $1, CF $2,000, ventas de 1,500. ¿Qué genera más utilidad?", o: ["Vender 10% más unidades ($1,300)", "Subir 10% el precio sin perder volumen ($1,450)", "Ambas dan igual", "Bajar el precio 10%"], a: 1, e: "A: 1,650 × 2 − 2,000 = 1,300. B: 1,500 × 2.3 − 2,000 = 1,450. Con precio, el 100% de la subida va a utilidad." }
    ]
  },
  /* ======================================================= S13 */
  {
    id: "s13", num: 13,
    unidad: "Unidad 5 · Sostener y salir: negocio, números y voz",
    titulo: "El pitch: estructura y defensa",
    subtitulo: "Hook, problema, persona, solución, evidencia y llamada a la acción",
    color: "#e0663a",
    objetivos: [
      "Virtual: estructurar el pitch abriendo con un hook que nombra un problema concreto, presentar la solución con claridad, respaldarla con evidencia y cerrar con un pedido preciso.",
      "Presencial: estructurar y ensayar un pitch de 5 minutos con evidencia empírica y una llamada a la acción concreta, y defender la propuesta ante las preguntas del jurado."
    ],
    clave: [
      "Estructurar el pitch antes de diseñarlo: problema, persona y solución claros en el primer minuto.",
      "Mostrar evidencia, no supuestos; el dato que no prueba dolor, viabilidad o mercado va al anexo.",
      "Ensayar con cronómetro real: 5 minutos se diseñan segundo a segundo.",
      "Anticipar las 5 preguntas más duras: escucha, reformulación, respuesta directa y sustento."
    ],
    secciones: [
      { h: "La trampa del experto", html: `
        <p>Caso recurrente en Silicon Valley: un equipo gasta el 90% del pitch explicando la arquitectura técnica y 0 minutos explicando qué problema humano resuelve. Resultado: cero inversión. <b>La claridad siempre supera a la precisión técnica.</b></p>
        <p><b>El poder de un nombre propio:</b> empezar con una persona concreta humaniza el problema y evita la ceguera de los grandes números.</p>
        <table class="t"><tr><th>Macro-dato abstracto (débil)</th><th>Micro-historia (alto impacto)</th></tr>
        <tr><td>“El mercado de software de logística pierde $10 billones al año por ineficiencias.”</td><td>“Conozcan a Carlos, jefe de logística. Ayer perdió 4 horas y un contrato de $50,000 buscando un camión perdido. Hay miles de Carlos en nuestra región.”</td></tr></table>` },
      { h: "La secuencia de un pitch efectivo (6 pasos)", html: `
        <ol><li><b>El hook:</b> una frase o dato que capta la atención en segundos.</li>
        <li><b>El problema:</b> específico, frecuente y doloroso.</li>
        <li><b>La persona:</b> quién lo sufre, con rostro y nombre, su dolor principal y el costo de no actuar.</li>
        <li><b>La solución:</b> qué haces, explicado de forma simple.</li>
        <li><b>La evidencia:</b> datos empíricos que prueban que funciona.</li>
        <li><b>Llamada a la acción:</b> qué pides a la audiencia para sumarse.</li></ol>
        <p>No es una lista de características: es una secuencia psicológica y lógica para capturar atención, demostrar valor y exigir acción.</p>` },
      { h: "El hook: gana la atención en 10 segundos", html: `
        <p>Cuatro atributos: <b>breve</b> (una o dos frases, menos de 15 s, sin saludos largos), <b>relevante</b> (habla del mundo de la audiencia, no del tuyo), <b>sorprendente</b> (rompe una expectativa) y <b>conectado</b> (lleva directo al problema; si no conecta, es un truco, no un hook).</p>
        <table class="t"><tr><th>Forma</th><th>Ejemplo</th><th>Úsalo si…</th></tr>
        <tr><td>Dato que sorprende</td><td>“Cada camión perdido puede costarle a una empresa un contrato de $50,000.”</td><td>Tienes una cifra verificable y fácil de recordar.</td></tr>
        <tr><td>Pregunta provocadora</td><td>“¿Cuántas horas perdió tu equipo esta semana buscando un camión?”</td><td>Quieres que piensen en su propia experiencia.</td></tr>
        <tr><td>Historia de una persona</td><td>“Ayer, Carlos pasó 4 horas al teléfono buscando un solo camión.”</td><td>Quieres mostrar el problema con rostro y nombre.</td></tr>
        <tr><td>Escenario “Imagina…”</td><td>“Imagina abrir tu celular y ver dónde está cada camión de tu flota, en tiempo real.”</td><td>Quieres que vean el resultado antes de la explicación.</td></tr></table>
        <p><b>Problema vago → concreto:</b> “A veces los envíos se retrasan” → “Cada día, Carlos hace más de 20 llamadas solo para ubicar a sus choferes”.</p>` },
      { h: "Solución clara y evidencia con hechos", html: `
        <p><b>Michael Seibel (Y Combinator):</b> es preferible ser <b>80% preciso y 100% claro</b> que 100% preciso y confuso. Explica sin jerga: debe entenderlo alguien fuera de tu industria.</p>
        <p><b>Evidencia:</b> las opiniones no levantan capital ni aprueban tesis; los hechos sí. La tracción lo es todo: número de entrevistas, prototipos validados, cartas de intención (LOI) o economía unitaria (CAC vs. LTV).</p>
        <p>Un pitch de alto impacto no dice todo: selecciona la información exacta para que la audiencia <b>comprenda tu visión, empatice con el dolor, asimile tu evidencia y decida apoyarte</b>. Combina storytelling persuasivo, análisis de datos riguroso y toma de decisiones táctica.</p>` },
      { h: "Taller presencial: 3 fases", html: `
        <p><b>Fase 1 · Estructura (15 min):</b> Post-it Map: un post-it por paso de la secuencia, en orden, cada uno conectado con el siguiente.</p>
        <p><b>Fase 2 · Evidencia y defensa (15 min):</b> <i>filtro de evidencia</i> (qué datos empíricos mostrar; eliminar supuestos), <i>el cierre</i> (redactar exactamente cómo cerrarán) y <i>banco de ataque</i> (las 5 preguntas más agresivas del jurado sobre viabilidad, competencia o costos, cada una con respuesta directa + sustento).</p>
        <p><b>Fase 3 · Mesa de ensayo:</b> simulación de alta fidelidad con tres roles: <b>expositor</b> (presenta completo, de pie), <b>controlador de tiempo</b> (cronometra estricto) y <b>jurado implacable</b> (otro equipo anota cortes, caídas de ritmo y si el protagonista generó empatía).</p>
        <h4>Checklist del pitch deck</h4>
        <ol><li><b>Una idea por diapositiva:</b> el problema en tres frases y el modelo de negocio en una.</li>
        <li><b>Beneficios antes que funciones:</b> “ahorrar dinero al viajar”, no “buscar miles de alojamientos”.</li>
        <li><b>Prueba de demanda real:</b> usuarios, anuncios o ventas que ya existen, no supuestos.</li>
        <li><b>Cifras con fuente y que cuadren:</b> mercado, comisión e ingresos salen de una misma lógica.</li>
        <li><b>Un pedido concreto:</b> monto, plazo y meta medible en la última diapositiva.</li>
        <li><b>Entre 10 y 15 diapositivas:</b> Airbnb usó 14; el detalle que no cabe va al anexo.</li></ol>` }
    ],
    flashcards: [
      ["Los 6 pasos del pitch", "Hook → Problema → Persona → Solución → Evidencia → Llamada a la acción."],
      ["La trampa del experto", "Gastar el pitch en la arquitectura técnica y nada en el problema humano. Resultado: cero inversión."],
      ["Los 4 atributos de un buen hook", "Breve (<15 s), relevante (el mundo de la audiencia), sorprendente y conectado al problema."],
      ["Las 4 formas de abrir un pitch", "Dato que sorprende · Pregunta provocadora · Historia de una persona · Escenario “Imagina…”."],
      ["¿Por qué usar un nombre propio (Carlos)?", "Humaniza el problema y evita la ceguera de los grandes números; la audiencia conecta con rostros, no con estadísticas."],
      ["Regla de Michael Seibel (YC)", "Mejor 80% preciso y 100% claro que 100% preciso y confuso."],
      ["¿Qué evidencia mostrar?", "Hechos: número de entrevistas, prototipos validados, cartas de intención (LOI), economía unitaria (CAC vs. LTV)."],
      ["Los 3 roles de la mesa de ensayo", "Expositor (de pie), controlador de tiempo (estricto) y jurado implacable (otro equipo)."],
      ["¿Qué es el banco de ataque?", "Las 5 preguntas más agresivas que podría hacer el jurado (viabilidad, competencia, costos), con respuesta directa + sustento."],
      ["Checklist del deck (6)", "Una idea por diapo · beneficios antes que funciones · prueba de demanda real · cifras con fuente que cuadren · pedido concreto · 10–15 diapositivas."],
      ["¿Qué lleva el pedido concreto?", "Monto, plazo y meta medible, en la última diapositiva."],
      ["¿Cómo responder al jurado?", "Escucha, reformulación, respuesta directa y sustento."]
    ],
    quiz: [
      { q: "¿Cuál es el orden correcto de la secuencia del pitch?", o: ["Solución, problema, hook, evidencia, persona, CTA", "Hook, problema, persona, solución, evidencia, llamada a la acción", "Problema, solución, equipo, mercado, finanzas", "Persona, hook, evidencia, solución, problema, CTA"], a: 1, e: "Hook → problema → persona → solución → evidencia → llamada a la acción." },
      { q: "“Imagina abrir tu celular y ver dónde está cada camión de tu flota en tiempo real.” ¿Qué tipo de hook es?", o: ["Dato que sorprende", "Pregunta provocadora", "Historia de una persona", "Escenario “Imagina…”"], a: 3, e: "Sirve para que la audiencia vea el resultado antes de la explicación." },
      { q: "¿Cuál es un problema concreto (no vago)?", o: ["“Existe un problema en la logística de las empresas.”", "“Esto genera algunas pérdidas.”", "“Cada día, Carlos hace más de 20 llamadas solo para ubicar a sus choferes.”", "“A veces los envíos se retrasan.”"], a: 2, e: "Tiene persona, frecuencia y una cifra concreta." },
      { q: "Según Michael Seibel (Y Combinator), es preferible ser…", o: ["100% preciso aunque confuso", "80% preciso y 100% claro", "Breve aunque impreciso", "Técnico para impresionar"], a: 1, e: "La claridad supera a la precisión técnica." },
      { q: "¿Qué atributo falla en un hook que es un chiste gracioso pero no tiene relación con el problema?", o: ["Breve", "Relevante", "Sorprendente", "Conectado"], a: 3, e: "Si no lleva directo al problema, es un truco, no un hook." },
      { q: "¿Qué debe ir en la última diapositiva según el checklist?", o: ["El logo y “¡Gracias!”", "Un pedido concreto: monto, plazo y meta medible", "La arquitectura técnica", "El organigrama"], a: 1, e: "Criterio 05 del checklist del pitch deck." },
      { q: "¿Cuántas diapositivas recomienda el checklist?", o: ["3 a 5", "10 a 15 (Airbnb usó 14)", "20 a 30", "Las que hagan falta"], a: 1, e: "El detalle que no cabe va al anexo." },
      { q: "“Buscar miles de alojamientos” vs. “ahorrar dinero al viajar”. ¿Qué criterio ilustra?", o: ["Una idea por diapositiva", "Beneficios antes que funciones", "Cifras con fuente", "Pedido concreto"], a: 1, e: "El beneficio (ahorrar dinero) va antes que la función (buscar alojamientos)." },
      { q: "En la mesa de ensayo, ¿qué hace el “jurado implacable”?", o: ["Presenta el pitch", "Cronometra", "Otro equipo anota cortes, caídas de ritmo y si el protagonista generó empatía", "Califica con nota final"], a: 2, e: "Tres roles: expositor, controlador de tiempo y jurado implacable." },
      { q: "¿Qué dato debe ir al anexo y no al pitch?", o: ["El que prueba dolor del cliente", "El que prueba viabilidad", "El que no prueba dolor, viabilidad ni mercado", "La tracción"], a: 2, e: "Mostrar evidencia, no supuestos; el resto va al anexo." }
    ]
  },
  /* ======================================================= S14 */
  {
    id: "s14", num: 14,
    unidad: "Unidad 5 · Sostener y salir: negocio, números y voz",
    titulo: "Persuasión y comunicación",
    subtitulo: "Ethos, pathos y logos con comunicación verbal y no verbal coherente",
    color: "#d23c7b",
    objetivos: [
      "Presentar la idea de negocio de forma persuasiva, combinando ethos, pathos y logos con una comunicación verbal y no verbal coherente."
    ],
    clave: [
      "Persuadir exige credibilidad, emoción y lógica: ethos, pathos y logos a la vez.",
      "Tu cuerpo y tu voz también hablan: postura abierta, contacto visual y silencios.",
      "Un pitch es el tráiler, no la película: claro, conciso, sin leer las diapositivas.",
      "Decir «no lo sé» con un plan protege tu credibilidad; inventar datos la destruye."
    ],
    secciones: [
      { h: "¿Todo se puede vender?", html: `
        <p>Casos de apertura: la <b>Pet Rock</b> (una piedra vendida como mascota) y la <b>presentación del iPhone</b> de Steve Jobs frente a Moto Q, BlackBerry, Palm Treo y Nokia E62. La diferencia entre una idea sin storytelling y con storytelling es cómo la audiencia la ordena en su cabeza.</p>` },
      { h: "Los principios de persuasión de Aristóteles", html: `
        <p>Aristóteles acuñó logos, ethos y pathos como los tres pilares de la retórica: maneras distintas de convencer a una audiencia.</p>
        <table class="t"><tr><th>Ethos · Credibilidad</th><th>Pathos · Emoción</th><th>Logos · Lógica</th></tr>
        <tr><td>Si demuestras autoridad en el tema, será más fácil persuadir.</td><td>Si conectas con los sentimientos de la audiencia, será más fácil persuadir.</td><td>Si tus argumentos se basan en datos y son lógicos, terminarás por convencer.</td></tr></table>
        <h4>Las cinco dimensiones de la persuasión (Florian Mueck, 2013)</h4>
        <table class="t"><tr><th></th><th>Ethos</th><th>Pathos</th><th>Logos</th></tr>
        <tr><td><b>Contenido</b></td><td>Anécdotas personales (¿por qué yo?), testimonios de clientes, casos de éxito, trayectoria, títulos</td><td>Historias; emociones positivas y negativas (frustración, enojo, amor, respeto)</td><td>Argumentos, beneficios, hechos, cifras, datos, estadísticas, investigación, procesos, características del producto</td></tr>
        <tr><td><b>Expresión</b></td><td>Contacto visual, lenguaje corporal, variedad vocal, aplomo</td><td>Coherencia: cuerpo y voz coherentes con el contenido</td><td>—</td></tr></table>
        <p class="nota">Las 5 dimensiones = ethos-contenido, ethos-expresión, pathos-contenido, pathos-expresión y logos-contenido.</p>` },
      { h: "Las 7 C de la comunicación", html: `
        <p>Siete principios para un mensaje de negocios efectivo (FourWeekMBA): <b>claro, conciso, concreto, correcto, completo, coherente y cortés</b>. Se revisan en orden, <b>empezando por la claridad</b>.</p>` },
      { h: "La voz y el silencio estratégico", html: `
        <p><b>Volumen y ritmo:</b> habla rápido para generar emoción; lento y grave para explicar el impacto del problema. Termina las frases con entonación descendente para proyectar seguridad.</p>
        <p><b>El arma secreta:</b> un silencio de 3 segundos después de revelar una métrica impactante o el costo de inacción. Obliga a la audiencia a internalizar el dato; solo los oradores muy confiados se atreven a sostenerlo.</p>` },
      { h: "El 90% de tu mensaje no está en las diapositivas", html: `
        <ul><li><b>Postura:</b> plantado con firmeza proyecta autoridad; balancearse sobre los pies proyecta nerviosismo.</li>
        <li><b>Desplazamiento:</b> camina con propósito en las transiciones; detente totalmente para entregar un dato crítico.</li>
        <li><b>Contacto visual:</b> mira a un miembro específico del jurado durante un pensamiento completo, luego cambia; no escanees la sala como un radar.</li></ul>
        <h4>Regla 7-38-55 (Albert Mehrabian, <i>Silent Messages</i>, 1971)</h4>
        <p>Al comunicar <b>emociones</b>: lenguaje corporal <b>55%</b>, tono de voz <b>38%</b>, palabras <b>7%</b> → el 93% va sin palabras. <i>Nota: aplica a mensajes sobre sentimientos y actitudes, no a toda la comunicación.</i></p>
        <p><b>Brazos:</b> cruzados = actitud defensiva, de autoprotección o cerrada; manos en la cadera = disposición y control, o señal de agresividad.</p>
        <table class="t"><tr><th>Haz</th><th>Evita</th></tr>
        <tr><td>Mirada abierta · sonrisa · palmas abiertas · buena postura · manos relajadas a los costados · pies separados unos 15–20 cm</td><td>Mirar hacia abajo · encorvarte · sostener una bebida a la altura del pecho · manos detrás de la espalda o en los bolsillos · pies juntos</td></tr></table>` },
      { h: "Errores fatales y el arte de decir “no lo sé”", html: `
        <table class="t"><tr><th>Error</th><th>Qué es</th></tr>
        <tr><td>La prisión del contenido</td><td>Leer las diapositivas. Si lees, tú eres innecesario.</td></tr>
        <tr><td>El pánico al vacío</td><td>Llenar cada silencio con muletillas (ehh, mmm, este) o hablar muy rápido para acabar pronto.</td></tr>
        <tr><td>Saturación cognitiva</td><td>Contar todo. Un pitch es el tráiler, no la película; el objetivo es conseguir la siguiente reunión.</td></tr>
        <tr><td>Memorización robótica</td><td>Aprender el guion palabra por palabra: si olvidas una línea, colapsas. Conoce tus conceptos, no el texto exacto.</td></tr></table>
        <p>Inventar datos o excusas bajo presión destruye la confianza del inversor de forma inmediata y permanente. La transparencia genera credibilidad.</p>
        <div class="formula">“Esa es una excelente pregunta. No tengo el dato exacto de <span>[métrica]</span> en este momento, pero nuestra hipótesis actual es <span>[X]</span>. Lo validaremos en nuestra próxima iteración con usuarios y les enviaré el reporte detallado.”</div>` }
    ],
    flashcards: [
      ["Ethos", "Credibilidad: demostrar autoridad (trayectoria, testimonios, casos de éxito, títulos, “¿por qué yo?”)."],
      ["Pathos", "Emoción: conectar con los sentimientos de la audiencia mediante historias y emociones."],
      ["Logos", "Lógica: argumentos con datos, cifras, hechos, estadísticas y procesos."],
      ["Las 7 C", "Claro, conciso, concreto, correcto, completo, coherente y cortés. Se empieza por la claridad."],
      ["Regla 7-38-55 de Mehrabian", "Al comunicar emociones: 55% lenguaje corporal, 38% tono de voz, 7% palabras. Solo aplica a sentimientos y actitudes."],
      ["El arma secreta de la voz", "Un silencio de 3 segundos tras revelar una métrica impactante o el costo de inacción."],
      ["¿Qué comunican los brazos cruzados?", "Actitud defensiva, de autoprotección o cerrada."],
      ["¿Qué comunican las manos en la cadera?", "Disposición y control, o señal de agresividad."],
      ["Postura abierta: qué hacer", "Mirada abierta, sonrisa, palmas abiertas, buena postura, manos relajadas a los costados, pies separados 15–20 cm."],
      ["Los 4 errores fatales de comunicación", "Prisión del contenido · pánico al vacío · saturación cognitiva · memorización robótica."],
      ["Fórmula para decir “no lo sé”", "Reconocer la pregunta, admitir que no tienes el dato, dar la hipótesis actual y comprometer cuándo/cómo lo validarás."],
      ["Las 5 dimensiones de Mueck", "Ethos (contenido y expresión), pathos (contenido y expresión) y logos (contenido)."]
    ],
    quiz: [
      { q: "Mostrar testimonios de clientes y tu trayectoria apela a…", o: ["Logos", "Pathos", "Ethos", "Kairos"], a: 2, e: "Ethos = credibilidad: testimonios, casos de éxito, trayectoria, títulos." },
      { q: "Contar la frustración de Carlos al perder un contrato apela principalmente a…", o: ["Ethos", "Pathos", "Logos", "Las 7 C"], a: 1, e: "Pathos = emoción: historias y emociones como frustración, enojo, amor o respeto." },
      { q: "Según la regla 7-38-55, al comunicar emociones las palabras pesan…", o: ["55%", "38%", "7%", "93%"], a: 2, e: "55% cuerpo, 38% tono, 7% palabras. Aplica a sentimientos y actitudes, no a toda la comunicación." },
      { q: "¿Cuál es la principal limitación de la regla de Mehrabian?", o: ["Solo aplica en inglés", "Solo aplica a mensajes sobre sentimientos y actitudes", "Solo aplica a pitches de más de 10 minutos", "No tiene limitaciones"], a: 1, e: "La nota de la diapositiva lo aclara explícitamente." },
      { q: "¿Con cuál de las 7 C se empieza la revisión?", o: ["Cortés", "Correcto", "Claro", "Completo"], a: 2, e: "Se revisan en orden, empezando por la claridad." },
      { q: "Un jurado pregunta por un dato que no tienes. ¿Qué haces?", o: ["Das una cifra aproximada inventada", "Cambias de tema", "Reconoces que no tienes el dato, das tu hipótesis actual y te comprometes a validarla y enviar el reporte", "Dices que es confidencial"], a: 2, e: "Decir «no lo sé» con un plan protege la credibilidad; inventar datos la destruye." },
      { q: "Un expositor lee sus diapositivas palabra por palabra. ¿Qué error comete?", o: ["Pánico al vacío", "Prisión del contenido", "Saturación cognitiva", "Memorización robótica"], a: 1, e: "Si lees, tú eres innecesario." },
      { q: "¿Cuál es una conducta recomendada de postura?", o: ["Manos en los bolsillos", "Pies juntos", "Pies separados unos 15–20 cm y manos relajadas a los costados", "Sostener una bebida a la altura del pecho"], a: 2, e: "Las demás opciones están en la lista de “Evita”." },
      { q: "¿Cómo debe ser el contacto visual?", o: ["Escanear la sala como un radar", "Mirar a una persona del jurado durante un pensamiento completo y luego cambiar", "Mirar al techo para concentrarse", "Mirar solo la pantalla"], a: 1, e: "Evita escanear como radar." },
      { q: "“Un pitch es el tráiler, no la película” combate el error de…", o: ["Saturación cognitiva", "Prisión del contenido", "Pánico al vacío", "Brazos cruzados"], a: 0, e: "Intentar contar todo satura; el objetivo es conseguir la siguiente reunión." }
    ]
  },
  /* ======================================================= S15 */
  {
    id: "s15", num: 15,
    unidad: "Unidad 5 · Capstone: simulación de una startup",
    titulo: "CleanStart: dirigir una startup",
    subtitulo: "Precio, equipo, compensación y financiamiento trimestre a trimestre",
    color: "#c99400",
    objetivos: [
      "Tomar decisiones de precio, contratación, compensación y financiamiento en el simulador CleanStart y explicar cómo cada una afecta la caja y el crecimiento.",
      "Dirigir la startup en CleanStart y sustentar con capturas el efecto de cada decisión en la caja y las ventas."
    ],
    clave: [
      "La caja manda: se gana si se llega a flujo de caja positivo antes de quedarse sin dinero.",
      "Las decisiones están conectadas: precio, equipo y sueldos se afectan entre sí.",
      "Los efectos tardan: contratar cuesta hoy, pero vende o mejora el producto trimestres después.",
      "Financiarse tiene costo: el capital de riesgo acelera, pero diluye la propiedad.",
      "Valida antes de escalar: una buena tecnología no basta sin clientes y costos competitivos (Solyndra)."
    ],
    secciones: [
      { h: "Caso Solyndra: US$535M no evitaron la quiebra", html: `
        <p>Startup solar de California. <b>2005, la promesa:</b> paneles con nueva tecnología cuando el silicio estaba caro. <b>2009, el respaldo:</b> garantía federal de US$535M para construir su fábrica. <b>2011, la quiebra:</b> los paneles chinos bajaron de precio y despidió a 1,100 personas.</p>
        <p class="nota">Pregunta retadora: si tuvieras solo US$1M y ningún cliente, ¿en qué gastarías primero para no terminar como Solyndra?</p>` },
      { h: "¿Qué es CleanStart?", html: `
        <p>Simulación web de <b>MIT Sloan</b> (J. Sterman, D. Miller y J. Hsueh) en la que eres fundador y CEO de una startup de tecnología limpia (cleantech). Formato individual, en línea.</p>
        <p><b>Punto de partida:</b> una pequeña empresa nacida en un garaje con ayuda de familia y amigos: <b>5 empleados, US$1M de caja inicial, 0 clientes</b>. El producto parte con un costo de $60K.</p>
        <p><b>El producto:</b> mejora la eficiencia energética de edificios comerciales e industriales con sensores, controles y software que se integran a los sistemas existentes (climatización/HVAC, iluminación, otros).</p>
        <p><b>Objetivo de aprendizaje:</b> vivir los retos de construir una startup tomando decisiones financieras (precios, caja, capital), de recursos humanos (cuántos ingenieros y vendedores, cómo pagarles) y estratégicas (inversionistas vs. mantener la empresa en manos del equipo).</p>
        <p><b>Cada trimestre:</b> 1) decides → 2) avanza el trimestre (el modelo simula clientes, ventas y caja) → 3) revisas el tablero → 4) ajustas.</p>` },
      { h: "Las 4 decisiones", html: `
        <table class="t"><tr><th>Decisión</th><th>Trade-off</th><th>Pregunta guía</th></tr>
        <tr><td><b>1. Precio</b></td><td>Alto: más ingreso por venta, menos clientes dispuestos a probar. Bajo: más clientes y más rápido, menos caja para pagar al equipo.</td><td>¿Qué precio te da clientes sin agotar tu caja?</td></tr>
        <tr><td><b>2. Contratación</b></td><td>Ingenieros: mejoran el producto, pero cuestan antes de que haya ventas. Vendedores: consiguen clientes, pero venden mejor si el producto está listo.</td><td>¿Más ingenieros o más vendedores, y en qué momento?</td></tr>
        <tr><td><b>3. Compensación</b></td><td>Salario (fijo, sale de la caja), acciones (propiedad), opciones (derecho a comprar acciones a precio fijado), participación en utilidades (parte de las ganancias cuando existen).</td><td>¿A quién atraes, quién se queda y cuánta empresa compartes?</td></tr>
        <tr><td><b>4. Financiamiento</b></td><td>Capital de riesgo (VC): dinero de inversionistas, más caja para crecer, propiedad compartida. Bootstrap: crecer con ventas, 100% de los empleados, control total.</td><td>¿Crecer rápido cediendo propiedad o conservar el control?</td></tr></table>
        <p>Para ganar clientes: un producto atractivo y vendedores que trabajen duro. Los clientes son cautelosos y la competencia ya está instalada.</p>` },
      { h: "La meta y los 5 indicadores", html: `
        <div class="formula">Meta: <span>llegar a flujo de caja positivo antes de que se acabe el dinero</span></div>
        <p>Etapas: (1) Arranque: US$1M en caja, sin clientes → (2) Primeros clientes: ventas que reemplazan la caja inicial → (3) Flujo de caja positivo: entra más dinero del que sale → (4) Salida a bolsa (IPO).</p>
        <ol><li><b>Caja y meses de vida:</b> divide la caja entre el gasto trimestral. Si te quedan menos de 3 trimestres, prioriza ventas o financiamiento.</li>
        <li><b>Flujo de caja:</b> ¿entra más dinero del que sale? Es la meta del juego, no las ventas.</li>
        <li><b>Clientes y ventas:</b> cuántos ganas por trimestre y si la cifra crece o se estanca.</li>
        <li><b>Calidad del producto:</b> más ingenieros la mejoran, pero el efecto tarda varios trimestres.</li>
        <li><b>Rotación del equipo:</b> si la gente renuncia pierdes experiencia; revisa sueldo, acciones y reparto de utilidades.</li></ol>` },
      { h: "Seis reglas para decidir mejor", html: `
        <ol><li><b>Calcula tu caja antes de contratar:</b> cada persona nueva es gasto fijo desde el primer trimestre; las ventas llegan después.</li>
        <li><b>Ingenieros primero, vendedores después:</b> vender un producto inmaduro gasta caja sin cerrar clientes.</li>
        <li><b>No compres ventas con descuentos:</b> bajar el precio sube el volumen, pero alarga el camino al flujo positivo.</li>
        <li><b>Combina sueldo y acciones:</b> las acciones cuidan la caja y retienen, pero diluyen tu propiedad.</li>
        <li><b>Busca capital de riesgo con tracción:</b> con clientes negocias mejor; sin ellos cedes más de la empresa.</li>
        <li><b>Cambia una variable a la vez:</b> anota cada decisión y su efecto; los resultados tardan en aparecer.</li></ol>
        <p><b>Prioridad recomendada</b> (Darnihamedani y Yazdifard, 2018): primero asegura liquidez; luego la calidad del producto y el equipo; después, la competencia.</p>` },
      { h: "Conexión con Customer Discovery y evaluación", html: `
        <table class="t"><tr><th>En CleanStart</th><th>En tu proyecto</th></tr>
        <tr><td>Clientes cautelosos</td><td>Entrevistas para entender su dolor</td></tr>
        <tr><td>Precio por trimestre</td><td>Cuánto está dispuesto a pagar tu cliente</td></tr>
        <tr><td>Vendedores contratados</td><td>El canal con el que llegas a tu cliente</td></tr></table>
        <p><b>Entregable:</b> registrar cada trimestre (decisiones y efecto en caja, clientes y equipo) y elaborar un informe con capturas del dashboard en cada trimestre clave.</p>
        <table class="t"><tr><th>Rúbrica (nota sobre 20)</th><th>Logrado</th><th>Pts</th></tr>
        <tr><td>Resultado en el simulador</td><td>Termina con margen neto positivo (6 pts si es negativo pero mejora; 0 si quiebra o no mejora)</td><td>12</td></tr>
        <tr><td>Informe: capturas</td><td>Capturas legibles del dashboard en cada trimestre clave</td><td>3</td></tr>
        <tr><td>Informe: análisis de decisiones</td><td>Explica cada decisión y su efecto en la caja y las ventas</td><td>3</td></tr>
        <tr><td>Informe: aprendizajes</td><td>Dos o más aprendizajes sustentados en sus datos</td><td>2</td></tr></table>
        <p>Preguntas para el debrief: ¿más ingenieros o vendedores y por qué? ¿Qué ofreciste para atraer y retener? ¿VC o bootstrap, y qué cambió? ¿En qué trimestre llegaste a flujo positivo?</p>` }
    ],
    flashcards: [
      ["Meta de CleanStart", "Llegar a flujo de caja positivo antes de quedarte sin fondos."],
      ["Punto de partida en CleanStart", "5 empleados en un garaje, US$1M de caja inicial y 0 clientes."],
      ["Las 4 decisiones trimestrales", "Precio, equipo (contratación), compensación y financiamiento."],
      ["Precio alto vs. bajo", "Alto: más ingreso por venta, menos clientes. Bajo: más clientes y más rápido, menos caja para el equipo."],
      ["Ingenieros vs. vendedores", "Ingenieros mejoran el producto (cuestan antes de vender); vendedores consiguen clientes (venden mejor con producto listo). Regla: ingenieros primero."],
      ["Las 4 formas de compensación", "Salario, acciones, opciones y participación en utilidades."],
      ["VC vs. bootstrap", "VC: más caja para crecer, pero compartes propiedad. Bootstrap: creces con ventas, control total (100% de los empleados)."],
      ["¿Cómo calcular los meses de vida?", "Caja ÷ gasto trimestral. Si quedan menos de 3 trimestres, priorizar ventas o financiamiento."],
      ["Caso Solyndra", "Garantía federal de US$535M (2009); quebró en 2011 cuando los paneles chinos bajaron de precio; 1,100 despidos."],
      ["Orden de prioridades recomendado", "Primero liquidez; luego calidad del producto y equipo; después la competencia."],
      ["Rúbrica del capstone", "12 pts resultado del simulador + 8 pts informe (3 capturas, 3 análisis de decisiones, 2 aprendizajes)."],
      ["¿Por qué cambiar una variable a la vez?", "Porque los efectos tardan en aparecer; así puedes atribuir cada resultado a su decisión."]
    ],
    quiz: [
      { q: "¿Cuál es la meta del juego CleanStart?", o: ["Tener la mayor cantidad de ventas", "Llegar a flujo de caja positivo antes de quedarse sin fondos", "Contratar el equipo más grande", "Salir a bolsa en el primer año"], a: 1, e: "La caja manda; la meta es flujo positivo, no las ventas." },
      { q: "Te quedan 2 trimestres de caja. ¿Qué indica la guía?", o: ["Contratar más ingenieros", "Priorizar ventas o financiamiento", "Bajar el precio a la mitad", "No hacer nada"], a: 1, e: "Si te quedan menos de 3 trimestres de vida, prioriza ventas o financiamiento." },
      { q: "¿Qué regla aplica al inicio, con producto inmaduro?", o: ["Vendedores primero", "Ingenieros primero, vendedores después", "Contratar solo gerentes", "Despedir a todos"], a: 1, e: "Vender un producto inmaduro gasta caja sin cerrar clientes." },
      { q: "¿Cuál es el principal costo del capital de riesgo?", o: ["Intereses bancarios", "Ceder (diluir) parte de la propiedad de la empresa", "Pagar impuestos más altos", "Perder clientes"], a: 1, e: "El VC acelera el crecimiento pero diluye la propiedad; crecer con ventas conserva el control." },
      { q: "¿Por qué no conviene “comprar ventas con descuentos”?", o: ["Porque es ilegal", "Porque bajar el precio sube el volumen, pero alarga el camino al flujo de caja positivo", "Porque los clientes no compran barato", "Porque el simulador lo prohíbe"], a: 1, e: "Regla 3 de las seis reglas." },
      { q: "Pagar con acciones en lugar de solo salario…", o: ["Cuida la caja y retiene talento, pero diluye tu propiedad", "Aumenta el gasto de caja", "No tiene efecto en la retención", "Elimina la rotación"], a: 0, e: "Regla 4: combina sueldo y acciones." },
      { q: "¿Cuándo conviene buscar capital de riesgo?", o: ["El primer día, sin clientes", "Con tracción: con clientes negocias mejor", "Nunca", "Solo después de la IPO"], a: 1, e: "Sin clientes cedes más de la empresa." },
      { q: "En la rúbrica, ¿cuántos puntos vale el resultado en el simulador?", o: ["8", "10", "12", "20"], a: 2, e: "12 puntos por el resultado y 8 por el informe con capturas." },
      { q: "¿Qué lección central deja Solyndra?", o: ["La energía solar no funciona", "Una buena tecnología no basta sin clientes y costos competitivos: valida antes de escalar", "El gobierno no debe invertir", "Hay que fabricar en China"], a: 1, e: "Tenía US$535M de respaldo y quebró cuando cayeron los precios de la competencia." },
      { q: "En la conexión con Customer Discovery, “vendedores contratados” equivale en tu proyecto a…", o: ["Cuánto paga tu cliente", "El canal con el que llegas a tu cliente", "Las entrevistas de dolor", "Tu equipo fundador"], a: 1, e: "Clientes cautelosos ↔ entrevistas; precio ↔ disposición de pago; vendedores ↔ canal." }
    ]
  }
  ]
};
