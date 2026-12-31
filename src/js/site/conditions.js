// Partner with us, Contact, and the three condition pages' openings (/solutions/thalassaemia/, /solutions/sickle-cell-anaemia/, /solutions/spinal-muscular-atrophy/):
// what the condition is, seen at a glance, in the home page's slides' own materials and light (hero-objects.js: solid, matte, the
// page's sun at the upper left, each thing over its own soft shadow on the sheet). They took the place of the single pieces cut
// from blue paper (fold.js: a ring, a crescent, a nerve), which the user found blurred and which said little
// (29 December 2026: "the 3d image seems to be blurred"). DESIGN.md, "The conditions".
//
//   cells-thal     red cells as thalassaemia makes them: a few full and red, the others small and pale, one with a target's middle
//   cells-sickle   round red cells, and two that have sickled, in a stronger red
//   nerve-muscle   a motor nerve cell, its long fibre in its sheath, reaching the fibres of a muscle; teal and mint, the muscle warm
//   partners       Partner with us: a sample card among the three who work with us, a laboratory's tubes, a health centre, a heart
//   reach          Contact: a letter in its envelope, a phone, the pin that marks an address
//
//   const piece = scene(canvas, 'cells-thal');      null where WebGL is missing or slow
//   piece.size(px); piece.draw(t, leanX, leanY);    t: seconds since it was first seen; Infinity: at rest (the still)
//
// mount(host) does that for the .cut on the page. It is a script of its own (site-conditions.js), fetched by main.js on a wide
// window only, where the piece may move (layout.njk, .folds). The finished picture (cut-<name>-*.webp, drawn by this file:
// npm run paper -- conditions) is in the page from the start and is what a phone keeps. Drawing begins from that very picture,
// so nothing jumps when it takes over; then each thing drifts a little, slowly. Nothing follows the scroll.
import {
  BufferGeometry, CatmullRomCurve3, Color, DirectionalLight, DoubleSide, Float32BufferAttribute, Group, HemisphereLight, LatheGeometry, Mesh, NoToneMapping,
  PerspectiveCamera, PlaneGeometry, SRGBColorSpace, Scene, ShadowMaterial, Shape, SphereGeometry, Vector2, Vector3, VSMShadowMap, WebGLRenderer,
} from 'three';
import { kit } from './hero-objects.js';
import { canShade, shadeIsRight } from './shade.js';

const TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
// A slow drift that is nothing at the start, so that the first drawing is the finished picture.
const drift = (w, pace, phase) => Math.sin(w * pace + phase) - Math.sin(phase);

