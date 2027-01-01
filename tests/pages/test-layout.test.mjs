// The test-page layout (content file 5.4.0; since 25 October 2026 the reviewer's seven parts, 3.1):
// the sickle cell, thalassaemia and SMA pages select layout: test-page.njk and differ only in their
// front matter. Read here from the built pages, with one temporary build to show that a page missing a
// required key stops the build.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import Eleventy from '@11ty/eleventy';
import { load } from '../helpers.mjs';

const PAGES = ['/solutions/sickle-cell-anaemia/', '/solutions/thalassaemia/', '/solutions/spinal-muscular-atrophy/'];
const text = ($, el) => $(el).text().replace(/\s+/g, ' ').trim();
const bands = ($) => $('main > section').map((i, s) => $(s).attr('id') ?? ($(s).hasClass('open') ? 'opening' : $(s).hasClass('closing') ? 'closing' : '?')).get();

test('the seven parts, in order: opening, about the condition, detects, why, laboratory, evidence, questions, close', () => {
  assert.deepEqual(bands(load(PAGES[0])), ['opening', 'about', 'detects', 'read-out', 'why-dna', 'compared', 'laboratory', 'evidence', 'questions', 'closing'],
    'the gel and the comparison are about sickle cell alone, so they moved here from the home page (28 December 2026)');
  assert.deepEqual(bands(load(PAGES[1])), ['opening', 'about', 'detects', 'why-dna', 'laboratory', 'evidence', 'questions', 'closing']);
  assert.deepEqual(bands(load(PAGES[2])), ['opening', 'about', 'detects', 'why-dna', 'laboratory', 'questions', 'closing'], 'SMA: no evidence band until its validation is confirmed');
});

const texts = ($, selector) => $(selector).map((i, el) => text($, el)).get();
const links = ($, selector) => $(selector).map((i, a) => [[text($, a), $(a).attr('href')]]).get();

test('Sickle cell, the read-out: the gel as the poster draws it, and the way to the method', () => {
  const $ = load(PAGES[0]);
  // The poster's gel (25 October 2026): its lanes and bands, the control empty.
  assert.deepEqual(texts($, '#read-out .lane-name'), ['Marker', 'Patient', 'Unaffected', 'Carrier', 'Control']);
  assert.deepEqual($('#read-out .lane').map((i, l) => $(l).find('.lane-band').length).get(), [12, 2, 2, 3, 0]);
  assert.ok($('#read-out [role=img]').attr('aria-label').length > 60);
  // Flat since 26 October 2026 (the user: the 3D gel "does not serve the purpose"; "remove Run
  // again"): no stage, no WebGL bundle, no replay. The references are marked as such, the empty
  // control says why, and the key under the gel says which band means what and lights that lane.
  assert.equal($('#read-out [data-gel-stage], #read-out canvas, #read-out [data-gel-run]').length, 0);
  assert.doesNotMatch(text($, '#read-out'), /Run again/);
  assert.deepEqual($('#read-out .lane').map((i, l) => l.attribs.class).get(), ['lane lane-marker', 'lane', 'lane', 'lane', 'lane lane-control']);
  assert.equal(text($, '#read-out .lane-control .lane-note'), 'No DNA');
  assert.deepEqual(texts($, '#read-out .gel-key-text strong'), ['Patient', 'Unaffected', 'Carrier']);
  assert.deepEqual(texts($, '#read-out .gel-key-text > span'), ['Bottom band', 'Middle band', 'Middle and bottom']);
  assert.deepEqual($('#read-out [data-gel-lane]').map((i, b) => [[b.attribs['data-gel-lane'], b.attribs['aria-pressed']]]).get(), [['1', 'false'], ['2', 'false'], ['3', 'false']]);
  assert.doesNotMatch(readFileSync('src/js/site/main.js', 'utf8'), /site-gel/);
  assert.match(readFileSync('src/js/site/main.js', 'utf8'), /ll:gel-ran/);
  assert.equal($('#read-out .ticks').length, 0, 'the page says each of the four elsewhere');
  assert.deepEqual(links($, '#read-out a.link'), [['How the test works', '/technology/']]);
});

test('Sickle cell, compared: the poster\'s ten rows, ours by its own name, short labels on a phone', () => {
  const $ = load(PAGES[0]);
  assert.equal(text($, '#compared h2'), 'Compared. One Test Where There Were Two.');
  assert.equal(text($, '#compared .lead'), 'Stop choosing between cheap, inaccurate screening and costly, complex confirmation. LitLife™-SCA replaces both in a single step.');
  assert.deepEqual(texts($, '#compared tbody th'), ['Sample', 'Collection', 'Storage and Transport', 'Pre-Processing', 'Throughput', 'A Second Test to Confirm', 'Adults', 'Newborns', 'Specificity', 'Sensitivity']);
  assert.deepEqual(texts($, '#compared thead th'), ['Existing Screening Tests', 'Existing Confirmatory Tests', 'LitLife™-SCA']);
  assert.equal($('#compared td.is-ours').length, 10);
  assert.deepEqual([...new Set($('#compared td').map((i, td) => td.attribs['data-label']).get())], ['Screening', 'Confirmation', 'LitLife™-SCA']);
});

