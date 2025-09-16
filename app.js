let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSecretos = [];
let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    if (numeroDeUsuario === numeroSecreto){
        asignarTextoElemento('p', `Acertaste el numero en ${intentos} ${(intentos == 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if(numeroDeUsuario>numeroSecreto){
            asignarTextoElemento('p','El numero secreto es menor')
        }else{
            asignarTextoElemento('p','El numero secreto es mayor')
        }
        intentos++
        limpiarCaja();
    }
    return;
}

function limpiarCaja(){
   let valorCaja = document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto(){
    let numeroRandom = Math.floor(Math.random()*numeroMaximo)+1;
    console.log (numeroRandom);
    console.log (listaNumerosSecretos);
    if(listaNumerosSecretos.length == numeroMaximo){
        asignarTextoElemento('p','Alcanzaste el numero maximo de juegos, haz F5 para volver a jugar :D')
    } else {
        if (listaNumerosSecretos.includes(numeroRandom)) {
            return generarNumeroSecreto();
        } else {
            listaNumerosSecretos.push(numeroRandom);
            return numeroRandom
        }
    }
}

function condicionesGenerales(){
    asignarTextoElemento('h1','Juego del numerito secretito');
    asignarTextoElemento('p', `oe tarao, escriba un numero del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
    return;
}

function nuevoJuego(){
    limpiarCaja();
    condicionesGenerales();
    document.querySelector('#reiniciar').setAttribute('disabled','true');
    return;
}

condicionesGenerales();