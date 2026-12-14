export const vertexSource = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  vUv.y = 1.0 - vUv.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`

// A round loupe. Inside, the page is magnified most at the centre and a
// little less towards the rim, which reads as curved glass. The rim adds a
// faint colour split, a soft highlight and a shadow on the page below.
export const fragmentSource = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;

uniform sampler2D uTex;
uniform vec2 uSize;     // canvas size in css px
uniform vec2 uMouse;    // pointer in css px, from top left
uniform float uRadius;  // lens radius in css px
uniform float uMag;     // magnification at the centre
uniform float uOn;      // 0 hidden, 1 shown

vec3 page(vec2 px) {
  vec2 uv = clamp(px / uSize, vec2(0.0), vec2(1.0));
  return texture(uTex, uv).rgb;
}

void main() {
  vec2 px = vUv * uSize;
  vec3 base = page(px);

  float radius = uRadius * mix(0.6, 1.0, uOn);
  vec2 d = px - uMouse;
  float dist = length(d);
  float r = dist / radius;

  // soft shadow the glass casts on the page
  vec2 sd = px - (uMouse + vec2(0.0, 10.0));
  float sr = length(sd) / (radius * 1.08);
  float shadow = smoothstep(1.35, 0.85, sr) * 0.16 * uOn;
  vec3 color = base * (1.0 - shadow);

  if (r < 1.0) {
    float r2 = r * r;
    float scale = (1.0 + 0.42 * r2) / uMag;
    scale = mix(1.0, scale, uOn);
    float split = 0.018 * r2 * r2 * uOn;

    vec3 glass;
    glass.r = page(uMouse + d * scale * (1.0 + split)).r;
    glass.g = page(uMouse + d * scale).g;
    glass.b = page(uMouse + d * scale * (1.0 - split)).b;

    // highlight towards the top left, slight darkening at the rim
    vec2 n = d / max(dist, 0.001);
    float rim = smoothstep(0.86, 1.0, r);
    float light = max(dot(n, normalize(vec2(-0.6, -0.8))), 0.0);
    glass += rim * light * 0.35;
    glass *= 1.0 - rim * 0.08;

    // a fine bright edge so the glass has a clean outline
    float edge = smoothstep(0.965, 0.99, r) * (1.0 - smoothstep(0.99, 1.0, r));
    glass = mix(glass, vec3(1.0), edge * 0.85);

    float aa = 1.0 - smoothstep(0.985, 1.0, r);
    color = mix(color, glass, aa * uOn);
  }

  outColor = vec4(color, 1.0);
}`
