// The Solutions page's opening: the eight LitLife™ boxes themselves, standing together on the sheet with a dried blood spot card
// in front of them (29 December 2026, the user: "rebuild the 3d in hero or come up with a better 3d image idea"). It took the
// place of the cut card (fold.js, 'card'), which did not say "kits". The boxes are drawn from their own print artwork and nothing
// is added to it; they are matte, lit by the page's sun from the upper left, over their own soft shadows, like the home page's
// objects (hero-objects.js), whose card this is. DESIGN.md, "Motion".
//
//   const piece = boxes(canvas);                    null where WebGL is missing or slow
//   await piece.ready;                              the boxes' print has arrived
//   piece.size(px); piece.draw(t, leanX, leanY);    t: seconds since it was first seen; Infinity: at rest (the still)
//
// mount(host) does all of that for the .cut on the page, as fold.js does for a cut piece. It is a script of its own
// (site-boxes.js), fetched by main.js on a wide window only: a phone keeps the finished picture (cut-kits-*.webp).
import {
  CanvasTexture, Color, DirectionalLight, Group, HemisphereLight, Mesh, MeshBasicMaterial, MeshStandardMaterial, NoToneMapping,
  PerspectiveCamera, PlaneGeometry, SRGBColorSpace, Scene, ShadowMaterial, TextureLoader, VSMShadowMap, WebGLRenderer, BoxGeometry, CylinderGeometry,
} from 'three';
import { kit } from './hero-objects.js';
import { canShade, shadeIsRight } from './shade.js';

const TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const out = (t) => 1 - (1 - clamp(t)) ** 4;
const land = (t) => { const u = clamp(t); return u === 1 ? 1 : 1 - Math.exp(-6.2 * u) * Math.cos(7.4 * u); }; // a little past its place, then settled
const SHADE = 0x7d4521; // apricot paper with the sun taken out of it (hero-objects.js, SHADE.warm)

