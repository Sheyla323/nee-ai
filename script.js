const PALABRAS_BASE = [
  {
    gn: "mba'eichapa",
    es: "¿Cómo estás? / ¿Qué tal?",
    ejemploGn: "Mba'eichapa che irũ?",
    ejemploEs: "¿Cómo estás, mi amigo/a?",
    nota: "Saludo cotidiano y cercano en Guaraní."
  },
  {
    gn: "jasy",
    es: "Luna / Mes",
    ejemploGn: "Ohesape porã pe jasy.",
    ejemploEs: "Brilla lindo la luna.",
    nota: "Según el contexto, indica la luna o el mes del calendario."
  },
  {
    gn: "escuela",
    es: "Escuela / Mbo'ehao",
    ejemploGn: "Aha mbo'ehápe ko'ẽme.",
    ejemploEs: "Voy a la escuela por la mañana.",
    nota: "Uso diario en el habla cotidiana y 'mbo'ehao' en ámbito formal."
  },
  {
    gn: "aguyje",
    es: "Gracias",
    ejemploGn: "Aguyje hetaite ndéve.",
    ejemploEs: "Muchas gracias a ti.",
    nota: "Expresión clave de agradecimiento."
  },
  {
    gn: "pyhare porã",
    es: "Buenas noches",
    ejemploGn: "Pyhare porã, mama.",
    ejemploEs: "Buenas noches, mamá.",
    nota: "Saludo para la tarde-noche y la noche."
  },
  {
    gn: "che sy",
    es: "Mi mamá",
    ejemploGn: "Che sy omba'apo kyre'ỹ.",
    ejemploEs: "Mi mamá trabaja con entusiasmo.",
    nota: "Vocabulario de familia."
  },
  {
    gn: "che túva",
    es: "Mi papá",
    ejemploGn: "Che túva oipytyvõ chéve.",
    ejemploEs: "Mi papá me ayuda.",
    nota: "Vocabulario de familia."
  },
  {
    gn: "mbo'epy",
    es: "Tarea / Lección / Clase",
    ejemploGn: "Ajapo che mbo'epy ka'arúpe.",
    ejemploEs: "Hago mi tarea por la tarde.",
    nota: "Muy útil para tareas escolares en Guaraní."
  },
  {
    gn: "ñepyrũ",
    es: "Comenzar / Empezar",
    ejemploGn: "Ñañepyrũ jajapo pe tembiapo.",
    ejemploEs: "Empecemos a hacer el trabajo.",
    nota: "Verbo útil para iniciar actividades o proyectos."
  },
  {
    gn: "arandu",
    es: "Sabiduría / Conocimiento",
    ejemploGn: "Ñande ñañemoarandu meme.",
    ejemploEs: "Nosotros nos instruimos siempre.",
    nota: "Concepto central del aprendizaje y la educación."
  }
];

const STORAGE_KEY = "nee_ai_palabras_10_10_v1";

let modoActual = "traductor";
let preguntaActiva = null;

const modeButtons = document.querySelectorAll(".mode-btn");
const chipButtons = document.querySelectorAll(".chip");
const camposTexto = document.getElementById("campos-texto");
const camposNuevaPalabra = document.getElementById("campos-nueva-palabra");
const entradaTexto = document.getElementById("entrada-texto");
const nuevaGnInput = document.getElementById("nueva-gn");
const nuevoEsInput = document.getElementById("nuevo-es");
const nuevoEjemploInput = document.getElementById("nuevo-ejemplo");
const btnAccion = document.getElementById("btn-accion");
const btnLimpiar = document.getElementById("btn-limpiar");
const salidaRespuesta = document.getElementById("salida-respuesta");

function normalizarTexto(texto) {
  return String(texto || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function obtenerDiccionario() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const guardadas = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(guardadas)) return [...PALABRAS_BASE];
    return [...guardadas, ...PALABRAS_BASE];
  } catch {
    return [...PALABRAS_BASE];
  }
}

