// GENUARY Day 14 - Everything fits perfectly
// Prompt: Everything fits perfectly.
// Credit: Roni

let shapes = [];

function setup() {
  createCanvas(800, 800);
  noStroke();
  generatePerfectFit();
}

function generatePerfectFit() {
  shapes = [];
  // Recursive subdivision - tout s'emboîte parfaitement
  subdivide(0, 0, width, height, 0);
}

function subdivide(x, y, w, h, depth) {
  if (depth > 5 || (w < 30 && h < 30)) {
    // Ajouter une forme qui remplit exactement l'espace
    shapes.push({
      x: x,
      y: y,
      w: w,
      h: h,
      type: floor(random(3)),
      hue: random(360),
      phase: random(TWO_PI)
    });
    return;
  }
  
  let choice = random();
  
  if (choice < 0.5) {
    // Division horizontale
    let split = random(0.3, 0.7);
    let h1 = h * split;
    subdivide(x, y, w, h1, depth + 1);
    subdivide(x, y + h1, w, h - h1, depth + 1);
  } else {
    // Division verticale
    let split = random(0.3, 0.7);
    let w1 = w * split;
    subdivide(x, y, w1, h, depth + 1);
    subdivide(x + w1, y, w - w1, h, depth + 1);
  }
}

function draw() {
  background(20);
  
  colorMode(HSB, 360, 100, 100);
  
  for (let s of shapes) {
    let pulse = sin(frameCount * 0.02 + s.phase) * 0.1 + 0.9;
    
    // Marge de 2px pour montrer l'emboîtement parfait
    let margin = 2;
    let sx = s.x + margin;
    let sy = s.y + margin;
    let sw = s.w - margin * 2;
    let sh = s.h - margin * 2;
    
    fill(s.hue, 70, 80 * pulse);
    
    switch (s.type) {
      case 0: // Rectangle
        rect(sx, sy, sw, sh);
        break;
      case 1: // Rectangle arrondi
        rect(sx, sy, sw, sh, min(sw, sh) * 0.2);
        break;
      case 2: // Ellipse inscrite
        ellipse(sx + sw / 2, sy + sh / 2, sw, sh);
        break;
    }
    
    // Petits détails qui remplissent l'espace restant
    fill(s.hue, 50, 60);
    if (s.type === 2) {
      // Coins pour l'ellipse
      let cornerSize = min(sw, sh) * 0.1;
      rect(sx, sy, cornerSize, cornerSize);
      rect(sx + sw - cornerSize, sy, cornerSize, cornerSize);
      rect(sx, sy + sh - cornerSize, cornerSize, cornerSize);
      rect(sx + sw - cornerSize, sy + sh - cornerSize, cornerSize, cornerSize);
    }
  }
  
  colorMode(RGB);
  
  // Texte
  fill(255);
  textAlign(CENTER);
  textSize(16);
  text("Everything fits perfectly - Click to regenerate", width / 2, height - 20);
}

function mousePressed() {
  generatePerfectFit();
}
