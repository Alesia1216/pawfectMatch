// Solicitud de impresión
// La primera opción del selector tiene un value vacío. Comprueba cada campo antes de llamar a reset().

// 1. Selecciona los elementos que necesitas.
const formulario = document.querySelector("#formulario");
const campoArchivo = document.querySelector("#archivo");
const campoFormato = document.querySelector("#formato");
const mensaje = document.querySelector("#mensaje");

// 2. Escribe qué ocurre al enviar el formulario.
function procesarSolicitud(evento) {
  evento.preventDefault();

  const archivo = campoArchivo.value.trim();
  const formato = campoFormato.value; // "" si sigue en «Elige una opción»

  // Avisos que indican qué falta. Se hace return antes de reset() para conservar los campos.
  if (archivo === "" && formato === "") {
    mensaje.textContent = "Faltan el nombre del archivo y el formato.";
    return;
  }

  if (archivo === "") {
    mensaje.textContent = "Escribe el nombre del archivo.";
    return;
  }

  if (formato === "") {
    mensaje.textContent = "Elige un formato.";
    return;
  }

  // Datos válidos: confirmamos y restauramos el formulario.
  mensaje.textContent = "Solicitud recibida: " + archivo + " en formato " + formato + ".";
  formulario.reset();
}

// 3. Conecta los eventos que pide el enunciado.
formulario.addEventListener("submit", procesarSolicitud);
