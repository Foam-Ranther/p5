class Walker {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.tx = 0; 
    this.ty = 1000; 
  }

  show() {
    noStroke();
    circle(this.x, this.y, 40);
  }

  step() {
    let xstep = map(noise(this.tx), 0, 1, 0, width); 
    let ystep = map(noise(this.ty), 0, 1, 0, width); 
    this.x += xstep;
    this.y += ystep;
    this.tx += 0.01;
    this.ty += 0.01;
  }
}


function setup() {
  walker = new Walker(100, 100);
  createCanva(400, 400);
  background(255);
}

function draw() {
  fill(0, 20); 
  walker.step();
  walker.show();
}
