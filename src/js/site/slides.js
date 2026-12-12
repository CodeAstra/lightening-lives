// The home opening's photographs as slides (12 December 2026; the user: "can we use a slide in the
// hero; for the images"). The markup (index.njk) is a scroll-snap track of three figures: without
// script it is a row the reader scrolls or swipes by hand. With it, a marker for each photograph shows
// beside the label (the user, the same day: "can we remove play button etc."; the arrows and the pause
// went), the markers follow the track however it is moved, and it moves on by itself every 6 seconds.
// It holds while the pointer is over it or the keyboard is in it, while the tab is hidden and while it
// is off screen; it stops for good once the reader presses a marker or moves the track themselves
// (WCAG 2.2.2: that is how it is stopped). It never moves by itself for a reader who asked for less
// motion, and then a change is a cut, not a glide (the stylesheet's scroll-behavior). A change the
// reader asked for is said in a polite live region ("2 of 3: …"); one that happened by itself is not.
// No library: the track is the browser's own scroller.

export const DELAY = 6000;

// The slide a step of `step` from `current` lands on, wrapping at both ends.
export function nextIndex(current, count, step) {
  if (count < 1) return 0;
  return (((current + step) % count) + count) % count;
}

// The slide whose start is nearest the track's scroll position (starts: each slide's offset).
export function nearestIndex(starts, scroll) {
  let best = 0;
  starts.forEach((start, i) => { if (Math.abs(start - scroll) < Math.abs(starts[best] - scroll)) best = i; });
  return best;
}

// Whether it may move by itself now: playing, and nothing holding it. `keyboard` is the keyboard's focus
// inside the carousel; a marker a mouse has pressed keeps the focus too, but that is not a hold.
export function mayAdvance({ playing, reduced, hover, keyboard, hidden, offscreen }) {
  return Boolean(playing && !reduced && !hover && !keyboard && !hidden && !offscreen);
}

// Whether the focus on an element is the keyboard's (the browser's own :focus-visible), not a click's.
export function isKeyboardFocus(el) {
  try { return Boolean(el && el.matches(':focus-visible')); } catch { return false; }
}

// The slide a key goes to: Home the first, End the last; any other key is the browser's (null).
export function keyIndex(key, current, count) {
  if (count < 1) return null;
  if (key === 'Home') return 0;
  if (key === 'End') return count - 1;
  return null;
}

// What a screen reader hears when the reader changes the slide.
export function statusText(index, count, label) {
  return `${index + 1} of ${count}: ${label}`;
}

const clean = (text) => text.replace(/\s+/g, ' ').trim();

