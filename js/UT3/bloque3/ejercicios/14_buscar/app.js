// 14 · Buscador de rutas — Aprendizaje
// Solución comentada. Usa el HTML y CSS de la práctica original.

const buscador = document.querySelector("#buscar");
const cuerpoTabla = document.querySelector("#filas");

// Datos en memoria. La propiedad categoria corresponde a la columna «Zona».
const registros = [
  { id: 1, nombre: "Senda del río", categoria: "Norte" },
  { id: 3, nombre: "Camino del faro", categoria: "Sur" },
  { id: 5, nombre: "Paseo del puerto", categoria: "Este" },
  { id: 7, nombre: "Faro viejo", categoria: "Norte" }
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
  // filter devuelve las coincidencias sin modificar el array completo.
  const texto = buscador.value.trim().toLowerCase();
  const visibles = registros.filter(registro =>
    registro.nombre.toLowerCase().includes(texto)
  );
  mostrarRegistros(visibles);
}

buscador.addEventListener("input", actualizarListado);
actualizarListado();
