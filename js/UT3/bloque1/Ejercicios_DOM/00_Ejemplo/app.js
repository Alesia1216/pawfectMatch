// Buscamos los elementos por su id y guardamos el mensaje inicial.
const tarjeta = document.querySelector("#tarjeta");
const mensaje = document.querySelector("#mensaje");
const panelAyuda = document.querySelector("#panel-ayuda");
const botonAbrir = document.querySelector("#abrir-ayuda");
const botonCerrar = document.querySelector("#cerrar-ayuda");
const mensajeInicial = mensaje.textContent;

function mostrarAyuda() {
  // Mostramos el panel, cambiamos el mensaje y resaltamos la tarjeta.
  panelAyuda.hidden = false;
  mensaje.textContent = "El panel de ayuda está abierto.";
  tarjeta.classList.add("ayuda-activa");
  botonAbrir.setAttribute("aria-expanded", "true");
}

function cerrarAyuda() {
  // Recuperamos el estado inicial y devolvemos el foco a «Mostrar ayuda».
  panelAyuda.hidden = true;
  mensaje.textContent = mensajeInicial;
  tarjeta.classList.remove("ayuda-activa");
  botonAbrir.setAttribute("aria-expanded", "false");
  botonAbrir.focus();
}

// Cada botón ejecuta su función cuando recibe un clic.
botonAbrir.addEventListener("click", mostrarAyuda);
botonCerrar.addEventListener("click", cerrarAyuda);
