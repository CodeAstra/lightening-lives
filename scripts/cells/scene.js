// Draws one red blood cell, or one sickled cell, on a clear ground: the home opening's artwork
// (scripts/cell-stills.mjs). The round cell is the measured shape of a red cell at rest (Evans and
// Fung, 1972), a little thicker so that its hollow reads at a distance.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function surface(point, across, around) {
  const position = [];
  const index = [];
  for (let i = 0; i <= across; i += 1) for (let j = 0; j <= around; j += 1) position.push(...point(i / across, j / around));
  for (let i = 0; i < across; i += 1) for (let j = 0; j < around; j += 1) {
    const a = i * (around + 1) + j;
    const b = a + around + 1;
    index.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  // The seam's two rows of vertices share a normal.
  const n = g.attributes.normal;
  for (let i = 0; i <= across; i += 1) {
    const a = i * (around + 1);
    const b = a + around;
    const v = new THREE.Vector3().fromBufferAttribute(n, a).add(new THREE.Vector3().fromBufferAttribute(n, b)).normalize();
    n.setXYZ(a, v.x, v.y, v.z);
    n.setXYZ(b, v.x, v.y, v.z);
  }
  return g;
}

// Slow unevenness, so that no two cells are the same machine-made disc.
const wobble = (x, y, z, seed) => Math.sin(x * 2.1 + seed) * Math.cos(y * 2.6 + seed * 1.7) * 0.5 + Math.sin(z * 3.1 + x * 1.3 + seed * 2.3) * 0.5;

const round = (seed) => surface((s, t) => {
  const p = s * Math.PI;
  const a = t * Math.PI * 2;
  const r = Math.sin(p);
  const z = 0.62 * Math.cos(p) * (0.207 + 2.003 * r ** 2 - 1.123 * r ** 4);
  const x = r * Math.cos(a);
  const y = r * Math.sin(a);
  const k = 1 + 0.022 * wobble(x, y, z, seed);
  return [x * k, y * k, z + 0.03 * r * Math.sin(a * 2 + seed)];
}, 220, 320);

const sickle = () => surface((s, t) => {
  const u = s * 2 - 1;
  const a = -t * Math.PI * 2;
  const bend = u * 1.32;
  const radius = 0.98;
  const taper = (1 - Math.abs(u) ** 2.1) ** 0.72;
  const wide = 0.37 * taper * (1 + 0.05 * Math.sin(u * 5));
  const thick = 0.24 * taper;
  const out = radius + wide * Math.cos(a);
  return [out * Math.cos(bend) - 0.72, out * Math.sin(bend), thick * Math.sin(a) + 0.07 * u * u];
}, 320, 200);

window.drawCell = ({ kind, tilt, seed = 1, size = 1600 }) => {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setSize(size, size, false);
  renderer.setClearColor(0, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.06).texture;
  scene.environmentIntensity = 0.38;
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 50);
  camera.position.z = 5.5;
  const light = (colour, power, x, y, z) => { const l = new THREE.DirectionalLight(colour, power); l.position.set(x, y, z); scene.add(l); };
  light('#fff4ec', 2.6, -2.5, 3.6, 4);
  light('#9bdcff', 2.2, 4, -1.5, 1.2); // the page's own sky blue, from below and the right
  light('#ffd9d0', 1.0, -3, -2, -2);
  const material = new THREE.MeshPhysicalMaterial({ color: '#a80d0c', roughness: 0.5, clearcoat: 0.3, clearcoatRoughness: 0.3, sheen: 0.25, sheenRoughness: 0.6, sheenColor: new THREE.Color('#ff6a55') });
  // Light through the thin rim, and a fine grain like a membrane's.
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec3 vAt;
float h(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f);
  return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
float grain(vec3 p){ return n3(p*5.)*.7 + n3(p*13.)*.3; }`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{ float e = .02; float g0 = grain(vAt); vec3 g = vec3(grain(vAt+vec3(e,0,0))-g0, grain(vAt+vec3(0,e,0))-g0, grain(vAt+vec3(0,0,e))-g0) / e;
  normal = normalize(normal - .02 * (normalMatrix_ * g)); }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{ float rim = pow(1. - clamp(dot(normalize(normal), normalize(vViewPosition)), 0., 1.), 2.4); totalEmissiveRadiance += vec3(.9,.13,.09) * rim * .4; }`)
      .replace('void main() {', 'uniform mat3 normalMatrix_;\nvoid main() {');
    shader.uniforms.normalMatrix_ = { value: mesh.normalMatrix };
  };
  const mesh = new THREE.Mesh(kind === 'sickle' ? sickle() : round(seed), material);
  mesh.rotation.set(...tilt);
  scene.add(mesh);
  renderer.render(scene, camera);
  return renderer.domElement.toDataURL('image/png');
};
