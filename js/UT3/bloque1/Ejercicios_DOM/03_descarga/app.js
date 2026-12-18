// Centro de descargas
// Completa este archivo siguiendo el enunciado de la página.
// Prueba también volver al estado inicial y repetir el recorrido.
// Seleccionamos los elementos que usa este ejercicio.
const botonIniciar = document.querySelector("#botonIniciar");
const botonReintentar = document.querySelector("#botonReintentar");
const botonNueva = document.querySelector("#botonNueva");
const inicio = document.querySelector("#inicio");
const panelError = document.querySelector("#panelError");
const confirmacion = document.querySelector("#confirmacion");
const mensaje = document.querySelector("#mensaje");

function iniciarDescarga() {
  // Ocultamos el inicio y marcamos el mensaje como error.
  inicio.hidden = true;
  panelError.hidden = false;
  confirmacion.hidden = true;
  mensaje.textContent = "No se pudo descargar el archivo.";
  mensaje.classList.add("error");
  mensaje.classList.remove("exito");
  botonReintentar.focus();
}

function reintentarDescarga() {
  // Cambiamos el aviso de error por la confirmación y sus estilos.
  inicio.hidden = true;
  panelError.hidden = true;
  confirmacion.hidden = false;
  mensaje.textContent = "Archivo descargado.";
  mensaje.classList.remove("error");
  mensaje.classList.add("exito");
  botonNueva.focus();
}

function prepararDescarga() {
  // Recuperamos la pantalla inicial y quitamos los colores del aviso.
  inicio.hidden = false;
  panelError.hidden = true;
  confirmacion.hidden = true;
  mensaje.textContent = "Preparado para descargar.";
  mensaje.classList.remove("error");
  mensaje.classList.remove("exito");
  botonIniciar.focus();
}

// El navegador ejecuta la función correspondiente al hacer clic.
botonIniciar.addEventListener("click", iniciarDescarga);
botonReintentar.addEventListener("click", reintentarDescarga);
botonNueva.addEventListener("click", prepararDescarga);