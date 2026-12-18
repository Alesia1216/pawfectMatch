// Práctica guiada. Resuelve un paso cada vez y prueba en el navegador.

// 1. SELECCIONAR ELEMENTOS
// Lee los id de index.html. Busca el programa completo, el menú, los dos
// paneles, los botones y la despedida. Localiza también el formulario,
// sus dos campos, el párrafo de aviso y el elemento que muestra el total.
// Recuerda que querySelector recibe "#" seguido del id.

// 2. ABRIR SECCIONES Y VOLVER
// Escribe una función para abrir Inscribir, otra para abrir Consultar
// y otra para volver al menú. En cada caso, decide qué debe verse y
// qué debe quedar oculto. hidden = true oculta y hidden = false muestra.
// Los dos botones «Volver al menú» pueden conectarse a la misma función.
// Conecta estas funciones con addEventListener y el evento click.
// Prueba ambos recorridos antes de seguir.

// 3. PREPARAR LOS DATOS
// Declara un array vacío llamado inscripciones y una variable para el
// siguiente id, que empieza en 1. Pon ambas fuera de la función de envío.
// Así se conservan los datos entre inscripciones y al volver al menú.

// 4. VALIDAR Y GUARDAR UNA INSCRIPCIÓN
// Escucha submit en el formulario. La función recibe el objeto evento.
// Cancela el envío habitual con preventDefault() y lee los campos con value.
// Usa trim() en el nombre. Si falta algún dato, escribe un aviso con
// textContent y termina la función con return. Conserva los campos.
// Si todo es válido, crea un objeto con id, nombre y turno. Añádelo al
// array con push(), avanza el id, muestra una confirmación y usa reset().

// 5. ACTUALIZAR LA CONSULTA
// Completa la función que abre Consultar. Muestra inscripciones.length
// en el elemento del total y usa console.table() para ver los registros.
// Abre la consola con F12 y comprueba el total después de cada alta.

// 6. CERRAR EL PROGRAMA
// Conecta el clic de «Cerrar programa» a una función que oculte el
// bloque programa completo y muestre la despedida que está fuera de él.
