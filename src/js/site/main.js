// The site's behaviour, ported from the approved design (designs/src/js/lumen/main.js): the menu,
// REASSURED, the map, and loading the opening film and the drawings in the pages' openings (boxes.js, conditions.js); and the enquiry form (enquire.js)
// and the Not found page's old addresses (not-found.js), each a few hundred bytes, so it rides in this bundle rather than costing a request of its own). Each
// part does nothing on a page without its markup. The film is a separate bundle (it carries three.js) and is only fetched when it will play.

// The map's data: one list of states, their outlines, and what each layer marks.
import { STATES } from '../map/india-states.js';
import { BORDERS } from '../map/india-borders.js';
import { LAYERS, LAYER_ORDER, mapLink, stateFromSearch } from '../map/map-layers.js';
import { initMotion } from './motion.js';
import { initEnquire } from './enquire.js';
import { initNotFound, initLostGel } from './not-found.js';
import { initTabs } from './tabs.js';
import { initHero } from './hero.js';
import { initStories } from './stories.js';
import { beside } from './beside.js';
import { laterYear } from '../../lib/year.mjs';

// This file is loaded as a module, where document.currentScript is null: the film's bundle is found
// beside this one through import.meta.url (beside.js), and so are the scripts fetched only where they are wanted.
const sceneUrl = beside('site-scene.js');
const root = document.documentElement;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function ready(fn) {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
  else fn();
}

// Solutions' opening: its eight boxes in 3D (boxes.js, a script of its own), on a wide window where the piece may move
// (layout.njk, .folds). A phone keeps the finished picture, which shows the same thing for a tenth of the download.
const boxesUrl = beside('site-boxes.js');
function initBoxes() {
  const host = document.querySelector('[data-boxes]');
  if (!host) return;
  const still = () => host.classList.add('is-still');
  if (!root.classList.contains('folds') || !window.matchMedia('(min-width: 62rem)').matches) { still(); return; }
  import(boxesUrl).then(({ mount }) => mount(host)).catch(still);
}

// A condition's page: its cells, or its nerve and muscle, in 3D (conditions.js, a script of its own), on a wide window where the
// piece may move. The finished picture is in the page and stays until the drawing lies over it; a phone keeps it.
const conditionsUrl = beside('site-conditions.js');
function initConditions() {
  const host = document.querySelector('[data-scene]');
  if (!host) return;
  const still = () => host.classList.add('is-still');
  if (!root.classList.contains('folds') || !window.matchMedia('(min-width: 62rem)').matches) { still(); return; }
  import(conditionsUrl).then(({ mount }) => mount(host)).catch(still);
}

// Technology's five steps, each doing its one action in turn, once (steps.js, a script of its own): only for a reader who
// welcomes motion and is not saving data, and nothing is fetched for it until the page's opening is ready and the steps are about
// a window away. Everyone else, and everyone until then, has the finished pictures.
const stepsUrl = beside('site-steps.js');
function initSteps() {
  const list = document.querySelector('[data-steps]');
  const net = navigator.connection;
  if (!list || reducedMotion.matches || !window.WebGL2RenderingContext || !('IntersectionObserver' in window) || (net && net.saveData)) return;
  let near = false; let asked = false;
  const opening = () => root.classList.contains('film-live') && !root.classList.contains('film-ready'); // the film is still on its way
  const go = () => {
    if (asked || !near || opening()) return;
    asked = true; look.disconnect(); wait.disconnect();
    import(stepsUrl).then(({ mount }) => mount(list)).catch(() => {});
  };
  const wait = new MutationObserver(go); wait.observe(root, { attributes: true, attributeFilter: ['class'] });
  const look = new IntersectionObserver(([entry]) => { near = entry.isIntersecting; go(); }, { rootMargin: '100% 0px' });
  look.observe(list);
}

// Mobile menu: a <details> element, closed again after choosing a link or pressing Escape.
function initMenu() {
  const menu = document.querySelector('[data-menu]');
  if (!menu) return;
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) menu.open = false;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
}

