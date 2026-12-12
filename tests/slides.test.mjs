// The home opening's photographs as slides (12 December 2026; src/js/site/slides.js): the pure parts
// of the script, which decide where a step goes, which slide the track is showing and whether it may
// move by itself. The markup is tested in home.test.mjs, the stylesheet in css.test.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { nextIndex, nearestIndex, mayAdvance, isKeyboardFocus, statusText, keyIndex, DELAY } from '../src/js/site/slides.js';

test('a step wraps at both ends', () => {
  assert.equal(nextIndex(0, 3, 1), 1);
  assert.equal(nextIndex(1, 3, 1), 2);
  assert.equal(nextIndex(2, 3, 1), 0, 'next from the last is the first');
  assert.equal(nextIndex(0, 3, -1), 2, 'previous from the first is the last');
  assert.equal(nextIndex(2, 3, -1), 1);
  assert.equal(nextIndex(1, 3, 0), 1);
  assert.equal(nextIndex(0, 1, 1), 0);
});

test('the slide shown is the one whose start is nearest the track\'s scroll', () => {
  const starts = [0, 712, 1424];
  assert.equal(nearestIndex(starts, 0), 0);
  assert.equal(nearestIndex(starts, 355), 0);
  assert.equal(nearestIndex(starts, 357), 1, 'past half-way the dots follow');
  assert.equal(nearestIndex(starts, 1424), 2);
  assert.equal(nearestIndex(starts, 1500), 2, 'an overscroll stays on the last');
  assert.equal(nearestIndex(starts, -40), 0);
  assert.equal(nearestIndex([], 100), 0);
});

test('it moves by itself only while nothing holds it', () => {
  const free = { playing: true, reduced: false, hover: false, keyboard: false, hidden: false, offscreen: false };
  assert.equal(mayAdvance(free), true);
  for (const hold of ['hover', 'keyboard', 'hidden', 'offscreen']) assert.equal(mayAdvance({ ...free, [hold]: true }), false, hold);
  assert.equal(mayAdvance({ ...free, playing: false }), false, 'paused, or a control was used');
  assert.equal(mayAdvance({ ...free, reduced: true }), false, 'never for a reader who asked for less motion');
});

// Fix round 1 (review of 12 December 2026): a mouse that pressed Pause then Play left the button
// focused, and that focus held it, so "Pause slideshow" showed while nothing moved. Only the
// keyboard's focus holds it.
test('a mouse that presses Play sees it play once the pointer leaves: a click\'s focus is not a hold', () => {
  const clicked = { matches: (s) => s === ':focus' };
  const tabbed = { matches: (s) => s === ':focus' || s === ':focus-visible' };
  assert.equal(isKeyboardFocus(clicked), false);
  assert.equal(isKeyboardFocus(tabbed), true);
  assert.equal(isKeyboardFocus(null), false);
  assert.equal(isKeyboardFocus({ matches: () => { throw new SyntaxError('no :focus-visible'); } }), false);
  const afterPlay = { playing: true, reduced: false, hover: false, keyboard: isKeyboardFocus(clicked), hidden: false, offscreen: false };
  assert.equal(mayAdvance(afterPlay), true);
  assert.equal(mayAdvance({ ...afterPlay, keyboard: isKeyboardFocus(tabbed) }), false);
});

test('every six seconds; what a reader asked for is said as "n of 3" with its label', () => {
  assert.equal(DELAY, 6000);
  assert.equal(statusText(1, 3, 'Apr 2025 · Startup Conclave, Hyderabad'), '2 of 3: Apr 2025 · Startup Conclave, Hyderabad');
});

test('no library, and nothing written into the page from text as markup', () => {
  const code = readFileSync('src/js/site/slides.js', 'utf8').replace(/\/\/.*$/gm, '');
  assert.doesNotMatch(code, /^\s*import /m);
  assert.doesNotMatch(code, /innerHTML|insertAdjacentHTML|outerHTML/);
  assert.match(code, /export function initSlides\(doc = document\)/);
  for (const event of ['pointerenter', 'pointerleave', 'focusin', 'focusout', 'visibilitychange', 'IntersectionObserver', 'prefers-reduced-motion', 'scrollend'])
    assert.ok(code.includes(event), event);
});

// Fix round 1: a plain click on a photograph is not a take-over (only a scroll while a finger or the
// mouse is down, a sideways wheel, the arrow keys or a control); the live region names the slide a
// swipe settles on, not the ones it passes; a resize re-snaps only when the track's width changed.
test('what counts as the reader taking over, what is said, and when a resize re-snaps', () => {
  const code = readFileSync('src/js/site/slides.js', 'utf8').replace(/\/\/.*$/gm, '');
  assert.doesNotMatch(code, /addEventListener\('pointerdown', takeOver/, 'a click is not a take-over');
  assert.match(code, /else if \(pressed\) takeOver\(\)/, 'a scroll while pressed is');
  assert.match(code, /addEventListener\('scrollend', settle\)/);
  assert.match(code, /function settle\(\)[\s\S]*?say\(\)/);
  assert.doesNotMatch(code.slice(code.indexOf('function show('), code.indexOf('function say(')), /textContent/, 'the dots follow the swipe; the words wait');
  assert.match(code, /if \(track\.clientWidth === width\) return;/);
});

// Final review (12 December 2026): Home and End took the carousel over but did not move it. They go to
// the first and the last photograph; the arrow keys and Page Up/Down are the browser's own scroll.
test('Home goes to the first photograph and End to the last; other keys are left to the browser', () => {
  assert.equal(keyIndex('Home', 2, 3), 0);
  assert.equal(keyIndex('End', 0, 3), 2);
  assert.equal(keyIndex('End', 2, 3), 2);
  for (const key of ['ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'a']) assert.equal(keyIndex(key, 1, 3), null, key);
  assert.equal(keyIndex('End', 0, 0), null, 'nothing to go to');
  const code = readFileSync('src/js/site/slides.js', 'utf8').replace(/\/\/.*$/gm, '');
  assert.match(code, /keyIndex\(event\.key, state\.index, slides\.length\)[\s\S]*?preventDefault\(\)[\s\S]*?go\(/, 'the keydown handler moves the track');
});
