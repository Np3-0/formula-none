import Car from "./Car.js";
import Button from "./Button.js";
import ImgButton from "./ImgButton.js";
import Ticker from "./Ticker.js";

let car;
const camDist = 250;
const camHeight = 120;
let hud;
let paused = false;
let titleFont;
let mode = 0;
let startButtons = [];
let stageButtons = [];
let locations = [
    {name: "England", link: "/assets/maps/england.png", img: null},
    {name: "Florida", link: "/assets/maps/florida.png", img: null},
    {name: "Monaco", link: "/assets/maps/monaco.png", img: null},
    {name: "Nevada", link: "/assets/maps/nevada.png", img: null},
    {name: "Spain", link: "/assets/maps/spain.png", img: null},
];
let mapLocation = "";
let startTicker;
let bestTime = "0";

async function setup() {
    createCanvas(windowWidth, windowHeight, WEBGL);
    frameRate(60);
    angleMode(DEGREES);
    titleFont = await loadFont("/assets/FasterOne-Regular.ttf");
    locations.forEach( async location => {
        location["img"] = await loadImage(location['link']);
    })
    car = new Car(createVector(100, 200, 20));
    startTicker = new Ticker(-10, windowHeight * 0.925, windowWidth + 20, 150, 4, 255, 0, locations.map(location => location.name), windowWidth/5);
    textFont(titleFont);

    hud = createGraphics(windowWidth, windowHeight);
    hud.textFont(titleFont);
    hud.textSize(48);
}

function draw() {
    if (paused && mode == 1) {
        showPauseMenu();
    } else {
        switch (mode) {
            case 0:
                showStartMenu();
                break;
            case 1:
                showGame();
                break;
            case 2:
                showStageSelect();
                break;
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

    startButtons[0] = new Button(windowWidth * (2/3), windowHeight/7, windowWidth * 0.2, windowHeight * 0.175, 25, "Start!", windowWidth * 0.04);
    startButtons[1] = new Button(windowWidth * (2/3), windowHeight/3 + 50, windowWidth * 0.2, windowHeight * 0.175, 25, "Settings", windowWidth * 0.03);
    startButtons[2] = new Button(windowWidth * (2/3), windowHeight * (3/5), windowWidth * 0.2, windowHeight * 0.175, 25, "Credits", windowWidth * 0.035);
    startButtons.forEach((button) => button.render(hud));

    const isHovering = startButtons.some((button) => button.contains(mouseX, mouseY));
    cursor(isHovering ? HAND : ARROW);
    startTicker.update();
    startTicker.render(hud);
    hud.pop();

    renderScene();
    drawOverlay();
}

function showStageSelect() {
    hud.clear();
    hud.background(227, 117, 14);

    hud.push();
    hud.textAlign(CENTER, CENTER)
    hud.textSize(windowWidth * .04);
    hud.fill(0)
    hud.text("Choose Stage!", windowWidth/2, windowHeight/6);

    const scale = 0.75;
    const gap = windowWidth * 0.07;
    const buttonWidth = ((windowWidth * 0.9 - windowWidth * 0.009 * (locations.length - 1)) / locations.length) * scale;
    const rowWidth = buttonWidth * locations.length + gap * (locations.length - 1);
    const start = (windowWidth - rowWidth)/2;

    locations.forEach((location, index) => {
        const x = start + index * (buttonWidth + gap);
        stageButtons[index] = new ImgButton(x, windowHeight/4, buttonWidth, windowHeight/3 * scale, 25, location["name"], windowWidth * 0.03 * scale, location["img"]);
    });

    stageButtons.push(new Button(windowWidth/3, windowHeight * (3/4), windowWidth/3, windowHeight/5, 25, `Go to ${mapLocation ? mapLocation : "someplace"}`, windowWidth * 0.03));
    stageButtons.forEach((button) => button.render(hud));
    const isHovering = stageButtons.some((button) => button.contains(mouseX, mouseY));
    cursor(isHovering ? HAND : ARROW);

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
        cursor(ARROW);
        mode = 2;
    } else if (mode == 2) {
        if (stageButtons[0].contains(mouseX, mouseY)) {
            mapLocation = "England";
        } else if (stageButtons[1].contains(mouseX, mouseY)) {
            mapLocation = "Florida";
        } else if (stageButtons[2].contains(mouseX, mouseY)) {
            mapLocation = "Monaco";
        } else if (stageButtons[3].contains(mouseX, mouseY)) {
            mapLocation = "Nevada";
        } else if (stageButtons[4].contains(mouseX, mouseY)) {
            mapLocation = "Spain";
        } else if (stageButtons[5].contains(mouseX, mouseY) && mapLocation != "") {
            cursor(ARROW);
            mode = 1;
        }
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