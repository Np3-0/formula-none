import Car from "./Car.js";

let car;
let dist = 250;
let height = 120;
let hud;

function setup() {
    createCanvas(windowWidth, windowHeight, WEBGL);
    angleMode(DEGREES);
    car = new Car(createVector(100, 200, 20));
    hud = createGraphics(windowWidth, windowHeight);
    hud.textSize(48);
}

function draw() {
    background(220);
    
    handleMovement();

    car.update();
    camera(
        car.pos.x + sin(car.angle) * dist,
        car.pos.y - height,
        car.pos.z + cos(car.angle) * dist,
        car.pos.x, car.pos.y, car.pos.z
    );

    drawGround();
    car.render();

    drawHUD();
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
    hud.clear();
    hud.fill(0);
    hud.text(`${kmh} km/h`, 20, 80);

    push();
    camera();
    drawingContext.disable(drawingContext.DEPTH_TEST);
    image(hud, -width/2, -height/2);
    drawingContext.enable(drawingContext.DEPTH_TEST);
    pop();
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

window.setup = setup;
window.draw = draw;
window.keyPressed = keyPressed;