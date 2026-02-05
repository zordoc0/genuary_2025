// GENUARY Day 3 - Fibonacci forever
// Prompt: Create a work that uses the Fibonacci sequence in some way.
// Credit: PaoloCurtoni

let angle = 0;
let goldenAngle = 137.5; // Angle d'or en degrés

function setup() {
  createCanvas(800, 800);
  colorMode(HSB, 360, 100, 100, 100);
  noStroke();
}

function draw() {
  background(20, 20, 10);
  translate(width / 2, height / 2);
  
  let numPoints = 500;
  let maxRadius = 350;
  
  for (let i = 0; i < numPoints; i++) {
    // Spirale de Fibonacci / phyllotaxie
    let a = i * goldenAngle + angle;
    let r = sqrt(i) * (maxRadius / sqrt(numPoints));
    
    let x = r * cos(radians(a));
    let y = r * sin(radians(a));
    
    // Taille basée sur Fibonacci
    let size = map(i, 0, numPoints, 3, 15);
    
    // Couleur avec variation temporelle
    let hue = (i * 0.5 + frameCount) % 360;
    let sat = 80;
    let bri = map(r, 0, maxRadius, 100, 60);
    
    fill(hue, sat, bri, 80);
    
    // Dessiner les points
    push();
    translate(x, y);
    rotate(radians(a));
    ellipse(0, 0, size, size * 1.5);
    pop();
  }
  
  angle += 0.3;
}

// Générer la séquence de Fibonacci
function fibonacci(n) {
  let fib = [0, 1];
  for (let i = 2; i < n; i++) {
    fib[i] = fib[i - 1] + fib[i - 2];
  }
  return fib;
}
