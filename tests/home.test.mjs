// The home page (content/website-content.md 5.1, cut to nine sections by the marketing review of 25
// October 2026, built with the fi.co patterns the user liked), six since 28 December 2026: the opening, seven
// slides (29 December): the title, then the six reasons to choose LitLife™; the recent events; one platform, before
// REASSURED since later that day, so that what is tested for comes first; the need and our work; three ways to partner. (The partners' logos went to Partners, the gel
// and the comparison to Sickle cell anaemia, whose own tests read them.)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { titleCase } from '../src/lib/title-case.mjs';
import { existsSync, readFileSync } from 'node:fs';
import { load, styles } from './helpers.mjs';

const $ = load('/');
const text = (el) => $(el).text().replace(/\s+/g, ' ').trim();
const texts = (selector) => $(selector).map((i, el) => text(el)).get();
const links = (selector) => $(selector).map((i, a) => [[text(a), $(a).attr('href')]]).get();
const CRIT = JSON.parse(readFileSync('src/site/_data/reassuredCopy.json', 'utf8'));

test('the page: title, description, and no inner-page opening or closing band', () => {
  assert.equal($('title').text(), 'Precision Genetic Testing, Built in India | Lightening Lives');
  assert.equal($('meta[name=description]').attr('content'), 'Genetic testing for inherited conditions, from a dried blood spot. Currently for hospitals, diagnostic labs, public health programmes and NGOs in India.');
  assert.equal($('.open').length, 0);
  assert.equal($('.closing').length, 0);
});

test('six sections, in order, each labelled by its own heading', () => {
  assert.deepEqual($('main > *').map((i, s) => $(s).attr('id')).get(),
    ['top', 'events', 'tests', 'reassured', 'map', 'contact']);
  assert.equal($('#top > section.hero-home[aria-labelledby=hero-h]').length, 1, 'the opening is a section named by the title');
  assert.deepEqual(texts('main > section h2, main > div:not(#top) h2'), [
    'On the National Stage. Recent Events.',
    'One Platform. Built for Any Inherited Condition.',
    'The Standard We Design To, Letter by Letter', 'Where the Need Is, and Where We Work',
    'Partner with Us. Tell Us What You Need to Test For.']);
  $('main > section').each((i, s) => assert.equal($(`#${$(s).attr('aria-labelledby')}`).closest('section').attr('id'), $(s).attr('id'), $(s).attr('id')));
});

test('headings in two weights: the key phrase light beside the bold, in the same colour, and no eyebrow labels', () => {
  assert.equal(text('h1 .h-mark'), 'Built in India for the World.'); // title case, a sentence to a line (the user, 28 December 2026)
  assert.deepEqual(texts('main > section h2 .h-mark'), ['On the National Stage.', 'Built for Any Inherited Condition.', 'Letter by Letter', 'and Where We Work', 'Tell Us What You Need to Test For.']);
  const mark = [...styles().matchAll(/(?:^|[\s}])\.h-mark \{([^}]*)\}/g)].map((m) => m[1]).join(';');
  assert.match(mark, /font-weight: 300/);
  assert.doesNotMatch(mark, /color/);
});