test('Sickle cell carries what is true of it alone: read and report, the controls, the 100% and the CSIR-CCMB know-how', () => {
  const $ = load(PAGES[0]);
  assert.equal(text($, '#read-out h2'), 'Read and Report. Patient, Carrier or Unaffected, in One Run.');
  assert.equal(text($, '#read-out .lead'), 'Bands on an agarose gel read as patient, carrier or unaffected, and the result is reported the same day.');
  // In view since 29 December 2026: they filled half an empty column when they were behind a click.
  assert.deepEqual(texts($, '#read-out .method-controls li b'), ['Marker', 'Normal and carrier', 'No-template control (NTC)']);
  assert.deepEqual(texts($, '.page-proof .cred-text'), ['ICMR Approved', '100% Sensitivity and Specificity', 'Built on CSIR-CCMB Know-How']);
  assert.match(text($, '#evidence'), /validated with 100% sensitivity and specificity/);
  assert.match(text($, '#evidence'), /Built on CSIR-CCMB Know-How/);
  assert.equal(text($, '#evidence h2'), 'The Evidence Behind It.');
  for (const url of PAGES.slice(1)) assert.doesNotMatch(load(url)('main').text(), /know-how|100%/i, url);
});

test('the opening: a heading in two weights, no label, the proof with icons', () => {
  for (const url of PAGES) {
    const $ = load(url);
    assert.equal($('h1 .h-mark').length, 1, url);
    assert.equal($('.open .kicker').length, 0, url);
    // Each proof is a credential led by its mark (a seal, the countries' flags, or its own icon).
    assert.equal($('.open .page-proof li .cred-mark').length, url === PAGES[1] ? 0 : 3, url);
  }
  assert.equal(text(load(PAGES[0]), 'h1'), 'Sickle Cell Anaemia, Screened and Confirmed in One Test.');
});

test('hide the explanation, never the proof: the condition opens on a click; the rest, what is in the kit included, is in view', () => {
  for (const url of PAGES) {
    const $ = load(url);
    const about = $('#about details.about-condition');
    assert.equal(about.length, 1, url);
    assert.ok(!about.is('[open]'), url);
    assert.equal(text($, about.find('summary')), 'About the Condition', url);
    assert.ok(about.find('p').length >= 1, url);
    assert.ok($('#detects :is(.spec > li, .kit-card)').length >= 2, url);
    assert.equal($('#detects .who li').length, 4, url);
  }
  assert.equal(load(PAGES[0])('#laboratory .kit-contents[data-paper=white] li').length, 4);
  assert.equal(load(PAGES[2])('#laboratory .kit-contents[data-paper=white] .kit h4').length, 2);
  // What opens says so one way everywhere (blocks.css, .opens).
  for (const url of PAGES) assert.equal(load(url)('main details:not(.opens, .faq details)').length, 0, url);
});

test('each page takes the papers of its disorder: apricot and cream for blood, teal and mint for muscle; no two bands alike run on', () => {
  const papers = (url) => load(url)('main > section').map((i, s) => s.attribs['data-paper']).get();
  for (const url of PAGES) {
    const own = papers(url);
    assert.equal(own.at(-1), 'butter', `${url}: the close`);
    // The opening and "About the condition" are one band; after them every seam is a change of colour.
    assert.equal(own[0], own[1], url);
    for (let i = 2; i < own.length; i += 1) assert.notEqual(own[i], own[i - 1], `${url} band ${i}: ${own.join(' ')}`);
  }
  assert.ok(!papers(PAGES[0]).concat(papers(PAGES[1])).some((d) => ['teal', 'mint'].includes(d)));
  assert.ok(!papers(PAGES[2]).some((d) => ['apricot', 'sky', 'cream'].includes(d)));
});

test('a row, a question or a line that is only a bracket is left out; a trailing bracket is stripped', () => {
  for (const url of PAGES) {
    const $ = load(url);
    const words = $('main').clone().find('script').remove().end().text();
    assert.doesNotMatch(words, /\[|\]|CONFIRM|TBC|PLACEHOLDER/, url);
  }
  assert.equal(load(PAGES[0])('#questions .faq details').length, 1, 'SCA: the question about the national mission waits');
  assert.equal(load(PAGES[1])('#questions .faq details').length, 1, 'Thalassaemia: two questions wait');
  // One question left: it stands open, under a heading that says there is one.
  for (const url of PAGES) {
    assert.equal(text(load(url), '#questions h2'), 'A Question We Are Asked.', url);
    assert.ok(load(url)('#questions .faq details').is('[open]'), url);
  }
  const sma = load(PAGES[2]);
  assert.equal(sma('#detects .spec li').length, 2, 'SMA: the families row waits');
  assert.equal(sma('#evidence').length, 0, 'SMA: nothing to show until validation is confirmed');
});

