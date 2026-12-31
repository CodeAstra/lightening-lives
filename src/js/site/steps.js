// Technology's five steps, set moving once (DESIGN.md, "Motion"; the owner, 29 December 2026: "Play once, step by step. When the
// visitor reaches the section, each drawing does its one action in turn, about a second each").
//
// The finished pictures are in the page (technology.njk, drawing-<step>-*.webp). Here the same five objects (step-objects.js),
// under the same light, are drawn live on a canvas laid exactly over each picture: one renderer for all five, one step drawn at a
// time and copied to its canvas, and only while it moves. The line from each number to the next fills as its step ends (pages.css,
// .is-done). When the last has ended the canvases keep their last frames and the renderer is given back.
//
//   mount(list)      null where it will not play: the pictures stay
//
// It plays once and never again, never follows the scroll, and has no controls. If the row has already been seen by the time this
// is ready, nothing is touched: a picture is never swapped under a reader's eyes. main.js fetches it (site-steps.js) only for a
// reader who welcomes motion, once the page's opening is ready and the section is about a window away.
import { NoToneMapping, SRGBColorSpace, VSMShadowMap, WebGLRenderer } from 'three';
import { kit } from './hero-objects.js';
import { canShade, shadeIsRight } from './shade.js';
import { MAKE, STEPS, look, studio } from './step-objects.js';

export const LONG = [1.0, 1.1, 1.05, 1.1, 1.15]; // seconds each step's action takes
export const APART = 0.84; // on a wide window, where they stand in a row, each starts this long after the one before: 4.51 s in all
const WIDE = '(min-width: 62rem)'; // pages.css: from here the five stand in a row
const idle = () => new Promise((done) => { if ('requestIdleCallback' in window) window.requestIdleCallback(() => done(), { timeout: 400 }); else setTimeout(done, 30); });

