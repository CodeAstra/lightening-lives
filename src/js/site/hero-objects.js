// The 3D objects on the home page's slides (29 December 2026, the user: "i want slide which says 'Low Cost per Test' etc with
// some 3d elements"; DESIGN.md, "The slides"). The opening has a helix with one letter changed and the sickled cell that makes.
// Then one to a reason: a rupee coin, a clock, tiles that join, a sample card with its drops, a PCR tube and a PCR machine. They are solid, where a page's cut piece is a sheet, but they belong to the same
// table: matte, in the site's blue and its papers, lit by the same sun from the upper left, each over its own soft shadow.
//
// One renderer draws them all, off the page, and copies each picture to its slide's own canvas, so the two slides seen
// while one slides over the other can both move. It is a script of its own (site-hero.js), fetched once the page has
// loaded and only where the pieces may move (layout.njk, .folds). Everywhere else, and until it arrives, the finished
// picture in the slide is what is seen (scripts/paper-stills.mjs draws it with this file).
import {
  BoxGeometry, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color, CylinderGeometry, DirectionalLight, DoubleSide, ExtrudeGeometry, Float32BufferAttribute, Group, InstancedMesh,
  HemisphereLight, LatheGeometry, Mesh, MeshStandardMaterial, NoToneMapping, Object3D, PerspectiveCamera, PlaneGeometry, RepeatWrapping,
  SRGBColorSpace, Scene, ShadowMaterial, Shape, SphereGeometry, TubeGeometry, Vector2, Vector3, VSMShadowMap, WebGLRenderer,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { canShade, shadeIsRight } from './shade.js';

const TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const out = (t) => 1 - (1 - clamp(t)) ** 4;
// Lands a little past its place and settles, as a thing set down does.
const land = (t) => { const u = clamp(t); return u === 1 ? 1 : 1 - Math.exp(-6.2 * u) * Math.cos(7.4 * u); };

const INK = { blue: 0x3c78be, deep: 0x24568f, pale: 0xfff3e2, white: 0xfffdfa, orange: 0xe58a4e, butter: 0xffd98f, teal: 0x6fb9af, red: 0xc2452f, dried: 0x9a3a2c, slate: 0x2e3950, grey: 0xd9dfea };

// ---- What the objects are made of ---------------------------------------------------------------------------------
export function kit() { // scripts/paper/drawings.mjs makes its own things of it too
  // A paper's grain, as a bump.
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'); const img = g.createImageData(128, 128); let seed = 7;
  for (let i = 0; i < img.data.length; i += 4) { seed = (seed * 16807) % 2147483647; const v = 150 + (seed % 90); img.data[i] = v; img.data[i + 1] = v; img.data[i + 2] = v; img.data[i + 3] = 255; }
  g.putImageData(img, 0, 0);
  const grain = new CanvasTexture(c); grain.wrapS = RepeatWrapping; grain.wrapT = RepeatWrapping; grain.repeat.set(5, 5);
  const made = new Map();
  const mat = (name, extra) => {
    const key = name + JSON.stringify(extra ?? '');
    if (!made.has(key)) made.set(key, new MeshStandardMaterial({ color: new Color(INK[name]), roughness: 0.62, metalness: 0, bumpMap: grain, bumpScale: 0.35, ...extra }));
    return made.get(key);
  };
  const mesh = (geometry, material, at = [0, 0, 0], turn = [0, 0, 0]) => { const m = new Mesh(geometry, typeof material === 'string' ? mat(material) : material); m.position.set(...at); m.rotation.set(...turn); m.castShadow = true; m.receiveShadow = true; return m; };
  const group = (...parts) => { const n = new Group(); if (parts.length) n.add(...parts); return n; };
  // A turned shape whose corners are rounded and whose flats stay flat: points [radius, height, corner's radius].
  const turned = (points, segments = 96) => {
    const line = [];
    points.forEach(([x, y, r = 0], i) => {
      const p = new Vector2(x, y); const a = points[i - 1]; const b = points[i + 1];
      if (!r || !a || !b) { line.push(p); return; }
      const from = new Vector2(a[0], a[1]).sub(p); const to = new Vector2(b[0], b[1]).sub(p);
      const s = p.clone().addScaledVector(from.clone().normalize(), Math.min(r, from.length() * 0.49)); const e = p.clone().addScaledVector(to.clone().normalize(), Math.min(r, to.length() * 0.49));
      line.push(s.clone().addScaledVector(from.clone().normalize(), 0.004), s);
      for (let k = 1; k < 6; k += 1) { const t = k / 6; line.push(new Vector2((1 - t) ** 2 * s.x + 2 * t * (1 - t) * p.x + t * t * e.x, (1 - t) ** 2 * s.y + 2 * t * (1 - t) * p.y + t * t * e.y)); }
      line.push(e, e.clone().addScaledVector(to.clone().normalize(), 0.004));
    });
    return new LatheGeometry(line, segments);
  };
  const box = (w, h, d, r = 0.08) => new RoundedBoxGeometry(w, h, d, 4, r);
  // A flat shape with some thickness, its edges eased.
  const slab = (shape, depth, ease = 0.03) => new ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: ease, bevelSize: ease, bevelSegments: 3, curveSegments: 40 });
  // A round cell, dimpled in the middle: the home page's own, in the round.
  const cell = (r) => { const g = new LatheGeometry(Array.from({ length: 49 }, (_, i) => { const a = -Math.PI / 2 + (i / 48) * Math.PI; const x = Math.cos(a) * r; const thick = 0.36 * (0.2 + 1.35 * (x / r) ** 2 - 0.55 * (x / r) ** 6); return new Vector2(Math.max(x, 0), Math.sin(a) * r * thick * 1.25); }), 64); return g; };
  return { mat, mesh, group, turned, box, slab, cell };
}

