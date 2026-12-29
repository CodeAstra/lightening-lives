// The five steps of the method on Technology (technology.njk, "The five-step method"): what each is made of, and its one action.
// One file gives both the finished pictures (scripts/paper/drawings.mjs draws each as it is built here: npm run paper -- drawings)
// and the live ones that take over from them on the page (steps.js), so the two cannot drift apart.
//
//   const step = MAKE.spot(kit());      { node, pose(t), still() }
//   step.pose(0) ... step.pose(1)       its action, from before it to after it
//   step.still()                        as it was built: the finished picture
//
// They are the home page's own sample card, PCR tube and PCR machine (hero-objects.js: sample, tube, cycler), made again here
// because that file gives only its materials, and beside them what the method needs and the slides do not: a hand punch, the two
// reagents and a pipette, and a gel in its tank.
import {
  BoxGeometry, CatmullRomCurve3, Color, CylinderGeometry, DirectionalLight, DoubleSide, Group, HemisphereLight, LatheGeometry, Mesh,
  PerspectiveCamera, PlaneGeometry, Scene, ShadowMaterial, SphereGeometry, TubeGeometry, Vector2, Vector3,
} from 'three';

const TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const INKS = { vial: 0xe4edf8, yellow: 0xf7c95c, tank: 0xb9ddd7, gel: 0xd3e5f8, steel: 0xc9d2e0, skin: 0xf0c3a2 };

