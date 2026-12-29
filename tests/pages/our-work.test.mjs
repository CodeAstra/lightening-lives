// Our work (content file 5.7; a page of photographs since 28 December 2026, the user): the heading, then
// the photographs at once, a short caption under each; the field programmes as a map by state, with
// three accounts that open in place. No pillars, no conferences and media section, no patents.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { load } from '../helpers.mjs';
import { photoGroups } from '../../src/lib/photo-groups.mjs';

const $ = load('/our-work/');
const text = (el) => $(el).text().replace(/\s+/g, ' ').trim();
const SITES = JSON.parse(readFileSync('src/site/_data/sites.json', 'utf8'));
const TOWNS = /Udaipur|Bhopal|Jamshedpur|Bilaspur|Nandurbar|Nagpur|Dhule|Valsad|Chandrapur|Mumbai|Kothagudem|Mysore|Gudalur/;

test('the page: title, and a heading straight above the photographs', () => {
  assert.equal($('title').text(), 'Genetic Screening Programmes in India | Lightening Lives');
  assert.equal(text('h1'), 'Our Work. In the Field, in the Lab and on Stage.');
  assert.equal($('.open, .page-proof').length, 0);
  assert.ok($('main > section').first().is('#recent'));
  assert.equal($('#recent h1 + .mosaic').length, 1, 'nothing between the heading and the photographs');
  assert.equal($('#recent p:not(.tile-caption, .mosaic-more)').length, 0, 'no words there but the captions');
  assert.doesNotMatch($('main').text() + $('meta[name=description]').attr('content'), /patent/i);
});

test('the sections, in order: the photographs, the field; the news only with articles', () => {
  const NEWS = JSON.parse(readFileSync('src/site/_data/news.json', 'utf8'));
  const expected = ['recent', 'field', ...(NEWS.articles.length ? ['news'] : [])];
  assert.deepEqual($('main > section[id]').map((i, s) => $(s).attr('id')).get(), expected);
  assert.equal($('.map-band, [data-filter]').length, 0, 'not the home page\'s map, and no filter');
});

test('recent work: the photographs as a mosaic, all at once, a caption under each', () => {
  // 26 October 2026 (the user: the slideshow's progress, pause and arrows "seems old and not modern"):
  // every photograph is on the page together, in the data's order; nothing moves by itself, so there
  // is nothing to pause and nothing to step through.
  const G = JSON.parse(readFileSync('src/site/_data/gallery.json', 'utf8'));
  const tiles = $('#recent [data-mosaic-tile]');
  assert.equal(tiles.length, G.slides.length);
  assert.deepEqual(tiles.map((i, t) => $(t).find('img').attr('src').replace(/^\/assets\/img\/|-\d+\.webp$/g, '')).get(), G.slides.map((s) => s.image));
  assert.equal($('#recent .tile-story').length, G.slides.filter((s) => s.title).length);
  assert.equal($('#recent .tile-photo .tile-caption').length, G.slides.filter((s) => !s.title).length);
  assert.equal($('#recent .tile-pic .tile-caption, #recent .tile-pic .tile-words').length, 0, 'words under the photograph, never over it');
  $('#recent .tile-words a').each((i, a) => assert.ok($(a).attr('href')));
  assert.equal(G.slides.filter((s) => s.title || s.body).length, 0, 'captions only (28 December 2026)');
  assert.equal($('#recent [data-gallery], #recent [aria-roledescription="slide"], #recent [data-gallery-dot]').length, 0, 'no slideshow and no controls');
  // In threes (src/lib/photo-groups.mjs, tested below; many more photographs are to come): a large one with
  // two beside it, then a row, and round again with the large one on the other side.
  const groups = $('#recent .mosaic > ul');
  assert.equal(groups.length, Math.ceil(G.slides.length / 3));
  groups.each((i, g) => {
    assert.equal($(g).children('li').length, Math.min(3, G.slides.length - i * 3));
    assert.ok($(g).is(i % 2 ? '.is-row' : '.is-lead, .is-row') && $(g).hasClass('is-mirror') === ($(g).hasClass('is-lead') && i % 4 === 2), `group ${i}`);
  });
  // "Show more photographs" only past twelve.
  assert.equal($('#recent [data-mosaic-more]').length, G.slides.length > 12 ? 1 : 0);
  // Each opens large in the viewer: a link to its largest file, with its size and every width. A
  // stand-in is at least 1280 wide; a photograph of the company's own (work-) is never enlarged
  // (scripts/enhance.mjs), so it opens at the widest file it was written at, its own width under 1280.
  const IMAGES = JSON.parse(readFileSync('src/site/_data/images.json', 'utf8'));
  tiles.each((i, t) => {
    const a = $(t).find('a.tile-pic');
    const name = G.slides[i].image;
    assert.match(a.attr('href'), /^\/assets\/img\/[\w-]+-\d+\.webp$/);
    assert.equal(Number(a.attr('data-pswp-width')), IMAGES[name].widths.at(-1), name);
    assert.ok(Number(a.attr('data-pswp-width')) >= (name.startsWith('work-') ? 900 : 1280) && Number(a.attr('data-pswp-height')) > 0, a.attr('href'));
    assert.match(a.attr('data-pswp-srcset'), /640w/);
  });
  const mainjs = readFileSync('src/js/site/main.js', 'utf8');
  assert.match(mainjs, /import\('photoswipe\/lightbox'\)/, 'the viewer is fetched only where it is needed');
  assert.match(mainjs, /pswpModule: \(\) => import\('photoswipe'\)/);
  assert.match(mainjs, /textContent = (kind|title|body)/, 'captions are set as text, never as HTML');
  // No line under the photographs saying they are representative (the user, 26 October 2026); their
  // credits stay in the footer.
  assert.equal($('#recent .gallery-note').length, 0);
  assert.doesNotMatch(text('#recent'), /Representative photographs/);
  assert.doesNotMatch(mainjs, /initGallery/);
  // They are there from the first paint: nothing hides them to bring them in.
  assert.doesNotMatch(readFileSync('dist/our-work/index.html', 'utf8'), /mosaic-pending/);
  assert.doesNotMatch(readFileSync('src/js/site/motion.js', 'utf8'), /tile/);
});

