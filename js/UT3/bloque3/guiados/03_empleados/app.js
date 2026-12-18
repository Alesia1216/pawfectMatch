// 03 · Directorio de empleados — Guía por objetivos
// Solución comentada. Usa el HTML y CSS de la práctica original.

const vistaListado = document.querySelector("#vista-listado");
const vistaFormulario = document.querySelector("#vista-formulario");
const botonAnadir = document.querySelector("#anadir");
const formulario = document.querySelector("#formulario");
const campoNombre = document.querySelector("#nombre");
const campoCategoria = document.querySelector("#categoria");
const botonCancelar = document.querySelector("#cancelar");
const avisoFormulario = document.querySelector("#aviso-formulario");
const tituloFormulario = document.querySelector("#titulo-formulario");
const botonGuardar = document.querySelector("#guardar");
const cuerpoTabla = document.querySelector("#filas");
const estadoListado = document.querySelector("#estado-listado");

// Datos en memoria. La propiedad categoria corresponde a la columna «Departamento».
const registros = [
  { id: 1, nombre: "Ana Gil", categoria: "Compras" },
  { id: 3, nombre: "Lucas Rey", categoria: "Ventas" },
  { id: 5, nombre: "Ana Gil", categoria: "Soporte" }
];
let siguienteId = 7;

let idEnEdicion = null;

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
    const editar = document.createElement("button");
    editar.type = "button";
    editar.textContent = "Editar";
    editar.addEventListener("click", () => iniciarEdicion(registro.id));
    acciones.append(editar);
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
  mostrarRegistros(registros);
  if (registros.length === 0) {
    estadoListado.textContent = "El directorio está vacío. Total: 0";
  } else {
    estadoListado.textContent = "Total: " + registros.length;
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
  idEnEdicion = null;
}

function iniciarAlta() {
  idEnEdicion = null;
  formulario.reset();
  avisoFormulario.textContent = "";
  tituloFormulario.textContent = "Nuevo empleado";
  botonGuardar.textContent = "Guardar";
  mostrarFormulario();
}

function iniciarEdicion(id) {
  const registro = registros.find(elemento => elemento.id === id);
  if (!registro) {
    return;
  }

  // Los campos reciben una copia de los valores del registro.
  idEnEdicion = id;
  campoNombre.value = registro.nombre;
  campoCategoria.value = registro.categoria;
  tituloFormulario.textContent = "Editar empleado";
  botonGuardar.textContent = "Guardar cambios";
  mostrarFormulario();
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

  // La confirmación ocurre antes de cambiar los datos.
  if (!window.confirm("¿Guardar «" + nombre + "»?")) {
    return;
  }
  if (idEnEdicion === null) {
    // El id identifica este registro aunque se repita su nombre.
    registros.push({ id: siguienteId, nombre: nombre, categoria: categoria });
    siguienteId += 1;
  } else {
    // Cambiamos el objeto original y conservamos su id.
    const registro = registros.find(elemento => elemento.id === idEnEdicion);
    if (!registro) {
      return;
    }
    registro.nombre = nombre;
    registro.categoria = categoria;
  }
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

botonAnadir.addEventListener("click", iniciarAlta);
botonCancelar.addEventListener("click", volverAlListado);
formulario.addEventListener("submit", guardarRegistro);
actualizarListado();
