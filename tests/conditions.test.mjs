// Partner with us, Contact and the three condition pages open in the round (src/js/site/conditions.js; DESIGN.md, "The conditions"): red cells as thalassaemia makes
// them, round cells with sickled ones among them, and a motor nerve reaching a muscle. The user, 29 December 2026: "the 3d image
// seems to be blurred and also see the hero section has a lot of empty space". The finished picture is in the page, large enough
// for a double-density screen; a wide window that can draw it, for a reader who welcomes motion, gets it in 3D from that same picture.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import sharp from 'sharp';
import { NAMES, PAPER } from '../src/js/site/conditions.js';
import { load, pages, styles } from './helpers.mjs';

const PAGES = { '/contact/': 'reach', '/partner-with-us/': 'partners', '/solutions/sickle-cell-anaemia/': 'cells-sickle', '/solutions/spinal-muscular-atrophy/': 'nerve-muscle', '/solutions/thalassaemia/': 'cells-thal' };
const source = readFileSync('src/js/site/conditions.js', 'utf8').replace(/\/\/.*$/gm, '');

test('each condition page, Partner with us and Contact open on their own picture, on their own paper, and no other page has one', () => {
  assert.deepEqual(pages().filter((url) => load(url)('[data-scene]').length), Object.keys(PAGES));
  assert.deepEqual([...NAMES].sort(), Object.values(PAGES).sort());
  for (const [url, name] of Object.entries(PAGES)) {
    const $ = load(url); const host = $('.open [data-scene]');
    assert.equal(host.length, 1, url); assert.equal(host.attr('data-scene'), name, url); assert.ok(host.is('.cut[aria-hidden=true]'), url);
    assert.equal($('[data-boxes]').length, 0, 'one piece to a page');
    assert.equal($('.open').attr('data-paper'), PAPER[name], 'its shadow is the colour of its sheet');
    const img = host.find('img'); assert.equal(img.attr('src'), '/assets/paper/cut-' + name + '-1200.webp', url);
    assert.ok(img.attr('width') && img.attr('height') && img.attr('alt') === '', url);
  }
});

test('the picture is sharp on a double-density screen at every width, and light', async () => {
  const sheet = styles();
  assert.match(sheet, /\.open\.has-scene \{ --cut: min\(38vw, 36rem, 64svh\);/, 'at most 36rem wide: 864px on the largest screens, where 1rem is 24px');
  for (const name of NAMES) {
    const $ = load(Object.keys(PAGES).find((url) => PAGES[url] === name)); const img = $('[data-scene] img');
    assert.deepEqual(img.attr('srcset').split(', ').map((s) => s.split(' ')[1]), ['640w', '1200w', '1800w'], 'twice 864px and a little over');
    // rem in sizes is 16px whatever the root's size, so the widths the stylesheet gives in rem are written out
    assert.equal(img.attr('sizes'), '(min-width: 190rem) 864px, (min-width: 99rem) calc(18vw + 317px), (min-width: 62rem) 38vw, (min-width: 48rem) 20rem, min(60vw, 17rem)');
    for (const width of [640, 1200, 1800]) {
      const file = 'dist/assets/paper/cut-' + name + '-' + width + '.webp'; assert.ok(existsSync(file), file);
      const meta = await sharp(file).metadata(); assert.deepEqual([meta.width, meta.height, meta.hasAlpha], [width, width, true], file);
      // nothing is drawn at the picture's edge, so no shadow is cut off by it
      const { data, info } = await sharp(file).ensureAlpha().extractChannel('alpha').raw().toBuffer({ resolveWithObject: true }); let most = 0;
      for (let i = 0; i < info.width; i += 1) most = Math.max(most, data[i], data[(info.height - 1) * info.width + i], data[i * info.width], data[i * info.width + info.width - 1]);
      assert.ok(most <= 2, file + ' is clear along its edges (' + most + ')');
    }
    const largest = statSync('dist/assets/paper/cut-' + name + '-1800.webp').size; assert.ok(largest <= 210 * 1024, name + ' ' + Math.round(largest / 1024) + ' KB');
  }
});

test('it is drawn in 3D only on a wide window that welcomes it, from the picture itself, and gives way to the picture whenever it cannot', () => {
  const main = readFileSync('src/js/site/main.js', 'utf8'); const start = main.slice(main.indexOf('function initConditions'), main.indexOf('// Mobile menu'));
  assert.match(start, /classList\.contains\('folds'\)/); assert.match(start, /min-width: 62rem/); assert.match(start, /\.catch\(still\)/);
  assert.match(styles(), /\.folds \.cut\[data-scene\]:not\(\.is-live\) img \{ opacity: 1; \}/, 'the picture stays until the drawing lies over it');
  assert.match(source, /const drift = \(w, pace, phase\) => Math\.sin\(w \* pace \+ phase\) - Math\.sin\(phase\);/, 'the first drawing is the picture: nothing jumps');
  assert.match(source, /Math\.min\(window\.devicePixelRatio \|\| 1, 2\)/, "at the screen's own sharpness, two to one at most");
  assert.match(source, /webglcontextlost/); assert.match(source, /failIfMajorPerformanceCaveat: true/);
  assert.match(source, /IntersectionObserver/); assert.match(source, /if \(done \|\| !seen\) \{ last = 0; return; \}/, 'out of view, nothing is drawn');
  assert.match(source, /\(hover: hover\) and \(pointer: fine\)/, 'the lean is for a mouse');
  assert.doesNotMatch(source, /setInterval|addEventListener\('scroll'|scrollY|scrollTop/, 'nothing follows the scroll');
  assert.equal((source.match(/requestAnimationFrame\(/g) ?? []).length, 2, 'a frame is asked for by the frame before it, or on waking');
});

test('the opening is only as tall as its words, the picture about their middle line, and the condition a line under them', () => {
  const sheet = styles();
  assert.match(sheet, /\.open\.has-scene \.open-words \{ align-content: center; \}/);
  assert.match(sheet, /\.open\.has-scene \.open-cut \{ width: var\(--cut\); margin: calc\(var\(--cut\) \* -0\.5\) -1\.5rem; \}/, 'the picture adds no height of its own');
  assert.match(sheet, /\.test-about \{[^}]*margin-top: -4\.9rem/); assert.match(sheet, /\.test-about::before \{[^}]*inset: 4\.9rem 0 0/);
  assert.match(sheet, /@media \(max-width: 61\.99rem\) \{ \.open\.has-scene \.open-cut \{ width: min\(60vw, 17rem\);/, 'small on a phone, so the title is seen at once');
});
