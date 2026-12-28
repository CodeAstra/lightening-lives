// The stylesheet carries the chosen design: its tokens, its self-hosted type, the page's scaling, and
// no new px sizes. Reads dist/, which `npm test` builds first.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path, { join } from 'node:path';

const built = () => readFileSync('dist/assets/css/site.css', 'utf8');

test('tokens carry the chosen variation', () => {
  const css = built().replace(/\s+/g, '').toLowerCase();
  for (const s of ['--ff-display:"Archivo"', '--ff-body:"Archivo"', '--ff-mono:"Archivo"', '--display-stretch:112%', '--display-weight:700', '--display-tracking:-.03em', '--label-weight:700', '--label-tracking:.01em', '--sun:#6ee7b7', '--leaf:#0369a1'])
    assert.ok(css.includes(s.toLowerCase()), s);
});

// The client review (P1, 27 October 2026): the name beside the emblem larger, and the tagline
// written as "Every Life Matters", not in capitals.
test('the brand line is in title case and the brand name larger', () => {
  const css = built().replace(/\s+/g, '');
  const lines = css.match(/(?:^|[{},])\.brand-line\{[^}]*\}/g) ?? [];
  assert.ok(lines.length > 0);
  for (const r of lines) assert.doesNotMatch(r, /text-transform:uppercase/, r);
  const names = (css.match(/(?:^|[{},])\.brand-name\{[^}]*font-size:([^;}]+)/g) ?? []).map((r) => r.split('font-size:')[1]);
  assert.ok(names.includes('1.6rem'), `brand name sizes: ${names}`);
  // On a 360 px phone the larger name pushed the Menu button 15 px off the screen (found 5 November
  // 2026): the unconditional size is fluid, 1.2rem on the narrowest phones.
  assert.ok(names.includes('clamp(1.2rem,5.4vw,1.5rem)'), `brand name sizes: ${names}`);
  assert.ok(!names.includes('1.5rem'), `an unconditional 1.5rem: ${names}`);
});

