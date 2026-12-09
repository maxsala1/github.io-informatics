
let palette = [
  "white",
  "lightblue",
  "crimson",
  "black",
  "red"
];

let canvasSize = 900;
let noiseScale = 0.02;
let triangleAngle = 0;
let artwork;
let canvasElement;

function setup() {
  canvasElement = createCanvas(700, 620);
  canvasElement.parent("artwork-container");

  noStroke();

  artwork = createGraphics(900, 400);
  artwork.noStroke();
  artwork.background("lightblue");

  // Alternating circles along the bottom
  for (let x = 0; x < 1000; x += 50) {
    if (x % 100 === 0) {
      artwork.fill("white");
    } else {
      artwork.fill("crimson");
    }
    artwork.circle(x, 370, 30);
  }

  // Mickey Mouse shape
  artwork.fill("black");
  artwork.circle(420, 230, 200);
  artwork.circle(520, 130, 100);
  artwork.circle(320, 130, 100);

  // Noise pattern
  let tileResolution = 100;
  let tileSize = canvasSize / tileResolution;

  artwork.rectMode(CENTER);

  for (let x = 0; x < canvasSize; x += tileSize) {
    for (let y = 1; y < 50; y += tileSize) {
      let centerX = x + tileSize / 2;
      let centerY = y + tileSize / 2;

      let n = noise(x * noiseScale, y * noiseScale);

      let circleSize = map(
        n, 0, 1,
        tileSize * 0.5,
        tileSize * 2.2
      );

      artwork.fill(random(palette));
      artwork.circle(centerX, centerY, circleSize);

      let squareSize = random(
        circleSize * 0.2,
        circleSize * 0.55
      );

      artwork.fill(random(palette));
      artwork.rect(centerX, centerY, squareSize, squareSize);
    }
  }
}

function draw() {
  background("lightblue");

  // Scale the original artwork into the smaller canvas
  let scaleFactor = min(width / 900, height / 800);

  push();
  translate(
    (width - 900 * scaleFactor) / 2,
    (height - 800 * scaleFactor) / 2
  );
  scale(scaleFactor);

  // Original artwork
  image(artwork, 0, 0);

  // Bottom background
  noStroke();
  fill("lightblue");
  rect(0, 400, 900, 400);

  // Divider
  stroke("black");
  strokeWeight(2);
  line(0, 400, 900, 400);
  noStroke();

  // Spinning pizza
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

  pop();

  triangleAngle += 0.03;
}

function windowResized() {
  let newWidth = min(700, windowWidth - 40);
  resizeCanvas(newWidth, newWidth * 620 / 700);
}
