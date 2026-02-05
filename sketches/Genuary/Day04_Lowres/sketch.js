// GENUARY Day 4 - Lowres
// Prompt: An image or graphic with low resolution, where details are simplified or pixelated.
// Credit: Manuel Larino

let pixelSize = 20;
let cols, rows;
let t = 0;

function setup() {
  createCanvas(800, 800);
  cols = floor(width / pixelSize);
  rows = floor(height / pixelSize);
  noStroke();
}

function draw() {
  background(0);
  
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      let x = i * pixelSize;
      let y = j * pixelSize;
      
      // Créer un motif low-res animé
      let d = dist(i, j, cols / 2, rows / 2);
      let wave = sin(d * 0.3 - t) * 0.5 + 0.5;
      
      // Palette réduite (style 8-bit)
      let r = floor(wave * 4) * 64;
      let g = floor(sin(d * 0.2 + t * 0.5) * 0.5 + 0.5) * 128;
      let b = floor(cos(d * 0.15 - t * 0.3) * 0.5 + 0.5) * 192;
      
      fill(r, g, b);
      rect(x, y, pixelSize - 1, pixelSize - 1);
    }
  }
  
  t += 0.05;
}

function mousePressed() {
  // Changer la résolution au clic
  pixelSize = random([8, 16, 20, 32, 40]);
  cols = floor(width / pixelSize);
  rows = floor(height / pixelSize);
}
