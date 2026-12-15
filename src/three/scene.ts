import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { chaos, planet, torusKnot, database, cubes, helix, galaxy } from './shapes';

const vertex = /* glsl */ `
  uniform float uProgress;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec3 uMouse;
  uniform float uMouseStrength;
  uniform vec3 uColorA;
  uniform vec3 uColorB;

  attribute vec3 s1;
  attribute vec3 s2;
  attribute vec3 s3;
  attribute vec3 s4;
  attribute vec3 s5;
  attribute vec3 s6;
  attribute vec4 aRand;

  varying vec3 vColor;
  varying float vAlpha;

  #define PI 3.141592653589793

  vec3 shapeAt(float i) {
    if (i < 0.5) return position;
    if (i < 1.5) return s1;
    if (i < 2.5) return s2;
    if (i < 3.5) return s3;
    if (i < 4.5) return s4;
    if (i < 5.5) return s5;
    return s6;
  }

  // bruit pseudo-curl peu coûteux
  vec3 swirl(vec3 p, float t) {
    return vec3(
      sin(p.y * 1.7 + t) + cos(p.z * 1.3 - t * 0.7),
      sin(p.z * 1.5 - t * 0.8) + cos(p.x * 1.9 + t),
      sin(p.x * 1.4 + t * 0.6) + cos(p.y * 1.2 - t)
    );
  }

  void main() {
    float i0 = floor(uProgress);
    float f = uProgress - i0;
    float delay = aRand.x * 0.45;
    float t = smoothstep(delay, delay + 0.55, f);
    t = t * t * (3.0 - 2.0 * t);

    vec3 a = shapeAt(i0);
    vec3 b = shapeAt(min(i0 + 1.0, 6.0));
    vec3 p = mix(a, b, t);

    // explosion / reconstruction pendant la transition
    float burst = sin(t * PI);
    vec3 dir = normalize(aRand.yzw * 2.0 - 1.0 + 0.0001);
    p += dir * burst * (0.9 + aRand.x * 2.4);
    p += swirl(p * 0.6, uTime * 0.6 + aRand.x * 6.0) * burst * 0.55;

    // respiration
    p += dir * 0.035 * sin(uTime * 1.6 + aRand.x * 30.0);

    vec4 world = modelMatrix * vec4(p, 1.0);

    // répulsion souris
    vec3 d = world.xyz - uMouse;
    float dist = length(d.xy);
    float force = smoothstep(1.6, 0.0, dist) * uMouseStrength;
    world.xyz += normalize(d + vec3(0.0, 0.0, 0.001)) * force * 0.9;

    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;

    float size = uSize * (0.35 + aRand.y * 0.9) * (1.0 + burst * 0.6);
    gl_PointSize = size * uPixelRatio * (1.0 / -mv.z);

    float h = clamp(p.y * 0.18 + 0.5 + (aRand.z - 0.5) * 0.5, 0.0, 1.0);
    vColor = mix(uColorA, uColorB, h);
    vColor = mix(vColor, vec3(1.0), burst * 0.25 + force * 0.4 + step(0.985, aRand.w) * 0.6);
    vAlpha = 0.55 + aRand.y * 0.45;
  }
`;

const fragment = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = pow(1.0 - d * 2.0, 1.8);
    gl_FragColor = vec4(vColor, a * vAlpha * uOpacity * 0.5);
  }
