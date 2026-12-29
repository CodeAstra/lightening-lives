// Technology (content file 5.2): for clinicians and laboratory heads. The opening, the five-step method,
// what a laboratory needs, the approvals, the technical dossier, and the close asking for a lab demo.
// What is true of the sickle cell test alone (the read-out, the comparison, 100% sensitivity and
// specificity, the CSIR-CCMB know-how) is on its own page since 28 December 2026 (the user).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { load } from '../helpers.mjs';

const $ = load('/technology/');
const text = (el) => $(el).text().replace(/\s+/g, ' ').trim();
const texts = (selector) => $(selector).map((i, el) => text(el)).get();

test('the page: title, kicker, the client\'s heading and lead, three credentials, one ask', () => {
  assert.equal($('title').text(), 'Dried Blood Spot PCR, No DNA Extraction | Lightening Lives');
  // The client review's opening label (U2, 5 November 2026); since 12 December 2026 the opening is the
  // film's (the client: the film moves here from the home page), its words still the page's own.
  assert.deepEqual($('.hero .kicker').map((i, e) => $(e).text().trim()).get(), ['Indigenous Molecular Diagnosis Platform']);
  assert.equal(text('h1'), "Without the Molecular Laboratory's Burden.");
  assert.equal(text('h1 .h-mark'), "Laboratory's Burden.");
  assert.equal(text('.hero .hero-lead'), 'LitLife™ reads disease-causing mutations directly from a dried blood spot. No DNA extraction. No cold chain. Built for hospitals, diagnostic lab networks and public health programmes.');
  assert.deepEqual(texts('.hero .hero-note .cred-text'), ['ICMR Approved', 'Patents Granted in India and Japan', 'CDSCO Approvals in Progress']);
  assert.equal($('.hero .hero-note a').length, 0, 'statements, not links');
  const acts = $('.hero .hero-actions a').map((i, a) => [[text(a), $(a).attr('data-topic'), $(a).is('.btn-solid')]]).get();
  assert.deepEqual(acts, [['Book a Lab Demo', 'demo', true]]);
});

// 12 December 2026 (spec 2026-12-12-client-photos-hero, "Technology hero"): the film opens this page,
// beside its own words; it comes to rest on the map, whose pins, card and key point to the home
// page's map, since this page has none. No partners' row here.
test('the opening is the film: the page\'s own words beside it, the pins, and the still without script', () => {
  assert.equal($('section.hero[data-film]').length, 1);
  assert.equal($('.hero h1').text().replace(/\s+/g, ' ').trim(), "Without the Molecular Laboratory's Burden.");
  assert.equal($('.hero .film-poster').attr('src'), '/assets/img/site-drop.webp');
  assert.equal($('.hero [data-place]').length, $('.hero [data-places] li').length);
  assert.ok($('.hero [data-place]').length >= 5);
  assert.equal($('.hero [data-place-link]').attr('href'), '/#map');
  assert.equal($('.hero-key a').length, 0, 'a statement; a state picked on the map has the link');
  assert.equal($('.hero [data-logos]').length, 0);
  assert.equal($('.open').length, 0);
  assert.match($.html(), /film-can/);
});

test('the film does not cost the page its close', () => {
  assert.match($('main > section').last().text(), /Book a Lab Demo/);
});

test('the sections, in the reviewer\'s order', () => {
  assert.deepEqual($('main > section[id]').map((i, s) => $(s).attr('id')).get(), ['method', 'laboratory', 'approvals', 'documents']);
  assert.equal($('main > section.closing').length, 1);
  assert.deepEqual(texts('main > section[id] h2'), [
    'The Five-Step Method. Nothing Hidden.',
    'If You Run PCR Today, You Can Run LitLife™.',
    'Approved. Patented. Published.',
    'The Technical Dossier. On Request.',
  ]);
});

