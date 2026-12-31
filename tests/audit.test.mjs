// The production audit (impeccable audit, 5 November 2026; the user: "fix what a top-notch production
// website needs"). What a phone reader trips over (R3 item 7: reading text at 16px, controls 44px
// tall), what a screen reader hears (no landmark nested in another), and what a phone's automatic
// dark mode does to a light-only design. The R3 sweep (npm run sweep) checks the rendered sizes; these
// tests hold the rules in place.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load, pages, styles } from './helpers.mjs';

const src = styles();
const PHONE = '@media (max-width: 47.99rem)';

test('nothing meant to be read is set under 16px', () => {
  // The smallest reading step is 1rem, at every width. The three things under it are not reading text on a
  // phone: the brand's own line in the header, the names over the gel's lanes, and a label inside the drawn map.
  assert.match(src, /--fs-small: 1rem;/);
  assert.match(src, /--fs-body: 1\.0625rem;/);
  const under = [...src.matchAll(/([^{}]+)\{([^}]*)\}/g)].filter((m) => [...m[2].matchAll(/font-size: (?:clamp\()?(0?\.\d+)rem/g)].some((s) => Number(s[1]) < 0.98));
  assert.deepEqual(under.map((m) => m[1].trim().split('\n').at(-1).trim()).filter((s) => !/brand-line|lane-name|map-|fm-|gel-|lane-|print|places? |place-/.test(s)), []);
});

test('on a phone, the footer\'s and the home contact\'s links are 44px tall', () => {
  assert.match(src, /@media \(max-width: 61\.99rem\) \{ \.foot-link \{ min-height: 2\.75rem; min-width: 2\.75rem; \} \}/);
  assert.match(src, /\.signed-reach a \{[^}]*min-height: 2\.75rem/);
});

test('no complementary landmark inside another landmark (axe: landmark-complementary-is-top-level)', () => {
  for (const url of pages()) assert.equal(load(url)('main aside').length, 0, url);
  // The boxes keep their names, as labelled groups.
  assert.equal(load('/solutions/sickle-cell-anaemia/')('.who[role=group][aria-labelledby="who-h"]').length, 1);
  assert.equal(load('/partner-with-us/')('.audience-card[role=group][aria-labelledby]').length, 1);
});

test('a light-only design says so, so a phone\'s automatic dark mode leaves it alone', () => {
  for (const url of pages({ include404: true })) assert.equal(load(url)('meta[name=color-scheme]').attr('content'), 'only light', url);
  assert.match(src, /color-scheme: only light;/);
});

// Printing a page, or saving it as a PDF, from the top: what the scroll reveals have not yet shown
// (GSAP's inline opacity: 0, e.g. "How a partnership starts" and its four steps) prints, every tab of
// Partner With Us prints, and the dark slabs keep their ground so their light text is not lost.
test('a printed page shows everything: every tab, every answer, nothing waiting for a script', () => {
  const print = src.slice(src.indexOf('@media print'));
  assert.ok(src.includes('@media print'), 'a print stylesheet');
  assert.match(print, /\.tab-panel\[hidden\][^{]*\{ display: block !important; \}/);
  assert.match(print, /opacity: 1 !important/);
  for (const sel of ['.site-nav', '.tabbar-band', '.skip']) assert.ok(print.includes(sel), sel);
});

// The film's map (5 November 2026, the user: "take on the home hero map"). DESIGN.md gives each pin
// "a tap area of at least 2.75rem", and a tap goes to the nearest pin. The tap area is the button
// itself, so what a finger can reach is what is measured; the emblem is drawn inside it at the size
// scene.js sets (--pin), unchanged.
test('each pin in the film is itself a 44px tap area, with its emblem drawn inside at the pin\'s size', () => {
  const rules = (sel) => [...src.matchAll(new RegExp(`(?:^|[\\s}])${sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} \\{([^}]*)\\}`, 'g'))].map((m) => m[1]).join(';');
  assert.match(rules('.place-pin'), /width: max\(var\(--pin, 2rem\), 2\.75rem\)/);
  assert.match(rules('.place-pin'), /height: max\(var\(--pin, 2rem\), 2\.75rem\)/);
  assert.match(rules('.place-emblem'), /width: var\(--pin, 2rem\)/);
  // No second, hidden tap area beside the box.
  assert.doesNotMatch(src, /\.place-pin::after/);
  // The focus ring is drawn round the emblem a reader sees, not the larger box.
  assert.match(src, /\.place-pin:focus-visible \.place-emblem \{[^}]*outline: 0\.2rem solid var\(--focus\)/);
});

// The map's key under the film ("15 sites · 9 states and Delhi", a link) is reading text: on a phone it
// is 16px like the rest, through the token, never a literal 14px.
test('the map\'s key under the film is never set under 16px', () => {
  const key = [...src.matchAll(/\.hero-key(?:-hint)? \{([^}]*)\}/g)].map((m) => m[1]).join(';');
  assert.ok(key.length > 0, 'the key has a rule');
  assert.doesNotMatch(key, /font-size: 0?\.\d+rem/);
});
