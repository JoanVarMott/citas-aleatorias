let botonElem = document.getElementById('boton-cambiar-cita');
let citaElem = document.getElementById('cita');
let autorElem = document.getElementById('autor');

function generarEnteroAleatorio(min,max){
    //sin incluir el valor max en los valores posibles
    return Math.floor(Math.random()* (max - min) + min) ;

}

function cambiarCita(){

    let  indiceAleatorio = generarEnteroAleatorio(0,citas.length);
    citaElem.innerText =`${citas[indiceAleatorio].cita}`
    autorElem.innerText = citas[indiceAleatorio].autor;
}


cambiarCita();
// cuando llamamos a la funcion dentro de addEventListener no debemos poner los parentesis de la funcion que estamos llamando
botonElem.addEventListener('click',cambiarCita)