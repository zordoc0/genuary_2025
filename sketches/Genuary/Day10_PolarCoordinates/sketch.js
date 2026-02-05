// GENUARY Day 10 - Polar coordinates
// Prompt: Polar coordinates.
// Credit: Sophia (fractal kitty)

let t = 0;

function setup() {
  createCanvas(800, 800);
  colorMode(HSB, 360, 100, 100, 100);
}

function draw() {
  background(0, 0, 10, 20);
  translate(width / 2, height / 2);
  
  // Rose polaire
  noFill();
  strokeWeight(2);
  
  let n = 5; // Nombre de pétales
  let d = 3; // Densité
  
  beginShape();
  for (let a = 0; a < TWO_PI * d; a += 0.01) {
    // Rose: r = cos(n/d * θ)
    let r = 300 * cos(n / d * a + t);
    let x = r * cos(a);
    let y = r * sin(a);
    
    let hue = (degrees(a) + frameCount) % 360;
    stroke(hue, 80, 90, 50);
    vertex(x, y);
  }
  endShape();
  
  // Spirale d'Archimède
  strokeWeight(1);
  beginShape();
  for (let a = 0; a < TWO_PI * 4; a += 0.02) {
    let r = 10 * a + sin(t * 3) * 20;
    let x = r * cos(a + t);
    let y = r * sin(a + t);
    
    let hue = (degrees(a) * 2 + frameCount * 2) % 360;
    stroke(hue, 70, 80, 30);
    vertex(x, y);
  }
  endShape();
  
  // Cercles concentriques ondulés
  noFill();
  for (let r = 50; r < 350; r += 30) {
    beginShape();
    for (let a = 0; a < TWO_PI; a += 0.1) {
      let wave = sin(a * 6 + t * 2 + r * 0.05) * 20;
      let radius = r + wave;
      let x = radius * cos(a);
      let y = radius * sin(a);
      
      let hue = (r + frameCount) % 360;
      stroke(hue, 60, 70, 40);
      vertex(x, y);
    }
    endShape(CLOSE);
  }
  
  // Points sur une lemniscate
  fill(255);
  noStroke();
  let scale = 200;
  for (let a = 0; a < TWO_PI; a += 0.2) {
    // Lemniscate de Bernoulli: r² = a²cos(2θ)
    let r2 = scale * scale * cos(2 * a + t);
    if (r2 > 0) {
      let r = sqrt(r2);
      let x = r * cos(a);
      let y = r * sin(a);
      
      let size = map(sin(a * 4 + t * 3), -1, 1, 3, 8);
      ellipse(x, y, size);
    }
  }
  
  t += 0.02;
}
