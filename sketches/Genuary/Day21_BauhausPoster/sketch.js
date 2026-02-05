// GENUARY Day 21 - Bauhaus Poster
// Prompt: Create a poster design inspired by the German art school Bauhaus.
// Credit: Piero

function setup() {
  createCanvas(800, 800);
  noLoop();
}

function draw() {
  // Fond crème typique Bauhaus
  background(245, 240, 230);
  
  // Couleurs Bauhaus classiques
  let red = color(200, 40, 40);
  let yellow = color(240, 200, 50);
  let blue = color(40, 60, 150);
  let black = color(20, 20, 20);
  
  noStroke();
  
  // Grand cercle rouge
  fill(red);
  ellipse(550, 250, 350, 350);
  
  // Triangle jaune
  fill(yellow);
  triangle(100, 600, 300, 200, 500, 600);
  
  // Rectangle bleu
  fill(blue);
  rect(50, 100, 200, 300);
  
  // Lignes géométriques noires
  stroke(black);
  strokeWeight(8);
  line(50, 650, 750, 650);
  line(600, 450, 600, 750);
  line(300, 100, 700, 100);
  
  // Cercle noir avec découpe
  noStroke();
  fill(black);
  ellipse(650, 600, 200, 200);
  fill(245, 240, 230);
  ellipse(680, 570, 100, 100);
  
  // Petits éléments géométriques
  fill(black);
  rect(100, 500, 80, 80);
  
  fill(yellow);
  ellipse(150, 700, 60, 60);
  
  fill(blue);
  triangle(700, 150, 750, 250, 650, 250);
  
  // Texte style Bauhaus
  fill(black);
  textAlign(CENTER);
  textSize(72);
  textStyle(BOLD);
  text("BAUHAUS", width/2, 770);
  
  textSize(24);
  textStyle(NORMAL);
  text("1919 - 1933", width/2, 50);
  
  // Lignes diagonales décoratives
  stroke(red);
  strokeWeight(4);
  line(0, 0, 150, 150);
  line(800, 800, 650, 650);
  
  // Demi-cercle
  noStroke();
  fill(red);
  arc(0, 400, 150, 150, -HALF_PI, HALF_PI);
}

function mousePressed() {
  redraw();
}