// ---- The seven -----------------------------------------------------------------------------------------------------
// Each gives { node, tick(t) }: t is seconds since its slide was shown. At rest (the picture) t is Infinity.
const MAKE = {
  // The opening: a helix of DNA too long for the sheet, one of its letters changed, and what that letter does: a sickled cell, in the
  // same red, among round ones. It comes in from the sheet's right edge, or on a tall sheet crosses it, clear of the menu, the words
  // and the rail. It has no arrival, for its picture is on the page before it is: it takes over from that.
  opening({ mesh, group, mat, box }) {
    // The helix: DNA as it is built. Right-handed, ten and a half pairs to a turn, a turn 1.7 times as long as it is wide, and the two
    // strands not opposite each other, so that a wide groove and a narrow one follow each other along it. Each strand is a smooth
    // ribbon of a backbone. Each pair is two flat bases lying across the axis, the larger of the two (A or G) reaching past the middle
    // to the smaller (T or C), a little light between them. It turns as one body, so it is made once.
    const W = 0.47; const PITCH = W * 2 * 1.7; const TURNS_ = 2.95; const LONG = PITCH * TURNS_; const PAIRS = Math.round(TURNS_ * 10.5); const GROOVE = Math.PI * 0.76; const STEPS = 280; const TUBE = 18; const CHANGED = 14;
    const place = (s, a, target) => target.set(Math.cos(a) * W, (s - 0.5) * LONG, Math.sin(a) * W);
    const angle = (s) => -(s * LONG / PITCH) * TAU;
    const cap = (i) => Math.sqrt(1 - (1 - clamp(Math.min(i, STEPS - i) / 4)) ** 2); // a strand's ends are round
    const turning = group(); const dna = group(turning);
    const a = new Vector3(); const b = new Vector3(); const way = new Vector3(); const n = new Vector3(); const o = new Vector3(); const p = new Vector3();
    for (const side of [0, 1]) {
      const path = Array.from({ length: STEPS + 1 }, (_, i) => place(i / STEPS, angle(i / STEPS) + side * GROOVE, new Vector3()));
      const at = new Float32Array((STEPS + 1) * (TUBE + 1) * 3); const nm = new Float32Array(at.length); const f = [];
      for (let i = 0; i <= STEPS; i += 1) {
        way.copy(path[Math.min(i + 1, STEPS)]).sub(path[Math.max(i - 1, 0)]).normalize(); n.set(path[i].x, 0, path[i].z).normalize(); o.crossVectors(way, n);
        const r = Math.max(cap(i), 0.001);
        for (let j = 0; j <= TUBE; j += 1) { const e = (j / TUBE) * TAU; const c = Math.cos(e); const d = Math.sin(e); const q = (i * (TUBE + 1) + j) * 3; p.copy(path[i]).addScaledVector(n, c * 0.07 * r).addScaledVector(o, d * 0.12 * r); at[q] = p.x; at[q + 1] = p.y; at[q + 2] = p.z; p.set(0, 0, 0).addScaledVector(n, c / 0.07).addScaledVector(o, d / 0.12).normalize(); nm[q] = p.x; nm[q + 1] = p.y; nm[q + 2] = p.z; }
      }
      for (let i = 0; i < STEPS; i += 1) for (let j = 0; j < TUBE; j += 1) { const q = i * (TUBE + 1) + j; f.push(q, q + 1, q + TUBE + 1, q + 1, q + TUBE + 2, q + TUBE + 1); }
      const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(at, 3)); g.setAttribute('normal', new Float32BufferAttribute(nm, 3)); g.setIndex(f);
      turning.add(mesh(g, mat(side ? 'pale' : 'blue', { bumpScale: 0, roughness: 0.5 })));
    }
    // The bases: A butter, C cream, G teal, T light blue, each across from its own partner, and red for the pair that is changed.
    const BASE = 0.42; const bases = new InstancedMesh(box(BASE, 0.094, 0.25, 0.04), mat('white', { bumpScale: 0, roughness: 0.56, color: new Color(0xffffff) }), PAIRS * 2); bases.castShadow = true; bases.receiveShadow = true; bases.frustumCulled = false; turning.add(bases);
    const LETTERS = [0xffcf7d, 0xfff0db, 0x6fb9af, 0x7aa9e0].map((c) => new Color(c)); const RED = new Color(INK.red); const ORDER = [0, 2, 1, 3, 2, 0, 3, 1, 1, 2, 0, 3]; const ghost = new Object3D();
    for (let i = 0; i < PAIRS; i += 1) {
      const l = ORDER[i % 12]; const s = 0.014 + (0.972 * (i + 0.5)) / PAIRS; const g = angle(s); place(s, g, a); place(s, g + GROOVE, b); way.copy(b).sub(a); const long = way.length(); way.normalize();
      const meet = long * (l % 2 ? 0.43 : 0.57); const thick = i === CHANGED ? 1.35 : 1; // where the two bases meet, measured from the first strand
      [[0, meet - 0.018, l], [meet + 0.018, long, 3 - l]].forEach(([from, to, letter], h) => { ghost.position.copy(a).addScaledVector(way, (from + to) / 2); ghost.rotation.set(0, Math.atan2(-way.z, way.x), 0); ghost.scale.set((to - from) / BASE, thick, thick); ghost.updateMatrix(); bases.setMatrixAt(i * 2 + h, ghost.matrix); bases.setColorAt(i * 2 + h, i === CHANGED ? RED : LETTERS[letter]); });
    }
    // The sickled cell: a crescent, thick along its spine and drawn out to a point at each end.
    const sickle = (() => {
      const U = 96; const V = 32; const A = 1.14; const C = 1.1; const at3 = []; const faces = [];
      for (let u = 0; u <= U; u += 1) { const s = (u / U) * 2 - 1; const a = s * A; const w = 0.335 * Math.max(1 - s * s, 0) ** 0.88 + 0.014;
        for (let v = 0; v <= V; v += 1) { const b = (v / V) * TAU; const r = C + Math.cos(b) * w * (Math.cos(b) < 0 ? 0.82 : 1); const dent = 1 - 0.6 * Math.exp(-((Math.cos(b) / 0.45) ** 2)) * (1 - s * s); at3.push(Math.cos(a) * r - C, Math.sin(a) * r, Math.sin(b) * w * 0.72 * dent); } }
      for (let u = 0; u < U; u += 1) for (let v = 0; v < V; v += 1) { const i = u * (V + 1) + v; faces.push(i, i + V + 1, i + 1, i + 1, i + V + 1, i + V + 2); }
      const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(at3, 3)); g.setIndex(faces); g.computeVertexNormals();
      return group(mesh(g, mat('red', { side: DoubleSide, roughness: 0.5, bumpScale: 0 })));
    })();
    // The round ones: red cells as they should be, dimpled on both sides, in a softer red so that the sickled one is seen first.
    const disc = (() => { const line = []; for (let i = 0; i <= 64; i += 1) { const e = -Math.PI / 2 + (i / 64) * Math.PI; const x = Math.cos(e); const z = Math.sqrt(Math.max(1 - x * x, 0)) * (0.1 + 1.0 * x * x - 0.56 * x ** 4) * 0.86; line.push(new Vector2(Math.max(x, 0), Math.sign(Math.sin(e)) * z)); } return new LatheGeometry(line, 72); })();
    const round = [0.52, 0.4, 0.46, 0.34, 0.38, 0.27].map((r, i) => { const m = mesh(disc, mat('red', { color: new Color(i % 3 === 1 ? 0xe58f78 : 0xe07f68), roughness: 0.6, bumpScale: 0 })); m.scale.setScalar(r); return group(m); });
    // Where each stands, on a wide sheet and on a tall one: x, y, z, and for the helix and the sickled cell how it lies and how large.
    const wide = { helix: [2.25, 1.3, 0.35, -1.0], sickle: [1.86, -1.44, 0.9, 0.82], round: [[-1.35, 1.75, 0.5], [0.42, 2.12, 0.2], [3.06, -0.62, 0.1], [-1.72, -2.3, 0.2], [0.2, -1.86, 0.3], [-0.42, 2.46, -0.2]] };
    const tall = { helix: [0, 0.35, 0.3, -1.12], sickle: [1.45, -1.32, 1.0, 0.76], round: [[-1.75, 1.85, 0.4], [-0.3, -1.75, 0.3], [2.75, -0.75, 0.1], [-1.9, -2.05, 0.2], [0.35, 2.2, 0.1], [-2.95, 2.2, -0.1]] };
    const node = group(dna, sickle, ...round);
    return { node, arrived: true, tick(t, isTall) {
      const w = Number.isFinite(t) ? Math.max(t, 0) : 0; const p0 = isTall ? tall : wide; const s = isTall ? 1.76 : 2.0;
      dna.position.set(p0.helix[0], p0.helix[1], p0.helix[2]); dna.rotation.set(0.1, 0, p0.helix[3]); dna.scale.setScalar(s); turning.rotation.y = w * 0.16; // the changed letter faces the reader while the slide is read
      sickle.position.set(p0.sickle[0], p0.sickle[1] + 0.12 * Math.sin(w * 0.7), p0.sickle[2] + 0.15 * Math.sin(w * 0.5)); sickle.rotation.set(0.34 + 0.16 * Math.sin(w * 0.55), -0.5 + 0.38 * Math.sin(w * 0.42), -0.34 + 0.12 * Math.sin(w * 0.36)); sickle.scale.setScalar(p0.sickle[3]);
      round.forEach((c, i) => { const [x, y, z] = p0.round[i]; c.position.set(x + 0.1 * Math.sin(w * 0.33 + i * 2), y + 0.16 * Math.sin(w * 0.47 + i * 1.7), z + 0.1 * Math.sin(w * 0.6 + i)); c.rotation.set(1.12 + 0.3 * Math.sin(w * 0.4 + i * 1.3), 0, 0.42 - 0.27 * i + 0.35 * Math.sin(w * 0.31 + i * 3)); c.scale.setScalar(isTall ? 0.86 : 1); });
    } };
  },

  // Low cost per test: a rupee coin, which turns over once as it arrives.
  coin({ mesh, group, turned, slab }) {
    const rupee = () => {
      const bar = (y, a = -0.62, b = 0.66) => { const s = new Shape(); s.moveTo(a, y - 0.085); s.lineTo(b, y - 0.085); s.lineTo(b, y + 0.085); s.lineTo(a, y + 0.085); s.closePath(); return s; };
      const bowl = new Shape(); bowl.moveTo(-0.62, 0.885); bowl.lineTo(-0.1, 0.885); bowl.absarc(-0.1, 0.39, 0.495, Math.PI / 2, -Math.PI / 2, true); bowl.lineTo(-0.62, -0.105); bowl.lineTo(-0.62, 0.065); bowl.lineTo(-0.1, 0.065); bowl.absarc(-0.1, 0.39, 0.325, -Math.PI / 2, Math.PI / 2, false); bowl.lineTo(-0.62, 0.715); bowl.closePath();
      const leg = new Shape(); leg.moveTo(-0.62, 0.02); leg.lineTo(-0.38, 0.02); leg.lineTo(0.5, -0.98); leg.lineTo(0.24, -0.98); leg.lineTo(-0.62, -0.02); leg.closePath();
      return group(...[bar(0.8), bar(0.4), bowl, leg].map((s) => mesh(slab(s, 0.07), 'pale')));
    };
    const coin = (r, face) => {
      const body = mesh(turned([[0, -0.17], [r * 0.8, -0.17, 0.03], [r * 0.83, -0.25, 0.04], [r, -0.25, 0.08], [r, 0.25, 0.08], [r * 0.83, 0.25, 0.04], [r * 0.8, 0.17, 0.03], [0, 0.17]]), face, [0, 0, 0], [Math.PI / 2, 0, 0]);
      const front = rupee(); front.position.z = 0.18; front.scale.set(r * 0.62, r * 0.62, 1);
      const back = rupee(); back.position.z = -0.18; back.rotation.y = Math.PI; back.scale.set(r * 0.62, r * 0.62, 1);
      return group(body, front, back);
    };
    const big = coin(1.72, 'blue'); const one = coin(0.62, 'orange'); const two = coin(0.48, 'butter');
    big.position.set(-0.1, 0.1, 0.5); one.position.set(1.85, 1.35, 0.2); two.position.set(-1.75, -1.55, 0.7);
    return { node: group(big, one, two), tick(t) {
      const e = out(t / 1.9); const w = Number.isFinite(t) ? t : 0;
      big.rotation.set(0.16 + 0.06 * Math.sin(w * 0.7), -0.5 - (1 - e) * TAU + 0.32 * Math.sin(w * 0.55), 0.1);
      one.rotation.set(0.2, 0.5 + (1 - e) * 5 + w * 0.5, -0.2); two.rotation.set(-0.2, -0.6 - (1 - e) * 5 - w * 0.6, 0.2);
      one.position.y = 1.35 + 0.1 * Math.sin(w * 0.9); two.position.y = -1.55 + 0.1 * Math.sin(w * 0.8 + 2);
    } };
  },

  // Same-day results: a clock whose hands run through a working day and then keep time.
  clock({ mesh, group, turned, box }) {
    const body = mesh(turned([[0, -0.36], [1.7, -0.36, 0.12], [1.92, -0.1, 0.2], [1.92, 0.3, 0.12], [1.66, 0.34, 0.06], [1.62, 0.16, 0.03], [0, 0.16]]), 'blue', [0, 0, 0], [Math.PI / 2, 0, 0]);
    const dial = mesh(new CylinderGeometry(1.62, 1.62, 0.04, 96), 'pale', [0, 0, 0.17], [Math.PI / 2, 0, 0]);
    const marks = Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * TAU; const big = i % 3 === 0; const r = big ? 1.27 : 1.34; return mesh(box(big ? 0.13 : 0.08, big ? 0.32 : 0.17, 0.07, 0.03), big ? 'slate' : 'blue', [Math.sin(a) * r, Math.cos(a) * r, 0.22], [0, 0, -a]); });
    const hand = (w, l, z, colour) => group(mesh(box(w, l, 0.08, 0.035), colour, [0, l / 2 - 0.16, z]));
    const hour = hand(0.17, 0.98, 0.3, 'slate'); const minute = hand(0.12, 1.36, 0.4, 'orange');
    const cap = mesh(turned([[0, -0.1], [0.17, -0.1, 0.02], [0.17, 0.1, 0.05], [0, 0.1]], 32), 'orange', [0, 0, 0.42], [Math.PI / 2, 0, 0]);
    const bell = (x) => group(mesh(turned([[0, 0], [0.5, 0, 0.04], [0.47, 0.2, 0.2], [0.26, 0.42, 0.2], [0, 0.46]], 48), 'orange'), mesh(new SphereGeometry(0.1, 20, 14), 'deep', [0, 0.5, 0]), mesh(new CylinderGeometry(0.07, 0.07, 0.4, 16), 'deep', [0, -0.12, 0]));
    const bells = [-1, 1].map((x) => { const b = bell(); b.position.set(x * 1.06, 1.72, 0); b.rotation.z = -x * 0.55; return b; });
    const foot = (x) => mesh(new CylinderGeometry(0.13, 0.09, 0.62, 24), 'deep', [x * 1.18, -1.82, 0], [0, 0, x * 0.56]);
    const node = group(group(body, dial, ...marks, hour, minute, cap, ...bells, foot(-1), foot(1)));
    return { node, tick(t) {
      const w = Number.isFinite(t) ? t : 0; const day = 9 + 7.17 * (Number.isFinite(t) ? smooth(0.35, 2.9, t) : 1) + w * 0.012;
      hour.rotation.z = -(day / 12) * TAU; minute.rotation.z = -day * TAU;
      node.children[0].rotation.set(0.12 + 0.05 * Math.sin(w * 0.6), 0.44 - (1 - out(t / 1.6)) * 1.5 + 0.16 * Math.sin(w * 0.5), -0.05); node.children[0].position.z = 0.5;
    } };
  },

  // Easy to scale and adapt: one tile with a dried spot on it, and round it the others, which keep joining.
  platform({ mesh, group, slab, turned }) {
    const R = 0.8; const hex = (r) => { const s = new Shape(); for (let i = 0; i < 6; i += 1) { const a = (i / 6) * TAU + TAU / 12; const p = [Math.cos(a) * r, Math.sin(a) * r]; if (i) s.lineTo(...p); else s.moveTo(...p); } s.closePath(); return s; };
    const tile = slab(hex(R - 0.13), 0.3, 0.08); const step = R * Math.sqrt(3);
    const places = [[0, 0]]; const ring1 = [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]]; places.push(...ring1, [2, -1], [-1, 2], [1, 1], [-2, 1], [-1, -1]);
    const colours = ['blue', 'orange', 'butter', 'teal', 'pale', 'red', 'butter', 'teal', 'orange', 'blue', 'butter', 'pale'];
    const tiles = places.map(([q, r], i) => { const m = group(mesh(tile, colours[i])); m.position.set((q + r / 2) * step, r * R * 1.5, 0); m.userData = { x: m.position.x, y: m.position.y }; return m; });
    tiles[0].add(mesh(turned([[0, -0.05], [0.43, -0.05], [0.43, 0.05, 0.03], [0, 0.05]], 48), 'pale', [0, 0, 0.4], [Math.PI / 2, 0, 0]), mesh(new CylinderGeometry(0.3, 0.3, 0.03, 48), 'dried', [0, 0, 0.455], [Math.PI / 2, 0, 0]));
    const inner = group(...tiles); const node = group(inner);
    return { node, tick(t) {
      const w = Number.isFinite(t) ? t : 0;
      tiles.forEach((m, i) => {
        const k = Number.isFinite(t) ? clamp((t - 0.15 - i * 0.13) / 0.8) : 1; const e = land(k); const far = 1 + (1 - out(k)) * 0.3; const { x, y } = m.userData;
        m.position.set(x * far, y * far, (1 - e) * 2.4 + 0.16 * Math.sin(w * 1.1 - Math.hypot(x, y) * 0.9)); m.rotation.set((1 - out(k)) * 1.8, (1 - out(k)) * -1.2, 0); m.scale.setScalar(Math.max(0.001, clamp(k * 4)));
      });
      inner.rotation.set(-0.62 + 0.05 * Math.sin(w * 0.6), 0.34 + 0.1 * Math.sin(w * 0.45), 0.16 + 0.05 * Math.sin(w * 0.3)); inner.position.set(0.1, 0, 0.7); inner.scale.setScalar(0.88);
    } };
  },

  // Simple blood collection: the card's four places are filled, a drop at a time.
  sample({ mesh, group, box, turned, mat }) {
    const X = [-1.2, -0.4, 0.4, 1.2]; const Y = -0.36;
    const card = mesh(box(3.7, 2.5, 0.1, 0.05), 'white');
    const head = mesh(box(3.7, 0.52, 0.14, 0.05), 'blue', [0, 1.0, 0]);
    const lines = [mesh(box(1.5, 0.09, 0.03, 0.014), 'grey', [-0.86, 0.46, 0.055]), mesh(box(1.0, 0.09, 0.03, 0.014), 'grey', [-1.11, 0.24, 0.055])];
    const bars = Array.from({ length: 13 }, (_, i) => mesh(new BoxGeometry(i % 3 ? 0.03 : 0.06, 0.34, 0.02), 'slate', [0.72 + i * 0.075, 0.36, 0.055]));
    const dash = new BoxGeometry(0.1, 0.025, 0.02);
    const rings = X.flatMap((x) => Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * TAU; return mesh(dash, 'blue', [x + Math.cos(a) * 0.33, Y + Math.sin(a) * 0.33, 0.055], [0, 0, a + Math.PI / 2]); }));
    const spots = X.map((x) => { const s = mesh(new CylinderGeometry(0.27, 0.275, 0.02, 48), 'dried', [x, Y, 0.06], [Math.PI / 2, 0, 0]); s.castShadow = false; s.receiveShadow = false; return s; });
    const bead = turned([[0, -0.3], [0.13, -0.29, 0.06], [0.245, -0.16, 0.09], [0.245, 0.02, 0.1], [0.12, 0.27, 0.12], [0.03, 0.47, 0.05], [0, 0.5]], 40);
    const drop = mesh(bead, mat('red', { roughness: 0.22, bumpScale: 0 }));
    const node = group(group(card, head, ...lines, ...bars, ...rings, ...spots, drop));
    const STEP = 1.22; const FIRST = 0.85;
    return { node, tick(t) {
      const w = Number.isFinite(t) ? t : 0; const at = Number.isFinite(t) ? (t - FIRST) / STEP : 2.42; const n = Math.floor(at);
      spots.forEach((s, i) => { const k = out((at - i - 0.62) / 0.7); s.visible = at > i + 0.62; s.scale.set(0.25 + 0.75 * k, 1, 0.25 + 0.75 * k); });
      const i = clamp(n, 0, 3); const f = clamp(at - i); drop.visible = at < 3.62;
      // It hangs over the next place, falls on to the card and is gone into it.
      const fall = clamp((f - 0.34) / 0.28) ** 2; const come = n < 0 ? out(clamp((t - 0.2) / 0.7)) : out(f / 0.3);
      drop.position.set(X[i], Y + 1.5 * (1 - fall) * 0.62, 0.32 + 1.3 * (1 - fall)); drop.scale.setScalar(Math.max(0.001, come * (f > 0.6 ? 1 - smooth(0.6, 0.68, f) : 1)));
      node.children[0].rotation.set(-0.42 + 0.05 * Math.sin(w * 0.6), 0.38 - (1 - out(t / 1.6)) * 1.3 + 0.1 * Math.sin(w * 0.5), 0.1); node.children[0].position.z = 0.35;
    } };
  },

  // No DNA extraction: a disc punched from a dried spot falls straight into the PCR tube.
  tube({ mesh, group, turned, mat }) {
    const glass = mat('grey', { color: new Color(0xd6e8fb), emissive: new Color(0x8fb8e6), emissiveIntensity: 0.32, transparent: true, opacity: 0.44, side: DoubleSide, depthWrite: false, roughness: 0.12, bumpScale: 0 });
    const wall = mesh(turned([[0, -2.12], [0.2, -2.1, 0.12], [0.34, -1.9, 0.12], [0.8, -0.1, 0.3], [0.84, 1.62, 0.05]], 80), glass); wall.renderOrder = 2; wall.receiveShadow = false;
    const lip = mesh(turned([[0.82, 1.5], [1.06, 1.5, 0.05], [1.06, 1.74, 0.05], [0.82, 1.74, 0.04], [0.82, 1.5]], 80), 'blue');
    const mix = mesh(turned([[0, -2.02], [0.16, -2.0, 0.1], [0.28, -1.84, 0.12], [0.63, -0.42, 0.04], [0, -0.42]], 64), mat('orange', { roughness: 0.3, bumpScale: 0 })); mix.receiveShadow = false;
    const lid = group(mesh(turned([[0, -0.1], [1.02, -0.1, 0.06], [1.02, 0.12, 0.08], [0, 0.12]], 64), 'blue'), mesh(turned([[0.62, -0.42], [0.76, -0.42, 0.05], [0.78, -0.1], [0.6, -0.1], [0.62, -0.42]], 64), 'deep'));
    lid.position.set(1.16, 0.06, 0); const hinge = group(lid, mesh(new BoxGeometry(0.36, 0.09, 0.34), 'blue', [0.12, 0.02, 0])); hinge.position.set(1.02, 1.6, 0);
    const disc = mesh(turned([[0, -0.07], [0.4, -0.07, 0.03], [0.4, 0.07, 0.03], [0, 0.07]], 48), 'dried'); const rim = mesh(turned([[0.36, -0.075], [0.43, -0.075, 0.02], [0.43, 0.075, 0.02], [0.36, 0.075]], 48), 'pale'); const punch = group(disc, rim);
    const inner = group(wall, lip, mix, hinge, punch); const node = group(inner);
    return { node, tick(t) {
      const w = Number.isFinite(t) ? t : 0; const e = out(t / 1.6); const loop = Number.isFinite(t) ? ((t - 0.7) % 5.2) / 5.2 : 0.2; const k = t < 0.7 ? 0 : loop;
      const y = k < 0.16 ? 3.0 + 0.1 * Math.sin(w * 2) : k < 0.34 ? 3.0 - 3.3 * ((k - 0.16) / 0.18) ** 2 : -0.3 - 0.62 * smooth(0.34, 0.6, k) + 0.05 * Math.sin(w * 1.7);
      punch.position.set(0, y, 0); punch.scale.setScalar(Math.max(0.001, k < 0.1 ? out(k / 0.1) : 1 - smooth(0.93, 0.995, k))); punch.rotation.set(0.5 + k * 5, 0, 0.35 + 0.2 * Math.sin(w));
      hinge.rotation.z = 0.72 + 0.05 * Math.sin(w * 0.8);
      inner.rotation.set(0.38, -0.35 - (1 - e) * 1.8 + 0.14 * Math.sin(w * 0.5), 0.2); inner.position.set(-0.15, -0.35, 0.6); inner.scale.setScalar(0.8);
    } };
  },

  // No big infrastructure: a PCR machine, the one a laboratory already has. Its lid closes and its run begins.
  cycler({ mesh, group, box, turned, mat }) {
    const body = mesh(box(3.3, 1.35, 3.0, 0.2), 'blue', [0, -0.5, 0]); const base = mesh(box(3.0, 0.2, 2.7, 0.08), 'slate', [0, -1.22, 0]);
    const deck = mesh(box(2.3, 0.14, 1.75, 0.05), 'grey', [0, 0.2, -0.32]);
    const wells = []; const cap = turned([[0, -0.08], [0.105, -0.08, 0.02], [0.105, 0.08, 0.03], [0, 0.08]], 20);
    for (let r = 0; r < 4; r += 1) for (let c = 0; c < 6; c += 1) wells.push(mesh(cap, ['pale', 'orange', 'pale', 'butter', 'pale', 'pale', 'orange'][(r * 6 + c * 5) % 7], [-0.88 + c * 0.352, 0.32, -0.88 + r * 0.37]));
    const lid = group(mesh(box(2.62, 0.5, 2.1, 0.17), 'pale', [0, 0.25, 1.05]), mesh(box(1.0, 0.13, 0.2, 0.05), 'orange', [0, 0.2, 2.13])); lid.position.set(0, 0.22, -1.38);
    const screen = mesh(box(1.7, 0.74, 0.06, 0.03), mat('slate', { roughness: 0.35, bumpScale: 0 }), [-0.52, -0.5, 1.5]);
    const curve = (lift) => new CatmullRomCurve3(Array.from({ length: 24 }, (_, i) => { const x = i / 23; return new Vector3(-1.24 + x * 1.44, -0.74 + 0.46 / (1 + Math.exp(-(x - lift) * 14)), 1.545); }));
    const line = (lift, colour) => { const g = new TubeGeometry(curve(lift), 90, 0.024, 8, false); const m = mesh(g, mat(colour, { emissive: new Color(INK[colour]), emissiveIntensity: 0.45, bumpScale: 0 })); m.castShadow = false; return m; };
    const lines = [line(0.4, 'orange'), line(0.58, 'butter'), line(0.74, 'teal')]; const all = lines.map((m) => m.geometry.index.count);
    const knob = (y, colour) => mesh(turned([[0, 0], [0.14, 0], [0.14, 0.09, 0.04], [0, 0.09]], 32), colour, [1.05, y, 1.49], [Math.PI / 2, 0, 0]);
    const inner = group(body, base, deck, ...wells, lid, screen, ...lines, knob(-0.3, 'orange'), knob(-0.7, 'pale')); const node = group(inner);
    return { node, tick(t) {
      const w = Number.isFinite(t) ? t : 0; const shut = Number.isFinite(t) ? smooth(1.1, 2.3, t) : 0.42; lid.rotation.x = -1.12 * (1 - shut);
      lines.forEach((m, i) => { const k = Number.isFinite(t) ? clamp((t - 2.2 - i * 0.35) / 2.6) : 1; m.geometry.setDrawRange(0, Math.floor((all[i] * k) / 48) * 48); });
      inner.rotation.set(0.5, -0.56 - (1 - out(t / 1.7)) * 1.6 + 0.12 * Math.sin(w * 0.45), 0); inner.position.set(-0.05, 0.2, 0.55); inner.scale.setScalar(0.86);
    } };
  },
};
// Each object's sheet, as its slide names it (index.njk): a shadow is the colour of the paper it falls on.
export const SHEETS = { opening: 'apricot', coin: 'sky', clock: 'butter', platform: 'apricot', sample: 'sky', tube: 'apricot', cycler: 'butter' };
export const OBJECTS = Object.keys(MAKE);

