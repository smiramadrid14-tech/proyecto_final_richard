
// Capturamos el botón por su identificador
const boton = document.getElementById("boton-tema");

// Escuchamos el evento click
boton.addEventListener("click", () => {

    // Activamos o desactivamos la clase oscuro
    document.body.classList.toggle("oscuro");

});