function guardarPalabra({ gn, es, ejemploGn }) {
  const palabraGn = String(gn || "").trim();
  const significadoEs = String(es || "").trim();

  if (!palabraGn || !significadoEs) {
    return {
      ok: false,
      error: "Escribe tanto la palabra o frase en Guaraní como su significado en español."
    };
  }

  const nueva = {
    gn: palabraGn,
    es: significadoEs,
    ejemploGn: String(ejemploGn || "").trim() || `${palabraGn}.`,
    ejemploEs: significadoEs,
    nota: "Guardada en Ñe'ẽ AI."
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const actuales = raw ? JSON.parse(raw) : [];
    const listaSegura = Array.isArray(actuales) ? actuales : [];
    localStorage.setItem(STORAGE_KEY, JSON.stringify([nueva, ...listaSegura]));
  } catch {
    // Permite seguir usando la palabra aunque el navegador bloquee localStorage
  }

  return { ok: true, nueva };
}

function traducirTexto(textoCrudo) {
  const limpio = String(textoCrudo || "").trim();
  const consulta = normalizarTexto(limpio);

  if (!consulta) {
    return "Escribe una palabra o toca un ejemplo rápido (mba'eichapa, jasy, escuela o aguyje).";
  }

  const diccionario = obtenerDiccionario();
  const encontrada = diccionario.find((item) => {
    const gnNorm = normalizarTexto(item.gn);
    const esNorm = normalizarTexto(item.es);
    return (
      gnNorm.includes(consulta) ||
      consulta.includes(gnNorm) ||
      esNorm.includes(consulta)
    );
  });

  if (!encontrada) {
    return `Todavía no tengo "${limpio}" en el diccionario. Puedes agregarla en la pestaña "+ Palabra".`;
  }

  const lineas = [
    `Traducción: ${encontrada.gn} ↔ ${encontrada.es}`,
    `Ejemplo: "${encontrada.ejemploGn}" → "${encontrada.ejemploEs}"`
  ];
  if (encontrada.nota) {
    lineas.push(`Nota: ${encontrada.nota}`);
  }
  return lineas.join("\n");
}

function generarAyudaTarea(textoCrudo) {
  const tema = String(textoCrudo || "").trim() || "saludos, familia y vocabulario escolar en Guaraní";
  const diccionario = obtenerDiccionario();
  const ejemplos = diccionario
    .slice(0, 4)
    .map((p) => `• ${p.gn} = ${p.es} (Ej: "${p.ejemploGn}")`)
    .join("\n");

  return [
    `Guía paso a paso para tu tarea sobre: ${tema}`,
    "1. Identifica qué te pide la consigna (traducción, oración, saludo o vocabulario).",
    "2. Apóyate en estas expresiones útiles:\n" + ejemplos,
    "3. Escribe una oración breve y revisa tildes, nasalizaciones (ã, ẽ, ĩ, õ, ũ, ỹ) y el pusó (')."
  ].join("\n");
}

function renderizarQuiz() {
  if (!salidaRespuesta) return;

  const diccionario = obtenerDiccionario();
  if (!diccionario.length) {
    salidaRespuesta.textContent = "No hay palabras disponibles para el quiz.";
    return;
  }

  const objetivo = diccionario[Math.floor(Math.random() * diccionario.length)];
  const opcionesSet = new Set([objetivo.es]);

  for (const item of diccionario) {
    if (opcionesSet.size >= 3) break;
    opcionesSet.add(item.es);
  }

  const opcionesMezcladas = Array.from(opcionesSet).sort(() => Math.random() - 0.5);
  preguntaActiva = {
    gn: objetivo.gn,
    correcta: objetivo.es
  };

  salidaRespuesta.innerHTML = "";

  const titulo = document.createElement("p");
  titulo.textContent = `Quiz: ¿Qué significa "${objetivo.gn}"?`;
  salidaRespuesta.appendChild(titulo);

  const listaOpciones = document.createElement("div");
  listaOpciones.className = "quiz-options";

  opcionesMezcladas.forEach((opcion) => {
    const btnOpcion = document.createElement("button");
    btnOpcion.type = "button";
    btnOpcion.className = "secondary-btn quiz-option-btn";
    btnOpcion.textContent = opcion;

    btnOpcion.addEventListener("click", () => {
      const esCorrecta = opcion === preguntaActiva.correcta;
      const feedback = document.createElement("p");
      feedback.textContent = esCorrecta
        ? `¡Muy bien! "${preguntaActiva.gn}" significa "${preguntaActiva.correcta}".`
        : `Casi: la respuesta correcta para "${preguntaActiva.gn}" es "${preguntaActiva.correcta}".`;
      salidaRespuesta.appendChild(feedback);
    });

    listaOpciones.appendChild(btnOpcion);
  });

  salidaRespuesta.appendChild(listaOpciones);
}

