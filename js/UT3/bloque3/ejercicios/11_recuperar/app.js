// 11 · Fichas de mascotas — Aprendizaje
// Solución comentada. Usa el HTML y CSS de la práctica original.

const vistaListado = document.querySelector("#vista-listado");
const vistaFormulario = document.querySelector("#vista-formulario");
const formulario = document.querySelector("#formulario");
const campoNombre = document.querySelector("#nombre");
const campoCategoria = document.querySelector("#categoria");
const botonCancelar = document.querySelector("#cancelar");
const cuerpoTabla = document.querySelector("#filas");

// Datos en memoria. La propiedad categoria corresponde a la columna «Especie».
const registros = [
  { id: 1, nombre: "Nube", categoria: "Perro" },
  { id: 3, nombre: "Tiza", categoria: "Gato" },
  { id: 5, nombre: "Nube", categoria: "Conejo" }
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
  vistaFormulario.hidden = true;
  vistaListado.hidden = false;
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
  mostrarFormulario();
}

botonCancelar.addEventListener("click", volverAlListado);
mostrarRegistros(registros);

// Aquí todavía no hay guardado. Evitamos que Intro recargue la página.
formulario.addEventListener("submit", evento => evento.preventDefault());
