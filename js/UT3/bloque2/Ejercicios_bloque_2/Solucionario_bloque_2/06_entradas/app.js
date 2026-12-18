// Control de acreditaciones
// Completa este archivo siguiendo el enunciado de index.html.
// Prueba un envío incompleto y dos altas válidas consecutivas.

const formulario = document.querySelector("#formulario");
const campoPersona = document.querySelector("#persona");
const campoTipo = document.querySelector("#tipo");
const botonLimpiar = document.querySelector("#limpiar");
const mensaje = document.querySelector("#mensaje");
const total = document.querySelector("#total");
const ultima = document.querySelector("#ultima");

// Los códigos empiezan en 100.
const acreditaciones = [];
let siguienteId = 100;

function guardarAcreditacion(persona, tipo) {
  const acreditacion = {
    id: siguienteId,
    persona: persona,
    tipo: tipo
  };

  acreditaciones.push(acreditacion);
  siguienteId = siguienteId + 1;
  return acreditacion;
}

function procesarAlta(evento) {
  evento.preventDefault();

  const persona = campoPersona.value.trim();
  const tipo = campoTipo.value;

  if (persona === "") {
    mensaje.textContent = "Escribe el nombre de la persona.";
    return;
  }

  if (tipo === "") {
    mensaje.textContent = "Elige un tipo de acreditación.";
    return;
  }

  const acreditacion = guardarAcreditacion(persona, tipo);
  mensaje.textContent = "Acreditación expedida a " + acreditacion.persona + " (" + acreditacion.tipo + ").";
  total.textContent = acreditaciones.length;
  ultima.textContent = acreditacion.id;
  formulario.reset();

  console.table(acreditaciones);
}

// Solo restaura los campos y borra el mensaje: total y último código no se tocan.
function limpiarCampos() {
  formulario.reset();
  mensaje.textContent = "";
}

formulario.addEventListener("submit", procesarAlta);
botonLimpiar.addEventListener("click", limpiarCampos);