function cambiarModo(nuevoModo) {
  modoActual = nuevoModo || "traductor";

  modeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mode === modoActual);
  });

  const esModoPalabra = modoActual === "palabra";
  if (camposTexto) camposTexto.style.display = esModoPalabra ? "none" : "block";
  if (camposNuevaPalabra) {
    camposNuevaPalabra.style.display = esModoPalabra ? "flex" : "none";
  }

  const etiquetasBoton = {
    traductor: "Traducir",
    tareas: "Resolver tarea",
    quiz: "Nueva pregunta",
    palabra: "Guardar palabra"
  };

  if (btnAccion) {
    btnAccion.textContent = etiquetasBoton[modoActual] || "Ejecutar";
  }

  if (modoActual === "quiz") {
    renderizarQuiz();
  } else if (salidaRespuesta) {
    salidaRespuesta.textContent = "Tu respuesta aparecerá aquí.";
  }
}

function ejecutarAccionPrincipal() {
  if (!salidaRespuesta) return;

  if (modoActual === "traductor") {
    salidaRespuesta.textContent = traducirTexto(entradaTexto ? entradaTexto.value : "");
    return;
  }

  if (modoActual === "tareas") {
    salidaRespuesta.textContent = generarAyudaTarea(entradaTexto ? entradaTexto.value : "");
    return;
  }

  if (modoActual === "quiz") {
    renderizarQuiz();
    return;
  }

  if (modoActual === "palabra") {
    const resultado = guardarPalabra({
      gn: nuevaGnInput ? nuevaGnInput.value : "",
      es: nuevoEsInput ? nuevoEsInput.value : "",
      ejemploGn: nuevoEjemploInput ? nuevoEjemploInput.value : ""
    });

    if (!resultado.ok) {
      salidaRespuesta.textContent = resultado.error;
      return;
    }

    if (nuevaGnInput) nuevaGnInput.value = "";
    if (nuevoEsInput) nuevoEsInput.value = "";
    if (nuevoEjemploInput) nuevoEjemploInput.value = "";

    salidaRespuesta.textContent = [
      `¡Palabra guardada! ${resultado.nueva.gn} ↔ ${resultado.nueva.es}`,
      `Ejemplo: "${resultado.nueva.ejemploGn}"`,
      "Ya puedes buscarla en Traductor o practicarla en Quiz."
    ].join("\n");
  }
}

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    cambiarModo(btn.dataset.mode);
  });
});

chipButtons.forEach((chip) => {
  chip.addEventListener("click", () => {
    const palabra = chip.dataset.chip || chip.textContent.trim();
    if (entradaTexto) entradaTexto.value = palabra;
    if (modoActual === "quiz") {
      cambiarModo("traductor");
    }
    if (salidaRespuesta) {
      salidaRespuesta.textContent = traducirTexto(palabra);
    }
  });
});

if (btnAccion) {
  btnAccion.addEventListener("click", ejecutarAccionPrincipal);
}

if (btnLimpiar) {
  btnLimpiar.addEventListener("click", () => {
    if (entradaTexto) entradaTexto.value = "";
    if (nuevaGnInput) nuevaGnInput.value = "";
    if (nuevoEsInput) nuevoEsInput.value = "";
    if (nuevoEjemploInput) nuevoEjemploInput.value = "";

    if (modoActual === "quiz") {
      renderizarQuiz();
    } else if (salidaRespuesta) {
      salidaRespuesta.textContent = "Tu respuesta aparecerá aquí.";
    }
  });
}
