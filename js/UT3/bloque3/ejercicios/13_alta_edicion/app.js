// 13 · Programación de cursos — Cierre de grupo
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

// Datos en memoria. La propiedad categoria corresponde a la columna «Nivel».
const registros = [
  { id: 1, nombre: "Ilustración", categoria: "Inicial" },
  { id: 3, nombre: "Inglés", categoria: "Medio" },
  { id: 5, nombre: "Diseño web", categoria: "Avanzado" }
];
let siguienteId = 7;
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

function iniciarAlta() {
  idEnEdicion = null;
  formulario.reset();
  avisoFormulario.textContent = "";
  tituloFormulario.textContent = "Nuevo curso";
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
  tituloFormulario.textContent = "Editar curso";
  botonGuardar.textContent = "Guardar cambios";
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
  mostrarRegistros(registros);
  volverAlListado();
}

// Al cancelar, volverAlListado ya limpia la ficha y el id en edición.
botonAnadir.addEventListener("click", iniciarAlta);
botonCancelar.addEventListener("click", volverAlListado);
formulario.addEventListener("submit", guardarRegistro);
mostrarRegistros(registros);
