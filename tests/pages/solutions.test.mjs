// Solutions (content file 5.3), since 25 October 2026 the user's catalogue grid, grouped by family;
// since the client review (5 November 2026, plan Task 4) each kit a clear card that opens, not a box
// in 3D; since 29 December 2026 each kit once, on a white sheet with the others of its condition (kit-set.njk);
// LGMD as a card that asks us (HbE, HbD and DMD have kits since 28 December 2026); Under development; Develop a test with us. "Beyond the kits" went to Partner with us (28 December 2026).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { titleCase } from '../../src/lib/title-case.mjs';
import { existsSync, readFileSync } from 'node:fs';
import { load } from '../helpers.mjs';

const $ = load('/solutions/');
const text = (el) => $(el).text().replace(/\s+/g, ' ').trim();
const KITS = JSON.parse(readFileSync('src/site/_data/kits.json', 'utf8'));
const all = KITS.families.flatMap((f) => f.kits);

test('the page: the client\'s heading, the lead', () => {
  assert.equal($('title').text(), 'Sickle Cell, Thalassaemia and SMA Tests | Lightening Lives');
  // P2's heading. The client review's label over it (U2) went on 29 December 2026, at the user's request.
  assert.equal($('.open .kicker').length, 0);
  assert.equal(text('h1'), 'Eight Ready-to-Run LitLife™ Kits. Custom Tests Built on Request.');
  assert.equal(text('h1 .h-mark'), 'Custom Tests Built on Request.');
  assert.equal(text('.open .lead'), 'Molecular tests for inherited blood and muscle disorders that work directly from a dried blood spot, for hospitals, lab chains, CSR initiatives and public health programmes.');
});

test('the sections, in the client\'s order: the pipeline before co-development', () => {
  assert.deepEqual($('main > section[id]').map((i, s) => $(s).attr('id')).get(), ['haemoglobinopathies', 'musculopathies', 'in-development', 'develop', 'faq']);
});

test('the opening: a button to each family and to a test of your own', () => {
  assert.deepEqual($('.open .page-actions a').map((i, a) => [[text(a), $(a).attr('href')]]).get(), [['Blood Disorders', '#haemoglobinopathies'], ['Muscle Disorders', '#musculopathies'], ['Develop a Test with Us', '#develop']]);
  $('.open .page-actions a').each((i, a) => assert.equal($($(a).attr('href')).length, 1));
  // The kits stood here in a line-up and again as cards under it, until 29 December 2026: now each is shown once.
  assert.equal($('.lineup-kit').length, 0);
  assert.equal($('main .kit-shot img[src*="/box-lineup-"]').length, all.length, 'every box once');
});

