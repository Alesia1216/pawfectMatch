// Inscripciones en una feria
// Completa este archivo siguiendo el enunciado de index.html.
// Prueba un envío incompleto y dos altas válidas consecutivas.

const formulario = document.querySelector("#formulario");
const campoParticipante = document.querySelector("#participante");
const campoModalidad = document.querySelector("#modalidad");
const botonLimpiar = document.querySelector("#limpiar");
const mensaje = document.querySelector("#mensaje");
const total = document.querySelector("#total");
const presenciales = document.querySelector("#presenciales");
const online = document.querySelector("#online");

const inscripciones = [];
let siguienteId = 1;
let totalPresenciales = 0;
let totalOnline = 0;

function guardarInscripcion(participante, modalidad) {
  const inscripcion = {
    id: siguienteId,
    participante: participante,
    modalidad: modalidad
  };

  inscripciones.push(inscripcion);
  siguienteId = siguienteId + 1;
  return inscripcion;
}

function procesarInscripcion(evento) {
  evento.preventDefault();

  const participante = campoParticipante.value.trim();
  const modalidad = campoModalidad.value;

  if (participante === "") {
    mensaje.textContent = "Escribe el nombre del participante.";
    return;
  }

  if (modalidad === "") {
    mensaje.textContent = "Elige una modalidad.";
    return;
  }

  const inscripcion = guardarInscripcion(participante, modalidad);

  // El total sale del array; cada modalidad tiene su propio contador y solo sube el elegido.
  if (inscripcion.modalidad === "Presencial") {
    totalPresenciales = totalPresenciales + 1;
  } else {
    totalOnline = totalOnline + 1;
  }

  total.textContent = inscripciones.length;
  presenciales.textContent = totalPresenciales;
  online.textContent = totalOnline;

  mensaje.textContent = "Inscripción confirmada: " + inscripcion.participante + " (" + inscripcion.modalidad + ").";
  formulario.reset();

  console.table(inscripciones);
}

// Vacía el borrador y el aviso. Registros y contadores se conservan.
function limpiarCampos() {
  formulario.reset();
  mensaje.textContent = "";
}

formulario.addEventListener("submit", procesarInscripcion);
botonLimpiar.addEventListener("click", limpiarCampos);
