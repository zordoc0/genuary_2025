// GENUARY Day 11 - Quine
// Prompt: A Quine is a form of code poetry, it's a computer program that outputs exactly its own source code.
// Credit: Manuel Larino

let code;
let scrollY = 0;

function setup() {
  createCanvas(800, 800);
  textFont('monospace');
  
  // Le code source lui-même (représentation visuelle d'un quine)
  code = `// GENUARY Day 11 - Quine
// A visual representation of self-referential code

let code;
let scrollY = 0;

function setup() {
  createCanvas(800, 800);
  textFont('monospace');
  code = [this source code];
}

function draw() {
  background(20, 25, 35);
  displayCode();
  scrollY -= 0.5;
  if (scrollY < -textSize * lines) {
    scrollY = height;
  }
}

function displayCode() {
  fill(0, 255, 100);
  textSize(14);
  let lines = code.split('\\n');
  for (let i = 0; i < lines.length; i++) {
    text(lines[i], 20, scrollY + i * 18);
  }
}`;
}

function draw() {
  // Fond style terminal
  background(20, 25, 35);
  
  // Effet de scan lines
  for (let y = 0; y < height; y += 4) {
    stroke(0, 10);
    line(0, y, width, y);
  }
  
  // Afficher le code
  noStroke();
  let lines = code.split('\n');
  let lineHeight = 18;
  
  for (let i = 0; i < lines.length; i++) {
    let y = scrollY + i * lineHeight;
    
    // Numéro de ligne
    fill(100, 100, 120);
    textSize(12);
    textAlign(RIGHT);
    text((i + 1).toString().padStart(3, ' '), 40, y);
    
    // Code avec coloration syntaxique
    textAlign(LEFT);
    textSize(14);
    
    let line = lines[i];
    
    if (line.startsWith('//')) {
      fill(100, 150, 100); // Commentaires en vert foncé
    } else if (line.includes('function') || line.includes('let') || line.includes('for') || line.includes('if')) {
      fill(200, 100, 255); // Mots-clés en violet
    } else if (line.includes('createCanvas') || line.includes('background') || line.includes('fill')) {
      fill(100, 200, 255); // Fonctions p5 en bleu
    } else {
      fill(0, 255, 100); // Code normal en vert
    }
    
    text(line, 50, y);
  }
  
  // Curseur clignotant
  if (frameCount % 60 < 30) {
    fill(0, 255, 100);
    rect(50, scrollY + lines.length * lineHeight, 10, 15);
  }
  
  // Titre
  fill(255);
  textSize(20);
  textAlign(CENTER);
  text("QUINE - Self-referential code", width / 2, height - 30);
  
  // Défilement
  scrollY -= 0.3;
  if (scrollY < -lines.length * lineHeight) {
    scrollY = height;
  }
}
