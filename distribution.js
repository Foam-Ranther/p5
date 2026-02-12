class GraphRect {
  constructor(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
  }

  show() {
    stroke(2);
    rect(this.x, this.y, this.w, this.h);
  }

  increaseIny() {
    this.h--;
  }

  acceptreject() {
    let r1 = random(1);

    let r2 = random(1);

    if (r2 < r1) {
      return r1;
    }
  }
}

const createDistribution = (count) => {
  const distribution = [];
  const widthOfEach = width / count;
  for (let i = 0; i < count; i++) {
    const comp = new GraphRect(widthOfEach * i, height, widthOfEach, 0);
    distribution.push(comp);
  }
  return distribution;
};

let count;
let distribution;

function setup() {
  createCanvas(400, 400);
  let count = 20;
  distribution = createDistribution(count);
  background(255);
}

function draw() {
  const randomIndex = parseInt(random(20));
  const ele = distribution[randomIndex];
  ele.increaseIny();
  ele.show();
}
