// GitHub Pages lets a browser keep every file for ten minutes, and the stylesheet and the script had the same address after each
// deploy. A phone that had just seen the old site put the new page together with the old stylesheet (the user, 29 December 2026: "there is a
// cached version in mobile and not loading properly"). So each page asks for them by what is in them: ?v= changes when either does.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { globSync, readFileSync, readdirSync } from 'node:fs';

const built = () => {
  const hash = createHash('sha256');
  for (const dir of ['css', 'js']) for (const name of readdirSync(`dist/assets/${dir}`).sort()) hash.update(name).update(readFileSync(`dist/assets/${dir}/${name}`));
  return hash.digest('hex').slice(0, 10);
};

test('every page asks for the stylesheet and the script by the version just built', () => {
  const version = built(); const files = globSync('dist/**/*.html'); let asked = 0;
  assert.ok(files.length > 10);
  for (const file of files) {
    const html = readFileSync(file, 'utf8');
    for (const [, url] of html.matchAll(/(?:href|src)="(\/assets\/(?:css|js)\/[^"]+)"/g)) { asked += 1; assert.match(url, new RegExp(`\\?v=${version}$`), `${file}: ${url}`); }
  }
  assert.ok(asked > 20);
});

test('the script fetches the drawings, the boxes and the film by its own version', () => {
  const code = readFileSync('dist/assets/js/site.js', 'utf8');
  assert.doesNotMatch(code, /["'`]\/assets\/js\/site-/, 'no script is asked for by a plain address');
  const beside = readFileSync('src/js/site/beside.js', 'utf8').replace(/\/\/.*$/gm, '');
  assert.match(beside, /new URL\(import\.meta\.url\)\.search/);
  for (const name of ['scene', 'boxes', 'conditions', 'steps', 'hero']) {
    const source = ['main.js', 'hero.js'].map((f) => readFileSync(`src/js/site/${f}`, 'utf8')).join('\n');
    assert.match(source, new RegExp(`beside\\('site-${name}\\.js'\\)`), name);
  }
});