// ---- Shapes --------------------------------------------------------------------------------------------------------------------
// A red cell: a disc dimpled on both sides, about y. dip: how thick its middle is; bump: a target cell's raised middle.
function disc({ dip = 0.1, bump = 0, thick = 0.86 } = {}) {
  const line = [];
  for (let i = 0; i <= 72; i += 1) { const e = -Math.PI / 2 + (i / 72) * Math.PI; const x = Math.cos(e); const z = Math.sqrt(Math.max(1 - x * x, 0)) * (dip + 1.0 * x * x - 0.56 * x ** 4 + bump * Math.exp(-((x / 0.3) ** 2))) * thick; line.push(new Vector2(Math.max(x, 0), Math.sign(Math.sin(e)) * z)); }
  return new LatheGeometry(line, 112);
}
// A sickled cell: a crescent, thick along its spine and drawn out to a point at each end (as on the home page's first slide).
function crescent(A = 1.14, wide = 0.335) {
  const U = 128; const V = 40; const C = 1.1; const at = []; const faces = [];
  for (let u = 0; u <= U; u += 1) { const s = (u / U) * 2 - 1; const a = s * A; const w = wide * Math.max(1 - s * s, 0) ** 0.88 + 0.012;
    for (let v = 0; v <= V; v += 1) { const b = (v / V) * TAU; const r = C + Math.cos(b) * w * (Math.cos(b) < 0 ? 0.82 : 1); const dent = 1 - 0.6 * Math.exp(-((Math.cos(b) / 0.45) ** 2)) * (1 - s * s); at.push(Math.cos(a) * r - C, Math.sin(a) * r, Math.sin(b) * w * 0.72 * dent); } }
  for (let u = 0; u < U; u += 1) for (let v = 0; v < V; v += 1) { const i = u * (V + 1) + v; faces.push(i, i + V + 1, i + 1, i + 1, i + V + 1, i + V + 2); }
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(at, 3)); g.setIndex(faces); g.computeVertexNormals(); return g;
}
// A round body along a line, as wide at each place as radius(s) says (s from 0 to 1; nothing at an end closes it round), a little
// flattened if asked; colour(s, around, into) tints it along its length.
function limb(points, radius, { steps = 160, around = 28, flat = 1, colour } = {}) {
  const curve = new CatmullRomCurve3(points.map((p) => new Vector3(...p)), false, 'centripetal'); const frames = curve.computeFrenetFrames(steps, false); const long = curve.getLength();
  const at = []; const nm = []; const tint = []; const f = []; const p = new Vector3(); const n = new Vector3(); const c = new Color();
  for (let i = 0; i <= steps; i += 1) {
    const s = i / steps; const mid = curve.getPointAt(s); const r = Math.max(radius(s), 0.0005); const slope = (radius(Math.min(s + 0.004, 1)) - radius(Math.max(s - 0.004, 0))) / (long * (Math.min(s + 0.004, 1) - Math.max(s - 0.004, 0)));
    for (let j = 0; j <= around; j += 1) {
      const a = (j / around) * TAU; const x = Math.cos(a); const y = Math.sin(a);
      p.copy(mid).addScaledVector(frames.normals[i], x * r).addScaledVector(frames.binormals[i], y * r * flat); at.push(p.x, p.y, p.z);
      n.set(0, 0, 0).addScaledVector(frames.normals[i], x).addScaledVector(frames.binormals[i], y / flat).addScaledVector(frames.tangents[i], -clamp(slope, -6, 6)).normalize(); nm.push(n.x, n.y, n.z);
      if (colour) { colour(s, a, c); tint.push(c.r, c.g, c.b); }
    }
  }
  for (let i = 0; i < steps; i += 1) for (let j = 0; j < around; j += 1) { const q = i * (around + 1) + j; f.push(q, q + 1, q + around + 1, q + 1, q + around + 2, q + around + 1); }
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(at, 3)); g.setAttribute('normal', new Float32BufferAttribute(nm, 3)); if (colour) g.setAttribute('color', new Float32BufferAttribute(tint, 3)); g.setIndex(f); return g;
}
// Round at both ends: 1 along the middle, falling to nothing over 'cap' of the length at each end.
const round = (s, cap = 0.12) => Math.sqrt(Math.max(1 - (1 - clamp(Math.min(s, 1 - s) / cap)) ** 2, 0));

