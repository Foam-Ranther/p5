function setup() {
  createCanvas(400, 400);
  background(255);
}

function draw() {
  const x = randomGaussian(200, 50); 
  circle(x, 200, 40); 
}
