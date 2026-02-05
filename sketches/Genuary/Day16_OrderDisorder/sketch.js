// GENUARY Day 16 - Order and disorder
// Prompt: Order and disorder.
// Credit: Ivan Dianov

let gridSize = 40;
let cols, rows;

function setup() {
  createCanvas(800, 800);
  cols = floor(width / gridSize);
  rows = floor(height / gridSize);
}

function draw() {
  background(20);
  
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      let x = i * gridSize + gridSize / 2;
      let y = j * gridSize + gridSize / 2;
      
      // La transition ordre/désordre basée sur la position X
      let orderFactor = map(i, 0, cols, 1, 0);
      
      // Aussi influencé par la position de la souris
      let mouseDist = dist(x, y, mouseX, mouseY);
      let mouseInfluence = map(mouseDist, 0, 300, -0.5, 0);
      mouseInfluence = constrain(mouseInfluence, -0.5, 0);
      
      let chaos = 1 - orderFactor + mouseInfluence;
      chaos = constrain(chaos, 0, 1);
      
      push();
      translate(x, y);
      
      // Rotation - ordonnée à gauche, chaotique à droite
      let baseAngle = PI / 4;
      let randomAngle = random(-PI, PI) * chaos;
      rotate(baseAngle + randomAngle);
      
      // Décalage de position
      let offsetX = random(-gridSize / 2, gridSize / 2) * chaos;
      let offsetY = random(-gridSize / 2, gridSize / 2) * chaos;
      translate(offsetX, offsetY);
      
      // Taille - uniforme à gauche, variable à droite
      let baseSize = gridSize * 0.6;
      let sizeVariation = random(0.5, 1.5);
      let size = baseSize * lerp(1, sizeVariation, chaos);
      
      // Couleur - monochrome à gauche, coloré à droite
      colorMode(HSB, 360, 100, 100);
      let hue = (i * 10 + j * 5 + frameCount) % 360;
      let sat = lerp(0, 80, chaos);
      let bri = lerp(100, random(60, 100), chaos);
      
      stroke(hue, sat, bri);
      strokeWeight(lerp(2, random(1, 4), chaos));
      noFill();
      
      // Forme - carrés ordonnés vs formes chaotiques
      if (chaos < 0.3) {
        rect(-size / 2, -size / 2, size, size);
      } else if (chaos < 0.6) {
        let sides = floor(random(3, 7));
        drawPolygon(0, 0, size / 2, sides);
      } else {
        // Forme irrégulière
        beginShape();
        for (let k = 0; k < 5; k++) {
          let angle = k * TWO_PI / 5 + random(-0.5, 0.5);
          let r = size / 2 * random(0.5, 1.2);
          vertex(cos(angle) * r, sin(angle) * r);
        }
        endShape(CLOSE);
      }
      
      pop();
    }
  }
  
  colorMode(RGB);
  
  // Labels
  fill(255);
  textAlign(CENTER);
  textSize(24);
  text("ORDER", 100, 50);
  text("DISORDER", width - 100, 50);
  
  // Flèche
  stroke(255);
  strokeWeight(2);
  line(150, 50, width - 180, 50);
  line(width - 180, 50, width - 195, 40);
  line(width - 180, 50, width - 195, 60);
}

function drawPolygon(x, y, radius, sides) {
  beginShape();
  for (let i = 0; i < sides; i++) {
    let angle = TWO_PI * i / sides - PI / 2;
    vertex(x + cos(angle) * radius, y + sin(angle) * radius);
  }
  endShape(CLOSE);
}
