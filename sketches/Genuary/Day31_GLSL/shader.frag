// Fragment shader for Day 31 - GLSL
precision mediump float;

varying vec2 vTexCoord;
uniform float u_time;
uniform vec2 u_resolution;

void main() {
  vec2 uv = vTexCoord;
  
  // Your shader code here
  vec3 color = vec3(uv.x, uv.y, 0.5);
  
  gl_FragColor = vec4(color, 1.0);
}
