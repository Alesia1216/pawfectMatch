// 15 · Catálogo de plantas — Aprendizaje
// Solución comentada. Usa el HTML y CSS de la práctica original.

const buscador = document.querySelector("#buscar");
const cuerpoTabla = document.querySelector("#filas");
const estadoListado = document.querySelector("#estado-listado");

// Datos en memoria. La propiedad categoria corresponde a la columna «Ubicación».
const registros = [
  { id: 1, nombre: "Rosal", categoria: "Interior" },
  { id: 3, nombre: "Helecho", categoria: "Exterior" },
  { id: 5, nombre: "Romero", categoria: "Terraza" },
  { id: 7, nombre: "Rosa de China", categoria: "Interior" },
  { id: 9, nombre: "Cactus", categoria: "Exterior" }
];

function mostrarRegistros(datos) {
  cuerpoTabla.textContent = "";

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

function actualizarListado() {
  const texto = buscador.value.trim().toLowerCase();
  const visibles = registros.filter(registro =>
    registro.nombre.toLowerCase().includes(texto)
  );
  mostrarRegistros(visibles);

  if (registros.length === 0) {
    estadoListado.textContent = "Todavía no hay plantas";
  } else if (visibles.length === 0) {
    estadoListado.textContent = "No hay coincidencias";
  } else {
    estadoListado.textContent = "Mostrando " + visibles.length + " de " + registros.length;
  }
}

buscador.addEventListener("input", actualizarListado);
actualizarListado();
