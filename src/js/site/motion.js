// Motion that needs the page's own measurements (DESIGN.md, "Motion"). The site is paper and mostly lies still: the one thing that
// moves by itself is what stands in a page's opening, which drifts a little (conditions.js, boxes.js, hero.js). What is here:
//   the gel       its bands run once, the first time it is seen
//   a landing     what a link within the page points at is ringed once it is reached
// Nothing is pinned, and nothing follows the scroll (the user, 29 December 2026: "too dizzy and moving"). The home page's
// slides are hero.js.
// Nothing a page says is ever hidden waiting for a script, and a reader who has asked for less motion gets the
// finished page.

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// What this module moves (tests/motion.test.mjs pins the list).
export const BOUND = {
  gel: '[data-gel]',
  gelBand: '.lane-band',
};

// The gel: every band travels down from its well to where it settles, all lanes at once, the way DNA moves through
// a gel; then the page reads it (main.js, initGel, on ll:gel-ran).
function runGel(gel) {
  if (ScrollTrigger.isInViewport(gel, 0.3)) return;
  const bands = [...gel.querySelectorAll(BOUND.gelBand)];
  gsap.timeline({ scrollTrigger: { trigger: gel, start: 'top 70%', once: true }, onComplete: () => gel.dispatchEvent(new CustomEvent('ll:gel-ran')) })
    .from(bands, { y: (i, band) => -(band.offsetTop - (band.parentElement.querySelector('.lane-well')?.offsetTop ?? 0)), duration: 1.5, ease: 'power2.out', clearProps: 'transform' });
}

// A jump within the page lands with a ring: after the scroll, what was asked for is outlined and the outline fades,
// so the eye finds it among its neighbours. Whole bands are not ringed.
function landings(signal) {
  const ring = (target) => {
    if (!target || target.matches('section, main, body') || target.offsetHeight > window.innerHeight * 0.7) return;
    target.classList.add('is-landing');
    const colour = getComputedStyle(target).outlineColor;
    gsap.fromTo(target, { outlineColor: colour }, { outlineColor: 'rgba(47, 102, 169, 0)', duration: 1.2, delay: 0.3, ease: 'power1.inOut', onComplete: () => { target.classList.remove('is-landing'); gsap.set(target, { clearProps: 'outlineColor' }); } });
  };
  const afterScroll = (fn) => {
    let called = false; const go = () => { if (!called) { called = true; fn(); } };
    window.addEventListener('scrollend', go, { once: true, signal }); setTimeout(go, 900);
  };
  const named = (hash) => document.getElementById(decodeURIComponent(hash.slice(1)));
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href*="#"]');
    if (!link || link.origin !== location.origin || link.pathname !== location.pathname || !link.hash) return;
    const target = named(link.hash); if (target) afterScroll(() => ring(target));
  }, { signal });
  const target = location.hash && named(location.hash);
  if (!target) return;
  // ScrollTrigger measures the page by scrolling it to the top and back; when that comes before the browser's own
  // jump to the address's fragment, it cancels the jump and the page opens at its top. Once the page has loaded, it
  // lands there itself, at once.
  const land = () => { if (Math.abs(target.getBoundingClientRect().top) > window.innerHeight * 0.5) target.scrollIntoView({ block: 'start', behavior: 'instant' }); };
  if (document.readyState === 'complete') requestAnimationFrame(land);
  else window.addEventListener('load', () => requestAnimationFrame(land), { once: true, signal });
  afterScroll(() => ring(target));
}

export function initMotion() {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const stop = new AbortController();
    document.querySelectorAll(BOUND.gel).forEach(runGel);
    landings(stop.signal);
    // The type arrives after the page binds; measure again once it has.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!stop.signal.aborted) ScrollTrigger.refresh(); });
    return () => stop.abort();
  });
}
