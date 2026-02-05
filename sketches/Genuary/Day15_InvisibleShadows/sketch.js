// GENUARY Day 15 - Invisible object shadows
// Prompt: Create an invisible object where only the shadows can be seen.
// Credit: P1xelboy

let objects = [];
let lightX, lightY;

function setup() {
  createCanvas(800, 800);
  
  // Créer des objets invisibles
  for (let i = 0; i < 8; i++) {
    objects.push({
      x: random(150, width - 150),
      y: random(150, height - 150),
      size: random(40, 100),
      type: floor(random(3)),
      rotation: random(TWO_PI),
      rotSpeed: random(-0.02, 0.02)
    });
  }
}

function draw() {
  // Fond lumineux
  background(250, 245, 235);
  
  // La lumière suit la souris
  lightX = mouseX;
  lightY = mouseY;
  
  // Dessiner les ombres des objets invisibles
  for (let obj of objects) {
    obj.rotation += obj.rotSpeed;
    drawShadow(obj);
  }
  
  // Indicateur de lumière
  noStroke();
  fill(255, 255, 200, 100);
  ellipse(lightX, lightY, 40);
  fill(255, 255, 100);
  ellipse(lightX, lightY, 15);
  
  // Instructions
  fill(100);
  textAlign(CENTER);
  textSize(14);
  text("Move mouse to change light position - Objects are invisible, only shadows visible", width / 2, height - 20);
}

function drawShadow(obj) {
  // Calculer la direction de l'ombre
  let dx = obj.x - lightX;
  let dy = obj.y - lightY;
  let dist = sqrt(dx * dx + dy * dy);
  
  // Normaliser et étendre l'ombre
  let shadowLength = map(dist, 0, 500, 200, 50);
  let nx = dx / dist;
  let ny = dy / dist;
  
  // Position de l'ombre
  let shadowX = obj.x + nx * shadowLength * 0.5;
  let shadowY = obj.y + ny * shadowLength * 0.5;
  
  // Transparence basée sur la distance à la lumière
  let alpha = map(dist, 50, 400, 150, 30);
  alpha = constrain(alpha, 30, 150);
  
  push();
  translate(shadowX, shadowY);
  
  // Rotation de l'ombre selon l'angle de la lumière
  let shadowAngle = atan2(dy, dx);
  rotate(shadowAngle);
  
  // Étirement de l'ombre
  let stretch = map(dist, 50, 400, 2, 0.5);
  scale(stretch, 0.5);
  
  rotate(obj.rotation);
  
  noStroke();
  
  // Ombre floue (plusieurs couches)
  for (let i = 5; i >= 0; i--) {
    fill(0, 0, 0, alpha / (i + 1));
    let blur = i * 8;
    
    switch (obj.type) {
      case 0: // Cercle invisible
        ellipse(0, 0, obj.size + blur, obj.size + blur);
        break;
      case 1: // Carré invisible
        rectMode(CENTER);
        rect(0, 0, obj.size + blur, obj.size + blur);
        break;
      case 2: // Triangle invisible
        let s = obj.size / 2 + blur / 2;
        triangle(0, -s, -s, s, s, s);
        break;
    }
  }
  
  pop();
}

function mousePressed() {
  // Ajouter un nouvel objet invisible
  objects.push({
    x: random(150, width - 150),
    y: random(150, height - 150),
    size: random(40, 100),
    type: floor(random(3)),
    rotation: random(TWO_PI),
    rotSpeed: random(-0.02, 0.02)
  });
  
  if (objects.length > 15) {
    objects.shift();
  }
}
