let p1; 
let p2; 
let dfr = 60
let xMove = 0; 
let yMove = 0; 

function setup() {
  createCanvas(400, 400);
  p1 = createVector(100, 100); 
  p2 = createVector(200, 200); 

  background(220);
  frameRate(dfr); 
}

function calculateMoves (p1, p2, time) {
  const xDistance = p2.x - p1.x; 
  const yDistance = p2.y - p1.y; 
  const steps = time * dfr;

  return [xDistance / steps, yDistance / steps]; 
}

function mouseClicked(){
  p2 = createVector(mouseX, mouseY); 
  
  // [xMove, yMove] = calculateMoves(p1, p2, 4); 
}

function move(p1) {
  p1.x += xMove; 
  p1.y += yMove; 
}

function draw() {
  // move(p1, p2, 10); 
  console.log(p1.)
  // circle(p1.x, p1.y, 40); 
  // noLoop(); 
}