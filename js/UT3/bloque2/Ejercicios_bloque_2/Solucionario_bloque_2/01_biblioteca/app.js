// Consulta de disponibilidad
// Escucha submit en el formulario. Lee value dentro de la función que atiende el envío.

// 1. Selecciona los elementos que necesitas.
const formulario = document.querySelector("#formulario");
const campoTitulo = document.querySelector("#titulo");
const mensaje = document.querySelector("#mensaje");

// 2. Escribe qué ocurre al enviar el formulario.
function procesarConsulta(evento) {
  // Cancela el envío habitual para que la página no se recargue.
  evento.preventDefault();

  // value se lee aquí dentro: así obtenemos lo que hay escrito en el momento del envío.
  // trim() quita los espacios de los extremos.
  const titulo = campoTitulo.value.trim();

  if (titulo === "") {
    mensaje.textContent = "Escribe el título del libro";
    return;
  }

  // El título se queda en el campo: no llamamos a reset().
  mensaje.textContent = "Consulta recibida para: " + titulo;
}

// 3. Conecta los eventos que pide el enunciado.
formulario.addEventListener("submit", procesarConsulta);
