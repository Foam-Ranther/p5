let p1;
let dfr = 60;
let ball;
let radius = 2;
const balls = [];
const speed = 21.2;
const delta = 1.2;
class Ball {
  constructor(step, pos, radius) {
    this.pos = pos;
    this.step = step;
    this.angle = 0;
    this.radius = radius;
  }

  move() {
    const newX = this.step * cos(this.angle);
    const newY = this.step * sin(this.angle);
    this.pos.x += newX;
    this.pos.y += -1 * newY;
  }

  show() {
    circle(this.pos.x, this.pos.y, 2 * this.radius);
  }

  setAngle(angle) {
    this.angle = angle;
  }

  checkIfBoundary() {
    if (this.pos.x + this.radius >= width || this.pos.x - this.radius <= 0) {
      this.angle = 180 - this.angle;
    }
    if (this.pos.y + this.radius >= height || this.pos.y - this.radius <= 0) {
      this.angle = -1 * this.angle;
    }
  }
}

function bounce(ball) {
  ball.checkIfBoundary();
  ball.move();
  ball.show();
}

function setup() {
  createCanvas(400, 400);
  p1 = createVector(100, 100);
  const p2 = createVector(100, 100);
  background(220);
  angleMode(DEGREES);
  frameRate(dfr);
  ball = new Ball(speed, p1, radius);
  ball.setAngle(45 - delta);
  const nBall = new Ball(speed, p2, radius);
  nBall.setAngle(45 + delta);
  balls.push(ball, nBall);
}

function draw() {
  fill(0);
  // balls.forEach(ball => bounce(ball))
  bounce(balls[0]);
  bounce(balls[1]);
  // noLoop();
}
