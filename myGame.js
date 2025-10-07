let canvas;
let player, gravity = 0.5;
let currentLevel = [];
let level = 1
let traps = [];
let goal = null;
let gameOver = false;
let gameWin = false;


function startGame() {
    canvas = document.getElementById("myCanvas");
    ctx = canvas.getContext("2d");
    nextLevel();
    updateGame();
}

function resetPlayer() {
    player = {
        x: 50,
        y: 400,
        width: 30,
        height: 40,
        dx: 0,
        dy: 0,
        grounded: false
    };
}

function drawPlayer() {
    ctx.fillStyle = "red";
    ctx.fillRect(player.x, player.y, player.width, player.height);
}

function drawPlatform(p) {
    ctx.fillStyle = p.color || "sienna";
    ctx.fillRect(p.x, p.y, p.width, p.height);
}

function drawTrap(t) {
    if (t.type === "gai") {
        ctx.fillStyle = "gray";
        ctx.beginPath();
        ctx.moveTo(t.x, t.y + t.height);
        ctx.lineTo(t.x + t.width / 2, t.y);
        ctx.lineTo(t.x + t.width, t.y + t.height);
        ctx.closePath();
        ctx.fill();
    } else if (t.type === "fake") {
        ctx.fillStyle = "rgba(200,200,255,0.4)";
        ctx.fillRect(t.x, t.y, t.width, t.height);
    } else {
        ctx.fillStyle = "black";
        ctx.fillRect(t.x, t.y, t.width, t.height);
    }
}

function drawGoal() {
    if (!goal) return;
    ctx.fillStyle = "limegreen";
    ctx.fillRect(goal.x, goal.y, goal.width, goal.height);
    ctx.font = "20px Arial";
    ctx.fillStyle = "white";
    ctx.fillText("🏁", goal.x + 5, goal.y - 5);
}

function movePlayer() {
    if (keys["ArrowLeft"]) player.dx = -3;
    else if (keys["ArrowRight"]) player.dx = 3;
    else player.dx = 0;

    if (keys["ArrowUp"] && player.grounded) {
        player.dy = -10;                    // (dy) là vận tốc rơi
        player.grounded = false;
    }

    player.dy += gravity;
    player.x += player.dx;
    player.y += player.dy;
}

function rectIntersect(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

function handlePlatforms() {
    player.grounded = false;
    for (let p of currentLevel) {
        if (rectIntersect(player, p) && player.dy >= 0 && player.y + player.height - p.y < 20) {
            player.y = p.y - player.height;
            player.dy = 0;
            player.grounded = true;
            if (p.type === "fall") {
                setTimeout(() => (p.falling = true), 300);
            }
        }
        if (p.falling) p.y += 4;
    }
}

function handleTraps() {
    for (let t of traps) {
        if (t.type === "moving") {
            t.x += t.speed;
            if (t.x < 0 || t.x + t.width > canvas.width) t.speed *= -1;
        }
        if (t.type === "fallSpike" && Math.abs(player.x - t.x) < 40 && !t.falling) {
            t.falling = true;
        }
        if (t.falling) t.y += 5;

        if (rectIntersect(player, t)) {
            die();
        }
    }
}

function handleGoal() {
    if (goal && rectIntersect(player, goal)) {
        gameWin = true;
    }
}

function die() {
    gameOver = true;
    drawDeathScreen();
}

function drawDeathScreen() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "red";
    ctx.font = "bold 80px Comic Sans MS";
    ctx.textAlign = "center";
    ctx.fillText("NOOB", canvas.width / 2, canvas.height / 2);

    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText("Nhấn R để chơi lại", canvas.width / 2, canvas.height / 2 + 50);
}

function showWinMessage() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "lime";
    ctx.font = "bold 40px Arial";
    ctx.textAlign = "center";
    ctx.fillText("Nice Try", canvas.width / 2, canvas.height / 2);

    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText("Nhấn R để chơi lại", canvas.width / 2, canvas.height / 2 + 50);
}

window.addEventListener("keydown", e => {
    if ((gameOver || gameWin) && e.code === "KeyR") {
        gameOver = false;
        gameWin = false;
        level = 1;
        resetPlayer();
        nextLevel();
    }
});

function nextLevel() {
    resetPlayer();
    traps = [];
    currentLevel = [];
    goal = null;

    if (level === 1) setupLevel1();
    else if (level === 2) setupLevel2();
    else if (level === 3) setupLevel3();
}

function setupLevel1() {
    currentLevel = [
        { x: 0, y: 470, width: 800, height: 30 },
        { x: 200, y: 400, width: 100, height: 20 },
        { x: 400, y: 350, width: 100, height: 20 },
    ];
    traps = [
        { type: "gai", x: 520, y: 460, width: 40, height: 10 },
    ];
}

function setupLevel2() {
    currentLevel = [
        { x: 0, y: 470, width: 800, height: 30 },
        { x: 150, y: 420, width: 80, height: 20 },
        { x: 280, y: 370, width: 80, height: 20, type: "fall" },
        { x: 450, y: 330, width: 100, height: 20 },
        { x: 650, y: 470, width: 100, height: 30, type: "fake" },
    ];
    traps = [
        { type: "gai", x: 200, y: 460, width: 40, height: 10 },
        { type: "moving", x: 0, y: 300, width: 40, height: 20, speed: 8 },
        { type: "fallSpike", x: 100, y: 0, width: 200, height: 20 },
        { type: "hole", x: 650, y: 470, width: 100, height: 30 },
    ];
}

function setupLevel3() {
    currentLevel = [
        { x: 0, y: 470, width: 800, height: 30 },
        { x: 200, y: 420, width: 80, height: 20, type: "fall" },
        { x: 350, y: 370, width: 80, height: 20 },
        { x: 500, y: 320, width: 80, height: 20, type: "fake" },
        { x: 680, y: 270, width: 80, height: 20 },
    ];
    traps = [
        { type: "gai", x: 200, y: 460, width: 40, height: 10 },
        { type: "moving", x: 0, y: 300, width: 40, height: 20, speed: 10 },
        { type: "fallSpike", x: 200, y: 0, width: 200, height: 20 },
        { type: "hole", x: 700, y: 470, width: 100, height: 30 },
    ];
    goal = { x: 740, y: 240, width: 30, height: 60 };
}

function updateGame() {
    if (gameOver) {
        drawDeathScreen();
        requestAnimationFrame(updateGame);  // đồng bộ với tốc độ vẽ của trình duyệt
        return;
    }

    if (gameWin) {
        showWinMessage();
        requestAnimationFrame(updateGame);
        return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    movePlayer();
    handlePlatforms();
    handleTraps();
    handleGoal();

    for (let p of currentLevel) drawPlatform(p);
    for (let t of traps) drawTrap(t);
    drawGoal();
    drawPlayer();

    if (player.x > canvas.width - 40 && level < 3) {
        level++;
        nextLevel();
    }

    requestAnimationFrame(updateGame);
}
