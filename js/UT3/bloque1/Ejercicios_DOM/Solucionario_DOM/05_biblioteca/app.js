// Seleccionamos los elementos que usa este ejercicio.
const botonVer = document.querySelector("#botonVer");
const botonCerrar = document.querySelector("#botonCerrar");
const ficha = document.querySelector("#ficha");
const mensaje = document.querySelector("#mensaje");

function mostrarPrestamo() {
  // Mostramos la ficha y destacamos el botón que la abre.
  ficha.hidden = false;
  mensaje.textContent = "La ficha está abierta.";
  botonVer.classList.add("destacado");
}

function cerrarFicha() {
  // Ocultamos la ficha y devolvemos el foco al botón que la abre.
  ficha.hidden = true;
  mensaje.textContent = "La ficha está cerrada.";
  botonVer.classList.remove("destacado");
  botonVer.focus();
}

// El navegador ejecuta la función correspondiente al hacer clic.
botonVer.addEventListener("click", mostrarPrestamo);
botonCerrar.addEventListener("click", cerrarFicha);
