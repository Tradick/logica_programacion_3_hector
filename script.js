
function calcularFactorial() {

    let entrada = document.getElementById("numero").value;
    let numero = Number(entrada);
    let resultado = document.getElementById("resultado");

    // Validar el número ingresado
    if (entrada.trim() === "" || isNaN(numero) ||
        numero < 0 || !Number.isInteger(numero) || numero > 170) {

        resultado.textContent = "Error: ingresa un número entero entre 0 y 170.";
        resultado.style.color = "red";

        document.getElementById("numero").value = "";
        document.getElementById("numero").focus();

        return;
    }

    // Calcular el factorial
    let factorial = 1;

    for (let i = 1; i <= numero; i++) {
        factorial = factorial * i;
    }

    // Mostrar el resultado
    resultado.textContent = "El factorial de " + numero + " es: " + factorial;
    resultado.style.color = "green";

    console.log(factorial);
}
