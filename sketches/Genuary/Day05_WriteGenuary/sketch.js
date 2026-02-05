// GENUARY Day 5 - Write "Genuary"
// Prompt: Write "Genuary". Avoid using a font.
// Credit: Piero

let particles = [];
let letters = [];

function setup() {
  createCanvas(800, 800);
  
  // Définir les lettres GENUARY avec des points
  defineLetters();
  
  // Créer des particules pour chaque point
  for (let letter of letters) {
    for (let pt of letter.points) {
      particles.push(new Particle(pt.x, pt.y));
    }
  }
}

function defineLetters() {
  let startX = 50;
  let startY = 350;
  let scale = 8;
  
  // G
  letters.push({points: getLetterG(startX, startY, scale)});
  // E
  letters.push({points: getLetterE(startX + 100, startY, scale)});
  // N
  letters.push({points: getLetterN(startX + 200, startY, scale)});
  // U
  letters.push({points: getLetterU(startX + 300, startY, scale)});
  // A
  letters.push({points: getLetterA(startX + 400, startY, scale)});
  // R
  letters.push({points: getLetterR(startX + 500, startY, scale)});
  // Y
  letters.push({points: getLetterY(startX + 620, startY, scale)});
}

function getLetterG(x, y, s) {
  let pts = [];
  for (let a = 0.3; a < PI * 1.8; a += 0.15) {
    pts.push({x: x + 30 + cos(a) * 30, y: y + sin(a) * 40});
  }
  pts.push({x: x + 30, y: y});
  pts.push({x: x + 50, y: y});
  return pts;
}

function getLetterE(x, y, s) {
  let pts = [];
  for (let i = 0; i < 40; i += 4) pts.push({x: x, y: y - 40 + i});
  for (let i = 0; i < 40; i += 4) pts.push({x: x + i, y: y - 40});
  for (let i = 0; i < 30; i += 4) pts.push({x: x + i, y: y});
  for (let i = 0; i < 40; i += 4) pts.push({x: x + i, y: y + 40});
  return pts;
}

function getLetterN(x, y, s) {
  let pts = [];
  for (let i = 0; i < 80; i += 4) pts.push({x: x, y: y - 40 + i});
  for (let i = 0; i < 80; i += 4) pts.push({x: x + 50, y: y - 40 + i});
  for (let i = 0; i < 12; i++) pts.push({x: x + i * 4, y: y - 40 + i * 7});
  return pts;
}

function getLetterU(x, y, s) {
  let pts = [];
  for (let i = 0; i < 60; i += 4) pts.push({x: x, y: y - 40 + i});
  for (let i = 0; i < 60; i += 4) pts.push({x: x + 50, y: y - 40 + i});
  for (let a = 0; a < PI; a += 0.15) pts.push({x: x + 25 + cos(a + PI) * 25, y: y + 20 + sin(a + PI) * 20});
  return pts;
}

function getLetterA(x, y, s) {
  let pts = [];
  for (let i = 0; i < 12; i++) pts.push({x: x + 25 - i * 2.5, y: y - 40 + i * 7});
  for (let i = 0; i < 12; i++) pts.push({x: x + 25 + i * 2.5, y: y - 40 + i * 7});
  for (let i = 0; i < 30; i += 4) pts.push({x: x + 10 + i, y: y + 5});
  return pts;
}

function getLetterR(x, y, s) {
  let pts = [];
  for (let i = 0; i < 80; i += 4) pts.push({x: x, y: y - 40 + i});
  for (let a = -PI/2; a < PI/2; a += 0.2) pts.push({x: x + 20 + cos(a) * 20, y: y - 20 + sin(a) * 20});
  for (let i = 0; i < 10; i++) pts.push({x: x + i * 5, y: y + i * 5});
  return pts;
}

function getLetterY(x, y, s) {
  let pts = [];
  for (let i = 0; i < 8; i++) pts.push({x: x + i * 3, y: y - 40 + i * 5});
  for (let i = 0; i < 8; i++) pts.push({x: x + 50 - i * 3, y: y - 40 + i * 5});
  for (let i = 0; i < 50; i += 4) pts.push({x: x + 25, y: y + i});
  return pts;
}

function draw() {
  background(15, 15, 25);
  
  for (let p of particles) {
    p.update();
    p.display();
  }
}

class Particle {
  constructor(tx, ty) {
    this.target = createVector(tx, ty);
    this.pos = createVector(random(width), random(height));
    this.vel = createVector(0, 0);
    this.acc = createVector(0, 0);
    this.size = random(3, 6);
    this.hue = random(180, 280);
  }
  
  update() {
    let mouse = createVector(mouseX, mouseY);
    let d = p5.Vector.dist(this.pos, mouse);
    
    // Retourner vers la cible
    let force = p5.Vector.sub(this.target, this.pos);
    force.mult(0.05);
    this.acc.add(force);
    
    // Fuir la souris
    if (d < 100) {
      let repel = p5.Vector.sub(this.pos, mouse);
      repel.setMag(5);
      this.acc.add(repel);
    }
    
    this.vel.add(this.acc);
    this.vel.mult(0.9);
    this.pos.add(this.vel);
    this.acc.mult(0);
  }
  
  display() {
    noStroke();
    colorMode(HSB);
    fill(this.hue, 80, 100);
    ellipse(this.pos.x, this.pos.y, this.size);
    colorMode(RGB);
  }
}
