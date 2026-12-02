
// ME GUSTA

let botonMeGusta = document.querySelector(".btn-me-gusta");
let contadorMeGusta = document.querySelector("#contador-me-gusta");

let cantidadMeGusta = 4800;

botonMeGusta.onclick = function() {
    cantidadMeGusta = cantidadMeGusta + 1;
    contadorMeGusta.textContent = (cantidadMeGusta / 1000).toFixed(1).replace(".", ",") + " K";
};


// SUSCRIBIRSE

let botonSuscribirse = document.querySelector("#btn-suscribirse");
let contadorSuscriptores = document.querySelector("#contador-suscriptores");

let cantidadSuscriptores = 1200000;

botonSuscribirse.onclick = function() {
    cantidadSuscriptores = cantidadSuscriptores + 1;
    contadorSuscriptores.textContent = cantidadSuscriptores.toLocaleString("es-CL") + " suscriptores";
    botonSuscribirse.textContent = "Suscrito";
};


// REPRODUCIR AL PASAR EL MOUSE

let videos = document.querySelectorAll(".miniatura video");

videos.forEach(function(video) {

    video.onmouseover = function() {
        video.play();
    };

    video.onmouseout = function() {
        video.pause();
        video.currentTime = 0;
    };

});


// AÑADIR A LA COLA

let botonesCola = document.querySelectorAll(".btn-agregar-cola");

botonesCola.forEach(function(boton) {

    boton.onclick = function() {
        let titulo = boton.getAttribute("data-titulo");
        alert(titulo + " se agregó a la cola de reproducción");
    };

});
