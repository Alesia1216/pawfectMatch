// Escribe aquí tu solución. Consulta el enunciado del examen.
const indicador = document.querySelector("#indicador");
const botonLectura = document.querySelector("#lectura");
const botonProyeccion = document.querySelector("#proyeccion");

botonLectura.addEventListener("click", () => {
    indicador.classList.remove("proyeccion")
    indicador.classList.add("lectura")
})

botonProyeccion.addEventListener("click", () => {
    indicador.classList.remove("lectura")
    indicador.classList.add("proyeccion")
})
