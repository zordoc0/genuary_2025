// GENUARY Day 31 - GLSL day
// Prompt: Create an artwork using only shaders.
// Credit: Piero

let theShader;

function preload() {
  // Load shader files
  theShader = loadShader('shader.vert', 'shader.frag');
}

function setup() {
  createCanvas(800, 800, WEBGL);
  noStroke();
}

function draw() {
  // Utiliser le shader
  shader(theShader);
  
  // Passer les uniforms au shader
  theShader.setUniform('u_time', millis() / 1000.0);
  theShader.setUniform('u_resolution', [width, height]);
  theShader.setUniform('u_mouse', [mouseX / width, 1.0 - mouseY / height]);
  
  // Dessiner un rectangle qui couvre tout l'écran
  rect(0, 0, width, height);
}