// ---- The table: the sheet seen as a table top, the page's sun, and a camera that looks a little down on it -----------------
export function table(canvas, options = {}) {
  let renderer;
  try { renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true, ...options }); } catch { return null; }
  if (!canShade(renderer)) { renderer.dispose(); return null; }
  renderer.outputColorSpace = SRGBColorSpace; renderer.toneMapping = NoToneMapping; renderer.setClearColor(0, 0); renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = VSMShadowMap;
  const scene = new Scene(); const camera = new PerspectiveCamera(options.fov ?? 24, 1, 1, 60);
  // Print is seen at its own colour: the sky lights every face, a fill from the reader's side lifts the fronts, and the sun, from
  // the upper left and a little behind, lights the tops and throws the shadows down and to the right.
  scene.add(new HemisphereLight(0xffffff, 0xfffaf6, 2.62));
  const fill = new DirectionalLight(0xffffff, 0.64); fill.position.set(-2, 3, 8); scene.add(fill);
  const sun = new DirectionalLight(0xfff6ea, 0.62); sun.position.set(-4.4, 9.2, -2.2); sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 26 }); sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 12; sun.shadow.blurSamples = 25; sun.shadow.bias = -0.0012; sun.shadow.normalBias = 0.04;
  scene.add(sun);
  const ground = new Mesh(new PlaneGeometry(30, 30), new ShadowMaterial({ color: options.shade ?? SHADE, opacity: 0.46 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const turning = new Group(); scene.add(turning);
  // Where a thing touches the sheet its shadow is darkest: a soft patch under it, which the sun's own shadow is too wide to give.
  const soft = (() => {
    const n = 64; const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'); const img = g.createImageData(n, n);
    for (let y = 0; y < n; y += 1) for (let x = 0; x < n; x += 1) { const u = Math.abs(((x + 0.5) / n) * 2 - 1); const v = Math.abs(((y + 0.5) / n) * 2 - 1); const d = Math.hypot(Math.max(u - 0.62, 0), Math.max(v - 0.62, 0)) / 0.38; const i = (y * n + x) * 4; img.data[i] = img.data[i + 1] = img.data[i + 2] = 255; img.data[i + 3] = 255 * (1 - clamp(d)) ** 2; }
    g.putImageData(img, 0, 0); return new CanvasTexture(c);
  })();
  const touch = (w, d, strength = 0.5) => { const m = new Mesh(new PlaneGeometry(w / 0.62, d / 0.62), new MeshBasicMaterial({ color: options.shade ?? SHADE, map: soft, transparent: true, opacity: strength, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.004; m.renderOrder = 1; return m; };
  const view = { at: [0, 1, 0], far: 12, pitch: 0.3, ...options.view };
  const look = (leanY = 0) => { const p = view.pitch + leanY; camera.position.set(view.at[0], view.at[1] + Math.sin(p) * view.far, view.at[2] + Math.cos(p) * view.far); camera.lookAt(...view.at); };
  return { renderer, scene, camera, turning, touch, look, view, parts: kit() };
}

// ---- The card: the home page's own (hero-objects.js, 'sample'), every place filled and dry ----------------------------------
export function spotCard({ mesh, group, box }) {
  const X = [-1.2, -0.4, 0.4, 1.2]; const Y = -0.36;
  const card = mesh(box(3.7, 2.5, 0.1, 0.05), 'white'); const head = mesh(box(3.7, 0.52, 0.14, 0.05), 'blue', [0, 1.0, 0]);
  const lines = [mesh(box(1.5, 0.09, 0.03, 0.014), 'grey', [-0.86, 0.46, 0.055]), mesh(box(1.0, 0.09, 0.03, 0.014), 'grey', [-1.11, 0.24, 0.055])];
  const bars = Array.from({ length: 13 }, (_, i) => mesh(new BoxGeometry(i % 3 ? 0.03 : 0.06, 0.34, 0.02), 'slate', [0.72 + i * 0.075, 0.36, 0.055]));
  const dash = new BoxGeometry(0.1, 0.025, 0.02);
  const rings = X.flatMap((x) => Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * TAU; return mesh(dash, 'blue', [x + Math.cos(a) * 0.33, Y + Math.sin(a) * 0.33, 0.055], [0, 0, a + Math.PI / 2]); }));
  const spots = X.map((x, i) => { const s = mesh(new CylinderGeometry(0.27, 0.275, 0.02, 48), 'dried', [x + [0.01, -0.02, 0.015, -0.01][i], Y + [0.01, -0.015, 0.02, 0][i], 0.06], [Math.PI / 2, 0, 0]); s.scale.set([1, 0.94, 1.05, 0.97][i], 1, [0.98, 1.04, 0.95, 1.02][i]); s.castShadow = false; return s; });
  for (const m of [...lines, ...bars, ...rings]) m.castShadow = false;
  const flat = group(card, head, ...lines, ...bars, ...rings, ...spots); flat.rotation.x = -Math.PI / 2; flat.position.y = 0.05;
  return group(flat); // lying on the table, its head away from the reader
}

// ---- The boxes ---------------------------------------------------------------------------------------------------------------
// Width, height and depth, and the card's own colour for a face with no print in view (src/site/_data/kits.json, model).
export const BOX = {
  sca: { box: [1.71, 1, 1], plain: '#e5d7d3' }, sma: { box: [1.71, 1, 1], plain: '#d4d8d4' }, dmd: { box: [1.71, 1, 1], plain: '#d4d8d4' },
  sibthal217: { box: [1.34, 1, 0.85], plain: '#d1beb1' }, bthal: { box: [1.34, 1, 0.85], plain: '#d2c0b3' }, alphathal: { box: [1.34, 1, 0.85], plain: '#d2bdb0' },
  hbe: { box: [1.34, 1, 0.85], plain: '#d2c0b3' }, hbd: { box: [1.34, 1, 0.85], plain: '#d2c0b3' },
};
// Who stands where: the kit, the middle of its foot (x, the height it stands at, z), its turn, and the faces the reader can see,
// which are the only ones fetched.
export const FAMILY = [
  { kit: 'bthal', at: [-1.02, 0, -0.7], turn: 0.08, faces: ['front'] },
  { kit: 'sma', at: [0.88, 0, -0.6], turn: -0.24, faces: ['front', 'right'] },
  { kit: 'alphathal', at: [-1.0, 1, -0.7], turn: -0.1, faces: ['front'] },
  { kit: 'dmd', at: [0.92, 1, -0.64], turn: -0.1, faces: ['front', 'right'] },
  { kit: 'hbe', at: [-1.03, 2, -0.7], turn: 0.06, faces: ['front', 'top'] },
  { kit: 'hbd', at: [0.84, 2, -0.62], turn: -0.28, faces: ['front', 'top', 'right'] },
  { kit: 'sca', at: [-0.8, 0, 1.2], turn: -0.16, faces: ['front', 'top', 'right'] },
  { kit: 'sibthal217', at: [1.5, 0, 1.5], turn: -0.36, faces: ['front', 'top', 'right'] },
];

export function family(tbl, options = {}) {
  const { parts, turning, touch, renderer } = tbl; const from = options.from ?? ((name, side) => `/assets/paper/kits/${name}-${side}.webp`); // small copies of the print (npm run paper -- kits)
  const loader = new TextureLoader(); const waits = [];
  const print = (url) => { const m = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.82, metalness: 0 }); waits.push(new Promise((done, fail) => loader.load(url, (t) => { t.colorSpace = SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); m.map = t; m.needsUpdate = true; done(); }, undefined, () => fail(new Error('no print: ' + url))))); return m; };
  const items = (options.family ?? FAMILY).map(({ kit: name, at, turn, faces }) => {
    const { box: [w, h, d], plain } = BOX[name]; const card = new MeshStandardMaterial({ color: new Color(plain), roughness: 0.82, metalness: 0 });
    const face = (side) => (faces.includes(side) ? print(from(name, side)) : card);
    const box = parts.mesh(parts.box(w, h, d, 0.022), [face('right'), card, face('top'), card, face('front'), card], [0, h / 2, 0]);
    const node = parts.group(box); const seat = parts.group(node); seat.position.set(at[0], at[1], at[2]); seat.rotation.y = turn;
    if (!at[1]) seat.add(touch(w, d));
    return { seat, node };
  });
  const card = spotCard(parts); card.scale.setScalar(0.45); const cardSeat = parts.group(card, touch(1.6, 1.06, 0.42)); const CARD = options.card ?? [0.5, 2.55, 0.16];
  const PIVOT = [0.3, 0, 0.7]; const all = parts.group(...items.map((i) => i.seat), cardSeat); all.position.set(-PIVOT[0], 0, -PIVOT[2]); turning.position.set(...PIVOT); turning.add(all); // it turns about its own middle
  return {
    ready: Promise.all(waits),
    tick(t, leanX) {
      const moving = Number.isFinite(t); const w = moving ? Math.max(t, 0) : 0;
      // They are set down one after another, the ones underneath first, and the card is slid in front of them last.
      items.forEach(({ node, seat }, i) => { const k = moving ? clamp((t - 0.1 - i * 0.12) / 0.9) : 1; const e = out(k); node.position.y = (1 - e) * 0.4; node.rotation.y = (1 - e) * (i % 2 ? 0.45 : -0.45); node.scale.setScalar(Math.max(out(k * 3), 0.001) * (0.6 + 0.4 * land(k))); seat.visible = k > 0; if (seat.children[1]) seat.children[1].material.opacity = 0.5 * e * e; });
      const k = moving ? clamp((t - 0.1 - items.length * 0.12) / 0.9) : 1; const e = out(k);
      cardSeat.visible = k > 0; cardSeat.position.set(CARD[0] + (1 - e) * 0.9, 0, CARD[1] + (1 - e) * 0.25); cardSeat.rotation.y = CARD[2] + (1 - e) * 0.8; card.scale.setScalar(0.45 * Math.max(out(k * 3), 0.001)); cardSeat.children[1].material.opacity = 0.42 * e;
      // Then the whole table turns a few degrees, slowly, and a little more towards the pointer.
      turning.rotation.y = 0.05 * Math.sin(w * 0.36) * out((w - 1.6) / 3) + leanX;
    },
  };
}

