// The stylesheet carries the chosen design: its tokens, its self-hosted type, the page's scaling, and
// no new px sizes. Reads dist/, which `npm test` builds first.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path, { join } from 'node:path';
import { styles } from './helpers.mjs';

const built = () => readFileSync('dist/assets/css/site.css', 'utf8');

test('tokens carry the chosen design: seven papers, one typeface', () => {
  const css = built().replace(/\s+/g, '').toLowerCase();
  for (const s of ['--ff-display:"aneklatin"', '--ff-body:"aneklatin"', '--sun:#e58a4e', '--drop:#be4334', '--canopy:#2e3950'])
    assert.ok(css.includes(s), s);
  for (const paper of ['cream', 'butter', 'apricot', 'sky', 'teal', 'mint']) assert.match(css, new RegExp(`\\[data-paper="?${paper}"?\\]`), paper);
});

// The client review (P1, 27 October 2026): the name beside the emblem larger, and the tagline
// written as "Every Life Matters", not in capitals.
test('the brand line is in title case and the brand name larger', () => {
  const css = built().replace(/\s+/g, '');
  const lines = css.match(/(?:^|[{},])\.brand-line\{[^}]*\}/g) ?? [];
  assert.ok(lines.length > 0);
  for (const r of lines) assert.doesNotMatch(r, /text-transform:uppercase/, r);
  const px = (rule) => Number(styles().match(rule)?.[1]) * 16;
  assert.ok(px(/\.brand-name \{[^}]*font-size: (?:clamp\()?([\d.]+)rem/) > px(/\.brand-line \{[^}]*font-size: ([\d.]+)rem/), 'the name over its line');
});

// The hero's use of space (5 November 2026): after the film the text's veil draws back off the map;
// on wide screens the hero and the header keep to a wider frame; the map's key shows once the film ends.
test('Technology\'s film: its key comes after the film, and no registered property starts at a font-relative length', () => {
  const css = built().replace(/\s+/g, '');
  // A registered property's initial value must not depend on the font size (rem, em), or the browser drops the
  // registration and what is drawn with it (5 November 2026).
  for (const m of css.matchAll(/@property(--[\w-]+)\{[^}]*initial-value:([^;}]+)/g)) assert.doesNotMatch(m[2], /\d(r?em|ch|ex|lh|vw|vh)\b/, `${m[1]}: ${m[2]}`);
  assert.match(css, /\.hero-key\{[^}]*opacity:0/);
  assert.match(css, /\[data-film-state="?ended"?\]\.hero-key\{[^}]*opacity:1/);
});

