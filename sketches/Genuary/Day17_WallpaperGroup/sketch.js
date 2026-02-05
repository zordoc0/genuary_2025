// GENUARY Day 17 - Wallpaper group
// Prompt: There are only 17 ways to cover a plane with a repeating pattern, choose your favourite.
// Credit: Ivan Dianov
// Using: p6m (hexagonal) wallpaper group - one of the most symmetrical

let tileSize = 80;

function setup() {
  createCanvas(800, 800);
  colorMode(HSB, 360, 100, 100);
}

function draw() {
  background(220, 20, 95);
  
  let time = frameCount * 0.02;
  
  // Grille hexagonale (p6m)
  let rows = ceil(height / (tileSize * 0.866)) + 2;
  let cols = ceil(width / tileSize) + 2;
  
  for (let j = -1; j < rows; j++) {
    for (let i = -1; i < cols; i++) {
      let x = i * tileSize + (j % 2) * tileSize / 2;
      let y = j * tileSize * 0.866;
      
      push();
      translate(x, y);
      
      // Dessiner le motif avec symétrie p6m
      drawP6mPattern(time, i, j);
      
      pop();
    }
  }
  
  // Titre
  fill(0);
  textAlign(CENTER);
  textSize(18);
  text("Wallpaper Group: p6m (hexagonal symmetry)", width / 2, height - 20);
}

function drawP6mPattern(time, gridX, gridY) {
  let hueBase = (gridX * 20 + gridY * 30 + time * 10) % 360;
  
  // 6-fold rotation symmetry
  for (let k = 0; k < 6; k++) {
    push();
    rotate(k * PI / 3);
    
    // Motif de base
    let pulse = sin(time + k * 0.5) * 0.2 + 0.8;
    
    // Pétale principal
    fill(hueBase, 70, 85);
    noStroke();
    beginShape();
    vertex(0, 0);
    bezierVertex(15 * pulse, -10, 25 * pulse, -5, 30 * pulse, 0);
    bezierVertex(25 * pulse, 5, 15 * pulse, 10, 0, 0);
    endShape();
    
    // Détail intérieur
    fill((hueBase + 30) % 360, 60, 90);
    ellipse(15 * pulse, 0, 10, 6);
    
    // Ligne décorative
    stroke((hueBase + 60) % 360, 80, 70);
    strokeWeight(1.5);
    line(0, 0, 25 * pulse, 0);
    
    pop();
  }
  
  // Centre
  noStroke();
  fill((hueBase + 180) % 360, 50, 95);
  ellipse(0, 0, 15 + sin(time * 2) * 3);
  fill((hueBase + 180) % 360, 70, 80);
  ellipse(0, 0, 8);
  
  // Points de symétrie miroir
  for (let k = 0; k < 6; k++) {
    push();
    rotate(k * PI / 3 + PI / 6);
    
    // Élément reflété
    fill((hueBase + 90) % 360, 60, 75);
    ellipse(tileSize * 0.35, 0, 8, 8);
    
    pop();
  }
}
