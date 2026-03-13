precision mediump float;

uniform float uTime;
uniform vec3 uColor;
uniform float uOpacity;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;

// 4x4 Bayer dithering matrix
float bayerMatrix(vec2 coord) {
  float x = mod(coord.x, 4.0);
  float y = mod(coord.y, 4.0);

  float index = x + y * 4.0;

  // Bayer 4x4 pattern normalized to [0, 1]
  if (index < 0.5) return 0.0 / 16.0;
  if (index < 1.5) return 8.0 / 16.0;
  if (index < 2.5) return 2.0 / 16.0;
  if (index < 3.5) return 10.0 / 16.0;
  if (index < 4.5) return 12.0 / 16.0;
  if (index < 5.5) return 4.0 / 16.0;
  if (index < 6.5) return 14.0 / 16.0;
  if (index < 7.5) return 6.0 / 16.0;
  if (index < 8.5) return 3.0 / 16.0;
  if (index < 9.5) return 11.0 / 16.0;
  if (index < 10.5) return 1.0 / 16.0;
  if (index < 11.5) return 9.0 / 16.0;
  if (index < 12.5) return 15.0 / 16.0;
  if (index < 13.5) return 7.0 / 16.0;
  if (index < 14.5) return 13.0 / 16.0;
  return 5.0 / 16.0;
}

void main() {
  // Directional light from upper-right
  vec3 lightDir = normalize(vec3(0.5, 0.8, 1.0));
  float diffuse = max(dot(vNormal, lightDir), 0.0);

  // Ambient + diffuse
  float intensity = 0.15 + diffuse * 0.85;

  // Subtle time-based shimmer
  intensity += sin(vPosition.x * 3.0 + uTime * 0.5) * 0.05;
  intensity += cos(vPosition.y * 2.0 + uTime * 0.3) * 0.03;

  // Bayer dithering
  vec2 screenCoord = gl_FragCoord.xy / 3.0; // Scale for visible dither pattern
  float threshold = bayerMatrix(screenCoord);

  // Step function for dithered look
  float dithered = step(threshold, intensity);

  // Mix between dark and accent color
  vec3 darkColor = vec3(0.1, 0.1, 0.1);
  vec3 finalColor = mix(darkColor, uColor, dithered);

  gl_FragColor = vec4(finalColor, uOpacity);
}