// ---- The three -----------------------------------------------------------------------------------------------------------------
// Each gives { node, tick(w) }: w is seconds since it began to move, 0 at rest.
const RED = { full: 0xd2553f, soft: 0xe07f68, softer: 0xe58f78, pale: 0xf3b9a6, paler: 0xf7c9b8, sickled: 0xc2452f };
// Cells that hang in the page's air: [shape, colour, radius, x, y, z, tilt, turn].
function cells(list, { mesh, group, mat }) {
  const shapes = {}; const shape = (name) => (shapes[name] ??= { full: () => disc({ dip: 0.13, thick: 0.96 }), round: () => disc({ dip: 0.1 }), pale: () => disc({ dip: 0.045, thick: 0.72 }), target: () => disc({ dip: 0.045, bump: 0.5, thick: 0.72 }), sickle: () => crescent() }[name]());
  const all = list.map(([name, colour, r, x, y, z, tilt, turn], i) => {
    const m = mesh(shape(name), mat('red', { color: new Color(colour), roughness: name === 'sickle' ? 0.5 : 0.6, bumpScale: 0, ...(name === 'sickle' ? { side: DoubleSide } : {}) })); m.scale.setScalar(r); m.receiveShadow = false; // one cell's shade across another reads as a fault, not as depth
    const seat = group(m); return { seat, x, y, z, tilt, turn, i, sickle: name === 'sickle' };
  });
  const node = group(...all.map((c) => c.seat)); node.scale.setScalar(0.9); node.position.set(-0.24, 0.3, 0); // room for the shadows, down and to the right
  return { node, tick(w) {
    for (const { seat, x, y, z, tilt, turn, i, sickle } of all) {
      seat.position.set(x + 0.07 * drift(w, 0.23, i * 2), y + 0.11 * drift(w, 0.31, i * 1.7), z + 0.08 * drift(w, 0.4, i));
      if (sickle) seat.rotation.set(tilt + 0.1 * drift(w, 0.37, i), -0.4 + 0.2 * drift(w, 0.28, i * 2), turn + 0.07 * drift(w, 0.24, i * 3));
      else seat.rotation.set(tilt + 0.16 * drift(w, 0.27, i * 1.3), 0, turn + 0.2 * drift(w, 0.21, i * 3));
    }
  } };
}
const MAKE = {
  'cells-thal': (parts) => cells([
    ['full', RED.full, 1.0, -1.62, 1.3, 0.5, 1.08, 0.5],
    ['full', RED.full, 0.92, 0.62, -0.62, 0.62, 1.2, -0.5],
    ['full', 0xd75f49, 0.84, -1.82, -1.72, 0.2, 1.0, 0.2],
    ['pale', RED.pale, 0.6, 0.42, 1.72, 0.15, 1.16, -0.3],
    ['target', RED.paler, 0.56, -0.72, -0.2, 0.1, 1.3, 0.3],
    ['pale', RED.paler, 0.5, 1.95, 0.72, 0.3, 1.0, 0.8],
    ['pale', RED.pale, 0.52, -0.2, -2.2, 0.45, 1.22, -0.7],
  ], parts),
  'cells-sickle': (parts) => cells([
    ['round', RED.soft, 0.86, -1.75, 1.42, 0.2, 1.12, 0.42],
    ['round', RED.softer, 0.66, 0.05, 1.96, 0.0, 1.25, -0.3],
    ['round', RED.soft, 0.74, 1.72, -0.1, 0.1, 1.0, 0.7],
    ['round', RED.softer, 0.6, -2.05, -1.3, 0.3, 1.2, -0.5],
    ['round', RED.soft, 0.5, -0.1, -2.25, 0.1, 1.05, 0.2],
    ['sickle', RED.sickled, 1.42, 0.25, -0.2, 0.9, 0.3, -0.5],
    ['sickle', RED.sickled, 0.8, 1.95, 1.5, 0.3, 0.42, 0.75],
  ], parts),
  'nerve-muscle': ({ mesh, group, mat }) => {
    const body = mat('teal', { color: new Color(0x2f7f7b), roughness: 0.6, bumpScale: 0 }); const sheath = mat('white', { color: new Color(0xf3f9f5), roughness: 0.62, bumpScale: 0 });
    // The cell body, and the branches that listen: each widest where it leaves the body, so the two read as one.
    const HOME = [-1.5, 1.62, 0.3]; const soma = mesh(new SphereGeometry(0.56, 64, 48), body, HOME); soma.scale.set(1.12, 0.94, 0.8); soma.rotation.z = -0.75;
    const from = (dx, dy, dz = 0) => [HOME[0] + dx, HOME[1] + dy, HOME[2] + dz];
    const branch = (pts, wide = 0.3, thin = 0.05) => mesh(limb(pts, (s) => (thin + (wide - thin) * Math.exp(-s * 4.6)) * round(s, 0.05), { steps: 90, around: 20, flat: 0.85 }), body);
    const twig = (pts, wide = 0.07) => mesh(limb(pts, (s) => (0.03 + (wide - 0.03) * (1 - s)) * round(s, 0.06), { steps: 50, around: 14 }), body);
    const listening = [
      branch([from(-0.12, 0.2), from(-0.5, 0.62, 0.02), from(-0.78, 0.9, -0.05), from(-0.92, 1.16, -0.1)]), twig([from(-0.7, 0.8, -0.03), from(-1.04, 0.86, -0.05), from(-1.36, 0.78, -0.1)]),
      branch([from(0.12, 0.22), from(0.42, 0.7, 0), from(0.62, 0.98, -0.05), from(1.0, 1.14, -0.1)]), twig([from(0.56, 0.9, -0.04), from(0.5, 1.12, -0.06), from(0.58, 1.3, -0.1)]),
      branch([from(-0.25, -0.02), from(-0.82, -0.14, 0), from(-1.22, -0.06, -0.05), from(-1.6, -0.24, -0.1)], 0.28), twig([from(-1.1, -0.08, -0.04), from(-1.32, 0.2, -0.06), from(-1.58, 0.3, -0.1)]),
      branch([from(0.3, 0.1), from(0.9, 0.34, 0), from(1.36, 0.32, -0.05), from(1.76, 0.54, -0.1)], 0.26), twig([from(1.26, 0.33, -0.04), from(1.5, 0.1, -0.06), from(1.82, 0.04, -0.1)]),
      branch([from(-0.1, -0.26), from(-0.4, -0.82, 0), from(-0.38, -1.2, -0.05), from(-0.6, -1.56, -0.1)], 0.24),
    ];
    // Its one long fibre, wrapped in lengths of sheath with a little of the fibre bare between them, down to the muscle.
    const END = [0.42, -0.36, 0.3]; const WAY = [from(0.2, -0.16), from(0.62, -0.6, 0.02), [-0.42, 0.52, 0.34], [0.06, 0.02, 0.34], END]; const way = new CatmullRomCurve3(WAY.map((p) => new Vector3(...p)), false, 'centripetal');
    const fibre = mesh(limb(WAY, (s) => (0.08 + 0.24 * Math.exp(-s * 8)) * round(s, 0.03), { steps: 140, around: 18 }), body);
    const LENGTHS = 3; const wraps = Array.from({ length: LENGTHS }, (_, k) => { const a = 0.2 + (k * 0.75) / LENGTHS; const b = a + 0.75 / LENGTHS - 0.04; const pts = Array.from({ length: 9 }, (_, i) => way.getPointAt(a + ((b - a) * i) / 8).toArray()); return mesh(limb(pts, (s) => 0.155 * round(s, 0.2) ** 0.7, { steps: 60, around: 28 }), sheath); });
    // The muscle: its fibres side by side, finely banded as muscle is, and the nerve's ends lying on them.
    const FLESH = new Color(0xe58c75); const BAND = new Color(0xee9f8a); const flesh = mat('white', { color: new Color(0xffffff), vertexColors: true, roughness: 0.62, bumpScale: 0 });
    const ALONG = [Math.cos(0.33), Math.sin(0.33)]; const ACROSS = [-ALONG[1], ALONG[0]]; const MID = [0.98, -1.52]; const on = (along, across, z = 0) => [MID[0] + ALONG[0] * along + ACROSS[0] * across, MID[1] + ALONG[1] * along + ACROSS[1] * across, z];
    const strand = (across, a, b, wide, bow) => mesh(limb([on(a, across), on(a + (b - a) / 3, across + bow), on(a + ((b - a) * 2) / 3, across + bow), on(b, across)], (s) => wide * round(s, 0.34) ** 0.62, { steps: 240, around: 36, flat: 0.86, colour: (s, _, c) => c.copy(FLESH).lerp(BAND, smooth(-0.5, 0.5, Math.sin(s * 52 * Math.PI))) }), flesh);
    const muscle = [strand(0.5, -1.86, 1.82, 0.27, 0.05), strand(0, -2.02, 1.98, 0.29, 0), strand(-0.5, -1.8, 1.9, 0.27, -0.05)];
    const plates = [on(-0.62, 0.5, 0.25), on(0.18, 0.02, 0.27), on(0.9, 0.52, 0.25)];
    const ends = plates.flatMap((p, i) => { const pad = mesh(new SphereGeometry(1, 32, 24), body, p); pad.scale.set(0.17, 0.11, 0.06); pad.rotation.z = 0.33; const bend = [(END[0] * 0.45 + p[0] * 0.55) + [-0.12, 0.1, 0.16][i], (END[1] * 0.45 + p[1] * 0.55) + [0.04, 0.02, 0.12][i], 0.33]; return [pad, mesh(limb([[END[0], END[1] + 0.03, END[2]], bend, [p[0], p[1], p[2] + 0.03]], (s) => (0.075 - 0.03 * s) * round(s, 0.04), { steps: 60, around: 14 }), body)]; });
    const node = group(soma, ...listening, fibre, ...wraps, ...muscle, ...ends); node.scale.setScalar(0.92); node.position.set(-0.22, 0.0, 0);
    return { node, tick() {} };
  },
};
// Partner with us: a sample card, and round it the three who work with us, as the tabs under it name them.
MAKE.partners = ({ mesh, group, turned, box, slab, mat }) => {
  const plain = (name, color, extra) => mat(name, { color: new Color(color), roughness: 0.62, bumpScale: 0, ...extra });
  const white = plain('white', 0xfffdfa); const blue = plain('blue', 0x3c78be); const sky = plain('blue', 0xa9c6ea); const slate = plain('slate', 0x2e3950); const grey = plain('grey', 0xd9dfea); const dried = plain('dried', 0x9a3a2c); const coral = plain('orange', 0xe58a4e);
  // The card: a dried spot in each of its four rings (the home page's, hero-objects.js).
  const card = (() => {
    const X = [-1.2, -0.4, 0.4, 1.2]; const Y = -0.36; const flat = (m) => { m.castShadow = false; return m; };
    return group(mesh(box(3.7, 2.5, 0.12, 0.05), white), mesh(box(3.7, 0.52, 0.16, 0.05), blue, [0, 1.0, 0]),
      flat(mesh(box(1.5, 0.09, 0.03, 0.014), grey, [-0.86, 0.46, 0.065])), flat(mesh(box(1.0, 0.09, 0.03, 0.014), grey, [-1.11, 0.24, 0.065])),
      ...Array.from({ length: 13 }, (_, i) => flat(mesh(box(i % 3 ? 0.03 : 0.06, 0.34, 0.02, 0.004), slate, [0.72 + i * 0.075, 0.36, 0.065]))),
      ...X.flatMap((x) => Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * TAU; return flat(mesh(box(0.1, 0.025, 0.02, 0.004), blue, [x + Math.cos(a) * 0.33, Y + Math.sin(a) * 0.33, 0.065], [0, 0, a + Math.PI / 2])); })),
      ...X.map((x) => flat(mesh(turned([[0, -0.012], [0.27, -0.012], [0.265, 0.012, 0.008], [0, 0.012]], 64), dried, [x, Y, 0.072], [Math.PI / 2, 0, 0]))));
  })();
  // Laboratories and hospitals: a rack of four tubes.
  const rack = (() => {
    const glass = mat('grey', { color: new Color(0xd6e8fb), emissive: new Color(0x8fb8e6), emissiveIntensity: 0.3, transparent: true, opacity: 0.46, side: DoubleSide, depthWrite: false, roughness: 0.14, bumpScale: 0 });
    const tube = (x) => {
      const wall = mesh(turned([[0, -0.86], [0.07, -0.85, 0.05], [0.12, -0.76, 0.05], [0.24, -0.16, 0.08], [0.25, 0.42, 0.02]], 48), glass); wall.renderOrder = 2; wall.receiveShadow = false;
      const mix = mesh(turned([[0, -0.82], [0.05, -0.81, 0.03], [0.095, -0.74, 0.04], [0.19, -0.26, 0.02], [0, -0.26]], 40), plain('orange', 0xd2553f, { roughness: 0.4 })); mix.receiveShadow = false;
      const cap = mesh(turned([[0, 0.38], [0.31, 0.38, 0.03], [0.31, 0.56, 0.06], [0, 0.56]], 48), blue);
      return group(...[wall, mix, cap].map((m) => { m.position.x = x; return m; }));
    };
    return group(mesh(box(2.75, 0.16, 0.78, 0.06), white, [0, 0.26, 0]), mesh(box(2.75, 0.2, 0.9, 0.07), white, [0, -1.0, 0]), mesh(box(0.17, 1.3, 0.62, 0.05), white, [-1.27, -0.38, 0]), mesh(box(0.17, 1.3, 0.62, 0.05), white, [1.27, -0.38, 0]), ...[-0.9, -0.3, 0.3, 0.9].map(tube));
  })();
  // Public health programmes: a health centre. Its cross is blue: a red one on white is the Red Cross's own.
  const centre = (() => {
    const gable = new Shape(); gable.moveTo(-1.12, 0); gable.lineTo(1.12, 0); gable.lineTo(0, 0.78); gable.closePath();
    const wall = new Shape(); wall.moveTo(-0.9, -0.62); wall.lineTo(0.9, -0.62); wall.lineTo(0.9, 0.44); wall.lineTo(0, 1.06); wall.lineTo(-0.9, 0.44); wall.closePath();
    const front = 0.6; const house = mesh(slab(wall, 1.1, 0.03), white, [0, 0, -0.55]);
    const side = (s) => { const m = mesh(box(1.36, 0.13, 1.5, 0.05), coral, [s * 0.53, 0.8, 0]); m.rotation.z = -s * Math.atan2(0.62, 0.9); return m; };
    const pane = (x) => group(mesh(box(0.36, 0.36, 0.05, 0.02), sky, [x, -0.08, front]));
    return group(house, side(-1), side(1), mesh(box(0.42, 0.74, 0.07, 0.03), blue, [0, -0.27, front]), pane(-0.56), pane(0.56), mesh(box(0.13, 0.4, 0.07, 0.025), blue, [0, 0.52, front]), mesh(box(0.4, 0.13, 0.072, 0.025), blue, [0, 0.52, front]), mesh(box(2.3, 0.14, 1.6, 0.05), grey, [0, -0.7, 0.05]));
  })();
  // CSR and NGOs: a heart, full and round.
  const heart = (() => {
    // Taubin's: the surface is found outwards from the middle along each direction, and its slope there is the light's.
    const F = (x, y, z) => x * x + 2.25 * z * z + y * y - 1 - y * Math.cbrt(x * x + 0.1125 * z * z + 0.003);
    const U = 144; const V = 96; const at = []; const nm = []; const f = []; const n = new Vector3(); const h = 0.002;
    for (let v = 0; v <= V; v += 1) for (let u = 0; u <= U; u += 1) {
      const e = (v / V) * Math.PI; const a = (u / U) * TAU; const x = Math.sin(e) * Math.cos(a); const y = Math.sin(e) * Math.sin(a); const z = Math.cos(e);
      let lo = 0; let hi = 1.6; for (let i = 0; i < 26; i += 1) { const mid = (lo + hi) / 2; if (F(x * mid, y * mid, z * mid) < 0) lo = mid; else hi = mid; }
      const p = [x * lo, y * lo, z * lo]; at.push(...p);
      n.set(F(p[0] + h, p[1], p[2]) - F(p[0] - h, p[1], p[2]), F(p[0], p[1] + h, p[2]) - F(p[0], p[1] - h, p[2]), F(p[0], p[1], p[2] + h) - F(p[0], p[1], p[2] - h)).normalize(); nm.push(n.x, n.y, n.z);
    }
    for (let v = 0; v < V; v += 1) for (let u = 0; u < U; u += 1) { const q = v * (U + 1) + u; f.push(q, q + U + 1, q + 1, q + 1, q + U + 1, q + U + 2); }
    const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(at, 3)); g.setAttribute('normal', new Float32BufferAttribute(nm, 3)); g.setIndex(f);
    return group(mesh(g, plain('red', 0xd2553f, { roughness: 0.58 })));
  })();
  const all = [[card, 0.68, -1.05, -1.15, 0.05, -0.3, 0.26, 0.08], [rack, 0.78, -1.5, 1.4, 0.05, 0.42, 0.42, 0.05], [centre, 0.96, 1.36, 0.92, 0.05, 0.3, -0.42, -0.03], [heart, 0.78, 1.3, -1.62, 0.1, 0.1, -0.32, -0.14]].map(([thing, size, x, y, z, rx, ry, rz], i) => { thing.scale.setScalar(size); return { seat: group(thing), x, y, z, rx, ry, rz, i }; });
  const node = group(...all.map((c) => c.seat)); node.scale.setScalar(0.94); node.position.set(-0.24, 0.26, 0);
  return { node, tick(w) { for (const { seat, x, y, z, rx, ry, rz, i } of all) { seat.position.set(x + 0.04 * drift(w, 0.23, i * 2), y + 0.08 * drift(w, 0.31, i * 1.7), z + 0.06 * drift(w, 0.4, i)); seat.rotation.set(rx + 0.05 * drift(w, 0.27, i * 1.3), ry + 0.12 * drift(w, 0.25, i * 2.1), rz + 0.03 * drift(w, 0.21, i * 3)); } } };
};
// Contact: the ways to reach us, as the page gives them: a letter in its open envelope, a phone with a conversation on it, and the
// pin that marks an address.
MAKE.reach = ({ mesh, group, turned, box, slab, mat }) => {
  const plain = (name, color, extra) => mat(name, { color: new Color(color), roughness: 0.62, bumpScale: 0, ...extra });
  const white = plain('white', 0xfffdfa); const blue = plain('blue', 0x3c78be); const deep = plain('deep', 0x336aab); const light = plain('blue', 0x4f8ace); const sky = plain('blue', 0xc3d7f1); const grey = plain('grey', 0xd9dfea); const slate = plain('slate', 0x2e3950); const orange = plain('orange', 0xe58a4e);
  const flat = (m) => { m.castShadow = false; return m; };
  const outline = (points) => { const s = new Shape(); points.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; };
  const plate = (w, h, r) => { const s = new Shape(); const x = w / 2; const y = h / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5); return s; };
  const letter = (() => {
    const flap = mesh(slab(outline([[-1.46, 0], [1.46, 0], [0.14, 1.02], [-0.14, 1.02]]), 0.03, 0.03), sky, [0, 0.96, -0.05]); flap.rotation.x = -0.3;
    const rule = (w, y, m = grey) => flat(mesh(box(w, 0.08, 0.03, 0.013), m, [-1.02 + w / 2, y, 0.16]));
    return group(mesh(box(3.0, 2.0, 0.1, 0.04), deep), flap, mesh(box(2.6, 1.9, 0.06, 0.025), white, [0, 0.66, 0.11]), rule(0.8, 1.32, blue), rule(2.04, 1.06), rule(2.04, 0.84), rule(1.4, 0.62),
      mesh(slab(outline([[-1.47, -0.97], [1.47, -0.97], [1.47, 0.95], [0.1, -0.1], [-0.1, -0.1], [-1.47, 0.95]]), 0.05, 0.03), blue, [0, 0, 0.18]),
      mesh(slab(outline([[-1.4, -0.95], [1.4, -0.95], [0.12, 0.04], [-0.12, 0.04]]), 0.03, 0.03), light, [0, 0, 0.27]));
  })();
  const phone = (() => {
    const says = (w, h, x, y, m) => flat(mesh(slab(plate(w, h, 0.1), 0.03, 0.012), m, [x, y, 0.17]));
    return group(mesh(slab(plate(1.24, 2.4, 0.2), 0.12, 0.04), slate), flat(mesh(slab(plate(1.08, 2.24, 0.14), 0.01, 0.006), sky, [0, 0, 0.158])), says(0.66, 0.32, -0.14, 0.66, white), says(0.7, 0.32, 0.12, 0.2, blue), says(0.56, 0.32, -0.19, -0.26, white), flat(mesh(slab(plate(0.86, 0.2, 0.09), 0.02, 0.01), white, [0, -0.86, 0.17])), flat(mesh(turned([[0, 0], [0.07, 0], [0.07, 0.03, 0.01], [0, 0.03]], 24), orange, [0.32, -0.86, 0.2], [Math.PI / 2, 0, 0])));
  })();
  const pin = (() => {
    const R = 0.62; const TIP = -1.25; const lean = Math.asin(R / -TIP); const line = [new Vector2(0, TIP), new Vector2(0.035, TIP + 0.03)];
    for (let i = 0; i <= 64; i += 1) { const a = -lean + (i / 64) * (Math.PI / 2 + lean); line.push(new Vector2(Math.max(Math.cos(a) * R, 0), Math.sin(a) * R)); }
    const eye = mesh(new SphereGeometry(0.27, 48, 32), white, [0, 0.02, 0.5]); eye.scale.z = 0.5; eye.castShadow = false;
    return group(mesh(new LatheGeometry(line, 96), plain('red', 0xd2553f, { roughness: 0.56 })), eye);
  })();
  const all = [[letter, 0.98, -1.0, -0.3, 0.05, -0.16, 0.3, 0.09], [phone, 0.98, 1.62, 1.12, 0.05, -0.12, -0.36, -0.1], [pin, 0.9, 1.5, -1.42, 0.1, 0.12, -0.2, -0.1]].map(([thing, size, x, y, z, rx, ry, rz], i) => { thing.scale.setScalar(size); return { seat: group(thing), x, y, z, rx, ry, rz, i }; });
  const node = group(...all.map((c) => c.seat)); node.scale.setScalar(0.94); node.position.set(-0.2, 0.22, 0);
  return { node, tick(w) { for (const { seat, x, y, z, rx, ry, rz, i } of all) { seat.position.set(x + 0.04 * drift(w, 0.23, i * 2), y + 0.08 * drift(w, 0.31, i * 1.7), z + 0.06 * drift(w, 0.4, i)); seat.rotation.set(rx + 0.05 * drift(w, 0.27, i * 1.3), ry + 0.12 * drift(w, 0.25, i * 2.1), rz + 0.03 * drift(w, 0.21, i * 3)); } } };
};
export const NAMES = Object.keys(MAKE);
// The sheet each lies on (the pages' front matter), and that sheet's colour with the sun taken out of it, for the shadow.
export const PAPER = { 'cells-thal': 'cream', 'cells-sickle': 'apricot', 'nerve-muscle': 'teal', partners: 'butter', reach: 'apricot' };
const SHADE = { cream: 0x8a5a36, apricot: 0x7d4521, teal: 0x2e5f5b, butter: 0x85592a };

