const mostrador = document.querySelector("#mostrador");
const botonesDelPuesto = [...mostrador.querySelectorAll("[data-articulo]")];
const muestraDelPuesto = mostrador.querySelector(".muestra");
const tituloDelPuesto = mostrador.querySelector(".muestra__titulo");
const pistaDelPuesto = mostrador.querySelector(".muestra__pista");
const enlaceDelPuesto = mostrador.querySelector(".muestra__ficha");
const botonDePrueba = mostrador.querySelector(".muestra__accion");
const respuestaDelPuesto = mostrador.querySelector(".muestra__respuesta");
const vozDelOso = mostrador.querySelector(".oso-del-mostrador p");
const botonDelOso = document.querySelector(".oso-anfitrion");
const saludoDelOso = document.querySelector(".oso-saludo");
const exhibidores = [...mostrador.querySelectorAll("[data-muestra]")];

const letreros = {
  modamod: {
    pista: ["Cambiá el color de una remera de muestra.", "Change the color of a sample shirt."],
    accion: ["Cambiar tinte", "Change dye"],
    pasos: [
      ["Tinte frambuesa.", "Raspberry dye."],
      ["Tinte turquesa.", "Turquoise dye."],
      ["Tinte mostaza.", "Mustard dye."]
    ],
    oso: ["¡Dale un toque de color!", "Give it some color!"]
  },
  caras: {
    pista: ["Pasá de una expresión a otra en la pantalla.", "Cycle through expressions on the screen."],
    accion: ["Cambiar expresión", "Change expression"],
    pasos: [
      ["Cara neutral.", "Neutral face."],
      ["Cara sorprendida.", "Surprised face."],
      ["Cara feliz.", "Happy face."]
    ],
    oso: ["Esa cara la vi en el espejo.", "I’ve seen that face in the mirror."]
  },
  festiva: {
    pista: ["Hay un regalo con tu nombre abajo del árbol.", "There’s a gift with your name on it under the tree."],
    accion: ["Abrir regalo", "Open gift"],
    alterna: ["Cerrar regalo", "Close gift"],
    pasos: [["El regalo está cerrado.", "The gift is closed."], ["¡Adentro había una estrella!", "There’s a star inside!"]],
    oso: ["¡Ese paquete es para vos!", "That one’s for you!"]
  },
  gachahope: {
    pista: ["Probá la perilla con una ficha de muestra.", "Try the knob with a sample token."],
    accion: ["Girar perilla", "Turn the knob"],
    pasos: [
      ["La máquina está lista.", "The machine is ready."],
      ["Salió una cápsula común.", "A common capsule dropped."],
      ["Salió una cápsula rara.", "A rare capsule dropped."],
      ["Salió una cápsula épica.", "An epic capsule dropped."]
    ],
    oso: ["¡Escuché caer la cápsula!", "I heard that capsule drop!"]
  },
  mobon: {
    pista: ["Probá cómo se mueve la forma de araña.", "Try moving in spider form."],
    accion: ["Trepar la pared", "Climb the wall"],
    alterna: ["Bajar al piso", "Return to the ground"],
    pasos: [["La araña está al pie de la pared.", "The spider is at the foot of the wall."], ["¡La araña llegó arriba!", "The spider made it to the top!"]],
    oso: ["¡Mirá cómo trepa!", "Look at it climb!"]
  },
  "event-king": {
    pista: ["Poné en marcha la cuenta regresiva de la arena.", "Start the arena countdown."],
    accion: ["Largar la cuenta", "Start countdown"],
    pasos: [["La arena está en espera.", "The arena is on standby."], ["¡Arrancó el evento!", "The event has started!"]],
    oso: ["¡Que empiece el juego!", "Let the game begin!"]
  }
};

const bienvenida = ["¿Qué querés probar?", "What would you like to try?"];
const saludo = ["¡Pasá! Hay muestras en el mostrador.", "Come on in! Try the samples at the counter."];
const radioPrendida = ["¡Qué buen tema!", "That’s a good tune!"];
let articulo = "modamod";
let paso = 0;
let pasoUsado = false;
let cuenta = null;
let temporizador;
let fraseDelOso = bienvenida;
let saludoActivo = false;

