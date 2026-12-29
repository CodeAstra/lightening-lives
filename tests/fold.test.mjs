// What stands in a page's opening moves only where it can and where it is welcome (layout.njk, .folds). Until 29 December 2026 it was
// a piece cut from blue paper (src/js/site/fold.js), which the user found blurred; now each is in the round: conditions.test.mjs,
// boxes.test.mjs, home.test.mjs. fold.js only draws the pictures some share cards still use.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import vm from 'node:vm';
import { load, pages, styles } from './helpers.mjs';

test('no page has a piece cut from blue paper, and no page fetches what drew it', () => {
  assert.deepEqual(pages().filter((url) => load(url)('[data-fold]').length), []);
  assert.doesNotMatch(readFileSync('src/js/site/main.js', 'utf8'), /fold\.js/);
  const card = readFileSync('src/site/_social/card.njk', 'utf8');
  for (const [, figure] of card.matchAll(/"\/[\w-]+\/": "([\w-]+)"/g)) assert.ok(existsSync(`dist/assets/paper/cut-${figure}-1200.webp`), figure);
  assert.match(styles(), /\.cut \{[^}]*aspect-ratio: 1/);
  assert.match(styles(), /@media print \{[\s\S]*\.cut/, 'it is left out of print');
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
  // nerve, as Partner with us its partners and Contact its letter (conditions.js): they ask the same question first.
  const solid = ['/', '/contact/', '/partner-with-us/', '/solutions/', '/solutions/sickle-cell-anaemia/', '/solutions/spinal-muscular-atrophy/', '/solutions/thalassaemia/'];
  for (const url of solid) assert.ok(load(url).html().includes("'folds'"), url);
  for (const url of pages().filter((u) => !solid.includes(u))) assert.ok(!load(url).html().includes("'folds'"), url);
});
