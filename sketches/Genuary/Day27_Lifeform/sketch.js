// GENUARY Day 27 - Lifeform
// Prompt: A shape or structure that behaves as if it's alive or growing.
// Credit: Manuel Larino

let branches = [];
let growing = true;

function setup() {
  createCanvas(800, 800);
  background(15, 20, 25);
  
  // Point de départ - la "graine"
  branches.push(new Branch(width / 2, height - 50, -PI / 2, 100, 0));
}

function draw() {
  // Fond semi-transparent pour effet de trail
  fill(15, 20, 25, 10);
  noStroke();
  rect(0, 0, width, height);
  
  if (growing) {
    // Faire grandir les branches
    let newBranches = [];
    
    for (let branch of branches) {
      if (!branch.finished) {
        branch.grow();
        branch.display();
        
        // Bifurcation
        if (branch.length > 20 && random() < 0.03) {
          let angle1 = branch.angle + random(-PI / 4, -PI / 8);
          let angle2 = branch.angle + random(PI / 8, PI / 4);
          let newLen = branch.length * random(0.6, 0.8);
          
          newBranches.push(new Branch(branch.x, branch.y, angle1, newLen, branch.generation + 1));
          newBranches.push(new Branch(branch.x, branch.y, angle2, newLen, branch.generation + 1));
          
          branch.finished = true;
        }
        
        // Fin naturelle
        if (branch.length < 5 || branch.generation > 8) {
          branch.finished = true;
          // Fleur/feuille au bout
          branch.bloom();
        }
      }
    }
    
    branches = branches.concat(newBranches);
    
    // Limiter le nombre de branches
    if (branches.length > 500) {
      growing = false;
    }
  }
  
  // Respiration - animation subtile
  for (let branch of branches) {
    if (branch.hasBloom) {
      branch.animateBloom();
    }
  }
}

class Branch {
  constructor(x, y, angle, length, generation) {
    this.startX = x;
    this.startY = y;
    this.x = x;
    this.y = y;
    this.angle = angle;
    this.length = length;
    this.generation = generation;
    this.currentLength = 0;
    this.finished = false;
    this.hasBloom = false;
    this.bloomSize = 0;
    this.bloomPhase = random(TWO_PI);
    this.hue = map(generation, 0, 8, 80, 150); // Vert vers cyan
  }
  
  grow() {
    if (this.currentLength < this.length) {
      this.currentLength += 2;
      this.x = this.startX + cos(this.angle) * this.currentLength;
      this.y = this.startY + sin(this.angle) * this.currentLength;
      
      // Légère variation d'angle (croissance organique)
      this.angle += random(-0.05, 0.05);
    } else {
      this.finished = true;
    }
  }
  
  display() {
    colorMode(HSB, 360, 100, 100, 100);
    
    let thickness = map(this.generation, 0, 8, 8, 1);
    strokeWeight(thickness);
    stroke(this.hue, 60, 70, 80);
    
    line(this.startX, this.startY, this.x, this.y);
    
    colorMode(RGB);
  }
  
  bloom() {
    this.hasBloom = true;
    this.bloomSize = random(5, 15);
  }
  
  animateBloom() {
    colorMode(HSB, 360, 100, 100, 100);
    
    let pulse = sin(frameCount * 0.05 + this.bloomPhase) * 0.3 + 1;
    let size = this.bloomSize * pulse;
    
    // Fleur/feuille
    noStroke();
    fill(this.hue + 60, 70, 90, 70);
    ellipse(this.x, this.y, size, size);
    
    // Centre
    fill(this.hue + 30, 80, 100, 90);
    ellipse(this.x, this.y, size * 0.4, size * 0.4);
    
    colorMode(RGB);
  }
}

function mousePressed() {
  // Replanter
  background(15, 20, 25);
  branches = [];
  branches.push(new Branch(mouseX, height - 50, -PI / 2 + random(-0.3, 0.3), 100, 0));
  growing = true;
}

function keyPressed() {
  if (key === ' ') {
    // Nouvelle plante au centre
    background(15, 20, 25);
    branches = [];
    branches.push(new Branch(width / 2, height - 50, -PI / 2, 100, 0));
    growing = true;
  }
}
