// GENUARY Day 24 - Perfectionist's nightmare
// Prompt: Perfectionist's nightmare.
// Credit: Sophia (fractal kitty)

let t = 0;

function setup() {
  createCanvas(800, 800);
}

function draw() {
  background(250);
  
  let gridSize = 80;
  let cols = width / gridSize;
  let rows = height / gridSize;
  
  // Grille "presque" parfaite
  stroke(200);
  strokeWeight(1);
  
  for (let i = 0; i <= cols; i++) {
    // Lignes verticales légèrement décalées
    let wobble = sin(i * 0.5 + t) * 3;
    line(i * gridSize + wobble, 0, i * gridSize - wobble, height);
  }
  
  for (let j = 0; j <= rows; j++) {
    let wobble = cos(j * 0.5 + t) * 3;
    line(0, j * gridSize + wobble, width, j * gridSize - wobble);
  }
  
  // Cercles qui ne sont jamais centrés
  noFill();
  stroke(100, 100, 200);
  strokeWeight(2);
  
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      let x = i * gridSize + gridSize / 2;
      let y = j * gridSize + gridSize / 2;
      
      // Décalage irritant
      let offsetX = random(-8, 8);
      let offsetY = random(-8, 8);
      
      // Taille légèrement différente à chaque fois
      let size = gridSize * 0.6 + random(-5, 5);
      
      // Cercle pas tout à fait rond
      push();
      translate(x + offsetX, y + offsetY);
      rotate(random(-0.1, 0.1));
      ellipse(0, 0, size, size + random(-3, 3));
      pop();
    }
  }
  
  // Un élément qui est PRESQUE aligné mais pas tout à fait
  fill(255, 100, 100);
  noStroke();
  rectMode(CENTER);
  push();
  translate(width / 2 + 2, height / 2 - 1); // Décalé de quelques pixels
  rotate(0.02); // Très légèrement tourné
  rect(0, 0, 100, 100);
  pop();
  
  // Texte mal aligné
  fill(50);
  textAlign(CENTER);
  textSize(24);
  push();
  translate(width / 2 + 1, 50);
  rotate(-0.01);
  text("PERFECTIONIST'S NIGHTMARE", 0, 0);
  pop();
  
  // Points qui devraient être alignés mais ne le sont pas
  fill(50);
  noStroke();
  for (let i = 0; i < 10; i++) {
    let x = 100 + i * 70 + random(-3, 3);
    let y = height - 50 + random(-2, 2);
    let size = 8 + random(-1, 1);
    ellipse(x, y, size);
  }
  
  // Une ligne qui n'atteint pas tout à fait le bord
  stroke(100);
  strokeWeight(3);
  line(50, 700, width - 53, 700); // Pas symétrique!
  
  t += 0.01;
}