// The opening since later on 29 December 2026. The user: "For home hero..i want slide which says 'Low Cost per Test' etc
// with some 3d elements or images like mylabglobal". Seven slides: the title, then the six reasons.
const NAMES = ['Low Cost per Test', 'Same-Day Results', 'Easy to Scale and Adapt', 'Simple Blood Collection', 'No DNA Extraction', 'No Big Infrastructure'];
test('the opening: the title and two buttons on the first of seven slides, no photograph on it, and no film', () => {
  assert.equal($('[data-film], .film-screen, [data-places], .hero-key, #top figure').length, 0);
  assert.equal($('#top .slide').first().find('img').filter((i, el) => !/^\/assets\/paper\//.test($(el).attr('src'))).length, 0);
  assert.equal($('#top .slides > .slide').length, 7);
  assert.equal(text('#top h1'), 'Precision Genetic Diagnostics. Built in India for the World.');
  assert.deepEqual(texts('#top h1 .h-line'), ['Precision Genetic Diagnostics.', 'Built in India for the World.']); // a sentence to a line
  assert.equal($('#top .hero-lead').length, 0, 'no description under the heading (the user, 28 December 2026)');
  const first = $('#top .slide').first();
  assert.equal(first.find('h1').length, 1);
  assert.equal(first.find('picture.hero-paper source[media]').length, 2, 'its sheet is drawn for a wide window, a tall one and a phone');
  assert.deepEqual(first.find('a').map((i, a) => [[text(a), $(a).attr('href')]]).get(), [['Partner with Us', '/partner-with-us/'], ['How the Test Works', '/technology/']]); // true of the disease; the test reads DNA, not cells
  assert.deepEqual(texts('#top .proof-band .hero-proof .cred-text'), ['ICMR Approved', 'Patents Granted in India and Japan', '15 Sites Across 9 States and Delhi'], 'the credentials stand straight under the slides');
});

// The user, 28 December 2026: "We should highlight our USP in the hero section". Six reasons, each a name
// and one short line, in the order the user gave them. No figure is claimed for the cost or the time.
test('then the six reasons to choose LitLife, a slide each: the name, its line, one link and one object', () => {
  const rest = $('#top .slide').slice(1);
  assert.deepEqual(rest.find('h2 .h-line:first-child').map((i, el) => text(el)).get(), NAMES.map((n) => `${n}.`));
  assert.deepEqual(rest.find('h2 .h-mark').map((i, el) => text(el)).get(), ['One Test Does the Work of Two.', 'Read and Reported the Day It Is Run.', 'One Platform, Many Conditions.', 'A Finger or Heel Prick on a Card.', 'The Spot Goes Straight into PCR.', 'Runs on Standard PCR Equipment.']);
  rest.each((i, slide) => {
    assert.equal($(slide).find('a').length, 1); assert.equal($(slide).find('[data-object]').length, 1);
    const [path, id] = $(slide).find('a').attr('href').split('#');
    const page = load(path); assert.ok(!id || page(`#${id}`).length === 1, `${path}#${id}`);
  });
  assert.equal($('.spots').length, 0, 'said once: the list they were has gone');
});

test('each slide lies on its own paper, no two alike side by side, and its object throws that paper\'s shadow', () => {
  const source = readFileSync('src/js/site/hero-objects.js', 'utf8');
  const sheets = Function(`return ${source.match(/export const SHEETS = (\{[^}]*\})/)[1]}`)();
  const slides = $('#top .slide').map((i, s) => [[$(s).find('[data-object]').attr('data-object'), $(s).attr('data-paper')]]).get();
  assert.deepEqual(Object.fromEntries(slides), sheets);
  slides.forEach(([name, paper], i) => { if (i) assert.notEqual(paper, slides[i - 1][1], name); });
  for (const name of Object.keys(sheets)) assert.match(source, new RegExp(`\\n  ${name}\\(\\{`), `${name} is drawn`);
});

test('the slides are whole without script, and each object has its finished picture', () => {
  assert.equal($('#top .slide[hidden]').length, 0, 'none is hidden by the page itself: without script they are a row to scroll');
  assert.ok($('#top .rail').is('[hidden]'), 'the rail is only there when it works');
  assert.match(styles(), /\.slides \{[^}]*overflow-x: auto; scroll-snap-type: x mandatory/);
  assert.equal($('#top canvas').length, 0);
  $('#top img').each((i, el) => { assert.ok($(el).attr('width') && $(el).attr('height'), 'room is kept for it'); for (const src of [$(el).attr('src'), ...($(el).attr('srcset') ?? '').split(', ').filter(Boolean).map((s) => s.split(' ')[0])]) assert.ok(existsSync(`dist${src}`), src); });
  const described = $('#top img').not('.slide-photo img').filter((i, el) => $(el).attr('alt') !== '');
  assert.equal(described.length, 1, 'the reasons\' objects say nothing their titles do not');
  assert.match(described.attr('alt'), /DNA .* sickled red blood cell/);
  assert.equal($('#top .slide').slice(1).find('img:not([loading=lazy])').length, 0, 'only the first slide\'s picture is fetched at once');
});

// The user, the same day: "It is not a ncessity to have 3d objects in all the seven slides. you can add text + image ...
// Introduce image where it make sense". Four reasons have a scene to show; the first slide, the cost and the platform have none.
test('four of the reasons have a photograph, seen through a tear in the sheet, its object in front of the torn edge', () => {
  const shown = $('#top .slide').map((i, s) => [[$(s).find('[data-object]').attr('data-object'), $(s).find('.slide-photo img').attr('src')?.match(/img\/(.+)-640/)[1] ?? null]]).get();
  assert.deepEqual(shown, [['opening', null], ['coin', null], ['clock', 'lab-gel'], ['platform', null], ['sample', 'method-fingerprick'], ['tube', 'lab-tubes'], ['cycler', 'lab-strip']]);
  $('#top .slide-photo').each((i, el) => { assert.equal($(el).next('.slide-piece.is-front').length, 1); assert.equal($(el).find('.slide-flap[aria-hidden=true], .tear[aria-hidden=true]').length, 4); });
  const css = styles();
  assert.match(css, /\.slide-flap \{ display: none;/, 'without script, or with less motion asked for, the tear is already open');
  assert.match(css, /@media \(prefers-reduced-motion: no-preference\) \{\s*\.is-on \.slide-flap \{ display: block;/);
  // A photograph of the page's is not shown twice on it.
  const all = $('main img[src^="/assets/img/"]').map((i, el) => $(el).attr('src')).get(); assert.equal(new Set(all).size, all.length);
});

test('the rail names every slide; choosing one stops the slides, and there is no pause button (the user, 29 December 2026)', () => {
  assert.deepEqual(texts('#top .rail button .rail-name'), ['Built in India', ...NAMES]);
  assert.equal($('#top .rail button[aria-current=true]').length, 1);
  const code = readFileSync('src/js/site/hero.js', 'utf8');
  assert.match(code, /const choose = [^\n]*auto = false;/);
  assert.doesNotMatch(code, /getAnimations\(/, 'a sheet that comes back while it is being pushed away keeps its own arrival (29 December 2026: two slides were left showing)');
  assert.match(code, /let auto = moving;/, 'they change by themselves only where motion is welcome');
  assert.match(code, /prefers-reduced-motion: reduce/);
  assert.match(code, /visibilitychange/); assert.match(code, /'focus'/); assert.match(code, /'pointer'/);
  assert.doesNotMatch(code, /setInterval|addEventListener\('scroll'|scrollY/);
  for (const page of ['dist/index.html', 'src/js/site/fold.js', 'src/js/site/hero.js', 'dist/assets/css/site.css']) assert.doesNotMatch(readFileSync(page, 'utf8'), /motion-toggle|Pause the motion/, page);
});

test('no data source is cited on the page (the user, 28 December 2026)', () => {
  assert.doesNotMatch($('main').text(), /haematology community|Sources?:|Data:/);
});

// The photographs, out of the opening and side by side (28 December 2026): each whole, the Prime
// Minister's visit the largest, each with when, where and what under it and nothing on it.
test('recent events: three photographs, each whole, labelled underneath; only the first names anyone', () => {
  const figures = $('#events .events > li > figure');
  assert.equal(figures.length, 3);
  assert.deepEqual(figures.find('img').map((i, el) => $(el).attr('src').match(/img\/(.+)-\d+\.webp/)[1]).get(), ['work-hero-estic', 'work-hero-summit', 'work-hero-run']);
  assert.deepEqual(figures.find('.record-label').map((i, el) => text(el)).get(), [
    '27 Oct 2026 · ESTIC 2026, New Delhi · Prime Minister Narendra Modi with Dr. Chandak',
    'Nov 2026 · Global Genomics Summit 2026, New Delhi · CII Platinum Award',
    '2026 · Run for SMA, 4th edition',
  ]);
  // Names are held together by no-break spaces.
  assert.ok(figures.first().find('.record-label').text().includes(`Narendra${String.fromCharCode(160)}Modi with Dr.${String.fromCharCode(160)}Chandak`));
  figures.find('img').each((i, el) => {
    assert.ok($(el).attr('alt').length > 40);
    assert.doesNotMatch($(el).attr('alt'), /Modi|Chandak|Prime Minister/);
    assert.doesNotMatch($(el).attr('style') ?? '', /object-position/, 'never cropped, so nothing to place');
  });
  assert.deepEqual(links('#events a.link'), [['All Our Work', '/our-work/']]);
  // The photographs' own slider and its script went with the opening they were made for.
  assert.doesNotMatch(readFileSync('dist/index.html', 'utf8'), /slides-js/);
  assert.ok(!existsSync('src/js/site/slides.js'));
});

test('the opening keeps its buttons and its proof, the sites counted from the data', async () => {
  // To the page for partners, as the header's (the user, 5 November 2026).
  assert.deepEqual(links('#top .slide:first-child .hero-actions a'), [['Partner with Us', '/partner-with-us/'], ['How the Test Works', '/technology/']]);
  assert.equal($('#top .hero-actions a').first().attr('data-enquire'), undefined, 'a plain link, not the form');
  assert.ok($('#top .hero-actions a').first().is('.btn-solid') && $('#top .hero-actions a').slice(1).toArray().every((a) => $(a).is('.btn-line')));
  // The proof as credentials (25 October 2026, evening): each a badge led by a mark of its kind, and a
  // link to where it can be checked.
  assert.equal($('#top .hero-proof .cred-icmr .cred-seal svg.icon').length, 1, 'ICMR: a seal');
  assert.equal($('#top .hero-proof .cred-patent .flags svg').length, 2, 'the patents: the flags of India and Japan');
  assert.equal($('#top .hero-proof .flags').attr('aria-hidden'), 'true', 'the words beside them name the countries');
  assert.equal($('#top .hero-proof a').length, 0, 'statements, not links (29 December 2026, the user: "can we remove link")');
  assert.equal($('#top .hero-proof .cred-sites .icon').length, 1, 'the sites: a pin');
  // The sites' words come from the sites themselves (12 December 2026: they were typed in the map's key).
  const sites = JSON.parse(readFileSync('src/site/_data/sites.json', 'utf8'));
  const states = new Set(sites.map((s) => s.state).filter((s) => s !== 'Delhi'));
  assert.ok(sites.some((s) => s.state === 'Delhi'));
  assert.equal(texts('#top .hero-proof .cred-text')[2], `${sites.length} Sites Across ${states.size} States and Delhi`);
  const { default: work } = await import('../src/site/_data/work.js');
  assert.equal(work.reach, `${sites.length} sites across ${states.size} states and Delhi`);
});

test('the announcement: none in a build for the site once its last day has passed; the dates decide', async () => {
  const data = JSON.parse(readFileSync('src/site/_data/announcements.json', 'utf8'));
  assert.ok(Array.isArray(data.items));
  // The user had the example event removed (28 December 2026), so the page has no ticket.
  assert.doesNotMatch($.html(), /SMA Run/);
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
  assert.doesNotMatch(head, /film-can|film-live/);
});

test('REASSURED: nine letters as buttons over nine criteria in the poster\'s words', () => {
  assert.equal(texts('#reassured [data-word] button').join(''), 'REASSURED');
  const rows = $('#reassured [data-criteria] > li');
  assert.equal(rows.length, 9);
  rows.each((i, li) => {
    const c = CRIT.items[i];
    // Led by its letter, large (25 October 2026); the name keeps its hyphens from breaking.
    assert.equal(text($(li).children('.crit-letter')), c.letter, c.name);
    assert.equal(text($(li).find('.crit-name')).replace(/\u2011/g, '-'), titleCase(c.name), c.name);
    assert.equal(text($(li).find('p')), c.line, c.name);
    assert.equal($(li).find('.crit-icon svg.icon').length, 1, c.name);
  });
  assert.equal(text('#reassured .lead'), 'We are an innovation-driven company developing REASSURED genetic tests, making molecular diagnosis accessible to all.');
  // The user, 25 October 2026: "Avoid one drop of blood and everything else can be used".
  assert.doesNotMatch(text('#reassured'), /drop of blood|single drop|one drop/i);
  assert.doesNotMatch(text('#reassured'), /^Criteria:|Criteria: Land/, 'the source line went at the user\'s request');
});

test('one platform: two families of tests on one white sheet, what is in development, and the open place', () => {
  assert.equal($('#tests').attr('data-paper'), 'sky');
  assert.equal($('#tests .platform[data-paper=white] > .family').length, 2);
  assert.deepEqual($('#tests .family-shot').map((i, img) => [[img.attribs.src, img.attribs.alt]]).get(), [['/assets/paper/drawing-cells-640.webp', ''], ['/assets/paper/drawing-muscle-640.webp', '']], 'each led by its drawing, which says nothing its name does not');
  $('#tests .family-shot').each((i, img) => assert.ok(existsSync(`dist${img.attribs.src}`), img.attribs.src));
  assert.equal((text('#tests').match(/coagulation/g) ?? []).length, 1, 'what is in development is said once');
  assert.deepEqual(texts('#tests .family h3'), ['Blood Disorders', 'Muscle Disorders']);
  assert.deepEqual($('#tests .family-list a > span:first-child').map((i, s) => text(s)).get(), [
    'Sickle Cell Anaemia', 'Sickle-Beta Thalassaemia', 'Beta Thalassaemia', 'Alpha Thalassaemia', 'Haemoglobin E', 'Haemoglobin D',
    'Spinal Muscular Atrophy', 'Duchenne Muscular Dystrophy', 'Limb-Girdle Muscular Dystrophy']);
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

test('our latest work, under the map: two real items, plain words under each photograph, and one link', () => {
  assert.equal(text('#map .work-row-h'), 'Our Latest Work');
  assert.deepEqual(texts('#map .work-kind'), ['Field Programmes', 'Conferences']);
  // The user, 29 December 2026: what looks like a statement is not a link. The link beside the title leads on.
  assert.deepEqual(links('#map .work-row a'), [['All Our Work', '/our-work/']]);
});

test('three ways to partner, on a white sheet, signed by the founder, with the form, the email and the phone', () => {
  assert.equal($('#contact').attr('data-paper'), 'butter', 'the page closes on butter, as every page does');
  assert.equal($('#contact .doors').attr('data-paper'), 'white');
  assert.deepEqual($('#contact .btn-solid').map((i, a) => [[text(a), a.attribs.href, 'data-enquire' in a.attribs]]).get(), [['Talk to Our Scientific Team', '/contact/', true]]);
  assert.deepEqual(texts('#contact .door-who'), ['Hospitals, Standalone Labs and Diagnostic Chains', 'Public Health and Government Programmes', 'CSR Foundations and NGOs']);
  assert.deepEqual($('#contact .door').map((i, a) => a.attribs.href).get(), ['/partner-with-us/#laboratories', '/partner-with-us/#programmes', '/partner-with-us/#funders']);
  assert.equal($('#contact .door .door-mark svg').length, 3, 'each led by its icon, pressed into the sheet');
  assert.equal($('#contact .door .door-mark[aria-hidden=true] svg').length, 3, 'which says nothing the words do not');
  assert.match(text('#contact .signed'), /Dr\. Giriraj Ratan Chandak, MD, PhD, DNB\. Founder and CEO; formerly Chief Scientist at CSIR-CCMB and Director of BRIC-CDFD\./);
  assert.deepEqual($('#contact .signed-reach a').map((i, a) => a.attribs.href).get(), ['mailto:admin@lighteninglives.in', 'tel:+919182588191']);
});

test('copy rules: no "one drop", no town in the copy, no kit headline, no placeholder', () => {
  const copy = text('main');
  assert.doesNotMatch(copy, /single drop|one drop|drop of blood/i);
  assert.doesNotMatch(copy, /\[(CONFIRM|TBC)|PLACEHOLDER/);
  // Said once: the patents are in the opening's strip and nowhere else on the page (28 December 2026).
  assert.equal((copy.match(/patent/gi) ?? []).length, 1);
  for (const town of ['Udaipur', 'Bhopal', 'Jamshedpur', 'Bilaspur', 'Nandurbar', 'Nagpur', 'Dhule', 'Chandrapur', 'Mumbai', 'Valsad', 'Kothagudem', 'Mysuru', 'Mysore', 'Gudalur', 'Toranmal'])
    assert.ok(!copy.includes(town) && !$('main img').toArray().some((img) => (img.attribs.alt || '').includes(town)), town);
  assert.doesNotMatch(texts('main h2, main h3').join(' '), /\bkits?\b/i);
});