// ---- The table they stand over ---------------------------------------------------------------------------------------
const SPAN = 7; // the square's side, as the cut pieces' (fold.js)
const OFF = [-0.45, 0.1]; // an object stands up and to the left of the middle, for its shadow falls down and to the right
const PACE = 1.35; // an object's story is told a little faster than it was drawn, so that it ends before its slide does (hero.js, HOLD)
const SHADE = { warm: 0x7d4521, sky: 0x44598c }; // the sheet's own colour with the sun taken out of it
export function stage(options = {}) {
  let renderer;
  try { renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true, ...options }); } catch { return null; }
  if (!canShade(renderer)) { renderer.dispose(); return null; }
  renderer.outputColorSpace = SRGBColorSpace; renderer.toneMapping = NoToneMapping; renderer.setClearColor(0, 0);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = VSMShadowMap;
  const scene = new Scene(); const camera = new PerspectiveCamera(26, 1, 1, 40);
  camera.position.set(0, -0.9, SPAN / 2 / Math.tan((13 * Math.PI) / 180)); camera.lookAt(0, 0, 0);
  scene.add(new HemisphereLight(0xffffff, 0xffe6d0, 2.35));
  const sun = new DirectionalLight(0xfff6ea, 1.9); sun.position.set(-5.2, 6.2, 9.4); sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 26 }); sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 13; sun.shadow.blurSamples = 25; sun.shadow.bias = -0.0012; sun.shadow.normalBias = 0.05;
  scene.add(sun);
  const page = new Mesh(new PlaneGeometry(SPAN * 1.6, SPAN * 1.6), new ShadowMaterial({ color: SHADE.warm, opacity: 0.36 })); page.receiveShadow = true; page.position.z = -0.75; scene.add(page);
  const parts = kit(); const made = {}; let side = 0;
  const get = (name) => { if (!made[name]) { made[name] = MAKE[name](parts); const seat = new Group(); seat.position.set(...OFF, 0); seat.add(made[name].node); scene.add(seat); made[name].seat = seat; } return made[name]; };
  return {
    renderer,
    // Draws one object at a moment of its slide, leaned a little to the pointer, on to a square canvas. False if its shadow is not right.
    draw(name, canvas, t, leanX = 0, leanY = 0, sheet = 'warm', isTall = false) {
      const object = get(name); if (Number.isFinite(t) && !object.arrived) t *= PACE; page.material.color.set(SHADE[sheet] ?? SHADE.warm); page.material.opacity = object.shade ?? 0.36; const px = canvas.width;
      if (px !== side) { side = px; renderer.setPixelRatio(1); renderer.setSize(px, px, false); }
      for (const other of Object.values(made)) other.seat.visible = other === object;
      const still = object.arrived; const come = Number.isFinite(t) && !still ? land(t / 1.5) : 1; const w = Number.isFinite(t) ? t : 0;
      object.seat.rotation.set(leanY, leanX, 0); object.seat.scale.setScalar(Math.max(0.55 + 0.45 * come, 0.01)); if (still) object.seat.position.set(0, 0, 0); else object.seat.position.set(OFF[0], OFF[1] + 0.09 * Math.sin(w * 0.8), 0.35 * come + 0.16 * Math.sin(w * 0.62));
      object.tick(t, isTall);
      renderer.render(scene, camera);
      if (!object.seen) { object.seen = true; if (!shadeIsRight(renderer)) return false; }
      const g = canvas.getContext('2d'); g.clearRect(0, 0, px, px); g.drawImage(renderer.domElement, 0, 0); return true;
    },
  };
}
