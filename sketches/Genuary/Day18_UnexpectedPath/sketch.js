// GENUARY Day 18 - Unexpected path
// Prompt: Draw a route that changes direction based on one very simple rule.
// Credit: Baret LaVida

let walker;
let trail = [];
let maxTrail = 2000;

function setup() {
  createCanvas(800, 800);
  background(15);
  walker = {
    x: width / 2,
    y: height / 2,
    dir: 0, // 0=right, 1=down, 2=left, 3=up
    step: 5
  };
}

function draw() {
  // Règle simple: tourner selon la somme des coordonnées
  // Si (x + y) est pair -> tourner à droite
  // Si (x + y) est impair -> tourner à gauche
  // C'est la règle de la fourmi de Langton simplifiée!
  
  for (let i = 0; i < 10; i++) {
    // Sauvegarder la position précédente
    let prevX = walker.x;
    let prevY = walker.y;
    
    // Règle de changement de direction
    let gridX = floor(walker.x / walker.step);
    let gridY = floor(walker.y / walker.step);
    
    if ((gridX + gridY) % 2 === 0) {
      walker.dir = (walker.dir + 1) % 4; // Tourner à droite
    } else {
      walker.dir = (walker.dir + 3) % 4; // Tourner à gauche
    }
    
    // Avancer
    switch (walker.dir) {
      case 0: walker.x += walker.step; break;
      case 1: walker.y += walker.step; break;
      case 2: walker.x -= walker.step; break;
      case 3: walker.y -= walker.step; break;
    }
    
    // Wrap around
    walker.x = (walker.x + width) % width;
    walker.y = (walker.y + height) % height;
    
    // Dessiner le segment
    let hue = (frameCount * 0.5) % 360;
    colorMode(HSB, 360, 100, 100);
    stroke(hue, 80, 90, 0.5);
    strokeWeight(2);
    
    // Éviter les lignes qui traversent l'écran
    if (abs(walker.x - prevX) < width / 2 && abs(walker.y - prevY) < height / 2) {
      line(prevX, prevY, walker.x, walker.y);
    }
    
    // Ajouter au trail
    trail.push({
      x1: prevX,
      y1: prevY,
      x2: walker.x,
      y2: walker.y,
      hue: hue
    });
    
    if (trail.length > maxTrail) {
      trail.shift();
    }
  }
  
  // Point du walker
  colorMode(RGB);
  noStroke();
  fill(255);
  ellipse(walker.x, walker.y, 8);
  
  // Instructions
  fill(255, 150);
  textAlign(CENTER);
  textSize(12);
  text("Rule: Turn right if (x+y) is even, turn left if odd", width / 2, height - 30);
  text("Press SPACE to restart, click to change position", width / 2, height - 15);
}

function keyPressed() {
  if (key === ' ') {
    background(15);
    trail = [];
    walker.x = width / 2;
    walker.y = height / 2;
    walker.dir = 0;
  }
}

function mousePressed() {
  walker.x = mouseX;
  walker.y = mouseY;
}
