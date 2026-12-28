// About us (content file 5.8; no opening and no patents since 28 December 2026, the user): the founders
// first, two blocks each with its own portrait; the team, finance and operations first; the patron and
// the advisory board; the mission; the company at a glance; the close. Bios open in a side panel (a
// native popover); a card without one does not open. Every person keeps their slug as an anchor, which
// the old team addresses forward to. No Mr., Mrs. or Ms. before a name (Dr. and Prof. stay).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { load, pages } from '../helpers.mjs';

const $ = load('/about/');
const text = (el) => $(el).text().replace(/\s+/g, ' ').trim();
const texts = (selector) => $(selector).map((i, el) => text(el)).get();
const TEAM = JSON.parse(readFileSync('src/site/_data/team.json', 'utf8'));

test('no opening: the founders come first, the page\'s heading is kept for screen readers, and no patents are mentioned', () => {
  assert.equal($('title').text(), 'Genetic Diagnostics Company in Hyderabad | Lightening Lives');
  assert.equal($('.page-open').length, 0);
  assert.equal($('h1').length, 1);
  assert.ok($('h1').is('.sr-only'));
  assert.equal(text('h1'), 'The People Behind Lightening Lives.');
  assert.ok($('main > section').first().is('#founders'));
  assert.doesNotMatch($('main').clone().find('script').remove().end().text(), /patent/i);
});

test('the sections, in order', () => {
  assert.deepEqual($('main > section[id]').map((i, s) => $(s).attr('id')).get(), ['founders', 'team', 'advisers', 'mission', 'facts']);
  assert.equal($('main > section.closing').length, 1);
});

test('the founders: two blocks, each with its own portrait, record, line and story', () => {
  assert.equal(text('#founders h2'), 'The Founders');
  const [ff, co] = TEAM.founders;
  const blocks = $('#founders .founder');
  assert.deepEqual(blocks.map((i, b) => $(b).attr('id')).get(), [ff.slug, co.slug]);
  const srcs = blocks.map((i, b) => $(b).find('img.founder-photo').attr('src')).get();
  assert.equal(srcs.length, 2);
  assert.notEqual(srcs[0], srcs[1], 'each founder has a portrait of their own');
  assert.deepEqual(blocks.map((i, b) => $(b).find('img.founder-photo').attr('alt')).get(), ['Dr. Giriraj Ratan Chandak', 'Nidhi Chandak']);
  // The degrees beside the name, as in the bio (polish, 5 November 2026); the role on its own line.
  assert.deepEqual(texts('#founders .founder-name'), ['Dr. Giriraj Ratan Chandak MD, PhD, DNB', 'Nidhi Chandak']);
  assert.equal(text(`#${ff.slug} .founder-cred`), 'MD, PhD, DNB');
  assert.deepEqual(texts('#founders .founder-role'), ['Founder and CEO', 'Co-Founder']);
  const record = $(`#${ff.slug} .founder-record li`);
  assert.equal(record.length, 4);
  assert.equal($(record[0]).find('img').attr('src'), '/assets/logo/partners/logo-ccmb.webp', 'CSIR-CCMB by its logo');
  assert.equal($(record[0]).find('img').attr('alt'), '', 'the line beside it names CCMB');
  assert.equal(text(record[0]), 'Former Chief Scientist and Mission DirectorCSIR-Sickle Cell Anaemia Mission, CSIR-CCMB, Hyderabad');
  assert.equal(text(record[1]), 'Former DirectorFounding Faculty, BRICK-CDFD, Hyderabad');
  assert.equal(text(record[2]), 'Sir J.C. Bose National FellowANRF, Government of India');
  assert.match(text(record[3]), /Indian National Science Academy, Indian Academy of Sciences, National Academy of Sciences, India, and National Academy of Medical Sciences; and The World Academy of Sciences/);
  assert.equal(text(`#${ff.slug} .founder-line`), 'Twenty-five years of research, innovation and laboratory work on inherited genetic disorders, now reaching the market and communities, with impact on the ground.');
  assert.equal(text(`#${co.slug} .founder-line`), 'Drives the social enterprise vision, institutional partnerships and community-first ethos, so laboratory innovation becomes equitable care on the ground.');
  // Equal rank: the same kind of button for both, each naming its person for a screen reader.
  assert.deepEqual(blocks.map((i, b) => { const btn = $(b).find('[popovertarget]'); return [[text(btn), btn.attr('popovertarget'), btn.attr('aria-label'), btn.is('.btn-line')]]; }).get(),
    [['His Story', `bio-${ff.slug}`, `His story: ${ff.name}`, true], ['Her Story', `bio-${co.slug}`, `Her story: ${co.name}`, true]]);
  assert.equal($('#founders .founders').length, 1);
  assert.match(text(`#bio-${ff.slug} .bio-body > p:not(.bio-role)`), /^With over twenty-five years of research into the genetic and nutritional basis/);
  for (const p of [ff, co]) assert.equal($(`#bio-${p.slug}[popover][role=dialog]`).length, 1, p.slug);
});

test('Vivek Sharma is not on the site, and Abhishek Chandak leads the team (the user, 28 December 2026)', () => {
  for (const url of pages()) assert.doesNotMatch(load(url).html(), /vivek/i, url);
  assert.equal($('#leadership').length, 0);
  assert.equal(text($('#team .tcard-name').first()), 'Abhishek Chandak');
  assert.equal(text($('#team .tcard-role').first()), 'Head, Finance and Operations');
});

