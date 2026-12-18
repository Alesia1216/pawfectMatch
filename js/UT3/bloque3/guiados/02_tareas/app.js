// 02 · Tareas del equipo — Guía con pistas
// Solución comentada. Usa el HTML y CSS de la práctica original.

const vistaListado = document.querySelector("#vista-listado");
const vistaFormulario = document.querySelector("#vista-formulario");
const botonAnadir = document.querySelector("#anadir");
const formulario = document.querySelector("#formulario");
const campoNombre = document.querySelector("#nombre");
const campoCategoria = document.querySelector("#categoria");
const botonCancelar = document.querySelector("#cancelar");
const avisoFormulario = document.querySelector("#aviso-formulario");
const buscador = document.querySelector("#buscar");
const cuerpoTabla = document.querySelector("#filas");
const estadoListado = document.querySelector("#estado-listado");

// Datos en memoria. La propiedad categoria corresponde a la columna «Prioridad».
const registros = [
  { id: 1, nombre: "Revisar planos", categoria: "Alta" },
  { id: 3, nombre: "Comprar papel", categoria: "Media" },
  { id: 5, nombre: "Revisar planos", categoria: "Baja" },
  { id: 7, nombre: "Preparar informe", categoria: "Alta" }
];
let siguienteId = 9;

function mostrarRegistros(datos) {
  // Limpiamos el cuerpo de la tabla antes de crear las filas otra vez.
  cuerpoTabla.textContent = "";
  for (const registro of datos) {
    const fila = document.createElement("tr");
    const nombre = document.createElement("td");
    const categoria = document.createElement("td");
    nombre.textContent = registro.nombre;
    categoria.textContent = registro.categoria;
    fila.append(nombre, categoria);

    const acciones = document.createElement("td");
    // Pasamos el id de esta fila cuando se pulsa el botón.
    const eliminar = document.createElement("button");
    eliminar.type = "button";
    eliminar.textContent = "Eliminar";
    eliminar.addEventListener("click", () => eliminarRegistro(registro.id));
    acciones.append(eliminar);
    fila.append(acciones);
    cuerpoTabla.append(fila);
  }
}

function actualizarListado() {
  // filter devuelve las coincidencias sin modificar el array completo.
  const texto = buscador.value.trim().toLowerCase();
  const visibles = registros.filter(registro =>
    registro.nombre.toLowerCase().includes(texto)
  );
  mostrarRegistros(visibles);

  if (registros.length === 0) {
    estadoListado.textContent = "La agenda está vacía";
  } else if (visibles.length === 0) {
    estadoListado.textContent = "No hay coincidencias";
  } else {
    estadoListado.textContent = "Mostrando " + visibles.length + " de " + registros.length;
  }
}

function mostrarFormulario() {
  vistaListado.hidden = true;
  vistaFormulario.hidden = false;
  campoNombre.focus();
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

  // El id identifica este registro aunque se repita su nombre.
  registros.push({ id: siguienteId, nombre: nombre, categoria: categoria });
  siguienteId += 1;
  actualizarListado();
  volverAlListado();
}

function eliminarRegistro(id) {
  // Buscamos la posición en el array completo por id.
  const posicion = registros.findIndex(registro => registro.id === id);
  if (posicion === -1) {
    return;
  }

  const seleccionado = registros[posicion];
  if (!window.confirm("¿Eliminar «" + seleccionado.nombre + "» (" + seleccionado.categoria + ")?")) {
    return;
  }

  registros.splice(posicion, 1);
  actualizarListado();
}

botonAnadir.addEventListener("click", mostrarFormulario);
botonCancelar.addEventListener("click", volverAlListado);
formulario.addEventListener("submit", guardarRegistro);
buscador.addEventListener("input", actualizarListado);
actualizarListado();
