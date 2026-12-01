// =============================================================================
// BANCO PEDAGÓGICO DE DATOS · LENGUA CASTELLANA 4.º PRIMARIA · TEMA 3 (v2.0)
// Proyecto CLAVES / Construyendo Mundos (Grazalema - Santillana)
// "Los Prefijos, Palabras Llanas, Demostrativos, Obras Narrativas y el Anuncio"
// Entrenador Personal de Olivia · 100% Original y Fiel al Control Escolar
// =============================================================================

const LENGUA_DATA = {
  meta: {
    title: "Lengua Castellana 4.º Primaria · Tema 3",
    unit: "Tema 3: Prefijos, Llanas, Demostrativos, Narración y Publicidad",
    subject: "Lengua Castellana",
    student: "Olivia",
    grade: "4.º Educación Primaria",
    schoolProject: "Proyecto CLAVES · Construyendo Mundos (Santillana)",
    version: "2.0.0"
  },

  // ===========================================================================
  // 5 MISIONES DIDÁCTICAS TEMÁTICAS (25 RETOS VARIADOS Y ACTIVOS)
  // Mezcla: multiple_choice, input (con pista), tap_words, accent_text, classify_row
  // ===========================================================================
  missions: [
    {
      id: 1,
      title: "Misión 1: Detectives del Prefijo (des-, in-, sub-, re-, pre-)",
      icon: "🔍",
      badge: "Insignia de la Derivación",
      description: "Descubre qué es un prefijo, qué significado aporta cada uno y domina la regla de 'im-' ante p y b.",
      questions: [
        {
          id: "m1_1",
          type: "multiple_choice",
          question: "¿Qué es exactamente un prefijo en lengua castellana?",
          options: [
            "Una letra que se coloca al final de una palabra para formar el plural.",
            "Una partícula que se añade DELANTE de una palabra raíz para crear una palabra nueva con distinto significado.",
            "El nombre de la persona que narra un cuento o una novela.",
            "Una tilde especial que solo llevan las palabras llanas."
          ],
          correct: 1,
          explanation: "¡Exacto! Los prefijos van siempre DELANTE de una palabra primitiva (raíz) para formar palabras derivadas: hacer → DEShacer, marino → SUBmarino."
        },
        {
          id: "m1_2",
          type: "classify_row",
          question: "Relaciona cada prefijo con el significado que aporta a la palabra raíz:",
          quickOptions: ["Negación / contrario", "Debajo de", "Volver a hacer", "Antes de"],
          items: [
            { name: "Prefijo des- (desmontar, despeinado)", placeholder: "Elige significado...", accepted: ["negacion / contrario", "negación / contrario", "negacion", "contrario"] },
            { name: "Prefijo sub- (submarino, subsuelo)", placeholder: "Elige significado...", accepted: ["debajo de", "debajo"] },
            { name: "Prefijo re- (releer, recargar)", placeholder: "Elige significado...", accepted: ["volver a hacer", "repeticion", "repetir"] },
            { name: "Prefijo pre- (preestreno, prehistoria)", placeholder: "Elige significado...", accepted: ["antes de", "anterioridad"] }
          ],
          explanation: "¡Dominado! des- indica negación o acción contraria; sub-, debajo de; re-, repetición; y pre-, anterioridad (antes de)."
        },
        {
          id: "m1_3",
          type: "input",
          question: "Olivia quiere escribir el antónimo (contrario) de la palabra «posible» usando el prefijo de negación adecuado. Escribe la palabra resultante:",
          placeholder: "Escribe la palabra...",
          accepted: ["imposible"],
          hint: "Recuerda la regla ortográfica de oro: delante de 'p' y de 'b', el prefijo in- se convierte en im-.",
          explanation: "¡Regla de oro! Delante de 'p' y 'b' se escribe siempre 'm': posible → IMposible, borrable → IMborrable."
        },
        {
          id: "m1_4",
          type: "input",
          question: "Lucas y Mateo ven una película en un pase especial ANTES de su estreno oficial en cines. ¿Cómo se llama ese pase con el prefijo «pre-»?",
          placeholder: "Escribe la palabra...",
          accepted: ["preestreno", "el preestreno"],
          hint: "Une el prefijo 'pre-' (antes de) + la palabra raíz 'estreno' (conservando las dos 'e').",
          explanation: "¡Perfecto! pre- + estreno = preestreno (con doble 'e'). Igual ocurre con prehistoria o precalentar."
        },
        {
          id: "m1_5",
          type: "multiple_choice",
          question: "En el campamento excavan una galería por debajo del suelo del jardín. ¿Qué palabra con prefijo nombra esa zona?",
          options: [
            "Resuelo",
            "Dessuelo",
            "Subsuelo",
            "Presuelo"
          ],
          correct: 2,
          explanation: "¡Muy bien! «Sub-» significa debajo de, así que debajo del suelo está el subsuelo."
        }
      ]
    },

    {
      id: 2,
      title: "Misión 2: El Cazador de Trampas y Variantes (in-/im-/i-)",
      icon: "🕵️‍♀️",
      badge: "Insignia Cazatrampas",
      description: "¡Ojo con las palabras tramposas! Aprende a distinguir prefijos auténticos de palabras cuya raíz empieza igual.",
      questions: [
        {
          id: "m2_1",
          type: "tap_words",
          question: "Toca ÚNICAMENTE las 4 palabras que tienen un PREFIJO REAL (cuidado: hay 4 palabras trampa sin prefijo):",
          words: [
            { word: "despeinado", isTarget: true },
            { word: "delgado", isTarget: false },
            { word: "submarino", isTarget: true },
            { word: "deseo", isTarget: false },
            { word: "premio", isTarget: false },
            { word: "reorganizar", isTarget: true },
            { word: "reloj", isTarget: false },
            { word: "prehistoria", isTarget: true }
          ],
          explanation: "Tienen prefijo real: des-peinado, sub-marino, re-organizar y pre-historia. Son trampas (raíces completas): delgado, deseo, premio y reloj."
        },
        {
          id: "m2_2",
          type: "multiple_choice",
          question: "¿Cuál es la prueba definitiva para saber si una palabra como «recuerdo» o «regalo» tiene prefijo?",
          options: [
            "Contar si tiene más de tres sílabas.",
            "Quitar las letras iniciales: si lo que queda NO forma una palabra real relacionada (no existe 'galo' ni volver a 'cuerdo'), NO tiene prefijo.",
            "Comprobar si empieza por consonante r.",
            "Ver si lleva tilde en la última sílaba."
          ],
          correct: 1,
          explanation: "¡Esa es la clave de detective! En «reorganizar» sí queda «organizar». En «regalo» o «reloj», si quitas 're-' no queda una palabra base con ese significado."
        },
        {
          id: "m2_3",
          type: "input",
          question: "Valentina escribe el antónimo de «borrable» (rotuladores cuya tinta no se puede borrar). ¿Cómo se escribe con prefijo?",
          placeholder: "Escribe la palabra...",
          accepted: ["imborrable"],
          hint: "El prefijo de negación in- va delante de 'b', así que cambia a 'im-'.",
          explanation: "¡Excelente! Ante 'b' se escribe 'm': imborrable (im- + borrable)."
        },
        {
          id: "m2_4",
          type: "input",
          question: "Ahora escribe el contrario con prefijo de la palabra «responsable» (¡cuidado con la erre doble!):",
          placeholder: "Escribe la palabra...",
          accepted: ["irresponsable"],
          hint: "Delante de 'r', el prefijo in- se convierte en 'i-' y se escribe con 'rr' porque suena fuerte entre vocales.",
          explanation: "¡De 10! Ante 'r', in- pasa a i- y la r se duplica: i- + responsable = irresponsable (como irreal o irrepetible)."
        },
        {
          id: "m2_5",
          type: "multiple_choice",
          question: "En la serie «precio», «prenda», «precalentar» y «premio», ¿cuál es la ÚNICA palabra derivada con prefijo?",
          options: [
            "Precalentar (pre- + calentar)",
            "Precio",
            "Prenda",
            "Premio"
          ],
          correct: 0,
          explanation: "¡Genial! Precalentar significa calentar antes (pre- + calentar). En precio, prenda y premio, 'pre' forma parte de su raíz."
        }
      ]
    },

    {
      id: 3,
      title: "Misión 3: El Guardián de las Palabras Llanas",
      icon: "⚖️",
      badge: "Insignia de la Sílaba Llana",
      description: "Domina la penúltima sílaba, la regla V-N-S invertida, las tildes en textos y la trampa de 'examen'.",
      questions: [
        {
          id: "m3_1",
          type: "multiple_choice",
          question: "¿Cuál es la regla oficial de acentuación de las palabras LLANAS (sílaba tónica en la penúltima)?",
          options: [
            "Llevan tilde cuando terminan en vocal, en -n o en -s.",
            "Llevan tilde cuando terminan en una consonante DISTINTA de -n o -s (o en dos consonantes juntas).",
            "Llevan tilde absolutamente todas las palabras llanas.",
            "Solo llevan tilde si tienen dos sílabas."
          ],
          correct: 1,
          explanation: "¡La regla invertida! Al revés que las agudas: las llanas llevan tilde si terminan en consonante que NO sea -n ni -s (como árbol, lápiz, césped, líder)."
        },
        {
          id: "m3_2",
          type: "accent_grid",
          question: "Toca las 4 palabras llanas que DEBEN LLEVAR TILDE para ponérsela (deja sin tocar las que NO llevan tilde):",
          words: [
            { base: "arbol", accented: "árbol", needsTilde: true },
            { base: "examen", accented: "examen", needsTilde: false },
            { base: "lapiz", accented: "lápiz", needsTilde: true },
            { base: "ventana", accented: "ventana", needsTilde: false },
            { base: "cesped", accented: "césped", needsTilde: true },
            { base: "joven", accented: "joven", needsTilde: false },
            { base: "dificil", accented: "difícil", needsTilde: true },
            { base: "origen", accented: "origen", needsTilde: false }
          ],
          explanation: "Llevan tilde árbol (-l), lápiz (-z), césped (-d) y difícil (-l). NO llevan tilde ventana (vocal) ni las trampas en -n: examen, joven y origen."
        },
        {
          id: "m3_3",
          type: "accent_text",
          question: "Toca las 3 palabras del texto a las que les FALTA la tilde (¡no toques la palabra trampa!):",
          template: "El juez resolvió aquel caso tan {dificil|difícil} sin hacer ningún {examen|examen} largo. Su trato {habil|hábil} y su {caracter|carácter} justo convencieron a todos.",
          explanation: "Llevan tilde «difícil» (-l), «hábil» (-l) y «carácter» (-r). «Examen» es llana terminada en -n y NO lleva tilde."
        },
        {
          id: "m3_4",
          type: "input",
          question: "Completa la justificación de examen: «La palabra CÉSPED lleva tilde porque es una palabra llana que termina en la consonante ____ (distinta de -n y -s)».",
          placeholder: "Escribe la letra final...",
          accepted: ["d", "-d", "letra d", "consonante d"],
          hint: "Fíjate en la última letra de céspeD.",
          explanation: "¡Impecable! Césped es llana (CÉS-ped) y termina en consonante -d, que es distinta de -n y -s."
        },
        {
          id: "m3_5",
          type: "multiple_choice",
          question: "¡ALERTA TRAMPA DE EXAMEN! ¿Por qué «examen», «origen» y «volumen» NO llevan tilde en singular, pero SÍ la llevan en plural (exámenes, orígenes, volúmenes)?",
          options: [
            "Porque en singular son palabras agudas y en plural son llanas.",
            "Porque en singular son llanas terminadas en -n (no llevan tilde), pero al añadir '-es' pasan a ser esdrújulas (y todas las esdrújulas llevan tilde).",
            "Porque las palabras en plural siempre llevan tilde.",
            "En realidad «exámen» y «orígen» también llevan tilde en singular."
          ],
          correct: 1,
          explanation: "¡Respuesta de matrícula! Ex-A-men (llana en -n → sin tilde); ex-Á-me-nes (esdrújula → siempre con tilde)."
        }
      ]
    },

    {
      id: 4,
      title: "Misión 4: Exploradores de los Demostrativos",
      icon: "🧭",
      badge: "Insignia del Demostrativo",
      description: "Domina las distancias (cercanía, distancia media, lejanía), concordancia y formas neutras.",
      questions: [
        {
          id: "m4_1",
          type: "multiple_choice",
          question: "¿Qué indican los demostrativos cuando acompañan o sustituyen a un sustantivo?",
          options: [
            "El color y el tamaño exacto de un objeto.",
            "La distancia en el espacio o en el tiempo respecto a la persona que habla.",
            "Si el verbo está en pasado o en futuro.",
            "Si la palabra es un cuento o una fábula."
          ],
          correct: 1,
          explanation: "¡Exacto! Los demostrativos sitúan los seres u objetos cerca del hablante (este), a distancia media (ese) o lejos (aquel)."
        },
        {
          id: "m4_2",
          type: "classify_row",
          question: "Clasifica cada demostrativo según la distancia que expresa:",
          quickOptions: ["Cercanía", "Distancia media", "Lejanía"],
          items: [
            { name: "«Estas» mochilas que tengo aquí", placeholder: "Distancia...", accepted: ["cercania", "cercanía"] },
            { name: "«Ese» cuaderno que está ahí contigo", placeholder: "Distancia...", accepted: ["distancia media", "media"] },
            { name: "«Aquel» pico nevado en el horizonte", placeholder: "Distancia...", accepted: ["lejania", "lejanía"] },
            { name: "«Esos» rotuladores de tu estuche", placeholder: "Distancia...", accepted: ["distancia media", "media"] }
          ],
          explanation: "este/esta/estos/estas = Cercanía; ese/esa/esos/esas = Distancia media; aquel/aquella/aquellos/aquellas = Lejanía."
        },
        {
          id: "m4_3",
          type: "input",
          question: "Escribe el demostrativo que corresponde a este análisis morfológico: «Femenino, plural, expresa lejanía».",
          placeholder: "Escribe el demostrativo...",
          accepted: ["aquellas"],
          hint: "Las formas de lejanía empiezan por 'aquel...'. Ponlo en femenino y en plural.",
          explanation: "¡Perfecto! Lejanía → aquel / aquella / aquellos / aquellas. En femenino plural es «aquellas»."
        },
        {
          id: "m4_4",
          type: "input",
          question: "Escribe el demostrativo que corresponde a: «Masculino, singular, expresa distancia media».",
          placeholder: "Escribe el demostrativo...",
          accepted: ["ese"],
          hint: "Las formas de distancia media son ese, esa, esos, esas.",
          explanation: "¡Muy bien! Distancia media en masculino singular es «ese» (por ejemplo: ese árbol de ahí)."
        },
        {
          id: "m4_5",
          type: "multiple_choice",
          question: "¿Qué particularidad tienen los demostrativos neutros «esto», «eso» y «aquello»?",
          options: [
            "Siempre acompañan a sustantivos en plural.",
            "Llevan tilde obligatoria cuando van al final de la frase.",
            "Siempre funcionan como pronombres (nunca acompañan a un sustantivo) y jamás llevan tilde.",
            "Solo indican cercanía."
          ],
          correct: 2,
          explanation: "¡Exacto! «Esto», «eso» y «aquello» señalan hechos o cosas sin nombrarlas (¿Qué es esto?), son neutros y nunca llevan tilde."
        }
      ]
    },

    {
      id: 5,
      title: "Misión 5: Obras Narrativas y el Gran Anuncio",
      icon: "📖",
      badge: "Insignia de la Creatividad",
      description: "Distingue cuento, novela, fábula y leyenda, y construye anuncios publicitarios completos.",
      questions: [
        {
          id: "m5_1",
          type: "classify_row",
          question: "Identifica qué clase de obra narrativa corresponde a cada descripción:",
          quickOptions: ["Cuento", "Novela", "Fábula", "Leyenda"],
          items: [
            { name: "Relato breve en prosa con pocos personajes y trama sencilla", placeholder: "Tipo de obra...", accepted: ["cuento", "el cuento"] },
            { name: "Narración extensa y compleja dividida en capítulos", placeholder: "Tipo de obra...", accepted: ["novela", "la novela"] },
            { name: "Historia breve de animales humanizados con moraleja final", placeholder: "Tipo de obra...", accepted: ["fabula", "fábula", "la fabula", "la fábula"] },
            { name: "Relato tradicional sobre un lugar real con elementos mágicos", placeholder: "Tipo de obra...", accepted: ["leyenda", "la leyenda"] }
          ],
          explanation: "¡Excelente! Las 4 clases principales de obras narrativas en 4.º son: cuento, novela, fábula y leyenda."
        },
        {
          id: "m5_2",
          type: "multiple_choice",
          question: "En una obra narrativa, ¿qué tres partes forman el orden clásico del argumento?",
          options: [
            "Titular, características y eslogan.",
            "Planteamiento (presentación), nudo (el conflicto o problema) y desenlace (cómo se resuelve).",
            "Prefijo, palabra raíz y sufijo.",
            "Saludo, motivo y despedida."
          ],
          correct: 1,
          explanation: "¡Muy bien! Toda narración se organiza en planteamiento (inicio), nudo (desarrollo del problema) y desenlace (final)."
        },
        {
          id: "m5_3",
          type: "tap_words",
          question: "Toca los 4 elementos IMPRESCINDIBLES que debe llevar un anuncio publicitario (evita los 2 intrusos):",
          words: [
            { word: "Titular llamativo", isTarget: true },
            { word: "Índice de capítulos", isTarget: false },
            { word: "Ilustración o imagen", isTarget: true },
            { word: "Características y ventajas", isTarget: true },
            { word: "Eslogan pegadizo", isTarget: true },
            { word: "Moraleja final", isTarget: false }
          ],
          explanation: "Un anuncio necesita titular/nombre, imagen atrayente, características del producto y eslogan breve para convencer."
        },
        {
          id: "m5_4",
          type: "input",
          question: "¿Cómo se llama la frase breve, pegadiza e ingeniosa de un anuncio que resume su idea principal y anima a comprarlo?",
          placeholder: "Escribe el nombre...",
          accepted: ["eslogan", "el eslogan"],
          hint: "Empieza por 'es-' y suena parecido a 'lema'.",
          explanation: "¡Correcto! El eslogan es el lema memorable que resume la ventaja del producto (ej.: «¡Ilumina tus aventuras bajo el agua!»)."
        },
        {
          id: "m5_5",
          type: "multiple_choice",
          question: "Olivia anuncia unos patines con luces solares. ¿Cuál de estas frases funciona como un verdadero ESLOGAN publicitario?",
          options: [
            "«Fabricados en plástico con cuatro ruedas de goma negra y dos cordones».",
            "«¡Patines Rayo-Sol: rueda de día, brilla de noche!»",
            "«Precio de venta al público: treinta euros en caja».",
            "«Instrucciones: abrochar bien antes de ponerse de pie»."
          ],
          correct: 1,
          explanation: "¡Genial! «¡Patines Rayo-Sol: rueda de día, brilla de noche!» es breve, tiene ritmo y despierta ilusión."
        }
      ]
    }
  ],

  // ===========================================================================
  // SIMULADOR DE EXAMEN (PRUEBA A Y PRUEBA B — FIEL AL CONTROL SANTILLANA)
  // Sin pistas chivatas y alternando producción escrita, tildes en párrafo,
  // clasificación, huecos y test competencial.
  // ===========================================================================
  exams: {
    testA: {
      id: "testA",
      title: "Prueba A: Caso Competencial («La Brújula Submarina del Valle»)",
      description: "Lee la historia de la comadreja Gala y el erizo Simón ante el castor Tomás. Incluye caza de prefijos, corrección de tildes en texto, demostrativos, obras narrativas y creación de anuncio.",
      context: `La brújula submarina de la comadreja Gala
Un día de otoño, el erizo Simón y la comadreja Gala acudieron a la orilla del gran río a ver al sabio castor Tomás, que, como todo el valle sabe, es el juez justo de los animales. Al parecer, Gala le había vendido a Simón una brújula submarina para descubrir monedas antiguas que había inventado ella misma. El pobre erizo llevaba varios días sumergiendo aquel aparato por la corriente sin encontrar nada más que fango y guijarros.
–Quiero que Gala me devuelva mis bellotas doradas porque este invento es inservible –dijo Simón muy desconfiado al castor.
–¡Ni hablar! –respondió la comadreja Gala–. Si no funciona es porque Simón es impaciente y no sabe orientarla. ¡A veces pasan esas cosas!
El castor Tomás se quedó pensativo durante un buen rato bajo un sauce frondoso. Después sentenció:
–Bien. Creo que Simón tiene razón: Gala debe reintegrar las bellotas porque esa brújula no parece servir para hallar tesoros. Ahora bien, si Gala demuestra que su brújula funciona y encuentra algún objeto valioso en este río, Simón volverá a comprar el invento y se quedará con el hallazgo.
Y por más que la comadreja protestó y protestó, no tuvo más remedio que devolver el dinero al erizo. Y, según cuentan en el bosque, nunca volvió a intentar engañar a ningún vecino de aquel valle ni de ningún otro.`,
      questions: [
        {
          id: "ta_1",
          type: "multiple_choice",
          question: "Según la lectura, ¿qué problema tenía el erizo Simón con la comadreja Gala y a quién acudieron?",
          options: [
            "Discutían por una carrera de botes y acudieron al águila real.",
            "Simón había comprado a Gala una brújula submarina que no funcionaba y acudieron al sabio castor Tomás, juez de los animales, para que Gala le devolviera sus bellotas.",
            "Gala había perdido su brújula en el río y acusaba a Simón de esconderla.",
            "Querían que Tomás les regalara una brújula nueva de madera."
          ],
          correct: 1,
          explanation: "¡Exacto! Simón reclamaba la devolución de sus bellotas porque la brújula submarina no servía para encontrar tesoros, y acudieron al castor Tomás como mediador."
        },
        {
          id: "ta_2",
          type: "multiple_choice",
          question: "¿A quién dio la razón el castor Tomás y por qué crees que puso la condición de demostrar si funcionaba?",
          options: [
            "Dio la razón a Gala para que vendiera más brújulas en el bosque.",
            "No dio la razón a ninguno y lanzó la brújula al fondo del río.",
            "Dio la razón a Simón, obligando a Gala a devolver las bellotas, y puso esa condición justa por si el invento funcionaba de verdad en manos de su inventora.",
            "Obligó a Simón a pagar el doble de bellotas."
          ],
          correct: 2,
          explanation: "¡Muy bien razonado! Tomás fue justo e imparcial: devolvió el dinero al comprador engañado, pero dio oportunidad a Gala de probar si su invento era real."
        },
        {
          id: "ta_3",
          type: "tap_words",
          question: "En la historia aparecen palabras reales con prefijo mezcladas con palabras raíz sin prefijo. Toca ÚNICAMENTE las 4 palabras que SÍ tienen prefijo:",
          words: [
            { word: "submarina", isTarget: true },
            { word: "delgado", isTarget: false },
            { word: "inservible", isTarget: true },
            { word: "deseo", isTarget: false },
            { word: "desconfiado", isTarget: true },
            { word: "premio", isTarget: false },
            { word: "impaciente", isTarget: true },
            { word: "reloj", isTarget: false }
          ],
          explanation: "Tienen prefijo real: sub-marina, in-servible, des-confiado e im-paciente. «Delgado», «deseo», «premio» y «reloj» NO tienen prefijo."
        },
        {
          id: "ta_4",
          type: "accent_text",
          question: "Corrige esta crónica sobre el juicio tocando SOLO las 4 palabras llanas a las que les FALTA la tilde (¡cuidado con las trampas que terminan en -n!):",
          template: "Para resolver un caso tan {dificil|difícil} sin hacer un {examen|examen} largo, al castor le resultó muy {util|útil} su {caracter|carácter} reflexivo y el {origen|origen} de las pistas. ¡Es una suerte contar con un juez tan {habil|hábil}!",
          explanation: "Llevan tilde «difícil» (-l), «útil» (-l), «carácter» (-r) y «hábil» (-l). «Examen» y «origen» son llanas en -n y NO llevan tilde."
        },
        {
          id: "ta_5",
          type: "fill_blanks",
          question: "Explica cuándo llevan tilde las palabras llanas completando la regla oficial:",
          template: "Las palabras llanas tienen la sílaba tónica en el {0} lugar (empezando por el final) y llevan tilde cuando terminan en una {1} que no sea ni {2} ni {3}.",
          blanks: [
            { placeholder: "posición...", accepted: ["penúltimo", "penultimo", "segundo"] },
            { placeholder: "tipo de letra...", accepted: ["consonante"] },
            { placeholder: "letra 1...", accepted: ["n", "-n", "la n"] },
            { placeholder: "letra 2...", accepted: ["s", "-s", "la s"] }
          ],
          wordBank: ["penúltimo", "último", "consonante", "vocal", "n", "s", "l"],
          explanation: "Las palabras llanas llevan la fuerza en el penúltimo lugar y se acentúan cuando terminan en consonante distinta de -n y -s."
        },
        {
          id: "ta_6",
          type: "text_input",
          question: "Localizamos dos demostrativos en las primeras líneas del cuento: «aquel aparato» y «este invento». Analiza el género, número y distancia de cada uno:",
          inputs: [
            { label: "«aquel» — Género", placeholder: "Masculino / Femenino", accepted: ["masculino"], quickOptions: ["Masculino", "Femenino"] },
            { label: "«aquel» — Número", placeholder: "Singular / Plural", accepted: ["singular"], quickOptions: ["Singular", "Plural"] },
            { label: "«aquel» — Distancia", placeholder: "Cercanía / Distancia media / Lejanía", accepted: ["lejanía", "lejania", "lejos"], quickOptions: ["Cercanía", "Distancia media", "Lejanía"] },
            { label: "«este» — Género", placeholder: "Masculino / Femenino", accepted: ["masculino"], quickOptions: ["Masculino", "Femenino"] },
            { label: "«este» — Número", placeholder: "Singular / Plural", accepted: ["singular"], quickOptions: ["Singular", "Plural"] },
            { label: "«este» — Distancia", placeholder: "Cercanía / Distancia media / Lejanía", accepted: ["cercanía", "cercania", "cerca"], quickOptions: ["Cercanía", "Distancia media", "Lejanía"] }
          ],
          explanation: "«Aquel»: demostrativo, masculino, singular, expresa lejanía. «Este»: demostrativo, masculino, singular, expresa cercanía."
        },
        {
          id: "ta_7",
          type: "classify_inputs",
          question: "Clasifica estos cuatro demostrativos según la distancia que expresan:",
          quickOptions: ["Cercanía", "Distancia media", "Lejanía"],
          items: [
            { name: "«esta» moneda", placeholder: "distancia...", accepted: ["cercanía", "cercania"] },
            { name: "«esa» brújula", placeholder: "distancia...", accepted: ["distancia media", "media"] },
            { name: "«aquellas» piedras", placeholder: "distancia...", accepted: ["lejanía", "lejania"] },
            { name: "«esos» guijarros", placeholder: "distancia...", accepted: ["distancia media", "media"] }
          ],
          explanation: "esta = cercanía; esa y esos = distancia media; aquellas = lejanía."
        },
        {
          id: "ta_8",
          type: "multiple_choice",
          question: "¿Qué aprendió la comadreja Gala al final y qué clase de obra narrativa es este texto?",
          options: [
            "Aprendió que no debía volver a engañar a nadie; es un cuento / fábula (narración breve protagonizada por animales con moraleja).",
            "Aprendió a fabricar brújulas más grandes; es un poema lírico en verso.",
            "Aprendió a bucear; es una obra teatral dialogada sin narrador.",
            "Aprendió a contar bellotas; es una noticia de periódico."
          ],
          correct: 0,
          explanation: "¡Perfecto! La enseñanza moral es la honestidad, y el texto es una narración literaria breve con animales humanizados (fábula / cuento)."
        },
        {
          id: "ta_9",
          type: "unique_list_input",
          question: "Escribe 3 tipos distintos de obras narrativas que conoces (en cualquier orden):",
          count: 3,
          placeholder: "Ej. cuento, novela...",
          acceptedPool: ["cuento", "el cuento", "cuentos", "novela", "la novela", "novelas", "leyenda", "la leyenda", "leyendas", "fabula", "fábula", "la fabula", "la fábula", "fabulas", "fábulas"],
          explanation: "Los cuatro tipos principales de obras narrativas en 4.º son: el cuento, la novela, la fábula y la leyenda."
        },
        {
          id: "ta_10",
          type: "ad_complete",
          question: "Ahora que la brújula sí funciona de verdad, completa el ANUNCIO para venderla: explica sus características y añade un eslogan llamativo para animar a comprarla.",
          adTitle: "🧭 BRÚJULA SUBMARINA EXPLORADORA 🧭",
          adSubtitle: "De venta en el Valle del Gran Río",
          featuresLabel: "1. Características y ventajas de la brújula:",
          featuresPlaceholder: "Ej: Sumergible hasta 20 metros, aguja imantada brillante y carcasa resistente al agua...",
          sloganLabel: "2. Frase breve o eslogan para animar a comprarla:",
          sloganPlaceholder: "Ej: ¡Encuentra todos los tesoros ocultos bajo el río!",
          modelAnswer: "Características: Aguja magnética fluorescente, resistente al agua profunda y detector de metales antiguos. Eslogan: «¡Brújula Exploradora: sigue su aguja y descubre el tesoro!»",
          explanation: "Un buen anuncio describe con claridad las cualidades útiles del objeto y cierra con un eslogan corto y entusiasta que invite a comprarlo."
        }
      ]
    },

    testB: {
      id: "testB",
      title: "Prueba B: Control de Saberes Básicos y Preguntas Trampa",
      description: "Formato clásico de examen escrito: inventar palabras con prefijos, cuadrícula de 12 palabras llanas con trampa, demostrar morfología sin ayudas y clasificar géneros.",
      context: "En esta prueba debes escribir tus propias palabras con prefijos, decidir cuáles de las 12 palabras llanas llevan tilde y escribir los demostrativos exactos a partir de su análisis.",
      questions: [
        {
          id: "tb_1",
          type: "prefix_produce",
          question: "Escribe DOS palabras reales distintas con cada prefijo (¡cuidado con escribir palabras trampa como 'deseo' o 'reloj' ni repetir palabras!):",
          groups: [
            {
              prefix: "sub",
              label: "Prefijo sub-",
              knownWords: ["submarino", "subsuelo", "subcampeon", "subcampeona", "subdirector", "subdirectora", "subrayar", "subacuatico", "suburbio", "subjefe", "suboficial", "subtitulo", "subtitular", "subconsciente", "subterraneo", "subdelegado", "subespecie", "subgrupo", "subconjunto", "subdividir", "subdivision", "subestimar", "subir?NO"],
              traps: ["subir", "subito", "subdito", "subida", "subasta"],
              validRoots: ["marino", "marina", "suelo", "campeon", "campeona", "director", "directora", "rayar", "acuatico", "acuatica", "jefe", "jefa", "oficial", "titulo", "titular", "terraneo", "delegado", "especie", "grupo", "conjunto", "dividir", "division", "estimar", "desarrollado", "contratar", "empleo", "alterno"]
            },
            {
              prefix: "des",
              label: "Prefijo des-",
              knownWords: ["despeinado", "despeinada", "deshacer", "desmontar", "descoser", "desconfiar", "desconfianza", "desabrochar", "desabotonar", "desenchufar", "desordenar", "desorden", "desobedecer", "desaparecer", "desatar", "desayunar?NO", "descansar", "descalzar", "descalzo", "descolgar", "desconectar", "desconocer", "desconocido", "descubrir", "desesperar", "deshacer", "deshojar", "desinflar", "desligar", "deslucir", "desmayar?NO", "desmentir", "desnudar", "desocupar", "desorientar", "despistar", "desplegar", "despreciar", "despreocupado", "destapar", "destejer", "destornillar", "desunir", "desvestir", "desviar"],
              traps: ["deseo", "desear", "destino", "despacho", "desierto", "desastre", "desayuno", "desayunar", "desmayo", "desmayar", "despacio", "despues"],
              validRoots: ["peinado", "peinada", "peinar", "hacer", "montar", "coser", "confiar", "confianza", "abrochar", "abotonar", "enchufar", "ordenar", "orden", "obedecer", "aparecer", "atar", "calzar", "colgar", "conectar", "conocer", "conocido", "inflar", "tapar", "tejer", "tornillar", "unir", "vestir", "cargar", "armar", "pintar", "bloquear", "cuidado", "animar"]
            },
            {
              prefix: "re",
              label: "Prefijo re-",
              knownWords: ["reorganizar", "recargar", "releer", "rehacer", "rellenar", "renacer", "recolocar", "recoger", "remirar", "rebuscar", "reconstruir", "recortar", "recontar", "redoblar", "reeducar", "reemplazar", "reencontrar", "reestrenar", "refrescar", "regresar", "reimprimir", "reincorporar", "reintentar", "rejuvenecer", "remodelar", "renovar", "reordenar", "repasar", "repensar", "repintar", "reponer", "reproducir", "revisar", "revivir", "reabrir"],
              traps: ["reloj", "regalo", "recuerdo", "red", "reina", "reino", "remedio", "remo", "renta", "repisa", "rescate", "resto", "reto", "rey", "receta", "regla", "reja"],
              validRoots: ["organizar", "cargar", "leer", "hacer", "llenar", "nacer", "colocar", "coger", "mirar", "buscar", "construir", "cortar", "contar", "doblar", "educar", "encontrar", "estrenar", "imprimir", "intentar", "modelar", "ordenar", "pasar", "pensar", "pintar", "poner", "abrir", "vivir", "visar", "escribir", "enviar", "calcular", "aparecer", "animar"]
            }
          ],
          explanation: "Ejemplos válidos: sub- (submarino, subsuelo, subcampeón), des- (despeinado, deshacer, desmontar), re- (reorganizar, recargar, releer). Evita trampas como deseo o reloj."
        },
        {
          id: "tb_2",
          type: "text_input",
          question: "Escribe el antónimo de cada palabra añadiendo el prefijo de negación correcto (in-, im- o i-):",
          inputs: [
            { label: "Contrario de «posible»", placeholder: "Escribe la palabra...", accepted: ["imposible"] },
            { label: "Contrario de «borrable»", placeholder: "Escribe la palabra...", accepted: ["imborrable"] },
            { label: "Contrario de «legal»", placeholder: "Escribe la palabra...", accepted: ["ilegal"] },
            { label: "Contrario de «responsable»", placeholder: "Escribe la palabra...", accepted: ["irresponsable"] }
          ],
          explanation: "Ante 'p' y 'b' se usa im- (imposible, imborrable); ante 'l' y 'r' se usa i- (ilegal, irresponsable con rr)."
        },
        {
          id: "tb_3",
          type: "accent_grid",
          question: "Pon tilde en las palabras llanas que DEBAN llevarla tocándolas (deja sin tocar las que NO llevan tilde):",
          words: [
            { base: "Gomez", accented: "Gómez", needsTilde: true },
            { base: "caliz", accented: "cáliz", needsTilde: true },
            { base: "angel", accented: "ángel", needsTilde: true },
            { base: "farola", accented: "farola", needsTilde: false },
            { base: "examen", accented: "examen", needsTilde: false },
            { base: "trebol", accented: "trébol", needsTilde: true },
            { base: "velero", accented: "velero", needsTilde: false },
            { base: "mastil", accented: "mástil", needsTilde: true },
            { base: "hamster", accented: "hámster", needsTilde: true },
            { base: "origen", accented: "origen", needsTilde: false },
            { base: "crater", accented: "cráter", needsTilde: true },
            { base: "volumen", accented: "volumen", needsTilde: false }
          ],
          explanation: "Llevan tilde Gómez (-z), cáliz (-z), ángel (-l), trébol (-l), mástil (-l), hámster (-r) y cráter (-r). NO llevan tilde farola, velero (vocal) ni examen, origen, volumen (-n)."
        },
        {
          id: "tb_4",
          type: "multiple_choice",
          question: "¡Pregunta trampa de examen! ¿Por qué «volumen» y «origen» NO llevan tilde en singular?",
          options: [
            "Porque son palabras agudas acabadas en consonante distinta de n.",
            "Porque son palabras de tres sílabas y nunca se acentúan.",
            "Porque son palabras esdrújulas.",
            "Porque son palabras llanas terminadas en consonante -n, y las llanas en -n no llevan tilde."
          ],
          correct: 3,
          explanation: "¡Así es! Vo-LU-men y o-RI-gen son llanas acabadas en -n, por lo que no llevan tilde (sus plurales volúmenes y orígenes sí llevan por ser esdrújulas)."
        },
        {
          id: "tb_5",
          type: "text_input",
          question: "Escribe las formas de los demostrativos que corresponden exactamente a estos cuatro análisis:",
          inputs: [
            { label: "Masculino, plural, expresa cercanía", placeholder: "Escribe el demostrativo...", accepted: ["estos"] },
            { label: "Femenino, singular, expresa distancia media", placeholder: "Escribe el demostrativo...", accepted: ["esa"] },
            { label: "Masculino, singular, expresa cercanía", placeholder: "Escribe el demostrativo...", accepted: ["este"] },
            { label: "Femenino, plural, expresa lejanía", placeholder: "Escribe el demostrativo...", accepted: ["aquellas"] }
          ],
          explanation: "Masculino plural cercanía = estos; femenino singular distancia media = esa; masculino singular cercanía = este; femenino plural lejanía = aquellas."
        },
        {
          id: "tb_6",
          type: "fill_blanks",
          question: "Completa cada oración con el demostrativo adecuado según la distancia indicada entre paréntesis:",
          template: "Pásame {0} tijeras que tienes ahí en tu pupitre (distancia media). Hoy me pondré {1} camiseta azul que llevo en la mano (cercanía). ¿Ves {2} montañas nevadas allí al fondo? (lejanía). Recoge {3} lápices que están aquí al lado (cercanía).",
          blanks: [
            { placeholder: "f. pl. media...", accepted: ["esas"] },
            { placeholder: "f. sg. cerca...", accepted: ["esta"] },
            { placeholder: "f. pl. lejos...", accepted: ["aquellas"] },
            { placeholder: "m. pl. cerca...", accepted: ["estos"] }
          ],
          wordBank: ["esas", "esta", "aquellas", "estos", "aquellos", "ese", "estas"],
          explanation: "esas (tijeras, distancia media), esta (camiseta, cercanía), aquellas (montañas, lejanía), estos (lápices, cercanía)."
        },
        {
          id: "tb_7",
          type: "classify_inputs",
          question: "Clasifica estas cuatro palabras según tengan un PREFIJO REAL o sean una PALABRA RAÍZ SIN PREFIJO (trampa):",
          quickOptions: ["Tiene prefijo", "Sin prefijo (trampa)"],
          items: [
            { name: "preestreno", placeholder: "Clasifica...", accepted: ["tiene prefijo", "con prefijo", "prefijo"] },
            { name: "premio", placeholder: "Clasifica...", accepted: ["sin prefijo (trampa)", "sin prefijo", "trampa", "raiz"] },
            { name: "desmontar", placeholder: "Clasifica...", accepted: ["tiene prefijo", "con prefijo", "prefijo"] },
            { name: "delgado", placeholder: "Clasifica...", accepted: ["sin prefijo (trampa)", "sin prefijo", "trampa", "raiz"] }
          ],
          explanation: "«Preestreno» (pre- + estreno) y «desmontar» (des- + montar) son derivadas con prefijo. «Premio» y «delgado» son palabras raíz sin prefijo."
        },
        {
          id: "tb_8",
          type: "classify_inputs",
          question: "Clasifica estos cuatro fragmentos o definiciones según el tipo de obra narrativa:",
          quickOptions: ["Cuento", "Novela", "Fábula", "Leyenda"],
          items: [
            { name: "Una liebre vanidosa reta a una tortuga y al final nos deja una moraleja sobre la constancia", placeholder: "Tipo de obra...", accepted: ["fábula", "fabula", "la fábula", "la fabula"] },
            { name: "Libro de 240 páginas con 15 capítulos y múltiples aventuras de unos jóvenes detectives", placeholder: "Tipo de obra...", accepted: ["novela", "la novela"] },
            { name: "Relato popular antiguo que explica de forma mágica por qué esa fuente de la sierra tiene agua plateada", placeholder: "Tipo de obra...", accepted: ["leyenda", "la leyenda"] },
            { name: "Historia breve sobre un zapatero mágico contada en tres páginas", placeholder: "Tipo de obra...", accepted: ["cuento", "el cuento"] }
          ],
          explanation: "Liebre y tortuga con moraleja = Fábula; libro extenso en capítulos = Novela; origen mágico popular = Leyenda; relato breve = Cuento."
        },
        {
          id: "tb_9",
          type: "fill_blanks",
          question: "Completa qué caracteriza a las obras narrativas:",
          template: "En las obras narrativas, una voz llamada {0} cuenta unos hechos reales o imaginarios que les suceden a unos {1} en un {2} y tiempo determinados. Su argumento suele tener planteamiento, {3} y desenlace.",
          blanks: [
            { placeholder: "voz...", accepted: ["narrador", "el narrador"] },
            { placeholder: "quiénes...", accepted: ["personajes", "los personajes"] },
            { placeholder: "dónde...", accepted: ["lugar", "espacio", "marco"] },
            { placeholder: "parte central...", accepted: ["nudo"] }
          ],
          wordBank: ["narrador", "personajes", "lugar", "nudo", "eslogan", "prefijo"],
          explanation: "Una narración cuenta con narrador, personajes, lugar/tiempo y se estructura en planteamiento, nudo y desenlace."
        },
        {
          id: "tb_10",
          type: "multiple_choice",
          question: "En el cartel «MOCHILA ECO-NUBE: ¡Lleva todo tu colegio ligero como el viento! Encuéntrala en Papelería Sol», ¿qué parte es «¡Lleva todo tu colegio ligero como el viento!»?",
          options: [
            "El nombre o titular del producto.",
            "La lista de materiales de fabricación.",
            "El eslogan publicitario.",
            "La dirección postal de la tienda."
          ],
          correct: 2,
          explanation: "¡Exacto! Es el eslogan: la frase breve, pegadiza y atractiva que resume el beneficio y anima a comprar."
        }
      ]
    }
  },

  // ===========================================================================
  // DESAFÍO EXPRESS (24 PREGUNTAS RÁPIDAS ALEATORIAS CON OPCIONES BARAJADAS)
  // ===========================================================================
  expressPool: [
    { q: "¿Qué prefijo añadirías a 'marino' para indicar que navega bajo el mar?", options: ["Des-", "Sub-", "Pre-", "Re-"], correct: 1, exp: "Sub- significa 'debajo de': submarino." },
    { q: "¿Cuál de estas palabras llanas termina en -l y por tanto LLEVA TILDE?", options: ["Fácil", "Papel", "Canal", "Pastel"], correct: 0, exp: "Fácil es llana (FÁ-cil) y termina en -l. Las otras son agudas." },
    { q: "¿Qué demostrativo expresa distancia media en femenino singular?", options: ["Esta", "Esa", "Aquella", "Esas"], correct: 1, exp: "Esa es femenino singular de distancia media." },
    { q: "¿Lleva tilde la palabra llana 'césped'?", options: ["Sí, porque termina en consonante distinta de -n y -s (-d).", "No, porque termina en d.", "Solo en plural.", "Es aguda."], correct: 0, exp: "Césped es llana terminada en -d, por lo que lleva tilde." },
    { q: "¿Cuál es el antónimo con prefijo de 'peinado'?", options: ["Impeinado", "Despeinado", "Subpeinado", "Prepeinado"], correct: 1, exp: "Despeinado lleva el prefijo de acción contraria 'des-'." },
    { q: "¿Qué obra narrativa protagonizan animales humanizados y deja una moraleja?", options: ["Novela", "Leyenda", "Fábula", "Cuento"], correct: 2, exp: "La fábula tiene animales que hablan y una moraleja final." },
    { q: "¿Lleva tilde la palabra 'examen'?", options: ["Sí, en la segunda e.", "Sí, en la a.", "NO, porque es llana terminada en -n.", "Solo si es difícil."], correct: 2, exp: "Examen es llana terminada en -n: ¡jamás lleva tilde en singular!" },
    { q: "¿Qué prefijo se añade a 'historia' para referirse a la época anterior a la escritura?", options: ["Sub-", "Des-", "Re-", "Pre-"], correct: 3, exp: "Prehistoria: pre- significa 'antes de'." },
    { q: "En 'Mira aquellos pájaros en el cielo', ¿qué expresa 'aquellos'?", options: ["Cercanía", "Distancia media", "Lejanía", "Cantidad"], correct: 2, exp: "Aquellos es masculino plural de lejanía." },
    { q: "¿Cómo se escribe el antónimo de 'borrable'?", options: ["Inborrable", "Imborrable", "Desborrable", "Iborrable"], correct: 1, exp: "Ante 'b' y 'p' se escribe siempre 'm': imborrable." },
    { q: "¿Cuál de estas palabras NO tiene prefijo?", options: ["Reorganizar", "Subsuelo", "Delgado", "Preestreno"], correct: 2, exp: "Delgado es una palabra raíz completa sin prefijo." },
    { q: "¿Cómo se llama la frase breve y pegadiza de un anuncio publicitario?", options: ["El código postal", "El eslogan", "El nudo", "La moraleja"], correct: 1, exp: "El eslogan resume de forma memorable la ventaja del producto." },
    { q: "¿Lleva tilde la palabra llana 'árbol'?", options: ["Sí, termina en consonante -l.", "No, termina en consonante.", "Solo en mayúsculas.", "Es esdrújula."], correct: 0, exp: "Árbol es llana terminada en consonante distinta de n o s." },
    { q: "¿Qué demostrativo expresa cercanía en masculino singular?", options: ["Este", "Ese", "Aquel", "Estos"], correct: 0, exp: "Este libro (cercanía, masculino singular)." },
    { q: "¿Cuál es la sílaba tónica de una palabra llana?", options: ["La última", "La penúltima", "La antepenúltima", "La primera siempre"], correct: 1, exp: "La penúltima sílaba: ven-TA-na, LÁ-piz." },
    { q: "¿Cuál de estas palabras tiene un prefijo de repetición ('volver a')?", options: ["Reloj", "Regalo", "Releer", "Recuerdo"], correct: 2, exp: "Releer = re- + leer (volver a leer). Las otras tres son palabras trampa." },
    { q: "¿Qué palabra NO lleva tilde por terminar en consonante -n siendo llana?", options: ["Origen", "Lápiz", "Cráter", "Mástil"], correct: 0, exp: "Origen (o-RI-gen) es llana terminada en -n y no lleva tilde." },
    { q: "¿Cuál de estas palabras es una forma neutra de demostrativo?", options: ["Este", "Aquello", "Esos", "Aquella"], correct: 1, exp: "Las formas neutras son esto, eso y aquello (nunca llevan tilde)." },
    { q: "¿Cómo se escribe el contrario de 'real' con prefijo?", options: ["Inreal", "Irreal", "Imreal", "Desreal"], correct: 1, exp: "Ante 'r' se añade i- y se duplica la erre: irreal." },
    { q: "¿Qué palabra SÍ lleva tilde porque termina en consonante -r?", options: ["Volumen", "Joven", "Carácter", "Tijeras"], correct: 2, exp: "Ca-RÁC-ter es llana terminada en -r (distinta de n o s)." },
    { q: "¿Qué tipo de obra narrativa es larga, compleja y está dividida en capítulos?", options: ["La fábula", "La novela", "El eslogan", "El refrán"], correct: 1, exp: "La novela es una narración extensa dividida en capítulos." },
    { q: "En 'Pásame esas pinturas que tienes ahí', ¿qué distancia indica 'esas'?", options: ["Cercanía", "Distancia media", "Lejanía", "Ninguna"], correct: 1, exp: "Esas es femenino plural de distancia media." },
    { q: "¿Cuál de estas palabras es trampa y NO lleva prefijo 'pre-'?", options: ["Precalentar", "Prehistoria", "Premio", "Preestreno"], correct: 2, exp: "Premio es raíz única; no existe 'mio' como base." },
    { q: "¿Cómo se convierte en esdrújula con tilde la palabra llana 'joven'?", options: ["Jóven", "Jóvenes", "Jovenes", "Jovencito"], correct: 1, exp: "Jó-ve-nes tiene la fuerza en la antepenúltima sílaba, por eso lleva tilde en plural." }
  ],

  // ===========================================================================
  // ARCADE DE CLASIFICACIÓN RÁPIDA (CONTRARRELOJ DE 45 SEGUNDOS)
  // ¡IMPORTANTE!: Modo 2 muestra palabras SIN TILDE para no chivar la respuesta.
  // Modo 3 tiene 3 botones reales (Cercanía / Distancia Media / Lejanía).
  // ===========================================================================
  arcade: {
    modes: [
      {
        id: "prefijos",
        title: "🕹️ ¿Prefijo Real o Trampa?",
        description: "Clasifica a toda velocidad si la palabra tiene un prefijo auténtico o si es una palabra raíz sin prefijo.",
        buttons: [
          { key: "real", label: "✨ Prefijo Real", colorClass: "bg-emerald-500 hover:bg-emerald-600 border-emerald-400" },
          { key: "trampa", label: "🛑 Raíz / Trampa", colorClass: "bg-orange-500 hover:bg-orange-600 border-orange-400" }
        ],
        items: [
          { word: "Despeinado", displayCorrect: "des-peinado (prefijo)", type: "real" },
          { word: "Delgado", displayCorrect: "delgado (raíz sin prefijo)", type: "trampa" },
          { word: "Submarino", displayCorrect: "sub-marino (prefijo)", type: "real" },
          { word: "Deseo", displayCorrect: "deseo (raíz sin prefijo)", type: "trampa" },
          { word: "Reorganizar", displayCorrect: "re-organizar (prefijo)", type: "real" },
          { word: "Premio", displayCorrect: "premio (raíz sin prefijo)", type: "trampa" },
          { word: "Prehistoria", displayCorrect: "pre-historia (prefijo)", type: "real" },
          { word: "Reloj", displayCorrect: "reloj (raíz sin prefijo)", type: "trampa" },
          { word: "Imposible", displayCorrect: "im-posible (prefijo)", type: "real" },
          { word: "Regalo", displayCorrect: "regalo (raíz sin prefijo)", type: "trampa" },
          { word: "Incapaz", displayCorrect: "in-capaz (prefijo)", type: "real" },
          { word: "Precio", displayCorrect: "precio (raíz sin prefijo)", type: "trampa" },
          { word: "Subsuelo", displayCorrect: "sub-suelo (prefijo)", type: "real" },
          { word: "Destino", displayCorrect: "destino (raíz sin prefijo)", type: "trampa" },
          { word: "Releer", displayCorrect: "re-leer (prefijo)", type: "real" },
          { word: "Prenda", displayCorrect: "prenda (raíz sin prefijo)", type: "trampa" },
          { word: "Deshacer", displayCorrect: "des-hacer (prefijo)", type: "real" },
          { word: "Recuerdo", displayCorrect: "recuerdo (raíz sin prefijo)", type: "trampa" },
          { word: "Precalentar", displayCorrect: "pre-calentar (prefijo)", type: "real" },
          { word: "Invierno", displayCorrect: "invierno (raíz sin prefijo)", type: "trampa" },
          { word: "Ilegal", displayCorrect: "i-legal (prefijo)", type: "real" },
          { word: "Despacho", displayCorrect: "despacho (raíz sin prefijo)", type: "trampa" },
          { word: "Subcampeón", displayCorrect: "sub-campeón (prefijo)", type: "real" },
          { word: "Red", displayCorrect: "red (raíz sin prefijo)", type: "trampa" }
        ]
      },
      {
        id: "tildes",
        title: "🕹️ ¿Lleva Tilde o No? (Llanas)",
        description: "Las palabras aparecen SIN TILDE. Decide al instante si debe llevar tilde según la regla V-N-S invertida.",
        buttons: [
          { key: "si", label: "✍️ SÍ Lleva Tilde", colorClass: "bg-emerald-500 hover:bg-emerald-600 border-emerald-400" },
          { key: "no", label: "❌ NO Lleva Tilde", colorClass: "bg-rose-500 hover:bg-rose-600 border-rose-400" }
        ],
        items: [
          { word: "arbol", displayCorrect: "árbol (-l)", type: "si" },
          { word: "examen", displayCorrect: "examen (-n, sin tilde)", type: "no" },
          { word: "lapiz", displayCorrect: "lápiz (-z)", type: "si" },
          { word: "ventana", displayCorrect: "ventana (vocal)", type: "no" },
          { word: "cesped", displayCorrect: "césped (-d)", type: "si" },
          { word: "joven", displayCorrect: "joven (-n, sin tilde)", type: "no" },
          { word: "dificil", displayCorrect: "difícil (-l)", type: "si" },
          { word: "lunes", displayCorrect: "lunes (-s, sin tilde)", type: "no" },
          { word: "lider", displayCorrect: "líder (-r)", type: "si" },
          { word: "origen", displayCorrect: "origen (-n, sin tilde)", type: "no" },
          { word: "fosil", displayCorrect: "fósil (-l)", type: "si" },
          { word: "libreta", displayCorrect: "libreta (vocal)", type: "no" },
          { word: "crater", displayCorrect: "cráter (-r)", type: "si" },
          { word: "tijeras", displayCorrect: "tijeras (-s, sin tilde)", type: "no" },
          { word: "azucar", displayCorrect: "azúcar (-r)", type: "si" },
          { word: "volumen", displayCorrect: "volumen (-n, sin tilde)", type: "no" },
          { word: "ambar", displayCorrect: "ámbar (-r)", type: "si" },
          { word: "camino", displayCorrect: "camino (vocal)", type: "no" },
          { word: "torax", displayCorrect: "tórax (-x)", type: "si" },
          { word: "farola", displayCorrect: "farola (vocal)", type: "no" },
          { word: "trebol", displayCorrect: "trébol (-l)", type: "si" },
          { word: "velero", displayCorrect: "velero (vocal)", type: "no" },
          { word: "mastil", displayCorrect: "mástil (-l)", type: "si" },
          { word: "hamster", displayCorrect: "hámster (-r)", type: "si" }
        ]
      },
      {
        id: "distancias",
        title: "🕹️ Radar de Distancias (3 Zonas)",
        description: "Clasifica cada demostrativo rápidamente en Cercanía (este), Distancia Media (ese) o Lejanía (aquel).",
        buttons: [
          { key: "cerca", label: "📍 Cercanía", colorClass: "bg-emerald-500 hover:bg-emerald-600 border-emerald-400" },
          { key: "media", label: "🚶 Dist. Media", colorClass: "bg-amber-600 hover:bg-amber-700 border-amber-400" },
          { key: "lejos", label: "🏔️ Lejanía", colorClass: "bg-indigo-600 hover:bg-indigo-700 border-indigo-400" }
        ],
        items: [
          { word: "Este", displayCorrect: "Este (cercanía)", type: "cerca" },
          { word: "Ese", displayCorrect: "Ese (distancia media)", type: "media" },
          { word: "Aquel", displayCorrect: "Aquel (lejanía)", type: "lejos" },
          { word: "Esta", displayCorrect: "Esta (cercanía)", type: "cerca" },
          { word: "Esa", displayCorrect: "Esa (distancia media)", type: "media" },
          { word: "Aquella", displayCorrect: "Aquella (lejanía)", type: "lejos" },
          { word: "Estos", displayCorrect: "Estos (cercanía)", type: "cerca" },
          { word: "Esos", displayCorrect: "Esos (distancia media)", type: "media" },
          { word: "Aquellos", displayCorrect: "Aquellos (lejanía)", type: "lejos" },
          { word: "Estas", displayCorrect: "Estas (cercanía)", type: "cerca" },
          { word: "Esas", displayCorrect: "Esas (distancia media)", type: "media" },
          { word: "Aquellas", displayCorrect: "Aquellas (lejanía)", type: "lejos" },
          { word: "Esto", displayCorrect: "Esto (cercanía neutra)", type: "cerca" },
          { word: "Eso", displayCorrect: "Eso (media neutra)", type: "media" },
          { word: "Aquello", displayCorrect: "Aquello (lejanía neutra)", type: "lejos" }
        ]
      }
    ]
  },

  // ===========================================================================
  // EXPLORADOR / LABORATORIO INTERACTIVO (4 PESTAÑAS CON SIMULADORES)
  // ===========================================================================
  lab: {
    trapWords: [
      { word: "despeinado", part: "des-", rest: "peinado", isPrefix: true, reason: "Existe la palabra raíz 'peinado'. des- aporta el significado contrario." },
      { word: "delgado", part: "del-", rest: "gado", isPrefix: false, reason: "No existe 'gado'. Es una palabra raíz completa, ¡trampa!" },
      { word: "deseo", part: "des-", rest: "eo", isPrefix: false, reason: "No existe 'eo'. Es una palabra raíz sin prefijo." },
      { word: "submarino", part: "sub-", rest: "marino", isPrefix: true, reason: "Existe 'marino'. sub- significa 'debajo del mar'." },
      { word: "premio", part: "pre-", rest: "mio", isPrefix: false, reason: "'Mio' aquí no es una base relacionada con premio. ¡Sin prefijo!" },
      { word: "preestreno", part: "pre-", rest: "estreno", isPrefix: true, reason: "Existe 'estreno'. pre- indica que ocurre antes." },
      { word: "reloj", part: "re-", rest: "loj", isPrefix: false, reason: "No existe 'loj'. Es una palabra primitiva sin prefijo." },
      { word: "reorganizar", part: "re-", rest: "organizar", isPrefix: true, reason: "Existe 'organizar'. re- indica volver a hacerlo." }
    ],
    llanasSamples: [
      { word: "árbol", syllables: ["ár", "bol"], tonicIndex: 0, ending: "-l", hasTilde: true, reason: "Llana terminada en consonante -l (distinta de -n y -s) → SÍ lleva tilde." },
      { word: "examen", syllables: ["e", "xa", "men"], tonicIndex: 1, ending: "-n", hasTilde: false, reason: "¡Trampa! Llana terminada en -n → NO lleva tilde en singular." },
      { word: "lápiz", syllables: ["lá", "piz"], tonicIndex: 0, ending: "-z", hasTilde: true, reason: "Llana terminada en consonante -z (distinta de -n y -s) → SÍ lleva tilde." },
      { word: "césped", syllables: ["cés", "ped"], tonicIndex: 0, ending: "-d", hasTilde: true, reason: "Llana terminada en consonante -d (distinta de -n y -s) → SÍ lleva tilde." },
      { word: "origen", syllables: ["o", "ri", "gen"], tonicIndex: 1, ending: "-n", hasTilde: false, reason: "¡Trampa! Llana terminada en -n → NO lleva tilde en singular." },
      { word: "carácter", syllables: ["ca", "rác", "ter"], tonicIndex: 1, ending: "-r", hasTilde: true, reason: "Llana terminada en consonante -r (distinta de -n y -s) → SÍ lleva tilde." },
      { word: "ventana", syllables: ["ven", "ta", "na"], tonicIndex: 1, ending: "vocal a", hasTilde: false, reason: "Llana terminada en vocal → NO lleva tilde." },
      { word: "hámster", syllables: ["háms", "ter"], tonicIndex: 0, ending: "-r", hasTilde: true, reason: "Llana terminada en consonante -r → SÍ lleva tilde." },
      { word: "volumen", syllables: ["vo", "lu", "men"], tonicIndex: 1, ending: "-n", hasTilde: false, reason: "¡Trampa! Llana terminada en -n → NO lleva tilde en singular." },
      { word: "tórax", syllables: ["tó", "rax"], tonicIndex: 0, ending: "-x", hasTilde: true, reason: "Llana terminada en consonante -x (distinta de -n y -s) → SÍ lleva tilde." }
    ],
    adIcons: ["🧭", "🔍", "🚀", "🎒", "👟", "📚"],
    adPresets: [
      {
        name: "Brújula Submarina",
        icon: "🧭",
        product: "Brújula Submarina Aqua-Visor",
        feature: "Aguja imantada brillante, sumergible hasta 20 metros y carcasa resistente al agua.",
        eslogan: "¡Sigue su aguja y descubre los tesoros del río!",
        price: "4 bellotas doradas en la Tienda del Bosque"
      },
      {
        name: "Lupa Botánica",
        icon: "🔍",
        product: "Super-Lupa Botánica 3000",
        feature: "Aumento de 20x, luz LED solar incorporada y mango de bambú ecológico.",
        eslogan: "¡Mira lo pequeño, descubre lo inmenso!",
        price: "De venta en Papelería Sol por 6 euros"
      },
      {
        name: "Zapatillas Rayo",
        icon: "👟",
        product: "Zapatillas Turbo-Rayo",
        feature: "Suela ultraligera antideslizante con cordones elásticos de atado rápido.",
        eslogan: "¡Corre tan rápido como el viento en cada recreo!",
        price: "Disponibles en Deportes Estrella"
      }
    ],
    tabs: [
      {
        id: "prefijos",
        title: "🧪 El Laboratorio de Prefijos",
        icon: "🔬",
        description: "Experimenta combinando prefijos con palabras raíz y descubre palabras trampa.",
        items: [
          {
            prefix: "des-",
            meaning: "Oposición, acción contraria o privación",
            examples: [
              { root: "peinado", result: "despeinado", desc: "Que no está peinado o está revuelto." },
              { root: "hacer", result: "deshacer", desc: "Desarmar lo que estaba hecho." },
              { root: "montar", result: "desmontar", desc: "Separar las piezas de algo." },
              { root: "confianza", result: "desconfianza", desc: "Falta de confianza o recelo." }
            ],
            tip: "¡Ojo al dato! Si quitas des- y queda algo que no existe (como en des-eo o del-gado), ¡no es prefijo!"
          },
          {
            prefix: "in- / im- / i-",
            meaning: "Negación o valor contrario",
            examples: [
              { root: "capaz", result: "incapaz", desc: "Que no tiene capacidad." },
              { root: "posible", result: "imposible", desc: "Que no puede suceder (con 'm' antes de 'p')." },
              { root: "borrable", result: "imborrable", desc: "Que no se puede borrar (con 'm' antes de 'b')." },
              { root: "legal", result: "ilegal", desc: "Contrario a la ley (con 'i-' antes de 'l')." },
              { root: "responsable", result: "irresponsable", desc: "No responsable (con 'i-' y doble 'r')." }
            ],
            tip: "¡Regla ortográfica de oro! Ante 'p' y 'b' se transforma obligatoriamente en «im-»."
          },
          {
            prefix: "sub-",
            meaning: "Debajo de o categoría inmediatamente inferior",
            examples: [
              { root: "suelo", result: "subsuelo", desc: "Capa de terreno debajo del suelo." },
              { root: "marino", result: "submarino", desc: "Que navega o está bajo el agua del mar." },
              { root: "campeón", result: "subcampeón", desc: "Clasificado justo debajo del campeón." },
              { root: "director", result: "subdirector", desc: "Cargo inmediatamente inferior al director." }
            ],
            tip: "¡Dato curioso! 'Submarino' sirve como adjetivo (un volcán submarino) y como nombre (un submarino)."
          },
          {
            prefix: "re-",
            meaning: "Repetición (volver a hacer) o intensidad",
            examples: [
              { root: "cargar", result: "recargar", desc: "Volver a cargar la batería." },
              { root: "organizar", result: "reorganizar", desc: "Organizar de nuevo de forma distinta." },
              { root: "leer", result: "releer", desc: "Leer por segunda o más veces." },
              { root: "llenar", result: "rellenar", desc: "Volver a llenar un espacio." }
            ],
            tip: "¡Cuidado con la trampa! En 'reloj', 'regalo' o 'recuerdo', 're' pertenece a su raíz original."
          },
          {
            prefix: "pre-",
            meaning: "Anterioridad (antes de)",
            examples: [
              { root: "historia", result: "prehistoria", desc: "Periodo anterior a la historia escrita." },
              { root: "estreno", result: "preestreno", desc: "Pase antes del estreno oficial." },
              { root: "calentar", result: "precalentar", desc: "Calentar antes de cocinar." },
              { root: "cocinado", result: "precocinado", desc: "Alimento cocinado previamente." }
            ],
            tip: "¡Ojo al dato! 'Premio', 'precio' y 'prenda' NO tienen prefijo pre-."
          }
        ]
      },
      {
        id: "llanas",
        title: "⚖️ La Báscula de las Palabras Llanas",
        icon: "📐",
        description: "Comprueba cómo funciona la regla V-N-S invertida con sílabas tónicas interactivas."
      },
      {
        id: "demostrativos",
        title: "🧭 El Radar de los Demostrativos",
        icon: "📍",
        description: "Explora las tres distancias espaciales y temporales con concordancia y constructor de frases.",
        distances: [
          {
            zone: "Cercanía 📍",
            where: "Al lado de quien habla (aquí)",
            forms: { mascSing: "este", femSing: "esta", mascPlur: "estos", femPlur: "estas", neutro: "esto" },
            example: "Este estuche que tengo en la mano es nuevo."
          },
          {
            zone: "Distancia Media 🚶",
            where: "Cerca de quien escucha o no muy lejos (ahí)",
            forms: { mascSing: "ese", femSing: "esa", mascPlur: "esos", femPlur: "esas", neutro: "eso" },
            example: "Pásame esa libreta que está sobre tu mesa."
          },
          {
            zone: "Lejanía 🏔️",
            where: "Lejos tanto de quien habla como de quien escucha (allí)",
            forms: { mascSing: "aquel", femSing: "aquella", mascPlur: "aquellos", femPlur: "aquellas", neutro: "aquello" },
            example: "Mira aquella águila volando sobre la montaña lejana."
          }
        ]
      },
      {
        id: "publicidad",
        title: "📢 Taller del Anuncio Publicitario",
        icon: "🎨",
        description: "Conoce las 5 partes mágicas de cualquier anuncio y diseña carteles irresistibles."
      }
    ]
  },

  // ===========================================================================
  // ESQUEMAS VISUALES DE REPASO (PARA LEER ANTES DE ENTRAR AL EXAMEN)
  // ===========================================================================
  summaryCards: [
    {
      title: "1. Los Prefijos Principales de 4.º",
      color: "border-amber-400 bg-amber-50 text-amber-900",
      content: [
        "**des-**: acción contraria o negación (*despeinado, deshacer, desmontar*).",
        "**in- / im- / i-**: negación (*incapaz; im- ante p/b: imposible, imborrable; i- ante l/r: ilegal, irresponsable*).",
        "**sub-**: debajo de o inferior (*submarino, subsuelo, subcampeón*).",
        "**re-**: repetición o intensidad (*reorganizar, releer, recargar*).",
        "**pre-**: antes de (*preestreno, prehistoria, precalentar*)."
      ],
      examTip: "¡Alerta Trampa! Quita las primeras letras: en *delgado, deseo, premio, reloj, regalo, recuerdo* no queda una palabra base relacionada → NO tienen prefijo."
    },
    {
      title: "2. Regla de Acentuación de Palabras Llanas",
      color: "border-orange-400 bg-orange-50 text-orange-900",
      content: [
        "**Sílaba tónica**: La PENÚLTIMA sílaba (*ár-bol, ven-ta-na, ex-a-men*).",
        "**Llevan tilde**: Cuando terminan en consonante DISTINTA de -n o -s (*árbol, lápiz, césped, líder, difícil, tórax, Gómez*).",
        "**NO llevan tilde**: Si terminan en vocal (*farola, velero*), en -n (*cantan*) o en -s (*tijeras*)."
      ],
      examTip: "¡Pregunta Estrella! *Examen, origen, joven, volumen* NO llevan tilde en singular porque terminan en -n (en plural sí: *exámenes, orígenes, jóvenes*)."
    },
    {
      title: "3. Tabla Completa de los Demostrativos",
      color: "border-indigo-400 bg-indigo-50 text-indigo-900",
      content: [
        "**Cercanía (aquí)**: *este, esta, estos, estas* (neutro: *esto*).",
        "**Distancia media (ahí)**: *ese, esa, esos, esas* (neutro: *eso*).",
        "**Lejanía (allí)**: *aquel, aquella, aquellos, aquellas* (neutro: *aquello*).",
        "**Concordancia**: Concuerdan siempre en género y número con el sustantivo."
      ],
      examTip: "Las formas neutras (*esto, eso, aquello*) funcionan siempre solas como pronombres y NUNCA llevan tilde."
    },
    {
      title: "4. Obras Narrativas y el Anuncio Publicitario",
      color: "border-rose-400 bg-rose-50 text-rose-900",
      content: [
        "**Obras narrativas**: Textos con narrador, personajes, marco (lugar y tiempo) y argumento (planteamiento, nudo, desenlace).",
        "**4 clases**: Cuento (breve y ficticio), Novela (larga y en capítulos), Fábula (animales con moraleja), Leyenda (tradicional con magia).",
        "**El Anuncio Publicitario**: Titular llamativo + Imagen atrayente + Características del producto + Eslogan pegadizo + Contacto."
      ],
      examTip: "Si en el examen completas un anuncio, describe primero 2 o 3 ventajas concretas y termina con una frase corta y emocionante (eslogan)."
    }
  ]
};

// Exponer globalmente para navegador (incluyendo iOS 12 Safari) y Node
if (typeof window !== "undefined") {
  window.LENGUA_DATA = LENGUA_DATA;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = LENGUA_DATA;
}
