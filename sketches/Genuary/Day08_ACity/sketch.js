// GENUARY Day 8 - A City
// Prompt: Create a generative metropolis.
// Credit: PaoloCurtoni

let buildings = [];
let stars = [];

function setup() {
  createCanvas(800, 800);
  generateCity();
  
  // Générer des étoiles
  for (let i = 0; i < 100; i++) {
    stars.push({
      x: random(width),
      y: random(height * 0.4),
      size: random(1, 3)
    });
  }
}

function generateCity() {
  buildings = [];
  let x = 0;
  
  while (x < width) {
    let w = random(30, 80);
    let h = random(100, 500);
    let floors = floor(h / 20);
    
    buildings.push({
      x: x,
      w: w,
      h: h,
      floors: floors,
      windows: [],
      color: color(random(30, 60), random(30, 60), random(40, 80))
    });
    
    // Générer les fenêtres
    let b = buildings[buildings.length - 1];
    for (let f = 0; f < floors; f++) {
      let windowsPerFloor = floor(w / 15);
      for (let win = 0; win < windowsPerFloor; win++) {
        b.windows.push({
          x: 5 + win * 15,
          y: h - 15 - f * 20,
          lit: random() > 0.4
        });
      }
    }
    
    x += w + random(-5, 5);
  }
}

function draw() {
  // Ciel de nuit avec gradient
  for (let y = 0; y < height; y++) {
    let inter = map(y, 0, height, 0, 1);
    let c = lerpColor(color(10, 10, 40), color(40, 30, 60), inter);
    stroke(c);
    line(0, y, width, y);
  }
  
  // Étoiles
  noStroke();
  for (let s of stars) {
    let twinkle = sin(frameCount * 0.05 + s.x) * 0.5 + 0.5;
    fill(255, 255, 200, twinkle * 255);
    ellipse(s.x, s.y, s.size);
  }
  
  // Lune
  fill(255, 250, 220);
  ellipse(650, 100, 60);
  
  // Dessiner les bâtiments
  for (let b of buildings) {
    // Bâtiment
    fill(b.color);
    noStroke();
    rect(b.x, height - b.h, b.w, b.h);
    
    // Toit
    fill(red(b.color) - 20, green(b.color) - 20, blue(b.color) - 20);
    if (random() > 0.5) {
      triangle(b.x, height - b.h, b.x + b.w / 2, height - b.h - 30, b.x + b.w, height - b.h);
    }
    
    // Fenêtres
    for (let win of b.windows) {
      // Animation des lumières
      if (random() > 0.995) {
        win.lit = !win.lit;
      }
      
      if (win.lit) {
        fill(255, 230, 150, 200);
      } else {
        fill(30, 30, 50);
      }
      rect(b.x + win.x, height - win.y, 10, 12);
    }
    
    // Antenne occasionnelle
    if (random() > 0.97) {
      stroke(100);
      strokeWeight(2);
      line(b.x + b.w / 2, height - b.h, b.x + b.w / 2, height - b.h - 30);
      noStroke();
      fill(255, 0, 0);
      ellipse(b.x + b.w / 2, height - b.h - 30, 5);
    }
  }
  
  // Sol
  fill(20);
  rect(0, height - 20, width, 20);
}

function mousePressed() {
  generateCity();
}
