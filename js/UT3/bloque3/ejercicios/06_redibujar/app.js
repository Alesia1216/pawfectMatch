// 06 · Panel de salidas — Aprendizaje
// Solución comentada. Usa el HTML y CSS de la práctica original.

const cuerpoTabla = document.querySelector("#filas");
const estadoListado = document.querySelector("#estado-listado");
const botonActualizar = document.querySelector("#actualizar");
const botonVaciar = document.querySelector("#vaciar");

// Datos en memoria. La propiedad categoria corresponde a la columna «Andén».
const registros = [
  { id: 1, nombre: "Valencia", categoria: "3" },
  { id: 3, nombre: "Cuenca", categoria: "5" },
  { id: 5, nombre: "Toledo", categoria: "2" }
];

function mostrarRegistros(datos) {
  // Vaciamos solo el tbody para conservar la cabecera.
  cuerpoTabla.textContent = "";
  if (datos.length === 0) {
    estadoListado.textContent = "No hay salidas previstas";
  } else {
    estadoListado.textContent = "";
  }

  for (const registro of datos) {
    const fila = document.createElement("tr");
    const celdaNombre = document.createElement("td");
    const celdaCategoria = document.createElement("td");
    celdaNombre.textContent = registro.nombre;
    celdaCategoria.textContent = registro.categoria;
    fila.append(celdaNombre, celdaCategoria);
    cuerpoTabla.append(fila);
  }
}

// Los botones simulan dos respuestas diferentes sin cambiar el array original.
botonActualizar.addEventListener("click", () => mostrarRegistros(registros));
botonVaciar.addEventListener("click", () => mostrarRegistros([]));
mostrarRegistros(registros);
