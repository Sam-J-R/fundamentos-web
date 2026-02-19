console.log("Samuel Jarro - Tarea Fundamentos Web");

document.getElementById("btnEnviar").addEventListener("click", function() {
    const nombre = document.getElementById("nombre").value;
    if (nombre) {
        alert("¡Hola " + nombre + "! Gracias por completar la tarea.");
    } else {
        alert("Por favor escribe tu nombre");
    }
});
// Commit 3 - todo listo para GitHub