test('the method: five steps in a row, a drawing to each, all of one family', () => {
  assert.equal(text('#method .lead'), 'Textbook PCR and agarose gel electrophoresis. Our patented innovation lets them work directly on a raw dried blood spot, with no DNA extraction.');
  assert.deepEqual(texts('#method .method-steps h3').map((t) => t.replace(/^Step \d+: /, '')), ['Spot', 'Punch', 'Mix', 'Amplify', 'Separate']);
  // 29 December 2026: drawings in the slides' own materials (scripts/paper/drawings.mjs), in place of the poster's panels, which were
  // cartoon, cut-out and photograph by turns.
  assert.deepEqual($('#method img').map((i, img) => $(img).attr('src')).get(), ['spot', 'punch', 'mix', 'amplify', 'separate'].map((d) => `/assets/paper/drawing-${d}-640.webp`));
  // Set moving once for a reader who welcomes it (tests/steps.test.mjs); the pictures are the page either way.
  assert.equal($('#method .method-steps[data-steps] > li > img').length, 5);
  $('#method img').each((i, img) => { assert.equal($(img).attr('alt'), '', 'the name and the sentence say what it shows'); for (const w of [640, 1200]) assert.ok(existsSync(`dist${$(img).attr('src').replace('640', w)}`)); });
});

test('nothing here is about the sickle cell test alone (the user, 28 December 2026)', () => {
  assert.equal($('[data-gel], .method-read, .method-controls, .compare-table').length, 0);
  const words = `${$('main').clone().find('script').remove().end().text()} ${$('meta[name=description]').attr('content')}`;
  assert.doesNotMatch(words, /Read and report|second confirmatory|CSIR-CCMB|know-how|100%|sensitivity|One test where/i);
});

test('the laboratory: eight rows in the client\'s names; the dossier answers two; no app is claimed', () => {
  assert.equal(text('#laboratory .lead'), 'Built for everyday diagnostic labs and hospitals, not only genetics institutes. Use the equipment you already own.');
  assert.deepEqual(texts('#laboratory .lab-needs dt'), ['Equipment Needed', 'DNA Extraction', 'Sample Logistics', 'Throughput', 'Time to Result', 'Storage and Shelf Life', 'Staff and Training', 'Monitoring']);
  // The answer first and large, then the rest of it (29 December 2026).
  assert.deepEqual(texts('#laboratory .lab-needs dd b'), ['No proprietary system.', 'None.', 'Zero cold chain.', 'High.', 'Same-day turnaround.', 'Long-term stability', 'Any technician who has run basic PCR.', 'Every card is barcoded,']);
  assert.equal(text('#laboratory .lab-needs > div:first-child dd'), 'No proprietary system. A thermal cycler, a gel electrophoresis tank and a card punch.');
  assert.deepEqual($('#laboratory .is-dossier dd a').map((i, a) => $(a).attr('href')).get(), ['#documents', '#documents']);
  assert.doesNotMatch(text('main'), /mobile app/i, 'P2: "We do not have it now"');
});

test('the evidence and the dossier: one ask for the dossier; the close asks for a lab demo', () => {
  assert.equal(text('#approvals .lead'), 'The clinical and regulatory evidence that hospital purchase committees, NABL-accredited labs and government technical bodies ask for.');
  assert.deepEqual(texts('#approvals h3'), ['ICMR Approved', 'CDSCO Approvals in Progress', 'Patents Granted in India and Japan', 'A Globally Published Patent']);
  assert.equal(text('#approvals li:first-child p'), 'LitLife™-SCA, our sickle cell test, is approved by the Indian Council of Medical Research.');
  assert.equal(text('#approvals li:nth-child(2) p'), 'CDSCO approvals are in progress for all the kits.');
  assert.equal($('#patents .flags svg').length, 2, 'the flags of India and Japan');
  assert.equal($('#patents').length, 1, 'the old anchor stays');
  assert.equal($('#documents .doc-list li').length, 3);
  assert.equal((text('#documents').match(/on request/gi) ?? []).length, 1, 'said once, in the title');
  assert.deepEqual($('#documents .btn').map((i, a) => [[text(a), $(a).attr('data-topic')]]).get(), [['Request the Technical Dossier', 'dossier']]);
  assert.equal($('.closing .btn-solid').attr('data-topic'), 'demo');
  assert.equal(text('.closing .btn-solid'), 'Book a Lab Demo');
  assert.doesNotMatch($('main').clone().find('script').remove().end().text(), /\[|CONFIRM|TBC/);
});

test('the enquiry form knows the lab demo as a topic', () => {
  const enquire = JSON.parse(readFileSync('src/site/_data/enquire.json', 'utf8'));
  assert.equal(enquire.topics.demo, 'A laboratory demonstration');
});