// P2: "Please replace 'Drag to Turn' product boxes with clear expandable cards"; then the user (5
// November 2026): "the details etc can be included in the card without clicking". Each kit is a
// datasheet card with nothing to open: the box, the condition, the name, every point, the proof as a
// seal, and the two ways on.
test('eight kits on three white sheets: the box, the name, the condition, every point and the ways on, nothing to open', () => {
  assert.deepEqual($('#haemoglobinopathies .kitset').map((i, s) => [[text($(s).find('.kitset-h')), text($(s).find('.kitset-head .btn')), $(s).find('.kitset-head .btn').attr('href'), $(s).attr('data-paper')]]).get(), [
    ['Sickle Cell Anaemia', 'See the Sickle Cell Test', '/solutions/sickle-cell-anaemia/', 'white'],
    ['Thalassaemia', 'See the Thalassaemia Tests', '/solutions/thalassaemia/', 'white'],
  ]);
  assert.deepEqual($('#haemoglobinopathies .kit-name').map((i, s) => text(s)).get(), ['LitLife™-SCA', 'LitLife™-SiβThal217', 'LitLife™-HbD', 'LitLife™-βThal', 'LitLife™-αThal', 'LitLife™-HbE']);
  assert.deepEqual($('#musculopathies .kit-card:not(.kit-ask) .kit-name').map((i, s) => text(s)).get(), ['LitLife™-SMA', 'LitLife™-DMD']);
  // Every kit of a family is on one of its sheets, once.
  for (const f of KITS.families) assert.deepEqual(f.groups.flatMap((g) => g.kits).sort(), f.kits.map((k) => k.id).sort(), f.id);
  assert.equal($('main [data-kit3d], main .kit-hint').length, 0, 'no 3D stage, no "Drag to turn"');
  assert.equal($('script[src="/assets/js/site-kits.js"]').length, 0, 'Solutions no longer loads the 3D viewer');
  assert.doesNotMatch(text('main'), /Drag to turn/i);
  assert.equal($('.kit-card :is(details, summary)').length, 0, 'nothing on a kit card is behind a click');
  for (const kit of all) {
    const card = $(`#${kit.id}`);
    const alone = KITS.families.flatMap((f) => f.groups).find((g) => g.kits.includes(kit.id)).name === undefined;
    // A heading under its sheet's own: h4 where the sheet has a name, h3 where it has none.
    assert.ok(card.find('.kit-name').is(alone ? 'h3' : 'h4'), kit.id);
    assert.equal(text(card.find('.kit-condition')), titleCase(kit.title), kit.id);
    assert.match(card.find('.kit-shot img').attr('src'), new RegExp(`^/assets/img/box-lineup-${kit.model.kit}-`), kit.id);
    assert.equal(card.find('.kit-shot img').attr('alt'), kit.alt, kit.id);
    const points = [...kit.features, ...kit.more].filter((p) => p !== 'ICMR approved');
    assert.deepEqual(card.find('.kit-points > li').map((i, li) => text(li)).get(), points, `${kit.id}: every point on the card`);
    // The name links to where the test is described; DMD has no page of its own yet, so it asks us instead.
    assert.equal(card.find('.kit-name a').length, 0, 'the name is plain text; a button leads to the test');
    if (kit.href) assert.equal(load(kit.href.split('#')[0])(kit.href.includes('#') ? `#${kit.href.split('#')[1]}` : 'main').length, 1, kit.href);
    const links = card.find('.kit-acts a');
    assert.deepEqual(links.map((i, a) => text(a)).get(), [...(alone ? [kit.href ? `See the ${kit.short} Test` : 'Talk to Us'] : []), 'Request Product Sheet'], kit.id);
    if (alone) assert.equal(links.eq(0).attr('href'), kit.href ?? `/contact/?condition=${kit.enquire}`, kit.id);
    assert.equal(links.last().attr('data-topic'), 'product-sheet', kit.id);
  }
  // The proof with its seal on the SCA card, and on no other.
  assert.equal(text('#kit-sca .kit-proof'), 'ICMR Approved');
  assert.equal($('#kit-sca .kit-proof svg.icon').length, 1);
  assert.equal($('.kit-proof').length, 1);
  assert.equal($('#kit-sma .kit-acts a').last().attr('data-condition'), 'spinal-muscular-atrophy');
  // LGMD stands beside the two, and nothing is "also available" in small print.
  assert.deepEqual($('#musculopathies .kit-ask').map((i, d) => $(d).attr('id')).get(), ['lgmd']);
  assert.equal($('.kit-also').length, 0);
});

test('the families\' leads, in the client\'s words', () => {
  assert.equal(text('#haemoglobinopathies .lead'), "Among India's most common single-gene conditions. Our kits skip two-tier screening and give a definitive molecular result in one test, from a dried blood spot.");
  assert.equal(text('#musculopathies .lead'), 'Rapid, affordable molecular confirmation on a dried blood spot card, replacing years of diagnostic delay for children with neuromuscular disorders.');
});

test('LGMD: a card that asks our scientific team; DMD keeps the anchor the old page forwards to', () => {
  assert.ok($('#lgmd').is('.kit-ask'));
  assert.equal($('#lgmd a').attr('href'), '/contact/?condition=limb-girdle-muscular-dystrophy');
  assert.ok($('#lgmd a').is('[data-enquire][data-condition]'), 'opens the enquiry form, the condition ticked');
  assert.equal(text('#lgmd a'), 'Talk to Our Scientific Team');
  assert.equal(text('#lgmd .kit-line'), 'Definitive molecular confirmation that ends prolonged diagnostic uncertainty.');
  assert.ok($('#dmd').is('.kit-card'));
  assert.equal($('#dmd .kit-acts a[data-condition="duchenne-muscular-dystrophy"]').length, 2);
});

test('every kit has a box: its print artwork, its still and its line-up picture', () => {
  for (const kit of all) {
    for (const face of ['front', 'top', 'right']) assert.ok(existsSync(`src/assets/kits/${kit.model.kit}/${face}.webp`), `${kit.id} ${face}`);
    for (const pic of ['box-render', 'box-lineup']) assert.ok(existsSync(`src/assets/img/${pic}-${kit.model.kit}-640.webp`), `${pic} ${kit.id}`);
  }
  assert.match(text('#faq'), /CDSCO approvals are in progress for all the kits\./);
});

