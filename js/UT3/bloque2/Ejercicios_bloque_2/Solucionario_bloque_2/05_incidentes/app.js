// Registro de incidencias
// Completa este archivo siguiendo el enunciado de index.html.
// Prueba un envío incompleto y dos altas válidas consecutivas.

const formulario = document.querySelector("#formulario");
const campoAsunto = document.querySelector("#asunto");
const campoPrioridad = document.querySelector("#prioridad");
const mensaje = document.querySelector("#mensaje");
const total = document.querySelector("#total");

// Datos que se conservan entre envíos: van fuera de la función.
const incidencias = [];
let siguienteId = 1;

function guardarIncidencia(asunto, prioridad) {
  const incidencia = {
    id: siguienteId,
    asunto: asunto,
    prioridad: prioridad
  };

  incidencias.push(incidencia);
  siguienteId = siguienteId + 1;
  return incidencia;
}

function procesarAlta(evento) {
  evento.preventDefault();

  const asunto = campoAsunto.value.trim();
  const prioridad = campoPrioridad.value;

  // Envío incompleto: aviso y return. El total no cambia y los campos se conservan.
  if (asunto === "") {
    mensaje.textContent = "Escribe el asunto de la incidencia.";
    return;
  }

  if (prioridad === "") {
    mensaje.textContent = "Elige una prioridad.";
    return;
  }

  const incidencia = guardarIncidencia(asunto, prioridad);
  mensaje.textContent = "Incidencia registrada: #" + incidencia.id + " " + incidencia.asunto + " (" + incidencia.prioridad + ").";
  total.textContent = incidencias.length;
  formulario.reset();

  console.table(incidencias);
}

formulario.addEventListener("submit", procesarAlta);
