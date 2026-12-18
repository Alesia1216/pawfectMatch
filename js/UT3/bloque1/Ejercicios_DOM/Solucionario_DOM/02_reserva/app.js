// Seleccionamos los elementos que usa este ejercicio.
const botonAbrir = document.querySelector("#botonAbrir");
const botonGuardar = document.querySelector("#botonGuardar");
const botonCancelar = document.querySelector("#botonCancelar");
const solicitud = document.querySelector("#solicitud");
const resultado = document.querySelector("#resultado");
const mensaje = document.querySelector("#mensaje");

function abrirReserva() {
  // Abrimos la solicitud y limpiamos el resultado de la reserva anterior.
  solicitud.hidden = false;
  resultado.hidden = true;
  mensaje.textContent = "Reserva pendiente.";
  mensaje.classList.remove("exito");
}

function guardarReserva() {
  // Cerramos la solicitud y mostramos la confirmación en verde.
  solicitud.hidden = true;
  resultado.hidden = false;
  mensaje.textContent = "Reserva confirmada.";
  mensaje.classList.add("exito");
  botonAbrir.focus();
}

function cancelarReserva() {
  // Cerramos la solicitud y quitamos el estilo de confirmación.
  solicitud.hidden = true;
  resultado.hidden = false;
  mensaje.textContent = "Reserva cancelada.";
  mensaje.classList.remove("exito");
  botonAbrir.focus();
}

// El navegador ejecuta la función correspondiente al hacer clic.
botonAbrir.addEventListener("click", abrirReserva);
botonGuardar.addEventListener("click", guardarReserva);
botonCancelar.addEventListener("click", cancelarReserva);
