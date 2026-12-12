
let palette = [
  "white",
  "lightblue",
  "crimson",
  "black",
  "red"
];

let noiseScale = 0.02;
let triangleAngle = 0;
let artwork;

function setup() {
  createCanvas(windowWidth, 800);
  noStroke();
  createArtwork();
}

function createArtwork() {
  artwork = createGraphics(width, 400);
  artwork.noStroke();
  artwork.background("lightblue");

  let tileResolution = Math.ceil(width / 9);
  let tileSize = width / tileResolution;

  artwork.rectMode(CENTER);

  for (let x = 0; x < width; x += tileSize) {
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

  let centerX = width / 2;

  artwork.fill("black");
  artwork.circle(centerX, 230, 200);
  artwork.circle(centerX - 100, 130, 100);
  artwork.circle(centerX + 100, 130, 100);
  
  for (let x = 0; x < width; x += 50) {
    if (x % 100 === 0) {
      artwork.fill("white");
    } else {
      artwork.fill("crimson");
    }

    artwork.circle(x, 370, 30);
  }
}

function draw() {
  background("lightblue");

  image(artwork, 0, 0);

  noStroke();
  fill("lightblue");
  rect(0, 400, width, 400);

  stroke("black");
  strokeWeight(2);
  line(0, 400, width, 400);
  noStroke();

  push();
  translate(width / 2, 600);
  rotate(triangleAngle);

  fill("#C68642");
  triangle(
    0, -120,
    -95, 85,
    95, 85
  );

  fill("#FFD447");
  triangle(
    0, -105,
    -82, 75,
    82, 75
  );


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

function windowResized() {
  resizeCanvas(windowWidth, 800);
  createArtwork();
}
