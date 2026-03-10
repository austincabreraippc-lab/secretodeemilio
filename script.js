function verificar() {
    let clave = document.getElementById("clave").value;
    let mensaje = document.getElementById("mensaje");

    if (clave === "hornet") {
        mensaje.innerHTML = "Correcto. La siguiente pista esta en https://austincabreraippc-lab.github.io/finalone/";
    } else {
        mensaje.innerHTML = "Incorrecto... Hornet no estaría orgullosa.";
    }

}