// The PCR tube, standing on y, its lid open on its hinge; what is in it reaches to 'fill' of its height (0 for none).
function pcrTube({ mesh, group, turned, mat }, fill = 1, liquid = 'orange') {
  const glass = mat('grey', { color: new Color(0xd6e8fb), emissive: new Color(0x8fb8e6), emissiveIntensity: 0.32, transparent: true, opacity: 0.44, side: DoubleSide, depthWrite: false, roughness: 0.12, bumpScale: 0 });
  const wall = mesh(turned([[0, -2.12], [0.2, -2.1, 0.12], [0.34, -1.9, 0.12], [0.8, -0.1, 0.3], [0.84, 1.62, 0.05]], 80), glass); wall.renderOrder = 2; wall.receiveShadow = false;
  const lip = mesh(turned([[0.82, 1.5], [1.06, 1.5, 0.05], [1.06, 1.74, 0.05], [0.82, 1.74, 0.04], [0.82, 1.5]], 80), 'blue');
  const lid = group(mesh(turned([[0, -0.1], [1.02, -0.1, 0.06], [1.02, 0.12, 0.08], [0, 0.12]], 64), 'blue'), mesh(turned([[0.62, -0.42], [0.76, -0.42, 0.05], [0.78, -0.1], [0.6, -0.1], [0.62, -0.42]], 64), 'deep'));
  lid.position.set(1.16, 0.06, 0); const hinge = group(lid, mesh(new BoxGeometry(0.36, 0.09, 0.34), 'blue', [0.12, 0.02, 0])); hinge.position.set(1.02, 1.6, 0); hinge.rotation.z = 0.72;
  const parts = [wall, lip, hinge]; let level = null;
  if (fill) { const top = -1.84 + 1.42 * fill; level = mesh(turned([[0, -2.02], [0.16, -2.0, 0.1], [0.28, -1.84, 0.12], [0.28 + 0.35 * fill, top, 0.04], [0, top]], 64), mat(liquid, { roughness: 0.3, bumpScale: 0 })); level.receiveShadow = false; parts.push(level); }
  const tube = group(...parts); tube.userData = { level, top: -1.84 + 1.42 * fill };
  return tube;
}
// The disc a punch takes from a dried spot: the card's paper round the blood.
function punched({ mesh, group, turned }, r = 0.4) { return group(mesh(turned([[0, -0.07], [r, -0.07, 0.03], [r, 0.07, 0.03], [0, 0.07]], 48), 'dried'), mesh(turned([[r * 0.9, -0.075], [r * 1.075, -0.075, 0.02], [r * 1.075, 0.075, 0.02], [r * 0.9, 0.075]], 48), 'pale')); }
// The sample card of the home page: a blue head, two lines of writing, a barcode and four places, the first 'filled' of them holding
// a dried spot, and a clean round hole where a disc has been punched from the one numbered 'hole'.
const PLACES = [-1.2, -0.4, 0.4, 1.2]; const ROW = -0.36;
const flat = (m) => { m.castShadow = false; m.receiveShadow = false; return m; };
const dried = ({ mesh }, x) => flat(mesh(new CylinderGeometry(0.27, 0.275, 0.02, 48), 'dried', [x, ROW, 0.06], [Math.PI / 2, 0, 0]));
function sampleCard(k, filled = 2, hole = -1) {
  const { mesh, group, box, mat } = k; const X = PLACES; const Y = ROW;
  const card = mesh(box(3.7, 2.5, 0.1, 0.05), 'white'); const head = mesh(box(3.7, 0.52, 0.14, 0.05), 'blue', [0, 1.0, 0]);
  const lines = [mesh(box(1.5, 0.09, 0.03, 0.014), 'grey', [-0.86, 0.46, 0.055]), mesh(box(1.0, 0.09, 0.03, 0.014), 'grey', [-1.11, 0.24, 0.055])];
  const bars = Array.from({ length: 13 }, (_, i) => mesh(new BoxGeometry(i % 3 ? 0.03 : 0.06, 0.34, 0.02), 'slate', [0.72 + i * 0.075, 0.36, 0.055]));
  const dash = new BoxGeometry(0.1, 0.03, 0.02);
  const rings = X.flatMap((x) => Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * TAU; return mesh(dash, 'blue', [x + Math.cos(a) * 0.33, Y + Math.sin(a) * 0.33, 0.055], [0, 0, a + Math.PI / 2]); }));
  const spots = X.slice(0, filled).map((x) => dried(k, x));
  const gone = hole < 0 ? [] : [flat(mesh(new CylinderGeometry(0.13, 0.13, 0.024, 40), mat('white', { color: new Color(0xdcc8ba), bumpScale: 0 }), [X[hole], Y, 0.06], [Math.PI / 2, 0, 0]))];
  return group(card, head, ...lines, ...bars, ...rings, ...spots, ...gone);
}
// A drop of blood, as the home page's card has it.
function bead({ mesh, mat }) { const line = Array.from({ length: 80 }, (_, i) => { const t = (i / 79) * Math.PI; return new Vector2(Math.max(0, 0.37 * Math.sin(t) * Math.sin(t / 2) ** 1.55), 0.4 * Math.cos(t) + 0.08); }).reverse(); return mesh(new LatheGeometry(line, 64), mat('red', { roughness: 0.4, bumpScale: 0 })); }

export const STEPS = ['spot', 'punch', 'mix', 'amplify', 'separate'];

