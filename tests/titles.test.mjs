// Titles in title case (the user, 28 December 2026: "The Founders", "Precision Genetic Diagnostics").
// The rule is src/lib/title-case.mjs, applied to every built page by eleventy.config.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { titleCase } from '../src/lib/title-case.mjs';
import { dialogTitle } from '../src/js/site/enquire.js';
import { load, pages } from './helpers.mjs';

const text = (el) => el.text().replace(/\s+/g, ' ').trim();

test('a title capitalises its main words and keeps its small ones', () => {
  for (const [from, to] of [
    ['The founders', 'The Founders'],
    ['Precision genetic diagnostics. Built in India for the world.', 'Precision Genetic Diagnostics. Built in India for the World.'],
    ['Three accounts from the field', 'Three Accounts from the Field'],
    ['Follow up', 'Follow Up'], // the last word
    ['The standard we design to, letter by letter', 'The Standard We Design To, Letter by Letter'], // the last before a comma
    ['Our work. In the field, in the lab and on stage.', 'Our Work. In the Field, in the Lab and on Stage.'], // a new sentence
  ]) assert.equal(titleCase(from), to);
});

test('names, codes, addresses and entities keep their own letters', () => {
  for (const s of ['LitLife™-SiβThal217', 'αThal', 'admin@lighteninglives.in', 'PCR&nbsp;Test', 'R&amp;D']) assert.equal(titleCase(s), s);
  assert.equal(titleCase('CSIR-CCMB know-how'), 'CSIR-CCMB Know-How');
});

test('both halves of a hyphenated word are capitalised, small words inside it are not', () => {
  assert.equal(titleCase('Eight ready-to-run kits'), 'Eight Ready-to-Run Kits');
  assert.equal(titleCase('Real‑time monitoring'), 'Real‑Time Monitoring'); // a non-breaking hyphen
  assert.equal(titleCase('Hands-on technical training'), 'Hands-On Technical Training'); // its last part
});

// Written out here, not imported, so that a slip in the rule is caught.
const SMALL = new Set('a an and as at but by for from in into nor of on or per than the to via with'.split(' '));
test('every heading, menu item and button on every page is in title case', () => {
  const wrong = [];
  for (const url of pages({ include404: true })) {
    const $ = load(url);
    $('h1, h2, h3, h4, .nav-link, .foot-link, .foot-h, .btn').each((_, el) => {
      $(el).find('svg, script').remove();
      for (const word of text($(el)).match(/[\p{L}\p{N}@.'’™]+/gu) ?? [])
        if (/^[a-z]/.test(word) && !word.includes('@') && !SMALL.has(word.replace(/\.$/, ''))) wrong.push(`${url} "${text($(el))}": ${word}`);
    });
  }
  assert.deepEqual(wrong, []);
});

test('the names of conditions and the titles of cards are in title case too', () => {
  const home = load('/');
  assert.equal(text(home('.rail-name').eq(1)), 'Low Cost per Test');
  assert.equal(text(home('a:has(> .family-code) > span').first()), 'Sickle Cell Anaemia');
  assert.equal(text(load('/solutions/')('.kit-condition').first()), 'Sickle Cell Anaemia');
  assert.equal(text(load('/about/')('#founders-h')), 'The Founders');
});

test('sentences stay sentences: paragraphs and questions are left as written', () => {
  assert.equal(text(load('/')('.next-tile > span').last()), 'Your condition next. We develop and validate a test when a programme needs one.');
  const $ = load('/solutions/');
  const questions = $('summary').toArray().map((el) => text($(el))).filter((q) => q.endsWith('?'));
  assert.ok(questions.includes('Are the kits approved?'), questions.join(' | '));
});

test('the enquiry window is titled by the link that opened it, in title case', () => {
  assert.equal(dialogTitle('Talk to our scientific team', 'Partner with Us'), 'Talk to Our Scientific Team');
  assert.equal(dialogTitle('Talk to us', 'Partner with Us'), 'Partner with Us'); // too little to be a title
});
