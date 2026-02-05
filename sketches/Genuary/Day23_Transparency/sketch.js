// GENUARY Day 23 - Transparency
// Prompt: Explore the concept of transparency.
// Credit: PaoloCurtoni

let layers = [];
let numLayers = 12;

function setup() {
  createCanvas(800, 800);
  
  for (let i = 0; i < numLayers; i++) {
    layers.push({
      x: random(100, width - 100),
      y: random(100, height - 100),
      size: random(150, 350),
      hue: random(360),
      type: floor(random(3)),
      vx: random(-1, 1),
      vy: random(-1, 1),
      rotation: random(TWO_PI),
      rotSpeed: random(-0.01, 0.01)
    });
  }
}

function draw() {
  background(20);
  
  colorMode(HSB, 360, 100, 100, 100);
  
  // Dessiner les couches transparentes
  for (let layer of layers) {
    push();
    translate(layer.x, layer.y);
    rotate(layer.rotation);
    
    // Transparence - la clé du jour!
    let alpha = 30;
    
    noStroke();
    fill(layer.hue, 70, 80, alpha);
    
    switch (layer.type) {
      case 0: // Cercle
        ellipse(0, 0, layer.size, layer.size);
        break;
      case 1: // Rectangle
        rectMode(CENTER);
        rect(0, 0, layer.size, layer.size * 0.7);
        break;
      case 2: // Triangle
        let s = layer.size / 2;
        triangle(0, -s, -s, s, s, s);
        break;
    }
    
    // Couche intérieure plus transparente
    fill(layer.hue, 50, 90, alpha * 0.5);
    switch (layer.type) {
      case 0:
        ellipse(0, 0, layer.size * 0.6, layer.size * 0.6);
        break;
      case 1:
        rect(0, 0, layer.size * 0.6, layer.size * 0.4);
        break;
      case 2:
        let s = layer.size / 3;
        triangle(0, -s, -s, s, s, s);
        break;
    }
    
    pop();
    
    // Mouvement
    layer.x += layer.vx;
    layer.y += layer.vy;
    layer.rotation += layer.rotSpeed;
    
    // Rebond
    if (layer.x < 50 || layer.x > width - 50) layer.vx *= -1;
    if (layer.y < 50 || layer.y > height - 50) layer.vy *= -1;
  }
  
  // Effet de verre / gel au centre
  noStroke();
  for (let r = 300; r > 0; r -= 10) {
    let alpha = map(r, 0, 300, 20, 2);
    fill(200, 30, 100, alpha);
    ellipse(width / 2, height / 2, r, r);
  }
  
  colorMode(RGB);
  
  // Texte
  fill(255);
  textAlign(CENTER);
  textSize(16);
  text("Layered transparency - Shapes blend and overlap", width / 2, height - 20);
}

function mousePressed() {
  // Ajouter une nouvelle couche
  layers.push({
    x: mouseX,
    y: mouseY,
    size: random(100, 250),
    hue: random(360),
    type: floor(random(3)),
    vx: random(-1, 1),
    vy: random(-1, 1),
    rotation: random(TWO_PI),
    rotSpeed: random(-0.01, 0.01)
  });
  
  if (layers.length > 20) {
    layers.shift();
  }
}