// Each is built as its finished picture shows it. pose(t) moves only what its action moves; a shadow follows its object by itself.
export const MAKE = {
  // 1 Spot: the barcoded card, two of its places filled and a drop over the third. The drop falls and soaks in, and the third is filled.
  spot(k) {
    const { group } = k; const X = PLACES; const Y = ROW;
    const drop = bead(k); drop.position.set(X[2], Y + 0.14, 0.5);
    const card = sampleCard(k, 2); const third = dried(k, X[2]); third.visible = false; // made after the card, so that nothing in the picture changes its turn to be drawn
    const node = group(card, drop, third); node.rotation.set(-0.42, 0.38, 0.1); node.position.set(-0.3, 0.15, 0.35); node.scale.setScalar(0.9);
    return { node,
      still() { drop.visible = true; drop.position.set(X[2], Y + 0.14, 0.5); drop.scale.setScalar(1); third.visible = false; },
      pose(t) { // it hangs a moment, falls on to its place, and is gone into the paper as the spot spreads
        const fall = clamp((t - 0.12) / 0.3) ** 2; const soak = smooth(0.4, 0.62, t); const spread = smooth(0.4, 0.95, t);
        drop.position.set(X[2], Y + mix(0.14, 0.24, fall), mix(0.5, 0.13, fall)); drop.scale.setScalar(Math.max(1 - soak, 0.001)); drop.visible = soak < 0.999;
        third.visible = spread > 0; third.scale.set(mix(0.2, 1, spread), 1, mix(0.2, 1, spread));
      } };
  },

  // 2 Punch: the hand punch has taken a disc from a dried spot. Its jaws close a little, and the disc falls into the open PCR tube.
  punch(k) {
    const { mesh, group, box, mat } = k; const steel = mat('grey', { color: new Color(INKS.steel), bumpScale: 0, roughness: 0.5 });
    const rod = (pts, r, m) => mesh(new TubeGeometry(new CatmullRomCurve3(pts.map(([x, y]) => new Vector3(x, y, 0))), 60, r, 20), m);
    const ball = (x, y, r, m) => mesh(new SphereGeometry(r, 24, 16), m, [x, y, 0]);
    // Two levers on one pin: each handle with the jaw across from it.
    const lever = { 1: new Group(), '-1': new Group() };
    for (const s of [1, -1]) {
      const grip = [[0.95, 0.36], [1.6, 0.6], [2.4, 0.7], [3.0, 0.62], [3.35, 0.5]].map(([x, y]) => [x, y * s]);
      lever[-s].add(rod([[0, 0], [0.45, 0.14 * s], [1.0, 0.38 * s]], 0.1, steel), rod(grip, 0.19, 'orange'), ball(...grip[0], 0.19, 'orange'), ball(...grip[4], 0.19, 'orange'));
      lever[s].add(mesh(box(1.6, 0.2, 0.36, 0.06), steel, [-0.76, 0.2 * s, 0], [0, 0, -0.17 * s]));
    }
    lever[1].add(mesh(new CylinderGeometry(0.21, 0.21, 0.36, 40), steel, [-1.52, 0.3, 0]), mesh(new CylinderGeometry(0.075, 0.075, 0.3, 24), 'slate', [-1.52, 0.06, 0]));
    lever[-1].add(mesh(new CylinderGeometry(0.3, 0.3, 0.14, 40), steel, [-1.52, -0.34, 0]));
    const pin = mesh(new CylinderGeometry(0.24, 0.24, 0.52, 40), 'deep', [0, 0, 0], [Math.PI / 2, 0, 0]);
    const pliers = group(lever[1], lever[-1], pin); pliers.position.set(-0.45, 1.08, 0.5); pliers.rotation.set(0.5, -0.3, 0.16); pliers.scale.setScalar(0.64);
    const tube = pcrTube(k, 0); tube.position.set(-1.5, -0.62, 0.5); tube.rotation.set(0.38, -0.35, 0.1); tube.scale.setScalar(0.42);
    const disc = punched(k); const AT = [-1.42, 0.42, 0.55]; const TURN = [0.9, 0, 0.3]; disc.position.set(...AT); disc.rotation.set(...TURN); disc.scale.setScalar(0.44);
    // The card it came from, a clean hole in its second spot.
    const paper = sampleCard(k, 3, 1); paper.position.set(1.05, -0.95, 0.1); paper.rotation.set(-0.5, 0.3, -0.12); paper.scale.setScalar(0.56);
    const node = group(pliers, tube, disc, paper); node.position.set(-0.12, 0.2, 0); node.scale.setScalar(0.88);
    // The disc's way: out from under the lower jaw, past where the picture has it, in at the tube's mouth and down to where the tube narrows.
    const inTube = (y) => new Vector3(0, y, 0).multiplyScalar(0.42).applyEuler(tube.rotation).add(tube.position);
    const under = new Vector3(-1.52, -0.52, 0).multiplyScalar(0.64).applyEuler(pliers.rotation).add(pliers.position);
    const way = new CatmullRomCurve3([under, new Vector3(...AT), inTube(1.5), inTube(0.2), inTube(-1.05)], false, 'centripetal'); const REST = [1.2, -0.2, 0.3]; const at = new Vector3();
    return { node,
      still() { lever[1].rotation.z = 0; lever[-1].rotation.z = 0; disc.visible = true; disc.position.set(...AT); disc.rotation.set(...TURN); disc.scale.setScalar(0.44); },
      pose(t) {
        const grip = smooth(0, 0.2, t) * (1 - smooth(0.34, 0.62, t)) * 0.05; lever[1].rotation.z = grip; lever[-1].rotation.z = -grip;
        const fall = clamp((t - 0.2) / 0.62); const along = fall < 0.8 ? 0.9 * (fall / 0.8) ** 2 : 0.9 + 0.1 * smooth(0.8, 1, fall);
        way.getPoint(clamp(along), at); disc.position.copy(at); disc.visible = t > 0.2;
        const turn = smooth(0.3, 0.95, along); disc.rotation.set(mix(TURN[0], REST[0], turn), mix(TURN[1], REST[1], turn), mix(TURN[2], REST[2], turn)); disc.scale.setScalar(0.44 * mix(0.7, 1, smooth(0, 0.12, along)));
      } };
  },

  // 3 Mix: the two reagents, and a pipette adding the mix to the tube that holds the disc. Its button is pressed, the drop falls and the level rises.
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
    const plunger = group(stem, button);
    const pipette = group(tip, shaft, body, hook, plunger); pipette.rotation.set(0.2, 0, -1.15); pipette.scale.setScalar(0.62); pipette.position.set(0.42, 1.04, 0.45);
    const AT = [0.39, 0.86, 0.45]; const drop = mesh(new SphereGeometry(0.085, 20, 14), mat('orange', { roughness: 0.3, bumpScale: 0 }), AT);
    const standing = group(orange, yellow, tube); standing.rotation.set(0.38, -0.3, 0);
    const node = group(standing, pipette, drop); node.position.set(-0.1, -0.3, 0.3); node.scale.setScalar(0.92);
    // The drop swells under the tip, then falls as the tube stands, on to what is already in it.
    const level = tube.userData.level; const up = new Vector3(0, 1, 0).applyEuler(standing.rotation);
    const surface = new Vector3(0, tube.userData.top, 0).multiplyScalar(0.46).applyEuler(tube.rotation).add(tube.position).applyEuler(standing.rotation);
    const from = new Vector3(...AT); const far = (from.clone().sub(surface)).dot(up); const land = from.clone().addScaledVector(up, -far).lerp(surface, 0.75); const hang = from.clone().addScaledVector(up, 0.07);
    const LOW = 0.72; const rise = (s) => { level.scale.y = s; level.position.y = -2.02 * (1 - s); };
    return { node,
      still() { plunger.position.y = 0; drop.visible = true; drop.position.set(...AT); drop.scale.setScalar(1); rise(1); },
      pose(t) {
        plunger.position.y = -0.2 * smooth(0.04, 0.26, t) * (1 - smooth(0.62, 0.9, t));
        const swell = smooth(0.06, 0.3, t); const fall = clamp((t - 0.32) / 0.3) ** 2; const gone = smooth(0.6, 0.7, t);
        drop.position.copy(hang).lerp(from, swell).lerp(land, fall); drop.scale.setScalar(Math.max(swell * (1 - gone), 0.001)); drop.visible = t > 0.06 && gone < 1;
        rise(mix(LOW, 1, smooth(0.6, 0.92, t)));
      } };
  },

  // 4 Amplify: the home page's PCR machine, its lid right up and the tubes in their plate. The lid closes and the run draws itself on the screen.
  amplify(k) {
    const { mesh, group, box, turned, mat } = k;
    const body = mesh(box(3.3, 1.35, 3.0, 0.2), 'blue', [0, -0.5, 0]); const base = mesh(box(3.0, 0.2, 2.7, 0.08), 'slate', [0, -1.22, 0]);
    const deck = mesh(box(2.3, 0.14, 1.75, 0.05), 'grey', [0, 0.2, -0.32]);
    const wells = []; const cap = turned([[0, -0.08], [0.12, -0.08, 0.02], [0.12, 0.08, 0.03], [0, 0.08]], 20);
    for (let r = 0; r < 4; r += 1) for (let c = 0; c < 6; c += 1) wells.push(mesh(cap, ['pale', 'orange', 'pale', 'butter', 'pale', 'pale', 'orange'][(r * 6 + c * 5) % 7], [-0.88 + c * 0.352, 0.32, -0.88 + r * 0.37]));
    const UP = -1.02; const lid = group(mesh(box(2.62, 0.5, 2.1, 0.17), 'pale', [0, 0.25, 1.05]), mesh(box(1.0, 0.13, 0.2, 0.05), 'orange', [0, 0.2, 2.13])); lid.position.set(0, 0.22, -1.38); lid.rotation.x = UP;
    const screen = mesh(box(1.7, 0.74, 0.06, 0.03), mat('slate', { roughness: 0.35, bumpScale: 0 }), [-0.52, -0.5, 1.5]);
    const curve = (lift) => new CatmullRomCurve3(Array.from({ length: 24 }, (_, i) => { const x = i / 23; return new Vector3(-1.24 + x * 1.44, -0.74 + 0.46 / (1 + Math.exp(-(x - lift) * 14)), 1.545); }));
    const lines = [[0.4, 'orange'], [0.58, 'butter'], [0.74, 'teal']].map(([lift, colour]) => { const m = mesh(new TubeGeometry(curve(lift), 90, 0.03, 8, false), mat(colour, { emissive: new Color(colour === 'orange' ? 0xe58a4e : colour === 'butter' ? 0xffd98f : 0x6fb9af), emissiveIntensity: 0.45, bumpScale: 0 })); m.castShadow = false; return m; });
    const knob = (y, colour) => mesh(turned([[0, 0], [0.14, 0], [0.14, 0.09, 0.04], [0, 0.09]], 32), colour, [1.05, y, 1.49], [Math.PI / 2, 0, 0]);
    const node = group(body, base, deck, ...wells, lid, screen, ...lines, knob(-0.3, 'orange'), knob(-0.7, 'pale')); node.rotation.set(0.5, -0.56, 0); node.position.set(-0.35, 0.3, 0.35); node.scale.setScalar(0.6);
    const all = lines.map((m) => m.geometry.index.count); const drawn = (m, i, part) => m.geometry.setDrawRange(0, part >= 1 ? Infinity : Math.floor((all[i] * part) / 48) * 48); // a ring of the line at a time
    return { node,
      still() { lid.rotation.x = UP; lines.forEach((m, i) => drawn(m, i, 1)); },
      pose(t) { lid.rotation.x = UP * (1 - smooth(0.02, 0.56, t)); lines.forEach((m, i) => drawn(m, i, clamp((t - 0.5 - i * 0.07) / 0.36))); } };
  },

  // 5 Separate: a gel in its tank, its wells at the black lead's end. The bands leave the wells for the red one, the smaller the further.
  separate(k) {
    const { mesh, group, box, mat } = k; const tank = mat('teal', { color: new Color(INKS.tank), bumpScale: 0 }); const parts = []; const bands = []; const WELL = -1.1;
    parts.push(mesh(box(3.9, 0.14, 2.4, 0.05), tank, [0, -0.38, 0]), mesh(box(3.9, 0.8, 0.12, 0.05), tank, [0, -0.05, -1.14]), mesh(box(3.9, 0.8, 0.12, 0.05), tank, [0, -0.05, 1.14]), mesh(box(0.12, 0.8, 2.4, 0.05), tank, [-1.89, -0.05, 0]), mesh(box(0.12, 0.8, 2.4, 0.05), tank, [1.89, -0.05, 0]));
    parts.push(mesh(box(2.8, 0.34, 1.9, 0.04), 'white', [0, -0.16, 0]), mesh(box(2.7, 0.16, 1.8, 0.04), mat('white', { color: new Color(INKS.gel), bumpScale: 0, roughness: 0.45 }), [0, 0.07, 0]));
    const LANES = [[0.1, 0.3, 0.5, 0.7, 0.9], [0.42], [0.42, 0.66], [0.66], [0.42], [0.42, 0.66]];
    LANES.forEach((lane, i) => { const z = -0.7 + i * 0.28; const mark = (x, w, colour) => { const m = mesh(new BoxGeometry(w, 0.02, 0.21), colour, [x, 0.155, z]); m.castShadow = false; return m; };
      parts.push(mark(WELL, 0.1, 'slate')); lane.forEach((b) => { const m = mark(-0.8 + b * 1.95, 0.11, i ? 'blue' : 'orange'); m.userData.to = m.position.x; bands.push(m); parts.push(m); }); });
    const post = (x, colour) => group(mesh(new CylinderGeometry(0.1, 0.1, 0.5, 24), colour, [x, 0.5, -1.14]), mesh(new CylinderGeometry(0.15, 0.15, 0.16, 24), colour, [x, 0.42, -1.14]));
    const lead = (x, colour) => mesh(new TubeGeometry(new CatmullRomCurve3([[x, 0.7, -1.14], [x, 1.0, -1.2], [x + (x < 0 ? 0.1 : -0.3), 1.08, -1.5], [x + (x < 0 ? 0.22 : -0.7), 0.5, -1.8], [x + (x < 0 ? 0.28 : -0.9), -0.6, -1.8]].map((p) => new Vector3(...p))), 60, 0.065, 12), colour);
    parts.push(post(-1.6, 'slate'), post(1.6, 'red'), lead(-1.6, 'slate'), lead(1.6, 'red'));
    const node = group(...parts); node.rotation.set(0.62, -0.5, 0); node.position.set(-0.3, 0.26, 0.4); node.scale.setScalar(0.77);
    const run = (e) => { for (const m of bands) { m.position.x = mix(WELL, m.userData.to, e); m.visible = e > 0.04; } }; // all at one pace through the gel, each as far as its size lets it
    return { node, still() { run(1); }, pose(t) { run(smooth(0.03, 0.97, t) * 0.5 + 0.5 * clamp((t - 0.03) / 0.94)); } };
  },
};

