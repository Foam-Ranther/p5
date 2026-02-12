let p1; 
let dfr = 60
let angle = 30; 
let offset = 1; 

function setup() {
  createCanvas(400, 400);
  p1 = createVector(100, 100); 
  background(220);
  frameRate(dfr); 
}

function move(p1, angle, offset) {
  p1.x = offset * cos(angle);
  p1.y = offset * sin(angle); 
  circle(p1.x, p1.y, 40)
}

function draw() {
  move(p1, angle, offset); 
  noLoop(); 
}