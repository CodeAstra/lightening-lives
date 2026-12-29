// The drawings on Solutions that stand where a kit's box would (kit-set.njk, `drawing`), for a test that has no box yet: a bundle of
// muscle for limb-girdle muscular dystrophy, a drop of blood with a strand of DNA for the coagulation panel, and a capsule opened
// on a strand of DNA for pharmacogenomics. (29 December 2026, the user: "The empty circle in Limb-girdle etc looks odd".)
// Made of the home page's slides' own materials, under the same sun; only ever pictures, so none of this is sent to a reader.
// scripts/paper-stills.mjs draws them (npm run paper -- drawings).
import {
  BufferGeometry, CatmullRomCurve3, Color, DoubleSide, Float32BufferAttribute, LatheGeometry, NoToneMapping, SRGBColorSpace, SphereGeometry, TubeGeometry, Vector2, Vector3, VSMShadowMap, WebGLRenderer,
} from 'three';
import { kit } from '../../src/js/site/hero-objects.js';
import { MAKE, STEPS, studio } from '../../src/js/site/step-objects.js';

const TAU = Math.PI * 2;
const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

// A short length of DNA standing on y, as on the home page's opening slide: two strands with a wide groove and a narrow one between
// them, ten and a half pairs to a turn, each pair two bases.
function helix({ mesh, group, mat, box }, H, W) {
  const PITCH = W * 2 * 1.7; const GROOVE = Math.PI * 0.76; const angle = (y) => -(y / PITCH) * TAU + 0.5; const on = (y, side) => new Vector3(Math.cos(angle(y) + side * GROOVE) * W, y, Math.sin(angle(y) + side * GROOVE) * W); const K = W / 0.4;
  const strands = [0, 1].map((side) => mesh(new TubeGeometry(new CatmullRomCurve3(Array.from({ length: 80 }, (_, i) => on(-H / 2 + (i / 79) * H, side))), 240, 0.075 * K, 16), mat(side ? 'white' : 'blue', { bumpScale: 0, roughness: 0.5, ...(side ? { color: new Color(0xf8ead8) } : {}) })));
  const ends = [0, 1].flatMap((side) => [-H / 2, H / 2].map((y) => mesh(new SphereGeometry(0.075 * K, 16, 12), mat(side ? 'white' : 'blue', { bumpScale: 0, roughness: 0.5, ...(side ? { color: new Color(0xf8ead8) } : {}) }), on(y, side).toArray())));
  const LETTERS = [0xffcf7d, 0xe58a4e, 0x6fb9af, 0x7aa9e0]; const ORDER = [0, 2, 1, 3, 2, 0, 3, 1]; const pairs = []; const COUNT = Math.round((H / PITCH) * 10.5);
  for (let i = 0; i < COUNT; i += 1) {
    const y = -H / 2 + 0.06 + ((H - 0.12) * i) / (COUNT - 1); const a = on(y, 0); const b = on(y, 1); const way = b.clone().sub(a); const long = way.length(); way.normalize(); const l = ORDER[i % 8]; const meet = long * (l % 2 ? 0.43 : 0.57);
    [[0, meet - 0.016, l], [meet + 0.016, long, 3 - l]].forEach(([from, to, letter]) => { const p = a.clone().addScaledVector(way, (from + to) / 2); pairs.push(mesh(box(to - from, 0.085 * K, 0.2 * K, 0.03 * K), mat('white', { color: new Color(LETTERS[letter]), bumpScale: 0, roughness: 0.55 }), p.toArray(), [0, Math.atan2(-way.z, way.x), 0])); });
  }
  return group(...strands, ...ends, ...pairs);
}

