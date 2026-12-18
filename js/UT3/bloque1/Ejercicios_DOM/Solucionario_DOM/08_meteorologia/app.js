// Seleccionamos los elementos que usa este ejercicio.
const botonHoy = document.querySelector("#botonHoy");
const botonManana = document.querySelector("#botonManana");
const mensaje = document.querySelector("#mensaje");

function mostrarHoy() {
  // Cambiamos el texto del párrafo que muestra la previsión.
  mensaje.textContent = "Hoy: sol, 22 °C.";
}

function mostrarManana() {
  // Actualizamos ese mismo párrafo con la previsión de mañana.
  mensaje.textContent = "Mañana: lluvia, 16 °C.";
}

// El navegador ejecuta la función correspondiente al hacer clic.
botonHoy.addEventListener("click", mostrarHoy);
botonManana.addEventListener("click", mostrarManana);
