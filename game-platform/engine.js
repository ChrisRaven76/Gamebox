let canvas = document.getElementById("playCanvas");
let ctx = canvas.getContext("2d");

let player = null;
let enemies = [];
let goal = null;

// Load game
document.getElementById("loadGame").onclick = () => {
    let data = JSON.parse(localStorage.getItem("myGame"));
    if (!data) return alert("No saved game!");

    data.forEach(obj => {
        if (obj.type === "player") player = { x: obj.x, y: obj.y };
        if (obj.type === "enemy") enemies.push({ x: obj.x, y: obj.y });
        if (obj.type === "goal") goal = { x: obj.x, y: obj.y };
    });

    loop();
};

// Player movement
let keys = {};
document.addEventListener("keydown", e => keys[e.key] = true);
document.addEventListener("keyup", e => keys[e.key] = false);

// Game loop
function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
}

function update() {
    if (!player) return;

    if (keys["w"]) player.y -= 2;
    if (keys["s"]) player.y += 2;
    if (keys["a"]) player.x -= 2;
    if (keys["d"]) player.x += 2;

    // Collision with goal
    if (goal && isColliding(player, goal)) {
        alert("YOU WIN!");
        location.reload();
    }

    // Collision with enemies
    enemies.forEach(e => {
        if (isColliding(player, e)) {
            alert("You hit an enemy!");
            location.reload();
        }
    });
}

// Simple collision check
function isColliding(a, b) {
    return Math.abs(a.x - b.x) < 20 && Math.abs(a.y - b.y) < 20;
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (player) {
        ctx.fillStyle = "cyan";
        ctx.fillRect(player.x - 10, player.y - 10, 20, 20);
    }

    enemies.forEach(e => {
        ctx.fillStyle = "red";
        ctx.fillRect(e.x - 10, e.y - 10, 20, 20);
    });

    if (goal) {
        ctx.fillStyle = "yellow";
        ctx.fillRect(goal.x - 10, goal.y - 10, 20, 20);
    }
}
