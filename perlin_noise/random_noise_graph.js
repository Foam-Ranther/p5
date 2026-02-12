let inc = 0.1;
function setup() {
  createCanvas(400, 400);
  pixelDensity(1); 
}

function draw() {
  loadPixels();
  background(255);
  let yoff = 0.01;
  for (let x = 0; x < width; x++) {
    let xoff = 0.01;
    for (let y = 0; y < height; y++) {
      const index = (x + y * width) * 4; 
      const randomColor = noise(xoff, yoff) * 255
      pixels[index + 0] = randomColor; 
      pixels[index + 1] = randomColor;
      pixels[index + 2] = randomColor;
      pixels[index + 3] = 255;
      xoff += inc; 
    }
    yoff += inc; 
  }
  updatePixels();
}
