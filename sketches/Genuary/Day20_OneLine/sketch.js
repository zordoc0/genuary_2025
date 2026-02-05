// GENUARY Day 20 - One line
// Prompt: An artwork that is made of a single line only.
// Credit: Jos Vromans

let points = [];
let numPoints = 500;
let t = 0;

function setup() {
  createCanvas(800, 800);
  
  // Générer les points pour une courbe de Lissajous complexe
  for (let i = 0; i < numPoints; i++) {
    let angle = map(i, 0, numPoints, 0, TWO_PI * 5);
    points.push({
      baseAngle: angle,
      offset: random(-20, 20)
    });
  }
}

function draw() {
  background(15);
  translate(width / 2, height / 2);
  
  // Une seule ligne continue
  noFill();
  strokeWeight(2);
  
  beginShape();
  for (let i = 0; i < numPoints; i++) {
    let p = points[i];
    let angle = p.baseAngle + t;
    
    // Courbe de Lissajous avec perturbations
    let a = 3;
    let b = 4;
    let x = 300 * sin(a * angle + t) + sin(angle * 7) * 30;
    let y = 300 * sin(b * angle) + cos(angle * 5) * 30;
    
    // Noise pour plus de variation
    x += noise(i * 0.02, t) * 40 - 20;
    y += noise(i * 0.02 + 100, t) * 40 - 20;
    
    // Couleur gradient le long de la ligne
    let hue = map(i, 0, numPoints, 0, 360);
    colorMode(HSB, 360, 100, 100);
    stroke(hue, 70, 90);
    
    vertex(x, y);
  }
  endShape();
  
  // Points aux intersections importantes
  colorMode(RGB);
  fill(255);
  noStroke();
  for (let i = 0; i < numPoints; i += 50) {
    let p = points[i];
    let angle = p.baseAngle + t;
    let a = 3;
    let b = 4;
    let x = 300 * sin(a * angle + t) + sin(angle * 7) * 30;
    let y = 300 * sin(b * angle) + cos(angle * 5) * 30;
    x += noise(i * 0.02, t) * 40 - 20;
    y += noise(i * 0.02 + 100, t) * 40 - 20;
    
    ellipse(x, y, 5);
  }
  
  t += 0.005;
  
  // Titre
  resetMatrix();
  fill(255);
  textAlign(CENTER);
  textSize(14);
  text("One continuous line - Lissajous curve", width / 2, height - 20);
}
