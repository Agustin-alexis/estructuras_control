/**
 * Estrucuturas de Control Simples
 */

const edad = 20;
if (edad >=18){
    document.getElementById("test").innerHTML = "Eres mayor de edad.";
}

/**
 * Estructura de Control Dobles
 * Ejemplo N° 1.
 */

if (edad >=18){
    document.getElementById("test").innerHTML = "<br>Eres mayor de edad.";
} else {
    document.getElementById("test").innerHTML = "<br>Eres menor de edad.";
}

/**
 * Estructuras de Control Dobles
 * Ejemplo N° 2.
 */

const hora = new Date().getHours();
let saludo;
  
if (hora < 18) {
    saludo = "Buenos días";
} else {
    saludo = "Buenas Tardes";
}
document.getElementById("test2").innerHTML = `<br>${saludo}`

/**
 * Estructuras de Control Múltiples
 */

const dia = new Date().getDay();
let diaSemana;
switch (dia){
    case 0:
        diaSemana = "Domingo"
        break;
    case 1:
        diaSemana = "Lunes"
        break;
    case 2:
        diaSemana = "Martes"
        break;
    case 3:
        diaSemana = "Miércoles"
        break;
    case 4:
        diaSemana = "Jueves"
        break;
    case 5:
        diaSemana = "Viernes"
        break;
    case 6:
        diaSemana = "Sábado"
        break;
    default:
        diaSemana = "Día no válido"
        break;
}
document.getElementById("test3").innerHTML = `<br>Hoy es ${diaSemana}.`;