// ---- The sheet they hang over: the home page's slides' own (hero-objects.js, stage) ------------------------------------------------
const SPAN = 7; // the square's side, in the scenes' own units
export function scene(canvas, name, options = {}) {
  if (!MAKE[name]) return null;
  let renderer;
  try { renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true, ...options }); } catch { return null; }
  if (!canShade(renderer)) { renderer.dispose(); return null; }
  renderer.outputColorSpace = SRGBColorSpace; renderer.toneMapping = NoToneMapping; renderer.setClearColor(0, 0); renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = VSMShadowMap;
  const world = new Scene(); const camera = new PerspectiveCamera(26, 1, 1, 40);
  camera.position.set(0, -0.9, SPAN / 2 / Math.tan((13 * Math.PI) / 180)); camera.lookAt(0, 0, 0);
  world.add(new HemisphereLight(0xffffff, 0xffe6d0, 2.35));
  const sun = new DirectionalLight(0xfff6ea, 1.9); sun.position.set(-5.2, 6.2, 9.4); sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -5.4, right: 5.4, top: 5.4, bottom: -5.4, near: 1, far: 26 }); sun.shadow.mapSize.set(options.shadow ?? 1024, options.shadow ?? 1024); sun.shadow.radius = 14; sun.shadow.blurSamples = 25; sun.shadow.bias = -0.0012; sun.shadow.normalBias = 0.05;
  world.add(sun);
  const page = new Mesh(new PlaneGeometry(SPAN * 1.6, SPAN * 1.6), new ShadowMaterial({ color: SHADE[PAPER[name]], opacity: 0.28 })); page.receiveShadow = true; page.position.z = -0.75; world.add(page);
  const made = MAKE[name](kit()); const seat = new Group(); seat.add(made.node); world.add(seat); let side = 0; let right = null;
  return {
    renderer,
    size(px) { if (px === side) return; side = px; renderer.setSize(px, px, false); },
    draw(t = Infinity, leanX = 0, leanY = 0) { const w = Number.isFinite(t) ? Math.max(t, 0) : 0; made.tick(w); seat.rotation.set(leanY, leanX, 0); seat.position.set(0, 0.06 * drift(w, 0.5, 0.4), 0.12 * drift(w, 0.38, 1.1)); renderer.render(world, camera); return (right ??= shadeIsRight(renderer)); },
    dispose() { renderer.dispose(); },
  };
}