export function initSlides(doc = document) {
  const root = doc.querySelector('[data-slides]');
  if (!root) return;
  const track = root.querySelector('[data-slides-track]');
  const slides = [...track.children];
  const controls = root.querySelector('[data-slides-controls]');
  const dots = [...root.querySelectorAll('[data-slides-dot]')];
  const status = root.querySelector('[data-slides-status]');
  if (!slides.length || !controls) return;
  const win = doc.defaultView;
  const motion = win.matchMedia('(prefers-reduced-motion: reduce)');

  const state = { index: 0, playing: !motion.matches, reduced: motion.matches, hover: false, keyboard: false, hidden: doc.hidden, offscreen: false };
  let timer = 0;
  let asked = false; // whether the change under way is one the reader asked for
  let said = 0; // the slide the live region last named (the first is on screen as the page opens)
  let target = -1; // the slide a glide is on its way to: the dots wait for it rather than count past
  let pressed = false; // a finger or the mouse is down on the track: a scroll now is the reader's swipe

  // Each slide's start along the track: its offset from the first, as the track scrolls to it.
  const starts = () => slides.map((slide) => slide.offsetLeft - slides[0].offsetLeft);

  function show(index) {
    if (index === state.index) return;
    state.index = index;
    dots.forEach((dot, i) => (i === index ? dot.setAttribute('aria-current', 'true') : dot.removeAttribute('aria-current')));
  }

  // Said once the slide has settled, and only when the reader asked for it: a swipe past a slide on
  // the way to another, or a change the timer made, is not said.
  function say() {
    if (!asked || !status || state.index === said) return;
    said = state.index;
    status.textContent = statusText(said, slides.length, clean(slides[said].querySelector('figcaption')?.textContent ?? ''));
  }

  // 'auto' leaves the glide or the cut to the stylesheet (smooth, or not for less motion).
  function go(index) {
    const left = starts()[index];
    target = Math.abs(track.scrollLeft - left) > 1 ? index : -1;
    track.scrollTo({ left, behavior: 'auto' });
    show(index);
    say();
  }

  function schedule() {
    win.clearTimeout(timer);
    timer = 0;
    if (!mayAdvance(state)) return;
    timer = win.setTimeout(() => {
      asked = false;
      said = nextIndex(state.index, slides.length, 1);
      go(said);
      schedule();
    }, DELAY);
  }

  function setPlaying(on) {
    state.playing = on && !state.reduced;
    root.classList.toggle('is-playing', state.playing);
    schedule();
  }

  // The reader has taken over: it stops, and what they do next is said.
  function takeOver() {
    asked = true;
    target = -1;
    if (state.playing) setPlaying(false);
  }

  root.classList.add('is-live'); // the markers, kept unseen from the first paint, show (site.css)
  setPlaying(state.playing);

  controls.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    takeOver();
    if (button.dataset.slidesDot) go(Number(button.dataset.slidesDot));
  });

  // The track moved by the reader: a swipe or drag (the track scrolls while a finger is down: a plain
  // click on a photograph is not a take-over), a wheel turned sideways (a trackpad's swipe; one
  // scrolling the page past it is not), or the keys (the arrows and Page Up and Down scroll it as the
  // browser does; Home and End go to the first and the last).
  track.addEventListener('pointerdown', () => { pressed = true; }, { passive: true });
  ['pointerup', 'touchend'].forEach((type) => track.addEventListener(type, () => { pressed = false; }, { passive: true }));
  track.addEventListener('wheel', (event) => { if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) takeOver(); }, { passive: true });
  track.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown'].includes(event.key)) return;
    takeOver();
    const to = keyIndex(event.key, state.index, slides.length);
    if (to === null) return;
    event.preventDefault(); // not the page's own Home and End
    go(to);
  });

  // However it moved, the dots follow, once past half-way; during a glide asked for by a button or the
  // timer they already show where it is going. Once it settles (scrollend, or a pause in the scroll
  // events where the browser has no scrollend), the slide it settled on is said.
  let frame = 0;
  let still = 0;
  function settle() {
    target = -1;
    pressed = false;
    show(nearestIndex(starts(), track.scrollLeft));
    say();
  }
  track.addEventListener('scroll', () => {
    if (!('onscrollend' in win)) { win.clearTimeout(still); still = win.setTimeout(settle, 160); }
    if (frame) return;
    frame = win.requestAnimationFrame(() => {
      frame = 0;
      if (target >= 0) {
        if (Math.abs(track.scrollLeft - starts()[target]) > 1) return;
        target = -1;
      } else if (pressed) takeOver();
      show(nearestIndex(starts(), track.scrollLeft));
    });
  }, { passive: true });
  track.addEventListener('scrollend', settle);

  // Holds: while the mouse points at it, while the keyboard's focus is in it, in a hidden tab, off
  // screen. A click's focus is not a hold.
  const keyboard = () => { state.keyboard = root.contains(doc.activeElement) && isKeyboardFocus(doc.activeElement); schedule(); };
  root.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') { state.hover = true; schedule(); } });
  root.addEventListener('pointerleave', () => { state.hover = false; schedule(); });
  root.addEventListener('focusin', keyboard);
  root.addEventListener('focusout', (event) => { if (!root.contains(event.relatedTarget)) { state.keyboard = false; schedule(); } });
  // A Tab after a click turns the same focus into the keyboard's without a new focusin.
  root.addEventListener('keyup', keyboard);
  doc.addEventListener('visibilitychange', () => { state.hidden = doc.hidden; schedule(); });
  if ('IntersectionObserver' in win) {
    new win.IntersectionObserver(([entry]) => { state.offscreen = !entry.isIntersecting; schedule(); }, { threshold: 0.5 }).observe(track);
  }
  // A reader who asks for less motion while the page is open: it stops.
  motion.addEventListener('change', () => {
    state.reduced = motion.matches;
    setPlaying(state.playing);
  });
  // A new width moves each slide's start: keep the one shown in place. A phone's address bar showing
  // or hiding fires resize too, without a new width; that must not cut a glide short.
  let width = track.clientWidth;
  win.addEventListener('resize', () => {
    if (track.clientWidth === width) return;
    width = track.clientWidth;
    track.scrollTo({ left: starts()[state.index], behavior: 'instant' });
  });
}
