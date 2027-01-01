1. ¿Qué problema resuelve?
Este proyecto es una aplicación web que permite realizar un arqueo de caja de manera sencilla y rápida.
Su objetivo es calcular el dinero disponible mediante el conteo de billetes de S/ 100, S/ 50, S/ 20 y S/ 10, y compararlo con el monto esperado.
El programa permite identificar si falta dinero, sobra dinero o si la caja está cuadrada.
2. ¿Cómo utilizar el programa?
Abrir la página web index.html.
Ingresar la cantidad de billetes de S/ 100.
Ingresar la cantidad de billetes de S/ 50.
Ingresar la cantidad de billetes de S/ 20.
Ingresar la cantidad de billetes de S/ 10.
Ingresar el monto esperado de la caja.
Presionar el botón Calcular arqueo.
Revisar el resultado que aparece en pantalla.
Ejemplo de funcionamiento
Billetes de S/ 100: 2.
Billetes de S/ 50: 1.
Billetes de S/ 20: 0.
Billetes de S/ 10: 0.
Monto esperado: S/ 260.
Resultado: Faltan S/ 10.00.
3. ¿Qué hace querySelector?
querySelector() es un método de JavaScript que permite seleccionar un elemento HTML utilizando un selector CSS.
Por ejemplo:
const boton = document.querySelector("#btnCalcular");
En este caso, JavaScript busca el elemento HTML que tiene el identificador btnCalcular.
El símbolo # se utiliza para seleccionar elementos por su ID.
También podemos utilizarlo para seleccionar clases mediante un punto (.).
4. ¿Qué hace addEventListener?
addEventListener() es un método de JavaScript que permite detectar eventos que ocurren en una página web.
Por ejemplo:
boton.addEventListener("click", function() {
    resultado.textContent = "Funciona";
});
En este ejemplo:
boton: es el elemento que queremos controlar.
addEventListener: escucha un evento.
"click": indica que esperamos que el usuario presione el botón.
function(): contiene las instrucciones que se ejecutarán.
textContent: modifica el texto que aparece en el elemento HTML.
5. Tecnologías utilizadas
HTML5: estructura de la página.
CSS3: diseño y presentación.
JavaScript: cálculos y funcionamiento del programa.
6.qué hace Number(...) al leer los billetes, y qué pasaría si lo quitas?
R-Number cumple la funcion de transformar una cantidad leida de texto a numero si se quita
nuestro programa no reconocería los billetes como número si no serían letras y las lertas no se suman
7. Autor
Fabrizzio Masias.