// REASSURED: each big letter and its criterion are filled together, whichever one is pointed at or focused. Nothing
// in it plays by itself.
function initReassured() {
  const letters = [...document.querySelectorAll('[data-word] button')];
  const rows = [...document.querySelectorAll('[data-criteria] > li')];
  if (!letters.length || letters.length !== rows.length) return;

  const select = (index) => {
    letters.forEach((letter, i) => letter.classList.toggle('is-on', i === index));
    rows.forEach((row, i) => row.classList.toggle('is-on', i === index));
  };
  letters.forEach((letter, index) => {
    letter.addEventListener('pointerenter', () => select(index));
    letter.addEventListener('focus', () => select(index));
    letter.addEventListener('click', () => {
      select(index);
      // Where the list stands under the word, bring the chosen criterion into view if it is not.
      const at = rows[index].getBoundingClientRect();
      if (at.top < 0 || at.bottom > window.innerHeight) rows[index].scrollIntoView({ block: 'center', behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    });
  });
  rows.forEach((row, index) => row.addEventListener('pointerenter', () => select(index)));
}

// The film. The head script has already decided whether it can play by itself (WebGL, and no
// request for reduced motion). Where it can play but should not start unasked, the still image
// carries a button that starts it.
function initFilm() {
  if (!document.querySelector('[data-film]')) return;
  const load = () => {
    const script = document.createElement('script');
    script.type = 'module';
    script.src = sceneUrl;
    // If the film cannot be fetched, the still stays, alone: the button that offered the film goes.
    script.onerror = () => {
      root.classList.remove('film-can', 'film-live');
      const play = document.querySelector('[data-film-play]');
      if (play) play.hidden = true;
    };
    document.head.appendChild(script);
  };
  // The film is fetched once the opening has been painted, so that its heading and text never wait
  // for three.js.
  if (root.classList.contains('film-live')) { requestAnimationFrame(() => setTimeout(load, 0)); return; }
  const play = document.querySelector('[data-film-play]');
  if (!play || !root.classList.contains('film-can')) return;
  play.hidden = false;
  play.addEventListener('click', () => {
    root.classList.add('film-live');
    load();
    const screen = document.querySelector('[data-film-screen]');
    if (screen) { screen.tabIndex = -1; screen.focus({ preventScroll: true }); }
  }, { once: true });
}

// The footer's copyright year: printed by the build, moved on here when the year has turned since (src/lib/year.mjs).
function initYear() {
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = laterYear(year.textContent);
}

// ---- The opening's announcement ---------------------------------------------------------------
// The build keeps the items that have not ended (src/lib/announcements.mjs); the reader's own clock
// decides which one is running now, so a pill never outlives its last day between deploys. Days are
// days in India. A preview (the dev server only) always shows.
const IST = '+05:30';
function initNews() {
  const list = document.querySelector('[data-news]');
  if (!list) return;
  const now = Date.now();
  let shown = false;
  for (const item of list.children) {
    const live = item.hasAttribute('data-preview')
      || (Date.parse(`${item.dataset.start}T00:00:00${IST}`) <= now && now <= Date.parse(`${item.dataset.end}T23:59:59.999${IST}`));
    item.hidden = shown || !live;
    if (live) shown = true;
  }
  list.hidden = !shown;
}

// ---- Innovate's gel ------------------------------------------------------------------------------
// The key under the gel lights one lane at a time: pointing at a read-out or focusing it lights its
// lane while it is held there; choosing it keeps it lit until it is chosen again. The lit lane is
// framed in butter, its name filled, and the other lanes dim. Once the bands have run (motion.js
// says so with ll:gel-ran), the three read-outs light in turn, once, the way a reader checks them;
// the reader's own pointing or choosing stops that.
function initGel() {
  const figure = document.querySelector('[data-gel]');
  if (!figure) return;
  const keys = [...figure.querySelectorAll('[data-gel-lane]')];
  const lanes = [...figure.querySelectorAll('.lane')];
  let held = -1;
  const show = (index) => {
    figure.classList.toggle('is-picking', index !== -1);
    lanes.forEach((lane, k) => lane.classList.toggle('is-on', k === index));
    keys.forEach((key) => key.classList.toggle('is-on', Number(key.dataset.gelLane) === index));
  };
  const pick = (index, { hold = false, hover = false, auto = false } = {}) => {
    if (hold) {
      held = held === index || index === -1 ? -1 : index;
      keys.forEach((key) => key.setAttribute('aria-pressed', String(Number(key.dataset.gelLane) === held)));
      show(held);
    } else if (hover) show(index === -1 ? held : index);
    else if (auto && held === -1) show(index);
  };
  let reading = [];
  let touched = false;
  const touch = () => { touched = true; reading.forEach(clearTimeout); reading = []; };
  keys.forEach((key) => {
    const lane = Number(key.dataset.gelLane);
    key.addEventListener('click', () => { touch(); pick(lane, { hold: true }); });
    key.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') { touch(); pick(lane, { hover: true }); } });
    key.addEventListener('pointerleave', (event) => { if (event.pointerType === 'mouse') pick(-1, { hover: true }); });
    key.addEventListener('focus', () => { if (key.matches(':focus-visible')) { touch(); pick(lane, { hover: true }); } });
    key.addEventListener('blur', () => pick(-1, { hover: true }));
  });
  figure.addEventListener('ll:gel-ran', () => {
    if (touched) return;
    const beat = 850;
    keys.forEach((key, k) => reading.push(setTimeout(() => pick(Number(key.dataset.gelLane), { auto: true }), 200 + k * beat)));
    reading.push(setTimeout(() => pick(-1, { auto: true }), 200 + keys.length * beat));
  }, { once: true });
}

// ---- Our work's map of the field programmes ------------------------------------------------------
// The map and its panels are in the page; without script every panel shows, one after another.
// With it, one state at a time: pointing at a worked state, tapping it, or choosing its chip (or the
// arrow keys among the chips) shows that state's panel and lights its outline and its pin.
function initFieldMap() {
  const root = document.querySelector('[data-fieldmap]');
  if (!root) return;
  const chips = [...root.querySelectorAll('[data-fm-pick]')];
  const panels = new Map([...root.querySelectorAll('[data-fm-panel]')].map((p) => [p.dataset.fmPanel, p]));
  const paths = new Map([...root.querySelectorAll('[data-fm-state]')].map((p) => [p.dataset.fmState, p]));
  const pins = new Map([...root.querySelectorAll('[data-fm-pin]')].map((p) => [p.dataset.fmPin, p]));
  let current = (chips.find((chip) => chip.getAttribute('aria-pressed') === 'true') || chips[0]).dataset.fmPick;
  root.classList.add('is-live');
  const select = (id, focus) => {
    if (!panels.has(id)) return;
    current = id;
    panels.forEach((panel, key) => { panel.hidden = key !== id; });
    chips.forEach((chip) => chip.setAttribute('aria-pressed', String(chip.dataset.fmPick === id)));
    paths.forEach((path, key) => path.classList.toggle('is-on', key === id));
    pins.forEach((pin, key) => pin.classList.toggle('is-on', key === id));
    const path = paths.get(id);
    if (path) path.parentNode.appendChild(path); // drawn last, so its outline is whole
    if (focus) chips.find((c) => c.dataset.fmPick === id)?.focus();
  };
  chips.forEach((chip, k) => {
    chip.addEventListener('click', () => select(chip.dataset.fmPick));
    chip.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      select(chips[(k + step + chips.length) % chips.length].dataset.fmPick, true);
    });
  });
  const svg = root.querySelector('.fieldmap-svg');
  svg.addEventListener('click', (e) => { const id = e.target.closest('[data-fm-state]')?.dataset.fmState; if (id) select(id); });
  svg.addEventListener('pointerover', (e) => { if (e.pointerType !== 'mouse') return; const id = e.target.closest('[data-fm-state]')?.dataset.fmState; if (id) select(id); });
  // A state's link to its account opens the account it goes to.
  root.addEventListener('click', (e) => { const more = document.querySelector(`${e.target.closest('.fm-story a')?.hash || '#none'} details`); if (more) more.open = true; });
  select(current);
}

