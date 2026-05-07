let wallThickness = 20;
let wallMargin = 50;
let playerLocation;
let playerSize = 30;
let speed = 3;
let gravityStrength = 2;
let currentWall = 'bottom'; 
let playerVelocity;

function setup() {
  createCanvas(1120, 630);
  // Start player in the center
  playerLocation = createVector(width / 2, height / 2);
  playerVelocity = createVector(0, 0);
}

function draw() {
  background(220);
  drawWalls();
  movePlayer();
  drawPlayer();

}
function drawWalls() {
  rectMode(CORNER);
  noStroke();

  fill(currentWall === 'top' ? 'orange' : 100);
  rect(wallMargin, wallMargin, width - 2 * wallMargin, wallThickness);
  fill(currentWall === 'bottom' ? 'orange' : 100);
  rect(wallMargin, height - wallMargin - wallThickness, width - 2 * wallMargin, wallThickness);
  fill(currentWall === 'left' ? 'orange' : 100);
  rect(wallMargin, wallMargin + wallThickness, wallThickness, height - 2 * wallMargin - 2 * wallThickness);
  fill(currentWall === 'right' ? 'orange' : 100);
  rect(width - wallThickness-wallMargin, wallMargin + wallThickness, wallThickness, height - 2 * wallMargin - 2 * wallThickness);
}

function drawPlayer() {
  fill(0, 150, 255);
  rectMode(CENTER);
  rect(playerLocation.x, playerLocation.y, playerSize, playerSize);
}
function movePlayer() {
  let nextX = playerLocation.x;
  let nextY = playerLocation.y;
  if (keyIsDown(65)) { // A
    nextX -= speed;
  }
  if (keyIsDown(68)) { // D
    nextX += speed;
  }
  if (keyIsDown(87)) { // W
    if (currentWall === 'bottom') {
    
    }else{
    nextY -= speed;
    }
  }
  if (keyIsDown(83)) { // S
    nextY += speed;
  }

  // Apply gravity toward the current wall
  if (currentWall === 'top') {
    nextY -= gravityStrength;
  } else if (currentWall === 'bottom') {
    nextY += gravityStrength;
  } else if (currentWall === 'left') {
    nextX -= gravityStrength;
  } else if (currentWall === 'right') {
    nextX += gravityStrength;
  }
    if (keyIsDown(DOWN_ARROW)) { // S
    currentWall = 'bottom';
  }
    if (keyIsDown(UP_ARROW)) { // A
    currentWall = 'top';
  }
  if (keyIsDown(RIGHT_ARROW)) { // D
    currentWall = 'right';
  }
  if (keyIsDown(LEFT_ARROW)) { // W
    currentWall = 'left';
    }

  let half = playerSize / 2;
  nextX = constrain(nextX, wallThickness + half + wallMargin, width - wallThickness - half - wallMargin);
  nextY = constrain(nextY, wallThickness + half + wallMargin, height - wallThickness - half - wallMargin);
  playerLocation.x = nextX;
  playerLocation.y = nextY;
}