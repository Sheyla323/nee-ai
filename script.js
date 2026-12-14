const diccionario = {
  "mba'eichapa": {
    traduccion: "¿Cómo estás? / ¿Qué tal?",
    ejemplo: "Mba'eichapa che irũ, ¿cómo andás hoy?"
  },
  "jasy": {
    traduccion: "Luna / Mes",
    ejemplo: "Pyharekue oĩ jasy mimbi (De noche hay luna brillante)."
  },
  "escuela": {
    traduccion: "Mbo'ehaópe / Mbo'ehao",
    ejemplo: "Aha mbo'ehaópe káda ára (Voy a la escuela todos los días)."
  },
  "aguyje": {
    traduccion: "¡Gracias!",
    ejemplo: "Aguyje pende pytyvõre (¡Gracias por su ayuda!)."
  }
};

const quizPreguntas = [
  {
    pregunta: "¿Qué significa \"aguyje\" en guaraní?",
    opciones: ["Gracias", "Agua", "Mañana"],
    correcta: 0
  },
  {
    pregunta: "¿Cómo se dice \"luna\" en guaraní?",
    opciones: ["Kuña", "Jasy", "Kavaju"],
    correcta: 1
  }
];

function traducirPalabra(textoIngresado, direccion = "gn-es") {
  const clave = (textoIngresado || "").trim().toLowerCase();
  if (!clave) return null;

  if (diccionario[clave]) {
    return diccionario[clave];
  }

  for (const [guarani, datos] of Object.entries(diccionario)) {
    if (datos.traduccion.toLowerCase().includes(clave)) {
      return {
        traduccion: guarani,
        ejemplo: datos.ejemplo
      };
    }
  }

  return {
    traduccion: `Palabra "${textoIngresado.trim()}" en revisión para Ñe'ẽ AI`,
    ejemplo: "Pronto podrás sumar más vocabulario con el botón + Palabra."
  };
}

document.addEventListener("DOMContentLoaded", () => {
  const input = document.querySelector("input, textarea");
  const botones = Array.from(document.querySelectorAll("button"));
  const botonTraducir = botones.find((b) =>
    b.textContent.toLowerCase().includes("traducir")
  );
  const botonesEjemplo = botones.filter((b) =>
    ["mba'eichapa", "jasy", "escuela", "aguyje"].includes(
      b.textContent.trim().toLowerCase()
    )
  );

  const salida = document.createElement("div");
  salida.className = "feedback";
  if (botonTraducir && botonTraducir.parentElement) {
    botonTraducir.parentElement.appendChild(salida);
  }

  const mostrarResultado = (texto) => {
    if (!texto) return;
    const res = traducirPalabra(texto);
    if (!res) return;
    salida.innerHTML = `<div class="ok">${res.traduccion}</div><p>${res.ejemplo}</p>`;
  };

  botonesEjemplo.forEach((btn) => {
    btn.addEventListener("click", () => {
      const palabra = btn.textContent.trim();
      if (input) input.value = palabra;
      mostrarResultado(palabra);
    });
  });

  if (botonTraducir) {
    botonTraducir.addEventListener("click", () => {
      mostrarResultado(input ? input.value : "");
    });
  }
});