function decir(texto) {
  return texto[document.documentElement.lang === "en" ? 1 : 0];
}

function reaccionar(elemento, fotogramas) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (const animacion of elemento.getAnimations()) animacion.cancel();
  elemento.animate(fotogramas, { duration: 420, easing: "ease-out" });
}

function reaccionDelOso(frase) {
  fraseDelOso = frase;
  vozDelOso.textContent = decir(frase);
  reaccionar(mostrador.querySelector(".oso-del-mostrador img"), [
    { transform: "rotate(0)" }, { transform: "translateY(-8px) rotate(-10deg)" }, { transform: "rotate(0)" }
  ]);
}

function actualizarMuestra() {
  const letrero = letreros[articulo];
  muestraDelPuesto.dataset.paso = paso;
  pistaDelPuesto.textContent = decir(letrero.pista);
  botonDePrueba.textContent = decir(paso && letrero.alterna ? letrero.alterna : letrero.accion);
  botonDePrueba.disabled = cuenta !== null;
  respuestaDelPuesto.textContent = cuenta !== null ? String(cuenta) : pasoUsado ? decir(letrero.pasos[paso]) : "";
  mostrador.querySelector(".arena-reloj").textContent = cuenta ?? (paso === 1 && articulo === "event-king" ? "!" : "—");
  vozDelOso.textContent = decir(fraseDelOso);
  if (saludoActivo) saludoDelOso.textContent = decir(saludo);
}

function elegirArticulo(boton) {
  clearInterval(temporizador);
  cuenta = null;
  articulo = boton.dataset.articulo;
  paso = 0;
  pasoUsado = false;
  for (const opcion of botonesDelPuesto) opcion.setAttribute("aria-pressed", String(opcion === boton));
  for (const escena of exhibidores) escena.hidden = escena.dataset.muestra !== articulo;
  tituloDelPuesto.textContent = boton.querySelector("strong").textContent;
  enlaceDelPuesto.href = boton.dataset.ficha;
  actualizarMuestra();
  reaccionDelOso(letreros[articulo].oso);
}

for (const boton of botonesDelPuesto) {
  boton.addEventListener("click", () => elegirArticulo(boton));
}

botonDePrueba.addEventListener("click", () => {
  pasoUsado = true;
  const letrero = letreros[articulo];
  if (articulo === "event-king") {
    paso = 0;
    cuenta = 3;
    actualizarMuestra();
    temporizador = setInterval(() => {
      cuenta -= 1;
      if (cuenta === 0) {
        clearInterval(temporizador);
        cuenta = null;
        paso = 1;
        reaccionDelOso(letrero.oso);
      }
      actualizarMuestra();
    }, 850);
    return;
  }
  paso = articulo === "gachahope"
    ? 1 + (paso % (letrero.pasos.length - 1))
    : (paso + 1) % letrero.pasos.length;
  actualizarMuestra();
  reaccionDelOso(letrero.oso);
  reaccionar(exhibidores.find(escena => !escena.hidden), [
    { scale: 1 }, { scale: 1.04 }, { scale: 1 }
  ]);
});

botonDelOso.addEventListener("click", () => {
  saludoActivo = true;
  saludoDelOso.textContent = decir(saludo);
  saludoDelOso.hidden = false;
  reaccionar(botonDelOso, [
    { transform: "rotate(0)" }, { transform: "rotate(-3deg) translateY(-5px)" }, { transform: "rotate(0)" }
  ]);
});

document.getElementById("radio").addEventListener("play", () => reaccionDelOso(radioPrendida));
document.addEventListener("idioma", actualizarMuestra);
for (const enlace of document.querySelectorAll("[data-mostrador]")) enlace.hash = "mostrador";
mostrador.classList.add("mostrador--activo");
actualizarMuestra();
