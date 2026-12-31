
export default class Ticker {
    constructor(x, y, w, h, strokeW, strokeCol, col, strArr, spacing) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.strokeW = strokeW;
        this.strokeCol = strokeCol;
        this.col = col;
        this.strArr = strArr;
        this.spacing = spacing;
        this.speed = 2;
        this.offset = 0;
    }

    update() {
        const wid = this.strArr.length * this.spacing;
        this.offset = (this.offset + this.speed) % wid;
    }

    render(g) {
        g.push();
        g.stroke(this.strokeCol);
        g.strokeWeight(this.strokeW);
        g.fill(this.col);
        g.rect(this.x, this.y, this.w, this.h);
        g.noStroke();
        g.fill(this.strokeCol);
        
        for (let i = -this.strArr.length; this.offset + i * this.spacing < this.w + this.spacing; i++) {
            const str = this.strArr[(i + this.strArr.length) % this.strArr.length];
            const textPos = this.x + this.offset + i * this.spacing;
            g.text(str, textPos, this.y + this.h/2 - 25);
        }
        g.pop();
    }
}