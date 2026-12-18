// Seleccionamos los elementos que usa este ejercicio.
const botonVer = document.querySelector("#botonVer");
const botonOcultar = document.querySelector("#botonOcultar");
const ingredientes = document.querySelector("#ingredientes");

function mostrarIngredientes() {
  // Ponemos hidden a false para mostrar la lista.
  ingredientes.hidden = false;
}

function ocultarIngredientes() {
  // Ponemos hidden a true para volver a ocultar la lista.
  ingredientes.hidden = true;
}

// El navegador ejecuta la función correspondiente al hacer clic.
botonVer.addEventListener("click", mostrarIngredientes);
botonOcultar.addEventListener("click", ocultarIngredientes);
