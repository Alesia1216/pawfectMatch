// 08 · Directorio de extensiones — Aprendizaje
// Solución comentada. Usa el HTML y CSS de la práctica original.

const cuerpoTabla = document.querySelector("#filas");

// Datos en memoria. La propiedad categoria corresponde a la columna «Extensión».
const registros = [
  { id: 1, nombre: "Irene Gil", categoria: "213" },
  { id: 3, nombre: "Pablo Ruiz", categoria: "405" },
  { id: 5, nombre: "Irene Gil", categoria: "318" }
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
    const boton = document.createElement("button");
    boton.type = "button";
    boton.textContent = "Ver extensión";
    // El callback conserva el registro de esta fila.
    boton.addEventListener("click", () => {
      window.alert(registro.nombre + " · Extensión " + registro.categoria);
    });
    celdaAcciones.append(boton);

    fila.append(celdaNombre, celdaCategoria, celdaAcciones);
    cuerpoTabla.append(fila);
  }
}

mostrarRegistros(registros);
