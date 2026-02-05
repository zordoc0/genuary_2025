// GENUARY Day 22 - Pen plotter ready
// Prompt: Pen plotter ready.
// Credit: Sophia (fractal kitty)

// Design optimisé pour pen plotter: lignes uniquement, pas de remplissage

function setup() {
  createCanvas(800, 800);
  background(255);
  noLoop();
}

function draw() {
  background(255);
  
  // Pen plotter = lignes uniquement
  stroke(0);
  strokeWeight(1);
  noFill();
  
  let margin = 50;
  let centerX = width / 2;
  let centerY = height / 2;
  
  // Spirale de cercles concentriques
  for (let r = 20; r < 300; r += 10) {
    ellipse(centerX, centerY, r * 2, r * 2);
  }
  
  // Lignes radiales
  for (let a = 0; a < TWO_PI; a += PI / 24) {
    let x1 = centerX + cos(a) * 50;
    let y1 = centerY + sin(a) * 50;
    let x2 = centerX + cos(a) * 300;
    let y2 = centerY + sin(a) * 300;
    line(x1, y1, x2, y2);
  }
  
  // Motif de hachures dans les coins
  drawHatchedCorner(margin, margin, 150, 150, 0);
  drawHatchedCorner(width - margin - 150, margin, 150, 150, 1);
  drawHatchedCorner(margin, height - margin - 150, 150, 150, 2);
  drawHatchedCorner(width - margin - 150, height - margin - 150, 150, 150, 3);
  
  // Cadre
  rect(margin, margin, width - margin * 2, height - margin * 2);
  rect(margin + 10, margin + 10, width - margin * 2 - 20, height - margin * 2 - 20);
  
  // Spirale d'Archimède
  beginShape();
  for (let a = 0; a < TWO_PI * 3; a += 0.05) {
    let r = 310 + a * 15;
    let x = centerX + cos(a) * r;
    let y = centerY + sin(a) * r;
    if (x > margin + 20 && x < width - margin - 20 && y > margin + 20 && y < height - margin - 20) {
      vertex(x, y);
    }
  }
  endShape();
  
  // Motif de Truchet dans les coins intérieurs
  drawTruchetPattern(200, 350, 100, 100);
  drawTruchetPattern(500, 350, 100, 100);
  drawTruchetPattern(200, 450, 100, 100);
  drawTruchetPattern(500, 450, 100, 100);
}

function drawHatchedCorner(x, y, w, h, corner) {
  let spacing = 8;
  
  push();
  translate(x, y);
  
  for (let i = 0; i < w + h; i += spacing) {
    let x1, y1, x2, y2;
    
    if (corner === 0 || corner === 3) {
      x1 = min(i, w);
      y1 = max(0, i - w);
      x2 = max(0, i - h);
      y2 = min(i, h);
    } else {
      x1 = w - min(i, w);
      y1 = max(0, i - w);
      x2 = w - max(0, i - h);
      y2 = min(i, h);
    }
    
    line(x1, y1, x2, y2);
  }
  
  pop();
}

function drawTruchetPattern(x, y, w, h) {
  let cellSize = 20;
  
  for (let i = 0; i < w / cellSize; i++) {
    for (let j = 0; j < h / cellSize; j++) {
      let cx = x + i * cellSize;
      let cy = y + j * cellSize;
      
      if (random() > 0.5) {
        arc(cx, cy, cellSize, cellSize, 0, HALF_PI);
        arc(cx + cellSize, cy + cellSize, cellSize, cellSize, PI, PI + HALF_PI);
      } else {
        arc(cx + cellSize, cy, cellSize, cellSize, HALF_PI, PI);
        arc(cx, cy + cellSize, cellSize, cellSize, PI + HALF_PI, TWO_PI);
      }
    }
  }
}

function keyPressed() {
  if (key === 's') {
    saveCanvas('pen_plotter_ready', 'svg');
  }
}

function mousePressed() {
  redraw();
}