// The table they are drawn on: the slides' sky and sun, from the upper left, over a sheet that only takes their shadows, in the
// white sheet's own shade. Three wide by two high.
export function studio() {
  const TALL = 3.9; const scene = new Scene(); const camera = new PerspectiveCamera(22, 1.5, 1, 40); camera.position.set(0, -0.5, TALL / 2 / Math.tan((11 * Math.PI) / 180)); camera.lookAt(0, 0, 0);
  scene.add(new HemisphereLight(0xffffff, 0xffe6d0, 2.35));
  const sun = new DirectionalLight(0xfff6ea, 1.9); sun.position.set(-3.5, 4.4, 9.4); sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 26 }); sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 12; sun.shadow.blurSamples = 25; sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.03; scene.add(sun);
  const page = new Mesh(new PlaneGeometry(14, 10), new ShadowMaterial({ color: 0x7d4521, opacity: 0.17 })); page.receiveShadow = true; page.position.z = -0.72; scene.add(page);
  return { scene, camera };
}

// What part of that table each finished picture shows. scripts/paper-stills.mjs draws a step 2400 by 1600, cuts it to what is drawn
// (left, top, width and height, below), and fits that into its frame less a margin of 24 and 16; the live picture has to look at
// the same part of the table to lie exactly on the finished one. node scripts/paper/step-views.mjs prints these again, for when a
// step's finished picture has changed.
export const CUT = { spot: [360, 225, 1495, 1292], punch: [371, 44, 1625, 1486], mix: [203, 90, 2065, 1407], amplify: [499, 34, 1199, 1460], separate: [310, 66, 1629, 1491] };
export function look(camera, name) {
  const [left, top, wide, high] = CUT[name]; const by = Math.min(2352 / wide, 1568 / high);
  camera.setViewOffset(2400, 1600, left + wide / 2 - 1200 / by, top + high / 2 - 800 / by, 2400 / by, 1600 / by);
}
