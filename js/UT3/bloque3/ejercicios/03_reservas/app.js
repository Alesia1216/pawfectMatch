// 03 · Reservas de salas — Cierre de grupo
// Solución comentada. Usa el HTML y CSS de la práctica original.

const vistaListado = document.querySelector("#vista-listado");
const vistaFormulario = document.querySelector("#vista-formulario");
const botonAnadir = document.querySelector("#anadir");
const formulario = document.querySelector("#formulario");
const campoNombre = document.querySelector("#nombre");
const campoCategoria = document.querySelector("#categoria");
const botonCancelar = document.querySelector("#cancelar");
const avisoFormulario = document.querySelector("#aviso-formulario");
const estadoListado = document.querySelector("#estado-listado");

// Cada registro tendrá id, nombre y categoria. Guarda en categoria el valor de «Sala».
const registros = [];
let siguienteId = 1;

function mostrarFormulario() {
  vistaListado.hidden = true;
  vistaFormulario.hidden = false;
}

function volverAlListado() {
  // Limpiamos el borrador y mostramos el listado.
  formulario.reset();
  vistaFormulario.hidden = true;
  vistaListado.hidden = false;
  avisoFormulario.textContent = "";
}

function guardarRegistro(evento) {
  evento.preventDefault();
  const nombre = campoNombre.value.trim();
  const categoria = campoCategoria.value;

  // Si faltan datos seguimos en la ficha con lo escrito.
  if (nombre === "" || categoria === "") {
    avisoFormulario.textContent = "Completa los dos campos.";
    return;
  }
  avisoFormulario.textContent = "";

  // Al rechazar la confirmación conservamos el borrador.
  if (!window.confirm("¿Guardar la reserva?")) {
    return;
  }
  // El id identifica este registro aunque se repita su nombre.
  registros.push({ id: siguienteId, nombre: nombre, categoria: categoria });
  siguienteId += 1;
  estadoListado.textContent = "Reservas confirmadas · " + registros.length;
  volverAlListado();
}

botonAnadir.addEventListener("click", mostrarFormulario);
botonCancelar.addEventListener("click", volverAlListado);
formulario.addEventListener("submit", guardarRegistro);