// 28 December 2026 (the user: the page "should highlight the images and visuals related to our work"):
// the company's own photographs first, twenty of them since 29 December (the CII award and the Run for SMA); the six stand-ins after them, behind
// "Show more photographs". Captions give an event, a place or a date read from the photographs. No one
// is named, and no patient is shown.
test('the company\'s own photographs come first; the stand-ins wait behind "Show more"', () => {
  const { slides } = JSON.parse(readFileSync('src/site/_data/gallery.json', 'utf8'));
  assert.equal(slides.length, 26);
  assert.ok(slides.slice(0, 20).every((s) => s.image.startsWith('work-')));
  assert.ok(slides.slice(20).every((s) => s.image.startsWith('gallery-')));
  assert.equal(slides[0].image, 'work-hero-estic', 'the Prime Minister\'s visit leads');
  assert.equal(new Set(slides.map((s) => s.image)).size, 26, 'no photograph twice');
  for (const s of slides) {
    assert.ok(s.alt.length > 30, s.image);
    assert.ok(s.caption && s.caption.split(' ').length <= 8, s.image);
    assert.doesNotMatch(s.caption, /Modi|Chandak/);
  }
  assert.equal($('#recent .is-single').length, 0, 'no photograph left alone at the end');
});

test('the field map: every worked state drawn and pinned, a chip and a panel for each, in the page without script', () => {
  const states = [...new Set(SITES.map((s) => s.state))];
  assert.equal(text('#field .lead'), 'Fifteen sites in nine states and Delhi, where the need is greatest.');
  assert.equal($('#field path.fm-state.is-worked').length, states.length);
  assert.equal($('#field [data-fm-pin]').length, states.length + 1, 'and Odisha, the field account');
  assert.equal($('#field [data-fm-pick]').length, states.length + 1);
  const panels = $('#field [data-fm-panel]');
  assert.equal(panels.length, states.length + 1);
  assert.deepEqual(panels.map((i, p) => text($(p).find('h3'))).get().sort(), [...states, 'Odisha'].sort());
  const total = panels.find('.fm-sites').map((i, s) => Number(text(s).split(' ')[0])).get().reduce((a, b) => a + b, 0);
  assert.equal(total, SITES.length);
  assert.equal($('#field [data-fm-panel]:not([hidden])').length, states.length + 1, 'every panel shows without script');
  assert.ok($('#fm-panel-MP a[href="#a-diagnosis-at-three"]').length, 'an account links from its state');
  assert.equal(text('#field .sites-thanks'), 'We thank the participating individuals, clinicians and frontline health workers at every site.');
});