`;

export type SceneState = {
  shape: number;
  x: number;
  y: number;
  scale: number;
  colorA: string;
  colorB: string;
  opacity: number;
};

export class ParticleScene {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera: THREE.PerspectiveCamera;
  composer: EffectComposer;
  bloom: UnrealBloomPass;
  points: THREE.Points;
  dust: THREE.Points;
  group = new THREE.Group();
  material: THREE.ShaderMaterial;
  mouse = new THREE.Vector2(0, 0);
  mouseSmooth = new THREE.Vector2(0, 0);
  mouseWorld = new THREE.Vector3(99, 99, 0);
  raycaster = new THREE.Raycaster();
  plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  last = performance.now();
  elapsed = 0;
  scrollVelocity = 0;
  extraRotation = 0;

  constructor(canvas: HTMLCanvasElement) {
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 9000 : 18000;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setClearColor(0x000000, 0);

    this.camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
    this.camera.position.set(0, 0, 11);

    // --- particules principales ---
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(chaos(count), 3));
    geo.setAttribute('s1', new THREE.BufferAttribute(planet(count), 3));
    geo.setAttribute('s2', new THREE.BufferAttribute(torusKnot(count), 3));
    geo.setAttribute('s3', new THREE.BufferAttribute(database(count), 3));
    geo.setAttribute('s4', new THREE.BufferAttribute(cubes(count), 3));
    geo.setAttribute('s5', new THREE.BufferAttribute(helix(count), 3));
    geo.setAttribute('s6', new THREE.BufferAttribute(galaxy(count), 3));
    const r = new Float32Array(count * 4);
    for (let i = 0; i < r.length; i++) r[i] = Math.random();
    geo.setAttribute('aRand', new THREE.BufferAttribute(r, 4));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20);

    this.material = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
        uSize: { value: isMobile ? 58 : 66 },
        uPixelRatio: { value: this.renderer.getPixelRatio() },
        uMouse: { value: this.mouseWorld },
        uMouseStrength: { value: 1 },
        uColorA: { value: new THREE.Color('#ff6a2b') },
        uColorB: { value: new THREE.Color('#ffc08a') },
        uOpacity: { value: 1 },
      },
    });

    this.points = new THREE.Points(geo, this.material);
    this.group.add(this.points);
    this.scene.add(this.group);

    // --- poussière d'arrière-plan ---
    const dustCount = isMobile ? 600 : 1400;
    const dGeo = new THREE.BufferGeometry();
    const dPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dPos[i * 3] = (Math.random() - 0.5) * 34;
      dPos[i * 3 + 1] = (Math.random() - 0.5) * 22;
      dPos[i * 3 + 2] = (Math.random() - 0.5) * 18 - 4;
    }
    dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
    this.dust = new THREE.Points(
      dGeo,
      new THREE.PointsMaterial({ size: 0.035, color: 0x8a8f9c, transparent: true, opacity: 0.5, depthWrite: false })
    );
    this.scene.add(this.dust);

    // --- post-processing ---
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.32, 0.5, 0.3);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());

    window.addEventListener('resize', () => this.resize());
    window.addEventListener('pointermove', (e) => {
      this.mouse.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
    });
    document.addEventListener('pointerleave', () => this.mouse.set(9, 9));

    this.renderer.setAnimationLoop(() => this.tick());
  }

  get uniforms() {
    return this.material.uniforms;
  }


  resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.composer.setSize(w, h);
    this.bloom.setSize(w, h);
  }

  tick() {
    const now = performance.now();
    const dt = Math.min((now - this.last) / 1000, 0.05);
    this.last = now;
    this.elapsed += dt;
    const t = this.elapsed;
    this.uniforms.uTime.value = t;

    this.mouseSmooth.lerp(this.mouse, 0.08);
    this.raycaster.setFromCamera(this.mouseSmooth, this.camera);
    this.raycaster.ray.intersectPlane(this.plane, this.mouseWorld);

    this.extraRotation += dt * (0.12 + Math.min(Math.abs(this.scrollVelocity) * 0.002, 1.2));
    this.scrollVelocity *= 0.92;

    this.points.rotation.y = this.extraRotation;
    this.group.rotation.x += (this.mouseSmooth.y * 0.25 - this.group.rotation.x) * 0.05;
    this.group.rotation.z += (-this.mouseSmooth.x * 0.12 - this.group.rotation.z) * 0.05;

    this.dust.rotation.y = t * 0.01;
    this.dust.position.y = Math.sin(t * 0.2) * 0.2;

    this.camera.position.x += (this.mouseSmooth.x * 0.4 - this.camera.position.x) * 0.04;
    this.camera.position.y += (this.mouseSmooth.y * 0.3 - this.camera.position.y) * 0.04;
    this.camera.lookAt(0, 0, 0);

    this.composer.render();
  }
}
