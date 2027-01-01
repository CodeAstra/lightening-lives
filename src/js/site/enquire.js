// The enquiry form (1 January 2027: our own; src/site/_data/enquire.json, enquire.njk). Every link marked
// data-enquire ("Partner with us", "Talk to our scientific team", a test page's "Ask about …") opens the
// form in a dialog where the reader is, instead of sending them to Contact: one click. What the link knew
// (who the reader is, the condition, the topic) and the page it stands on go with what was typed, so the
// email says what it is about. The form is checked here, each fault said beside its field, and sent to
// Web3Forms, which emails it to us; nothing is fetched from there before that. If it cannot be sent, what
// was typed stays and the form gives the email and the phone. The dialog is the site's own: Escape, the
// close button or a click outside close it, and the focus goes back to the link. On Contact the form is in
// the page itself and the links there bring it into view. Without script every link is a link to Contact,
// where the form posts by itself.

import { titleCase } from '../../lib/title-case.mjs';

const PARAMS = [['who', 'enquiry'], ['condition', 'condition'], ['topic', 'topic']];

// The parameters a link sends: each value it names, looked up in the labels (an unknown one is left
// out, so nothing the page did not write reaches the form), and the page it was opened from.
export function paramsFor(link, labels, path) {
  const out = [];
  for (const [key, param] of PARAMS) {
    const slug = key === 'who' ? link.dataset.enquire : link.dataset[key];
    const label = slug && labels[key] && Object.prototype.hasOwnProperty.call(labels[key], slug) ? labels[key][slug] : '';
    if (label) out.push([param, label]);
  }
  out.push(['source', path]);
  return out;
}

// The dialog's title: the link's own words, unless they are long or say too little.
export const dialogTitle = (said, fallback) => (said && said.length < 48 && !/^(?:talk to|tell) us$/i.test(said) ? titleCase(said) : fallback);

// The same, from Contact's own address (/contact/?enquiry=laboratory&condition=…), where a link sent
// the reader without script.
export function paramsFromSearch(search, labels, path) {
  const query = new URLSearchParams(search);
  const fake = { dataset: { enquire: query.get('enquiry') || '', condition: query.get('condition') || '', topic: query.get('topic') || '' } };
  return paramsFor(fake, labels, path);
}

function readLabels(host) {
  try { return JSON.parse(host.dataset.labels || '{}'); } catch { return {}; }
}

// What is wrong with what was typed, by field; empty if nothing is. The organisation may be left blank.
export function problems({ name = '', email = '', phone = '' }) {
  const out = {};
  if (!name.trim()) out.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) out.email = 'Enter an email address we can reply to, such as name@hospital.org.';
  const digits = phone.replace(/\D/g, '').length;
  if (/[^\d\s()+./-]/.test(phone) || digits < 8 || digits > 15) out.phone = 'Enter a number we can call, with its area or country code.';
  return out;
}

// What is sent: the form's own fields, trimmed, the empty ones left out; then what the link knew, named as
// the email should read. The subject says who is asking and about what, so an inbox can be read at a glance.
// It goes as a plain form post: Web3Forms refuses the question a browser asks before it sends JSON.
const SAID = { button: 'Button pressed', enquiry: 'Enquiring as', condition: 'Condition', topic: 'Asking about', source: 'Sent from page' };
export function payload(typed, params) {
  const out = new URLSearchParams();
  for (const [name, value] of typed) { const said = String(value).trim(); if (said) out.append(name, said); }
  const knew = Object.fromEntries(params);
  const about = [knew.button || knew.topic, knew.condition].filter(Boolean);
  out.set('subject', `Website enquiry from ${out.get('Organisation') || out.get('name')}${about.length ? `: ${about.join(', ')}` : ''}`);
  for (const [name, value] of params) out.append(SAID[name], value);
  return out;
}