test('nothing of the earlier palettes is left: no amber, no DNA blue, no life green', () => {
  const css = built().replace(/\s+/g, '').toLowerCase();
  assert.doesNotMatch(css, /#ffc53d|255,197,61|#0369a1|#6ee7b7|#f0f9ff/);
});

test('no font is loaded from Google', () => {
  for (const f of readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html')))
    assert.doesNotMatch(readFileSync(join('dist', f), 'utf8'), /fonts\.googleapis|fonts\.gstatic/, f);
  assert.doesNotMatch(built(), /fonts\.googleapis|fonts\.gstatic/);
});

test('the type is self-hosted: Anek Latin, one variable file a subset', () => {
  // Variable faces (Task 6.4 Step 2: four font files or fewer a page): each family is one file for
  // latin, and one for latin-ext, which a browser fetches only for a character outside latin. It is
  // one typeface from 100 to 800 (DESIGN.md: 300 against 700, chosen 28 December 2026).
  const faces = built().match(/@font-face\{[^}]*\}/g) ?? [];
  const ranges = new Map();
  const files = new Set();
  for (const face of faces) {
    const family = face.match(/font-family:\s*"?'?([A-Za-z]+)/)[1];
    const weight = face.match(/font-weight:\s*(\d+(?:\s+\d+)?)/)[1].replace(/\s+/, ' ');
    ranges.set(family, [...(ranges.get(family) ?? []), weight]);
    assert.match(face, /font-display:\s*swap/, `${family} ${weight} swaps`);
    const urls = [...face.matchAll(/url\(["']?([^)"']+)["']?\)/g)].map((m) => m[1]);
    assert.equal(urls.length, 1, `${family} ${weight} has one source`);
    for (const url of urls) {
      assert.doesNotMatch(url, /^(https?:)?\/\//, `${url} is not external`);
      // Relative to the stylesheet at /assets/css/site.css.
      const file = path.join('dist/assets/css', url);
      assert.ok(file.startsWith('dist/assets/fonts/') && existsSync(file), `${url} resolves to a file in dist/assets/fonts`);
      files.add(file);
    }
  }
  assert.deepEqual(Object.fromEntries(ranges), { Anek: ['100 800', '100 800'] });
  // Latin text needs two files; a page with a latin-ext character, four at most.
  assert.equal(files.size, 2);
  // The minifier writes latin's U+0000-00FF as U+??.
  assert.equal(faces.filter((f) => /unicode-range:\s*U\+(\?\?|0+-0*FF)(,|;|$)/i.test(f)).length, 1);
});

test('the page scales with the window, and on very large screens it keeps growing (R3, Step 6)', () => {
  // 16 px to 1440 px, then with the window to 24 px (150%, reached at 3040 px). The column is the window less
  // its padding until 80rem, then about two thirds of the window up to 118rem (29 December 2026, with smaller type).
  assert.match(built().replace(/\s+/g, ''), /html\{[^}]*font-size:clamp\(100%,\.5vw\+\.55rem,150%\)/);
  assert.match(styles(), /--frame: clamp\(80rem, 68vw, 118rem\);/);
  assert.match(styles(), /\.wrap \{ width: min\(100% - 2 \* var\(--pad\), var\(--frame\)\); margin-inline: auto; \}/);
});

// px tokens in declarations that set a size: borders, outlines, shadows, blur and the keyframes
// (the hero text's rise) are left out, since DESIGN.md sets those in px on purpose.
function pxSizes(source) {
  const css = source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/@keyframes[^{]*\{(?:[^{}]*\{[^}]*\})*[^}]*\}/g, '');
  const skip = /^(box-shadow|outline|outline-offset|border.*|--shadow|--blur|backdrop-filter|-webkit-backdrop-filter)$/;
  let count = 0;
  for (const [, prop, value] of css.matchAll(/([\w-]+)\s*:\s*([^;{}]+)/g))
    if (!skip.test(prop)) count += (value.match(/\d*\.?\d+px\b/g) ?? []).length;
  return count;
}

test('no px sizes beyond those the design already has', () => {
  // Rules the site no longer needs (the map's town pins, R2) take their px with them, so the site may
  // have fewer than lumen.css, never more.
  const site = pxSizes(styles());
  const design = pxSizes(readFileSync('designs/src/css/lumen.css', 'utf8'));
  assert.ok(design > 0, 'the counter finds the design\'s own px sizes');
  assert.ok(site <= design, `site.css has ${site} px sizes, lumen.css ${design}`);
});

test('on wide windows the film\'s frame stretches across the opening, at any shape', () => {
  // The still's layout centres the frame (justify-self: center); browsers that align absolutely
  // positioned boxes would then shrink the live film to its canvas's shape, leaving bare sides on a
  // 21:9 window. The live film's rule stretches it back. Measured in the browser in Task 1.5.
  const css = readFileSync('dist/assets/css/site.css', 'utf8').replace(/\s+/g, '');
  const wide = css.split('@media(min-width:56.25rem)and(min-aspect-ratio:21/20)').slice(1).join('');
  assert.match(wide, /html\.film-live\.film-screen\{[^}]*justify-self:stretch/);
});

// The block a media query opens in the built stylesheet, up to its closing brace.
const mediaBlock = (css, query) => {
  const start = css.indexOf(`@media ${query}{`);
  assert.ok(start !== -1, query);
  let depth = 0;
  for (let i = css.indexOf('{', start); i < css.length; i++) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}' && --depth === 0) return css.slice(start, i + 1);
  }
  return css.slice(start);
};

test('the comparison\'s list form drops the head row, not clips it: its entries name themselves (M1)', () => {
  const compare = mediaBlock(built(), '(max-width:47.99rem)');
  assert.match(built(), /\.compare-table thead\{[^}]*display:none/);
  assert.doesNotMatch(compare, /\.compare-table thead\{[^}]*clip-path/);
});

test('every page preloads the latin type file, so the text is not set twice (Task 6.4: CLS)', async () => {
  const { pages, load } = await import('./helpers.mjs');
  const latin = [...readFileSync('src/css/fonts.css', 'utf8').matchAll(/url\(\.\.\/fonts\/([\w-]+\.woff2)\)/g)].map((m) => m[1]).filter((f) => !f.includes('-ext-'));
  assert.equal(latin.length, 1);
  for (const url of pages({ include404: true })) {
    const $ = load(url);
    const preloads = $('link[rel=preload][as=font]');
    assert.deepEqual(preloads.map((i, l) => l.attribs.href).get().sort(), latin.map((f) => `/assets/fonts/${f}`).sort(), url);
    preloads.each((i, l) => {
      assert.equal(l.attribs.type, 'font/woff2', url);
      assert.ok('crossorigin' in l.attribs, `${url}: a font preload needs crossorigin`);
      assert.ok(existsSync(`dist${l.attribs.href}`), l.attribs.href);
    });
  }
});

test('every weight the stylesheet asks for is one the design names (a variable face draws any weight in its range)', () => {
  const asked = [...built().matchAll(/font-weight:\s*(\d+)(?=[;}\s!])(?!\s+\d)/g)].map((m) => Number(m[1]));
  assert.ok(asked.length > 20);
  assert.deepEqual([...new Set(asked)].filter((w) => ![300, 400, 600, 700, 800].includes(w)), []);
});

