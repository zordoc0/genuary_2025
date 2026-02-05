// GENUARY Day 7 - Boolean algebra
// Prompt: Get inspired by Boolean algebra, in any way.
// Credit: PaoloCurtoni

let gridSize = 20;
let cols, rows;
let gridA = [];
let gridB = [];

function setup() {
  createCanvas(800, 800);
  cols = floor(width / gridSize);
  rows = floor(height / gridSize);
  
  initGrids();
  noStroke();
}

function initGrids() {
  for (let i = 0; i < cols; i++) {
    gridA[i] = [];
    gridB[i] = [];
    for (let j = 0; j < rows; j++) {
      // Pattern A: cercle central
      let d = dist(i, j, cols/2, rows/2);
      gridA[i][j] = d < cols/3;
      
      // Pattern B: bandes verticales
      gridB[i][j] = sin(i * 0.5) > 0;
    }
  }
}

function draw() {
  background(20);
  
  let mx = map(mouseX, 0, width, 0, 4);
  let operation = floor(mx);
  
  // Titre de l'opération
  fill(255);
  textAlign(CENTER);
  textSize(24);
  let opName = ["A AND B", "A OR B", "A XOR B", "NOT A"][operation];
  text(opName, width/2, 30);
  
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      let a = gridA[i][j];
      let b = gridB[i][j];
      let result;
      
      // Opérations booléennes
      switch(operation) {
        case 0: result = a && b; break;      // AND
        case 1: result = a || b; break;      // OR
        case 2: result = a !== b; break;     // XOR
        case 3: result = !a; break;          // NOT
        default: result = a && b;
      }
      
      if (result) {
        // Couleur basée sur les entrées
        let r = a ? 255 : 100;
        let g = b ? 255 : 100;
        let bColor = (a && b) ? 255 : 150;
        fill(r, g, bColor);
      } else {
        fill(30);
      }
      
      rect(i * gridSize, j * gridSize + 50, gridSize - 1, gridSize - 1);
    }
  }
  
  // Légende
  fill(255);
  textSize(14);
  textAlign(LEFT);
  text("Move mouse horizontally to change operation", 10, height - 20);
  
  // Animation des patterns
  let t = frameCount * 0.02;
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      let d = dist(i, j, cols/2 + sin(t) * 5, rows/2 + cos(t) * 5);
      gridA[i][j] = d < cols/3 + sin(t * 2) * 3;
      gridB[i][j] = sin(i * 0.5 + t) > 0;
    }
  }
}
