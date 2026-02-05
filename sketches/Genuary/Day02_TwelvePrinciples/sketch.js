// GENUARY Day 2 - Twelve principles of animation
// Prompt: Twelve principles of animation.
// Credit: Anna Lucia
// Reference: 12 Principles of Animation (YouTube)
// Principles: Squash & Stretch, Anticipation, Staging, Follow Through, Slow In/Out, Arcs, Secondary Action, Timing, Exaggeration, Solid Drawing, Appeal

let ball;
let groundY;

function setup() {
  createCanvas(800, 800);
  groundY = height - 100;
  ball = new BouncingBall(width / 2, 100);
}

function draw() {
  background(30, 30, 50);
  
  // Sol
  fill(60);
  noStroke();
  rect(0, groundY, width, height - groundY);
  
  // Ombre (staging, secondary action)
  let shadowSize = map(ball.y, 100, groundY, 20, 80);
  fill(0, 50);
  ellipse(ball.x, groundY + 10, shadowSize, shadowSize * 0.3);
  
  ball.update();
  ball.display();
}

class BouncingBall {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vy = 0;
    this.vx = 2;
    this.gravity = 0.5;
    this.baseSize = 60;
    this.squash = 1;
  }
  
  update() {
    // Slow in / slow out avec la gravité
    this.vy += this.gravity;
    this.y += this.vy;
    this.x += this.vx;
    
    // Arc de mouvement
    if (this.x > width - 50 || this.x < 50) {
      this.vx *= -1;
    }
    
    // Rebond avec squash & stretch
    if (this.y >= groundY - this.baseSize / 2) {
      this.y = groundY - this.baseSize / 2;
      this.vy *= -0.85; // Perte d'énergie (timing)
      this.squash = 1.5; // Exaggeration
    }
    
    // Follow through - retour progressif
    this.squash = lerp(this.squash, 1, 0.15);
  }
  
  display() {
    push();
    translate(this.x, this.y);
    
    // Squash & stretch
    let stretchY = 1 / this.squash;
    let stretchX = this.squash;
    
    // Anticipation - rotation légère selon la vélocité
    let angle = this.vx * 0.02;
    rotate(angle);
    
    // Solid drawing - dégradé pour volume
    noStroke();
    scale(stretchX, stretchY);
    
    // Corps principal
    fill(255, 100, 100);
    ellipse(0, 0, this.baseSize, this.baseSize);
    
    // Reflet (appeal)
    fill(255, 150, 150);
    ellipse(-10, -10, 20, 15);
    
    pop();
  }
}

function mousePressed() {
  ball = new BouncingBall(mouseX, mouseY);
}
