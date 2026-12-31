import Car from "./Car.js";
import Button from "./Button.js";
import Ticker from "./Ticker.js";

let car;
const camDist = 250;
const camHeight = 120;
let hud;
let paused = false;
let titleFont;
let mode = 0;
let startButtons = [];
let startTicker;
let bestTime = "0";

async function setup() {
    createCanvas(windowWidth, windowHeight, WEBGL);
    frameRate(60);
    angleMode(DEGREES);
    titleFont = await loadFont("/assets/FasterOne-Regular.ttf");
    car = new Car(createVector(100, 200, 20));
    startTicker = new Ticker(-10, windowHeight * 0.925, windowWidth + 20, 150, 4, 255, 0, ["England", "Monaco", "Florida", "Spain", "Nevada"], windowWidth/5);
    textFont(titleFont);

    hud = createGraphics(windowWidth, windowHeight);
    hud.textFont(titleFont);
    hud.textSize(48);
}

function draw() {
    if (paused) {
        showPauseMenu();
    } else {
        switch (mode) {
            case 0:
                showStartMenu();
                break;
            case 1:
                showGame();
        }
    }
}

function drawGround() {
    push();
    translate(0, 210, 0);
    rotateX(90);
    fill(120);
    plane(5000, 5000, 20, 20);
    pop();
}

function drawHUD() {
    const kmh = Math.round(Math.abs(car.speed) * 12.05);

    const cx = windowWidth * 0.1;
    const cy = windowHeight * 0.95;
    const r = 200;
    
    hud.clear();

    hud.fill(0);
    hud.stroke(227, 117, 14);
    hud.strokeWeight(8);
    hud.arc(cx, cy, r * 2, r * 2, PI, 2 * PI, CHORD);

    const angle = map(kmh, 0, 350, 180, 360, true);
    const len = r - 20;
    hud.stroke(255, 0, 0);
    hud.strokeWeight(5);
    hud.line(cx, cy, cx + cos(angle) * len, cy + + sin(angle) * len);

    hud.noStroke();
    hud.fill(255);
    hud.textAlign(CENTER, CENTER);
    hud.text(kmh, cx, cy - 50);

    push();
    camera();
    drawingContext.disable(drawingContext.DEPTH_TEST);
    image(hud, -windowWidth/2, -windowHeight/2);
    drawingContext.enable(drawingContext.DEPTH_TEST);
    pop();

}

function showPauseMenu() {
    hud.clear();
    hud.background(227, 117, 14, 125);

    hud.push();
    hud.noStroke();
    hud.textSize(64);
    hud.textAlign(CENTER, CENTER);
    hud.fill(0);
    hud.text("Formula None", windowWidth/2, windowHeight/2);
    hud.text("Click Escape to resume", windowWidth/2, windowHeight/2 + 50);
    hud.pop();

    renderScene();
    drawOverlay();
}

function showStartMenu() {
    hud.clear();
    hud.background(227, 117, 14);

    hud.push();
    hud.textAlign(CENTER, CENTER)
    hud.textSize(windowWidth * .06);
    hud.fill(0)
    hud.text("Formula\nNone", windowWidth/4, windowHeight/4);
    hud.textSize(windowWidth * 0.03);
    hud.text(`Best Time: ${bestTime == "0" ? "No record yet!" : bestTime}`, windowWidth/4, windowHeight/2);

    startButtons[0] = new Button(windowWidth * (2/3), windowHeight/7, windowWidth * 0.2, 250, 25, "Start!", windowWidth * 0.04);
    startButtons[1] = new Button(windowWidth * (2/3), windowHeight/3 + 50, windowWidth * 0.2, 250, 25, "Settings", windowWidth * 0.03);
    startButtons[2] = new Button(windowWidth * (2/3), windowHeight * (3/5), windowWidth * 0.2, 250, 25, "Credits", windowWidth * 0.035);
    startButtons.forEach((button) => {
        button.render(hud);
    });

    const isHovering = startButtons.some((button) => button.contains(mouseX, mouseY));
    cursor(isHovering ? HAND : ARROW);
    startTicker.update();
    startTicker.render(hud);

    hud.pop();
    renderScene();
    drawOverlay();
}

function renderScene() {
    background(220);
    camera(
        car.pos.x + sin(car.angle) * camDist,
        car.pos.y - camHeight,
        car.pos.z + cos(car.angle) * camDist,
        car.pos.x, car.pos.y, car.pos.z
    );

    drawGround();
    car.render();
}

function drawOverlay() {
    push();
    camera();
    noStroke();
    drawingContext.disable(drawingContext.DEPTH_TEST);
    image(hud, -windowWidth/2, -windowHeight/2);
    drawingContext.enable(drawingContext.DEPTH_TEST);
    pop();
}

function showGame() {
    handleMovement();
    car.update();
    renderScene();
    drawHUD();
}

function handleMovement() {
    car.throttle = 0;
    car.steer = 0;

    if (keyIsDown("KeyD") || keyIsDown("ArrowRight")) car.steer -= 1;
    if (keyIsDown("KeyA") || keyIsDown("ArrowLeft"))  car.steer += 1;
    if (keyIsDown("KeyW") || keyIsDown("ArrowUp"))    car.throttle += 1;
    if (keyIsDown("KeyS") || keyIsDown("ArrowDown"))  car.throttle -= 1;
}

function keyPressed() {
    return false;
}

function keyReleased(event) {

    if (event.code == "Escape") {
        paused = !paused;
    }

    return false;
}

function mousePressed() {
    if (mode == 0 && startButtons[0].contains(mouseX, mouseY)) {
        mode = 1;
    }
    return false;
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    hud.resizeCanvas(windowWidth, windowHeight);
}

window.setup = setup;
window.draw = draw;
window.keyPressed = keyPressed;
window.windowResized = windowResized;
window.keyReleased = keyReleased;
window.mousePressed = mousePressed;