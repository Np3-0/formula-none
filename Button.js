export default class Button {
    constructor(x, y, w, h, r, str, strSize) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.r = r;
        this.str = str;
        this.strSize = strSize;
    }

    render(g) {
        g.push();
        g.rectMode(CORNER);
        g.fill(0);
        g.stroke(255);
        g.strokeWeight(4);
        g.rect(this.x, this.y, this.w, this.h, this.r);
        g.fill(0);
        g.textSize(this.strSize);
        g.noStroke();
        g.fill(255);
        g.text(this.str, this.x + this.w/2, this.y + this.h/2);
        g.pop();
    }

    contains(px, py) {
        return (px >= this.x) && (px < this.x + this.w) && (py >= this.y && py < this.y + this.h);
    }
}