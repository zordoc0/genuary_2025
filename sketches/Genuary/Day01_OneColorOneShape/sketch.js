// GENUARY Day 1 - One color, one shape
// Prompt: One color, one shape.
// Credit: Piero

let circles = [];
let numCircles = 200;

function setup() {
  createCanvas(800, 800);
  noStroke();
  
  // Créer des cercles avec des positions et tailles aléatoires
  for (let i = 0; i < numCircles; i++) {
    circles.push({
      x: random(width),
      y: random(height),
      size: random(10, 100),
      speed: random(0.5, 2),
      phase: random(TWO_PI)
    });
  }
}

function draw() {
  background(20);
  
  // Une seule couleur : bleu électrique
  fill(0, 150, 255);
  
  // Une seule forme : cercles
  for (let c of circles) {
    let pulse = sin(frameCount * 0.02 + c.phase) * 0.3 + 0.7;
    let size = c.size * pulse;
    
    // Mouvement lent
    c.y -= c.speed;
    if (c.y < -c.size) {
      c.y = height + c.size;
      c.x = random(width);
    }
    
    ellipse(c.x, c.y, size, size);
  }
}
