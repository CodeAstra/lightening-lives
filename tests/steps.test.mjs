// Technology's five steps, set moving once (src/js/site/steps.js and step-objects.js; DESIGN.md, "Motion"; the owner, 29 December
// 2026: "Play once, step by step ... then everything stays still. The text is readable from the start, and anyone who has motion
// turned off sees the still drawings."). The finished pictures are the page; the live ones only ever take over from them unseen.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { load, pages } from './helpers.mjs';

// The objects are made of the slides' materials, whose paper grain is drawn on a canvas: a stand-in for it is all they need here.
globalThis.document ??= { createElement: () => ({ width: 0, height: 0, getContext: () => ({ createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData() {} }) }) };
const { kit } = await import('../src/js/site/hero-objects.js');
const { MAKE, STEPS, CUT } = await import('../src/js/site/step-objects.js');
const { LONG, APART } = await import('../src/js/site/steps.js');

const strip = (file) => readFileSync(file, 'utf8').replace(/\/\/.*$/gm, '');
const source = strip('src/js/site/steps.js');
const main = readFileSync('src/js/site/main.js', 'utf8'); const start = strip('src/js/site/main.js').slice(main.replace(/\/\/.*$/gm, '').indexOf('function initSteps')).split('\nfunction ')[0];
const css = readFileSync('src/css/parts/pages.css', 'utf8');

test('the steps are on Technology and nowhere else: five finished pictures, and nothing of the live ones in the page', () => {
  assert.deepEqual(pages().filter((url) => load(url)('[data-steps]').length), ['/technology/']);
  const $ = load('/technology/'); const list = $('#method ol.method-steps[data-steps]');
  assert.equal(list.length, 1); assert.equal(list.children('li').length, STEPS.length);
  assert.deepEqual(list.find('li > img').map((i, img) => $(img).attr('src')).get(), STEPS.map((name) => '/assets/paper/drawing-' + name + '-640.webp'));
  list.find('img').each((i, img) => { assert.equal($(img).attr('alt'), ''); assert.equal($(img).attr('width') / $(img).attr('height'), 1.5, 'three wide by two high, as the live picture is'); });
  assert.equal($('#method canvas, #method button, #method [aria-live]').length, 0, 'no controls, no new words; the canvases are the script\'s');
  assert.equal(list.find('h3').length, 5); assert.equal(list.find('p').length, 5);
});

test('the pictures and the live steps are the same objects', () => {
  const drawings = readFileSync('scripts/paper/drawings.mjs', 'utf8');
  assert.match(drawings, /import \{ MAKE, STEPS, studio \} from '\.\.\/\.\.\/src\/js\/site\/step-objects\.js'/);
  assert.match(drawings, /STEPS\.map\(\(name\) => \[name, \(k\) => MAKE\[name\]\(k\)\.node\]\)/, 'a picture is a step as it was built');
  assert.match(drawings, /const \{ scene, camera \} = studio\(\)/, 'on the same table, under the same sun');
  assert.match(source, /from '\.\/step-objects\.js'/); assert.match(source, /studio\(\)/); assert.match(source, /look\(camera, STEPS\[i\]\)/);
  assert.deepEqual(Object.keys(MAKE), STEPS); assert.deepEqual(Object.keys(CUT), STEPS);
  for (const [left, top, wide, high] of Object.values(CUT)) assert.ok(left >= 0 && top >= 0 && left + wide <= 2400 && top + high <= 1600 && wide > 600 && high > 600);
});

// Everything pose() may have moved: where each part is, how it is turned, how large, whether it shows, and how much of it is drawn.
const record = (node) => { const all = []; node.traverse((o) => all.push([...o.position.toArray(), o.rotation.x, o.rotation.y, o.rotation.z, ...o.scale.toArray(), o.visible ? 1 : 0, o.geometry ? o.geometry.drawRange.count : 0].map((v) => (Number.isFinite(v) ? Math.round(v * 1e6) / 1e6 : String(v))).join(' '))); return all.join('|'); };
test('each step has one action, which starts and ends somewhere, and still() gives the finished picture back', () => {
  const parts = kit(); const said = []; const error = console.error; console.error = (...words) => said.push(words.join(' '));
  for (const name of STEPS) {
    const step = MAKE[name](parts); const built = record(step.node); assert.deepEqual(said, [], 'made without complaint');
    const seen = [0, 0.25, 0.5, 0.75, 1].map((t) => { step.pose(t); const now = record(step.node); assert.doesNotMatch(now, /NaN/, name + ' at ' + t); return now; });
    assert.equal(new Set(seen).size, 5, name + ' moves all the way through');
    step.pose(1); assert.equal(record(step.node), seen[4], name + ' rests where it ended');
    step.still(); assert.equal(record(step.node), built, name);
  }
  // The gel ends as its finished picture has it: the bands in the places they are drawn at.
  const gel = MAKE.separate(parts); const built = record(gel.node); gel.pose(1); assert.equal(record(gel.node), built); console.error = error;
});