// ---- The piece -----------------------------------------------------------------------------------------------------------------
// options: from(kit, side), where a face's print is, and anything WebGLRenderer takes (the stills are drawn with failIfMajorPerformanceCaveat: false).
export function boxes(canvas, options = {}, make = family) {
  const tbl = table(canvas, { view: { at: [0.52, 1.06, 0.6], far: 14.5, pitch: 0.47 }, ...options }); if (!tbl) return null;
  const made = make(tbl, options); let side = 0; let right = null;
  return {
    renderer: tbl.renderer, ready: made.ready,
    size(px) { if (px === side) return; side = px; tbl.renderer.setSize(px, px, false); },
    draw(t = Infinity, leanX = 0, leanY = 0) { made.tick(t, leanX, leanY); tbl.look(leanY); tbl.renderer.render(tbl.scene, tbl.camera); return (right ??= shadeIsRight(tbl.renderer)); },
    dispose() { tbl.renderer.dispose(); },
  };
}

// ---- On the page: <div class="cut open-cut" data-boxes><img …still…></div> ---------------------------------------------------------
// The picture is the finished piece and stays until the boxes' print has arrived; it comes back if drawing is slow or lost.
export function mount(host, options = {}) {
  const root = document.documentElement;
  if (!root.classList.contains('folds')) { host.classList.add('is-still'); return null; } // layout.njk: no WebGL 2, less motion asked for, or data being saved
  const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true');
  let piece = null; try { piece = boxes(canvas, options); } catch { /* the picture stays */ }
  if (!piece) { host.classList.add('is-still'); return null; }
  const img = host.querySelector('img'); const point = { x: 0, y: 0 }; const lean = { x: 0, y: 0 };
  let raf = 0; let last = 0; let seen = false; let slow = 0; let done = false; let clock = 0; let on = false; let late = false;
  // The place is kept empty for a moment, so that the boxes can be set down in it. If their print takes longer than that, the picture
  // is shown, and the boxes take over from it at rest when they are ready.
  const wait = setTimeout(() => { late = true; host.classList.add('is-still'); }, options.patience ?? 1100);
  const still = () => { done = true; clearTimeout(wait); cancelAnimationFrame(raf); canvas.remove(); host.classList.remove('is-live'); host.classList.add('is-still'); if (img) img.style.opacity = ''; piece.dispose(); };
  // Drawn at twice the size it is shown at, on any screen: the small print is smoothed down, not blurred.
  const measure = () => { const px = Math.round(Math.min(host.clientWidth * 2, 1500)); if (!px || done) return; piece.size(px); if (!piece.draw(clock / 1000, lean.x, lean.y)) still(); };
  function frame(now) {
    raf = 0; if (done || !seen) { last = 0; return; }
    const gap = last ? now - last : 16; last = now;
    if (gap > 50 && gap < 400 && (slow += 1) > 12) { still(); return; } // too much for this device
    if (gap <= 50) slow = Math.max(slow - 0.25, 0);
    clock += Math.min(gap, 50); const k = 1 - Math.exp(-Math.min(gap, 50) / 180); lean.x += (point.x - lean.x) * k; lean.y += (point.y - lean.y) * k;
    piece.draw(clock / 1000, lean.x, lean.y); raf = requestAnimationFrame(frame);
  }
  const wake = () => { if (!raf && !done && on) raf = requestAnimationFrame(frame); };
  canvas.addEventListener('webglcontextlost', (event) => { event.preventDefault(); still(); });
  piece.ready.then(() => {
    if (done) return;
    clearTimeout(wait); if (late) clock = 6000;
    host.append(canvas); measure(); if (done) return; host.classList.remove('is-still'); host.classList.add('is-live'); if (img) img.style.opacity = '0'; on = true;
    new ResizeObserver(measure).observe(host);
    new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; if (seen) wake(); }, { threshold: 0.15 }).observe(host);
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      window.addEventListener('pointermove', (event) => { if (!seen) return; point.x = (event.clientX / window.innerWidth - 0.5) * 0.18; point.y = (event.clientY / window.innerHeight - 0.5) * 0.07; }, { passive: true });
      document.documentElement.addEventListener('pointerleave', () => { point.x = 0; point.y = 0; });
    }
  }, still);
  return piece;
}
