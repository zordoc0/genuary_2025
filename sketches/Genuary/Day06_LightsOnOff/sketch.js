// GENUARY Day 6 - Lights on/off
// Prompt: Make something that changes when you switch on or off the "digital" lights.
// Credit: George Henry Rowe

let lightsOn = true;
let particles = [];
let stars = [];

function setup() {
  createCanvas(800, 800);
  
  // Créer des étoiles pour le mode nuit
  for (let i = 0; i < 200; i++) {
    stars.push({
      x: random(width),
      y: random(height),
      size: random(1, 3),
      twinkle: random(TWO_PI)
    });
  }
  
  // Créer des particules de lumière
  for (let i = 0; i < 50; i++) {
    particles.push({
      x: random(width),
      y: random(height),
      vx: random(-1, 1),
      vy: random(-1, 1),
      size: random(5, 20)
    });
  }
}

function draw() {
  if (lightsOn) {
    // Mode jour - lumière allumée
    background(240, 240, 220);
    
    // Soleil
    noStroke();
    for (let i = 10; i > 0; i--) {
      fill(255, 200, 50, 30);
      ellipse(650, 150, i * 30);
    }
    fill(255, 220, 100);
    ellipse(650, 150, 80);
    
    // Particules de lumière
    for (let p of particles) {
      fill(255, 200, 100, 100);
      ellipse(p.x, p.y, p.size);
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
    }
    
    // Texte jour
    fill(50);
    textAlign(CENTER, CENTER);
    textSize(32);
    text("☀️ Lights ON - Click to toggle", width/2, height/2);
    
  } else {
    // Mode nuit - lumière éteinte
    background(10, 10, 30);
    
    // Étoiles
    noStroke();
    for (let s of stars) {
      let twinkle = sin(frameCount * 0.05 + s.twinkle) * 0.5 + 0.5;
      fill(255, 255, 200, twinkle * 255);
      ellipse(s.x, s.y, s.size * twinkle);
    }
    
    // Lune
    fill(200, 200, 180);
    ellipse(650, 150, 100);
    fill(10, 10, 30);
    ellipse(680, 130, 80);
    
    // Lucioles
    for (let p of particles) {
      let glow = sin(frameCount * 0.1 + p.x) * 0.5 + 0.5;
      fill(150, 255, 100, glow * 200);
      ellipse(p.x, p.y, p.size * glow);
      p.x += p.vx * 0.5;
      p.y += p.vy * 0.5 + sin(frameCount * 0.02 + p.x) * 0.5;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
    }
    
    // Texte nuit
    fill(200);
    textAlign(CENTER, CENTER);
    textSize(32);
    text("🌙 Lights OFF - Click to toggle", width/2, height/2);
  }
}

function mousePressed() {
  lightsOn = !lightsOn;
}

function keyPressed() {
  if (key === ' ') {
    lightsOn = !lightsOn;
  }
}
