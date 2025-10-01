const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// ------------------- Clase Ball (Pelota) -------------------
class Ball {
    constructor(x, y, radius, speedX, speedY, color = "white") {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.speedX = speedX;
        this.speedY = speedY;
        this.color = color; // 🎯 guardar el color
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color; // 🎯 usar el color
        ctx.fill();
        ctx.closePath();
    }

    move() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.y - this.radius <= 0 || this.y + this.radius >= canvas.height) {
            this.speedY = -this.speedY;
        }
    }

    reset() {
        this.x = canvas.width / 2;
        this.y = canvas.height / 2;
        this.speedX = -this.speedX;
    }
}

// ------------------- Clase Paddle (Paleta) -------------------
class Paddle {
    constructor(x, y, width, height, isPlayerControlled = false, color = "white") {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.isPlayerControlled = isPlayerControlled;
        this.speed = 5;
        this.color = color;
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }

    move(direction) {
        if (direction === 'up' && this.y > 0) {
            this.y -= this.speed;
        } else if (direction === 'down' && this.y + this.height < canvas.height) {
            this.y += this.speed;
        }
    }

    autoMove(ball) {
        if (ball.y < this.y + this.height / 2) {
            this.y -= this.speed;
        } else if (ball.y > this.y + this.height / 2) {
            this.y += this.speed;
        }
    }
}

// ------------------- Clase Game (Control del juego) -------------------
class Game {
    constructor() {
        // 🎯 AQUÍ CREAS LAS 5 PELOTAS
        this.ball1 = new Ball(canvas.width / 2, canvas.height / 12, 20, 4, 3,"orange");
        this.ball2 = new Ball(canvas.width / 2, canvas.height / 2, 10, -4, 3,"turquoise");
        this.ball3 = new Ball(canvas.width / 2, canvas.height / 2, 5, 3, -4,"write");
        this.ball4 = new Ball(canvas.width / 2, canvas.height / 2, 2, -3, -4,"purple");
        this.ball5 = new Ball(canvas.width / 2, canvas.height / 2, 7, 5, 2,"green");

        // Paletas
        this.paddle1 = new Paddle(0, canvas.height / 2 - 50, 10, 100, true,"green");
        this.paddle2 = new Paddle(canvas.width - 10, canvas.height / 2 - 50, 10, 100, false, "red");

        this.keys = {};
    }

    draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        this.paddle1.draw();
        this.paddle2.draw();

        // 🎯 DIBUJAS CADA PELOTA
        this.ball1.draw();
        this.ball2.draw();
        this.ball3.draw();
        this.ball4.draw();
        this.ball5.draw();
    }

    update() {
        // Movimiento jugador
        if (this.keys['ArrowUp']) this.paddle1.move('up');
        if (this.keys['ArrowDown']) this.paddle1.move('down');

        // La CPU sigue a la primera pelota (ball1 por ejemplo)
        this.paddle2.autoMove(this.ball1);

        // 🎯 ACTUALIZAS CADA PELOTA UNA POR UNA
        this.checkBall(this.ball1);
        this.checkBall(this.ball2);
        this.checkBall(this.ball3);
        this.checkBall(this.ball4);
        this.checkBall(this.ball5);
    }

    // 🎯 ESTA FUNCIÓN REVISA COLISIONES Y RESETEO
    checkBall(ball) {
        ball.move();

        // Colisión con paleta izquierda
        if (ball.x - ball.radius <= this.paddle1.x + this.paddle1.width &&
            ball.y >= this.paddle1.y && ball.y <= this.paddle1.y + this.paddle1.height) {
            ball.speedX = -ball.speedX;
        }

        // Colisión con paleta derecha
        if (ball.x + ball.radius >= this.paddle2.x &&
            ball.y >= this.paddle2.y && ball.y <= this.paddle2.y + this.paddle2.height) {
            ball.speedX = -ball.speedX;
        }

        // Si la pelota sale de la pantalla
        if (ball.x - ball.radius <= 0 || ball.x + ball.radius >= canvas.width) {
            ball.reset();
        }
    }

    handleInput() {
        window.addEventListener('keydown', (event) => {
            this.keys[event.key] = true;
        });
        window.addEventListener('keyup', (event) => {
            this.keys[event.key] = false;
        });
    }

    run() {
        this.handleInput();
        const gameLoop = () => {
            this.update();
            this.draw();
            requestAnimationFrame(gameLoop);
        };
        gameLoop();
    }
}

// ------------------- Iniciar el juego -------------------
const game = new Game();
game.run();