test('the team: one grid of six lighter cards, no categories, no dark scrim', () => {
  assert.equal(text('#team h2'), 'Our Team. The People Behind Lightening Lives.');
  assert.equal($('#team .lead').length, 0);
  // No group headings (the user, 5 November 2026: "no category needed in team").
  assert.equal($('#team .tgroup, #team .tgroup-h').length + $('#team h3').not('.bio-name').length, 0);
  assert.equal($('#team .tgrid').length, 1);
  assert.deepEqual($('#team .tcard').map((i, c) => $(c).attr('id')).get(), ['abhishek-chandak', 'manisha-arumalla', 'punyasri-pskdb', 'jyothi-vislavath', 'mehraj-begum', 'pruthvi-bellamkonda']);
  // The bios in full, as the company's own site gives them (the user, 28 December 2026).
  for (const [slug, end] of [['abhishek-chandak', 'SenecaGlobal IT Services.'], ['manisha-arumalla', 'skilled programmes for training.'], ['punyasri-pskdb', 'reliable and efficient.'], ['jyothi-vislavath', 'key professional strengths.'], ['mehraj-begum', 'operational efficiency.'], ['pruthvi-bellamkonda', 'efficiently and harmoniously.']])
    assert.ok(text(`#bio-${slug} .bio-body`).endsWith(end), slug);
  $('#team .tcard').each((i, c) => {
    assert.equal($(c).find(`button.tcard-face[popovertarget="bio-${$(c).attr('id')}"]`).length, 1);
    assert.equal($(c).find('img').attr('alt'), text($(c).find('.tcard-name')));
  });
  const css = readFileSync('src/css/site.css', 'utf8');
  assert.doesNotMatch(css, /\.tcard-face::after/, 'no gradient over the photographs');
  // As many columns as people, so the row is always complete (the user, 5 November 2026).
  assert.equal($('#team .tgrid').attr('style'), `--n: ${TEAM.team.length}`);
  assert.match(css, /\.tgrid\.is-team \{ grid-template-columns: repeat\(var\(--n, 5\), minmax\(0, 1fr\)\); gap: 1rem; \}/);
});

test('patron and advisers: what each brings, on the card', () => {
  assert.equal(text('#advisers h2'), 'Patron and Scientific Advisory Board. Guided by Leaders in Medicine, Genetics and Public Health.');
  assert.deepEqual(texts('#advisers .tcard-name'), ['Dr. D. Nageshwar Reddy', 'Prof. Kalyanaraman Kumaran', 'Prof. G.V. Krishnaveni']);
  assert.deepEqual(texts('#advisers .tcard-role'), ['Patron', 'Advisory Board', 'Advisory Board']);
  assert.match(text('#d-nageshwar-reddy .tcard-line'), /^Founder and Chairman, AIG Hospitals, and Padma Vibhushan recipient/);
  assert.equal($('#advisers button').length, 0);
});

test('the mission: three items; the facts; the close', () => {
  assert.equal(text('#mission h2'), 'Precision Genetic Healthcare That Crosses Every Barrier.');
  assert.deepEqual(texts('#mission .pillar h3'), ['From Elite Laboratories to the Last Mile', 'Beyond Screening: Complete Care', 'Genetics, Early Nutrition and Epigenetics']);
  assert.equal($('#facts .facts-grid > div').length, 8);
  assert.equal(text('.closing h2'), 'Work with Us. Most of Our Impact Begins as a Collaboration.');
  assert.equal($('.closing .btn-solid').attr('href'), '/partner-with-us/');
  assert.deepEqual([text('.closing .btn-line'), $('.closing .btn-line').attr('href')], ['Contact Our Team', '/contact/']);
});

test('every person keeps an anchor, and the old team addresses still land', () => {
  const to = Object.fromEntries(JSON.parse(readFileSync('src/site/_data/forwards.json', 'utf8')).map((f) => [f.from, f.to]));
  assert.equal(to['/about/team/'], '/about/#team');
  for (const slug of ['giriraj-ratan-chandak', 'nidhi-chandak', 'abhishek-chandak', 'manisha-arumalla', 'punyasri-pskdb', 'mehraj-begum', 'pruthvi-bellamkonda', 'jyothi-vislavath', 'd-nageshwar-reddy', 'kalyanaraman-kumaran', 'gv-krishnaveni']) {
    assert.equal($(`[id="${slug}"]`).length, 1, slug);
  }
  assert.doesNotMatch($('main').text(), /\[|CONFIRM|TBC/);
});

test('no Mr., Mrs. or Ms. before a name, in any page\'s words or pictures', () => {
  const SAL = /\b(Mr|Mrs|Ms)\.? [A-Z]/;
  for (const url of pages()) {
    const page = load(url);
    assert.doesNotMatch(page('body').clone().find('script').remove().end().text(), SAL, url);
    page('img[alt]').each((i, img) => assert.doesNotMatch(img.attribs.alt, SAL, url));
  }
  assert.doesNotMatch(readFileSync('src/site/_data/forwards.json', 'utf8'), SAL);
});
