// GENUARY Day 30 - It's not a bug, it's a feature
// Prompt: It's not a bug, it's a feature.
// Credit: Bart Simons

let bugs = [];
let glitchMode = false;

function setup() {
  createCanvas(800, 800);
  
  // Créer des "bugs" visuels
  for (let i = 0; i < 50; i++) {
    bugs.push(new Bug());
  }
}

function draw() {
  // Bug #1: Le fond ne s'efface pas complètement parfois
  if (random() > 0.1 || glitchMode) {
    background(20, 20, 30, glitchMode ? 50 : 255);
  }
  
  // Bug #2: Parfois les coordonnées sont décalées
  let offsetX = glitchMode ? random(-20, 20) : 0;
  let offsetY = glitchMode ? random(-20, 20) : 0;
  translate(offsetX, offsetY);
  
  // Dessiner les bugs
  for (let bug of bugs) {
    bug.update();
    bug.display();
  }
  
  // Bug #3: Texte qui glitche
  resetMatrix();
  fill(255);
  textAlign(CENTER);
  textSize(24);
  
  let title = "It's not a bug, it's a feature!";
  if (glitchMode && random() > 0.7) {
    // Corruption de texte
    title = corruptText(title);
  }
  text(title, width / 2, 50);
  
  // Bug #4: Lignes parasites aléatoires
  if (glitchMode && random() > 0.8) {
    stroke(random(255), random(255), random(255));
    strokeWeight(random(1, 5));
    line(random(width), random(height), random(width), random(height));
  }
  
  // Bug #5: Rectangles de glitch
  if (glitchMode && random() > 0.9) {
    noStroke();
    fill(random(255), random(255), random(255), 150);
    let w = random(50, 200);
    let h = random(10, 30);
    rect(random(width), random(height), w, h);
  }
  
  // Instructions
  fill(150);
  textSize(14);
  text("Press SPACE to toggle glitch mode", width / 2, height - 30);
  text("Mode: " + (glitchMode ? "BUGGY 🐛" : "STABLE ✓"), width / 2, height - 50);
}

class Bug {
  constructor() {
    this.x = random(width);
    this.y = random(height);
    this.size = random(10, 40);
    this.vx = random(-2, 2);
    this.vy = random(-2, 2);
    this.color = color(random(255), random(255), random(255));
    this.type = floor(random(4));
    this.glitchTimer = 0;
  }
  
  update() {
    // Mouvement normal
    this.x += this.vx;
    this.y += this.vy;
    
    // Bug #6: Parfois les bords ne fonctionnent pas
    if (!glitchMode || random() > 0.1) {
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }
    
    // Bug #7: Téléportation aléatoire en mode glitch
    if (glitchMode && random() > 0.99) {
      this.x = random(width);
      this.y = random(height);
    }
    
    this.glitchTimer++;
  }
  
  display() {
    push();
    translate(this.x, this.y);
    
    // Bug #8: Rotation incorrecte parfois
    if (glitchMode && random() > 0.9) {
      rotate(random(TWO_PI));
    }
    
    // Bug #9: Couleur qui change de manière inattendue
    let c = this.color;
    if (glitchMode && random() > 0.8) {
      c = color(random(255), random(255), random(255));
    }
    
    fill(c);
    noStroke();
    
    // Bug #10: Mauvais rendu de forme
    let actualType = this.type;
    if (glitchMode && random() > 0.85) {
      actualType = floor(random(4));
    }
    
    // Bug #11: Taille incorrecte
    let size = this.size;
    if (glitchMode && random() > 0.9) {
      size *= random(0.5, 3);
    }
    
    switch (actualType) {
      case 0:
        ellipse(0, 0, size);
        break;
      case 1:
        rectMode(CENTER);
        rect(0, 0, size, size);
        break;
      case 2:
        triangle(0, -size / 2, -size / 2, size / 2, size / 2, size / 2);
        break;
      case 3:
        // Bug #12: Ce diamant a parfois un côté manquant
        beginShape();
        vertex(0, -size / 2);
        vertex(size / 2, 0);
        if (!glitchMode || random() > 0.3) {
          vertex(0, size / 2);
        }
        vertex(-size / 2, 0);
        endShape(CLOSE);
        break;
    }
    
    pop();
  }
}

function corruptText(text) {
  let chars = text.split('');
  let glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`░▒▓█▄▀';
  
  for (let i = 0; i < chars.length; i++) {
    if (random() > 0.8) {
      chars[i] = glitchChars[floor(random(glitchChars.length))];
    }
  }
  
  return chars.join('');
}

function keyPressed() {
  if (key === ' ') {
    glitchMode = !glitchMode;
  }
}
