// The home page's slides (29 December 2026, the user: "For home hero..i want slide which says 'Low Cost per Test' etc with some
// 3d elements or images like mylabglobal"; DESIGN.md, "The slides"). Each slide is a sheet of paper: the next one is slid in
// over the last, torn edge first. The rail along the foot names them all and shows how long the present one has left.
//
// They change by themselves, and stop for good as soon as the reader chooses one (the rail, a swipe, an arrow key); they
// wait while a link or the rail is pointed at or focused, and while the opening is out of sight. There is no pause button
// (the user, the same day). A reader who has asked for less motion, or to save data, gets finished pictures and a slide
// that changes only when asked. Without script the slides are a row to scroll sideways (home.css).
import { beside } from './beside.js';

const HOLD = 4500; // how long a slide stays, its arrival included: time to read its line and see its object's story through (the user: 6.5 s was "too long")
const OVER = 850; // how long the next one takes to slide over it
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const objectsUrl = beside('site-hero.js');

export function initHero() {
  const root = document.documentElement;
  const hero = document.querySelector('[data-hero]');
  if (!hero) return;
  const slides = [...hero.querySelectorAll('.slide')]; const rail = hero.querySelector('.rail'); const names = [...rail.querySelectorAll('button')];
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const moving = root.classList.contains('folds'); // layout.njk: it can be drawn, and motion is welcome
  let at = 0; let top = 1; let auto = moving; let timer = null;

  hero.classList.add('is-on'); rail.hidden = false;
  slides.forEach((slide, i) => { slide.hidden = i !== 0; });

  // The reasons' titles arrive a word at a time. The words are the same to a screen reader, and to anyone who has asked for less motion.
  if (!calm.matches) for (const title of hero.querySelectorAll('h2')) {
    let w = 0; title.classList.remove('rise');
    for (const line of title.querySelectorAll('.h-line')) line.innerHTML = line.textContent.trim().split(/[ \n]+/).map((word) => `<span class="hero-word" style="--w:${w++}">${word}</span>`).join(' ');
  }
  // The next slide's photograph is fetched before it is wanted.
  const fetchPhotos = (slide) => slide.querySelectorAll('.slide-photo img').forEach((img) => { img.loading = 'eager'; });
  rail.addEventListener('pointerenter', () => slides.forEach(fetchPhotos), { once: true });

  // ---- Which slide, and for how long
  const waits = new Set();
  const wait = (why, on) => { if (on) waits.add(why); else waits.delete(why); if (timer?.playState === 'finished') return; if (waits.size) timer?.pause(); else timer?.play(); };
  function mark() {
    names.forEach((name, i) => { if (i === at) name.setAttribute('aria-current', 'true'); else name.removeAttribute('aria-current'); });
    hero.dataset.paper = slides[at].dataset.paper; window.dispatchEvent(new Event('scroll')); // the header takes the sheet's colour
    timer?.cancel(); timer = null;
    if (moving && document.readyState === 'complete') fetchPhotos(slides[(at + 1) % slides.length]);
    if (!auto) return;
    timer = names[at].querySelector('.rail-fill').animate([{ scale: '0 1' }, { scale: '1 1' }], { duration: HOLD, fill: 'both' });
    timer.onfinish = () => go(at + 1, 1);
    if (waits.size) timer.pause();
  }
  const pushed = new Map();
  const settle = () => { slides.forEach((slide, i) => { if (i === at) return; slide.hidden = true; slide.style.zIndex = ''; slide.style.translate = ''; leave(slide); }); top = 1; slides[at].style.zIndex = 1; };
  function go(to, dir, from) {
    const next = slides[(to + slides.length) % slides.length]; const last = slides[at];
    if (next === last) return;
    at = slides.indexOf(next);
    next.hidden = false; next.style.zIndex = top += 1; next.style.translate = ''; enter(next);
    mark();
    if (calm.matches) { settle(); return; }
    const width = hero.clientWidth; const start = from ?? dir * (width + 40);
    // Each sheet's push is kept by itself: one that comes back while it is still being pushed away must not lose its own arrival.
    pushed.get(next)?.cancel(); const push = last.animate([{ translate: '0px' }, { translate: `${-dir * width * 0.07}px` }], { duration: OVER, easing: EASE, fill: 'forwards' }); pushed.set(last, push);
    const slid = next.animate([{ translate: `${start}px` }, { translate: '0px' }], { duration: from === undefined ? OVER : OVER * 0.6, easing: EASE });
    slid.onfinish = () => { push.cancel(); if (slides[at] === next) settle(); };
  }
  const choose = (to, dir, from) => { auto = false; slides[0].parentElement.setAttribute('aria-live', 'polite'); go(to, dir, from); mark(); };

  // ---- The reader
  names.forEach((name, i) => name.addEventListener('click', () => choose(i, i > at ? 1 : -1)));
  rail.addEventListener('keydown', (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]; if (!step) return;
    event.preventDefault(); choose(at + step, step); names[at].focus();
  });
  hero.addEventListener('pointerover', (event) => { if (event.pointerType === 'mouse') wait('pointer', Boolean(event.target.closest('a, button'))); });
  hero.addEventListener('pointerleave', () => wait('pointer', false));
  hero.addEventListener('focusin', (event) => wait('focus', event.target.matches(':focus-visible')));
  hero.addEventListener('focusout', () => wait('focus', false));
  document.addEventListener('visibilitychange', () => wait('hidden', document.hidden));
  let seen = true;
  new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; wait('away', entry.intersectionRatio < 0.45); if (seen) wake(); }, { threshold: [0, 0.45, 0.6] }).observe(hero);

  // A finger draws the next sheet over, or the last one back.
  let drag = null;
  hero.addEventListener('touchstart', (event) => { if (event.touches.length === 1 && !event.target.closest('.rail')) drag = { x: event.touches[0].clientX, y: event.touches[0].clientY, dx: 0, sheet: null }; }, { passive: true });
  hero.addEventListener('touchmove', (event) => {
    if (!drag) return;
    const dx = event.touches[0].clientX - drag.x; const dy = event.touches[0].clientY - drag.y;
    if (!drag.sheet) { if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { drag = null; return; } if (Math.abs(dx) < 12) return; wait('finger', true); }
    const dir = dx < 0 ? 1 : -1; const sheet = slides[(at + dir + slides.length) % slides.length];
    if (drag.sheet && drag.sheet !== sheet) { drag.sheet.hidden = true; leave(drag.sheet); drag.sheet = null; }
    if (!drag.sheet) { drag.sheet = sheet; sheet.hidden = false; sheet.style.zIndex = top + 1; enter(sheet); }
    drag.dx = dx; drag.dir = dir; sheet.style.translate = `${dir * hero.clientWidth + dx}px`;
  }, { passive: true });
  const drop = () => {
    const done = drag; drag = null; if (!done?.sheet) return;
    const from = done.dir * hero.clientWidth + done.dx; wait('finger', false);
    if (Math.abs(done.dx) > Math.min(90, hero.clientWidth * 0.18)) { choose(at + done.dir, done.dir, from); return; }
    const back = done.sheet.animate([{ translate: `${from}px` }, { translate: `${done.dir * hero.clientWidth}px` }], { duration: calm.matches ? 1 : 300, easing: EASE, fill: 'forwards' });
    back.onfinish = () => { back.cancel(); if (slides[at] !== done.sheet) { done.sheet.hidden = true; done.sheet.style.translate = ''; leave(done.sheet); } };
  };
  hero.addEventListener('touchend', drop); hero.addEventListener('touchcancel', drop);

  // ---- The objects (hero-objects.js): each slide's own canvas over its finished picture
  let table = null; let raf = 0; let last = 0; let slow = 0; let fine = 1; const views = new Map(); const lean = { x: 0, y: 0, tx: 0, ty: 0 };
  function enter(slide) {
    const host = slide.querySelector('[data-object]');
    if (!host || !table) return;
    let view = views.get(slide);
    if (!view) { const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true'); host.append(canvas); view = { host, canvas, name: host.dataset.object, sheet: slide.dataset.paper }; views.set(slide, view); }
    if (view.on) return; // it is on its way already: a sheet let go of and chosen
    view.since = performance.now(); view.on = true; paint(view, view.since); if (!table) return; host.classList.add('is-live'); wake();
  }
  // The finished pictures come back, for good.
  const giveWay = () => { for (const view of views.values()) view.host.classList.remove('is-live'); table?.renderer.dispose(); table = null; };
  const tall = window.matchMedia('(orientation: portrait)');
  function paint(view, now) {
    const px = Math.round(Math.min(view.host.clientWidth * Math.min(window.devicePixelRatio || 1, 2), 1600) * fine);
    if (!px) return;
    if (view.canvas.width !== px) { view.canvas.width = px; view.canvas.height = px; }
    if (table.draw(view.name, view.canvas, (now - view.since) / 1000 - 0.12, lean.x, lean.y, view.sheet, tall.matches) === false) giveWay(); // its shadow is not right (shade.js)
  }
  function leave(slide) { const view = views.get(slide); if (view) view.on = false; }
  function frame(now) {
    raf = 0; const gap = last ? now - last : 16; last = now;
    const on = [...views.values()].filter((view) => view.on);
    if (!on.length || !seen || !table) { last = 0; return; }
    lean.x += (lean.tx - lean.x) * 0.07; lean.y += (lean.ty - lean.y) * 0.07;
    // Too much for this device: draw it smaller, and then give way to the finished pictures.
    slow = gap > 45 && gap < 400 ? slow + 1 : Math.max(0, slow - 0.5);
    if (slow > 24) { slow = 0; fine -= 0.35; if (fine < 0.4) { giveWay(); return; } }
    for (const view of on) { paint(view, now); if (!table) return; }
    raf = requestAnimationFrame(frame);
  }
  function wake() { if (!raf) raf = requestAnimationFrame(frame); }
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) hero.addEventListener('pointermove', (event) => {
    const x = event.clientX / window.innerWidth - 0.5; const y = event.clientY / window.innerHeight - 0.5; lean.tx = x * 0.34; lean.ty = y * 0.24;
    if (!calm.matches) { hero.style.setProperty('--look-x', x.toFixed(3)); hero.style.setProperty('--look-y', y.toFixed(3)); } // a photograph moves a little behind its torn edge
  }, { passive: true });
  if (moving) {
    const idle = (work) => (window.requestIdleCallback ? requestIdleCallback(work, { timeout: 1500 }) : setTimeout(work, 200));
    const fetchObjects = () => import(objectsUrl).then((module) => {
      table = module.stage(); if (!table) return;
      table.renderer.domElement.addEventListener('webglcontextlost', () => { for (const view of views.values()) view.host.classList.remove('is-live'); table = null; });
      if (at === 0) enter(slides[0]); // from the very pose of its picture; any other slide keeps its picture until it comes round again
      // The others are made ready while nothing else is happening, so none is late to its slide.
      const spare = document.createElement('canvas'); spare.width = 64; spare.height = 64; const rest = slides.slice(1).flatMap((slide) => slide.querySelector('[data-object]')?.dataset.object ?? []);
      const ready = () => { const name = rest.shift(); if (!name || !table) return; if (table.draw(name, spare, 0.5) === false) { giveWay(); return; } idle(ready); };
      idle(ready);
    }).catch(() => { /* the pictures stay */ });
    const soon = () => { fetchPhotos(slides[(at + 1) % slides.length]); fetchPhotos(slides[2]); idle(fetchObjects); };
    if (document.readyState === 'complete') soon(); else window.addEventListener('load', soon, { once: true });
  }
  mark();
}