test('the pipeline, then co-development: the client\'s words, an early-access ask, the five steps', () => {
  assert.equal(text('#in-development h2'), 'Under Development. Expanding Accessible Precision Medicine.');
  assert.deepEqual($('#in-development .kit-card h3').map((i, h) => text(h)).get(), ['Blood Coagulation Panel', 'Pharmacogenomics Panel']);
  // A test with no box yet has a drawing of what it is about, never an empty place (29 December 2026, the user: "The empty circle ... looks odd").
  const drawings = $('main .kit-ask .kit-img').map((i, img) => $(img).attr('src').match(/drawing-([a-z]+)-640/)[1]).get();
  assert.deepEqual(drawings, ['muscle', 'drop', 'capsule']);
  for (const d of drawings) for (const w of [640, 1200]) assert.ok(existsSync(`src/assets/paper/drawing-${d}-${w}.webp`), d);
  $('main .kit-ask .kit-img').each((i, img) => assert.equal($(img).attr('alt'), '', 'the name beside it says what it is'));
  for (const url of ['/', '/solutions/']) assert.equal(load(url)('.press-ring').length, 0, url);
  assert.deepEqual($('#in-development .btn').map((i, a) => [[text(a), $(a).attr('data-topic')]]).get(), [['Partner with Us for Early Access', 'early-access']]);
  assert.equal(text('#develop .lead'), "Every LitLife™ kit began with a programme's need. If your hospital, lab chain or state health mission needs a test that doesn't exist, our scientists can develop and validate it.");
  assert.deepEqual($('#develop .develop-when li').map((i, li) => text(li)).get(), ['A condition common in one community or region', 'A regional mutation no test covers', 'A dried blood spot format no manufacturer offers']);
  assert.deepEqual($('#develop .develop-path h3').map((i, h) => text(h).replace(/^\d+/, '')).get(), ['Brief', 'Feasibility', 'Development', 'Validation', 'Rollout']);
  assert.deepEqual($('#develop .btn-solid').map((i, a) => [[text(a), $(a).attr('href'), $(a).attr('data-topic')]]).get(), [['Propose a Condition', '/contact/?topic=develop', 'develop']]);
  assert.match(text('#develop .develop-act .link'), /^Write to Our R&D Team/);
});

test('what other pages say is not said here: no patents, no cold chain, no equipment list', () => {
  assert.doesNotMatch(text('main'), /patent|cold chain|room temperature|thermal cycler/i);
  const words = $('main').clone().find('script').remove().end().text();
  assert.doesNotMatch(words, /biobank|individual level|\bNCDs?\b/i);
  assert.doesNotMatch(words, /\[|CONFIRM|TBC/);
});

test('the questions are a FAQPage, word for word what the page shows; four, reviewed; the old pages forward here', () => {
  const shown = $('#faq .faq details').map((i, d) => [[text($(d).find('summary')), text($(d).find('p'))]]).get();
  const faq = JSON.parse($('#faq script[type="application/ld+json"]').html());
  assert.deepEqual(faq.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]), shown);
  assert.equal(shown.length, 4);
  assert.ok(shown.some(([q]) => q === 'How quickly are results ready?'));
  const forwards = Object.fromEntries(JSON.parse(readFileSync('src/site/_data/forwards.json', 'utf8')).map((f) => [f.from, f.to]));
  assert.equal(forwards['/solutions/develop-a-test/'], '/solutions/#develop');
  assert.equal(forwards['/solutions/duchenne-muscular-dystrophy/'], '/solutions/#dmd');
});

test('the close: start with the condition; talk to our scientific team', () => {
  assert.equal(text('.closing .btn-solid'), 'Talk to Our Scientific Team');
  assert.ok($('.closing .btn-solid').is('[data-enquire]'));
});

