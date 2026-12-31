// Every device, from a 320 px phone to a 4K screen and an ultrawide one (31 December 2026, the user: "It is not mobile ready as i
// see a odd gray color etc in mobile"). What a look at the pages at each size cannot be trusted to catch again.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { canShade, shadeIsRight } from '../src/js/site/shade.js';
import { keepLastWords } from '../src/lib/title-case-page.mjs';
import { load, pages, styles } from './helpers.mjs';

const css = styles();
const renderer = (extensions, alpha) => ({ getContext: () => ({ getExtension: (name) => (extensions.includes(name) ? {} : null), readPixels: (x, y, w, h, f, t, px) => { px[3] = alpha; } }) });

test('no grey square under a 3D object: a device that cannot draw its shadow keeps the finished picture', () => {
  assert.equal(canShade(renderer([])), false);
  assert.equal(canShade(renderer(['EXT_color_buffer_half_float'])), true);
  assert.equal(canShade(renderer(['EXT_color_buffer_float'])), true);
  assert.equal(shadeIsRight(renderer([], 0)), true, 'the corner of the drawing is clear');
  assert.equal(shadeIsRight(renderer([], 90)), false, 'the whole sheet is in shadow');
  for (const name of ['hero-objects', 'conditions', 'boxes', 'steps']) {
    const source = readFileSync(`src/js/site/${name}.js`, 'utf8');
    assert.match(source, /if \(!canShade\(renderer\)\) \{ renderer\.dispose\(\); return null; \}/, name);
    assert.match(source, /shadeIsRight\(/, name);
  }
});

test('a touch leaves nothing behind: what answers a pointer is only for a device that has one', () => {
  let depth = 0; let inside = 0; const loose = [];
  for (const line of css.replace(/\/\*[\s\S]*?\*\//g, '').split('\n')) {
    for (const part of line.split(/(?<=[{}])/)) {
      if (/@media[^{]*\(hover: hover\)[^{]*\{/.test(part)) inside = inside || depth + 1;
      else if (part.includes(':hover') && !inside) loose.push(part.trim());
      if (part.endsWith('{')) depth += 1;
      if (part.endsWith('}')) { depth -= 1; if (inside && depth < inside) inside = 0; }
    }
  }
  assert.deepEqual(loose, []);
  assert.match(css, /-webkit-tap-highlight-color: rgb\(47 102 169/, 'the touch itself is answered in blue, not grey');
});

test('a phone with a notch: the sheets run under it and the words stay clear of it', () => {
  assert.match(css, /--pad: max\(clamp\([^;]*env\(safe-area-inset-left\), env\(safe-area-inset-right\)\)/);
  for (const part of ['.menu-panel', '.site-footer']) assert.match(css, new RegExp(`\\${part} \\{[^}]*safe-area-inset-bottom`), part);
  for (const url of pages({ include404: true })) assert.match(load(url)('meta[name=viewport]').attr('content'), /viewport-fit=cover/, url);
});

test('the opening is one window high on any screen, an ultrawide one too', () => {
  assert.match(css, /--hero-h: max\(100svh, 29rem\);/);
  assert.match(css, /\.hero-paper \{[^}]*width: max\(100%, 18\.9 \* var\(--u\)\)/, 'and its sheet still covers it');
});

test('a title or a paragraph never ends on one short word by itself', () => {
  const hard = String.fromCharCode(160);
  const keep = (html) => keepLastWords(`<main>${html}</main>`).slice(6, -7);
  assert.equal(keep('<h2>The standard we design to</h2>'), `<h2>The standard we design${hard}to</h2>`);
  assert.equal(keep('<h2>One platform for all. <span class="h-mark">Built for any condition.</span></h2>'), `<h2>One platform for${hard}all. <span class="h-mark h-own">Built for any${hard}condition.</span></h2>`);
  assert.equal(keep('<h2>Spinal muscular atrophy</h2>'), '<h2>Spinal muscular atrophy</h2>', 'three words are left alone: joined, the first would be the lonely one');
  assert.equal(keep('<p>Write to <a href="/">our laboratory team</a></p>'), '<p>Write to <a href="/">our laboratory team</a></p>', 'a link keeps its own words');
  assert.equal(keep('<p>Haemoglobinopathy characterisation laboratories</p>'), '<p>Haemoglobinopathy characterisation laboratories</p>', 'long words may part, or a narrow phone would have to cut them');
});

test('a sentence to a line: a title\'s second weight starts its own after a full stop or a comma, on every page', () => {
  for (const url of pages()) {
    const $ = load(url);
    $('main h2 > .h-mark').each((_, el) => {
      const first = el.prev.data.trim();
      assert.equal($(el).hasClass('h-own'), /^[^.]+[.,]$/.test(first) && !$(el.parent).is('.album-h'), `${url} ${first}`);
    });
  }
  assert.match(css, /\.h-own \{ display: block; \}/);
});

test('a story on About opens on a phone that has no popovers: the same panel, by script', () => {
  const source = readFileSync('src/js/site/stories.js', 'utf8');
  assert.match(source, /'popover' in HTMLElement\.prototype\) return;/, 'every other browser does it by itself');
  assert.match(source, /'Escape'/); assert.match(source, /from\?\.focus/, 'and the reader is put back where they were');
  assert.match(css, /@supports not selector\(:popover-open\) \{\s*\.bio-panel \{ display: none;[^}]*\}\s*\.bio-panel\.is-open \{ display: block; translate: none; \}/);
  assert.match(readFileSync('src/js/site/main.js', 'utf8'), /initStories\(\);/);
});
