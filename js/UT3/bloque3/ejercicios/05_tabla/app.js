// 05 · Catálogo de discos — Aprendizaje
// Solución comentada. Usa el HTML y CSS de la práctica original.

const cuerpoTabla = document.querySelector("#filas");

// Datos en memoria. La propiedad categoria corresponde a la columna «Sección».
const registros = [
  { id: 1, nombre: "Kind of Blue", categoria: "Jazz" },
  { id: 3, nombre: "Abbey Road", categoria: "Rock" },
  { id: 5, nombre: "Thriller", categoria: "Pop" }
];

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

mostrarRegistros(registros);