test('β and α stay on the page: titles, addresses and the search files keep the Latin names', () => {
  for (const url of ['/solutions/', '/solutions/thalassaemia/', '/', '/about/']) {
    const $$ = load(url);
    assert.doesNotMatch($$('title').text() + ($$('meta[name=description]').attr('content') ?? ''), /[βα]/, url);
    $$('script[type="application/ld+json"]').each((i, s) => assert.doesNotMatch($$(s).html(), /[βα]Thal/, `${url} schema`));
  }
  assert.doesNotMatch(readFileSync('dist/llms.txt', 'utf8'), /[βα]/);
  assert.deepEqual(Object.values(JSON.parse(readFileSync('src/site/_data/enquire.json', 'utf8')).conditions).filter((c) => /[βα]/.test(c)), []);
});

test('the kits in 3D: the viewer (kept for the box stills, npm run kit-stills) never turns by itself', () => {
  const viewer = readFileSync('src/js/kits/viewer.js', 'utf8');
  assert.equal(load('/')('script[src="/assets/js/site-kits.js"]').length, 0);
  assert.doesNotMatch(viewer, /autoRotate|setInterval/);
  assert.match(viewer, /const reduced = window\.matchMedia\('\(prefers-reduced-motion: reduce\)'\)/);
  assert.match(viewer, /e\.pointerType !== 'mouse' \|\| reduced\.matches/, 'the lean towards the pointer is for a mouse, and not for reduced motion');
  assert.match(viewer, /ArrowLeft/, 'the keyboard turns it');
});

test('the kits in 3D: the print is seen at its own colour and drawn sharp (26 October 2026, the user: the text "is not properly visible")', () => {
  const viewer = readFileSync('src/js/kits/viewer.js', 'utf8');
  const number = (re) => Number(viewer.match(re)[1]);
  const ambient = number(/new AmbientLight\(0xffffff, ([\d.]+)\)/);
  const key = number(/new DirectionalLight\(0xffffff, ([\d.]+)\)/);
  const [lx, ly, lz] = viewer.match(/key\.position\.set\(([-\d.]+), ([-\d.]+), ([-\d.]+)\)/).slice(1).map(Number);
  const yaw = number(/const REST = \{ yaw: ([-\d.]+),/);
  // three.js's Lambert: albedo × (ambient + key × cos) ÷ π. The front face, turned by the resting yaw,
  // shows the paper at its own white (it was 0.75, a grey); the shaded side stays darker, so the box reads.
  const len = Math.hypot(lx, ly, lz);
  const cosFront = Math.max(0, (Math.sin(yaw) * lx + Math.cos(yaw) * lz) / len);
  const cosSide = Math.max(0, (Math.cos(yaw) * lx - Math.sin(yaw) * lz) / len);
  const front = (ambient + key * cosFront) / Math.PI;
  const side = (ambient + key * cosSide) / Math.PI;
  assert.ok(front >= 0.95 && front <= 1.05, `front face at ${front.toFixed(2)} of the print`);
  assert.ok(side >= 0.7 && side < front - 0.1, `shaded side at ${side.toFixed(2)}`);
  // Drawn at more than the screen's pixels, with the sharpest filtering the screen offers.
  assert.match(viewer, /setPixelRatio\(Math\.min\(3, Math\.max\(2,/);
  assert.match(viewer, /anisotropy = renderer\.capabilities\.getMaxAnisotropy\(\)/);
  // The camera is fitted to the stage from the box's corners, so the box fills it at any size.
  assert.match(viewer, /function fit\(\)/);
});

test('the β and α names wherever the page shows a thalassaemia kit by name (P1; SiβThal217 too, the user, 5 November 2026)', () => {
  for (const url of ['/', '/about/', '/solutions/', '/solutions/thalassaemia/', '/solutions/sickle-cell-anaemia/']) {
    const shown = load(url)('main').clone().find('script, img').remove().end().text();
    assert.doesNotMatch(shown, /LitLife™-(BThal|AlphaThal)\b|\bAlphaThal\b|SiBThal217|-BThal\b/, url);
  }
  assert.match(load('/solutions/thalassaemia/')('main').text(), /LitLife™-βThal/);
  assert.match(load('/solutions/thalassaemia/')('main').text(), /LitLife™-αThal/);
  assert.match(load('/solutions/sickle-cell-anaemia/')('main').text(), /LitLife™-SiβThal217/);
});

test('kit-stills fails loudly when it finds no 3D boxes, instead of writing nothing', () => {
  const js = readFileSync('scripts/kit-stills.mjs', 'utf8');
  assert.match(js, /if \(!models\.length \|\| kits\.length !== models\.length\)[\s\S]*?process\.exit\(1\)/);
});
