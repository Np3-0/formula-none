import Car from "./Car.js";

let car;
const dist = 250;
const height = 120;
let hud;
let paused = false;

function setup() {
    createCanvas(windowWidth, windowHeight, WEBGL);
    angleMode(DEGREES);
    car = new Car(createVector(100, 200, 20));
    hud = createGraphics(windowWidth, windowHeight);
    hud.textSize(48);
}

function draw() {
    paused ? showPauseMenu() : showGame();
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
    const cy = windowHeight * 0.5;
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
    hud.text(kmh, windowWidth * 0.1, windowHeight * 0.5 - 50);

    push();
    camera();
    drawingContext.disable(drawingContext.DEPTH_TEST);
    image(hud, -width/2, -height/2);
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
    hud.text("Formula None", width/2, windowHeight/2);
    hud.text("Click Escape to resume", width/2, windowHeight/2 + 50);
    hud.pop();

    renderScene();
    drawOverlay();
}

function renderScene() {
    background(220);
    camera(
        car.pos.x + sin(car.angle) * dist,
        car.pos.y - height,
        car.pos.z + cos(car.angle) * dist,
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
    image(hud, -width/2, -windowHeight/2);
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

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    hud.resizeCanvas(windowWidth, windowHeight);
}

window.setup = setup;
window.draw = draw;
window.keyPressed = keyPressed;
window.windowResized = windowResized;
window.keyReleased = keyReleased;