// 07 · Agenda de talleres — Cierre de grupo
// Solución comentada. Usa el HTML y CSS de la práctica original.

const vistaListado = document.querySelector("#vista-listado");
const vistaFormulario = document.querySelector("#vista-formulario");
const botonAnadir = document.querySelector("#anadir");
const formulario = document.querySelector("#formulario");
const campoNombre = document.querySelector("#nombre");
const campoCategoria = document.querySelector("#categoria");
const botonCancelar = document.querySelector("#cancelar");
const avisoFormulario = document.querySelector("#aviso-formulario");
const cuerpoTabla = document.querySelector("#filas");
const estadoListado = document.querySelector("#estado-listado");

// Datos en memoria. La propiedad categoria corresponde a la columna «Aula».
const registros = [
  { id: 1, nombre: "Encuadernación", categoria: "Aula 1" },
  { id: 3, nombre: "Fotografía", categoria: "Aula 2" }
];
let siguienteId = 5;

function mostrarFormulario() {
  vistaListado.hidden = true;
  vistaFormulario.hidden = false;
  campoNombre.focus();
}

function volverAlListado() {
  formulario.reset();
  avisoFormulario.textContent = "";
  vistaFormulario.hidden = true;
  vistaListado.hidden = false;
}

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
    cuerpoTabla.append(fila);
  }
}

function actualizarListado() {
  mostrarRegistros(registros);
  if (registros.length === 0) {
    estadoListado.textContent = "La agenda está vacía";
  } else {
    estadoListado.textContent = "Total de talleres: " + registros.length;
  }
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

  // El id identifica este registro aunque se repita su nombre.
  registros.push({ id: siguienteId, nombre: nombre, categoria: categoria });
  siguienteId += 1;
  actualizarListado();
  volverAlListado();
}

botonAnadir.addEventListener("click", mostrarFormulario);
botonCancelar.addEventListener("click", volverAlListado);
formulario.addEventListener("submit", guardarRegistro);
actualizarListado();
