// The contrast of every paper (src/css/parts/tokens.css), measured: what is read on it at least 4.5:1 (WCAG 2,
// AA, text of any size), and what is only seen on it (a mark, the focus ring, a button's edge) at least 3:1.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { styles } from './helpers.mjs';

const rgba = (value) => {
  // #fff, #f0f9ff, or #ffffff9e (with alpha).
  let hex = value.match(/^#([0-9a-f]{3,8})$/i)?.[1];
  if (hex) {
    if (hex.length <= 4) hex = [...hex].map((d) => d + d).join('');
    const [r, g, b, a = 255] = hex.match(/../g).map((d) => parseInt(d, 16));
    return [r, g, b, a / 255];
  }
  const fn = value.match(/^rgba?\(([^)]+)\)$/);
  assert.ok(fn, value);
  const [r, g, b, a = 1] = fn[1].split(',').map((s) => Number(s.trim()));
  return [r, g, b, a];
};
const luminance = ([r, g, b]) => {
  const lin = (c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
};
export const ratio = (a, b) => { const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

test('the ratio is WCAG 2\'s: black on white is 21, a colour on itself 1', () => {
  assert.equal(Math.round(ratio([0, 0, 0], [255, 255, 255]) * 100) / 100, 21);
  assert.equal(ratio([12, 74, 110], [12, 74, 110]), 1);
});

// Each paper as the stylesheet writes it: the block that names data-paper="…" (white is also :root's).
const papers = Object.fromEntries([...styles().matchAll(/\[data-paper="(\w+)"\] \{\n([^}]*)\}/g)].map((m) => [m[1], Object.fromEntries([...m[2].matchAll(/--([\w-]+): (#[0-9A-F]{6})/gi)].map((t) => [t[1], rgba(t[2])]))]));

test('on every paper, every ink that is read is at least 4.5:1', () => {
  assert.deepEqual(Object.keys(papers), ['white', 'cream', 'butter', 'apricot', 'sky', 'teal', 'mint']);
  for (const [name, d] of Object.entries(papers)) {
    const pairs = [['ink', 'ground'], ['soft', 'ground'], ['point', 'ground'], ['ink', 'quiet'], ['act-ink', 'act'], ['mark-ink', 'mark']];
    for (const [text, under] of pairs) assert.ok(ratio(d[text], d[under]) >= 4.5, `${name}: ${text} on ${under} ${ratio(d[text], d[under]).toFixed(2)}`);
  }
});

test('on every paper, the marks, the focus ring and the solid button stand out from the sheet by at least 3:1', () => {
  for (const [name, d] of Object.entries(papers))
    for (const mark of ['accent', 'focus', 'act']) assert.ok(ratio(d[mark], d.ground) >= 3, `${name}: ${mark} ${ratio(d[mark], d.ground).toFixed(2)}`);
});

// "The colors should be pastel and pleasant" (29 December 2026): no band, and no colour laid over the page, is dark or
// saturated. Pastel here: light (at least 0.62 of white's luminance), and its strongest channel never far from its weakest.
test('every paper is a pastel', () => {
  for (const [name, d] of Object.entries(papers)) {
    const [r, g, b] = d.ground;
    assert.ok(luminance(d.ground) >= 0.62, `${name}: ${luminance(d.ground).toFixed(2)}`);
    assert.ok(Math.max(r, g, b) - Math.min(r, g, b) <= 80, `${name}: spread ${Math.max(r, g, b) - Math.min(r, g, b)}`);
  }
});
