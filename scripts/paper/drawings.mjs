// The drawings on Solutions that stand where a kit's box would (kit-set.njk, `drawing`), for a test that has no box yet: a bundle of
// muscle for limb-girdle muscular dystrophy, a drop of blood with a strand of DNA for the coagulation panel, and a capsule opened
// on a strand of DNA for pharmacogenomics. (29 December 2026, the user: "The empty circle in Limb-girdle etc looks odd".)
// Made of the home page's slides' own materials, under the same sun; only ever pictures, so none of this is sent to a reader.
// scripts/paper-stills.mjs draws them (npm run paper -- drawings).
import {
  BoxGeometry, BufferGeometry, CatmullRomCurve3, Color, CylinderGeometry, DirectionalLight, DoubleSide, Float32BufferAttribute, HemisphereLight, LatheGeometry, Mesh,
  NoToneMapping, PerspectiveCamera, PlaneGeometry, SRGBColorSpace, Scene, ShadowMaterial, SphereGeometry, TubeGeometry, Vector2, Vector3, VSMShadowMap, WebGLRenderer,
} from 'three';
import { kit } from '../../src/js/site/hero-objects.js';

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

// ---- The five steps of the method on Technology (technology.njk, "The five-step method") ------------------------------
// The home page's own sample card, PCR tube and PCR machine (hero-objects.js: sample, tube, cycler), drawn again here because that
// file gives only its materials, and beside them what the method needs and the slides do not: a hand punch, the two reagents and a
// pipette, and a gel in its tank.
const INKS = { vial: 0xe4edf8, yellow: 0xf7c95c, tank: 0xb9ddd7, gel: 0xd3e5f8, steel: 0xc9d2e0, skin: 0xf0c3a2 };
// The PCR tube, standing on y, its lid open on its hinge; what is in it reaches to 'fill' of its height (0 for none).
function pcrTube({ mesh, group, turned, mat }, fill = 1, liquid = 'orange') {
  const glass = mat('grey', { color: new Color(0xd6e8fb), emissive: new Color(0x8fb8e6), emissiveIntensity: 0.32, transparent: true, opacity: 0.44, side: DoubleSide, depthWrite: false, roughness: 0.12, bumpScale: 0 });
  const wall = mesh(turned([[0, -2.12], [0.2, -2.1, 0.12], [0.34, -1.9, 0.12], [0.8, -0.1, 0.3], [0.84, 1.62, 0.05]], 80), glass); wall.renderOrder = 2; wall.receiveShadow = false;
  const lip = mesh(turned([[0.82, 1.5], [1.06, 1.5, 0.05], [1.06, 1.74, 0.05], [0.82, 1.74, 0.04], [0.82, 1.5]], 80), 'blue');
  const lid = group(mesh(turned([[0, -0.1], [1.02, -0.1, 0.06], [1.02, 0.12, 0.08], [0, 0.12]], 64), 'blue'), mesh(turned([[0.62, -0.42], [0.76, -0.42, 0.05], [0.78, -0.1], [0.6, -0.1], [0.62, -0.42]], 64), 'deep'));
  lid.position.set(1.16, 0.06, 0); const hinge = group(lid, mesh(new BoxGeometry(0.36, 0.09, 0.34), 'blue', [0.12, 0.02, 0])); hinge.position.set(1.02, 1.6, 0); hinge.rotation.z = 0.72;
  const parts = [wall, lip, hinge];
  if (fill) { const top = -1.84 + 1.42 * fill; const m = mesh(turned([[0, -2.02], [0.16, -2.0, 0.1], [0.28, -1.84, 0.12], [0.28 + 0.35 * fill, top, 0.04], [0, top]], 64), mat(liquid, { roughness: 0.3, bumpScale: 0 })); m.receiveShadow = false; parts.push(m); }
  return group(...parts);
}
// The disc a punch takes from a dried spot: the card's paper round the blood.
function punched({ mesh, group, turned }, r = 0.4) { return group(mesh(turned([[0, -0.07], [r, -0.07, 0.03], [r, 0.07, 0.03], [0, 0.07]], 48), 'dried'), mesh(turned([[r * 0.9, -0.075], [r * 1.075, -0.075, 0.02], [r * 1.075, 0.075, 0.02], [r * 0.9, 0.075]], 48), 'pale')); }
// The sample card of the home page: a blue head, two lines of writing, a barcode and four places, the first 'filled' of them holding
// a dried spot, and a clean round hole where a disc has been punched from the one numbered 'hole'.
function sampleCard({ mesh, group, box, mat }, filled = 2, hole = -1) {
  const X = [-1.2, -0.4, 0.4, 1.2]; const Y = -0.36; const flat = (m) => { m.castShadow = false; m.receiveShadow = false; return m; };
  const card = mesh(box(3.7, 2.5, 0.1, 0.05), 'white'); const head = mesh(box(3.7, 0.52, 0.14, 0.05), 'blue', [0, 1.0, 0]);
  const lines = [mesh(box(1.5, 0.09, 0.03, 0.014), 'grey', [-0.86, 0.46, 0.055]), mesh(box(1.0, 0.09, 0.03, 0.014), 'grey', [-1.11, 0.24, 0.055])];
  const bars = Array.from({ length: 13 }, (_, i) => mesh(new BoxGeometry(i % 3 ? 0.03 : 0.06, 0.34, 0.02), 'slate', [0.72 + i * 0.075, 0.36, 0.055]));
  const dash = new BoxGeometry(0.1, 0.03, 0.02);
  const rings = X.flatMap((x) => Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * TAU; return mesh(dash, 'blue', [x + Math.cos(a) * 0.33, Y + Math.sin(a) * 0.33, 0.055], [0, 0, a + Math.PI / 2]); }));
  const spots = X.slice(0, filled).map((x) => flat(mesh(new CylinderGeometry(0.27, 0.275, 0.02, 48), 'dried', [x, Y, 0.06], [Math.PI / 2, 0, 0])));
  const gone = hole < 0 ? [] : [flat(mesh(new CylinderGeometry(0.13, 0.13, 0.024, 40), mat('white', { color: new Color(0xdcc8ba), bumpScale: 0 }), [X[hole], Y, 0.06], [Math.PI / 2, 0, 0]))];
  return group(card, head, ...lines, ...bars, ...rings, ...spots, ...gone);
}
// A drop of blood, as the home page's card has it.
function bead({ mesh, mat }) { const line = Array.from({ length: 80 }, (_, i) => { const t = (i / 79) * Math.PI; return new Vector2(Math.max(0, 0.37 * Math.sin(t) * Math.sin(t / 2) ** 1.55), 0.4 * Math.cos(t) + 0.08); }).reverse(); return mesh(new LatheGeometry(line, 64), mat('red', { roughness: 0.4, bumpScale: 0 })); }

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

  // 1 Spot: the barcoded card, two of its places filled and a drop over the third.
  spot(k) {
    const { group } = k; const X = [-1.2, -0.4, 0.4, 1.2]; const Y = -0.36;
    const drop = bead(k); drop.position.set(X[2], Y + 0.14, 0.5);
    const node = group(sampleCard(k, 2), drop); node.rotation.set(-0.42, 0.38, 0.1); node.position.set(-0.3, 0.15, 0.35); node.scale.setScalar(0.9);
    return node;
  },

  // 2 Punch: the hand punch has taken a disc from a dried spot, and the disc falls into the open PCR tube.
  punch(k) {
    const { mesh, group, box, mat } = k; const steel = mat('grey', { color: new Color(INKS.steel), bumpScale: 0, roughness: 0.5 });
    const rod = (pts, r, m) => mesh(new TubeGeometry(new CatmullRomCurve3(pts.map(([x, y]) => new Vector3(x, y, 0))), 60, r, 20), m);
    const ball = (x, y, r, m) => mesh(new SphereGeometry(r, 24, 16), m, [x, y, 0]);
    const parts = [];
    for (const s of [1, -1]) {
      const grip = [[0.95, 0.36], [1.6, 0.6], [2.4, 0.7], [3.0, 0.62], [3.35, 0.5]].map(([x, y]) => [x, y * s]);
      parts.push(rod([[0, 0], [0.45, 0.14 * s], [1.0, 0.38 * s]], 0.1, steel), rod(grip, 0.19, 'orange'), ball(...grip[0], 0.19, 'orange'), ball(...grip[4], 0.19, 'orange'));
      parts.push(mesh(box(1.6, 0.2, 0.36, 0.06), steel, [-0.76, 0.2 * s, 0], [0, 0, -0.17 * s]));
    }
    parts.push(mesh(new CylinderGeometry(0.21, 0.21, 0.36, 40), steel, [-1.52, 0.3, 0]), mesh(new CylinderGeometry(0.075, 0.075, 0.3, 24), 'slate', [-1.52, 0.06, 0]));
    parts.push(mesh(new CylinderGeometry(0.3, 0.3, 0.14, 40), steel, [-1.52, -0.34, 0]));
    parts.push(mesh(new CylinderGeometry(0.24, 0.24, 0.52, 40), 'deep', [0, 0, 0], [Math.PI / 2, 0, 0]));
    const pliers = group(...parts); pliers.position.set(-0.45, 1.08, 0.5); pliers.rotation.set(0.5, -0.3, 0.16); pliers.scale.setScalar(0.64);
    const tube = pcrTube(k, 0); tube.position.set(-1.5, -0.62, 0.5); tube.rotation.set(0.38, -0.35, 0.1); tube.scale.setScalar(0.42);
    const disc = punched(k); disc.position.set(-1.42, 0.42, 0.55); disc.rotation.set(0.9, 0, 0.3); disc.scale.setScalar(0.44);
    // The card it came from, a clean hole in its second spot.
    const paper = sampleCard(k, 3, 1); paper.position.set(1.05, -0.95, 0.1); paper.rotation.set(-0.5, 0.3, -0.12); paper.scale.setScalar(0.56);
    const node = group(pliers, tube, disc, paper); node.position.set(-0.12, 0.2, 0); node.scale.setScalar(0.88);
    return node;
  },

  // 3 Mix: the two reagents, and a pipette adding the mix to the tube that holds the disc.
  mix(k) {
    const { mesh, group, turned, mat } = k;
    const vial = (x, z, cap) => { const ribs = Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * TAU; return mesh(new BoxGeometry(0.07, 0.4, 0.05), cap, [Math.cos(a) * 0.47, 1.83, Math.sin(a) * 0.47], [0, -a + Math.PI / 2, 0]); });
      const v = group(mesh(turned([[0, 0], [0.4, 0, 0.08], [0.4, 1.6, 0.03], [0, 1.6]], 64), mat('white', { color: new Color(INKS.vial), bumpScale: 0 })), mesh(turned([[0.405, 0.4], [0.415, 0.4], [0.415, 1.3], [0.405, 1.3]], 64), 'white'), mesh(turned([[0, 1.58], [0.46, 1.58, 0.03], [0.46, 2.08, 0.07], [0, 2.08]], 64), cap), ...ribs); v.position.set(x, -1.0, z); return v; };
    const orange = vial(-2.1, 0, 'orange'); const yellow = vial(-1.2, 0.35, mat('butter', { color: new Color(INKS.yellow) }));
    const tube = pcrTube(k, 0.55); tube.rotation.set(0, 2.75, 0); tube.scale.setScalar(0.46); tube.position.set(0.2, -0.02, 0.2);
    const tip = mesh(turned([[0, 0], [0.035, 0], [0.13, 1.0], [0.15, 1.05], [0, 1.05]], 32), 'pale');
    const shaft = mesh(turned([[0, 0.95], [0.085, 0.95], [0.1, 1.7], [0, 1.7]], 32), mat('grey', { color: new Color(INKS.steel), bumpScale: 0 }));
    const body = mesh(turned([[0, 1.65], [0.14, 1.65, 0.04], [0.25, 1.95, 0.1], [0.27, 3.0, 0.1], [0.16, 3.1, 0.04], [0, 3.1]], 48), 'blue');
    const hook = mesh(k.box(0.5, 0.14, 0.22, 0.06), 'blue', [0.34, 2.92, 0], [0, 0, -0.35]);
    const stem = mesh(new CylinderGeometry(0.06, 0.06, 0.4, 16), 'pale', [0, 3.25, 0]); const button = mesh(turned([[0, 3.4], [0.17, 3.4, 0.03], [0.17, 3.56, 0.05], [0, 3.56]], 32), 'orange');
    const pipette = group(tip, shaft, body, hook, stem, button); pipette.rotation.set(0.2, 0, -1.15); pipette.scale.setScalar(0.62); pipette.position.set(0.42, 1.04, 0.45);
    const drop = mesh(new SphereGeometry(0.085, 20, 14), mat('orange', { roughness: 0.3, bumpScale: 0 }), [0.39, 0.86, 0.45]);
    const standing = group(orange, yellow, tube); standing.rotation.set(0.38, -0.3, 0);
    const node = group(standing, pipette, drop); node.position.set(-0.1, -0.3, 0.3); node.scale.setScalar(0.92);
    return node;
  },

  // 4 Amplify: the home page's PCR machine, its lid right up and the tubes in their plate.
  amplify(k) {
    const { mesh, group, box, turned, mat } = k;
    const body = mesh(box(3.3, 1.35, 3.0, 0.2), 'blue', [0, -0.5, 0]); const base = mesh(box(3.0, 0.2, 2.7, 0.08), 'slate', [0, -1.22, 0]);
    const deck = mesh(box(2.3, 0.14, 1.75, 0.05), 'grey', [0, 0.2, -0.32]);
    const wells = []; const cap = turned([[0, -0.08], [0.12, -0.08, 0.02], [0.12, 0.08, 0.03], [0, 0.08]], 20);
    for (let r = 0; r < 4; r += 1) for (let c = 0; c < 6; c += 1) wells.push(mesh(cap, ['pale', 'orange', 'pale', 'butter', 'pale', 'pale', 'orange'][(r * 6 + c * 5) % 7], [-0.88 + c * 0.352, 0.32, -0.88 + r * 0.37]));
    const lid = group(mesh(box(2.62, 0.5, 2.1, 0.17), 'pale', [0, 0.25, 1.05]), mesh(box(1.0, 0.13, 0.2, 0.05), 'orange', [0, 0.2, 2.13])); lid.position.set(0, 0.22, -1.38); lid.rotation.x = -1.02;
    const screen = mesh(box(1.7, 0.74, 0.06, 0.03), mat('slate', { roughness: 0.35, bumpScale: 0 }), [-0.52, -0.5, 1.5]);
    const curve = (lift) => new CatmullRomCurve3(Array.from({ length: 24 }, (_, i) => { const x = i / 23; return new Vector3(-1.24 + x * 1.44, -0.74 + 0.46 / (1 + Math.exp(-(x - lift) * 14)), 1.545); }));
    const lines = [[0.4, 'orange'], [0.58, 'butter'], [0.74, 'teal']].map(([lift, colour]) => { const m = mesh(new TubeGeometry(curve(lift), 90, 0.03, 8, false), mat(colour, { emissive: new Color(colour === 'orange' ? 0xe58a4e : colour === 'butter' ? 0xffd98f : 0x6fb9af), emissiveIntensity: 0.45, bumpScale: 0 })); m.castShadow = false; return m; });
    const knob = (y, colour) => mesh(turned([[0, 0], [0.14, 0], [0.14, 0.09, 0.04], [0, 0.09]], 32), colour, [1.05, y, 1.49], [Math.PI / 2, 0, 0]);
    const node = group(body, base, deck, ...wells, lid, screen, ...lines, knob(-0.3, 'orange'), knob(-0.7, 'pale')); node.rotation.set(0.5, -0.56, 0); node.position.set(-0.35, 0.3, 0.35); node.scale.setScalar(0.6);
    return node;
  },

  // 5 Separate: a gel in its tank, its wells at the black lead's end and the bands on their way to the red one.
  separate(k) {
    const { mesh, group, box, mat } = k; const tank = mat('teal', { color: new Color(INKS.tank), bumpScale: 0 }); const parts = [];
    parts.push(mesh(box(3.9, 0.14, 2.4, 0.05), tank, [0, -0.38, 0]), mesh(box(3.9, 0.8, 0.12, 0.05), tank, [0, -0.05, -1.14]), mesh(box(3.9, 0.8, 0.12, 0.05), tank, [0, -0.05, 1.14]), mesh(box(0.12, 0.8, 2.4, 0.05), tank, [-1.89, -0.05, 0]), mesh(box(0.12, 0.8, 2.4, 0.05), tank, [1.89, -0.05, 0]));
    parts.push(mesh(box(2.8, 0.34, 1.9, 0.04), 'white', [0, -0.16, 0]), mesh(box(2.7, 0.16, 1.8, 0.04), mat('white', { color: new Color(INKS.gel), bumpScale: 0, roughness: 0.45 }), [0, 0.07, 0]));
    const LANES = [[0.1, 0.3, 0.5, 0.7, 0.9], [0.42], [0.42, 0.66], [0.66], [0.42], [0.42, 0.66]];
    LANES.forEach((bands, i) => { const z = -0.7 + i * 0.28; const flat = (x, w, colour) => { const m = mesh(new BoxGeometry(w, 0.02, 0.21), colour, [x, 0.155, z]); m.castShadow = false; return m; };
      parts.push(flat(-1.1, 0.1, 'slate')); bands.forEach((b) => parts.push(flat(-0.8 + b * 1.95, 0.11, i ? 'blue' : 'orange'))); });
    const post = (x, colour) => group(mesh(new CylinderGeometry(0.1, 0.1, 0.5, 24), colour, [x, 0.5, -1.14]), mesh(new CylinderGeometry(0.15, 0.15, 0.16, 24), colour, [x, 0.42, -1.14]));
    const lead = (x, colour) => mesh(new TubeGeometry(new CatmullRomCurve3([[x, 0.7, -1.14], [x, 1.0, -1.2], [x + (x < 0 ? 0.1 : -0.3), 1.08, -1.5], [x + (x < 0 ? 0.22 : -0.7), 0.5, -1.8], [x + (x < 0 ? 0.28 : -0.9), -0.6, -1.8]].map((p) => new Vector3(...p))), 60, 0.065, 12), colour);
    parts.push(post(-1.6, 'slate'), post(1.6, 'red'), lead(-1.6, 'slate'), lead(1.6, 'red'));
    const node = group(...parts); node.rotation.set(0.62, -0.5, 0); node.position.set(-0.3, 0.26, 0.4); node.scale.setScalar(0.77);
    return node;
  },
};

