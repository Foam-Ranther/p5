class Ball {
  constructor(x, y, diameter, dx, dy, acceleration) {
    this.x = x;
    this.y = y;
    this.dy = dy;
    this.dx = dx;
    this.diameter = diameter;
    this.acceleration = acceleration;
  }

  draw() {
    circle(this.x, this.y, this.diameter);
  }

  invertVelocity () {
    this.dy = -1 * this.dy; 
  }

  changeVelocityIfCollide () {
    if (this.y + this.diameter / 2 >= height) {
      this.invertVelocity(); 
    }
    if (this.y - this.diameter / 2 <= 0) {
      this.invertVelocity(); 
    }
  }

  updatePosition() {
    this.y = this.y + this.dy;
    this.dy = this.dy + this.acceleration; 
  }
}

let ball;

function setup() {
  ball = new Ball(100, 300, 50, 1, 0.001);
  createCanvas(400, 400);
}

const bounceBall = (ball) => {
  ball.changeVelocityIfCollide();
  ball.updatePosition(); 
  ball.draw();
  fill(50);
};

function draw() {
  background(255);
  bounceBall(ball);
}
