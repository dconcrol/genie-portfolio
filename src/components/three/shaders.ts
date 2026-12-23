/**
 * Shaders for the neural-network scene.
 *
 * A "forward pass" sweeps across the layers on a loop. Small packets travel along the connections, and the
 * microphone (or the idle synthetic signal) drives how bright and fast they are.
 */

const common = /* glsl */ `
uniform float uTime;
uniform float uLevel;
uniform float uTint;
uniform float uSpread;
uniform float uBands[8];

/** Position (0..1) of the forward-pass wavefront, which overshoots slightly so it fully exits the last layer. */
float front() { return fract(uTime * 0.16) * 1.35 - 0.12; }

float wave(float f) {
  float d = (f - front()) * 5.5;
  return exp(-d * d);
}

vec3 palette(float tint, float heat) {
  vec3 cyan = vec3(0.35, 0.82, 1.0);
  vec3 violet = vec3(0.6, 0.5, 1.0);
  vec3 rose = vec3(1.0, 0.5, 0.72);
  vec3 c = tint < 0.5 ? mix(cyan, violet, tint * 2.0) : mix(violet, rose, (tint - 0.5) * 2.0);
  return mix(c, vec3(1.0), heat * 0.55);
}
`;

export const edgeVertex = /* glsl */ `
${common}
attribute float aT;      // 0 at the source node, 1 at the target node
attribute float aPhase;
attribute vec2 aSpan;    // layer fraction at the source and at the target
attribute float aBand;
varying float vT;
varying float vPhase;
varying float vFront;
varying float vBand;

void main() {
  vT = aT;
  vPhase = aPhase;
  int b = int(aBand);
  float band = 0.0;
  for (int i = 0; i < 8; i++) { if (i == b) band = uBands[i]; }
  vBand = band;
  float f = mix(aSpan.x, aSpan.y, aT);
  vFront = wave(f);
  vec3 p = position;
  p.x *= uSpread;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`;

export const edgeFragment = /* glsl */ `
${common}
varying float vT;
varying float vPhase;
varying float vFront;
varying float vBand;

void main() {
  float energy = 0.35 + uLevel * 1.5 + vBand * 1.2;
  float p = fract(uTime * (0.22 + vPhase * 0.2) + vPhase * 7.0);
  float d = (vT - p) * 11.0;
  float packet = exp(-d * d) * energy;
  float a = 0.09 + vFront * 0.35 * (0.6 + uLevel) + packet * 0.85;
  vec3 col = palette(uTint, clamp(packet + vFront * 0.4, 0.0, 1.0));
  gl_FragColor = vec4(col * a, a);
}
`;

export const nodeVertex = /* glsl */ `
${common}
uniform float uPixel;
attribute float aLayer;   // 0..1 across the network
attribute float aSeed;
attribute float aBand;
varying float vAct;
varying float vSeed;

void main() {
  int b = int(aBand);
  float band = 0.0;
  for (int i = 0; i < 8; i++) { if (i == b) band = uBands[i]; }
  float idle = 0.5 + 0.5 * sin(uTime * (0.6 + aSeed * 0.8) + aSeed * 40.0);
  vAct = clamp(wave(aLayer) * (0.6 + uLevel) + band * 0.9 + idle * 0.12 * (0.4 + uLevel), 0.0, 1.6);
  vSeed = aSeed;
  vec3 p = position;
  p.x *= uSpread;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float size = 13.0 + vAct * 14.0 + aSeed * 4.0;
  gl_PointSize = size * uPixel * (6.0 / -mv.z);
}
`;

export const nodeFragment = /* glsl */ `
${common}
varying float vAct;
varying float vSeed;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c) * 2.0;
  if (r > 1.0) discard;
  float core = smoothstep(0.42, 0.0, r);
  float halo = pow(1.0 - r, 2.2);
  float a = core * 0.9 + halo * (0.18 + vAct * 0.55);
  vec3 col = palette(uTint, clamp(vAct * 0.8 + core * 0.4, 0.0, 1.0));
  gl_FragColor = vec4(col * a, a);
}
`;
