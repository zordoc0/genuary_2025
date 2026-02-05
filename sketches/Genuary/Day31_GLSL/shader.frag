// Fragment shader for Day 31 - GLSL
precision mediump float;

varying vec2 vTexCoord;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;

// Fonction pour créer un motif psychédélique
float pattern(vec2 uv, float time) {
  float d = length(uv);
  float a = atan(uv.y, uv.x);
  
  float wave = sin(d * 10.0 - time * 2.0) * 0.5 + 0.5;
  float spiral = sin(a * 5.0 + d * 8.0 - time) * 0.5 + 0.5;
  
  return wave * spiral;
}

// Palette de couleurs
vec3 palette(float t) {
  vec3 a = vec3(0.5, 0.5, 0.5);
  vec3 b = vec3(0.5, 0.5, 0.5);
  vec3 c = vec3(1.0, 1.0, 1.0);
  vec3 d = vec3(0.263, 0.416, 0.557);
  
  return a + b * cos(6.28318 * (c * t + d));
}

void main() {
  // Coordonnées UV centrées
  vec2 uv = vTexCoord - 0.5;
  uv.x *= u_resolution.x / u_resolution.y;
  
  // Position de la souris
  vec2 mouse = u_mouse - 0.5;
  
  // Distance au centre et à la souris
  float d = length(uv);
  float dm = length(uv - mouse * 0.5);
  
  // Motif principal
  float p = pattern(uv, u_time);
  
  // Effet de distorsion basé sur la souris
  float distort = sin(dm * 20.0 - u_time * 3.0) * 0.1;
  uv += normalize(uv - mouse * 0.5) * distort * (1.0 - dm);
  
  // Cercles concentriques
  float rings = sin(d * 30.0 - u_time * 2.0) * 0.5 + 0.5;
  
  // Spirale
  float angle = atan(uv.y, uv.x);
  float spiral = sin(angle * 8.0 + d * 15.0 - u_time * 1.5) * 0.5 + 0.5;
  
  // Combiner les effets
  float combined = mix(rings, spiral, 0.5) * p;
  
  // Couleur avec palette
  vec3 color = palette(combined + u_time * 0.1);
  
  // Ajouter un effet de glow au centre
  color += vec3(0.1, 0.2, 0.3) * (1.0 - d * 2.0);
  
  // Effet de vignette
  float vignette = 1.0 - d * 0.8;
  color *= vignette;
  
  gl_FragColor = vec4(color, 1.0);
}
