const maxSpeed = 29;
const maxReverse = 4;
const accelRate = 0.17;
const brakeRate = 0.2;
const friction = 0.995;
const turnRate = 1;

export default class Player {

    constructor(pos) {
        this.pos = pos;
        this.speed = 0;
        this.angle = 0;
        this.throttle = 0; // 1 = forward, 1 = reverse
        this.steer = 0; // 1 = left, -1 = right
    }
    
    update() {
        if (this.throttle !== 0) {
            const braking = this.throttle * this.speed < 0;
            this.speed += this.throttle * (braking ? brakeRate : accelRate);
        } else {
            this.speed *= friction;
        }
        this.speed = constrain(this.speed, -maxReverse, maxSpeed);

        this.angle += this.steer * turnRate * constrain(this.speed / 3, -1, 1);
        this.pos.x -= sin(this.angle) * this.speed;
        this.pos.z -= cos(this.angle) * this.speed;
    }

    render() {
        push();
        translate(this.pos.x, this.pos.y, this.pos.z);
        rotateY(this.angle);
        normalMaterial();
        box(40, 20, 50);
        pop();
        textSize(32);
        text(this.speed, 0, 0, 0  );
    }
}