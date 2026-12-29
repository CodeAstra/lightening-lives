// Solutions' opening: the eight LitLife™ boxes standing together, with a dried blood spot card in front of them
// (src/js/site/boxes.js; DESIGN.md, "The boxes together"). The finished picture is in the page; a wide window that can draw it,
// for a reader who welcomes motion, gets it in 3D.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { BOX, FAMILY } from '../src/js/site/boxes.js';
import { load, pages } from './helpers.mjs';

const kits = JSON.parse(readFileSync('src/site/_data/kits.json', 'utf8'));
const all = kits.families.flatMap((f) => f.kits).filter((k) => k.model);
const source = readFileSync('src/js/site/boxes.js', 'utf8').replace(/\/\/.*$/gm, '');

test('the boxes stand in Solutions\' opening and nowhere else, with their finished picture and room kept for it', () => {
  assert.deepEqual(pages().filter((url) => load(url)('[data-boxes]').length), ['/solutions/']);
  const $ = load('/solutions/'); const host = $('.open [data-boxes]');
  assert.equal(host.length, 1); assert.ok(host.is('.cut[aria-hidden=true]')); assert.equal($('[data-fold]').length, 0, 'one piece to a page');
  assert.equal(host.find('img').attr('src'), '/assets/paper/cut-kits-1200.webp');
  for (const src of host.find('img').attr('srcset').split(', ').map((s) => s.split(' ')[0])) assert.ok(existsSync(`dist${src}`), src);
});

test('every kit is there once, in its own proportions, drawn from its own print', () => {
  assert.deepEqual(FAMILY.map((f) => f.kit).sort(), all.map((k) => k.model.kit).sort(), 'the heading says eight, and these are they');
  for (const { model } of all) assert.deepEqual(BOX[model.kit].box, model.box, model.kit);
  let weight = 0;
  for (const { kit, faces } of FAMILY) for (const side of faces) {
    assert.ok(existsSync(`src/assets/kits/${kit}/${side}.webp`), `${kit}'s ${side} is its real print`);
    const small = `dist/assets/paper/kits/${kit}-${side}.webp`; assert.ok(existsSync(small), small); weight += statSync(small).size;
  }
  assert.ok(weight <= 400 * 1024, `${Math.round(weight / 1024)} KB of print`);
});

test('it moves only on a wide window that welcomes it, and gives way to the picture whenever it cannot', () => {
  const main = readFileSync('src/js/site/main.js', 'utf8'); const start = main.slice(main.indexOf('function initBoxes'), main.indexOf('// Mobile menu'));
  assert.match(start, /classList\.contains\('folds'\)/); assert.match(start, /min-width: 62rem/); assert.match(start, /\.catch\(still\)/);
  assert.match(source, /webglcontextlost/); assert.match(source, /failIfMajorPerformanceCaveat: true/); assert.match(source, /\}, still\);/, 'print that does not come');
  assert.match(source, /IntersectionObserver/); assert.match(source, /if \(done \|\| !seen\) \{ last = 0; return; \}/, 'out of view, nothing is drawn');
  assert.match(source, /\(hover: hover\) and \(pointer: fine\)/, 'the lean is for a mouse');
  assert.doesNotMatch(source, /setInterval|addEventListener\('scroll'|scrollY|scrollTop/);
});
