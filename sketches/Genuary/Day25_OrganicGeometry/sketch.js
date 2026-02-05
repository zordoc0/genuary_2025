// GENUARY Day 25 - Organic Geometry
// Prompt: Forms that look or act organic but are constructed entirely from geometric shapes.
// Credit: Manuel Larino

let creatures = [];
let t = 0;

function setup() {
  createCanvas(800, 800);
  
  for (let i = 0; i < 5; i++) {
    creatures.push(new OrganicCreature(random(width), random(height)));
  }
}

function draw() {
  background(20, 30, 40);
  
  for (let c of creatures) {
    c.update();
    c.display();
  }
  
  t += 0.02;
}

class OrganicCreature {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.segments = [];
    this.numSegments = floor(random(8, 15));
    this.baseHue = random(360);
    this.phase = random(TWO_PI);
    this.speed = random(0.5, 1.5);
    this.targetX = x;
    this.targetY = y;
    
    // Créer les segments (cercles)
    for (let i = 0; i < this.numSegments; i++) {
      this.segments.push({
        size: map(i, 0, this.numSegments, 60, 15),
        offsetX: 0,
        offsetY: 0
      });
    }
  }
  
  update() {
    // Mouvement aléatoire
    if (random() < 0.02) {
      this.targetX = random(100, width - 100);
      this.targetY = random(100, height - 100);
    }
    
    this.x = lerp(this.x, this.targetX, 0.01);
    this.y = lerp(this.y, this.targetY, 0.01);
    
    // Ondulation des segments
    for (let i = 0; i < this.segments.length; i++) {
      let wave = sin(t * 2 + i * 0.5 + this.phase);
      this.segments[i].offsetX = wave * 10 * (i / this.numSegments);
      this.segments[i].offsetY = cos(t * 2 + i * 0.3 + this.phase) * 5;
    }
  }
  
  display() {
    colorMode(HSB, 360, 100, 100, 100);
    
    // Corps - cercles qui se chevauchent
    let prevX = this.x;
    let prevY = this.y;
    
    for (let i = 0; i < this.segments.length; i++) {
      let seg = this.segments[i];
      let x = prevX + seg.offsetX - seg.size * 0.3;
      let y = prevY + seg.offsetY;
      
      // Ombre
      noStroke();
      fill(0, 0, 0, 20);
      ellipse(x + 5, y + 5, seg.size, seg.size * 0.8);
      
      // Corps
      let hue = (this.baseHue + i * 5) % 360;
      fill(hue, 60, 80, 90);
      stroke(hue, 70, 60);
      strokeWeight(2);
      ellipse(x, y, seg.size, seg.size * 0.8);
      
      // Détails intérieurs (triangles)
      if (i < 3) {
        fill(hue, 40, 90, 60);
        noStroke();
        let ts = seg.size * 0.2;
        triangle(x, y - ts, x - ts, y + ts / 2, x + ts, y + ts / 2);
      }
      
      prevX = x;
      prevY = y;
    }
    
    // Yeux (cercles)
    let headX = this.x;
    let headY = this.y;
    let eyeOffset = 15;
    
    fill(255);
    noStroke();
    ellipse(headX - eyeOffset, headY - 5, 15, 15);
    ellipse(headX + eyeOffset, headY - 5, 15, 15);
    
    fill(20);
    let lookX = map(mouseX, 0, width, -3, 3);
    let lookY = map(mouseY, 0, height, -3, 3);
    ellipse(headX - eyeOffset + lookX, headY - 5 + lookY, 8, 8);
    ellipse(headX + eyeOffset + lookX, headY - 5 + lookY, 8, 8);
    
    // Antennes (lignes + cercles)
    stroke(this.baseHue, 60, 70);
    strokeWeight(3);
    let antennaWave = sin(t * 3 + this.phase) * 10;
    line(headX - 10, headY - 25, headX - 20 + antennaWave, headY - 50);
    line(headX + 10, headY - 25, headX + 20 - antennaWave, headY - 50);
    
    noStroke();
    fill(this.baseHue, 80, 90);
    ellipse(headX - 20 + antennaWave, headY - 50, 10, 10);
    ellipse(headX + 20 - antennaWave, headY - 50, 10, 10);
    
    colorMode(RGB);
  }
}

function mousePressed() {
  creatures.push(new OrganicCreature(mouseX, mouseY));
  if (creatures.length > 10) {
    creatures.shift();
  }
}
