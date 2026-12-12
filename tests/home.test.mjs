// The home page (content/website-content.md 5.1, cut to nine sections by the marketing review of 25
// October 2026, built with the fi.co patterns the user liked): since 12 December 2026 the opening in
// the client's photographs, then the partners' band; Innovate,
// Diagnose, REASSURED, Transform lives; one platform; the need and our work; three ways to partner.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { load } from './helpers.mjs';

const $ = load('/');
const text = (el) => $(el).text().replace(/\s+/g, ' ').trim();
const texts = (selector) => $(selector).map((i, el) => text(el)).get();
const links = (selector) => $(selector).map((i, a) => [[text(a), $(a).attr('href')]]).get();
const CRIT = JSON.parse(readFileSync('src/site/_data/reassuredCopy.json', 'utf8'));
const PARTNERS = JSON.parse(readFileSync('src/site/_data/partners.json', 'utf8'));

test('the page: title, description, and no inner-page opening or closing band', () => {
  assert.equal($('title').text(), 'Precision genetic testing, built in India | Lightening Lives');
  assert.equal($('meta[name=description]').attr('content'), 'Genetic testing for inherited conditions, from a dried blood spot. Currently for hospitals, diagnostic labs, public health programmes and NGOs in India.');
  assert.equal($('.page-open').length, 0);
  assert.equal($('.closing').length, 0);
});

test('nine sections, in the review\'s order, each labelled by its own heading', () => {
  // The partners' band under the opening since 12 December 2026 (the photographs took the opening).
  assert.deepEqual($('main > section').map((i, s) => $(s).attr('id')).get(),
    ['top', 'partners', 'innovate', 'diagnose', 'reassured', 'model', 'tests', 'map', 'contact']);
  assert.deepEqual(texts('main h2'), [
    'We work with', 'Innovate. Patient, carrier or unaffected, read in one run.', 'Diagnose. What changes when you switch.',
    'The standard we design to, letter by letter', 'Transform lives. Six steps, from a finger prick to a family in care.',
    'One platform. Built for any inherited condition.', 'Where the need is, and where we work',
    'Partner with us. Tell us what you need to test for.']);
  $('main > section').each((i, s) => assert.equal($(`#${$(s).attr('aria-labelledby')}`).closest('section').attr('id'), $(s).attr('id'), $(s).attr('id')));
});

