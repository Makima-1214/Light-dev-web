"use client"

import { shaderMaterial } from "@react-three/drei"
import { extend } from "@react-three/fiber"
import * as THREE from "three"

const ParticleShaderMaterial = shaderMaterial(
  {
    uTime: 0,
    uMouse: new THREE.Vector2(0, 0),
    uResolution: new THREE.Vector2(1, 1),
    uNoiseScale: 1.5,
    uNoiseSpeed: 0.3,
    uPointSize: 3.0,
    uColor1: new THREE.Color(0.9, 0.9, 0.95),
    uColor2: new THREE.Color(0.4, 0.4, 0.5),
  },
  // Vertex Shader
  `
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uNoiseScale;
    uniform float uNoiseSpeed;
    uniform float uPointSize;
    
    attribute float aRandom;
    attribute float aPhase;
    
    varying float vAlpha;
    varying float vDepth;
    varying vec3 vPosition;
    
    // Simplex noise functions
    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
    vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
    
    float snoise(vec3 v) {
      const vec2 C = vec2(1.0/6.0, 1.0/3.0);
      const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
      
      vec3 i = floor(v + dot(v, C.yyy));
      vec3 x0 = v - i + dot(i, C.xxx);
      
      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min(g.xyz, l.zxy);
      vec3 i2 = max(g.xyz, l.zxy);
      
      vec3 x1 = x0 - i1 + C.xxx;
      vec3 x2 = x0 - i2 + C.yyy;
      vec3 x3 = x0 - D.yyy;
      
      i = mod289(i);
      vec4 p = permute(permute(permute(
        i.z + vec4(0.0, i1.z, i2.z, 1.0))
        + i.y + vec4(0.0, i1.y, i2.y, 1.0))
        + i.x + vec4(0.0, i1.x, i2.x, 1.0));
      
      float n_ = 0.142857142857;
      vec3 ns = n_ * D.wyz - D.xzx;
      
      vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
      
      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_);
      
      vec4 x = x_ *ns.x + ns.yyyy;
      vec4 y = y_ *ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);
      
      vec4 b0 = vec4(x.xy, y.xy);
      vec4 b1 = vec4(x.zw, y.zw);
      
      vec4 s0 = floor(b0)*2.0 + 1.0;
      vec4 s1 = floor(b1)*2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));
      
      vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
      vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
      
      vec3 p0 = vec3(a0.xy,h.x);
      vec3 p1 = vec3(a0.zw,h.y);
      vec3 p2 = vec3(a1.xy,h.z);
      vec3 p3 = vec3(a1.zw,h.w);
      
      vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
      p0 *= norm.x;
      p1 *= norm.y;
      p2 *= norm.z;
      p3 *= norm.w;
      
      vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
      m = m * m;
      return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
    }
    
    float fbm(vec3 p) {
      float value = 0.0;
      float amplitude = 0.5;
      float frequency = 1.0;
      
      for (int i = 0; i < 2; i++) {
        value += amplitude * snoise(p * frequency);
        amplitude *= 0.5;
        frequency *= 2.0;
      }
      
      return value;
    }
    
    void main() {
      vec3 pos = position;
      
      float time = uTime * uNoiseSpeed;
      float phase = aPhase * 6.28318;
      
      // Create flowing organic movement
      float noiseX = fbm(vec3(pos.x * uNoiseScale + time, pos.y * uNoiseScale, pos.z * uNoiseScale + phase));
      float noiseY = fbm(vec3(pos.x * uNoiseScale, pos.y * uNoiseScale + time * 0.7, pos.z * uNoiseScale + phase));
      float noiseZ = fbm(vec3(pos.x * uNoiseScale + phase, pos.y * uNoiseScale, pos.z * uNoiseScale + time * 0.5));
      
      pos.x += noiseX * 0.8 * (1.0 + aRandom * 0.5);
      pos.y += noiseY * 0.8 * (1.0 + aRandom * 0.5);
      pos.z += noiseZ * 0.8 * (1.0 + aRandom * 0.5);
      
      // Mouse interaction
      float mouseInfluence = 1.0 - smoothstep(0.0, 2.0, length(pos.xy - uMouse * 3.0));
      pos.z += mouseInfluence * 0.5;
      pos.xy += normalize(pos.xy - uMouse * 3.0 + 0.001) * mouseInfluence * 0.3;
      
      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      
      vDepth = -mvPosition.z;
      vAlpha = smoothstep(20.0, 2.0, vDepth) * (0.4 + aRandom * 0.6);
      vPosition = pos;
      
      gl_Position = projectionMatrix * mvPosition;
      gl_PointSize = uPointSize * (300.0 / -mvPosition.z) * (0.5 + aRandom * 0.5);
    }
  `,
  // Fragment Shader
  `
    uniform vec3 uColor1;
    uniform vec3 uColor2;
    
    varying float vAlpha;
    varying float vDepth;
    varying vec3 vPosition;
    
    void main() {
      // Circular point with soft edges
      vec2 center = gl_PointCoord - vec2(0.5);
      float dist = length(center);
      float alpha = 1.0 - smoothstep(0.3, 0.5, dist);
      
      // Color gradient based on position
      float colorMix = smoothstep(-2.0, 2.0, vPosition.y);
      vec3 color = mix(uColor2, uColor1, colorMix);
      
      // Add subtle glow
      float glow = exp(-dist * 3.0) * 0.5;
      color += glow;
      
      gl_FragColor = vec4(color, alpha * vAlpha);
    }
  `
)

extend({ ParticleShaderMaterial })

declare global {
  namespace JSX {
    interface IntrinsicElements {
      particleShaderMaterial: React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          uTime?: number
          uMouse?: THREE.Vector2
          uResolution?: THREE.Vector2
          uNoiseScale?: number
          uNoiseSpeed?: number
          uPointSize?: number
          uColor1?: THREE.Color
          uColor2?: THREE.Color
          transparent?: boolean
          depthWrite?: boolean
          blending?: THREE.Blending
        },
        HTMLElement
      >
    }
  }
}

export { ParticleShaderMaterial }
