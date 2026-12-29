// Partners (since 28 December 2026 a simple page, the user: "focus on the logo"): a heading on an apricot
// sheet and, on the white one under it, one wall of the thirteen logos, then the close. The ways to partner are on /partner-with-us/; an old link to
// one of them (/partners/#programmes) is handed on there.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { load } from '../helpers.mjs';

const $ = load('/partners/');
const text = (el) => $(el).text().replace(/\s+/g, ' ').trim();
const PARTNERS = JSON.parse(readFileSync('src/site/_data/partners.json', 'utf8'));

test('the page: title, description and a heading, with no lead and no groups', () => {
  assert.equal($('title').text(), 'Our Genetic Screening Partners in India | Lightening Lives');
  assert.equal($('meta[name=description]').attr('content'), 'CSIR-CCMB, Tata Trusts, Tata Steel Foundation and patient groups across India: the institutions, foundations and NGOs Lightening Lives works with.');
  assert.equal(text('h1'), 'Our Partners');
  // Three sheets, one directly after another, so that each is torn over the next.
  const sheets = $('main > [data-paper]');
  assert.deepEqual(sheets.map((i, s) => $(s).attr('data-paper')).get(), ['apricot', 'white', 'butter']);
  assert.ok($(sheets[1]).is('#partners.sheet') && $(sheets[0]).next().is('#partners') && $(sheets[1]).next().is('.closing.sheet'));
  assert.deepEqual($('.open-words').children().map((i, el) => el.tagName).get(), ['h1'], 'a heading and nothing else');
  assert.equal($('#partners p, #partners h2, #partners h3, #partners a, #partners button').length, 0, 'the logos and nothing else');
});

test('one wall of logos: all thirteen in order, each named by its alt and sized by its own shape', () => {
  const published = PARTNERS.logos.filter((l) => l.published);
  assert.equal(published.length, 13);
  const imgs = $('#partners .logo-wall li > img');
  assert.deepEqual(imgs.map((i, img) => img.attribs.src).get(), published.map((l) => `/assets/logo/partners/${l.file}`));
  assert.deepEqual(imgs.map((i, img) => img.attribs.alt).get(), published.map((l) => l.name));
  imgs.each((i, img) => {
    const l = published[i];
    assert.deepEqual([Number(img.attribs.width), Number(img.attribs.height)], [l.width, l.height], l.name);
    assert.ok(img.attribs.style.startsWith(`--ratio: ${Math.round((l.width / l.height) * 1000) / 1000}`), l.name);
    // A picture file is never drawn larger than it is; a vector may be.
    assert.equal(img.attribs.style.includes(`--tall: ${l.height}px`), !l.file.endsWith('.svg'), l.name);
  });
  // Nothing moves (the cycling row went the same day).
  assert.doesNotMatch(readFileSync('src/js/site/motion.js', 'utf8'), /cycleLogos/);
});

test('old links to the ways to partner are handed on to Partner With Us', () => {
  const script = $('script:not([src]):not([type])').filter((i, s) => /partner-with-us/.test($(s).text())).text();
  assert.match(script, /laboratories\|programmes\|funders\|how-it-starts\|start/);
  assert.match(script, /location\.replace\('\/partner-with-us\/' \+ location\.hash\)/);
});

test('the close: join them', () => {
  assert.equal(text('.closing h2'), 'Join Them. Partner with Us.');
  assert.equal($('.closing .btn-solid').attr('href'), '/partner-with-us/');
  assert.equal($('.closing .btn-line').attr('href'), '/our-work/');
});

test('nothing unconfirmed renders', () => {
  assert.doesNotMatch($('main').clone().find('script').remove().end().text(), /\[|CONFIRM|TBC/);
});