// ---- On the page: <div class="cut open-cut" data-scene="cells-thal"><img …still…></div> ------------------------------------------
// The picture is the finished piece and stays in sight until the drawing of the same moment lies over it; it comes back if drawing
// is slow or lost.
export function mount(host, options = {}) {
  const root = document.documentElement;
  if (!root.classList.contains('folds')) { host.classList.add('is-still'); return null; } // layout.njk: no WebGL 2, less motion asked for, or data being saved
  const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true');
  let piece = null; try { piece = scene(canvas, host.dataset.scene, options); } catch { /* the picture stays */ }
  if (!piece) { host.classList.add('is-still'); return null; }
  const point = { x: 0, y: 0 }; const lean = { x: 0, y: 0 };
  let raf = 0; let last = 0; let seen = false; let slow = 0; let done = false; let clock = 0;
  const still = () => { done = true; cancelAnimationFrame(raf); canvas.remove(); host.classList.remove('is-live'); host.classList.add('is-still'); piece.dispose(); };
  // At the screen's own sharpness, two device pixels to one of the page's at most.
  const measure = () => { const px = Math.round(Math.min(host.clientWidth * Math.min(window.devicePixelRatio || 1, 2), 1800)); if (!px || done) return; piece.size(px); if (!piece.draw(clock / 1000, lean.x, lean.y)) still(); };
  function frame(now) {
    raf = 0; if (done || !seen) { last = 0; return; }
    const gap = last ? now - last : 16; last = now;
    if (gap > 50 && gap < 400 && (slow += 1) > 12) { still(); return; } // too much for this device
    if (gap <= 50) slow = Math.max(slow - 0.25, 0);
    clock += Math.min(gap, 50); const k = 1 - Math.exp(-Math.min(gap, 50) / 180); lean.x += (point.x - lean.x) * k; lean.y += (point.y - lean.y) * k;
    piece.draw(clock / 1000, lean.x, lean.y); raf = requestAnimationFrame(frame);
  }
  const wake = () => { if (!raf && !done) raf = requestAnimationFrame(frame); };
  canvas.addEventListener('webglcontextlost', (event) => { event.preventDefault(); still(); });
  host.append(canvas); measure(); if (done) return null; host.classList.add('is-live');
  new ResizeObserver(measure).observe(host);
  new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; if (seen) wake(); }, { threshold: 0.15 }).observe(host);
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener('pointermove', (event) => { if (!seen) return; point.x = (event.clientX / window.innerWidth - 0.5) * 0.14; point.y = (event.clientY / window.innerHeight - 0.5) * 0.08; }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => { point.x = 0; point.y = 0; });
  }
  return piece;
}
