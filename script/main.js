const fechaActual = 2026;

let nombre = prompt("ingrese su nombre")
let apellido = prompt("ingrese su apellido")
let nacimiento = prompt("ingresa tu fecha de nacimiento")

let resultadoFecha = fechaActual  - parseInt(nacimiento) 


let devolucion = alert("tu nombre es : " + nombre + " " + apellido + " y tenes " + resultadoFecha + " años")

