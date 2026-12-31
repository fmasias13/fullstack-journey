//busca un elemento HTML utilizando su identificador (document.getElementById).
//Escucha un evento addEventListener 
//fuction es para crear un bloque de instrucciones a seguir mientras en python era def
function calcularTotal() {
    const cantidad100 = Number(document.getElementById("billete100").value); //obtenemos los datos
    const cantidad50 = Number(document.getElementById("billete50").value);
    const cantidad20 = Number(document.getElementById("billete20").value);
    const cantidad10 = Number(document.getElementById("billete10").value);
    const total =
        (cantidad100 * 100) +
        (cantidad50 * 50) +
        (cantidad20 * 20) +
        (cantidad10 * 10);
    return total;
}
//toxFixed premite mostrar decimales
//Agregamos las condicionales
function compararArqueo(Total, esperado) {
    const diferencia = Total - esperado;
    if(diferencia < 0) {
        return "Falta S/" + Math.abs(diferencia).toFixed(2);
    } else if (diferencia > 0) {
        return "Sobran S/" + diferencia.toFixed(2)
    } else {
        return "La caja está cuadrada"
    }
}
function validarCantidades() {
    const billetes = [
        Number(document.getElementById("billete100").value),
        Number(document.getElementById("billete50").value),
        Number(document.getElementById("billete20").value),
        Number(document.getElementById("billete10").value)
    ];
    for (let cantidad of billetes) {
        if (cantidad < 0 || !Number.isInteger(cantidad)) {
            return false;
        }
    }
    return true;
}
boton.addEventListener("click", function() {
    if (!validarCantidades()) {
        resultado.textContent = "Ingresa cantidades válidas";
        return;
    }
    const total = calcularTotal();
    const esperado = Number(
        document.getElementById("esperado").value
    );
    if (!Number.isFinite(esperado) || esperado < 0) {
        resultado.textContent = "Ingresa un monto esperado válido";
        return;
    }
    const mensaje = compararArqueo(total, esperado);
    resultado.textContent = mensaje;
});