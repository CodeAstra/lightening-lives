// The piece cut from blue paper on a page's opening (src/js/site/fold.js; DESIGN.md, "Motion"): it folds up off the sheet
// once, where the browser can draw it and the reader welcomes motion. Everywhere else, and whenever anything goes wrong, a
// finished picture of the same piece stands in the same place. The three condition pages have what the condition is, in the round,
// in its place (conditions.test.mjs), as Solutions has its boxes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import vm from 'node:vm';
import { KINDS } from '../src/js/site/fold.js';
import { load, pages, styles } from './helpers.mjs';

const source = readFileSync('src/js/site/fold.js', 'utf8');
const withPiece = pages().filter((url) => load(url)('[data-fold]').length);

test('one piece to a page, on the pages that have one, each with its finished picture and room kept for it', () => {
  assert.deepEqual(withPiece, ['/contact/', '/partner-with-us/']);
  for (const url of withPiece) {
    const $ = load(url); const host = $('[data-fold]');
    assert.equal(host.length, 1, url);
    assert.ok(KINDS.includes(host.attr('data-fold')), url);
    const img = host.find('img');
    assert.equal(img.attr('src'), `/assets/paper/cut-${host.attr('data-fold')}-1200.webp`, url);
    for (const src of img.attr('srcset').split(', ').map((s) => s.split(' ')[0])) assert.ok(existsSync(`dist${src}`), src);
    assert.ok(img.attr('width') && img.attr('height') && img.attr('alt') !== undefined, url);
  }
  assert.match(styles(), /\.cut \{[^}]*aspect-ratio: 1/);
});

// The few lines before first paint, run as the browser would, for each kind of reader.
const opens = ({ webgl = true, less = false, saves = false, arrives = true }) => {
  const script = load('/solutions/')('body script, head script').map((i, s) => load('/solutions/')(s).text()).get().find((s) => s.includes("'folds'"));
  assert.ok(script, 'the page decides before first paint');
  const on = new Set(); let later = null;
  const window = webgl ? { WebGL2RenderingContext: function () {} } : {};
  vm.runInNewContext(script, {
    window, navigator: { connection: { saveData: saves } }, matchMedia: (q) => ({ matches: /reduced-motion/.test(q) && less }), setTimeout: (fn) => { later = fn; },
    document: { documentElement: { classList: { add: (c) => on.add(c), remove: (c) => on.delete(c) } }, querySelector: () => (arrives ? {} : null) },
  });
  const first = on.has('folds'); later?.(); return [first, on.has('folds')];
};
test('the piece moves only where it can and where it is welcome; if the script never arrives, the picture comes back', () => {
  assert.deepEqual(opens({}), [true, true]);
  assert.deepEqual(opens({ less: true }), [false, false], 'less motion asked for');
  assert.deepEqual(opens({ saves: true }), [false, false], 'saving data');
  assert.deepEqual(opens({ webgl: false }), [false, false], 'no WebGL 2');
  assert.deepEqual(opens({ arrives: false }), [true, false], 'the script did not come');
  assert.match(styles(), /\.folds \.cut:not\(\.is-still\) img \{ opacity: 0; \}/);
  // Home has slides of solid objects in its place (hero.js), Solutions its boxes (boxes.js) and a condition's page its cells or its
  // nerve (conditions.js): they ask the same question first.
  const solid = ['/', '/solutions/', '/solutions/sickle-cell-anaemia/', '/solutions/spinal-muscular-atrophy/', '/solutions/thalassaemia/'];
  for (const url of solid) assert.ok(load(url).html().includes("'folds'"), url);
  for (const url of pages().filter((u) => !solid.includes(u) && !withPiece.includes(u))) assert.ok(!load(url).html().includes("'folds'"), url);
});

// The user, 29 December 2026: "can we add some 3d animations to it to make it more liverly". After it has folded up the
// piece floats: it rises over its shadow, sways and turns. "i do not want to show 'pause' button in hero sections": there
// is none, and a reader who has asked their device for less motion gets the finished picture.
test('it folds once and then floats: nothing follows the scroll, nothing is drawn unseen, and a lost or slow drawing gives way', () => {
  const code = source.replace(/\/\/.*$/gm, '');
  assert.doesNotMatch(code, /setInterval|addEventListener\('scroll'|scrollY|scrollTop/);
  assert.equal((code.match(/requestAnimationFrame\(/g) ?? []).length, 1, 'a frame is asked for in one place');
  assert.match(code, /if \(busy \|\| float\) wake\(\)/, 'and only while something moves');
  assert.match(code, /if \(done \|\| !seen\) \{ last = 0; return; \}/, 'out of view, nothing is drawn');
  assert.match(code, /const drifting = \(\) => !weak && lift\.to === 1/, 'it floats only while the device keeps up');
  assert.match(code, /webglcontextlost/);
  assert.match(code, /failIfMajorPerformanceCaveat/);
  assert.match(code, /IntersectionObserver/);
  assert.match(code, /\(hover: hover\) and \(pointer: fine\)/, 'the tilt is for a mouse');
  assert.match(styles(), /@media print \{[\s\S]*\.cut/, 'and it is left out of print');
});
