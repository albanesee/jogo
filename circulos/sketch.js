let circleX;
let circleY;
let circleRadius = 0;
let circleMaximumRadius;
let circleColor;
let score = 0;
let highScore;
let currentShape = 0;

function setup() {
  createCanvas(720, 400);
  colorMode(HSB);
  noStroke();
  ellipseMode(RADIUS);
  textSize(36);

  highScore = getItem('high score');

  if (highScore === null) {
    highScore = 0;
  }
}

function draw() {
  background(20);

  if (circleRadius > 0) {
    fill(circleColor);
    drawShape(circleX, circleY, circleRadius);

    circleRadius -= 1;

    textAlign(RIGHT, TOP);
    fill(220);
    text(score, width - 20, 20);
  } else {
    endGame();
  }
}

function startGame() {
  score = 0;
  circleMaximumRadius = min(height / 2, width / 2);
  resetCircle();
}

function endGame() {
  noLoop();

  highScore = max(highScore, score);
  storeItem('high score', highScore);

  textAlign(CENTER, CENTER);
  fill(220);

  let startText = `Shape Clicker
Clique na forma antes que suma
Score: ${score}
High score: ${highScore}
Clique para jogar`;

  text(startText, 0, 0, width, height);
}

function resetCircle() {
  circleRadius = circleMaximumRadius;
  circleX = random(circleRadius, width - circleRadius);
  circleY = random(circleRadius, height - circleRadius);
  circleColor = color(random(240, 360), random(40, 80), random(50, 90));

  currentShape = (currentShape + 1) % 14;
}

function mousePressed() {
  if (isLooping()) {
    let distanceToCircle = dist(mouseX, mouseY, circleX, circleY);

    if (distanceToCircle < circleRadius) {
      circleMaximumRadius = max(circleMaximumRadius - 1, 15);
      resetCircle();
      score += 1;
    }
  } else {
    startGame();
    loop();
  }
}

function drawShape(x, y, r) {
  switch (currentShape) {
    case 0:
      circle(x, y, r);
      break;
    case 1:
      rectMode(CENTER);
      rect(x, y, r * 2, r * 2);
      break;
    case 2:
      triangle(x, y - r, x - r, y + r, x + r, y + r);
      break;
    case 3:
      rectMode(CENTER);
      rect(x, y, r * 2.4, r * 1.4);
      break;
    case 4:
      quad(x, y - r, x + r, y, x, y + r, x - r, y);
      break;
    case 5:
      polygon(x, y, r, 5);
      break;
    case 6:
      polygon(x, y, r, 6);
      break;
    case 7:
      polygon(x, y, r, 8);
      break;
    case 8:
      star(x, y, r / 2, r, 5);
      break;
    case 9:
      heart(x, y, r);
      break;
    case 10:
      cross(x, y, r);
      break;
    case 11:
      trapezoidShape(x, y, r);
      break;
    case 12:
      arrowShape(x, y, r);
      break;
    case 13:
      crescentMoon(x, y, r);
      break;
  }
}

function polygon(x, y, radius, npoints) {
  let angle = TWO_PI / npoints;
  beginShape();
  for (let a = 0; a < TWO_PI; a += angle) {
    vertex(x + cos(a) * radius, y + sin(a) * radius);
  }
  endShape(CLOSE);
}

function star(x, y, radius1, radius2, npoints) {
  let angle = TWO_PI / npoints;
  let halfAngle = angle / 2;

  beginShape();
  for (let a = 0; a < TWO_PI; a += angle) {
    vertex(x + cos(a) * radius2, y + sin(a) * radius2);
    vertex(x + cos(a + halfAngle) * radius1, y + sin(a + halfAngle) * radius1);
  }
  endShape(CLOSE);
}

function heart(x, y, size) {
  beginShape();
  for (let a = 0; a < TWO_PI; a += 0.1) {
    let px = size * 0.05 * 16 * pow(sin(a), 3);
    let py = -size * 0.05 * (
      13 * cos(a) -
      5 * cos(2 * a) -
      2 * cos(3 * a) -
      cos(4 * a)
    );
    vertex(x + px, y + py);
  }
  endShape(CLOSE);
}

function cross(x, y, r) {
  rectMode(CENTER);
  rect(x, y, r * 0.8, r * 2);
  rect(x, y, r * 2, r * 0.8);
}

function trapezoidShape(x, y, r) {
  quad(
    x - r, y + r,
    x + r, y + r,
    x + r * 0.5, y - r,
    x - r * 0.5, y - r
  );
}

function arrowShape(x, y, r) {
  beginShape();
  vertex(x - r, y);
  vertex(x, y - r);
  vertex(x, y - r / 2);
  vertex(x + r, y - r / 2);
  vertex(x + r, y + r / 2);
  vertex(x, y + r / 2);
  vertex(x, y + r);
  endShape(CLOSE);
}

function crescentMoon(x, y, r) {
  circle(x, y, r);
  fill(20);
  circle(x + r * 0.4, y, r);
  fill(circleColor);
}