// The hero's use of space (5 November 2026): after the film the text's veil draws back off the map;
// on wide screens the hero and the header keep to a wider frame; the map's key shows once the film ends.
test('the hero: the veil draws back after the film, a wider frame on wide screens, the key after the film', () => {
  const css = built().replace(/\s+/g, '');
  // A registered property's initial value must not depend on the font size (rem, em), or the
  // browser drops the registration and the veil's gradient with it (5 November 2026: the film ran
  // behind the heading with no veil). The 27rem is set on the veil itself.
  assert.match(css, /@property--veil-reach\{syntax:"<length>";inherits:true;initial-value:0(px)?\}/);
  for (const m of css.matchAll(/@property(--[\w-]+)\{[^}]*initial-value:([^;}]+)/g)) assert.doesNotMatch(m[2], /\d(r?em|ch|ex|lh|vw|vh)\b/, `${m[1]}: ${m[2]}`);
  assert.match(css, /\.hero-veil\{--veil-reach:27rem;--veil-top:8\.25rem/);
  assert.match(css, /\[data-film-state="?ended"?\]\.hero-veil\{[^}]*--veil-reach:1\.75rem/);
  assert.match(css, /--hero-frame:clamp\(82rem,calc\(var\(--text-w\)\+2rem\+61vh\+2\*var\(--pad\)\),min\(88vw,150rem\)\)/);
  assert.match(css, /\.hero,:root:has\(\.hero\)\.site-header\{--frame:var\(--hero-frame\);--gutter:/);
  assert.match(css, /\.hero-key\{[^}]*opacity:0/);
  assert.match(css, /\[data-film-state="?ended"?\]\.hero-key\{[^}]*opacity:1/);
});

test('the highlight is life green, and no amber is left (DESIGN.md, 24 October 2026)', () => {
  const css = built().replace(/\s+/g, '').toLowerCase();
  assert.doesNotMatch(css, /#ffc53d/);
  assert.doesNotMatch(css, /255,197,61/);
});

test('a proof name is set in DNA blue with nothing drawn under it', () => {
  // The last .hl rule wins: the colour falls back to --leaf and the decoration to none.
  const rules = built().replace(/\s+/g, '').match(/\.hl\{[^}]*\}/g) ?? [];
  const last = rules.at(-1) ?? '';
  assert.match(last, /color:var\(--mark-ink,var\(--leaf\)\)/);
  assert.match(last, /text-decoration-line:var\(--mark-line,none\)/);
});

test('no font is loaded from Google', () => {
  for (const f of readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html')))
    assert.doesNotMatch(readFileSync(join('dist', f), 'utf8'), /fonts\.googleapis|fonts\.gstatic/, f);
  assert.doesNotMatch(built(), /fonts\.googleapis|fonts\.gstatic/);
});

test('the type is self-hosted: Archivo 400 to 800, one variable file a subset', () => {
  // Variable faces (Task 6.4 Step 2: four font files or fewer a page): each family is one file for
  // latin, and one for latin-ext, which a browser fetches only for a character outside latin. The
  // weights the face offers are the design's range and no wider (DESIGN.md: Archivo 400, 600, 700 and
  // 800, chosen 25 October 2026).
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
  assert.deepEqual(Object.fromEntries(ranges), { Archivo: ['400 800', '400 800'] });
  // Latin text needs two files; a page with a latin-ext character, four at most.
  assert.equal(files.size, 2);
  // The minifier writes latin's U+0000-00FF as U+??.
  assert.equal(faces.filter((f) => /unicode-range:\s*U\+(\?\?|0+-0*FF)(,|;|$)/i.test(f)).length, 1);
});

test('the page scales with the window, and on very large screens it keeps growing (R3, Step 6)', () => {
  // 16 px to 1440 px, then with the window to 24 px (150%, reached at 3040 px; it stopped at 22 px
  // before). The column is 82rem until half the window plus its padding is wider, up to 96rem: the
  // content spans at least half the window to 3840 px and 40% at 5120 px (DESIGN.md, Layout).
  const css = built().replace(/\s+/g, '');
  assert.match(css, /html\{[^}]*font-size:clamp\(100%,\.5vw\+\.55rem,150%\)/);
  assert.match(css, /--frame:clamp\(82rem,50vw\+9rem,96rem\)/);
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
  const site = pxSizes(readFileSync('src/css/site.css', 'utf8'));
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

test('the tables\' list forms drop the head row, not clip it: their entries name themselves (M1)', () => {
  const css = built();
  const sites = mediaBlock(css, '(max-width:63.99rem)');
  assert.match(sites, /\.sites thead\{[^}]*display:none/);
  assert.doesNotMatch(sites, /\.sites thead\{[^}]*clip-path/);
  const compare = mediaBlock(css, '(max-width:47.99rem)');
  assert.match(compare, /\.compare-table thead\{[^}]*display:none/);
  assert.doesNotMatch(compare, /\.compare-table thead\{[^}]*clip-path/);
});

test('the sticky sites head sticks at the top, naming no variable that is never set (M8)', () => {
  assert.doesNotMatch(built(), /\.sites thead\{[^}]*--compare-h/);
  assert.match(built(), /\.sites thead\{[^}]*top:0[;}]/);
});

test('Recent work\'s middots are drawn, not read aloud (M3)', () => {
  const rule = built().match(/\.entries-kinds li:before\{[^}]*\}/)?.[0] ?? '';
  assert.match(rule, /content:"·"\s*\/\s*""/);
});

test('the drawn carton has rem sizes for a browser without container units (M8)', () => {
  // The minifier drops a fallback declaration written before the cqi one, so the fallback is a
  // @supports block.
  assert.match(built(), /\.carton\{[^}]*width:42cqi/);
  const fallback = mediaBlock(built().replace('@supports not (width:1cqi){', '@media FALLBACK{'), 'FALLBACK');
  assert.match(fallback, /\.carton\{[^}]*width:[\d.]+rem[^}]*height:[\d.]+rem/);
  assert.match(fallback, /\.carton:before\{[^}]*height:[\d.]+rem/);
  assert.match(fallback, /\.carton:after\{[^}]*width:[\d.]+rem/);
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
  assert.deepEqual([...new Set(asked)].filter((w) => ![400, 600, 700, 800].includes(w)), []);
});

// The home opening (28 December 2026): a scene of cells behind the words, never on them; the photographs
// in their own band are whole ("The photos are not visible fully"): 16:9, nothing on them.
test('the home opening and its photographs: a sentence to a line, every photograph whole, motion only where it is welcome', () => {
  const css = built().replace(/\s+/g, '');
  const rules = css.match(/[^{}]*\{[^{}]*\}/g) ?? [];
  const of = (name) => rules.filter((r) => new RegExp(`\\.${name}(?![\\w-])`).test(r.split('{')[0]));
  assert.ok(of('h-line').some((r) => /white-space:nowrap/.test(r)) && of('h-line').some((r) => /display:block/.test(r)));
  const photos = rules.filter((r) => /\.eventsimg$/.test(r.split('{')[0]));
  assert.ok(photos.some((r) => /aspect-ratio:16\/9/.test(r)) && photos.every((r) => !/height:(?!auto)/.test(r)), 'whole at every size');
  assert.ok(of('record-label').every((r) => !/position:absolute/.test(r)), 'nothing lies on a photograph');
  assert.ok(of('scope-scene').some((r) => /pointer-events:none/.test(r)), 'the scene is never in the way of a click');
  for (const name of ['line-rise', 'cell-in', 'ring-draw', 'spot-fill']) assert.match(css, new RegExp(`prefers-reduced-motion:no-preference[\\s\\S]*animation:[^;}]*${name}`), name);
  assert.doesNotMatch(css, /\.slides|\.slide\b|\.record-(head|side|photos|foot)/, 'the slider went');
});

// Final review (12 December 2026): in Our work's row of three, the middle photograph's least height
// is the height of the photographs either side, so a row of one-line captions is even at every width.
test('the mosaic\'s row of three: the middle photograph no taller than those either side', () => {
  const css = built().replace(/\s+/g, '');
  const side = css.match(/\.slot-4\.tile-pic,\.slot-6\.tile-pic\{[^}]*height:(clamp\([^)]*\))/);
  assert.ok(side, 'the photographs either side have one height');
  assert.match(css, new RegExp(`\\.slot-5\\.tile-pic\\{[^}]*min-height:${side[1].replace(/[()]/g, '\\$&')}`));
});

// 28 December 2026 (the user, on titles): main words capitalised, by the build, never full capitals by the stylesheet.
test('no title is set in capitals by the stylesheet', () => {
  const src = readFileSync('src/css/site.css', 'utf8');
  const upper = [...src.matchAll(/([^{}]+)\{[^{}]*text-transform:\s*uppercase[^{}]*\}/g)].map((m) => m[1].trim().split('\n').at(-1).trim());
  assert.ok(upper.every((s) => !/h[1-6]\b|label|-h\b|title|kicker|sub\b/.test(s)), upper.join(', '));
});
