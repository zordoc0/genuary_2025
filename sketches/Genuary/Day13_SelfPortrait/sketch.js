// GENUARY Day 13 - Self portrait
// Prompt: Self portrait. Start with a very basic human face, a few circles or oval shapes.
// How far can you improve this by adding features that actually look like you.
// Credit: Jos Vromans

let t = 0;

function setup() {
  createCanvas(800, 800);
}

function draw() {
  background(240, 230, 220);
  translate(width / 2, height / 2 - 50);
  
  // Ombre
  noStroke();
  fill(200, 190, 180);
  ellipse(10, 180, 280, 50);
  
  // Cou
  fill(255, 220, 200);
  rect(-40, 100, 80, 80);
  
  // Visage (forme ovale)
  fill(255, 225, 205);
  ellipse(0, 0, 250, 300);
  
  // Oreilles
  ellipse(-130, 0, 40, 60);
  ellipse(130, 0, 40, 60);
  
  // Cheveux
  fill(60, 40, 30);
  arc(0, -50, 260, 200, PI, TWO_PI);
  ellipse(-100, -80, 80, 100);
  ellipse(100, -80, 80, 100);
  ellipse(-80, -110, 60, 50);
  ellipse(80, -110, 60, 50);
  ellipse(0, -130, 100, 40);
  
  // Sourcils
  stroke(60, 40, 30);
  strokeWeight(4);
  noFill();
  let browLift = sin(t * 2) * 3;
  arc(-50, -50 + browLift, 60, 20, PI + 0.3, TWO_PI - 0.3);
  arc(50, -50 + browLift, 60, 20, PI + 0.3, TWO_PI - 0.3);
  
  // Yeux
  noStroke();
  // Blanc des yeux
  fill(255);
  ellipse(-50, -20, 50, 35);
  ellipse(50, -20, 50, 35);
  
  // Iris - suit la souris
  let eyeX = map(mouseX, 0, width, -8, 8);
  let eyeY = map(mouseY, 0, height, -5, 5);
  fill(80, 60, 40);
  ellipse(-50 + eyeX, -20 + eyeY, 25, 25);
  ellipse(50 + eyeX, -20 + eyeY, 25, 25);
  
  // Pupilles
  fill(20);
  ellipse(-50 + eyeX, -20 + eyeY, 12, 12);
  ellipse(50 + eyeX, -20 + eyeY, 12, 12);
  
  // Reflet dans les yeux
  fill(255);
  ellipse(-45 + eyeX, -25 + eyeY, 5, 5);
  ellipse(55 + eyeX, -25 + eyeY, 5, 5);
  
  // Nez
  fill(250, 215, 195);
  beginShape();
  vertex(0, -10);
  bezierVertex(15, 20, 20, 50, 0, 60);
  bezierVertex(-20, 50, -15, 20, 0, -10);
  endShape();
  
  // Narines
  stroke(200, 180, 160);
  strokeWeight(2);
  noFill();
  arc(-10, 55, 15, 10, 0, PI);
  arc(10, 55, 15, 10, 0, PI);
  
  // Bouche
  noStroke();
  fill(200, 120, 120);
  
  // Animation du sourire
  let smile = sin(t) * 0.2 + 0.5;
  beginShape();
  vertex(-40, 90);
  bezierVertex(-20, 90 + smile * 30, 20, 90 + smile * 30, 40, 90);
  bezierVertex(20, 100 + smile * 20, -20, 100 + smile * 20, -40, 90);
  endShape();
  
  // Lèvre supérieure
  fill(190, 110, 110);
  beginShape();
  vertex(-40, 90);
  bezierVertex(-20, 85, 0, 82, 0, 85);
  bezierVertex(0, 82, 20, 85, 40, 90);
  bezierVertex(20, 88, -20, 88, -40, 90);
  endShape();
  
  // Lunettes (optionnel)
  stroke(50);
  strokeWeight(3);
  noFill();
  ellipse(-50, -20, 70, 55);
  ellipse(50, -20, 70, 55);
  line(-15, -20, 15, -20);
  line(-85, -20, -130, -30);
  line(85, -20, 130, -30);
  
  t += 0.02;
}
