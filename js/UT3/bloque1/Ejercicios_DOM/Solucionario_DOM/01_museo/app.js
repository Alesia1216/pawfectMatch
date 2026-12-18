// Seleccionamos los elementos que usa este ejercicio.
const botonPintura = document.querySelector("#botonPintura");
const botonEscultura = document.querySelector("#botonEscultura");
const botonFotografia = document.querySelector("#botonFotografia");
const botonPortada = document.querySelector("#botonPortada");
const portada = document.querySelector("#portada");
const salaPintura = document.querySelector("#salaPintura");
const salaEscultura = document.querySelector("#salaEscultura");
const salaFotografia = document.querySelector("#salaFotografia");
const mensaje = document.querySelector("#mensaje");

function mostrarPintura() {
  // Mostramos solo Pintura y movemos el resaltado a su botón.
  portada.hidden = true;
  salaPintura.hidden = false;
  salaEscultura.hidden = true;
  salaFotografia.hidden = true;
  mensaje.textContent = "Estás en Pintura.";
  botonPintura.classList.add("destacado");
  botonEscultura.classList.remove("destacado");
  botonFotografia.classList.remove("destacado");
}

function mostrarEscultura() {
  // Mostramos solo Escultura y movemos el resaltado a su botón.
  portada.hidden = true;
  salaPintura.hidden = true;
  salaEscultura.hidden = false;
  salaFotografia.hidden = true;
  mensaje.textContent = "Estás en Escultura.";
  botonPintura.classList.remove("destacado");
  botonEscultura.classList.add("destacado");
  botonFotografia.classList.remove("destacado");
}

function mostrarFotografia() {
  // Mostramos solo Fotografía y movemos el resaltado a su botón.
  portada.hidden = true;
  salaPintura.hidden = true;
  salaEscultura.hidden = true;
  salaFotografia.hidden = false;
  mensaje.textContent = "Estás en Fotografía.";
  botonPintura.classList.remove("destacado");
  botonEscultura.classList.remove("destacado");
  botonFotografia.classList.add("destacado");
}

function volverPortada() {
  // Mostramos la portada y quitamos el resaltado de todas las salas.
  portada.hidden = false;
  salaPintura.hidden = true;
  salaEscultura.hidden = true;
  salaFotografia.hidden = true;
  mensaje.textContent = "Estás en la portada.";
  botonPintura.classList.remove("destacado");
  botonEscultura.classList.remove("destacado");
  botonFotografia.classList.remove("destacado");
}

// El navegador ejecuta la función correspondiente al hacer clic.
botonPintura.addEventListener("click", mostrarPintura);
botonEscultura.addEventListener("click", mostrarEscultura);
botonFotografia.addEventListener("click", mostrarFotografia);
botonPortada.addEventListener("click", volverPortada);
