let numeros = [];
let suma = 0;
let inicio = 0;
const intervalo = 2000; // segundos entre numeros

// dom
const numero = document.getElementById("numero");
const respuesta = document.getElementById("respuesta");
const mensaje = document.getElementById("mensaje");
const boton = document.getElementById("boton");


function generarNumeros(length = 4) {
  numeros = [];
  suma = 0;

  //genera los numeros aleatorios
  for (let i = 0; i < length; i++) {
    let num = Math.floor(Math.random() * (20-(-10)+1))+(-10) //numeros entre el -10 y el 20 
    numeros.push(num);
    suma += num;

    console.log(numeros);
    console.log(suma);
  }
}

function mostrarCadaUno() {
  inicio = 0;
  numero.textContent = "";

  const vista = setInterval(() => {

    if (inicio < numeros.length) {
      numero.textContent = numeros[inicio];
      inicio++;
    } else {
      clearInterval(vista);
      numero.textContent = "¿Cual es la suma?";

      iniciarTemporizador();
    }

  }, intervalo);
}

let tiempoLimite = 5
let tiempoRestante
let intervaloTemp 

function iniciarTemporizador() {
  tiempoRestante = tiempoLimite;

  mensaje.textContent = `Tenes ${tiempoRestante} segundos...`

  intervaloTemp = setInterval(() => {
    tiempoRestante--;

    mensaje.textContent = `Tenes ${tiempoRestante} segundos...`

    if (tiempoRestante <= 0) {
      clearInterval(intervaloTemp);

      mensaje.textContent = `Tiempo agotado. La suma era ${suma}`
      mensaje.className = "incorrecto"
    }
  }, 1000)
}

// validar respuesta
boton.addEventListener("click", () => {
   clearInterval(intervaloTemp);

  const rtaUsuario = parseInt(respuesta.value);

  if (rtaUsuario === suma) {
    mensaje.textContent = "¡Correcto!";
  } else {
    mensaje.textContent = `Incorrecto. La suma era ${suma}`;
  }
});

generarNumeros(4);
mostrarCadaUno();
