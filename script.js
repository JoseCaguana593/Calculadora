function navegarA(pagina) {
    const seccionCalculadora = document.getElementById('seccion-calculadora');
    const seccionEdad = document.getElementById('seccion-edad');
    if (pagina === 'edad') {
        seccionCalculadora.classList.add('oculto');
        seccionEdad.classList.remove('oculto');
    } else {
        seccionEdad.classList.add('oculto');
        seccionCalculadora.classList.remove('oculto');
    }
}
let entradaActual = '0';
let entradaPrevia = '';
let operacion = null;
let debeReiniciarPantalla = false;
const elementoPantalla = document.getElementById('pantalla');
function actualizarPantalla() {
    elementoPantalla.value = entradaActual;
}
function agregarNumero(numero) {
    if (entradaActual === '0' || debeReiniciarPantalla) {
        entradaActual = numero;
        debeReiniciarPantalla = false;
    } else {
        entradaActual += numero;
    }
    actualizarPantalla();
}
function limpiarPantalla() {
    entradaActual = '0';
    entradaPrevia = '';
    operacion = null;
    actualizarPantalla();
}
function establecerOperacion(op) {
    if (op === 'factorial') {
        calcularFactorial();
        return;
    }
    if (operacion !== null) calcular();
    entradaPrevia = entradaActual;
    operacion = op;
    debeReiniciarPantalla = true;
}
function calcularFactorial() {
    const numero = parseInt(entradaActual);
    if (numero < 0) {
        entradaActual = "Error";
    } else {
        let resultado = 1;
        for (let i = 1; i <= numero; i++) {
            resultado *= i;
        }
        entradaActual = resultado.toString();
    }
    debeReiniciarPantalla = true;
    actualizarPantalla();
}
function calcular() {
    let resultado;
    const previo = parseFloat(entradaPrevia);
    const actual = parseFloat(entradaActual);
    if (isNaN(previo) || isNaN(actual)) return;
    switch (operacion) {
        case 'sumar':
            resultado = previo + actual;
            break;
        case 'restar':
            resultado = previo - actual;
            break;
        case 'multiplicar':
            resultado = previo * actual;
            break;
        case 'dividir':
            resultado = actual === 0 ? "Error" : previo / actual;
            break;
        case 'potencia':
            resultado = Math.pow(previo, actual);
            break;
        default:
            return;
    }
    entradaActual = resultado.toString();
    operacion = null;
    debeReiniciarPantalla = true;
    actualizarPantalla();
}
function calcularEdad() {
    const fechaIngresada = document.getElementById('fecha-nacimiento').value;
    const elementoResultado = document.getElementById('resultado-edad');
    if (!fechaIngresada) {
        elementoResultado.style.color = 'red';
        elementoResultado.textContent = "Por favor selecciona una fecha.";
        return;
    }
    const fechaNacimiento = new Date(fechaIngresada);
    const hoy = new Date();
    let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
    const diferenciaMeses = hoy.getMonth() - fechaNacimiento.getMonth();
    if (diferenciaMeses < 0 || (diferenciaMeses === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
        edad--;
    }
    if (edad < 0) {
        elementoResultado.style.color = 'orange';
        elementoResultado.textContent = "¿Vienes del futuro?";
    } else {
        elementoResultado.style.color = '#0066cc';
        elementoResultado.textContent = `Tienes ${edad} años.`;
    }
}