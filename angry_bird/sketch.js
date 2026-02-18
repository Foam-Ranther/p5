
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
    console.log("updating pos"); 
    this.y = this.y + this.dy;
    this.x = this.x + 1; 
    this.dy = this.dy + this.acceleration; 
    console.log("updated : ", this.x, this.y); 
  }
}

let ball;


const bounceBall = (ball) => {
  ball.changeVelocityIfCollide();
  ball.updatePosition(); 
  fill(50);
  console.log(ball.x)
  ball.draw();
};

function setup() {
  console.log("inside setup")
  ball = new Ball(100, 300, 50, 1, 0.001);
  createCanvas(1024, 800);
  background(220);
}

function draw() {
  bounceBall(ball); 
  // ball.x += 1;
}