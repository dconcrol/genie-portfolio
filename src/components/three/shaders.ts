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

export const orbVertex = /* glsl */ `
uniform float uTime;
uniform float uLevel;
varying vec3 vNormal;
varying vec3 vView;
varying float vDisp;
${simplex3}

float field(vec3 p){
  float slow = snoise(p * 1.1 + vec3(uTime * 0.18));
  float fast = snoise(p * 3.2 - vec3(uTime * 0.6)) * 0.35;
  return slow * (0.16 + uLevel * 0.42) + fast * (0.05 + uLevel * 0.25);
}

void main(){
  vec3 p = position;
  float d = field(normalize(p));
  vec3 displaced = p + normal * d;

  // Approximate the displaced normal from two neighbouring samples.
  vec3 t = normalize(cross(normal, vec3(0.0, 1.0, 0.0001)));
  vec3 b = normalize(cross(normal, t));
  float e = 0.02;
  vec3 pt = normalize(p + t * e); vec3 pb = normalize(p + b * e);
  vec3 dt = pt + pt * field(pt) - displaced;
  vec3 db = pb + pb * field(pb) - displaced;
  vec3 n = normalize(cross(dt, db));
  if (dot(n, normal) < 0.0) n = -n;

  vDisp = d;
  vec4 mv = modelViewMatrix * vec4(displaced, 1.0);
  vView = normalize(-mv.xyz);
  vNormal = normalize(normalMatrix * n);
  gl_Position = projectionMatrix * mv;
}
`;

export const orbFragment = /* glsl */ `
uniform float uTime;
uniform float uLevel;
uniform float uTint;
varying vec3 vNormal;
varying vec3 vView;
varying float vDisp;

vec3 spectral(float t){
  vec3 cyan = vec3(0.40, 0.91, 0.98);
  vec3 violet = vec3(0.56, 0.42, 0.98);
  vec3 pink = vec3(0.94, 0.55, 0.96);
  return t < 0.5 ? mix(cyan, violet, t * 2.0) : mix(violet, pink, (t - 0.5) * 2.0);
}

void main(){
  float fres = pow(1.0 - max(dot(vNormal, vView), 0.0), 2.4);
  vec3 light = normalize(vec3(-0.4, 0.8, 0.6));
  float diff = max(dot(vNormal, light), 0.0);
  float bands = 0.5 + 0.5 * sin(vDisp * 14.0 + uTime * 0.8 + vNormal.y * 3.0);
  float hue = fract(0.15 + fres * 0.6 + vDisp * 1.6 + uTint * 0.35 + bands * 0.12);
  vec3 col = spectral(hue);
  vec3 base = vec3(0.02, 0.025, 0.05) + col * (0.08 + diff * 0.22);
  vec3 rim = col * fres * (1.4 + uLevel * 1.6);
  vec3 c = base + rim + col * smoothstep(0.15, 0.6, vDisp) * (0.35 + uLevel * 0.6);
  gl_FragColor = vec4(c, 1.0);
}
`;

export const particlesVertex = /* glsl */ `
uniform float uTime;
uniform float uBands[8];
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
  float ring = (1.7 + aBand * 0.28) * uSpread;
  float r = ring + energy * (0.55 + aBand * 0.05) * sin(aAngle * (3.0 + aBand) + uTime * (0.6 + aBand * 0.1)) + aJitter * 0.08;
  float a = aAngle + uTime * (0.03 + aBand * 0.006) * (mod(aBand, 2.0) * 2.0 - 1.0);
  vec3 p = vec3(cos(a) * r, sin(a) * r * 0.32, sin(a) * r);
  // Tilt each band slightly so the rings read as a 3D spectrum.
  float tilt = (aBand - 3.5) * 0.09;
  p.yz = mat2(cos(tilt), -sin(tilt), sin(tilt), cos(tilt)) * p.yz;
  p.y += aJitter * 0.05 + energy * 0.15 * sin(aAngle * 7.0 + uTime);

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uPixel * (1.4 + energy * 2.2) * (6.0 / -mv.z);
  vBand = aBand / 7.0;
  vAlpha = 0.35 + energy * 0.9;
}
`;

export const particlesFragment = /* glsl */ `
varying float vBand;
varying float vAlpha;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  vec3 cyan = vec3(0.40, 0.91, 0.98);
  vec3 violet = vec3(0.65, 0.55, 0.98);
  vec3 pink = vec3(0.94, 0.67, 0.99);
  vec3 c = vBand < 0.5 ? mix(cyan, violet, vBand * 2.0) : mix(violet, pink, (vBand - 0.5) * 2.0);
  gl_FragColor = vec4(c, a * vAlpha);
}
`;