test('two-tone headings: the key phrase in DNA blue, never life green, and no eyebrow labels', () => {
  assert.equal(text('h1 .h-mark'), 'built in India for the world.'); // the client review, P1
  assert.deepEqual(texts('main h2 .h-mark'), ['Innovate.', 'Diagnose.', 'letter by letter', 'Transform lives.', 'Built for any inherited condition.', 'and where we work', 'Tell us what you need to test for.']);
  const css = readFileSync('dist/assets/css/site.css', 'utf8').replace(/\s+/g, '');
  assert.match(css, /\.h-mark\{color:var\(--leaf\)/);
});

test('the opening: the same words, three photographs as slides, each labelled; no film', () => {
  assert.equal($('[data-film], .film-screen, [data-places], .hero-key').length, 0);
  assert.doesNotMatch($.html(), /film-can/);
  assert.equal($('#top h1').text().replace(/\s+/g, ' ').trim(), 'Precision genetic diagnostics, built in India for the world.');
  const lead = $('#top .hero-lead').text().replace(/\s+/g, ' ').trim();
  assert.equal(lead, 'One test screens and confirms sickle cell and other inherited conditions from a dried blood spot. No DNA extraction, no cold chain.');
  assert.ok(lead.split(' ').length <= 25);
  assert.equal($('#top .hero-lead a').length, 0);
  assert.deepEqual($('#top .hero-proof .cred-text').map((i, el) => $(el).text().trim()).get(), ['ICMR approved', 'Patents granted in India and Japan', '15 sites across 9 states and Delhi']);
  assert.equal($('#top .hero-proof .cred a').last().attr('href'), '#map');
  // The text comes before the pictures, so the keyboard reaches the buttons first.
  assert.deepEqual($('#top').children().map((i, el) => $(el).attr('class').split(' ')[0]).get(), ['record-head', 'record-text', 'record-photos']);
});

// The amendment of 12 December 2026 (the user: "can we use a slide in the hero; for the images"): one
// 16:9 frame, three slides in a scroll-snap track, each a figure with its label under the frame.
test('the slides: three figures in order, each a group "n of 3" with its label, in a row of groups (no list)', () => {
  const slides = $('#top > .record-photos > div.slides[data-slides]');
  assert.equal(slides.length, 1);
  assert.equal(slides.attr('role'), 'group');
  assert.equal(slides.attr('aria-roledescription'), 'carousel');
  // "Recent events", not "Recent recognition" (final review, 12 December 2026): further from reading
  // the Prime Minister's visit as an endorsement.
  assert.equal(slides.attr('aria-label'), 'Recent events');
  // A row of groups, not a list: a list may hold only list items (axe: list), and each slide is a group.
  const items = slides.find('> div.slides-track > div.slide');
  assert.equal(items.length, 3);
  assert.equal(slides.find('ol, ul, li').length, 0);
  const names = items.find('img').map((i, el) => $(el).attr('src').match(/img\/(.+)-\d+\.webp/)[1]).get();
  assert.deepEqual(names, ['work-hero-estic', 'work-hero-startup', 'work-hero-atc']);
  items.each((i, li) => {
    assert.equal($(li).attr('role'), 'group');
    assert.equal($(li).attr('aria-roledescription'), 'slide');
    assert.equal($(li).attr('aria-label'), `${i + 1} of 3`);
    assert.equal($(li).find('> figure > figcaption.record-label').length, 1);
    assert.equal($(li).find('.record-bar').attr('aria-hidden'), 'true');
  });
  assert.deepEqual(items.find('.record-label').map((i, el) => $(el).text().replace(/\s+/g, ' ').trim()).get(), [
    '27 Oct 2026 · ESTIC 2026, New Delhi · Prime Minister Narendra Modi with Dr. Chandak',
    'Apr 2025 · Startup Conclave, Hyderabad',
    'Jan 2026 · At the Asian Thalassaemia Conclave, Hyderabad',
  ]);
  // A name is never broken across two lines on a phone: "Narendra Modi" and "Dr. Chandak" are held
  // together by no-break spaces.
  assert.match(items.first().find('.record-label').text(), /Narendra\u00a0Modi with Dr\.\u00a0Chandak/);
  // The first eager and fetched first, the other two lazy.
  const imgs = items.find('img');
  assert.equal(imgs.eq(0).attr('loading'), undefined);
  assert.equal(imgs.eq(0).attr('fetchpriority'), 'high');
  assert.deepEqual([imgs.eq(1).attr('loading'), imgs.eq(2).attr('loading')], ['lazy', 'lazy']);
  imgs.each((i, el) => {
    assert.ok($(el).attr('alt').length > 40 && $(el).attr('width') && $(el).attr('height'));
    // Only the lead's label names anyone; the alt text names no one.
    assert.doesNotMatch($(el).attr('alt'), /Modi|Chandak|Prime Minister/);
    // About half the window beside the words, the column's width under them (the user, 12 December
    // 2026: the opening fills the first screen; the 36rem cap went).
    assert.match($(el).attr('sizes'), /^\(min-width: 64rem\) 55vw, .*calc\(100vw - 2\.5rem\)$/);
  });
  // The photographs rise once, after the heading.
  assert.ok($('#top .record-photos').is('.rise'));
});

test('the slides\' controls: three named markers and nothing else, unseen until the script makes them live', () => {
  const controls = $('#top [data-slides] > .slides-controls');
  assert.equal(controls.length, 1);
  // Without script there is nothing to press (the track scrolls by hand): the stylesheet leaves the
  // row out. With script its row is kept from the first paint (final review, 12 December 2026: the
  // section grew 22 px and the logos dropped when they appeared): the head marks html.slides-js before
  // the first paint, on this page only, and the stylesheet keeps the row, unseen, until slides.js
  // makes the carousel live (css.test.mjs). Not the hidden attribute, which the preflight makes
  // !important.
  assert.ok(!controls.is('[hidden]'));
  const head = readFileSync('dist/index.html', 'utf8').split('</head>')[0];
  assert.match(head, /<script>[^<]*document\.documentElement\.classList\.add\('slides-js'\)/);
  assert.doesNotMatch(readFileSync('dist/technology/index.html', 'utf8').split('</head>')[0], /slides-js/);
  const buttons = controls.find('button');
  // The user, 12 December 2026: "can we remove play button etc." No arrows, no pause.
  assert.equal(buttons.length, 3, 'a marker for each photograph');
  assert.equal($('#top [data-slides-pause], #top [data-slides-step]').length, 0);
  buttons.each((i, b) => {
    assert.equal($(b).attr('type'), 'button');
    assert.ok(($(b).attr('aria-label') ?? $(b).text()).trim().length > 3, `button ${i} has a name`);
  });
  assert.deepEqual(buttons.map((i, b) => $(b).attr('aria-label')).get(),
    ['Photograph 1', 'Photograph 2', 'Photograph 3']);
  assert.equal(controls.find('[data-slides-dot][aria-current="true"]').length, 1, 'the first is the current one');
  assert.equal(controls.find('[data-slides-dot]').first().attr('aria-current'), 'true');
  // A change the reader asked for is said; one that happened by itself is not.
  assert.equal($('#top [data-slides] [data-slides-status][aria-live="polite"]').length, 1);
  // The track is a scroll region the keyboard can reach without script, named (final review: a tab
  // stop with no name), as a group, which may carry one.
  assert.equal($('#top .slides-track').attr('tabindex'), '0');
  assert.equal($('#top .slides-track').attr('role'), 'group');
  assert.equal($('#top .slides-track').attr('aria-label'), 'Photographs');
  // The page's script starts it.
  assert.match(readFileSync('src/js/site/main.js', 'utf8'), /import \{ initSlides \} from '\.\/slides\.js'[\s\S]*initSlides\(\)/);
});

test('the opening keeps its buttons and its proof, the sites counted from the data', async () => {
  // To the page for partners, as the header's (the user, 5 November 2026).
  assert.deepEqual(links('#top .hero-actions a'), [['Partner with us', '/partner-with-us/'], ['How the test works', '/technology/']]);
  assert.equal($('#top .hero-actions a').first().attr('data-enquire'), undefined, 'a plain link, not the form');
  assert.ok($('#top .hero-actions a').first().is('.btn-solid') && $('#top .hero-actions a').last().is('.btn-line'));
  // The proof as credentials (25 October 2026, evening): each a badge led by a mark of its kind, and a
  // link to where it can be checked.
  assert.equal($('#top .hero-proof .cred-seal svg.icon').length, 1, 'ICMR: a seal');
  assert.deepEqual(texts('#top .hero-proof .cred-codes b'), ['IN', 'JP'], 'the patents: the two countries');
  assert.equal($('#top .hero-proof .cred-codes').attr('aria-hidden'), 'true');
  assert.deepEqual($('#top .hero-proof .cred a').map((i, a) => a.attribs.href).get(), ['/technology/#approvals', '/technology/#patents', '#map']);
  assert.equal($('#top .hero-proof .cred-sites .icon').length, 1, 'the sites: a pin');
  // The sites' words come from the sites themselves (12 December 2026: they were typed in the map's key).
  const sites = JSON.parse(readFileSync('src/site/_data/sites.json', 'utf8'));
  const states = new Set(sites.map((s) => s.state).filter((s) => s !== 'Delhi'));
  assert.ok(sites.some((s) => s.state === 'Delhi'));
  assert.equal(texts('#top .hero-proof .cred-text')[2], `${sites.length} sites across ${states.size} states and Delhi`);
  const { default: work } = await import('../src/site/_data/work.js');
  assert.equal(work.reach, `${sites.length} sites across ${states.size} states and Delhi`);
});

test('the announcement: none in a build for the site once its last day has passed; the dates decide', async () => {
  const data = JSON.parse(readFileSync('src/site/_data/announcements.json', 'utf8'));
  assert.ok(Array.isArray(data.items));
  // The example has ended, so the built page has no pill.
  assert.equal($('.hero-news').length, 0);
  const { upcoming } = await import('../src/lib/announcements.mjs');
  const run = { text: 'Join the SMA Run', when: '13–14 October', link: { text: 'Register here', href: '/contact/' }, start: '2026-10-01', end: '2026-10-14' };
  const at = (iso) => Date.parse(iso);
  assert.deepEqual(upcoming([run], at('2026-09-30T12:00:00+05:30')).map((i) => i.live), [false], 'before its first day: kept, not live');
  assert.deepEqual(upcoming([run], at('2026-10-01T00:00:00+05:30')).map((i) => i.live), [true], 'from midnight of its first day, Indian time');
  assert.deepEqual(upcoming([run], at('2026-10-14T23:59:00+05:30')).map((i) => i.live), [true], 'through its last day');
  assert.deepEqual(upcoming([run], at('2026-10-15T00:00:01+05:30')), [], 'gone the next day');
  assert.deepEqual(upcoming([run], at('2026-10-25T12:00:00+05:30'), true).map((i) => i.preview), [true], 'the dev server previews the latest');
  assert.deepEqual(upcoming([{ ...run, link: undefined }], at('2026-10-05T12:00:00+05:30')), [], 'an item without a link is not shown');
  const later = { ...run, text: 'Later', start: '2026-11-01', end: '2026-11-02' };
  assert.deepEqual(upcoming([later, run], at('2026-10-05T12:00:00+05:30')).map((i) => i.text), ['Join the SMA Run', 'Later'], 'soonest first');
  // The page checks the dates again in the reader's browser.
  assert.match(readFileSync('src/js/site/main.js', 'utf8'), /function initNews\(\)/);
});

test('no film on the home page: no loader in the head, no film bundle', () => {
  const home = readFileSync('dist/index.html', 'utf8');
  const head = home.slice(0, home.indexOf('</head>'));
  assert.doesNotMatch(head, /WebGL2RenderingContext|film-can|film-live/);
});

test('who works with us: a band of its own under the opening, the same thirteen in turn', () => {
  assert.equal($('#top [data-logos]').length, 0);
  assert.equal($('#top').next().attr('id'), 'partners');
  assert.equal($('#partners h2').text().trim(), 'We work with');
  assert.ok(!$('#partners h2').hasClass('sr-only'));
  assert.ok($('#partners').is('section.section.logos-band[data-logos]'));
  assert.equal($('#partners').attr('aria-labelledby'), 'partners-h');
  const published = PARTNERS.logos.filter((p) => p.published);
  assert.equal(published.length, 13);
  // Every name, for a screen reader; the cells themselves are pictures of the same thing, hidden.
  assert.deepEqual(texts('#partners .logo-cycle ul.sr-only li'), published.map((p) => p.name));
  const cells = $('#partners .logo-cells');
  assert.equal(cells.attr('aria-hidden'), 'true');
  assert.equal(cells.find('.logo-cell').length, 6);
  cells.find('img').each((i, img) => {
    const p = published[i];
    assert.equal(img.attribs.alt, '');
    assert.ok(img.attribs.width && img.attribs.height, p.name);
    // Each logo carries its own proportions, so the stylesheet sizes it without squeezing it.
    assert.equal(img.attribs.style, `--ratio: ${Math.round((p.width / p.height) * 1000) / 1000}`, p.name);
  });
  // The pool the cells draw from: all thirteen, in order.
  const pool = JSON.parse(cells.attr('data-logo-pool'));
  assert.deepEqual(pool.map((l) => l.src), published.map((p) => `/assets/logo/partners/${p.file}`));
  // No button and no link: the row itself takes the focus, which holds it, as pointing at it does; a
  // tap or Enter stops and starts it.
  assert.equal($('#partners button, #partners a').length, 0);
  assert.equal($('#partners .logo-cycle').attr('tabindex'), '0');
  assert.equal($('#partners .logo-cycle').attr('role'), 'group');
  const motion = readFileSync('src/js/site/motion.js', 'utf8');
  assert.match(motion, /function cycleLogos\(signal\)/);
  assert.match(motion, /pointerenter[\s\S]*focusin[\s\S]*'click'[\s\S]*Enter/);
  assert.match(motion, /visibilitychange/);
  assert.match(motion, /IntersectionObserver/);
  assert.doesNotMatch(readFileSync('src/css/site.css', 'utf8'), /\.marquee/, 'the sliding strip is gone');
});

test('Innovate: the gel as the poster draws it, four icon-led points, and the way to the method', () => {
  // The poster's gel (25 October 2026): its lanes and bands, the control empty.
  assert.deepEqual(texts('#innovate .lane-name'), ['Marker', 'Patient', 'Unaffected', 'Carrier', 'Control']);
  assert.deepEqual($('#innovate .lane').map((i, l) => $(l).find('.lane-band').length).get(), [12, 2, 2, 3, 0]);
  assert.ok($('#innovate [role=img]').attr('aria-label').length > 60);
  // Flat since 26 October 2026 (the user: the 3D gel "does not serve the purpose"; "remove Run
  // again"): no stage, no WebGL bundle, no replay. The references are marked as such, the empty
  // control says why, and the key under the gel says which band means what and lights that lane.
  assert.equal($('#innovate [data-gel-stage], #innovate canvas, #innovate [data-gel-run]').length, 0);
  assert.doesNotMatch(text('#innovate'), /Run again/);
  assert.deepEqual($('#innovate .lane').map((i, l) => l.attribs.class).get(), ['lane lane-marker', 'lane', 'lane', 'lane', 'lane lane-control']);
  assert.equal(text('#innovate .lane-control .lane-note'), 'No DNA');
  assert.deepEqual(texts('#innovate .gel-key-text strong'), ['Patient', 'Unaffected', 'Carrier']);
  assert.deepEqual(texts('#innovate .gel-key-text > span'), ['Bottom band', 'Middle band', 'Middle and bottom']);
  assert.deepEqual($('#innovate [data-gel-lane]').map((i, b) => [[b.attribs['data-gel-lane'], b.attribs['aria-pressed']]]).get(), [['1', 'false'], ['2', 'false'], ['3', 'false']]);
  assert.doesNotMatch(readFileSync('src/js/site/main.js', 'utf8'), /site-gel/);
  assert.match(readFileSync('src/js/site/main.js', 'utf8'), /ll:gel-ran/);
  assert.deepEqual(texts('#innovate .ticks strong'), ['Screening cum confirmatory.', 'From birth.', 'No cold chain.', 'No DNA extraction.']);
  assert.equal($('#innovate .ticks svg.icon').length, 4);
  assert.deepEqual(links('#innovate a.link'), [['How the test works', '/technology/']]);
});

test('Diagnose: the poster\'s comparison, six rows, ours pointed out, short labels on a phone', () => {
  assert.deepEqual(texts('#diagnose tbody th'), ['Sample', 'Storage and transport', 'Pre-processing', 'A second test to confirm', 'Newborns', 'Throughput']);
  assert.deepEqual(texts('#diagnose thead th'), ['Conventional screening tests', 'Conventional confirmatory tests', 'LitLife™']);
  assert.equal($('#diagnose td.is-ours').length, 6);
  assert.deepEqual([...new Set($('#diagnose td').map((i, td) => td.attribs['data-label']).get())], ['Screening', 'Confirmation', 'LitLife™']);
  assert.doesNotMatch(text('#diagnose'), /sensitivity|specificity/i);
});

test('REASSURED: nine letters as buttons over nine criteria in the poster\'s words, each with its icon', () => {
  assert.equal(texts('#reassured [data-word] button').join(''), 'REASSURED');
  const rows = $('#reassured [data-criteria] > li');
  assert.equal(rows.length, 9);
  rows.each((i, li) => {
    const c = CRIT.items[i];
    // Led by its letter, large (25 October 2026); the name keeps its hyphens from breaking.
    assert.equal(text($(li).children('.crit-letter')), c.letter, c.name);
    assert.equal(text($(li).find('.crit-name')).replace(/\u2011/g, '-'), c.name, c.name);
    assert.equal(text($(li).find('p')), c.line, c.name);
    assert.equal($(li).find('.crit-icon svg.icon').length, 1, c.name);
  });
  assert.equal(text('#reassured .lead'), 'We are an innovation-driven company developing REASSURED genetic tests, making molecular diagnosis accessible to all.');
  // The user, 25 October 2026: "Avoid one drop of blood and everything else can be used".
  assert.doesNotMatch(text('#reassured'), /drop of blood|single drop|one drop/i);
  assert.doesNotMatch(text('#reassured'), /^Criteria:|Criteria: Land/, 'the source line went at the user\'s request');
});

test('Transform lives: the poster\'s six steps, testing then care, each with its icon', () => {
  assert.deepEqual(texts('#model .model-step h3'), ['1 Collect', '2 Transport', '3 Test', '4 Report', '5 Treat and counsel', '6 Follow up']);
  assert.equal($('#model .model-step .icon-tile svg.icon').length, 6);
  assert.equal($('#model .model-step.is-care').length, 2);
  assert.deepEqual(texts('#model .model-phase'), ['Testing', 'Care']);
});

test('one platform: two families of tests, what is in development, and the open place', () => {
  assert.deepEqual(texts('#tests .family h3'), ['Blood disorders', 'Muscle disorders']);
  assert.deepEqual($('#tests .family-list a > span:first-child').map((i, s) => text(s)).get(), [
    'Sickle cell anaemia', 'Sickle-beta thalassaemia', 'Beta thalassaemia', 'Alpha thalassaemia', 'HbD and HbE',
    'Spinal muscular atrophy', 'Duchenne muscular dystrophy', 'Limb-girdle muscular dystrophy']);
  assert.match(text('#tests .family-dev'), /blood coagulation panel and pharmacogenomics/);
  assert.equal($('#tests a.next-tile').attr('href'), '/solutions/#develop');
  assert.match(text('#tests a.next-tile'), /Your condition next\./);
  // Unpublished pages are not linked (DMD and LGMD wait for their facts).
  $('#tests a').each((i, a) => assert.doesNotMatch(a.attribs.href, /duchenne|limb-girdle/, a.attribs.href));
});

test('the map: three layers, each with its sentence, and a still without script', () => {
  assert.deepEqual($('#map input[name=map-layer]').map((i, el) => [[el.attribs.value, text($(el).next('span'))]]).get(),
    [['sickle', 'Sickle cell'], ['thal', 'Thalassaemia'], ['work', 'Our work']]);
  assert.deepEqual($('#map input[name=map-layer]').map((i, el) => el.attribs['data-readout']).get(), [
    'Sickle cell disease is most common in a belt across central India, from Gujarat to Odisha.',
    'Thalassaemia is found across India: on average, 3 to 4 people in 100 are carriers. Higher frequencies are reported in Punjab, Delhi, Gujarat, Maharashtra and West Bengal.',
    'Our laboratory is in Hyderabad, Telangana. We have run population and newborn screening at 15 sites in nine states and Delhi.']);
  assert.equal($('#map input[name=map-layer]:checked').val(), 'sickle');
  assert.equal(text('[data-map-readout]'), 'Sickle cell disease is most common in a belt across central India, from Gujarat to Odisha.');
  assert.equal(text('#map .hint-point'), 'Point at a state to see what the map says about it.');
  assert.equal(text('#map .hint-tap'), 'Tap a state to see what the map says about it.');
  // With a remote or a keyboard and no pointer, as on a television (content 5.1, R3).
  assert.equal(text('#map .hint-select'), 'Select a state to see what the map says about it.');
  assert.equal($('#map [data-map] img.map-still').length, 1);
  assert.match(text('#map .sr-only:not(legend)'), /Where we have worked: population and newborn screening at 15 sites in nine states and Delhi: Delhi, Rajasthan, Madhya Pradesh, Jharkhand, Chhattisgarh, Maharashtra, Gujarat, Telangana, Karnataka and Tamil Nadu\.$/);
  assert.equal($('#map [aria-live=polite]').length, 1);
});

test('our latest work, under the map: three real items, each a compact card with its kind', () => {
  assert.equal(text('#map .work-row-h'), 'Our latest work');
  assert.deepEqual(texts('#map .work-kind'), ['Field programmes', 'Conference poster', 'Patents']);
  assert.deepEqual($('#map .work-card a').map((i, a) => a.attribs.href).get(), ['/our-work/#sites', '/our-work/', '/technology/#patents']);
  assert.deepEqual(links('#map .work-row > a.link'), [['All our work', '/our-work/']]);
});

test('three ways to partner, signed by the founder, with the email and the phone', () => {
  assert.deepEqual(texts('#contact .door-who'), ['Hospitals, standalone labs and diagnostic chains', 'Public health and government programmes', 'CSR foundations and NGOs']);
  assert.deepEqual($('#contact .door').map((i, a) => a.attribs.href).get(), ['/partner-with-us/#laboratories', '/partner-with-us/#programmes', '/partner-with-us/#funders']);
  assert.equal($('#contact .door .icon-tile svg.icon').length, 3);
  assert.match(text('#contact .signed'), /Dr\. Giriraj Ratan Chandak, MD, PhD, DNB\. Founder and CEO; formerly Chief Scientist at CSIR-CCMB and Director of CDFD\./);
  assert.deepEqual($('#contact .signed-reach a').map((i, a) => a.attribs.href).get(), ['mailto:admin@lighteninglives.in', 'tel:+919182588191']);
});

test('copy rules: no "one drop", no town in the copy, no kit headline, no placeholder', () => {
  const copy = text('main');
  assert.doesNotMatch(copy, /single drop|one drop|drop of blood/i);
  assert.doesNotMatch(copy, /\[(CONFIRM|TBC)|PLACEHOLDER/);
  for (const town of ['Udaipur', 'Bhopal', 'Jamshedpur', 'Bilaspur', 'Nandurbar', 'Nagpur', 'Dhule', 'Chandrapur', 'Mumbai', 'Valsad', 'Kothagudem', 'Mysuru', 'Mysore', 'Gudalur', 'Toranmal'])
    assert.ok(!copy.includes(town) && !$('main img').toArray().some((img) => (img.attribs.alt || '').includes(town)), town);
  assert.doesNotMatch(texts('main h2, main h3').join(' '), /\bkits?\b/i);
});
