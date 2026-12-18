// 09 · Cola de impresión — Aprendizaje
// Solución comentada. Usa el HTML y CSS de la práctica original.

const cuerpoTabla = document.querySelector("#filas");
const estadoListado = document.querySelector("#estado-listado");

// Datos en memoria. La propiedad categoria corresponde a la columna «Impresora».
const registros = [
  { id: 1, nombre: "Informe.pdf", categoria: "Láser" },
  { id: 3, nombre: "Cartel.pdf", categoria: "Color" },
  { id: 5, nombre: "Informe.pdf", categoria: "Plóter" }
];

function mostrarRegistros(datos) {
  cuerpoTabla.textContent = "";

  for (const registro of datos) {
    const fila = document.createElement("tr");
    const celdaNombre = document.createElement("td");
    const celdaCategoria = document.createElement("td");
    celdaNombre.textContent = registro.nombre;
    celdaCategoria.textContent = registro.categoria;

    const celdaAcciones = document.createElement("td");
    const eliminar = document.createElement("button");
    eliminar.type = "button";
    eliminar.textContent = "Eliminar";
    eliminar.addEventListener("click", () => eliminarRegistro(registro.id));
    celdaAcciones.append(eliminar);
    fila.append(celdaNombre, celdaCategoria, celdaAcciones);
    cuerpoTabla.append(fila);
  }
}

function actualizarListado() {
  mostrarRegistros(registros);
  estadoListado.textContent = "Trabajos pendientes: " + registros.length;
}

function eliminarRegistro(id) {
  // Buscamos la posición en el array completo por id.
  const posicion = registros.findIndex(registro => registro.id === id);
  if (posicion === -1) {
    return;
  }

  registros.splice(posicion, 1);
  actualizarListado();
}

actualizarListado();
