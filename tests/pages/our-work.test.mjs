// Our work (content file 5.7; a page of photographs since 28 December 2026, the user): the heading, then the
// photographs at once, an album to an event, a short caption under each; the field programmes as a map by
// state; three accounts that open in place. No pillars, no conferences and media section, no patents.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { load } from '../helpers.mjs';
import { photoGroups, split } from '../../src/lib/photo-groups.mjs';

const $ = load('/our-work/');
const text = (el) => $(el).text().replace(/\s+/g, ' ').trim();
const { albums: ALBUMS } = JSON.parse(readFileSync('src/site/_data/gallery.json', 'utf8'));
const SLIDES = ALBUMS.flatMap((a) => a.slides);
const SITES = JSON.parse(readFileSync('src/site/_data/sites.json', 'utf8'));
const TOWNS = /Udaipur|Bhopal|Jamshedpur|Bilaspur|Nandurbar|Nagpur|Dhule|Valsad|Chandrapur|Mumbai|Kothagudem|Mysore|Gudalur/;

test('the page: title, and a heading straight above the photographs', () => {
  assert.equal($('title').text(), 'Genetic Screening Programmes in India | Lightening Lives');
  assert.equal(text('h1'), 'Our Work. In the Field, in the Lab and on Stage.');
  assert.equal($('.open, .page-proof').length, 0);
  assert.ok($('main > section').first().is('#recent'));
  assert.equal($('#recent h1 + .albums').length, 1, 'nothing between the heading and the photographs');
  assert.equal($('#recent p:not(.tile-caption)').length, 0, 'no words there but the captions');
  assert.doesNotMatch($('main').text() + $('meta[name=description]').attr('content'), /patent/i);
});

test('the sections, in order: the photographs, the field, the accounts; the news only with articles', () => {
  const NEWS = JSON.parse(readFileSync('src/site/_data/news.json', 'utf8'));
  const expected = ['recent', 'field', 'accounts', ...(NEWS.articles.length ? ['news'] : [])];
  assert.deepEqual($('main > section[id]').map((i, s) => $(s).attr('id')).get(), expected);
  assert.equal($('.map-band, [data-filter]').length, 0, 'not the home page\'s map, and no filter');
});

// 29 December 2026 (the user: "see if you can improve our-work"): twenty-six photographs in one run, the event's name in caption
// after caption, became albums, one to an event, whose title says it once. Nothing moves by itself and nothing is hidden.
test('the photographs, an album to an event, all at once, a caption under each', () => {
  const albums = $('#recent [data-album]');
  assert.deepEqual(albums.map((i, a) => text($(a).children('h2'))).get(), ['ESTIC 2026. New Delhi.', 'In the Field. Camps, Sampling and Awareness.', 'On Stage. Awards and Conferences.', 'GANSID Congress 2026. Hyderabad.', 'In the Lab. From Plate to Gel.']);
  assert.deepEqual(albums.map((i, a) => $(a).attr('id')).get(), ALBUMS.map((a) => a.id));
  const tiles = $('#recent [data-mosaic-tile]');
  assert.deepEqual(tiles.map((i, t) => $(t).find('img').attr('src').replace(/^\/assets\/img\/|-\d+\.webp$/g, '')).get(), SLIDES.map((s) => s.image));
  assert.deepEqual(tiles.map((i, t) => text($(t).children('.tile-caption'))).get(), SLIDES.map((s) => s.caption));
  assert.equal($('#recent .tile-pic .tile-caption').length, 0, 'words under the photograph, never over it');
  assert.equal(tiles.filter('[hidden]').length + $('#recent button').length, 0, 'all of them, with no controls');
  // An album's title is not said again under its photographs.
  for (const { title, slides } of ALBUMS) for (const s of slides) assert.ok(!s.caption.includes(title.replace(/\.$/, '')), s.caption);
  // Each opens large in the viewer: a link to its largest file, with its size and every width. None is enlarged
  // (scripts/enhance.mjs), so it opens at the widest file it was written at.
  const IMAGES = JSON.parse(readFileSync('src/site/_data/images.json', 'utf8'));
  tiles.each((i, t) => {
    const a = $(t).find('a.tile-pic'); const name = SLIDES[i].image;
    assert.match(a.attr('href'), /^\/assets\/img\/[\w-]+-\d+\.webp$/);
    assert.equal(Number(a.attr('data-pswp-width')), IMAGES[name].widths.at(-1), name);
    assert.ok(Number(a.attr('data-pswp-width')) >= (name.startsWith('work-lab-') ? 700 : 900) && Number(a.attr('data-pswp-height')) > 0, a.attr('href'));
    assert.match(a.attr('data-pswp-srcset'), /640w/);
  });
  const mainjs = readFileSync('src/js/site/main.js', 'utf8');
  assert.match(mainjs, /import\('photoswipe\/lightbox'\)/, 'the viewer is fetched only where it is needed');
  assert.match(mainjs, /pswpModule: \(\) => import\('photoswipe'\)/);
  assert.match(mainjs, /closest\('\[data-album\]'\)/, 'and names the event, which a caption leaves to its album');
  assert.match(mainjs, /textContent = (kind|title|body)/, 'captions are set as text, never as HTML');
  assert.doesNotMatch(readFileSync('src/js/site/motion.js', 'utf8'), /tile/, 'they are there from the first paint');
});

