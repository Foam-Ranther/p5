let groundPos = 500;
let angle = 40; 
let dfr = 60 ; 
let distance = 20; 
class Ball {
  constructor(x, y, diameter, mass, dx, dy, gravity, airdrag) {
    this.x = x;
    this.y = y;
    this.dy = dy;
    this.dx = dx;
    this.diameter = diameter;
    this.gravity = gravity;
    this.airdrag = airdrag;
    this.mass = mass;
  }

  show() {
    circle(this.x, this.y, this.diameter);
  }

  updatePosition() {
    this.y = this.y - this.dy;
    this.x = this.x + this.dx;
  }

  updateVelocity() {
    this.dx += this.airdrag;
    this.dy += this.gravity;
    console.log("dx" , this.dx, "dy", this.dy)
  }

  setVelocity(velocity) {
    this.dx = velocity.vx;
    this.dy = velocity.vy;
  }
  
  changeVelocityIfCollide(groundPos) {
    if (this.y + this.diameter / 2 >= groundPos) {
      this.dy = (this.dy * -1) - 0.4;
    }

    if (this.y > groundPos) {
      this.y = groundPos; 
    }
    // if (this.x - this.diameter / 2 <= 0 || this.x + this.diameter / 2 > width) {
    //   this.x *= -1;
    // }
  }
}

let ball;

const calculateVelocityComponent = (v, angle) => {
  return { vx: v * Math.cos(angle) , vy: v * Math.sin(angle) };
};

const calculateVelocity = (ball, x) => {
  const k = 0.01;
  const v = Math.sqrt((k * x * x) / ball.mass);
  return v;
};

const calculateAngle = (currentPosition, ball) => {
  const m = (currentPosition.y - ball.y) / (currentPosition.y - ball.y);
  const angleInRadian = Math.atan(m);
  const angleInDegree = (angleInRadian * 180) / Math.PI;
  console.log(angleInDegree);
  return (angle * Math.PI/ 180)
  return angleInRadian;
};

const setInitialVelocity = (ball, currentPosition) => {
  const angleInRadian = calculateAngle(currentPosition, ball);
  dist(currentPosition.x, currentPosition.y, ball.x, ball.y)
  const velocity = calculateVelocity(ball, distance);
  console.log(velocity); 
  const vVector = calculateVelocityComponent(velocity, angleInRadian);
  ball.setVelocity(vVector);
};

const motion = (ball) => {
  ball.changeVelocityIfCollide(groundPos)
  ball.updatePosition();
  ball.show();
  ball.updateVelocity();
};

const drawGround = (yPos) => {
  line(0, yPos, width, yPos); 
}

function setup() {
  
  ball = new Ball(100, groundPos - 40, 10, 1, 0, 0, -0.01, 0);
  createCanvas(800, 600);
  // angleMode(degrees);
  setInitialVelocity(ball, { x: -100, y: -100 });
  frameRate(dfr)
  background(220)
}

function draw() {

  background(220, 220, 220, 0.5);
  drawGround(groundPos);  
  motion(ball);
}

// const pos = {x : 0, y : 0, mass : 1};

// const currentPosition = {x : -100, y : -100};
// calculateVelocity(pos, currentPosition);
  