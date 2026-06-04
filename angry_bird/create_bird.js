let groundPos = 500;
let ballPos = 450; 
let angle = 40; 
let dfr = 60 ; 
let distance = 20; 
let diameter = 50;
let slingerRadius = 50; 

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


function mouseClicked() {
  console.log(mouseX, mouseY, mouseButton) 
}

const drawGround = (yPos) => {
  fill(0); 
  line(0, yPos, width, yPos); 
}

const drawBall = (radius) => {
  const distanceSquared =((mouseX - 100) ** 2 + (mouseY - 500 ) ** 2 ); 
  const isWithinRange = distanceSquared < radius ** 2; 
  console.log(isWithinRange,mouseIsPressed, distanceSquared); 
  if (mouseIsPressed && isWithinRange) {
    console.log("inside if"); 
    circle(mouseX, mouseY, 10); 
  }
}


function setup() {
  createCanvas(600, 600 )
  ball = new Ball(100, groundPos - 40, 10, 1, 0, 0, -0.01, 0);
  background(220)
}


function draw() {
  background(220, 220, 220, 0.5);
  fill(180); 
  circle(100, 500, slingerRadius * 2); 
  drawBall(slingerRadius)
}