// The home opening: one piece of paper beside the words, never in the way; the photographs in their own band are whole
// ("The photos are not visible fully"): 16:9, nothing on them.
test('the home opening and its photographs: a sentence to a line, every photograph whole, motion only where it is welcome', () => {
  const css = built().replace(/\s+/g, '');
  const rules = css.match(/[^{}]*\{[^{}]*\}/g) ?? [];
  const of = (name) => rules.filter((r) => new RegExp(`\\.${name}(?![\\w-])`).test(r.split('{')[0]));
  assert.ok(of('h-line').some((r) => /white-space:nowrap/.test(r)) && of('h-line').some((r) => /display:block/.test(r)));
  const photos = rules.filter((r) => /\.eventsimg$/.test(r.split('{')[0]));
  assert.ok(photos.some((r) => /aspect-ratio:16\/9/.test(r)) && photos.every((r) => !/[{;]height:(?!auto)/.test(r)), 'whole at every size');
  assert.ok(of('record-label').every((r) => !/position:absolute/.test(r)), 'nothing lies on a photograph');
  // The cut piece's square is mostly room for its shadow, so it never takes a click.
  assert.match(styles(), /\.cut :is\(img, canvas\) \{[^}]*pointer-events: none/);
  // Every keyframe the page names runs only for a reader who has not asked for less motion, or is switched off for one who has.
  assert.match(styles(), /@media \(prefers-reduced-motion: reduce\) \{/);
});

// Our work's photographs, whole (28 December 2026): src/lib/photo-groups.mjs writes each group's columns.
test('the mosaic: a row\'s photographs end level because each is as wide as its own proportion, and none is cut', () => {
  const css = styles();
  assert.match(css, /\.is-row \{ grid-template-columns: var\(--cols\); \}/);
  const tiles = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter((m) => /\.tile-(pic|img)|\.mosaic/.test(m[1]));
  assert.ok(tiles.length > 5);
  for (const [, sel, rule] of tiles) assert.doesNotMatch(rule, /object-fit|aspect-ratio|(?:^|[;\s])height: (?!auto|2\.9rem)/, sel.trim());
});

// 28 December 2026 (the user, on titles): main words capitalised, by the build, never full capitals by the stylesheet.
test('no title is set in capitals by the stylesheet', () => {
  const src = styles();
  const upper = [...src.matchAll(/([^{}]+)\{[^{}]*text-transform:\s*uppercase[^{}]*\}/g)].map((m) => m[1].trim().split('\n').at(-1).trim());
  assert.ok(upper.every((s) => !/h[1-6]\b|label|-h\b|title|kicker|sub\b/.test(s)), upper.join(', '));
});

// 31 December 2026 (the user, on a phone: "i see a odd gray color"). The grain was an opaque grey tile that only blending
// hid, so a browser that did not blend it painted every sheet grey. It is now light and shade on nothing, laid over the
// sheet's colour as it is, and nothing on the site needs a background to be blended.
test('the paper keeps its colour in a browser that cannot blend: the grain is see-through and nothing blends a background', async () => {
  const { default: sharp } = await import('sharp');
  assert.doesNotMatch(built(), /background-blend-mode/);
  const { data, info } = await sharp('dist/assets/paper/grain.webp').raw().toBuffer({ resolveWithObject: true });
  assert.equal(info.channels, 4, 'it has transparency');
  let most = 0; let shift = 0;
  for (let i = 0; i < data.length; i += 4) { most = Math.max(most, data[i + 3]); shift += (data[i] > 127 ? 1 : -1) * data[i + 3]; }
  assert.ok(most > 4 && most <= 16, `its strongest mark is ${most} of 255`);
  assert.ok(Math.abs(shift / (info.width * info.height)) < 0.6, 'and as much light as shade, so a sheet is the colour it says');
});

// Pressed Paper (DESIGN.md, "Paper"): a torn edge is one shape and one light, which must start at the same point along the line.
test('the paper: every torn edge meets its own shadow, and the pictures it is made of are there', () => {
  const css = styles();
  for (const f of ['grain', 'edge-shape', 'edge-light', 'home-wide', 'home-tab', 'home-phone']) assert.ok(existsSync(`dist/assets/paper/${f}.webp`), f);
  const strips = [...css.matchAll(/url\("\/assets\/paper\/edge-(?:shape|light)\.webp"\) ([^/]+) \/ ([^;]+);/g)].map((m) => `${m[1]} ${m[2]}`);
  assert.ok(strips.length >= 3); assert.equal(new Set(strips).size, 1, strips.join(' | '));
  assert.match(css, /main > :nth-child\(3n\)::after, main > :nth-child\(3n \+ 1\)::before \{ --along/, 'the sheet above and the one below move together');
  assert.doesNotMatch(css, /radial-gradient\(circle closest-side|\bdotted\b/, 'no dots (the user, 29 December 2026)');
});
