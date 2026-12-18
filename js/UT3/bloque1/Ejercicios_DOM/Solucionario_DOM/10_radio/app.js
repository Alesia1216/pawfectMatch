// Seleccionamos los elementos que usa este ejercicio.
const botonEncender = document.querySelector("#botonEncender");
const mensaje = document.querySelector("#mensaje");

function encenderRadio() {
  // Cambiamos el texto del mensaje cuando se pulsa Encender.
  mensaje.textContent = "Radio encendida.";
}

// El navegador ejecuta la función correspondiente al hacer clic.
botonEncender.addEventListener("click", encenderRadio);
