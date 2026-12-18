// Buscamos los elementos por los id que ya están en el HTML.
const programa = document.querySelector("#programa");
const menu = document.querySelector("#menu");
const panelInscripcion = document.querySelector("#panel-inscripcion");
const panelConsulta = document.querySelector("#panel-consulta");
const despedida = document.querySelector("#despedida");

const botonInscribir = document.querySelector("#abrir-inscripcion");
const botonConsultar = document.querySelector("#abrir-consulta");
const botonCerrar = document.querySelector("#cerrar-programa");
const volverInscripcion = document.querySelector("#volver-inscripcion");
const volverConsulta = document.querySelector("#volver-consulta");

const formulario = document.querySelector("#formulario");
const campoNombre = document.querySelector("#nombre");
const campoTurno = document.querySelector("#turno");
const aviso = document.querySelector("#aviso");
const total = document.querySelector("#total");

// La lista y el identificador se conservan entre envíos y al cambiar de sección.
const inscripciones = [];
let siguienteId = 1;

function abrirInscripcion() {
  // Ocultamos el menú y dejamos visible el formulario.
  menu.hidden = true;
  panelInscripcion.hidden = false;
}

function abrirConsulta() {
  // Calculamos el total cada vez que se abre la consulta.
  total.textContent = inscripciones.length;
  console.table(inscripciones);
  menu.hidden = true;
  panelConsulta.hidden = false;
}

function volverAlMenu() {
  // Los dos botones Volver hacen la misma operación.
  panelInscripcion.hidden = true;
  panelConsulta.hidden = true;
  menu.hidden = false;
}

function guardarInscripcion(evento) {
  // Interceptamos el envío y leemos el texto escrito y el turno elegido.
  evento.preventDefault();
  const nombre = campoNombre.value.trim();
  const turno = campoTurno.value;

  // Si falta algo, mostramos el aviso y mantenemos los datos del formulario.
  if (nombre === "") {
    aviso.textContent = "Escribe el nombre.";
    return;
  }

  if (turno === "") {
    aviso.textContent = "Elige un turno.";
    return;
  }

  // Cada alta válida añade un objeto al array con un identificador propio.
  const inscripcion = {
    id: siguienteId,
    nombre: nombre,
    turno: turno
  };
  inscripciones.push(inscripcion);
  siguienteId = siguienteId + 1;

  // reset() deja los campos listos para otra alta y conserva el array.
  aviso.textContent = "Inscripción guardada para " + nombre + ".";
  formulario.reset();
}

function cerrarPrograma() {
  // La despedida está fuera del bloque que ocultamos.
  programa.hidden = true;
  despedida.hidden = false;
}

// El formulario escucha submit. Los botones del menú escuchan click.
botonInscribir.addEventListener("click", abrirInscripcion);
botonConsultar.addEventListener("click", abrirConsulta);
botonCerrar.addEventListener("click", cerrarPrograma);
volverInscripcion.addEventListener("click", volverAlMenu);
volverConsulta.addEventListener("click", volverAlMenu);
formulario.addEventListener("submit", guardarInscripcion);
