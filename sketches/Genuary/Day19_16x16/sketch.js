// GENUARY Day 19 - 16x16
// Prompt: 16x16
// Credit: Jos Vromans

let grid = [];
let cellSize;
let t = 0;

function setup() {
  createCanvas(800, 800);
  cellSize = width / 16;
  
  // Initialiser la grille 16x16
  for (let i = 0; i < 16; i++) {
    grid[i] = [];
    for (let j = 0; j < 16; j++) {
      grid[i][j] = {
        hue: random(360),
        pattern: floor(random(5)),
        phase: random(TWO_PI)
      };
    }
  }
}

function draw() {
  background(20);
  
  colorMode(HSB, 360, 100, 100);
  
  for (let i = 0; i < 16; i++) {
    for (let j = 0; j < 16; j++) {
      let x = i * cellSize;
      let y = j * cellSize;
      let cell = grid[i][j];
      
      push();
      translate(x + cellSize / 2, y + cellSize / 2);
      
      let pulse = sin(t + cell.phase) * 0.3 + 0.7;
      let hue = (cell.hue + t * 10) % 360;
      
      noStroke();
      
      switch (cell.pattern) {
        case 0: // Cercle
          fill(hue, 70, 80);
          ellipse(0, 0, cellSize * 0.8 * pulse);
          fill(hue, 50, 95);
          ellipse(0, 0, cellSize * 0.4 * pulse);
          break;
          
        case 1: // Carré rotatif
          fill(hue, 70, 80);
          rotate(t + cell.phase);
          rectMode(CENTER);
          rect(0, 0, cellSize * 0.7 * pulse, cellSize * 0.7 * pulse);
          break;
          
        case 2: // Triangle
          fill(hue, 70, 80);
          rotate(t * 0.5 + cell.phase);
          let s = cellSize * 0.4 * pulse;
          triangle(0, -s, -s, s, s, s);
          break;
          
        case 3: // Croix
          fill(hue, 70, 80);
          rectMode(CENTER);
          rect(0, 0, cellSize * 0.7 * pulse, cellSize * 0.2);
          rect(0, 0, cellSize * 0.2, cellSize * 0.7 * pulse);
          break;
          
        case 4: // Lignes diagonales
          stroke(hue, 70, 80);
          strokeWeight(3);
          let d = cellSize * 0.35 * pulse;
          line(-d, -d, d, d);
          line(-d, d, d, -d);
          break;
      }
      
      pop();
    }
  }
  
  // Grille
  stroke(50);
  strokeWeight(1);
  for (let i = 0; i <= 16; i++) {
    line(i * cellSize, 0, i * cellSize, height);
    line(0, i * cellSize, width, i * cellSize);
  }
  
  // Compteur 16x16
  colorMode(RGB);
  fill(255);
  textAlign(CENTER);
  textSize(16);
  text("16 × 16 = 256 cells", width / 2, height - 10);
  
  t += 0.03;
}

function mousePressed() {
  // Changer le pattern de la cellule cliquée
  let i = floor(mouseX / cellSize);
  let j = floor(mouseY / cellSize);
  if (i >= 0 && i < 16 && j >= 0 && j < 16) {
    grid[i][j].pattern = (grid[i][j].pattern + 1) % 5;
    grid[i][j].hue = random(360);
  }
}