test('Odisha: a field account, selectable, marked apart, with no site count and not in the totals', () => {
  assert.ok(!SITES.some((s) => s.state === 'Odisha'), 'no site of ours in Odisha');
  assert.equal($('#field path.fm-state.is-account[data-fm-state="OD"]').length, 1);
  assert.equal($('#field path.fm-state.is-worked[data-fm-state="OD"]').length, 0);
  assert.equal($('#field [data-fm-pin="OD"].is-account').length, 1);
  assert.equal($('#field [data-fm-pick="OD"] small').length, 0, 'no count on its chip');
  const panel = $('#fm-panel-OD');
  assert.equal(panel.find('.fm-sites').length, 0);
  assert.equal(text(panel.find('.fm-account')), 'Field account');
  assert.equal(panel.find('a[href="#what-had-been-called-fate"]').length, 1);
  assert.deepEqual($('#field .fieldmap-key li').map((i, l) => text(l)).get(), ['Screening sites', 'Field account']);
});

test('three accounts from the field, each by its state, opening in place', () => {
  assert.equal(text('#field #accounts'), 'Three Accounts from the Field');
  const stories = $('#field .field-story');
  assert.deepEqual(stories.map((i, s) => $(s).attr('id')).get(), ['a-diagnosis-at-three', 'two-carriers-one-plan', 'what-had-been-called-fate']);
  assert.deepEqual(stories.map((i, s) => text($(s).find('h4'))).get(), ['A Diagnosis at Three, Ending the Poor-Nutrition Myth', 'Two Carriers, One Plan', 'Replacing Fate with Informed Prevention']);
  assert.deepEqual(stories.map((i, s) => $(s).find('.field-impact li').length).get(), [3, 2, 2]);
  assert.equal($('#field .field-story details.field-more:not([open])').length, 3);
  assert.equal(text($(stories[0]).find('summary')), 'Read the Account');
  assert.equal(text($(stories[0]).find('.field-impact li').first()), 'Ended the search for a diagnosis, and treatments that could not help.');
});

test('the closing: programmes and CSR in the form, laboratories as the second door', () => {
  assert.equal(text('.closing h2'), 'Want to Run a Screening Programme Like These?');
  assert.equal(text('.closing .lead'), 'Tell us the community, the condition and the institution you work with. We help design, run and monitor it.');
  assert.equal(text('.closing .btn-solid'), 'Talk to Us About Programmes and CSR');
  assert.equal($('.closing .btn-solid').attr('data-enquire'), 'programme');
  assert.equal(text('.closing .btn-line'), 'Partner with Us: Labs and Hospitals');
});

