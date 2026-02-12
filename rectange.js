class Walker {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  show() {
    stroke(2);
    point(this.x, this.y);
  }

  step() {
    let xstep = random(-1, 1);
    let ystep = random(-1, 1);
    this.x += xstep;
    this.y += ystep;
  }
}


function setup() {
  walker = new Walker(100, 100);
  createCanvas(640, 240);
  background(255);
}

function draw() {
  walker.step();
  walker.show();
}
