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
    const choices = [[-1, 0], [0, 1], [0, -1], [1, 0], [1, 0]]; 
    let [xStep, yStep] = random(choices); 
    this.x += xStep; 
    this.y += yStep;
  }
}

let walker; 
function setup() {
  walker = new Walker(100, 100);
  createCanvas(400, 400);
  background(255);
}

function draw() {
  walker.step();
  walker.show();
}