// True only if Web3Forms says it has sent it.
export async function send(url, body, wait = 20000) {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), wait);
  try {
    const reply = await fetch(url, { method: 'POST', body, headers: { Accept: 'application/json' }, signal: stop.signal });
    return (await reply.json()).success === true && reply.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

// The form in its host (the dialog, or Contact's page): checked, sent, and what is said afterwards. Gives
// back a way to begin again, for a dialog opened once more after an enquiry was sent.
function initForm(host, paramsNow) {
  const form = host.querySelector('[data-enquire-form]');
  const done = host.querySelector('[data-enquire-done]');
  const failed = form.querySelector('[data-enquire-failed]');
  const button = form.querySelector('[data-enquire-send]');
  const inputs = [...form.querySelectorAll('[data-field]')];
  const idle = button.textContent;
  let sending = false;
  form.noValidate = true; // the browser's own bubbles are for a reader without this script
  const values = () => Object.fromEntries(inputs.map((input) => [input.dataset.field, input.value]));
  const mark = (input, message = '') => {
    const note = document.getElementById(`${input.id}-error`);
    note.querySelector('span').textContent = message;
    note.hidden = !message;
    if (message) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
  };
  // A fault is said when the form is sent, and goes as soon as it is put right.
  inputs.forEach((input) => input.addEventListener('input', () => {
    if (input.hasAttribute('aria-invalid') && !problems(values())[input.dataset.field]) mark(input);
  }));
  const busy = (on) => {
    sending = on;
    button.textContent = on ? 'Sending…' : idle;
    button.setAttribute('aria-disabled', String(on));
  };
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;
    failed.hidden = true;
    const wrong = problems(values());
    inputs.forEach((input) => mark(input, wrong[input.dataset.field]));
    const first = inputs.find((input) => wrong[input.dataset.field]);
    if (first) { first.focus(); return; }
    busy(true);
    const sent = await send(form.action, payload(new FormData(form), paramsNow()));
    busy(false);
    if (!sent) { failed.hidden = false; return; }
    form.reset();
    form.hidden = true;
    done.hidden = false;
    done.focus();
  });
  return () => { if (!sending) { form.hidden = false; done.hidden = true; } };
}

export function initEnquire(doc = document) {
  const links = [...doc.querySelectorAll('[data-enquire]')];
  const inline = doc.querySelector('[data-enquire-inline]');
  const dialog = doc.querySelector('[data-enquire-dialog]');
  const host = inline || dialog;
  if (!host) return;
  const labels = readLabels(host);
  const path = window.location.pathname;

  // Contact: the form in the page, knowing what the address that brought the reader here knew.
  if (inline) {
    const params = paramsFromSearch(window.location.search, labels, path);
    initForm(inline, () => params);
    links.forEach((link) => link.addEventListener('click', (event) => {
      event.preventDefault();
      inline.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    }));
    return;
  }

  // Everywhere else: the dialog.
  if (!dialog || typeof dialog.showModal !== 'function') return; // a very old browser: the links go to Contact
  const title = dialog.querySelector('[data-enquire-title]');
  const defaultTitle = title ? title.textContent : '';
  const closers = [...dialog.querySelectorAll('[data-enquire-close]')];
  let params = [];
  let opener = null;
  const again = initForm(dialog, () => params);
  const open = (link) => {
    // The link's own words title the dialog ("Plan a programme"), so the reader sees what they chose; the email says them too.
    const said = link.textContent.replace(/\s+/g, ' ').trim();
    params = [['button', said], ...paramsFor(link, labels, path)];
    if (title) title.textContent = dialogTitle(said, defaultTitle);
    again();
    opener = link;
    dialog.showModal();
    // The first field is ready to type in; on a touch screen that would raise the keyboard over the form.
    const typing = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    (typing ? dialog.querySelector('[data-field]') : closers[0]).focus({ preventScroll: true });
  };
  const close = () => { if (dialog.open) dialog.close(); };
  dialog.addEventListener('close', () => { if (opener && opener.isConnected) opener.focus({ preventScroll: true }); opener = null; });
  closers.forEach((button) => button.addEventListener('click', close));
  // A click on the shade around the sheet closes it; one inside does not.
  dialog.addEventListener('click', (event) => { if (event.target === dialog) close(); });
  links.forEach((link) => link.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    open(link);
  }));
}
