// The motion module (DESIGN.md, Motion): what stands in a page's opening drifts a little (conditions.test.mjs, boxes.test.mjs). Nothing follows the
// scroll; the gel runs once; a landing is ringed; the rest answers the reader, in the
// stylesheet. Nothing at all for a reader who has asked for less motion, and nothing repeats.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { styles } from './helpers.mjs';

const src = () => readFileSync('src/js/site/motion.js', 'utf8');
const code = () => src().replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');

test('motion module respects reduced motion', () => {
  assert.match(src(), /export function initMotion/);
  assert.match(src(), /prefers-reduced-motion/); // the guard is read, not assumed
  // It is called from the page's behaviour.
  assert.match(readFileSync('src/js/site/main.js', 'utf8'), /initMotion\(/);
});

test('bundle budgets', () => {
  const gz = (f) => gzipSync(readFileSync(f)).length;
  assert.ok(gz('dist/assets/js/site.js') <= 90 * 1024, `site.js ${Math.round(gz('dist/assets/js/site.js') / 1024)} KB`);
  assert.ok(gz('dist/assets/js/site-scene.js') <= 260 * 1024, `site-scene.js ${Math.round(gz('dist/assets/js/site-scene.js') / 1024)} KB`);
  // The kits in 3D on Solutions: three.js again, without the film.
  assert.ok(gz('dist/assets/js/site-kits.js') <= 160 * 1024, `site-kits.js ${Math.round(gz('dist/assets/js/site-kits.js') / 1024)} KB`);
  // The objects on the home page's slides: three.js once more, fetched after the page has loaded.
  // The boxes in Solutions' opening, and the cells and the nerve on a condition's page, share them and add little.
  const withChunks = (f, seen = new Set()) => { if (!seen.has(f)) { seen.add(f); for (const [, c] of readFileSync(`dist/assets/js/${f}`, 'utf8').matchAll(/(?:from|import)\s*"\.\/(chunk-[\w-]+\.js)"/g)) withChunks(c, seen); } return seen; };
  for (const f of ['site-hero.js', 'site-boxes.js', 'site-conditions.js']) { const sum = [...withChunks(f)].reduce((s, c) => s + gz(`dist/assets/js/${c}`), 0); assert.ok(sum > 100 * 1024 && sum <= 175 * 1024, `${f} with its chunks ${Math.round(sum / 1024)} KB`); }
  // The gel is flat (26 October 2026): no bundle of its own.
  assert.ok(!existsSync('dist/assets/js/site-gel.js'), 'no site-gel.js');
  // GSAP is the page's, not the film's: in site.js or in a chunk site.js imports.
  const site = readFileSync('dist/assets/js/site.js', 'utf8');
  const chunks = [...site.matchAll(/from\s*"\.\/(chunk-[\w-]+\.js)"/g)].map((m) => readFileSync(`dist/assets/js/${m[1]}`, 'utf8'));
  assert.ok([site, ...chunks].some((js) => /GreenSock|gsap/i.test(js)), 'GSAP is loaded with the page');
  assert.ok(gz('dist/assets/js/site.js') + chunks.reduce((sum, js) => sum + gzipSync(js).length, 0) <= 90 * 1024, 'site.js with its chunks');
});

test('nothing loops: no endless animation in the stylesheet or the script (WCAG 2.2.2)', () => {
  const css = styles();
  const loops = [...css.matchAll(/([^{}]+)\{[^}]*\binfinite\b[^}]*\}/g)].map((m) => m[1].trim());
  assert.deepEqual(loops, [], 'no endless CSS animation');
  assert.doesNotMatch(code(), /repeat:\s*-1|yoyo/);
  assert.doesNotMatch(code(), /setInterval|cycleLogos/);
});

test('nothing follows the scroll: no section is pinned, scrubbed or played letter by letter (the user, 29 December 2026: "too dizzy and moving")', () => {
  const js = code();
  assert.doesNotMatch(js, /scrub:|pin:|parallax|acrostic/);
  assert.match(js, /once: true/, 'the gel runs once');
  const main = readFileSync('src/js/site/main.js', 'utf8');
  const reassured = main.slice(main.indexOf('function initReassured'), main.indexOf('function initFilm'));
  assert.ok(reassured.length > 200);
  assert.doesNotMatch(reassured, /setTimeout|IntersectionObserver|gsap/, 'REASSURED only answers the reader');
  for (const [, sel, rule] of styles().matchAll(/([^{}]+)\{([^{}]*)\}/g))
    if (/\.(word|criteria|crit-letter|crit-icon)\b/.test(sel)) assert.doesNotMatch(rule, /animation:|transition:[^;]*(transform|translate|scale|\ball\b)/, sel.trim());
});

test('what answers the pointer is the stylesheet\'s, and answers the keyboard too', () => {
  assert.doesNotMatch(code(), /pointerenter|mouseenter|mouseover/);
  const css = styles();
  for (const sel of ['.door', '.family-list a']) {
    const [keys, pointer] = [':focus-visible', ':hover'].map((state) => css.match(new RegExp(`${sel.replace('.', '\\.')}${state} \\{([^}]*)\\}`))?.[1]);
    assert.ok(keys, sel); assert.equal(keys, pointer, `${sel}: never for the pointer alone`);
  }
  assert.match(css, /:focus-visible \{[^}]*outline:/, 'and everything shows where the keyboard is');
});

test('what GSAP moves, the stylesheet does not transition, so nothing moves twice', () => {
  for (const [, sel, rule] of styles().matchAll(/([^{}]+)\{([^{}]*)\}/g))
    if (/\.lane-band/.test(sel)) assert.doesNotMatch(rule, /transition:[^;]*(transform|translate|scale|\ball\b)/, sel.trim());
});

test('initMotion binds exactly the listed selectors, and reaches elements only through the list (Task 2.3)', () => {
  // A later page cannot add a motion by accident: a new one is a new line here and in motion.js.
  const listed = Function(`return ${src().match(/export const BOUND = (\{[\s\S]*?\n\});/)[1]}`)();
  assert.deepEqual(listed, { gel: '[data-gel]', gelBand: '.lane-band' });
  // Every query on the page goes through BOUND; a quoted one looks inside an element the list gave.
  const queries = [...code().matchAll(/(\w+)\.querySelector(?:All)?\(\s*([^)]+)/g)].map((m) => [m[1], m[2].trim()]);
  assert.ok(queries.length > 0);
  for (const [on, q] of queries) if (on === 'document') assert.match(q, /^BOUND\.\w+$/, `unlisted query ${q}`);
});

// Final review (12 December 2026): ScrollTrigger's measuring (to the top and back) could come before
// the browser's jump to the address's fragment and cancel it, so /?state=MH#map from Technology now
// and then opened at the top of the home page. Once the page has loaded, it lands there itself.
test('an address with a fragment lands on it, even when ScrollTrigger measured first', () => {
  const js = code();
  assert.match(js, /const land = \(\) => \{ if \(Math\.abs\(target\.getBoundingClientRect\(\)\.top\) > window\.innerHeight \* 0\.5\) target\.scrollIntoView\(\{ block: 'start', behavior: 'instant' \}\); \};/);
  assert.match(js, /addEventListener\('load', \(\) => requestAnimationFrame\(land\), \{ once: true, signal \}\)/);
});