const DRAW = {
  // Skeletal muscle as an anatomy book draws it: a long muscle drawn in to its tendon and cut across, the bundles inside it seen
  // at the cut, one of them drawn out, and out of that a single fibre.
  muscle({ mesh, group, mat }) {
    const FROM = -3.1; const FLESH = new Color(0xe58c75); const SINEW = new Color(0xfaeadb); const PITH = new Color(0xfbdccd); const c = new Color();
    // A round body along x whose width changes along it, grooved lengthwise as muscle is; colour(s) from its narrow end.
    const body = (from, to, width, grooves, deep, colour) => {
      const N = 170; const V = 180; const at = []; const tint = []; const f = [];
      for (let i = 0; i <= N; i += 1) { const s = i / N; const w = width(s); const last = Math.min(1, (N - i) / 5); const edge = 1 - 0.05 * (1 - Math.sqrt(1 - (1 - last) ** 2));
        for (let j = 0; j <= V; j += 1) { const a = (j / V) * TAU; const g = Math.abs(Math.sin((a * grooves) / 2 + 0.12 * Math.sin(s * 7))) ** 0.55; const r = w * edge * (1 - deep * (1 - g)); at.push(from + s * (to - from), Math.cos(a) * r, Math.sin(a) * r); colour(s, g, c); tint.push(c.r, c.g, c.b); } }
      for (let i = 0; i < N; i += 1) for (let j = 0; j < V; j += 1) { const q = i * (V + 1) + j; f.push(q, q + V + 1, q + 1, q + 1, q + V + 1, q + V + 2); }
      const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(at, 3)); g.setAttribute('color', new Float32BufferAttribute(tint, 3)); g.setIndex(f); g.computeVertexNormals();
      const m = mesh(g, mat('white', { color: new Color(0xffffff), vertexColors: true, bumpScale: 0, side: DoubleSide, roughness: 0.6 })); m.receiveShadow = false; return m; // its grooves are too fine for the shadow's own pixels
    };
    const cut = (x, y, z, r, color, up) => mesh(new LatheGeometry(Array.from({ length: 16 }, (_, i) => new Vector2((i / 15) * r, up * Math.sqrt(Math.max(0, 1 - (i / 15) ** 4)))), 48), mat('white', { color: new Color(color), bumpScale: 0, side: DoubleSide, roughness: 0.62 }), [x, y, z], [0, 0, -Math.PI / 2]);
    const TO = 0.95; const R = 0.98;
    const whole = body(FROM, TO, (s) => R * (0.13 + 0.87 * smooth(0.05, 0.72, s)) * (1 - 0.03 * smooth(0.8, 1, s)), 26, 0.045, (s, g, k) => k.copy(SINEW).lerp(FLESH, smooth(0.14, 0.42, s)).multiplyScalar(0.9 + 0.1 * g));
    const parts = [whole, cut(TO - 0.012, 0, 0, R * 0.955, PITH, 0.02)];
    // The bundles at the cut: one in the middle, six round it, twelve round those.
    const seats = [[0, 0]]; for (const [many, r, turn] of [[6, 0.375, 0.26], [12, 0.735, 0]]) for (let i = 0; i < many; i += 1) seats.push([r * Math.cos((i / many) * TAU + turn), r * Math.sin((i / many) * TAU + turn)]);
    const OUT = 2; // the one drawn out
    seats.forEach(([y, z], k) => { if (k !== OUT) parts.push(cut(TO, y, z, 0.166, k % 3 ? 0xe58c75 : 0xe99a84, 0.055)); });
    const [y, z] = seats[OUT]; const far = TO + 0.95;
    parts.push(group(body(TO - 0.1, far, () => 0.172, 9, 0.09, (s, g, k) => k.copy(FLESH).multiplyScalar(0.92 + 0.08 * g))).translateY(y).translateZ(z), cut(far - 0.004, y, z, 0.163, PITH, 0.012));
    for (let i = 0; i < 7; i += 1) { const a = (i / 6) * TAU; const d = i === 6 ? 0 : 0.103; if (i !== 6) parts.push(cut(far + 0.004, y + Math.cos(a) * d, z + Math.sin(a) * d, 0.044, 0xe07d65, 0.022)); }
    parts.push(group(body(far - 0.05, far + 0.62, () => 0.05, 1, 0, (s, g, k) => k.copy(FLESH).multiplyScalar(0.9 + 0.1 * Math.sin(s * 70)))).translateY(y).translateZ(z), cut(far + 0.62, y, z, 0.048, 0xf2b09c, 0.02));
    const node = group(...parts); node.position.set(0.14, 0.12, 0.2); node.rotation.set(0.06, -0.62, 0.2, 'ZYX'); node.scale.setScalar(0.96);
    return node;
  },

  // The blood disorders (the home page's sheet of tests): round red cells and a sickled one, as on its opening slide.
  cells({ mesh, group, mat }) {
    const soft = (c) => mat('red', { color: new Color(c), bumpScale: 0, roughness: 0.6 });
    const disc = new LatheGeometry(Array.from({ length: 65 }, (_, i) => { const e = -Math.PI / 2 + (i / 64) * Math.PI; const x = Math.max(Math.cos(e), 0); return new Vector2(x, Math.sign(Math.sin(e)) * Math.sqrt(Math.max(1 - x * x, 0)) * (0.1 + 1.0 * x * x - 0.56 * x ** 4) * 0.86); }), 96);
    const round = [[-1.5, 0.12, 0.1, 1.08, 1.02, 0.5, 0xe07f68], [-0.12, 1.02, -0.1, 0.62, 1.3, -0.35, 0xe58f78], [0.3, -0.98, 0.25, 0.76, 1.0, -0.5, 0xe58f78]].map(([x, y, z, r, lean, turn, c]) => { const m = mesh(disc, soft(c), [x, y, z], [lean, 0, turn]); m.scale.setScalar(r); return m; });
    // The sickled one: a crescent, thick along its spine and drawn out to a point at each end.
    const U = 96; const V = 32; const at = []; const f = [];
    for (let u = 0; u <= U; u += 1) { const s = (u / U) * 2 - 1; const a = s * 1.14; const w = 0.335 * Math.max(1 - s * s, 0) ** 0.88 + 0.014;
      for (let v = 0; v <= V; v += 1) { const b = (v / V) * TAU; const r = 1.1 + Math.cos(b) * w * (Math.cos(b) < 0 ? 0.82 : 1); const dent = 1 - 0.6 * Math.exp(-((Math.cos(b) / 0.45) ** 2)) * (1 - s * s); at.push(Math.cos(a) * r - 1.1, Math.sin(a) * r, Math.sin(b) * w * 0.72 * dent); } }
    for (let u = 0; u < U; u += 1) for (let v = 0; v < V; v += 1) { const i = u * (V + 1) + v; f.push(i, i + V + 1, i + 1, i + 1, i + V + 1, i + V + 2); }
    const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(at, 3)); g.setIndex(f); g.computeVertexNormals();
    const sickle = mesh(g, mat('red', { side: DoubleSide, roughness: 0.5, bumpScale: 0 }), [1.75, 0.3, 0.5], [0.34, -0.42, -0.34]); sickle.scale.setScalar(1.12);
    const node = group(...round, sickle); node.position.set(-0.1, 0.26, 0); node.scale.setScalar(0.9); return node;
  },

  // Blood, and the gene that decides whether it clots: a drop with a short helix across it.
  drop({ mesh, group, mat, box }) {
    const line = Array.from({ length: 120 }, (_, i) => { const t = (i / 119) * Math.PI; return new Vector2(Math.max(0, 1.3 * Math.sin(t) * Math.sin(t / 2) ** 1.55), 1.42 * Math.cos(t) - 0.05 * Math.exp(-((t / 0.12) ** 2))); }).reverse();
    const blood = mesh(new LatheGeometry(line, 128), mat('red', { color: new Color(0xd9654e), bumpScale: 0, roughness: 0.6 }), [0, 0.02, 0]); blood.rotation.z = -0.1; blood.scale.z = 0.5;
    const strand = helix({ mesh, group, mat, box }, 3.3, 0.34); strand.position.set(0.02, -0.4, 0.92); strand.rotation.set(0.22, 0, -1.2);
    const node = group(blood, strand); node.position.set(-0.06, 0.16, 0); node.scale.setScalar(1.04);
    return node;
  },

  // A medicine, and the gene that decides how it works: a capsule drawn apart, a short helix between its halves.
  capsule({ mesh, group, mat, box }) {
    const R = 0.66; const WALL = 0.055; const LONG = 0.62;
    const half = (r) => { const line = []; const arc = (rad, from, to, up) => { for (let i = 0; i <= 28; i += 1) { const a = from + (i / 28) * (to - from); line.push(new Vector2(Math.max(0, Math.cos(a) * rad), Math.sin(a) * rad + up)); } }; arc(r, -Math.PI / 2, 0, 0); line.push(new Vector2(r, LONG - 0.02), new Vector2(r - 0.012, LONG), new Vector2(r - WALL + 0.012, LONG), new Vector2(r - WALL, LONG - 0.02)); arc(r - WALL, 0, -Math.PI / 2, 0); return new LatheGeometry(line, 96); };
    const low = mesh(half(R), mat('blue', { side: DoubleSide, bumpScale: 0, roughness: 0.6 }), [0, -1.24, 0]);
    const high = mesh(half(R), mat('butter', { color: new Color(0xffe0ac), side: DoubleSide, bumpScale: 0, roughness: 0.6 }), [0, 1.24, 0], [Math.PI, 0, 0]);
    const strand = helix({ mesh, group, mat, box }, 2.2, 0.4);
    const node = group(low, high, strand); node.position.set(-0.05, 0.12, 0.1); node.rotation.set(0.3, 0, -1.08); node.scale.setScalar(1.08);
    return node;
  },

  // The five steps of Technology's method (technology.njk): spot, punch, mix, amplify, separate. They are made in
  // src/js/site/step-objects.js, which the page draws from too when it sets them moving (steps.js); here each is as it was built.
  ...Object.fromEntries(STEPS.map((name) => [name, (k) => MAKE[name](k).node])),
};

export const NAMES = Object.keys(DRAW);

// Draws one, three wide by two high as a box's picture is, over its own soft shadow on nothing (the table is step-objects.js's).
export function draw(name, width) {
  const height = Math.round((width * 2) / 3);
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); renderer.setPixelRatio(1); renderer.setSize(width, height, false);
  renderer.outputColorSpace = SRGBColorSpace; renderer.toneMapping = NoToneMapping; renderer.setClearColor(0, 0); renderer.shadowMap.enabled = true; renderer.shadowMap.type = VSMShadowMap;
  const { scene, camera } = studio();
  scene.add(DRAW[name](kit())); renderer.render(scene, camera);
  return renderer.domElement.toDataURL('image/png');
}
