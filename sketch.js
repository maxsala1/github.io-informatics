
let palette = ["white", "lightblue", "crimson", "black", "red"];

let triangleAngle = 0;
let artwork;

function setup() {
  createCanvas(900, 800);
  noStroke();

  artwork = createGraphics(900, 400);
  artwork.background("lightblue");

  for (let x = 0; x < 900; x += 12) {
    for (let y = 0; y < 60; y += 12) {
      let n = noise(x * 0.02, y * 0.02);
      let size = map(n, 0, 1, 5, 22);

      artwork.fill(random(palette));
      artwork.circle(x, y, size);

      artwork.fill(random(palette));
      artwork.rect(x, y, size / 2, size / 2);
    }
  }

  artwork.fill("black");
  artwork.circle(450, 230, 200);
  artwork.circle(350, 130, 100);
  artwork.circle(550, 130, 100);

  for (let x = 0; x < 900; x += 50) {
    artwork.fill(x % 100 === 0 ? "white" : "crimson");
    artwork.circle(x, 370, 30);
  }
}

function draw() {
  background("lightblue");
  image(artwork, 0, 0);

  stroke("black");
  strokeWeight(2);
  line(0, 400, 900, 400);
  noStroke();

  push();
  translate(450, 600);
  rotate(triangleAngle);

  fill("#C68642");
  triangle(0, -120, -95, 85, 95, 85);

  fill("#FFD447");
  triangle(0, -105, -82, 75, 82, 75);

  fill("crimson");
  circle(-20, -20, 28);
  circle(25, 25, 28);
  circle(10, 40, 24);
  circle(10, -30, 23);

  fill("green");
  circle(15, -55, 13);
  circle(-40, 25, 13);

  pop();

  triangleAngle += 0.03;
}
