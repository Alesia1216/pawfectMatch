// 16 · Inventario de equipos — Cierre de grupo
// Solución comentada. Usa el HTML y CSS de la práctica original.

const vistaListado = document.querySelector("#vista-listado");
const vistaFormulario = document.querySelector("#vista-formulario");
const formulario = document.querySelector("#formulario");
const campoNombre = document.querySelector("#nombre");
const campoCategoria = document.querySelector("#categoria");
const botonCancelar = document.querySelector("#cancelar");
const avisoFormulario = document.querySelector("#aviso-formulario");
const buscador = document.querySelector("#buscar");
const cuerpoTabla = document.querySelector("#filas");
const estadoListado = document.querySelector("#estado-listado");

// Datos en memoria. La propiedad categoria corresponde a la columna «Ubicación».
const registros = [
  { id: 1, nombre: "Monitor", categoria: "Taller" },
  { id: 3, nombre: "Teclado", categoria: "Oficina" },
  { id: 5, nombre: "Monitor", categoria: "Almacén" },
  { id: 7, nombre: "Ratón", categoria: "Taller" },
  { id: 9, nombre: "Monitor portátil", categoria: "Oficina" }
];
let idEnEdicion = null;  // Sin una edición activa.

function mostrarRegistros(datos) {
  cuerpoTabla.textContent = "";

  for (const registro of datos) {
    const fila = document.createElement("tr");
    const celdaNombre = document.createElement("td");
    const celdaCategoria = document.createElement("td");
    celdaNombre.textContent = registro.nombre;
    celdaCategoria.textContent = registro.categoria;

    const celdaAcciones = document.createElement("td");
    const editar = document.createElement("button");
    editar.type = "button";
    editar.textContent = "Editar";
    editar.addEventListener("click", () => iniciarEdicion(registro.id));
    celdaAcciones.append(editar);

    const eliminar = document.createElement("button");
    eliminar.type = "button";
    eliminar.textContent = "Eliminar";
    eliminar.addEventListener("click", () => eliminarRegistro(registro.id));
    celdaAcciones.append(eliminar);
    fila.append(celdaNombre, celdaCategoria, celdaAcciones);
    cuerpoTabla.append(fila);
  }
}

function mostrarFormulario() {
  vistaListado.hidden = true;
  vistaFormulario.hidden = false;
  campoNombre.focus();
}

function volverAlListado() {
  formulario.reset();
  idEnEdicion = null;
  avisoFormulario.textContent = "";
  vistaFormulario.hidden = true;
  vistaListado.hidden = false;
}

function iniciarEdicion(id) {
  const registro = registros.find(elemento => elemento.id === id);
  idEnEdicion = id;
  campoNombre.value = registro.nombre;
  campoCategoria.value = registro.categoria;
  mostrarFormulario();
}

function guardarRegistro(evento) {
  evento.preventDefault();
  const nombre = campoNombre.value.trim();
  const categoria = campoCategoria.value;

  if (nombre === "" || categoria === "") {
    avisoFormulario.textContent = "Completa los dos campos.";
    return;
  }
  avisoFormulario.textContent = "";
  if (!window.confirm("¿Guardar los cambios?")) {
    return;
  }

  const registro = registros.find(elemento => elemento.id === idEnEdicion);
  registro.nombre = nombre;
  registro.categoria = categoria;
  volverAlListado();
  actualizarListado();
}

function eliminarRegistro(id) {
  const posicion = registros.findIndex(registro => registro.id === id);
  if (posicion === -1) {
    return;
  }

  if (window.confirm("¿Eliminar el equipo seleccionado?")) {
    registros.splice(posicion, 1);
    actualizarListado();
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
    estadoListado.textContent = "Todavía no hay equipos";
  } else if (visibles.length === 0) {
    estadoListado.textContent = "No hay coincidencias";
  } else {
    estadoListado.textContent = "Mostrando " + visibles.length + " de " + registros.length;
  }
}

// La búsqueda se lee de nuevo después de cada cambio.
buscador.addEventListener("input", actualizarListado);
botonCancelar.addEventListener("click", volverAlListado);
formulario.addEventListener("submit", guardarRegistro);
actualizarListado();
