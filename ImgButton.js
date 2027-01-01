export default class ImgButton {
    constructor(x, y, w, h, r, str, strSize, img) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.r = r;
        this.str = str;
        this.strSize = strSize;
        this.img = img;
    }

    render(g) {
        g.push();
        g.stroke(0);
        g.fill(255);
        g.strokeWeight(4);
        g.rect(this.x, this.y, this.w, this.h, this.r);

        const pad = this.w * 0.08;
        const labelHeight = this.strSize * 2;

        const boxW = this.w - pad * 2;
        const boxH = this.w - pad * 2 - labelHeight;
        const s = min(boxW / this.img.width, boxH / this.img.height);
        const imgW = this.img.width * s;
        const imgH = this.img.height * s;
        g.image(this.img, this.x + (this.w - imgW) / 2, this.y + pad + (boxH - imgH) / 2, imgW, imgH);

        g.textSize(this.strSize);
        g.textAlign(CENTER);
        g.noStroke();
        g.fill(0);
        g.text(this.str, this.x + this.w / 2, this.y + (this.h - windowHeight * 0.05));
        g.pop();
    }

    contains(px, py) {
        return (px >= this.x) && (px < this.x + this.w) && (py >= this.y && py < this.y + this.h);
    }
}