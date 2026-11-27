const INGLES = {
  "estado-festiva": "Alpha testing",
  "gancho-festiva": "Send a present to someone in your world.",
  "detalle-festiva": "Pick a recipient and leave the package on their Gift Rug. Set the scene with a modular tree and garlands, or put together a wedding or a party.",
  "votar-festiva": "I’m interested",
  "estado-gachahope": "In development",
  "gancho-gachahope": "Turn the knob and the prize drops out.",
  "detalle-gachahope": "Stock prizes by rarity, set the price in tokens or other items, and restock your shop. Customize the cabinet and its display.",
  "votar-gachahope": "I’m interested",
  "estado-faces": "Beta testing",
  "gancho-faces": "Draw an expression and use it on your character.",
  "detalle-faces": "Edit eyes and mouths in game, animate them, and save the expression to your emote wheel. You can also import PNGs or GIFs and make animated signs.",
  "votar-faces": "I’m interested",
  "estado-mobon": "In development",
  "gancho-mobon": "Become a mob and try its abilities.",
  "detalle-mobon": "Take a sample, run it through the lab, and try the spider form to climb walls. Your journal records your discoveries.",
  "votar-mobon": "I’m interested",
  "estado-event-king": "In development",
  "gancho-event-king": "From sign-ups to the minigame, on your server.",
  "detalle-event-king": "Players sign up from the event board. Use the control panel to set up teams, kits, arenas, and sequences, then start the event.",
  "votar-event-king": "I’m interested",
  "idea-titulos": "Achievements you can show off on the server.",
  "votar-titulos": "I’m interested",
  "idea-mate-delight": "Prepare and share mate in Minecraft.",
  "votar-mate-delight": "I’m interested",
  "idea-miradas": "Auras triggered by looking at a target.",
  "votar-miradas": "I’m interested",
  "idea-terraformer": "Study a biome and recreate it somewhere else.",
  "votar-terraformer": "I’m interested",
  "saltar": "Skip to content",
  "menu-votos": "Vote",
  "plataforma": "Minecraft Java / Fabric",
  "titulo": "The mod<br>bazaar",
  "bajada": "Clothes for your character, parties for your world, and events to play on your server.",
  "descarga": "Download ModaMod",
  "explorar": "Explore mods",
  "pie-foto": "ModaMod in Minecraft",
  "catalogo": "Mods in the bazaar",
  "moda-estado": "Alpha available",
  "moda-gancho": "Print your own image and wear it on a shirt.",
  "moda-detalle": "Choose the cut, dye the fabric, and print it with the heat press. Layer your clothes and save the whole outfit.",
  "curseforge": "Download on CurseForge",
  "requisitos": "Requirements",
  "req-detalle": "Fabric API, Trinkets, and GeckoLib. For multiplayer, install it on both the client and the server.",
  "desarrollo": "In development",
  "pregunta": "Which one would you try?",
  "ideas": "Workshop ideas",
  "comunidad": "Meet at the bazaar",
  "invitacion": "Bring a mod idea, share your outfit, or ask about testing.",
  "discord": "Join Discord",
  "creditos": "Thanks for supporting the workshop",
  "agradecimientos": "Roger and Sosbaldo helped cover the AI costs. Rozsier and Galvhiar opened their server to test ModaMod.",
  "autoria": "Designed by El Hope-san with AI assistance for code and art. Radio music made with Suno. ModaMod is MIT."
};

// Los textos que arman los scripts (votos y radio), en los dos idiomas.
const FRASES = {
  es: { quieren: "lo quieren", anotado: "✔ Anotado", almuerzo: "El oso se fue a almorzar", radio: "Radio del bazar",
        prender: "Prender la radio", siguiente: "Siguiente tema", apagar: "Apagar la radio",
        boton: "EN", botonTitulo: "Switch to English" },
  en: { quieren: "want it", anotado: "✔ Counted", almuerzo: "The bear went out for lunch", radio: "Bazaar radio",
        prender: "Turn the radio on", siguiente: "Next track", apagar: "Turn the radio off",
        boton: "ES", botonTitulo: "Cambiar a español" },
};

const descripciones = [...document.querySelectorAll("[data-alt-en], [data-label-en]")].map(el => {
  const attr = el.hasAttribute("data-alt-en") ? "alt" : "aria-label";
  const ingles = el.dataset.altEn ?? el.dataset.labelEn;
  return { el, attr, ingles, espanol: el.getAttribute(attr) };
});

const ESPANOL = {};
for (const el of document.querySelectorAll("[data-i18n]")) ESPANOL[el.dataset.i18n] = el.innerHTML;

function idiomaInicial() {
  try {
    const guardado = localStorage.getItem("idioma");
    if (guardado === "es" || guardado === "en") return guardado;
  } catch { /* sin almacenamiento: se elige por el navegador */ }
  return (navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en";
}
let idioma = idiomaInicial();

window.frase = clave => FRASES[idioma][clave];

function aplicar() {
  document.documentElement.lang = idioma;
  for (const el of document.querySelectorAll("[data-i18n]")) {
    const t = idioma === "en" ? INGLES[el.dataset.i18n] : ESPANOL[el.dataset.i18n];
    if (t !== undefined) el.innerHTML = t;
  }
  for (const { el, attr, ingles, espanol } of descripciones) {
    el.setAttribute(attr, idioma === "en" ? ingles : espanol);
  }
  document.title = idioma === "en" ? "El Hope-san | Minecraft Mod Bazaar" : "El Hope-san | Bazar de mods de Minecraft";
  const boton = document.querySelector(".boton--idioma");
  boton.textContent = frase("boton");
  boton.title = frase("botonTitulo");
  boton.lang = idioma === "en" ? "es" : "en";
  document.dispatchEvent(new Event("idioma"));
}

document.querySelector(".boton--idioma").addEventListener("click", () => {
  idioma = idioma === "es" ? "en" : "es";
  try { localStorage.setItem("idioma", idioma); } catch { /* sin almacenamiento: dura hasta recargar */ }
  aplicar();
});
aplicar();
