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
function compararArqueo(total, esperado) {
    const diferencia = total - esperado
    if (diferencia < 0) {
        return "Falta S/" + Math.abs(diferencia).toFixed(2)
    } else if (diferencia > 0) {
        return "Sobra S/" + diferencia.toFixed(2)
    } else {
        return "La caja cuadra"
    }
}
//agregamos una nueva funcion para verificar cantidades
function validarCantidades(){
    const billetes = [
        Number(document.getElementById("billete100").value),
        Number(document.getElementById("billete50").value),
        Number(document.getElementById("billete20").value),
        Number(document.getElementById("billete10"))
    ];
    for (let cantidad of billetes) {
        if (cantidad < 0 || !Number.isInteger(cantidad)) {
            return false
        }
        
    }
    return true
}
//modificamos el boton
const boton = document.getElementById("btnCalcular")
const resultado =document.getElementById("resultado")
boton.addEventListener("click", function(){ //boton para validar cantidades
    if (!validarCantidades()){
        resultado.textContent = "Ingrese cantidades validas"
        return;
    }
    const total = calcularTotal();
    const esperado = Number(
        document.getElementById("esperado").value
    );
    if (!Number.isFinite(esperado) || esperado < 0) {
        resultado.textContent = "Ingrese un monto esperado valido"
        return;
    }
    const mensaje = compararArqueo(total, esperado);
    resultado.textContent= mensaje
})
boton.addEventListener("click", function() { //boton para ver diferencias de caja
    const total = calcularTotal();
    const esperado = Number(
        document.getElementById("esperado").value
    );
    const mensaje = compararArqueo(total, esperado);
    resultado.textContent = mensaje;
});