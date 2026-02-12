let p1; 
let p2; 
let dfr = 60

function setup() {
  createCanvas(400, 400);
  p1 = createVector(100, 100); 
  p2 = createVector(300, 300); 
  background(220);
  circle(p2.x, p2.y, 40); 
  frameRate(dfr); 
}

function calculateMoves (p1, p2, time) {
  const xDistance = p2.x - p1.x; 
  const yDistance = p2.y - p1.y; 
  console.log("f" , dfr);
  const steps = time * dfr;
  console.log(steps); 

  return [xDistance / steps, yDistance / steps]; 
}

function move(p1, p2, time) {
  const [xMove, yMove] = calculateMoves(p1, p2, time)
  console.log(xMove, yMove); 
  p1.x += xMove; 
  p1.y += yMove; 
}

function draw() {
  move(p1, p2, 10); 
  circle(p1.x, p1.y, 40); 
  // noLoop(); 
}