// The company's own photographs only: the six stand-ins left on 29 December 2026, when two of its own laboratory came in their
// place. No one is named by name, and no patient is shown.
test('every photograph is the company\'s own, the Prime Minister\'s visit first', () => {
  assert.ok(SLIDES.every((s) => s.image.startsWith('work-')));
  assert.equal(SLIDES[0].image, 'work-hero-estic');
  assert.equal(new Set(SLIDES.map((s) => s.image)).size, SLIDES.length, 'no photograph twice');
  for (const s of SLIDES) {
    assert.ok(s.alt.length > 30, s.image);
    assert.ok(s.caption && s.caption.split(' ').length <= 8, s.image);
    assert.doesNotMatch(s.caption, /Modi|Chandak/);
  }
});

test('the field map: every worked state drawn and pinned, a chip and a panel for each, in the page without script', () => {
  assert.equal(text('#field [data-fm-pick][aria-pressed=true]'), 'Maharashtra 5', 'it opens on the state with the most sites');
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

test('three accounts from the field, on a sheet of their own: how each begins, the rest opening in place', () => {
  assert.equal(text('#accounts h2'), 'Three Accounts from the Field.');
  const stories = $('#accounts .field-story'); const told = JSON.parse(readFileSync('src/site/_data/fieldStories.json', 'utf8'));
  assert.deepEqual(stories.map((i, s) => $(s).attr('id')).get(), ['a-diagnosis-at-three', 'two-carriers-one-plan', 'what-had-been-called-fate']);
  assert.deepEqual(stories.map((i, s) => text($(s).find('h3'))).get(), ['A Diagnosis at Three, Ending the Poor-Nutrition Myth', 'Two Carriers, One Plan', 'Replacing Fate with Informed Prevention']);
  assert.deepEqual(stories.map((i, s) => $(s).find('.field-impact li').length).get(), [3, 2, 2]);
  assert.equal($('#accounts details.field-more:not([open])').length, 3);
  assert.equal(text($(stories[0]).find('summary')), 'Read the Account');
  // Its first sentence, then the rest of it: together the account as written.
  stories.each((i, s) => assert.equal(`${text($(s).find('.field-begins'))} ${text($(s).find('.field-more > p'))}`, told[i].first));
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
const GROUPS = ALBUMS.flatMap((a, i) => photoGroups(a.slides, IMAGES, i % 2 === 1));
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
  for (const group of GROUPS) for (const vw of [1024, 1280, 1440, 1920, 2560, 3040, 3840, 5120]) {
    const widths = drawn(group, vw);
    group.tiles.forEach((tile, j) => {
      const asked = lengthOf(wide(tile.sizes), vw);
      const at = `${tile.slide.image} at ${vw}: asks ${Math.round(asked)} for ${Math.round(widths[j])}`;
      assert.ok(asked >= widths[j] * 0.97, at);
      assert.ok(asked <= widths[j] * 1.08, at);
    });
  }
  // The page asks for what the groups work out.
  assert.deepEqual($('#recent [data-mosaic-tile] img').map((i, img) => img.attribs.sizes).get(), GROUPS.flatMap((g) => g.tiles.map((t) => t.sizes)));
});

test('the photographs in a group end level, and none is cut (src/lib/photo-groups.mjs)', () => {
  for (const group of GROUPS) for (const vw of [1024, 1440, 2560, 5120]) {
    const heights = drawn(group, vw).map((w, j) => w / proportion(group.tiles[j].slide));
    const { R } = column(vw);
    if (group.kind === 'row') for (const h of heights) assert.ok(Math.abs(h - heights[0]) < 0.5, `a row's heights at ${vw}: ${heights.map(Math.round)}`);
    else assert.ok(Math.abs(heights[0] - (heights[1] + heights[2] + 4.1 * R)) < 0.5, `the large one as tall as the two and the caption between them at ${vw}`);
  }
});

test('an album opens with a large one and two beside it, the rest in rows of two to four; the large one changes sides', () => {
  const sizes = (n, r = 1.4) => split(Array(n).fill(r)).map(([count, lead]) => (lead ? 'lead' : count));
  assert.deepEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12].map((n) => sizes(n)), [[1], [2], ['lead'], [4], ['lead', 2], ['lead', 3], ['lead', 4], ['lead', 3, 2], ['lead', 3, 3], ['lead', 4, 4], ['lead', 3, 3, 3]]);
  assert.deepEqual(sizes(4, 1.78), [2, 2], 'four wide ones would be low in one row');
  assert.deepEqual(split([]), []);
  const some = (n) => Array.from({ length: n }, (_, i) => SLIDES[i % SLIDES.length]);
  for (const n of [1, 4, 7, 12]) assert.deepEqual(photoGroups(some(n), IMAGES).flatMap((g) => g.tiles.map((x) => x.index)), Array.from({ length: n }, (_, i) => i), 'in the data\'s order');
  assert.deepEqual($('#recent [data-album]').map((i, a) => $(a).find('.is-lead').hasClass('is-mirror')).get(), [false, false, false, false, false].map((_, i) => i % 2 === 1 && $('#recent [data-album]').eq(i).find('.is-lead').length > 0));
});

test('the field map is cut from paper: every state once, those we worked in raised over their own shadow', () => {
  const paths = (cls) => $(`#field path.${cls}`).map((i, p) => p.attribs.d).get();
  assert.ok(paths('fm-state').length > 30);
  assert.equal(new Set(paths('fm-state')).size, paths('fm-state').length, 'no state twice');
  assert.deepEqual(paths('fm-shade').sort(), [...paths('is-worked'), ...paths('is-account')].sort(), 'a shadow for each marked state, and no other');
  assert.equal($('#field path.fm-state.is-account').length, 1);
  assert.equal($('#field path.fm-country').length, 1, 'the country lies on the page');
});