// ---- Our work's photographs -----------------------------------------------------------------------
// Albums, one to an event (our-work.njk, photo-groups.mjs), all in the page. Each photograph opens large in PhotoSwipe, fetched
// on this page only and its core only when one is opened: it grows out of its tile, is swiped, dragged or stepped
// with the arrow keys through all the albums, carries its words and its album's title under it, and goes back to its tile
// with Escape or the close button, where the focus returns. A click before the viewer is ready waits for it.
const CHEVRON = (d) => `<svg aria-hidden="true" class="pswp__icn" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
function initMosaic() {
  const mosaic = document.querySelector('[data-mosaic]');
  if (!mosaic) return;
  // The viewer.
  const links = () => [...mosaic.querySelectorAll('a.tile-pic')];
  let viewer = null;
  const words = (link) => {
    const tile = link && link.closest('[data-mosaic-tile]');
    const read = (sel) => (tile && tile.querySelector(sel) ? tile.querySelector(sel).textContent.trim() : '');
    const album = tile && tile.closest('[data-album]');
    return { kind: album ? album.querySelector('h2').textContent.trim() : '', title: read('.tile-caption span'), body: '' };
  };
  const ready = () => {
    if (viewer) return viewer;
    viewer = import('photoswipe/lightbox').then(({ default: PhotoSwipeLightbox }) => {
      const box = new PhotoSwipeLightbox({
        gallery: mosaic,
        children: 'a.tile-pic',
        pswpModule: () => import('photoswipe'),
        mainClass: 'pswp-ll',
        showHideAnimationType: 'zoom',
        bgOpacity: 1,
        padding: { top: 64, bottom: 150, left: 24, right: 24 },
        wheelToZoom: false,
        closeTitle: 'Close (Escape)',
        zoomTitle: 'Zoom in or out',
        arrowPrevTitle: 'Previous photograph',
        arrowNextTitle: 'Next photograph',
        indexIndicatorSep: ' of ',
        errorMsg: 'This photograph could not be loaded.',
        arrowPrevSVG: CHEVRON('m15 5-7 7 7 7'),
        arrowNextSVG: CHEVRON('m15 5-7 7 7 7'), // PhotoSwipe mirrors the next arrow itself
        closeSVG: CHEVRON('M6 6l12 12M18 6 6 18'),
      });
      // A photograph still waiting behind "Show more" has no tile to grow from: it fades in instead.
      box.addFilter('thumbBounds', (bounds, data) => (data.element && data.element.closest('[hidden]') ? undefined : bounds));
      box.on('uiRegister', () => {
        box.pswp.ui.registerElement({
          name: 'words',
          order: 9,
          isButton: false,
          appendTo: 'root',
          html: '',
          onInit: (el, pswp) => {
            el.setAttribute('aria-live', 'polite');
            pswp.on('change', () => {
              const { kind, title, body } = words(pswp.currSlide && pswp.currSlide.data.element);
              const parts = [];
              if (title) { const t = document.createElement('span'); t.className = 'pswp-ll-title'; t.textContent = title; parts.push(t); }
              if (kind) { const k = document.createElement('span'); k.className = 'pswp-ll-kind'; k.textContent = kind; parts.push(k); }
              if (body) { const b = document.createElement('span'); b.className = 'pswp-ll-body'; b.textContent = body; parts.push(b); }
              el.replaceChildren(...parts);
            });
          },
        });
      });
      box.init();
      return box;
    });
    return viewer;
  };
  // Fetched at once (a few kilobytes; the core waits for the first photograph opened); a click that
  // comes before it is ready waits for it and opens the same photograph.
  mosaic.addEventListener('click', (event) => {
    const link = event.target.closest('a.tile-pic');
    if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    if (viewer && viewer.done) return;
    event.preventDefault();
    ready().then((box) => box.loadAndOpen(links().indexOf(link)));
  });
  ready().then(() => { viewer.done = true; }).catch(() => { viewer = null; });
}

// ---- The film's pins --------------------------------------------------------------------------
// Once the film has pinned every state we work in (scene.js lifts the wrapper's inert), each pin is a
// button. Pointing at one, focusing it or tapping it opens the card beside it: the state, what was
// screened there (map-layers.js, the Our work layer's line) and a link down to the map, which opens
// on Our work with the state picked (from another page, the home page's map, by its address). A tap
// goes to the nearest pin, since on a small map the pins' tap areas overlap; the arrow keys step
// between pins, and Escape, or a tap elsewhere, closes it.
function initPins() {
  const wrap = document.querySelector('[data-places-wrap]');
  if (!wrap) return;
  const card = wrap.querySelector('#place-card');
  const name = card.querySelector('[data-place-name]');
  const line = card.querySelector('[data-place-line]');
  const link = card.querySelector('[data-place-link]');
  const items = [...wrap.querySelectorAll('[data-place]')];
  const pins = items.map((item) => item.querySelector('.place-pin'));
  let open = -1;
  let held = false; // opened by a click or tap, so it stays when the pointer leaves

  const close = () => {
    if (open === -1) return;
    pins[open].setAttribute('aria-expanded', 'false');
    items[open].classList.remove('is-open');
    card.hidden = true;
    open = -1;
    held = false;
  };
  const show = (index, hold = false) => {
    if (index === open) { held = held || hold; return; }
    close();
    const item = items[index];
    const id = item.dataset.place;
    const state = STATES.find((entry) => entry.id === id);
    name.textContent = state ? state.n : id;
    line.textContent = LAYERS.work.note(id);
    link.dataset.state = id;
    link.href = mapLink(id); // the home page's map, with this state picked (Technology has no map)
    // The card opens to the pin's east, away from the page's text, unless it would leave the film
    // there. On a phone there is no room beside a pin: it is docked along the foot of the map.
    const docked = window.matchMedia('(max-width: 39.99rem)').matches;
    (docked ? wrap : item).appendChild(card);
    card.classList.toggle('is-docked', docked);
    item.classList.remove('is-west');
    card.hidden = false;
    const box = wrap.getBoundingClientRect();
    if (!docked && card.getBoundingClientRect().right > box.right - 8) item.classList.add('is-west');
    item.classList.add('is-open');
    pins[index].setAttribute('aria-expanded', 'true');
    open = index;
    held = hold;
  };
  const nearest = (x, y) => {
    let best = -1;
    let gap = Infinity;
    pins.forEach((pin, index) => {
      const r = pin.getBoundingClientRect();
      const d = Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y);
      if (d < gap) { gap = d; best = index; }
    });
    return best;
  };

  pins.forEach((pin, index) => {
    pin.addEventListener('click', (event) => {
      const chosen = event.detail === 0 ? index : nearest(event.clientX, event.clientY);
      if (chosen === open && held) close();
      else show(chosen, true);
    });
    pin.addEventListener('focus', () => { if (pin.matches(':focus-visible')) show(index); });
    items[index].addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') show(index); });
    items[index].addEventListener('pointerleave', (event) => { if (event.pointerType === 'mouse' && !held && open === index) close(); });
    items[index].addEventListener('focusout', (event) => { if (!items[index].contains(event.relatedTarget) && !held && open === index) close(); });
  });
  wrap.addEventListener('keydown', (event) => {
    const here = pins.indexOf(document.activeElement);
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (step && here !== -1) {
      event.preventDefault();
      pins[(here + step + pins.length) % pins.length].focus();
    } else if (event.key === 'Escape' && open !== -1) {
      const back = pins[open];
      close();
      back.focus();
    }
  });
  document.addEventListener('pointerdown', (event) => { if (open !== -1 && !wrap.contains(event.target)) close(); });
  link.addEventListener('click', (event) => {
    const id = link.dataset.state;
    const map = document.getElementById('map');
    if (!map || !id) return;
    event.preventDefault();
    close();
    document.dispatchEvent(new CustomEvent('ll:map-show', { detail: { layer: 'work', state: id } }));
    map.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
    const figure = map.querySelector('[data-map]');
    if (figure) figure.focus({ preventScroll: true });
  });
}

// ---- The map --------------------------------------------------------------------------------
// Every state is drawn to its own outline and filled by how strongly the chosen layer marks it.
// Choosing a layer changes the sentence and the key beside the map; picking a state out, by
// pointing at it, tapping it or stepping to it with the arrow keys, replaces the sentence with what
// the map knows about that state, under every layer at once.

const SVG = 'http://www.w3.org/2000/svg';
const PAD = 1.5; // map units of clear space round the country
const VIEW = { x: -44.1 - PAD, y: -50 - PAD, w: 88.2 + PAD * 2, h: 100 + PAD * 2 }; // the borders' own extent
const STEPS = [[0.9, 'is-strong'], [0.3, 'is-pale'], [0.05, 'is-faint']]; // how a state is cut, by how strongly the layer marks it (blocks.css)
// A name sits at the middle of its state. Where neighbours' names would run into each other, or a
// name would cover a place too small to be seen under it, these move it, in map units east and south.
const NAME_NUDGE = { MP: [-4.2, -0.6], JH: [2, 0.5], CG: [0.3, 2.4], OD: [4.2, 2.6], DL: [5.4, 0.3] };
// On a small map the names are no smaller, so they need moving further.
const NAME_NUDGE_SMALL = { GJ: [-4.5, -0.6], MP: [-1.5, -4.2], MH: [1.5, 0.9], JH: [3.5, 2.6], TS: [2, 2.4], CG: [-1.2, 3.4], OD: [7.2, 4.4], DL: [8.2, 0.4], PB: [-1.5, -1], WB: [5.5, 3] };
// A state with the emblem has it on the state itself, and its name under it: these move the pair
// where the state's middle would put it on a neighbour's name, or off a state too small to hold it.
const EMBLEM_NUDGE = { MP: [-4, -1.8], CG: [0.3, -1.2], JH: [0.6, -0.6], MH: [-1.2, -0.8], DL: [0, -0.4] };
const EMBLEM = '/assets/logo/lightening-lives-emblem.svg';
const SMALL_MAP = 430; // pixels across, below which the names use the second set
const NAMES_FROM = 235; // and below which the map is too small to carry more than one name

function initMap() {
  const layout = document.querySelector('[data-map-layout]');
  const figure = document.querySelector('[data-map]');
  const inputs = [...document.querySelectorAll('input[name="map-layer"]')];
  const readout = document.querySelector('[data-map-readout]');
  const key = document.querySelector('[data-map-key]');
  const still = document.querySelector('[data-map-still]');
  const country = document.querySelector('[data-map-country]');
  const card = document.querySelector('[data-map-state]');
  if (!figure || !inputs.length || !readout || !card) return;

  const layer = () => (inputs.find((input) => input.checked) || inputs[0]).value;
  const at = (x, z) => [`${(((x - VIEW.x) / VIEW.w) * 100).toFixed(2)}%`, `${(((z - VIEW.y) / VIEW.h) * 100).toFixed(2)}%`];

  // --- Draw it ---
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', `${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`);
  svg.setAttribute('aria-hidden', 'true');
  // The country on the page, then each marked state's shadow, then the states themselves (which answer the pointer).
  const draw = (group, d, name) => { const path = document.createElementNS(SVG, 'path'); path.setAttribute('d', d); path.setAttribute('class', name); group.appendChild(path); return path; };
  const ground = document.createElementNS(SVG, 'g');
  const states = document.createElementNS(SVG, 'g');
  draw(ground, BORDERS.join(''), 'country');
  const shades = BORDERS.map((d) => draw(ground, d, 'shade'));
  const paths = BORDERS.map((d, index) => { const path = draw(states, d, 'state'); path.dataset.state = String(index); return path; });
  svg.append(ground, states);

  const names = document.createElement('ol');
  names.className = 'map-names';
  names.setAttribute('aria-hidden', 'true');
  // As tall as the drawing, not the figure: on a phone a picked state's card docks under the map
  // inside the figure, and the names and emblems, placed in shares of this box, would slide south
  // with it (seen in the final review of 12 December 2026, landing from Technology's "See on the map").
  names.style.bottom = 'auto';
  names.style.aspectRatio = `${VIEW.w} / ${VIEW.h}`;
  // Under Our work a picked state's name becomes its chip: the name, then what was screened there
  // (content 6.2). States, not towns, are marked (R2): a state we have worked in carries the
  // emblem, on every layer, with its name under it (25 October 2026, after the poster's map).
  const nameItems = STATES.map((state) => {
    const item = document.createElement('li');
    item.dataset.state = state.n;
    const name = document.createElement('b');
    const line = document.createElement('small');
    name.append(state.n, line);
    if (LAYERS.work.states[state.id]) {
      const emblem = document.createElement('img');
      emblem.className = 'map-emblem';
      emblem.src = EMBLEM;
      emblem.alt = '';
      emblem.width = emblem.height = 60;
      item.classList.add('has-emblem');
      item.appendChild(emblem);
    }
    item.appendChild(name);
    names.appendChild(item);
    return item;
  });
  figure.append(svg, names);
  figure.classList.add('is-live');
  figure.tabIndex = 0;
  figure.setAttribute('role', 'group');
  if (layout) layout.classList.add('is-live');

  // --- What it shows ---
  let hovered = -1; // the state under the pointer
  let pinned = -1; // the state chosen by a click, a tap or the arrow keys
  let small = false;
  let tiny = false;
  let waiting = false; // not yet seen: the country is drawn, and no state is marked
  const picked = () => (hovered !== -1 ? hovered : pinned);
  const level = (index) => LAYERS[layer()].level(STATES[index].id);

  function placeNames() {
    const nudges = small ? NAME_NUDGE_SMALL : NAME_NUDGE;
    STATES.forEach((state, index) => {
      const nudge = (LAYERS.work.states[state.id] ? EMBLEM_NUDGE : nudges)[state.id] || [0, 0];
      [nameItems[index].style.left, nameItems[index].style.top] = at(state.x + nudge[0], state.z + nudge[1]);
    });
  }

  // Which names and outlines stand out: the states the layer marks fully are named, and so is a
  // picked state; under Our work a picked state's name carries its chip line.
  function showMarks() {
    const chosen = picked();
    paths.forEach((path, index) => path.classList.toggle('is-on', index === chosen));
    // Drawn last, so its heavier outline is not overlapped; but a state that has the focus (a
    // television's spatial navigation) stays where it is, since moving it would drop the focus.
    if (chosen !== -1 && document.activeElement !== paths[chosen]) states.appendChild(paths[chosen]);
    nameItems.forEach((item, index) => {
      // On a small map a state with the emblem is marked by it alone; its name comes with a pick.
      const marked = level(index) >= 0.9 && !tiny && !(small && LAYERS.work.states[STATES[index].id]);
      // The picked state's card carries its name and line, so its own label steps aside.
      item.querySelector('small').textContent = '';
      item.classList.remove('has-chip');
      item.classList.toggle('is-shown', index !== chosen && marked);
      item.classList.toggle('is-on', index === chosen);
    });
  }

  // A change of layer spreads across the map from the middle of what the new layer marks, state by state.
  function paint(spread) {
    let from = null;
    if (spread && !reducedMotion.matches) {
      const marked = STATES.filter((state) => LAYERS[layer()].level(state.id) >= 0.9);
      from = marked.length
        ? { x: marked.reduce((sum, state) => sum + state.x, 0) / marked.length, z: marked.reduce((sum, state) => sum + state.z, 0) / marked.length }
        : null;
    }
    paths.forEach((path, index) => {
      const mark = waiting ? 0 : level(index);
      const step = STEPS.find(([least]) => mark >= least)?.[1];
      const wait = from ? `${Math.round(Math.hypot(STATES[index].x - from.x, STATES[index].z - from.z) * 11)}ms` : '0ms';
      path.style.setProperty('--d', wait); shades[index].style.setProperty('--d', wait);
      for (const [, name] of STEPS) path.classList.toggle(name, name === step);
      shades[index].classList.toggle('is-up', mark >= 0.3);
    });
  }

  // What the map knows about the picked state, in a card beside the state itself (25 October 2026):
  // the current layer's line first, the others under it. It sits to the state's right, or its left
  // near the edge, or above or below where neither side fits; on a small map, or where there is no
  // hover, it docks under the map. The text column keeps the country's sentence and key; a pick by
  // click, tap or keys is also said to screen readers there.
  const tip = document.createElement('div');
  tip.className = 'map-tip';
  tip.hidden = true;
  tip.setAttribute('aria-hidden', 'true');
  const tipLayer = document.createElement('p'); tipLayer.className = 'map-tip-layer';
  const tipName = document.createElement('p'); tipName.className = 'map-tip-name';
  const tipNote = document.createElement('p'); tipNote.className = 'map-tip-note';
  const tipRest = document.createElement('dl'); tipRest.className = 'map-tip-rest';
  tip.append(tipName, tipLayer, tipNote, tipRest);
  figure.appendChild(tip);
  const said = document.createElement('p');
  said.className = 'sr-only';
  country.appendChild(said);
  card.hidden = true;
  const docked = () => figure.clientWidth < 448 || window.matchMedia('(hover: none)').matches;

  function placeTip(index) {
    const fig = figure.getBoundingClientRect();
    const box = paths[index].getBoundingClientRect();
    const b = { left: box.left - fig.left, right: box.right - fig.left, top: box.top - fig.top, bottom: box.bottom - fig.top };
    const w = tip.offsetWidth; const h = tip.offsetHeight; const W = fig.width; const H = fig.height; const gap = 12;
    const cy = (b.top + b.bottom) / 2; const cx = (b.left + b.right) / 2;
    const clampY = (y) => Math.min(Math.max(8, y), H - h - 8);
    const clampX = (x) => Math.min(Math.max(8, x), W - w - 8);
    let x; let y;
    if (b.right + gap + w <= W - 4) { x = b.right + gap; y = clampY(cy - h / 2); }
    else if (b.left - gap - w >= 4) { x = b.left - gap - w; y = clampY(cy - h / 2); }
    else if (b.top - gap - h >= 4) { x = clampX(cx - w / 2); y = b.top - gap - h; }
    else { x = clampX(cx - w / 2); y = Math.min(b.bottom + gap, H - h - 4); }
    tip.style.left = `${Math.round(x)}px`;
    tip.style.top = `${Math.round(y)}px`;
  }

  function showState() {
    const index = picked();
    const state = index === -1 ? null : STATES[index];
    country.hidden = false;
    if (!state) { tip.hidden = true; tip.classList.remove('is-shown'); return; }
    const current = layer();
    tipLayer.textContent = LAYERS[current].name;
    tipName.textContent = state.n;
    const chipOf = LAYERS[current].chip;
    const chip = chipOf ? chipOf(state.id).replace(`${state.n} · `, '') : '';
    tipNote.textContent = LAYERS[current].note(state.id) || chip || 'Nothing marked here on this layer.';
    tipRest.replaceChildren(...LAYER_ORDER.filter((name) => name !== current && LAYERS[name].note(state.id)).map((name) => {
      const row = document.createElement('div');
      const term = document.createElement('dt');
      const detail = document.createElement('dd');
      term.textContent = LAYERS[name].name;
      detail.textContent = LAYERS[name].note(state.id);
      row.append(term, detail);
      return row;
    }));
    tip.hidden = false;
    tip.classList.toggle('is-docked', docked());
    if (!docked()) placeTip(index);
    else { tip.style.left = ''; tip.style.top = ''; }
    requestAnimationFrame(() => tip.classList.add('is-shown'));
    if (index === pinned && hovered === -1) said.textContent = `${state.n}. ${LAYERS[current].name}: ${tipNote.textContent}`;
  }

  function showLayer(spread) {
    const input = inputs.find((item) => item.checked) || inputs[0];
    readout.textContent = input.dataset.readout;
    if (still && input.dataset.still && !figure.classList.contains('is-live')) still.src = input.dataset.still;
    if (key) {
      key.replaceChildren(...LAYERS[input.value].key.map((entry) => {
        const item = document.createElement('li');
        const swatch = document.createElement('i');
        swatch.className = `key key-${entry.tone}`;
        item.append(swatch, entry.text);
        return item;
      }));
    }
    paint(spread);
    showMarks();
    showState();
  }

  function pick() {
    paint(false);
    showMarks();
    showState();
  }
  const hover = (index) => { if (index !== hovered) { hovered = index; pick(); } };
  const keep = (index) => { if (index !== pinned) { pinned = index; pick(); } };
  const stateOf = (target) => {
    const path = target && target.closest ? target.closest('[data-state]') : null;
    return path ? Number(path.dataset.state) : -1;
  };

  // Pointing at a state picks it out for as long as the pointer is on it. A click or a tap keeps it
  // picked out; a click or tap on the same state, or off the country, lets it go.
  // With no pointer (a television), the browser's own hover follows its focus a step behind; the
  // focus picks the state there (see focusin below), so hover is not listened to.
  const pointless = () => window.matchMedia('(pointer: none)').matches;
  svg.addEventListener('pointerover', (event) => { if (event.pointerType !== 'touch' && !pointless()) hover(stateOf(event.target)); });
  svg.addEventListener('pointerout', (event) => { if (!pointless() && stateOf(event.relatedTarget) === -1) hover(-1); });
  svg.addEventListener('click', (event) => {
    const index = stateOf(event.target);
    keep(index === pinned ? -1 : index);
  });
  // The arrow keys step through the states in the order of their names, while the map holds them.
  // With a keyboard it holds them as soon as it has the focus. With a remote and no pointer, as on a
  // television, the arrow keys are how the reader moves about the page, so the map holds them only
  // after Enter ("Select a state", the hint says). Escape lets go, and so does moving on (R3).
  const byName = STATES.map((state, index) => index).sort((a, b) => STATES[a].n.localeCompare(STATES[b].n));
  const remote = pointless;
  let holding = false; // whether the arrow keys are the map's
  let keyed = false; // whether the picked state was picked with the keys
  const label = () => figure.setAttribute('aria-label', remote()
    ? 'Map of India. Press Enter, then use the arrow keys to step through the states; Escape lets go.'
    : 'Map of India. Use the arrow keys to step through the states; Escape lets go.');
  label();
  const letGo = () => { holding = false; if (keyed) { keyed = false; keep(-1); } };
  figure.addEventListener('focus', () => { label(); holding = !remote(); });
  // A television's browser moves its focus over the states themselves with the arrow keys (spatial
  // navigation treats each state as a target, since the map answers to clicks): the state with the
  // focus is the picked one, as a state pointed at is.
  figure.addEventListener('focusin', (event) => {
    const index = stateOf(event.target);
    if (index !== -1) { keyed = true; keep(index); }
  });
  figure.addEventListener('focusout', (event) => { if (!figure.contains(event.relatedTarget)) letGo(); });
  figure.addEventListener('keydown', (event) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (step && holding) {
      event.preventDefault();
      const here = byName.indexOf(pinned);
      keyed = true;
      keep(byName[(here === -1 ? (step > 0 ? 0 : byName.length - 1) : here + step + byName.length) % byName.length]);
    } else if ((event.key === 'Enter' || event.key === ' ') && !holding) {
      event.preventDefault();
      holding = true;
      keyed = true;
      if (pinned === -1) keep(byName[0]);
    } else if (event.key === 'Escape' && (holding || pinned !== -1)) {
      event.preventDefault();
      holding = false;
      keyed = false;
      keep(-1);
    }
  });

  inputs.forEach((input) => input.addEventListener('change', () => showLayer(true)));
  // The names keep their size when the map shrinks, so a small map places them differently and a
  // very small one shows only the name of a picked state.
  const measure = () => {
    const width = figure.clientWidth;
    const nowSmall = width < SMALL_MAP;
    const nowTiny = width < NAMES_FROM;
    if (nowSmall === small && nowTiny === tiny && nameItems[0].style.left) return;
    small = nowSmall;
    tiny = nowTiny;
    placeNames();
    showMarks();
  };
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(figure);
  // The film's card sends the reader here with a state: the map opens on that layer with it picked.
  document.addEventListener('ll:map-show', (event) => {
    const { layer: wanted, state } = event.detail || {};
    const input = inputs.find((item) => item.value === wanted);
    if (input && !input.checked) { input.checked = true; showLayer(true); }
    const index = STATES.findIndex((entry) => entry.id === state);
    if (index !== -1) { hovered = -1; keep(index); }
  });
  window.addEventListener('resize', measure);
  // A page restored from history can come back with a different layer already chosen.
  window.addEventListener('pageshow', () => showLayer(false));
  measure();
  showLayer(false);

  // The first time the map comes into view, the chosen layer spreads out from where it marks most
  // (the gesture a change of layer makes), then the names arrive, and the emblems last, nearest our
  // own state first. Not for a reader who asked for less motion, nor when it is in view at once.
  const open = figure.getBoundingClientRect();
  if (reducedMotion.matches || !('IntersectionObserver' in window) || open.top < window.innerHeight) return;
  const home = STATES.find((state) => state.n === 'Telangana');
  nameItems.forEach((item, index) => {
    const away = home ? Math.hypot(STATES[index].x - home.x, STATES[index].z - home.z) : 0;
    item.style.setProperty('--d', `${Math.round(away * 9)}ms`);
  });
  figure.classList.add('is-waiting');
  waiting = true;
  paint(false);
  const show = () => { waiting = false; figure.classList.remove('is-waiting'); };
  const reveal = () => {
    if (!waiting) return;
    waiting = false;
    paint(true);
    setTimeout(show, 650);
  };
  const seen = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    seen.disconnect();
    requestAnimationFrame(reveal);
  }, { rootMargin: '0px 0px -30% 0px' });
  seen.observe(figure);
  // A choice made before it was seen takes over.
  for (const input of inputs) input.addEventListener('change', () => { seen.disconnect(); if (waiting) { show(); paint(true); } });
  document.addEventListener('ll:map-show', () => { seen.disconnect(); show(); paint(true); });
}

// Sent to the map from the film's card on another page (/?state=MH#map, Technology since 12 December
// 2026): once the map is ready, it opens as that card's link would have opened it on this page. An
// unknown or missing state does nothing.
function openMapFromAddress() {
  const asked = stateFromSearch(location.search);
  if (!asked || !document.querySelector('[data-map]')) return;
  document.dispatchEvent(new CustomEvent('ll:map-show', { detail: { layer: 'work', state: asked } }));
}

ready(() => {
  initMenu();
  initYear();
  initNews();
  initBoxes();
  initConditions();
  initSteps();
  initHero();
  initStories();
  initPins();
  initFieldMap();
  initTabs(document.querySelector('[data-tabs]'));
  initReassured();
  initMap();
  openMapFromAddress();
  initGel();
  initMosaic();
  initFilm();
  initMotion();
  initEnquire();
  initNotFound();
  initLostGel();
});
