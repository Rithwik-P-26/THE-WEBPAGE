precision mediump float;

uniform float uTime;
uniform vec2 uResolution;

// Hash function for pseudo-random noise
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// Smooth noise
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);

  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));

  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// Fractal Brownian Motion
float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  float frequency = 1.0;

  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(p * frequency);
    frequency *= 2.0;
    amplitude *= 0.5;
  }

  return value;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;

  // Animated film grain
  float grain = hash(uv * uTime * 100.0) * 0.08;

  // Slow moving dark clouds/smoke
  float cloud = fbm(uv * 3.0 + uTime * 0.05);
  cloud = cloud * 0.12;

  // Cinematic vignette
  float vignette = 1.0 - length((uv - 0.5) * 1.5);
  vignette = smoothstep(0.0, 0.8, vignette);

  // Subtle scan lines
  float scanline = sin(uv.y * uResolution.y * 0.5) * 0.02;

  // Compose: very dark base with subtle detail
  float base = 0.04 + cloud + grain + scanline;
  base *= vignette;

  // Clamp to very dark range
  base = clamp(base, 0.02, 0.12);

  gl_FragColor = vec4(vec3(base), 1.0);
}
