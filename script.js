const PALABRAS_BASE = [
  {
    gn: "mba'eichapa",
    es: "¿Cómo estás? / ¿Qué tal?",
    ejemploGn: "Mba'eichapa che irũ?",
    ejemploEs: "¿Cómo estás, mi amigo/a?"
  },
  {
    gn: "jasy",
    es: "Luna / Mes",
    ejemploGn: "Ohesape porã pe jasy.",
    ejemploEs: "Brilla lindo la luna."
  },
  {
    gn: "escuela",
    es: "Escuela / Mbo'ehao",
    ejemploGn: "Aha mbo'ehápe ko'ẽme.",
    ejemploEs: "Voy a la escuela por la mañana."
  },
  {
    gn: "aguyje",
    es: "Gracias",
    ejemploGn: "Aguyje hetaite ndéve.",
    ejemploEs: "Muchas gracias a ti."
  }
];

const STORAGE_KEY = "nee_ai_palabras_85";

let modoActual = "traductor";
let respuestaCorrectaQuiz = "";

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

function obtenerPalabras() {
  try {
    const extra = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return [...extra, ...PALABRAS_BASE];
  } catch {
    return [...PALABRAS_BASE];
  }
}

function traducir(texto) {
  const consulta = texto.trim().toLowerCase();
  if (!consulta) {
    return "Escribe o elige mba'eichapa, jasy, escuela o aguyje.";
  }

  const lista = obtenerPalabras();
  const encontrada = lista.find(
    (p) =>
      p.gn.toLowerCase().includes(consulta) ||
      p.es.toLowerCase().includes(consulta)
  );

  if (!encontrada) {
    return `No encontré "${texto}" todavía. Puedes agregarla en + Palabra.`;
  }

  return `${encontrada.gn} = ${encontrada.es} | Ejemplo: "${encontrada.ejemploGn}" (${encontrada.ejemploEs})`;
}

function ayudarTarea(tema) {
  const asunto = tema.trim() || "vocabulario en Guaraní";
  return `Guía para "${asunto}": 1) Identifica la palabra clave. 2) Usa ejemplos como mba'eichapa (¿cómo estás?) o aguyje (gracias). 3) Escribe una frase corta y revisa los acentos y el pusó (').`;
}

function mostrarQuiz() {
  const lista = obtenerPalabras();
  const item = lista[Math.floor(Math.random() * lista.length)];
  respuestaCorrectaQuiz = item.es;

  const otras = lista
    .filter((p) => p.es !== item.es)
    .slice(0, 2)
    .map((p) => p.es);

  const opciones = [item.es, ...otras].sort(() => Math.random() - 0.5);

  salidaRespuesta.innerHTML = "";
  const pregunta = document.createElement("p");
  pregunta.textContent = `¿Qué significa "${item.gn}"?`;
  salidaRespuesta.appendChild(pregunta);

  opciones.forEach((op) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "secondary-btn";
    b.textContent = op;
    b.addEventListener("click", () => {
      const r = document.createElement("p");
      r.textContent =
        op === respuestaCorrectaQuiz
          ? `¡Correcto! "${item.gn}" significa "${respuestaCorrectaQuiz}".`
          : `Respuesta correcta: "${respuestaCorrectaQuiz}".`;
      salidaRespuesta.appendChild(r);
    });
    salidaRespuesta.appendChild(b);
  });
}

function guardarNuevaPalabra() {
  const gn = nuevaGnInput.value.trim();
  const es = nuevoEsInput.value.trim();
  const ejemploGn = nuevoEjemploInput.value.trim() || `${gn}.`;

  if (!gn || !es) {
    salidaRespuesta.textContent = "Completa la palabra en Guaraní y su significado.";
    return;
  }

  const actual = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  actual.unshift({ gn, es, ejemploGn, ejemploEs: es });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(actual));

  nuevaGnInput.value = "";
  nuevoEsInput.value = "";
  nuevoEjemploInput.value = "";
  salidaRespuesta.textContent = `Guardada: ${gn} = ${es}.`;
}

function setModo(modo) {
  modoActual = modo;
  modeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mode === modo);
  });

  const esPalabra = modo === "palabra";
  camposTexto.style.display = esPalabra ? "none" : "block";
  camposNuevaPalabra.style.display = esPalabra ? "block" : "none";

  const labels = {
    traductor: "Traducir",
    tareas: "Resolver tarea",
    quiz: "Nueva pregunta",
    palabra: "Guardar palabra"
  };
  btnAccion.textContent = labels[modo] || "Ejecutar";

  if (modo === "quiz") {
    mostrarQuiz();
  } else {
    salidaRespuesta.textContent = "Tu respuesta aparecerá aquí.";
  }
}

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => setModo(btn.dataset.mode));
});

chipButtons.forEach((chip) => {
  chip.addEventListener("click", () => {
    const palabra = chip.dataset.chip || chip.textContent.trim();
    entradaTexto.value = palabra;
    if (modoActual === "quiz") {
      setModo("traductor");
    }
    salidaRespuesta.textContent = traducir(palabra);
  });
});

btnAccion.addEventListener("click", () => {
  if (modoActual === "traductor") {
    salidaRespuesta.textContent = traducir(entradaTexto.value);
  } else if (modoActual === "tareas") {
    salidaRespuesta.textContent = ayudarTarea(entradaTexto.value);
  } else if (modoActual === "quiz") {
    mostrarQuiz();
  } else if (modoActual === "palabra") {
    guardarNuevaPalabra();
  }
});

btnLimpiar.addEventListener("click", () => {
  entradaTexto.value = "";
  nuevaGnInput.value = "";
  nuevoEsInput.value = "";
  nuevoEjemploInput.value = "";
  if (modoActual === "quiz") {
    mostrarQuiz();
  } else {
    salidaRespuesta.textContent = "Tu respuesta aparecerá aquí.";
  }
});