test('it plays once, in under five seconds, about a second a step', () => {
  assert.equal(LONG.length, STEPS.length); for (const s of LONG) assert.ok(s >= 0.9 && s <= 1.25, String(s));
  assert.ok(APART < Math.min(...LONG), 'a slight overlap'); assert.ok(APART * (STEPS.length - 1) + LONG.at(-1) < 5, 'it moves by itself and has no pause button');
  assert.doesNotMatch(source, /setInterval|addEventListener\('scroll'|scrollY|scrollTop|pageYOffset|\.loop\b|replay/i, 'never follows the scroll, never loops, never replays');
  assert.doesNotMatch(source, /<button|aria-label|textContent|innerHTML|Audio/, 'no controls, no words, no sound');
  assert.match(source, /if \(state\.every\(\(s\) => s === 'done'\)\) \{ free\(\); return; \}/, 'the renderer is given back when the last has ended');
  assert.match(source, /renderer\.dispose\(\); renderer\.forceContextLoss\(\)/);
});

test('a picture is never swapped under a reader\'s eyes, and comes back whenever the drawing cannot run', () => {
  assert.match(source, /const seen = \(\) => list\.getBoundingClientRect\(\)\.top < window\.innerHeight;\s*if \(seen\(\)\) return null;/, 'already seen: nothing is touched');
  assert.match(source, /if \(seen\(\)\) \{ still\(\); return; \}/, 'seen while it was being made: the pictures stay');
  assert.match(source, /failIfMajorPerformanceCaveat: true/); assert.match(source, /catch \{ return null; \}/); assert.match(source, /webglcontextlost/); assert.match(source, /catch \{ still\(\); \}/);
  assert.match(source, /setAttribute\('aria-hidden', 'true'\)/);
  assert.match(source, /Math\.min\(window\.devicePixelRatio \|\| 1, 2\)/, 'the screen\'s own pixels, two to one at most');
  assert.match(source, /min-width: 62rem/); assert.match(source, /threshold: 0\.33/, 'a third of the row');
});

test('nothing is fetched for it with reduced motion, or before the opening is ready and the steps are near', () => {
  assert.match(start, /reducedMotion\.matches/); assert.match(start, /saveData/); assert.match(start, /WebGL2RenderingContext/);
  assert.match(start, /if \(!list \|\| reducedMotion\.matches[^\n]*\) return;/);
  assert.match(start, /contains\('film-live'\) && !root\.classList\.contains\('film-ready'\)/); assert.match(start, /rootMargin: '100% 0px'/);
  assert.match(start, /import\(stepsUrl\)\.then\(\(\{ mount \}\) => mount\(list\)\)\.catch\(\(\) => \{\}\)/, 'a failed download leaves the pictures');
  assert.match(main, /const stepsUrl = '\/assets\/js\/site-steps\.js';/); assert.match(main, /\n  initSteps\(\);\n/);
  assert.ok(existsSync('dist/assets/js/site-steps.js')); const size = statSync('dist/assets/js/site-steps.js').size; assert.ok(size <= 24 * 1024, Math.round(size / 1024) + ' KB');
  assert.doesNotMatch(readFileSync('dist/assets/js/site.js', 'utf8'), /forceContextLoss/, 'the page\'s own script does not carry it');
});

test('the line from each number to the next fills as its step ends, on a wide window only; the pictures keep their room', () => {
  const block = css.slice(css.indexOf('/* ---- Technology: the method'), css.indexOf('/* What a laboratory needs'));
  const wide = block.slice(block.indexOf('@media (min-width: 62rem)'));
  assert.match(wide, /li\.is-done:not\(:last-child\) h3::after \{ background-size: 100% 100%/); assert.match(wide, /linear-gradient\(var\(--act\), var\(--act\)\) 0 0 \/ 0 100% no-repeat, var\(--score\)/);
  assert.equal((block.match(/is-done/g) ?? []).length, 2, 'said in the wide rule and its comment, nowhere else');
  assert.match(block, /\.method-live \{ position: absolute;/); assert.match(block, /\.method-steps\.is-live \.method-img \{ visibility: hidden; \}/, 'hidden, not removed');
});
