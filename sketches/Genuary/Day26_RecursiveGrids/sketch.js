// GENUARY Day 26 - Recursive Grids
// Prompt: Split the canvas into a grid of some kind and recurse on each cell again and again.
// Credit: Piero

let maxDepth = 5;

function setup() {
  createCanvas(800, 800);
  noLoop();
}

function draw() {
  background(20);
  recursiveGrid(0, 0, width, height, 0);
}

function recursiveGrid(x, y, w, h, depth) {
  // Condition d'arrêt
  if (depth >= maxDepth || w < 20 || h < 20) {
    drawCell(x, y, w, h, depth);
    return;
  }
  
  // Probabilité de continuer à subdiviser
  if (random() > 0.8 && depth > 1) {
    drawCell(x, y, w, h, depth);
    return;
  }
  
  // Type de subdivision
  let splitType = floor(random(3));
  
  if (splitType === 0) {
    // Division horizontale
    let splitRatio = random(0.3, 0.7);
    let h1 = h * splitRatio;
    recursiveGrid(x, y, w, h1, depth + 1);
    recursiveGrid(x, y + h1, w, h - h1, depth + 1);
    
  } else if (splitType === 1) {
    // Division verticale
    let splitRatio = random(0.3, 0.7);
    let w1 = w * splitRatio;
    recursiveGrid(x, y, w1, h, depth + 1);
    recursiveGrid(x + w1, y, w - w1, h, depth + 1);
    
  } else {
    // Division en 4
    let wHalf = w / 2;
    let hHalf = h / 2;
    recursiveGrid(x, y, wHalf, hHalf, depth + 1);
    recursiveGrid(x + wHalf, y, wHalf, hHalf, depth + 1);
    recursiveGrid(x, y + hHalf, wHalf, hHalf, depth + 1);
    recursiveGrid(x + wHalf, y + hHalf, wHalf, hHalf, depth + 1);
  }
}

function drawCell(x, y, w, h, depth) {
  let margin = 2;
  
  colorMode(HSB, 360, 100, 100);
  
  // Couleur basée sur la profondeur et la position
  let hue = (depth * 50 + x * 0.2 + y * 0.3) % 360;
  let sat = map(depth, 0, maxDepth, 50, 80);
  let bri = map(depth, 0, maxDepth, 90, 60);
  
  // Forme aléatoire dans la cellule
  let shapeType = floor(random(4));
  
  noStroke();
  fill(hue, sat, bri);
  
  switch (shapeType) {
    case 0: // Rectangle plein
      rect(x + margin, y + margin, w - margin * 2, h - margin * 2);
      break;
      
    case 1: // Cercle
      ellipse(x + w / 2, y + h / 2, min(w, h) - margin * 2);
      break;
      
    case 2: // Triangle
      triangle(
        x + w / 2, y + margin,
        x + margin, y + h - margin,
        x + w - margin, y + h - margin
      );
      break;
      
    case 3: // Arc
      arc(x + w / 2, y + h / 2, w - margin * 2, h - margin * 2, 0, PI + HALF_PI);
      break;
  }
  
  // Bordure
  noFill();
  stroke(0, 0, 30);
  strokeWeight(1);
  rect(x, y, w, h);
  
  // Grille interne décorative pour les grandes cellules
  if (w > 80 && h > 80 && random() > 0.5) {
    stroke(hue, 30, 50);
    strokeWeight(0.5);
    let gridSize = 10;
    for (let gx = x + gridSize; gx < x + w; gx += gridSize) {
      line(gx, y, gx, y + h);
    }
    for (let gy = y + gridSize; gy < y + h; gy += gridSize) {
      line(x, gy, x + w, gy);
    }
  }
  
  colorMode(RGB);
}

function mousePressed() {
  maxDepth = floor(random(3, 7));
  redraw();
}

function keyPressed() {
  if (key === '+' || key === '=') {
    maxDepth = min(maxDepth + 1, 8);
    redraw();
  } else if (key === '-') {
    maxDepth = max(maxDepth - 1, 1);
    redraw();
  }
}