test('places by state (R2): no town in the words; nothing unconfirmed renders', () => {
  const words = $('main').clone().find('img, script').remove().end().text();
  assert.doesNotMatch(words, TOWNS);
  assert.doesNotMatch(words, /\[|CONFIRM|TBC/);
  assert.doesNotMatch(`${$('title').text()} ${$('meta[name=description]').attr('content')}`, TOWNS);
});

// Final review (12 December 2026): the tiles' sizes were in rem, which sizes reads as 16 px while the
// page's root grows to 24 px on a very wide window, so a 640 file was drawn 853 px wide though a 1280
// exists. Each tile's sizes is its share of the column in vw, stopped in px where the column stops growing:
// within three per cent of the width it is drawn at, and at most eight over it.
const lengthOf = (expr, vw) => {
  // A sizes length: calc, min, max and clamp over px, vw and rem (16 px in sizes).
  const js = expr
    .replace(/(-?\d*\.?\d+)vw/g, (m, n) => `(${n}*${vw / 100})`)
    .replace(/(-?\d*\.?\d+)rem/g, (m, n) => `(${n}*16)`)
    .replace(/(-?\d*\.?\d+)px/g, '($1)')
    .replace(/\bcalc\(/g, '(')
    .replace(/\bclamp\(/g, 'C(')
    .replace(/\bmin\(/g, 'Math.min(')
    .replace(/\bmax\(/g, 'Math.max(');
  assert.match(js.replace(/Math\.(min|max)/g, ''), /^[\d\s.+\-*/(),C]*$/, `only lengths and arithmetic: ${expr}`);
  return Function('C', `return ${js};`)((a, b, c) => Math.min(Math.max(a, b), c));
};
// The length sizes gives from 62rem (its entries split at the commas outside any brackets).
const wide = (sizes) => {
  const parts = [''];
  let depth = 0;
  for (const ch of sizes) {
    if (ch === ',' && depth === 0) { parts.push(''); continue; }
    if (ch === '(') depth += 1;
    if (ch === ')') depth -= 1;
    parts[parts.length - 1] += ch;
  }
  return parts.map((s) => s.trim()).find((s) => s.startsWith('(min-width: 62rem)')).replace('(min-width: 62rem)', '').trim();
};
const IMAGES = JSON.parse(readFileSync('src/site/_data/images.json', 'utf8'));
const { slides: SLIDES } = JSON.parse(readFileSync('src/site/_data/gallery.json', 'utf8'));
const proportion = (slide) => IMAGES[slide.image].widths[0] / IMAGES[slide.image].height;
const clamp = (a, b, c) => Math.min(Math.max(a, b), c);
// The column and its gap as tokens.css sets them: the root's size, --pad, --frame and --gap.
const column = (vw) => {
  const R = clamp(16, 0.005 * vw + 8.8, 24);
  const content = Math.min(vw - 2 * clamp(1.25 * R, 0.042 * vw, 6 * R), clamp(92 * R, 0.7 * vw, 128 * R));
  return { R, content, gap: clamp(R, 0.018 * vw, 2 * R) };
};
// The widths a group's photographs are drawn at, as pages.css lays a row and a lead (.is-row, .is-lead).
const drawn = (group, vw) => {
  const { R, content, gap } = column(vw);
  const r = group.tiles.map((t) => proportion(t.slide));
  if (group.kind === 'row') { const total = r.reduce((a, b) => a + b, 0); return r.map((n) => ((content - gap * (r.length - 1)) * n) / total); }
  const side = (content - gap - 4.1 * R * r[0]) / (r[0] * (1 / r[1] + 1 / r[2]) + 1);
  return [content - gap - side, side, side];
};
test('each tile asks for its drawn width at every window, the page\'s growing root included', () => {
  for (const group of photoGroups(SLIDES, IMAGES)) for (const vw of [1024, 1280, 1440, 1920, 2560, 3040, 3840, 5120]) {
    const widths = drawn(group, vw);
    group.tiles.forEach((tile, j) => {
      const asked = lengthOf(wide(tile.sizes), vw);
      const at = `${tile.slide.image} at ${vw}: asks ${Math.round(asked)} for ${Math.round(widths[j])}`;
      assert.ok(asked >= widths[j] * 0.97, at);
      assert.ok(asked <= widths[j] * 1.08, at);
    });
  }
  // The page asks for what the groups work out.
  assert.deepEqual($('#recent [data-mosaic-tile] img').map((i, img) => img.attribs.sizes).get(), photoGroups(SLIDES, IMAGES).flatMap((g) => g.tiles.map((t) => t.sizes)));
});

test('the photographs in a group end level, and none is cut (src/lib/photo-groups.mjs)', () => {
  for (const group of photoGroups(SLIDES, IMAGES)) for (const vw of [1024, 1440, 2560, 5120]) {
    const heights = drawn(group, vw).map((w, j) => w / proportion(group.tiles[j].slide));
    const { R } = column(vw);
    if (group.kind === 'row') for (const h of heights) assert.ok(Math.abs(h - heights[0]) < 0.5, `a row's heights at ${vw}: ${heights.map(Math.round)}`);
    else assert.ok(Math.abs(heights[0] - (heights[1] + heights[2] + 4.1 * R)) < 0.5, `the large one as tall as the two and the caption between them at ${vw}`);
  }
});

test('the groups keep the data\'s order, turn the large one from side to side, and leave a short end as a row', () => {
  const some = (n) => Array.from({ length: n }, (_, i) => SLIDES[i % SLIDES.length]);
  const groups = photoGroups(some(17), IMAGES);
  assert.deepEqual(groups.flatMap((g) => g.tiles.map((t) => t.index)), Array.from({ length: 17 }, (_, i) => i));
  assert.deepEqual(groups.map((g) => [g.kind, g.mirror, g.tiles.length]), [['lead', false, 3], ['row', false, 3], ['lead', true, 3], ['row', false, 3], ['lead', false, 3], ['row', false, 2]]);
  assert.deepEqual(photoGroups(some(7), IMAGES).map((g) => [g.kind, g.single]), [['lead', false], ['row', false], ['row', true]]);
  assert.deepEqual(photoGroups([], IMAGES), []);
});

test('the field map is cut from paper: every state once, those we worked in raised over their own shadow', () => {
  const paths = (cls) => $(`#field path.${cls}`).map((i, p) => p.attribs.d).get();
  assert.ok(paths('fm-state').length > 30);
  assert.equal(new Set(paths('fm-state')).size, paths('fm-state').length, 'no state twice');
  assert.deepEqual(paths('fm-shade').sort(), [...paths('is-worked'), ...paths('is-account')].sort(), 'a shadow for each marked state, and no other');
  assert.equal($('#field path.fm-state.is-account').length, 1);
  assert.equal($('#field path.fm-country').length, 1, 'the country lies on the page');
});
