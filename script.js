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
    nota: "Indica la luna o el mes según el contexto."
  },
  {
    gn: "escuela",
    es: "Escuela / Mbo'ehao",
    ejemploGn: "Aha mbo'ehápe ko'ẽme.",
    ejemploEs: "Voy a la escuela por la mañana.",
    nota: "Uso diario en la escuela y 'mbo'ehao' en forma más formal."
  },
  {
    gn: "aguyje",
    es: "Gracias",
    ejemploGn: "Aguyje hetaite ndéve.",
    ejemploEs: "Muchas gracias a ti.",
    nota: "Expresión básica de agradecimiento."
  },
  {
    gn: "pyhare porã",
    es: "Buenas noches",
    ejemploGn: "Pyhare porã, mama.",
    ejemploEs: "Buenas noches, mamá.",
    nota: "Saludo de tarde-noche y noche."
  },
  {
    gn: "che sy",
    es: "Mi mamá",
    ejemploGn: "Che sy omba'apo kyre'ỹ.",
    ejemploEs: "Mi mamá trabaja con entusiasmo.",
    nota: "Vocabulario familiar."
  },
  {
    gn: "che túva",
    es: "Mi papá",
    ejemploGn: "Che túva oipytyvõ chéve.",
    ejemploEs: "Mi papá me ayuda.",
    nota: "Vocabulario familiar."
  },
  {
    gn: "mbo'epy",
    es: "Tarea / Lección",
    ejemploGn: "Ajapo che mbo'epy ka'arúpe.",
    ejemploEs: "Hago mi tarea por la tarde.",
    nota: "Útil para consignas escolares."
  },
  {
    gn: "ñepyrũ",
    es: "Comenzar / Empezar",
    ejemploGn: "Ñañepyrũ jajapo pe tembiapo.",
    ejemploEs: "Empecemos a hacer el trabajo.",
    nota: "Verbo para iniciar una actividad o tarea."
  },
  {
    gn: "arandu",
    es: "Sabiduría / Conocimiento",
    ejemploGn: "Ñande ñañemoarandu meme.",
    ejemploEs: "Nosotros nos instruimos siempre.",
    nota: "Vocabulario ligado al estudio y aprendizaje."
  }
];

const STORAGE_KEY = "nee_ai_palabras_limpio_v1";

let modoActual = "traductor";
let respuestaQuizActual = "";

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

function normalizar(texto) {
  return String(texto || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function obtenerPalabras() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const guardadas = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(guardadas)) return [...PALABRAS_BASE];
    return [...guardadas, ...PALABRAS_BASE];
  } catch {
    return [...PALABRAS_BASE];
  }
}

function traducir(texto) {
  const limpio = String(texto || "").trim();
  const consulta = normalizar(limpio);

  if (!consulta) {
    return "Escribe una palabra o toca un chip rápido (mba'eichapa, jasy, escuela o aguyje).";
  }

  const encontrada = obtenerPalabras().find((item) => {
    const gnNorm = normalizar(item.gn);
    const esNorm = normalizar(item.es);
    return (
      gnNorm.includes(consulta) ||
      consulta.includes(gnNorm) ||
      esNorm.includes(consulta)
    );
  });

  if (!encontrada) {
    return `Aún no tengo "${limpio}" registrada. Puedes sumarla desde "+ Palabra".`;
  }

  return [
    `${encontrada.gn} ↔ ${encontrada.es}`,
    `Ejemplo: "${encontrada.ejemploGn}" → "${encontrada.ejemploEs}"`,
    encontrada.nota ? `Nota: ${encontrada.nota}` : ""
  ]
    .filter(Boolean)
    .join("\n");
}

function ayudarTarea(tema) {
  const asunto = String(tema || "").trim() || "vocabulario y saludos en Guaraní";
  return [
    `Guía para tu tarea (${asunto}):`,
    "1. Lee bien lo que pide la consigna.",
    "2. Elige palabras clave en Guaraní (como mba'eichapa, mbo'epy o aguyje).",
    "3. Arma una oración corta y revisa tildes, nasalizaciones y el pusó (')."
  ].join("\n");
}

