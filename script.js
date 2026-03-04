function verificar() {
    let clave = document.getElementById("clave").value;
    let mensaje = document.getElementById("mensaje");

    if (clave === "hornet") {
        mensaje.innerHTML = "Correcto. La siguiente pista esta en la carpeta System_Backup.";
    } else {
        mensaje.innerHTML = "Incorrecto... Hornet no estaría orgullosa.";
    }
}