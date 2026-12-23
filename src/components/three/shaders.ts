/** Ashima / Stefan Gustavson 3D simplex noise (MIT). */
export const simplex3 = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`;

const spectral = /* glsl */ `
vec3 spectral(float t){
  vec3 cyan = vec3(0.40, 0.91, 0.98);
  vec3 violet = vec3(0.56, 0.42, 0.98);
  vec3 pink = vec3(0.94, 0.55, 0.96);
  return t < 0.5 ? mix(cyan, violet, t * 2.0) : mix(violet, pink, (t - 0.5) * 2.0);
}
`;

/** Torus in the XY plane; uv.x runs around the ring. Ripples outward with sound. */
export const ringVertex = /* glsl */ `
uniform float uTime;
uniform float uLevel;
uniform float uBands[8];
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vView;
varying float vWave;
${simplex3}

void main(){
  float a = uv.x * 6.2831853;
  vec3 radial = normalize(vec3(position.xy, 0.0));
  int bi = int(mod(floor(uv.x * 16.0), 8.0));
  float energy = uBands[bi];
  float n = snoise(vec3(cos(a) * 1.3, sin(a) * 1.3, uTime * 0.22));
  float wave = n * (0.006 + uLevel * 0.05) + energy * (0.008 + uLevel * 0.04) * sin(a * 12.0 + uTime * 2.0);
  vec3 p = position + radial * wave + vec3(0.0, 0.0, n * 0.015);
  vWave = wave;
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vView = normalize(-mv.xyz);
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * mv;
}
`;

export const ringFragment = /* glsl */ `
uniform float uTime;
uniform float uLevel;
uniform float uTint;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vView;
varying float vWave;
${spectral}

void main(){
  float t = fract(vUv.x + uTime * 0.03 + uTint * 0.5);
  vec3 col = spectral(abs(t * 2.0 - 1.0));
  float pulse = pow(0.5 + 0.5 * sin((vUv.x * 3.0 - uTime * 0.3) * 6.2831853), 14.0);
  float face = max(dot(vNormal, vView), 0.0);
  vec3 c = col * (0.42 + face * 0.4) + mix(col, vec3(1.0), 0.5) * pulse * 0.55 + col * abs(vWave) * 6.0;
  gl_FragColor = vec4(c * (1.0 + uLevel * 0.6), 1.0);
}
`;

/** Soft glow: a fat transparent tube, brightest along the ring's centre line. */
export const glowFragment = /* glsl */ `
uniform float uTime;
uniform float uLevel;
uniform float uTint;
uniform float uStrength;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vView;
varying float vWave;
${spectral}

void main(){
  float t = fract(vUv.x + uTime * 0.03 + uTint * 0.5);
  vec3 col = spectral(abs(t * 2.0 - 1.0));
  float face = max(dot(vNormal, vView), 0.0);
  float a = pow(face, 3.0) * uStrength * (1.0 + uLevel * 1.5);
  gl_FragColor = vec4(col, a);
}
`;

/** Particles orbiting the ring in eight bands that swell with their band's energy. */
export const haloVertex = /* glsl */ `
uniform float uTime;
uniform float uBands[8];
uniform float uRadius;
uniform float uSpread;
uniform float uPixel;
attribute float aBand;
attribute float aAngle;
attribute float aJitter;
varying float vBand;
varying float vAlpha;

void main(){
  int bi = int(aBand);
  float energy = uBands[bi];
  float dir = mod(aBand, 2.0) * 2.0 - 1.0;
  float a = aAngle + uTime * (0.025 + aBand * 0.004) * dir;
  float r = uRadius + aJitter * (0.1 + aBand * 0.035) * uSpread
    + energy * 0.3 * sin(aAngle * (3.0 + aBand) + uTime * (0.6 + aBand * 0.1));
  float z = (fract(aJitter * 91.7 + aBand * 0.37) - 0.5) * 0.5 * uSpread;
  vec3 p = vec3(cos(a) * r, sin(a) * r, z);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uPixel * (1.3 + energy * 2.4) * (6.0 / -mv.z);
  vBand = aBand / 7.0;
  vAlpha = 0.3 + energy * 0.9;
}
`;

export const haloFragment = /* glsl */ `
varying float vBand;
varying float vAlpha;
${spectral}
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(spectral(vBand), a * vAlpha);
}
`;

