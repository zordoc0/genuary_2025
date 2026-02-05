// GENUARY Day 29 - Genetic evolution and mutation
// Prompt: Genetic evolution and mutation.
// Credit: Monokai

let population = [];
let target;
let generation = 0;
let mutationRate = 0.05;

function setup() {
  createCanvas(800, 800);
  
  // Cible (ce vers quoi on évolue)
  target = new Creature(width / 2, 100, true);
  
  // Population initiale aléatoire
  for (let i = 0; i < 20; i++) {
    population.push(new Creature(random(100, width - 100), random(300, height - 100), false));
  }
}

function draw() {
  background(20, 25, 35);
  
  // Afficher la cible
  fill(255, 200);
  textAlign(CENTER);
  textSize(16);
  text("TARGET", width / 2, 50);
  target.display();
  
  // Afficher la population
  text("GENERATION: " + generation, width / 2, 200);
  text("Click to evolve", width / 2, height - 30);
  
  for (let creature of population) {
    creature.display();
  }
  
  // Afficher le meilleur score
  let best = getBestCreature();
  text("Best fitness: " + nf(best.fitness, 0, 2), width / 2, 220);
}

class Creature {
  constructor(x, y, isTarget) {
    this.x = x;
    this.y = y;
    this.isTarget = isTarget;
    this.fitness = 0;
    
    // Gènes: couleur, taille, forme, pattern
    if (isTarget) {
      // Cible fixe
      this.genes = {
        r: 255,
        g: 100,
        b: 100,
        size: 60,
        sides: 6,
        rotation: PI / 6,
        innerRatio: 0.5,
        pattern: 2
      };
    } else {
      // Gènes aléatoires
      this.genes = {
        r: random(255),
        g: random(255),
        b: random(255),
        size: random(30, 90),
        sides: floor(random(3, 10)),
        rotation: random(TWO_PI),
        innerRatio: random(0.2, 0.8),
        pattern: floor(random(4))
      };
    }
    
    this.calculateFitness();
  }
  
  calculateFitness() {
    if (this.isTarget) return;
    
    let g = this.genes;
    let t = target.genes;
    
    // Distance entre les gènes
    let colorDist = dist(g.r, g.g, g.b, t.r, t.g, t.b) / 441; // Max ~441
    let sizeDist = abs(g.size - t.size) / 60;
    let sidesDist = abs(g.sides - t.sides) / 7;
    let ratioDist = abs(g.innerRatio - t.innerRatio);
    let patternDist = g.pattern === t.pattern ? 0 : 0.5;
    
    this.fitness = 1 - (colorDist + sizeDist + sidesDist + ratioDist + patternDist) / 5;
    this.fitness = max(0, this.fitness);
  }
  
  display() {
    push();
    translate(this.x, this.y);
    rotate(this.genes.rotation);
    
    let g = this.genes;
    
    // Forme extérieure
    fill(g.r, g.g, g.b);
    stroke(255, 50);
    strokeWeight(2);
    drawPolygon(0, 0, g.size, g.sides);
    
    // Pattern intérieur
    noStroke();
    fill(255, 100);
    let innerSize = g.size * g.innerRatio;
    
    switch (g.pattern) {
      case 0:
        ellipse(0, 0, innerSize);
        break;
      case 1:
        drawPolygon(0, 0, innerSize, g.sides);
        break;
      case 2:
        for (let i = 0; i < g.sides; i++) {
          let angle = TWO_PI * i / g.sides;
          ellipse(cos(angle) * innerSize / 2, sin(angle) * innerSize / 2, 10);
        }
        break;
      case 3:
        rect(-innerSize / 2, -innerSize / 2, innerSize, innerSize);
        break;
    }
    
    pop();
    
    // Afficher fitness
    if (!this.isTarget) {
      fill(255, 150);
      textSize(10);
      textAlign(CENTER);
      text(nf(this.fitness, 0, 2), this.x, this.y + g.size + 15);
    }
  }
  
  crossover(partner) {
    let child = new Creature(random(100, width - 100), random(300, height - 100), false);
    
    // Mélanger les gènes des parents
    child.genes.r = random() > 0.5 ? this.genes.r : partner.genes.r;
    child.genes.g = random() > 0.5 ? this.genes.g : partner.genes.g;
    child.genes.b = random() > 0.5 ? this.genes.b : partner.genes.b;
    child.genes.size = random() > 0.5 ? this.genes.size : partner.genes.size;
    child.genes.sides = random() > 0.5 ? this.genes.sides : partner.genes.sides;
    child.genes.rotation = random() > 0.5 ? this.genes.rotation : partner.genes.rotation;
    child.genes.innerRatio = random() > 0.5 ? this.genes.innerRatio : partner.genes.innerRatio;
    child.genes.pattern = random() > 0.5 ? this.genes.pattern : partner.genes.pattern;
    
    return child;
  }
  
  mutate() {
    let g = this.genes;
    if (random() < mutationRate) g.r = constrain(g.r + random(-30, 30), 0, 255);
    if (random() < mutationRate) g.g = constrain(g.g + random(-30, 30), 0, 255);
    if (random() < mutationRate) g.b = constrain(g.b + random(-30, 30), 0, 255);
    if (random() < mutationRate) g.size = constrain(g.size + random(-10, 10), 30, 90);
    if (random() < mutationRate) g.sides = constrain(g.sides + floor(random(-1, 2)), 3, 9);
    if (random() < mutationRate) g.innerRatio = constrain(g.innerRatio + random(-0.1, 0.1), 0.2, 0.8);
    if (random() < mutationRate) g.pattern = floor(random(4));
    
    this.calculateFitness();
  }
}

function drawPolygon(x, y, radius, sides) {
  beginShape();
  for (let i = 0; i < sides; i++) {
    let angle = TWO_PI * i / sides - PI / 2;
    vertex(x + cos(angle) * radius, y + sin(angle) * radius);
  }
  endShape(CLOSE);
}

function getBestCreature() {
  return population.reduce((best, c) => c.fitness > best.fitness ? c : best, population[0]);
}

function evolve() {
  // Sélection par tournoi
  let newPopulation = [];
  
  for (let i = 0; i < population.length; i++) {
    // Sélectionner deux parents (favoriser les meilleurs)
    let parentA = selectParent();
    let parentB = selectParent();
    
    // Crossover
    let child = parentA.crossover(parentB);
    
    // Mutation
    child.mutate();
    
    newPopulation.push(child);
  }
  
  population = newPopulation;
  generation++;
}

function selectParent() {
  // Sélection par roulette
  let totalFitness = population.reduce((sum, c) => sum + c.fitness, 0);
  let r = random(totalFitness);
  let sum = 0;
  
  for (let creature of population) {
    sum += creature.fitness;
    if (sum >= r) return creature;
  }
  
  return population[0];
}

function mousePressed() {
  evolve();
}
