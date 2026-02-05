// GENUARY Day 12 - Boxes only
// Prompt: Boxes only.
// Credit: Stranger in the Q

let boxes = [];
let t = 0;

function setup() {
  createCanvas(800, 800);
  rectMode(CENTER);
  noFill();
  
  // Créer une grille de boîtes
  let spacing = 60;
  for (let x = spacing; x < width; x += spacing) {
    for (let y = spacing; y < height; y += spacing) {
      boxes.push({
        x: x,
        y: y,
        size: spacing - 10,
        rotation: 0,
        phase: random(TWO_PI)
      });
    }
  }
}

function draw() {
  background(15);
  
  for (let box of boxes) {
    let d = dist(box.x, box.y, mouseX, mouseY);
    let influence = map(d, 0, 300, 1, 0);
    influence = constrain(influence, 0, 1);
    
    push();
    translate(box.x, box.y);
    
    // Rotation basée sur la distance à la souris
    let angle = sin(t + box.phase) * influence * PI / 2;
    rotate(angle);
    
    // Taille dynamique
    let size = box.size * (1 + influence * 0.5);
    
    // Couleur basée sur la position
    let hue = map(box.x + box.y, 0, width + height, 0, 255);
    colorMode(HSB);
    stroke(hue, 200, 255, 200);
    strokeWeight(2);
    
    // Boîtes imbriquées
    for (let i = 0; i < 4; i++) {
      let s = size - i * 10;
      if (s > 0) {
        rect(0, 0, s, s);
      }
    }
    
    pop();
  }
  
  colorMode(RGB);
  t += 0.03;
}

function mousePressed() {
  // Réorganiser les boîtes au clic
  for (let box of boxes) {
    box.phase = random(TWO_PI);
  }
}