function mostrarQuiz() {
  if (!salidaRespuesta) return;

  const lista = obtenerPalabras();
  if (!lista.length) {
    salidaRespuesta.textContent = "No hay palabras disponibles para el quiz.";
    return;
  }

  const elegida = lista[Math.floor(Math.random() * lista.length)];
  respuestaQuizActual = elegida.es;

  const opcionesSet = new Set([elegida.es]);
  for (const item of lista) {
    if (opcionesSet.size >= 3) break;
    opcionesSet.add(item.es);
  }

  const opciones = Array.from(opcionesSet).sort(() => Math.random() - 0.5);
  salidaRespuesta.innerHTML = "";

  const pregunta = document.createElement("p");
  pregunta.textContent = `¿Qué significa "${elegida.gn}"?`;
  salidaRespuesta.appendChild(pregunta);

  opciones.forEach((opcion) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "secondary-btn";
    boton.textContent = opcion;

    boton.addEventListener("click", () => {
      const resultado = document.createElement("p");
      resultado.textContent =
        opcion === respuestaQuizActual
          ? `¡Muy bien! "${elegida.gn}" significa "${respuestaQuizActual}".`
          : `Respuesta correcta: "${respuestaQuizActual}".`;
      salidaRespuesta.appendChild(resultado);
    });

    salidaRespuesta.appendChild(boton);
  });
}

function guardarNuevaPalabra() {
  if (!salidaRespuesta) return;

  const gn = nuevaGnInput ? nuevaGnInput.value.trim() : "";
  const es = nuevoEsInput ? nuevoEsInput.value.trim() : "";
  const ejemploGn = nuevoEjemploInput ? nuevoEjemploInput.value.trim() || `${gn}.` : `${gn}.`;

  if (!gn || !es) {
    salidaRespuesta.textContent = "Completa la palabra en Guaraní y su significado.";
    return;
  }

  const nueva = {
    gn,
    es,
    ejemploGn,
    ejemploEs: es,
    nota: "Agregada por el usuario."
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const actuales = raw ? JSON.parse(raw) : [];
    const lista = Array.isArray(actuales) ? actuales : [];
    localStorage.setItem(STORAGE_KEY, JSON.stringify([nueva, ...lista]));
  } catch {
    // Sigue funcionando sin romper si localStorage está restringido
  }

  if (nuevaGnInput) nuevaGnInput.value = "";
  if (nuevoEsInput) nuevoEsInput.value = "";
  if (nuevoEjemploInput) nuevoEjemploInput.value = "";

  salidaRespuesta.textContent = `Guardada: ${gn} ↔ ${es}.`;
}

function setModo(modo) {
  modoActual = modo || "traductor";

  modeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mode === modoActual);
  });

  const esPalabra = modoActual === "palabra";
  if (camposTexto) camposTexto.style.display = esPalabra ? "none" : "block";
  if (camposNuevaPalabra) camposNuevaPalabra.style.display = esPalabra ? "block" : "none";

  const etiquetas = {
    traductor: "Traducir",
    tareas: "Resolver tarea",
    quiz: "Nueva pregunta",
    palabra: "Guardar palabra"
  };

  if (btnAccion) {
    btnAccion.textContent = etiquetas[modoActual] || "Ejecutar";
  }

  if (modoActual === "quiz") {
    mostrarQuiz();
  } else if (salidaRespuesta) {
    salidaRespuesta.textContent = "Tu respuesta aparecerá aquí.";
  }
}

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => setModo(btn.dataset.mode));
});

chipButtons.forEach((chip) => {
  chip.addEventListener("click", () => {
    const palabra = chip.dataset.chip || chip.textContent.trim();
    if (entradaTexto) entradaTexto.value = palabra;
    if (modoActual === "quiz") {
      setModo("traductor");
    }
    if (salidaRespuesta) {
      salidaRespuesta.textContent = traducir(palabra);
    }
  });
});

if (btnAccion) {
  btnAccion.addEventListener("click", () => {
    if (!salidaRespuesta) return;
    if (modoActual === "traductor") {
      salidaRespuesta.textContent = traducir(entradaTexto ? entradaTexto.value : "");
    } else if (modoActual === "tareas") {
      salidaRespuesta.textContent = ayudarTarea(entradaTexto ? entradaTexto.value : "");
    } else if (modoActual === "quiz") {
      mostrarQuiz();
    } else if (modoActual === "palabra") {
      guardarNuevaPalabra();
    }
  });
}

if (btnLimpiar) {
  btnLimpiar.addEventListener("click", () => {
    if (entradaTexto) entradaTexto.value = "";
    if (nuevaGnInput) nuevaGnInput.value = "";
    if (nuevoEsInput) nuevoEsInput.value = "";
    if (nuevoEjemploInput) nuevoEjemploInput.value = "";

    if (modoActual === "quiz") {
      mostrarQuiz();
    } else if (salidaRespuesta) {
      salidaRespuesta.textContent = "Tu respuesta aparecerá aquí.";
    }
  });
}