// 28 December 2026: each fact on one page. The patents, the method and the equipment are Technology's; a
// test's page links there. Only the comparison on Sickle cell still speaks of the cold chain.
test('no test page repeats the patents, the equipment or the cold chain', () => {
  for (const url of PAGES) {
    const main = load(url)('main').clone();
    main.find('script, #compared').remove();
    assert.doesNotMatch(main.text(), /patent|cold chain|room temperature|thermal cycler/i, url);
    assert.equal(load(url)('#laboratory a.link[href="/technology/#laboratory"]').length, 1, url);
  }
  assert.doesNotMatch(load(PAGES[0])('main').text(), /Chhattisgarh/, 'the states are on Our work');
});

test('the conditions a test also reads have their anchors, as Solutions links to them', () => {
  const sca = load(PAGES[0]);
  assert.equal(sca('#sickle-beta .kit-condition').text(), 'Sickle-Beta Thalassaemia');
  assert.equal(sca('#hbd .kit-name').text(), 'LitLife™-HbD');
  const thal = load(PAGES[1]);
  for (const id of ['beta', 'alpha', 'hbe']) assert.equal(thal(`#${id}`).length, 1, id);
});

test('each kit once, with its box, on white sheets as Solutions has them, and its product sheet to ask for (29 December 2026)', () => {
  const kits = { [PAGES[0]]: ['sca', 'sibthal217', 'hbd'], [PAGES[1]]: ['bthal', 'alphathal', 'hbe'], [PAGES[2]]: ['sma'] };
  for (const url of PAGES) {
    const $ = load(url);
    const boxes = $('main img[src*="/box-"]').map((i, im) => $(im).attr('src').match(/box-lineup-([a-z0-9]+)-/)[1]).get();
    assert.deepEqual(boxes, kits[url], url);
    assert.equal($('#detects .kitset[data-paper=white]').length, url === PAGES[0] ? 2 : 1, url);
    assert.equal($('#detects a[data-topic=product-sheet]').length, kits[url].length, url);
    assert.notEqual($('#detects').attr('data-paper'), 'white', `${url}: a white sheet shows on a coloured one`);
  }
});

test('the family and Develop a test, beside the questions; the close asks for the test through the enquiry form', () => {
  for (const url of PAGES) {
    const $ = load(url);
    const links = $('#questions .family-links a').map((i, a) => $(a).attr('href')).get();
    assert.equal(links.at(-1), '/solutions/#develop', url);
    // The form opens with the page's condition ticked (26 October 2026); Contact, with it, without script.
    assert.match($('.closing .btn-solid').attr('href'), /^\/contact\/\?condition=[a-z-]+$/, url);
    assert.ok($('.closing .btn-solid').is('[data-enquire][data-condition]'), url);
    assert.equal($('.closing .btn-line').attr('href'), '/partner-with-us/', url);
  }
  assert.deepEqual(load(PAGES[2])('#questions .family-links a').map((i, a) => load(PAGES[2])(a).attr('href')).get(), ['/solutions/#dmd', '/solutions/#lgmd', '/solutions/#develop']);
});

test('no map on a test page (one map, on the home page) and no town named', () => {
  for (const url of PAGES) {
    const $ = load(url);
    assert.equal($('.map-band').length, 0, url);
    assert.doesNotMatch($('main').text(), /Nandurbar|Jamshedpur|Gudalur|Udaipur|Bhopal|Bilaspur|Nagpur|Dhule|Valsad|Chandrapur|Mumbai|Kothagudem|Mysore/, url);
  }
});

test('a page missing a required key stops the build, naming the page and the key', async () => {
  const body = readFileSync('src/site/solutions/sickle-cell-anaemia.njk', 'utf8');
  for (const key of ['condition', 'detects', 'lab', 'evidence']) {
    const without = body.replace(new RegExp(`\\n${key}:\\n`), `\nnot${key}:\n`);
    const d = mkdtempSync(path.join(tmpdir(), 'll-test-layout-'));
    let message = null;
    try {
      const input = path.join(d, 'site');
      cpSync('src/site/_includes', path.join(input, '_includes'), { recursive: true });
      cpSync('src/site/_data', path.join(input, '_data'), { recursive: true });
      cpSync('src/js/map', path.join(d, 'js', 'map'), { recursive: true });
      writeFileSync(path.join(input, 'missing.njk'), without);
      await new Eleventy(input, path.join(d, 'out'), { configPath: 'eleventy.config.mjs', quietMode: true, source: 'cli' }).toJSON();
    } catch (e) {
      process.exitCode = 0;
      message = String(e.originalError?.originalError?.message ?? e.originalError?.message ?? e.message) + String(e.message);
    } finally {
      rmSync(d, { recursive: true, force: true });
    }
    assert.ok(message, `${key}: the build stops`);
    assert.match(message, new RegExp(`missing\\.njk.*${key}|${key}.*missing\\.njk`, 's'), key);
  }
});

test('the header never shows its grey grain without its colour as a page starts to move (every page, 29 December 2026)', () => {
  const layout = readFileSync('src/site/_includes/layout.njk', 'utf8');
  assert.match(layout, /head\.style\.transition = 'none'; head\.classList\.add\('is-stuck'\); void head\.offsetWidth; head\.style\.transition = '';/);
});
