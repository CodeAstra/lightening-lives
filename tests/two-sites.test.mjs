// Two versions of the site at one address (29 December 2026, the user: "i can show 2 websites to the user ... chores/website-hero as
// primary and place everything in this branch under a new url eg: /nextgen/*"). scripts/two-sites.mjs puts them together: the version
// built on chores/website-hero at the root, as it is, and this branch's under /nextgen/. A reader never crosses from one to the other.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { load as cheerio } from 'cheerio';
import { MAIN, PLACE, combine, commitOf, faults, keepFresh, rebase } from '../scripts/two-sites.mjs';
import { pages } from './helpers.mjs';

const DOMAIN = 'https://lighteninglives.in';
const to = (html) => rebase(html, '/nextgen/', DOMAIN);

test('every address on a page moves under /nextgen/, whatever holds it, and once only', () => {
  assert.equal(to('<a href="/">'), '<a href="/nextgen/">');
  assert.equal(to('<a class="x" href="/partners/#a">'), '<a class="x" href="/nextgen/partners/#a">');
  assert.equal(to('<img src="/a.webp" srcset="/a.webp 640w, /b.webp 1200w">'), '<img src="/nextgen/a.webp" srcset="/nextgen/a.webp 640w, /nextgen/b.webp 1200w">');
  assert.equal(to('<a data-pswp-srcset="/a.webp 1w, /b.webp 2w" data-still="/c.webp">'), '<a data-pswp-srcset="/nextgen/a.webp 1w, /nextgen/b.webp 2w" data-still="/nextgen/c.webp">');
  assert.equal(to('<meta http-equiv="refresh" content="0; url=/about/">'), '<meta http-equiv="refresh" content="0; url=/nextgen/about/">');
  assert.equal(to("<script>if (/^#(a|b)$/.test(location.hash)) location.replace('/partner-with-us/' + location.hash);</script>"), "<script>if (/^#(a|b)$/.test(location.hash)) location.replace('/nextgen/partner-with-us/' + location.hash);</script>");
  assert.equal(to('<i style="background: url(/a.webp)">'), '<i style="background: url(/nextgen/a.webp)">');
  assert.equal(to('<meta property="og:url" content="https://lighteninglives.in/about/">'), '<meta property="og:url" content="https://lighteninglives.in/nextgen/about/">');
});

test('what does not point into the site is left alone', () => {
  for (const html of ['<a href="#main">', '<a href="mailto:a@b.in">', '<a href="//x.in/a">', '<a href="https://x.in/about/">', '<p>and/or 24/7</p>', '<p data-n="3">']) assert.equal(to(html), html);
});

test('it is kept out of search, so the two versions do not compete there', () => {
  const page = to('<head><title>T</title><link rel="canonical" href="https://lighteninglives.in/about/"></head>');
  assert.equal((page.match(/<meta name="robots" content="noindex">/g) ?? []).length, 1);
  assert.equal((to('<head><meta name="robots" content="noindex"></head>').match(/noindex/g) ?? []).length, 1);
});

let tmp;
before(() => { tmp = mkdtempSync(path.join(tmpdir(), 'll-two-')); });
after(() => rmSync(tmp, { recursive: true, force: true }));
const put = (rel, text) => { const f = path.join(tmp, rel); mkdirSync(path.dirname(f), { recursive: true }); writeFileSync(f, text); };

test('the older version asks for its stylesheet and scripts by what is in them, as this one does', () => {
  put('fresh/assets/css/site.css', 'a{}'); put('fresh/assets/js/site.js', 'new URL("site-scene.js",import.meta.url)'); put('fresh/assets/js/site-scene.js', '1');
  put('fresh/index.html', '<link href="/assets/css/site.css"><script src="/assets/js/site.js"></script>');
  keepFresh(path.join(tmp, 'fresh')); const page = readFileSync(path.join(tmp, 'fresh/index.html'), 'utf8');
  const [, v] = page.match(/site\.css\?v=([0-9a-f]{10})"/); assert.ok(page.includes(`site.js?v=${v}"`));
  assert.ok(readFileSync(path.join(tmp, 'fresh/assets/js/site.js'), 'utf8').includes(`"site-scene.js?v=${v}"`));
  keepFresh(path.join(tmp, 'fresh')); assert.equal(readFileSync(path.join(tmp, 'fresh/index.html'), 'utf8'), page, 'a version that already does is left as it is');
});

test('a missing file, and a link from one version into the other, are found', () => {
  put('bad/index.html', '<a href="/nextgen/">x</a><img src="/gone.webp">'); put('bad/nextgen/index.html', '<a href="/about/">x</a>'); put('bad/about/index.html', '');
  const found = faults(path.join(tmp, 'bad')); assert.equal(found.length, 3, found.join('\n'));
  put('good/index.html', '<a href="/about/">x</a>'); put('good/about/index.html', ''); put('good/nextgen/index.html', '<a href="/nextgen/#a">x</a>');
  assert.deepEqual(faults(path.join(tmp, 'good')), []);
});

const commit = commitOf(process.cwd());
test('the two together: the older one as it was built, this one whole under /nextgen/', { skip: commit ? false : `${MAIN} is not in this copy of the repository` }, () => {
  const out = path.join(tmp, 'both'); const made = combine({ root: process.cwd(), out, host: 'preview.example.in' });
  assert.equal(made.commit, commit); assert.equal(PLACE, '/nextgen/');
  assert.equal(readFileSync(path.join(out, 'CNAME'), 'utf8'), 'preview.example.in\n'); assert.ok(existsSync(path.join(out, '.nojekyll')));
  const show = (f) => execFileSync('git', ['show', `${commit}:docs/${f}`], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  for (const f of ['index.html', 'partners/index.html', '404.html', 'sitemap.xml', 'robots.txt']) assert.equal(readFileSync(path.join(out, f), 'utf8').replace(/\?v=[0-9a-f]{10}/g, ''), show(f), `${f}: only the versions are added`);
  for (const url of pages()) {
    const html = readFileSync(path.join(out, 'nextgen', url, 'index.html'), 'utf8'); const $ = cheerio(html);
    assert.equal($('meta[name=robots]').attr('content'), 'noindex', url); assert.equal($('link[rel=canonical]').attr('href'), `${DOMAIN}/nextgen${url}`);
    assert.equal($('h1').text(), cheerio(readFileSync(`dist${url}index.html`, 'utf8'))('h1').text(), url);
  }
  // Pages reads these at the root only, and the old site's addresses lead to the version there.
  for (const f of ['CNAME', '.nojekyll', 'robots.txt', 'sitemap.xml', 'llms.txt', '404.html', '_social', 'about-us.php']) assert.ok(!existsSync(path.join(out, 'nextgen', f)), f);
  assert.deepEqual(faults(out), []);
});

test('the scripts and the stylesheet find their files from where they stand, not from the root', () => {
  for (const f of readdirSync('dist/assets/js')) assert.doesNotMatch(readFileSync(`dist/assets/js/${f}`, 'utf8'), /["'`]\/assets\//, f);
  assert.doesNotMatch(readFileSync('dist/assets/css/site.css', 'utf8'), /url\(["']?\//);
});
