//Soli Deo Gloria

let canvas = document.querySelector("#canvas");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let ctx = canvas.getContext("2d");

//Rectangle

//Cor:
ctx.fillStyle = "rgba(255, 0, 0, 0.5)";

ctx.fillRect(100, 100, 100, 100);
//Sintaxe: ctx.fillRect(x, y, width, heigth)
//Sintaxe: ctx.fillRect(x, y, largura, altura)

ctx.fillStyle = "rgba(0, 0, 255, 0.5)";
ctx.fillRect(400, 100, 100, 100);

ctx.fillStyle = "rgba(0, 255, 0, 0.5)";
ctx.fillRect(300, 300, 100, 100);

//Line
//Começar:
ctx.beginPath()

//ponto inicial
ctx.moveTo(50, 300);
//         x   y

//Demais pontos:
ctx.lineTo(300, 100);
ctx.lineTo(400, 500);

//Cor:
ctx.strokeStyle = "red"

//Finalizar:
ctx.stroke();

//Se não faizer essa linha de código a seguir, vai desenhar o risco até o círculo:
ctx.beginPath();

// Arcos e circulos
ctx.arc(300, 300, 30, Math.PI * 0.2, Math.PI * 1.2, false);
//Sintaxe: ctx.arc(x, y, radius, startAngle, endAngle, counterclockwise?)
/*Sintaxe:
ctx.arc(x, y,
raio,
angulo de começo,
angulo de final (medido em radianos, 2* PI dá o circulo todo),
direção que começa o desenho)*/

//Cor:
ctx.strokeStyle = "rgba(0, 191, 255, 1)"

//Finalizar:
ctx.stroke();
/*
function desenharCirculos() {
    ctx.beginPath();
    for (let i = 0; i < 100; i += 10) {
        ctx.beginPath();
        ctx.arc(100 + i, 100 + i, 10, 0, Math.PI * 2, false);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(400 - i, 100 + i, 10, 0, Math.PI * 2, false);
        ctx.stroke();
    }

}
desenharCirculos();

//Animações!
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
    50
];

let cor = [
    "rgba(0, 0, 255, 1)",
    "rgba(255, 255, 0, 1)",
    "rgba(111, 255, 111, 1)",
    "rgba(187, 0, 255, 1)",
]
function animar() {
    //Isso cria um loop:    
    requestAnimationFrame(animar);

    //Isso dá tipo um repaint toda vez:
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // OU: ctx.clearRect(0, 0, innerWidth, innerHeight);

    for (let i = 0; i < x.length; i++) {
        ctx.beginPath();
        ctx.strokeStyle = "rgba(0, 255, 60, 1)"
        ctx.arc(x[i], y[i], raio[i], 0, Math.PI * 2, false);
        ctx.stroke();


        if (x[i] + raio[i] > canvas.width || x[i] - raio[i] < 0) {
            velX[i] = -velX[i];
        }
        if (y[i] + raio[i] > canvas.height || y[i] - raio[i] < 0) {
            velY[i] = -velY[i];
        }


        x[i] += velX[i];
        y[i] += velY[i];
    }
}*/