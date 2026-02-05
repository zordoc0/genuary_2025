// GENUARY Day 9 - Crazy automaton
// Prompt: Cellular automata with crazy rules.
// Credit: PaoloCurtoni

let grid;
let cols, rows;
let cellSize = 8;
let rule = 0;

function setup() {
  createCanvas(800, 800);
  cols = floor(width / cellSize);
  rows = floor(height / cellSize);
  
  grid = create2DArray(cols, rows);
  initGrid();
  
  colorMode(HSB, 360, 100, 100);
}

function create2DArray(c, r) {
  let arr = new Array(c);
  for (let i = 0; i < c; i++) {
    arr[i] = new Array(r).fill(0);
  }
  return arr;
}

function initGrid() {
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      grid[i][j] = random() > 0.7 ? floor(random(1, 6)) : 0;
    }
  }
}

function draw() {
  background(0);
  
  // Dessiner la grille
  noStroke();
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      if (grid[i][j] > 0) {
        let hue = (grid[i][j] * 60 + frameCount) % 360;
        fill(hue, 80, 90);
        rect(i * cellSize, j * cellSize, cellSize - 1, cellSize - 1);
      }
    }
  }
  
  // Mettre à jour avec des règles folles
  if (frameCount % 3 === 0) {
    updateGrid();
  }
  
  // Afficher la règle actuelle
  fill(255);
  noStroke();
  textSize(16);
  textAlign(LEFT);
  text("Rule: " + rule + " (Press SPACE for new rule, R to reset)", 10, 20);
}

function updateGrid() {
  let next = create2DArray(cols, rows);
  
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      let state = grid[i][j];
      let neighbors = countNeighbors(i, j);
      let sum = neighborSum(i, j);
      
      // Règles folles!
      switch (rule) {
        case 0: // Vie colorée
          if (state === 0 && neighbors === 3) next[i][j] = floor(random(1, 6));
          else if (state > 0 && (neighbors < 2 || neighbors > 3)) next[i][j] = 0;
          else next[i][j] = state;
          break;
          
        case 1: // Cristaux
          if (state === 0 && sum % 5 === 0 && neighbors > 0) next[i][j] = (sum % 5) + 1;
          else if (state > 0) next[i][j] = (state + 1) % 6;
          break;
          
        case 2: // Propagation virale
          if (state === 0 && neighbors >= 1 && random() > 0.7) next[i][j] = floor(random(1, 6));
          else if (state > 0 && random() > 0.95) next[i][j] = 0;
          else next[i][j] = state;
          break;
          
        case 3: // Vagues
          if (state === 0 && sum > 10) next[i][j] = min(5, floor(sum / 5));
          else if (state > 0) next[i][j] = max(0, state - 1);
          break;
          
        case 4: // Chaos
          let chaos = (neighbors * state + sum) % 7;
          next[i][j] = chaos > 3 ? floor(random(0, 6)) : state;
          break;
          
        default:
          next[i][j] = state;
      }
    }
  }
  
  grid = next;
}

function countNeighbors(x, y) {
  let count = 0;
  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) {
      if (i === 0 && j === 0) continue;
      let ni = (x + i + cols) % cols;
      let nj = (y + j + rows) % rows;
      if (grid[ni][nj] > 0) count++;
    }
  }
  return count;
}

function neighborSum(x, y) {
  let sum = 0;
  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) {
      let ni = (x + i + cols) % cols;
      let nj = (y + j + rows) % rows;
      sum += grid[ni][nj];
    }
  }
  return sum;
}

function keyPressed() {
  if (key === ' ') {
    rule = (rule + 1) % 5;
  } else if (key === 'r' || key === 'R') {
    initGrid();
  }
}

function mouseDragged() {
  let i = floor(mouseX / cellSize);
  let j = floor(mouseY / cellSize);
  if (i >= 0 && i < cols && j >= 0 && j < rows) {
    grid[i][j] = floor(random(1, 6));
  }
}
