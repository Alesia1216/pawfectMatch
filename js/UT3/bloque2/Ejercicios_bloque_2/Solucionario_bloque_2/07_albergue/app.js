// Recepción de reservas
// Completa este archivo siguiendo el enunciado de index.html.
// Prueba un envío incompleto y dos altas válidas consecutivas.

const formulario = document.querySelector("#formulario");
const campoHuesped = document.querySelector("#huesped");
const campoHabitacion = document.querySelector("#habitacion");
const botonLimpiar = document.querySelector("#limpiar");
const mensaje = document.querySelector("#mensaje");
const total = document.querySelector("#total");

const reservas = [];
let siguienteId = 1;

function guardarReserva(huesped, habitacion) {
  const reserva = {
    id: siguienteId,
    huesped: huesped,
    habitacion: habitacion
  };

  reservas.push(reserva);
  siguienteId = siguienteId + 1;
  return reserva;
}

// Antes de aplicar una clase se quita la anterior, para que nunca convivan las dos.
function mostrarError(texto) {
  mensaje.classList.remove("aviso-exito");
  mensaje.classList.add("aviso-error");
  mensaje.textContent = texto;
}

function mostrarExito(texto) {
  mensaje.classList.remove("aviso-error");
  mensaje.classList.add("aviso-exito");
  mensaje.textContent = texto;
}

function procesarReserva(evento) {
  evento.preventDefault();

  const huesped = campoHuesped.value.trim();
  const habitacion = campoHabitacion.value;

  if (huesped === "") {
    mostrarError("Escribe el nombre del huésped.");
    return;
  }

  if (habitacion === "") {
    mostrarError("Elige un tipo de habitación.");
    return;
  }

  const reserva = guardarReserva(huesped, habitacion);
  mostrarExito("Reserva confirmada con id " + reserva.id + " para " + reserva.huesped + ".");
  total.textContent = reservas.length;
  formulario.reset();

  console.table(reservas);
}

// Borra el mensaje y quita ambas clases. Las reservas y el total se conservan.
function limpiarCampos() {
  formulario.reset();
  mensaje.textContent = "";
  mensaje.classList.remove("aviso-error", "aviso-exito");
}

formulario.addEventListener("submit", procesarReserva);
botonLimpiar.addEventListener("click", limpiarCampos);
