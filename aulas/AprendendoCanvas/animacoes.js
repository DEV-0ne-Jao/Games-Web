//Soli Deo Gloria

canvas = document.getElementById("canvas");
updateSizeCanvas();
function updateSizeCanvas(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
ctx = canvas.getContext("2d");

let x = [
    30,
    10,
    70,
    60
];
let y = [
    100,
    200,
    300,
    300
];

let velX = [
    5,
    2,
    3,
    12
];
let velY = [
    4,
    10,
    3,
    12
];

let raio = [
    30,
    10,
    70,
    30
];

let cor = [
    "rgba(0, 0, 255, 1)",
    "rgba(255, 174, 0, 1)",
    "rgba(111, 255, 111, 1)",
    "rgba(187, 0, 255, 1)"
]
direcaoX = [
    true,
    true,
    true,
    false
]
direcaoY = [
    true,
    true,
    false,
    true
]
function animar() {
    //Isso cria um loop:    
    requestAnimationFrame(animar);

    //Isso dá tipo um repaint toda vez:
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // OU: ctx.clearRect(0, 0, innerWidth, innerHeight);

    updateSizeCanvas();

    for (let i = 0; i < x.length; i++) {
        ctx.beginPath();
        ctx.strokeStyle = cor[i];
        ctx.arc(x[i], y[i], raio[i], 0, Math.PI * 2, false);
        ctx.stroke();



        if (x[i] + raio[i] > canvas.width) {
            direcaoX[i] = false;
        } else if (x[i] - raio[i] < 0){
            direcaoX[i] = true;
        }
        if (y[i] + raio[i] > canvas.height) {
            direcaoY[i] = false;
        } else if(y[i] - raio[i] < 0){
            direcaoY[i] = true;
        }


        if (direcaoX[i]) {
            x[i] += velX[i]
        } else {
            x[i] -= velX[i]
        };
        if (direcaoY[i]) {
            y[i] += velY[i]
        } else {
            y[i] -= velY[i]
        };
    }
}
function circuloAleatorio() {
    ctx.beginPath();
    ctx.strokeStyle = `rgb(${Math.random()*255}, (${Math.random()*255}, (${Math.random()*255}`;
    let raio = Math.random()*200;
    ctx.arc(
        Math.random()*(canvas.width -raio),
        Math.random()*(canvas.height -raio),
        raio,
        0,
        Math.PI * 2,
        false);
    ctx.stroke();
}
animar();

/*
direcaoX = [
    true,
    true,
    true,
    true
]
direcaoY = [
    true,
    true,
    true,
    true
]
function animar() {
    //Isso cria um loop:    
    requestAnimationFrame(animar);

    //Isso dá tipo um repaint toda vez:
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // OU: ctx.clearRect(0, 0, innerWidth, innerHeight);

    for (let i = 0; i < x.length; i++) {
        ctx.beginPath();
        ctx.strokeStyle = cor[i];
        ctx.arc(x[i], y[i], raio[i], 0, Math.PI * 2, false);
        ctx.stroke();



        if (x[i] + raio[i] > canvas.width) {
            direcaoX[i] = false;
        } else if (x[i] - raio[i] < 0){
            direcaoX[i] = true;
        }
        if (y[i] + raio[i] > canvas.height) {
            direcaoY[i] = false;
        } else if(y[i] - raio[i] < 0){
            direcaoY[i] = true;
        }


        if (direcaoX[i]) {
            x[i] += velX[i]
        } else {
            x[i] -= velX[i]
        };
        if (direcaoY[i]) {
            y[i] += velY[i]
        } else {
            y[i] -= velY[i]
        };
    }
}
*/