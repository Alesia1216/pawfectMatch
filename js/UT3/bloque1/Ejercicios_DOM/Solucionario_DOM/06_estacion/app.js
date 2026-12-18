// Seleccionamos los elementos que usa este ejercicio.
const botonAndenUno = document.querySelector("#botonAndenUno");
const botonAndenDos = document.querySelector("#botonAndenDos");
const salidasAndenUno = document.querySelector("#salidasAndenUno");
const salidasAndenDos = document.querySelector("#salidasAndenDos");

function mostrarAndenUno() {
  // Mostramos las salidas del andén 1 y ocultamos las del andén 2.
  salidasAndenUno.hidden = false;
  salidasAndenDos.hidden = true;
}

function mostrarAndenDos() {
  // Mostramos las salidas del andén 2 y ocultamos las del andén 1.
  salidasAndenUno.hidden = true;
  salidasAndenDos.hidden = false;
}

// El navegador ejecuta la función correspondiente al hacer clic.
botonAndenUno.addEventListener("click", mostrarAndenUno);
botonAndenDos.addEventListener("click", mostrarAndenDos);
