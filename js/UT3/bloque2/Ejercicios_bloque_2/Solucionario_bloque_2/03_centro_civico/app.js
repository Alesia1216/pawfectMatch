// Borrador de una solicitud
// Conecta submit al formulario y click al botón de limpiar. Cada evento puede tener su propia función.

// 1. Selecciona los elementos que necesitas.
const formulario = document.querySelector("#formulario");
const campoSolicitante = document.querySelector("#solicitante");
const campoMotivo = document.querySelector("#motivo");
const botonLimpiar = document.querySelector("#limpiar");
const mensaje = document.querySelector("#mensaje");

// 2. Escribe qué ocurre al enviar el formulario.
function confirmarDatos(evento) {
  evento.preventDefault();

  const solicitante = campoSolicitante.value.trim();
  const motivo = campoMotivo.value.trim();

  if (solicitante === "" && motivo === "") {
    mensaje.textContent = "Escribe el nombre de la persona y el motivo de la solicitud.";
    return;
  }

  if (solicitante === "") {
    mensaje.textContent = "Escribe el nombre de la persona.";
    return;
  }

  if (motivo === "") {
    mensaje.textContent = "Escribe el motivo de la solicitud.";
    return;
  }

  mensaje.textContent = "Solicitud de " + solicitante + ": " + motivo + ".";
  formulario.reset();
}

// Limpiar no valida nada, así que funciona aunque el formulario esté incompleto.
function limpiarCampos() {
  formulario.reset();
  mensaje.textContent = "";
}

// 3. Conecta los eventos que pide el enunciado.
formulario.addEventListener("submit", confirmarDatos);
botonLimpiar.addEventListener("click", limpiarCampos);
