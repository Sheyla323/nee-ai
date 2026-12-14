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
    nota: "Según el contexto, se refiere a la luna o al mes del calendario."
  },
  {
    gn: "escuela",
    es: "Escuela / Mbo'ehao",
    ejemploGn: "Aha mbo'ehápe ko'ẽme.",
    ejemploEs: "Voy a la escuela por la mañana.",
    nota: "En el habla cotidiana se usa 'escuela' y en el ámbito escolar formal 'mbo'ehao'."
  },
  {
    gn: "aguyje",
    es: "Gracias",
    ejemploGn: "Aguyje hetaite ndéve.",
    ejemploEs: "Muchas gracias a ti."
  },
  {
    gn: "pyhare porã",
    es: "Buenas noches",
    ejemploGn: "Pyhare porã, mama.",
    ejemploEs: "Buenas noches, mamá."
  },
  {
    gn: "che sy",
    es: "Mi mamá",
    ejemploGn: "Che sy omba'apo kyre'ỹ.",
    ejemploEs: "Mi mamá trabaja con entusiasmo."
  }
];

const STORAGE_KEY = "nee_ai_palabras_v1";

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

function obtenerDiccionario() {
  try {
    const guardadas = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return [...guardadas, ...PALABRAS_BASE];
  } catch {
    return [...PALABRAS_BASE];
  }
}

function guardarPalabra({ gn, es, ejemploGn }) {
  const palabraGn = gn.trim();
  const significadoEs = es.trim();
  if (!palabraGn || !significadoEs) {
    return {
      ok: false,
      error: "Escribe tanto la palabra/frase en Guaraní como su significado en español."
    };
  }

  const actuales = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  const nueva = {
    gn: palabraGn,
    es: significadoEs,
    ejemploGn: ejemploGn.trim() || `${palabraGn}.`,
    ejemploEs: significadoEs,
    nota: "Guardada en Ñe'ẽ AI."
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify([nueva, ...actuales]));
  return { ok: true, nueva };
}

function traducirTexto(textoCrudo) {
  const texto = textoCrudo.trim().toLowerCase();
  if (!texto) {
    return "Escribe una palabra o toca un ejemplo rápido (mba'eichapa, jasy, escuela o aguyje).";
  }

  const diccionario = obtenerDiccionario();
  const encontrada = diccionario.find(
    (item) =>
      item.gn.toLowerCase().includes(texto) ||
      texto.includes(item.gn.toLowerCase()) ||
      item.es.toLowerCase().includes(texto)
  );

  if (!encontrada) {
    return `Todavía no tengo "${textoCrudo.trim()}" en el diccionario. Puedes agregarla en la pestaña "+ Palabra".`;
  }

  return [
    `Traducción: ${encontrada.gn} ↔ ${encontrada.es}`,
    `Ejemplo: "${encontrada.ejemploGn}" → "${encontrada.ejemploEs}"`,
    encontrada.nota ? `Nota: ${encontrada.nota}` : ""
  ]
    .filter(Boolean)
    .join("\n");
}

function generarAyudaTarea(textoCrudo) {
  const tema = textoCrudo.trim() || "saludos y vocabulario escolar en Guaraní";
  const diccionario = obtenerDiccionario();
  const ejemplos = diccionario
    .slice(0, 3)
    .map((p) => `• ${p.gn} = ${p.es} (Ej: "${p.ejemploGn}")`)
    .join("\n");

  return [
    `Guía paso a paso para tu tarea sobre: ${tema}`,
    "1. Lee bien qué te pide la consigna (traducción, oración, saludo o vocabulario).",
    "2. Apóyate en estas expresiones base:\n" + ejemplos,
    "3. Redacta primero una frase corta y clara, y revisa los acentos y apóstrofos (')."
  ].join("\n");
}

function renderizarQuiz() {
  const diccionario = obtenerDiccionario();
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
  modoActual = nuevoModo;

  modeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mode === nuevoModo);
  });

  const esModoPalabra = nuevoModo === "palabra";
  camposTexto.style.display = esModoPalabra ? "none" : "block";
  camposNuevaPalabra.style.display = esModoPalabra ? "block" : "none";

  const etiquetasBoton = {
    traductor: "Traducir",
    tareas: "Resolver tarea",
    quiz: "Nueva pregunta",
    palabra: "Guardar palabra"
  };

  btnAccion.textContent = etiquetasBoton[nuevoModo] || "Ejecutar";

  if (nuevoModo === "quiz") {
    renderizarQuiz();
  } else {
    salidaRespuesta.textContent = "Tu respuesta aparecerá aquí.";
  }
}

function ejecutarAccionPrincipal() {
  if (modoActual === "traductor") {
    salidaRespuesta.textContent = traducirTexto(entradaTexto.value);
    return;
  }

  if (modoActual === "tareas") {
    salidaRespuesta.textContent = generarAyudaTarea(entradaTexto.value);
    return;
  }

  if (modoActual === "quiz") {
    renderizarQuiz();
    return;
  }

  if (modoActual === "palabra") {
    const resultado = guardarPalabra({
      gn: nuevaGnInput.value,
      es: nuevoEsInput.value,
      ejemploGn: nuevoEjemploInput.value
    });

    if (!resultado.ok) {
      salidaRespuesta.textContent = resultado.error;
      return;
    }

    nuevaGnInput.value = "";
    nuevoEsInput.value = "";
    nuevoEjemploInput.value = "";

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
    entradaTexto.value = palabra;
    if (modoActual === "quiz") {
      cambiarModo("traductor");
    }
    salidaRespuesta.textContent = traducirTexto(palabra);
  });
});

btnAccion.addEventListener("click", ejecutarAccionPrincipal);

btnLimpiar.addEventListener("click", () => {
  entradaTexto.value = "";
  nuevaGnInput.value = "";
  nuevoEsInput.value = "";
  nuevoEjemploInput.value = "";
  if (modoActual === "quiz") {
    renderizarQuiz();
  } else {
    salidaRespuesta.textContent = "Tu respuesta aparecerá aquí.";
  }
});