export const NAMES = Object.keys(DRAW);

// Draws one, three wide by two high as a box's picture is, over its own soft shadow on nothing.
export function draw(name, width) {
  const height = Math.round((width * 2) / 3); const TALL = 3.9;
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); renderer.setPixelRatio(1); renderer.setSize(width, height, false);
  renderer.outputColorSpace = SRGBColorSpace; renderer.toneMapping = NoToneMapping; renderer.setClearColor(0, 0); renderer.shadowMap.enabled = true; renderer.shadowMap.type = VSMShadowMap;
  const scene = new Scene(); const camera = new PerspectiveCamera(22, 1.5, 1, 40); camera.position.set(0, -0.5, TALL / 2 / Math.tan((11 * Math.PI) / 180)); camera.lookAt(0, 0, 0);
  scene.add(new HemisphereLight(0xffffff, 0xffe6d0, 2.35));
  const sun = new DirectionalLight(0xfff6ea, 1.9); sun.position.set(-3.5, 4.4, 9.4); sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 26 }); sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 12; sun.shadow.blurSamples = 25; sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.03; scene.add(sun);
  const page = new Mesh(new PlaneGeometry(14, 10), new ShadowMaterial({ color: 0x7d4521, opacity: 0.17 })); page.receiveShadow = true; page.position.z = -0.72; scene.add(page);
  scene.add(DRAW[name](kit())); renderer.render(scene, camera);
  return renderer.domElement.toDataURL('image/png');
}
