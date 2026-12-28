// The home opening's scene answers the pointer and the scroll (src/js/site/cells.js).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ease, lean, passed } from '../src/js/site/cells.js';

test('the scene leans from its middle, by at most one each way', () => {
  const box = { left: 100, top: 50, width: 800, height: 400 };
  assert.deepEqual(lean(box, 500, 250), [0, 0]);
  assert.deepEqual(lean(box, 900, 450), [1, 1]);
  assert.deepEqual(lean(box, 0, -900), [-1, -1], 'a pointer outside it leans it no further');
});

test('it eases towards where it is going and arrives, so it comes to rest', () => {
  let at = 0;
  let steps = 0;
  while (at !== 1 && steps < 400) { at = ease(at, 1); steps += 1; }
  assert.equal(at, 1);
  assert.ok(steps > 10 && steps < 200, `${steps} frames`);
});

test('the share of the opening scrolled past, from none to all', () => {
  assert.equal(passed(0, 700), 0);
  assert.equal(passed(350, 700), 0.5);
  assert.equal(passed(5000, 700), 1);
  assert.equal(passed(-40, 700), 0, 'a phone that bounces at the top');
});

test('a reader who asked for less motion gets a still scene', () => {
  assert.match(readFileSync('src/js/site/cells.js', 'utf8'), /prefers-reduced-motion: reduce/);
});