export function mount(list) {
  const items = [...list.children].slice(0, STEPS.length); const imgs = items.map((li) => li.querySelector('img'));
  if (items.length !== STEPS.length || imgs.some((img) => !img)) return null;
  // Seen: any of the row is in the window, or the reader is already past it.
  const seen = () => list.getBoundingClientRect().top < window.innerHeight;
  if (seen()) return null;
  let renderer; const glass = document.createElement('canvas');
  try { renderer = new WebGLRenderer({ canvas: glass, antialias: true, alpha: true, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true }); } catch { return null; }
  if (!canShade(renderer)) { renderer.dispose(); return null; }
  renderer.setPixelRatio(1); renderer.outputColorSpace = SRGBColorSpace; renderer.toneMapping = NoToneMapping; renderer.setClearColor(0, 0); renderer.shadowMap.enabled = true; renderer.shadowMap.type = VSMShadowMap;
  const { scene, camera } = studio(); const parts = kit(); const made = [];
  const canvases = items.map(() => { const c = document.createElement('canvas'); c.className = 'method-live'; c.setAttribute('aria-hidden', 'true'); return c; });
  const at = STEPS.map(() => 0); // where each stands in its action, 0 to 1
  const state = STEPS.map(() => 'waiting'); // waiting, playing (with begins[i]), done
  const begins = STEPS.map(() => 0); const inView = STEPS.map(() => false);
  let live = false; let over = false; let raf = 0; let last = 0; let clock = 0; let slow = 0; let side = 0;

  // Each canvas has its picture's own box, to a part of a pixel; its own pixels are the screen's, two to one at most.
  const place = () => {
    let changed = false;
    items.forEach((li, i) => { const box = imgs[i].getBoundingClientRect(); const home = li.getBoundingClientRect(); const c = canvases[i];
      c.style.left = (box.left - home.left) + 'px'; c.style.top = (box.top - home.top) + 'px'; c.style.width = box.width + 'px'; c.style.height = box.height + 'px';
      const px = Math.max(1, Math.round(box.width * Math.min(window.devicePixelRatio || 1, 2))); if (c.width !== px) { c.width = px; c.height = Math.round((px * 2) / 3); changed = true; } });
    return changed;
  };
  // One step, where it stands: drawn at twice the size it is shown at, so that an edge is as smooth as the finished picture's, and copied down.
  const draw = (i) => {
    const c = canvases[i]; const px = Math.round(Math.max(c.clientWidth || parseFloat(c.style.width) || c.width, 1) * 2); if (px !== side) { side = px; renderer.setSize(px, Math.round((px * 2) / 3), false); }
    made.forEach((m, k) => { m.node.visible = k === i; }); made[i].pose(at[i]); look(camera, STEPS[i]); camera.updateProjectionMatrix(); renderer.render(scene, camera); if (!live && !shadeIsRight(renderer)) throw new Error('no shadows here'); // the pictures stay (below)
    const g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); g.imageSmoothingQuality = 'high'; g.drawImage(glass, 0, 0, c.width, c.height);
  };
  const free = () => { if (over) return; over = true; cancelAnimationFrame(raf); watchers.forEach((w) => w.disconnect()); scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) for (const m of [].concat(o.material)) { if (m.bumpMap) m.bumpMap.dispose(); m.dispose(); } }); renderer.dispose(); renderer.forceContextLoss(); };
  // The pictures come back, as if this had never run.
  const still = () => { if (over) return; free(); sizes.disconnect(); canvases.forEach((c) => c.remove()); items.forEach((li) => li.classList.remove('is-done')); list.classList.remove('is-live'); };
  const end = (i) => { state[i] = 'done'; at[i] = 1; items[i].classList.add('is-done'); };
  // Everything that has not ended is set at its end at once (a device it is too much for, or a reader who has gone past).
  const settle = (which) => { which.forEach((i) => { if (state[i] !== 'done') { end(i); draw(i); } }); if (state.every((s) => s === 'done')) free(); };

  function frame(now) {
    raf = 0; if (over) return;
    const gap = last ? now - last : 16; last = now;
    if (gap > 50 && gap < 400 && (slow += 1) > 8) { settle(STEPS.map((_, i) => i).filter((i) => state[i] === 'playing' || begins[i])); last = 0; next(); return; }
    clock += Math.min(gap, 50) / 1000; let busy = false;
    for (let i = 0; i < STEPS.length; i += 1) {
      if (state[i] === 'waiting' && begins[i] && clock >= begins[i]) state[i] = 'playing';
      if (state[i] === 'waiting' && begins[i]) busy = true;
      if (state[i] !== 'playing') continue;
      at[i] = Math.min((clock - begins[i]) / LONG[i], 1); draw(i);
      if (at[i] >= 1) { end(i); next(); } else busy = true;
    }
    if (state.every((s) => s === 'done')) { free(); return; }
    if (busy || state.some((s, i) => s === 'waiting' && begins[i])) raf = requestAnimationFrame(frame); else last = 0;
  }
  const wake = () => { if (!raf && !over) raf = requestAnimationFrame(frame); };
  // On a wide window they go one after another from the first; on a narrow one each goes when it is in view, the earlier first, one at a time.
  const run = () => { let k = 0; state.forEach((s, i) => { if (s === 'waiting' && !begins[i]) { begins[i] = clock + 0.001 + k * APART; k += 1; } }); wake(); };
  function next() {
    if (over || window.matchMedia(WIDE).matches || state.includes('playing') || state.some((s, i) => s === 'waiting' && begins[i])) return;
    const i = state.findIndex((s, k) => s === 'waiting' && inView[k]); if (i === -1) return;
    begins[i] = clock + 0.001; wake();
  }
  const watchers = [
    new IntersectionObserver(([entry]) => { if (live && entry.isIntersecting && window.matchMedia(WIDE).matches) run(); }, { threshold: 0.33 }),
    new IntersectionObserver((entries) => { for (const entry of entries) inView[canvases.indexOf(entry.target)] = entry.isIntersecting; if (live) next(); }, { threshold: 0.6 }),
  ];
  const sizes = new ResizeObserver(() => { if (!live) return; const changed = place(); if (changed && !over) canvases.forEach((_, i) => draw(i)); });
  glass.addEventListener('webglcontextlost', (event) => { event.preventDefault(); still(); });

  // Made a step at a time, between the page's own work; then, if the row is still unseen, all five take their pictures' places at once.
  (async () => {
    try {
      for (const name of STEPS) { await idle(); if (over) return; const m = MAKE[name](parts); m.node.visible = false; scene.add(m.node); made.push(m); }
      items.forEach((li, i) => li.append(canvases[i])); canvases.forEach((c) => { c.style.visibility = 'hidden'; }); place();
      for (let i = 0; i < STEPS.length; i += 1) { await idle(); if (over) return; draw(i); }
      if (seen()) { still(); return; }
      canvases.forEach((c) => { c.style.visibility = ''; }); list.classList.add('is-live'); live = true;
      watchers[0].observe(list); canvases.forEach((c) => watchers[1].observe(c)); sizes.observe(list);
    } catch { still(); }
  })();
  return { still, state };
}
