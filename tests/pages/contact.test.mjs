// Contact (content file 5.9; three sections since 25 October 2026, the reviewer's site map, 3.1): the
// enquiry form, direct contact and the addresses, the notice for individuals. Since 1 January 2027 the
// form is our own, with the user's four fields, and Web3Forms emails what is sent (src/site/_data/enquire.json;
// Fillout's until then): set in this page, and opened in a dialog from every other page's "Partner with us"
// (enquire.njk, src/js/site/enquire.js), which also sends what the button knew.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { titleCase } from '../../src/lib/title-case.mjs';
import { readFileSync } from 'node:fs';
import { load, pages } from '../helpers.mjs';
import { paramsFor, paramsFromSearch, payload, problems, send } from '../../src/js/site/enquire.js';

let cached;
const $ = (...args) => (cached ??= load('/contact/'))(...args);
const text = (el) => $(el).text().replace(/\s+/g, ' ').trim();
const SITE = JSON.parse(readFileSync('src/site/_data/site.json', 'utf8'));
const ENQUIRE = JSON.parse(readFileSync('src/site/_data/enquire.json', 'utf8'));
const LABELS = { who: ENQUIRE.who, condition: ENQUIRE.conditions, topic: ENQUIRE.topics };

test('the page: title, a two-tone heading, no label, no closing band asking for contact again', () => {
  assert.equal($('title').text(), 'Contact Our Genetic Testing Team | Lightening Lives');
  assert.equal(text('h1'), 'Talk to Us. Tell Us Who You Are and What You Need.');
  assert.equal($('.open .kicker').length, 0);
  assert.equal($('.closing').length, 0);
  assert.deepEqual($('main .contact-split > section[id]').map((i, s) => $(s).attr('id')).get(), ['enquiry', 'direct']);
  assert.match($('main').text(), /We work with institutions and don't test individuals/);
});

test('the form: four fields of our own, sent by Web3Forms, in the page and in the dialog of every other', () => {
  for (const [url, host] of [['/contact/', '#enquiry [data-enquire-inline]'], ['/', 'dialog[data-enquire-dialog]'], ['/solutions/sickle-cell-anaemia/', 'dialog[data-enquire-dialog]']]) {
    const page = load(url); const form = page(`${host} form`);
    assert.equal(page('form').length, 1, url);
    assert.deepEqual(JSON.parse(page(host).attr('data-labels')), LABELS, url);
    // It posts by itself, so it works without script too; with it, enquire.js sends it and stays on the page.
    assert.deepEqual([form.attr('method'), form.attr('action')], ['post', 'https://api.web3forms.com/submit'], url);
    assert.match(form.find('input[name=access_key]').attr('value'), /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/, url);
    assert.ok(form.find('input[name=botcheck]').is('[type=checkbox][hidden]'), 'the trap for robots is out of sight');
    // The user's four, in the user's order (1 January 2027): the last may be left blank, and says so.
    const fields = form.find('[data-field]');
    assert.deepEqual(fields.map((i, el) => [[el.attribs['data-field'], el.attribs.name, el.attribs.type, el.attribs.autocomplete, 'required' in el.attribs]]).get(), [
      ['name', 'name', 'text', 'name', true], ['email', 'email', 'email', 'email', true],
      ['phone', 'Contact Number', 'tel', 'tel', true], ['org', 'Organisation', 'text', 'organization', false]], url);
    assert.deepEqual(fields.map((i, el) => page(`label[for="${el.attribs.id}"]`).text().trim()).get(), ['Name', 'Email', 'Contact Number', "Organisation / Hospital / Clinic / Lab's Name"], url);
    assert.equal(page(`#${fields.get(3).attribs['aria-describedby'].split(' ')[0]}`).text().trim(), 'Leave it blank if not applicable.', url);
    fields.each((i, el) => assert.ok(page(`#${el.attribs.id}-error`).is('[hidden]') && el.attribs['aria-describedby'].includes(`${el.attribs.id}-error`), url));
    assert.equal(form.find('button[type=submit]').text().trim(), 'Send Enquiry', url);
    assert.match(form.text().replace(/\s+/g, ' '), /We use these details only to reply to you\. Privacy/, url);
    assert.equal(form.find('a[href="/privacy/"]').length, 1, url);
    // What is said afterwards is in the page, waiting: that it came, or that it did not and how else to reach us.
    assert.ok(page(host).find('[data-enquire-done]').is('[hidden]'), url);
    const failed = form.find('[data-enquire-failed]'); assert.ok(failed.is('[hidden][role=alert]'), url);
    assert.equal(failed.find(`a[href="mailto:${SITE.email}"]`).length + failed.find(`a[href="tel:${SITE.tel}"]`).length, 2, url);
  }
});

test('nothing of Fillout is left, and no page fetches anything from Web3Forms until a form is sent', () => {
  for (const url of pages({ include404: true })) {
    const page = load(url);
    assert.doesNotMatch(page.html(), /fillout/i, url);
    assert.equal(page('script[src^="http"], iframe, link[href*="web3forms"]').length, 0, url);
  }
});

test('what is checked before it is sent: a name, an address that can be written to, a number that can be called', () => {
  const good = { name: 'Asha Rao', email: 'asha@example.org', phone: '+91 98765 43210', org: '' };
  assert.deepEqual(problems(good), {});
  assert.deepEqual(Object.keys(problems({ name: ' ', email: '', phone: '', org: '' })), ['name', 'email', 'phone']);
  for (const email of ['asha', 'asha@', 'asha@example', 'a b@example.org']) assert.ok(problems({ ...good, email }).email, email);
  for (const phone of ['12345', 'call me', '98765 43210 ext two', '1'.repeat(16)]) assert.ok(problems({ ...good, phone }).phone, phone);
  for (const phone of ['9876543210', '040-2716 0222', '(+91) 98765-43210', '+65 6123 4567']) assert.equal(problems({ ...good, phone }).phone, undefined, phone);
});

test('the email we receive: what was typed, trimmed, then what the button knew, under a subject that says both', () => {
  const typed = [['access_key', 'k'], ['subject', 'Website enquiry'], ['from_name', 'Lightening Lives website'], ['name', ' Asha Rao '], ['email', 'asha@example.org'], ['Contact Number', '98765 43210'], ['Organisation', '']];
  const sent = payload(typed, [['button', 'Request Product Sheet'], ['condition', 'Sickle cell anaemia'], ['topic', 'A product sheet'], ['source', '/solutions/sickle-cell-anaemia/']]);
  assert.ok(sent instanceof URLSearchParams, 'a plain form post: Web3Forms refuses the question a browser asks before sending JSON');
  assert.deepEqual([...sent], [['access_key', 'k'], ['subject', 'Website enquiry from Asha Rao: Request Product Sheet, Sickle cell anaemia'], ['from_name', 'Lightening Lives website'],
    ['name', 'Asha Rao'], ['email', 'asha@example.org'], ['Contact Number', '98765 43210'], ['Button pressed', 'Request Product Sheet'], ['Condition', 'Sickle cell anaemia'], ['Asking about', 'A product sheet'], ['Sent from page', '/solutions/sickle-cell-anaemia/']]);
  typed[6][1] = 'City Hospital';
  assert.equal(payload(typed, [['condition', 'Beta thalassaemia'], ['topic', 'A product sheet'], ['source', '/contact/']]).get('subject'), 'Website enquiry from City Hospital: A product sheet, Beta thalassaemia', 'with no button, what the address says');
  assert.equal(payload(typed, [['source', '/']]).get('subject'), 'Website enquiry from City Hospital');
});

test('a test page\'s "Request product sheet" asks for that, not for the technical dossier', () => {
  for (const url of ['/solutions/sickle-cell-anaemia/', '/solutions/thalassaemia/', '/solutions/spinal-muscular-atrophy/']) {
    const page = load(url); const asks = page('[data-enquire]').filter((i, a) => /^Request Product Sheet$/.test(page(a).text().trim()));
    assert.ok(asks.length > 0, url); asks.each((i, a) => assert.equal(a.attribs['data-topic'], 'product-sheet', url));
  }
});

test('it is only called sent when Web3Forms says so', async () => {
  const real = globalThis.fetch; const reply = (ok, body) => async () => ({ ok, json: async () => body });
  try {
    for (const [answer, want] of [[reply(true, { success: true }), true], [reply(false, { success: false }), false], [reply(true, { success: false }), false],
      [async () => { throw new TypeError('offline'); }, false], [async () => ({ ok: true, json: async () => { throw new SyntaxError('not JSON'); } }), false],
      [(url, { signal }) => new Promise((resolve, reject) => { signal.addEventListener('abort', () => reject(new Error('slow'))); }), false]]) {
      globalThis.fetch = answer; assert.equal(await send('https://example.test', new URLSearchParams(), 30), want);
    }
  } finally { globalThis.fetch = real; }
});

test('every page has the dialog the buttons open, and the buttons say what they know', () => {
  for (const url of ['/', '/partners/', '/solutions/', '/solutions/sickle-cell-anaemia/', '/technology/']) {
    const page = load(url);
    const dialog = page('dialog[data-enquire-dialog]');
    assert.equal(dialog.length, 1, url);
    assert.equal(dialog.attr('aria-labelledby'), 'enquire-h', url);
    assert.equal(page('#enquire-h').text().trim(), titleCase(ENQUIRE.title), url);
    assert.equal(dialog.find('.enquire-head [data-enquire-close]').attr('aria-label'), 'Close the form', url);
    page('[data-enquire]').each((i, a) => {
      const href = page(a).attr('href');
      assert.match(href, /^\/contact\/(\?|$)/, `${url}: ${href}`);
      const who = a.attribs['data-enquire'];
      if (who) assert.ok(ENQUIRE.who[who], `${url}: who ${who}`);
      if (a.attribs['data-condition']) assert.ok(ENQUIRE.conditions[a.attribs['data-condition']], `${url}: ${a.attribs['data-condition']}`);
      if (a.attribs['data-topic']) assert.ok(ENQUIRE.topics[a.attribs['data-topic']], `${url}: ${a.attribs['data-topic']}`);
    });
  }
});

test('direct: email, call and WhatsApp, and both addresses with "Open in maps"', () => {
  assert.deepEqual($('#direct .direct-ways a').map((i, a) => $(a).attr('href')).get(), [`mailto:${SITE.email}`, `tel:${SITE.tel}`, `https://wa.me/${SITE.tel.replace('+', '')}`]);
  assert.equal($('#direct .addresses-cards li').length, Object.keys(SITE.addresses).length);
  $('#direct .addresses-cards a').each((i, a) => assert.match($(a).attr('href'), /^https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=/));
  assert.doesNotMatch($('main').clone().find('script').remove().end().text(), /\[|CONFIRM|TBC/);
});

test('a button sends the form the labels for what it knows, and the page it was opened from', () => {
  const link = (data) => ({ dataset: data });
  assert.deepEqual(paramsFor(link({ enquire: 'programme' }), LABELS, '/partners/'), [['enquiry', 'A public health programme'], ['source', '/partners/']]);
  assert.deepEqual(paramsFor(link({ enquire: '', condition: 'sickle-cell-anaemia' }), LABELS, '/solutions/sickle-cell-anaemia/'), [['condition', 'Sickle cell anaemia'], ['source', '/solutions/sickle-cell-anaemia/']]);
  assert.deepEqual(paramsFor(link({ enquire: '', topic: 'dossier' }), LABELS, '/technology/'), [['topic', 'The technical dossier'], ['source', '/technology/']]);
  assert.deepEqual(paramsFor(link({ enquire: '' }), LABELS, '/'), [['source', '/']]);
});

test('anything a button or the address names that enquire.json does not know is left out', () => {
  const link = (data) => ({ dataset: data });
  assert.deepEqual(paramsFor(link({ enquire: '__proto__', condition: 'constructor', topic: '<script>' }), LABELS, '/'), [['source', '/']]);
  assert.deepEqual(paramsFromSearch('?enquiry=funder&condition=thalassaemia&topic=nope', LABELS, '/contact/'), [['enquiry', 'A CSR team or NGO'], ['condition', 'Beta thalassaemia'], ['source', '/contact/']]);
  assert.deepEqual(paramsFromSearch('?enquiry=%3Cimg%3E', LABELS, '/contact/'), [['source', '/contact/']]);
});

test('the page\'s behaviour loads enquire.js, which writes no markup from text', () => {
  assert.match(readFileSync('src/js/site/main.js', 'utf8'), /import \{ initEnquire \} from '\.\/enquire\.js'/);
  const code = readFileSync('src/js/site/enquire.js', 'utf8').replace(/\/\/.*$/gm, '');
  assert.doesNotMatch(code, /innerHTML|insertAdjacentHTML|outerHTML|document\.write/);
  // The dialog closes on Escape (a modal dialog), its button and a click outside, and gives the focus back.
  assert.match(code, /showModal\(\)/);
  assert.match(code, /addEventListener\('close'/);
  assert.match(code, /event\.target === dialog/);
});
