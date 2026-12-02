let blockSize = 25;
let rows = 20;
let cols = 20;
let board;
let context;

let snakeX = blockSize * 5;
let snakeY = blockSize * 5;

let foodX;
let foodY;

let valocityX = 0;
let valocityY = 0;

let gameOver = false;
let snakBody = [];

window.onload = function () {
    board = document.getElementById("board");
    board.height = rows * blockSize;
    board.width = cols * blockSize;
    context = board.getContext("2d");

    placeFood();
    document.addEventListener("keyup", changeDirection);
    setInterval(update, 1000/10);
}

function update() {
    if (gameOver) {
        return;
    }

    context.fillStyle = "black";
    context.fillRect(0, 0, board.width, board.height); 

    context.fillStyle = "red";
    context.fillRect(foodX, foodY, blockSize, blockSize);

    if (snakeX == foodX && snakeY == foodY) {
        snakBody.push([foodX, foodY]);
        placeFood();
    }

    for (let i = snakBody.length-1; i > 0; i--){
        snakBody[i] = snakBody[i-1];
    }

    if (snakBody.length) {
        snakBody[0] = [snakeX, snakeY];
    }

    context.fillStyle = "lime";
    snakeX += valocityX * blockSize;
    snakeY += valocityY * blockSize; 
    context.fillRect(snakeX, snakeY, blockSize, blockSize);
    for (let i = 0; i < snakBody.length; i++) {
        context.fillRect(snakBody[i][0], snakBody[i][1], blockSize, blockSize)
        
    }

    if (snakeX < 0 || snakeY > cols * blockSize || snakeY < 0 || snakeY > rows * blockSize) {
        gameOver= true
        alert("Game Over");
    }

    for(let i = 0; i < snakBody.length; i++){
        if (snakeX == snakBody[i][0] && snakeY == snakBody[i][1]) {
            gameOver = true;
            alert("Game Over");
        }
    }
}

function changeDirection(e) {
    if (e.code == "ArrowUp" && valocityY != 1) {
        valocityX = 0;
        valocityY = -1;
    } else if (e.code == "ArrowDown" && valocityY != -1) {
        valocityX = 0;
        valocityY = 1;
    } else if (e.code == "ArrowLeft" && valocityX != 1) {
        valocityX = -1;
        valocityY = 0;
    } else if (e.code == "ArrowRight" && valocityX != -1) {
        valocityX = 1;
        valocityY = 0;
    }
}

function placeFood() {
    foodX = Math.floor(Math.random() * cols) * blockSize;
    foodY = Math.floor(Math.random() * rows) * blockSize;
}