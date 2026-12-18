// 12 · Programación de cine — Aprendizaje
// Solución comentada. Usa el HTML y CSS de la práctica original.

const vistaListado = document.querySelector("#vista-listado");
const vistaFormulario = document.querySelector("#vista-formulario");
const formulario = document.querySelector("#formulario");
const campoNombre = document.querySelector("#nombre");
const campoCategoria = document.querySelector("#categoria");
const botonCancelar = document.querySelector("#cancelar");
const avisoFormulario = document.querySelector("#aviso-formulario");
const cuerpoTabla = document.querySelector("#filas");

// Datos en memoria. La propiedad categoria corresponde a la columna «Sala».
const registros = [
  { id: 1, nombre: "El viaje", categoria: "Sala 1" },
  { id: 3, nombre: "Horizonte", categoria: "Sala 2" },
  { id: 5, nombre: "El viaje", categoria: "Sala 3" }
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

  // Cambiamos el objeto original y conservamos su id.
  const registro = registros.find(elemento => elemento.id === idEnEdicion);
  if (!registro) {
    return;
  }
  registro.nombre = nombre;
  registro.categoria = categoria;
  mostrarRegistros(registros);
  volverAlListado();
}

formulario.addEventListener("submit", guardarRegistro);
botonCancelar.addEventListener("click", volverAlListado);
mostrarRegistros(registros);
