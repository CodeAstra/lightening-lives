// Every page carries the shared shell: skip link, header, footer, head tags and icons.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { exists, load, pages } from './helpers.mjs';

const NAV = [
  ['Technology', '/technology/'],
  ['Solutions', '/solutions/'],
  ['Our Work', '/our-work/'],
  ['Partners', '/partners/'],
  ['About Us', '/about/'],
];

test('every page has the shell', () => {
  const urls = pages();
  assert.ok(urls.length > 0, 'pages were built');
  for (const url of urls) {
    const $ = load(url);
    assert.equal($('h1').length, 1, url);
    assert.ok($('body').children().first().is('a.skip[href="#main"]'), `${url}: the skip link comes first`);
    assert.equal($('main#main').length, 1, url);

    // The header has two navs: the links on wide screens and the same links in the Menu panel, every
    // one a plain link (Solutions too, since 25 October 2026), each nav with one solid button.
    for (const nav of ['nav.site-nav', 'details.menu .menu-panel']) {
      const links = $(`header ${nav} a:not(.btn)`);
      assert.deepEqual(links.map((i, a) => [[$(a).text().trim(), $(a).attr('href')]]).get(), NAV, `${url} ${nav}`);
    }
    assert.equal($('header details.nav-drop, header .menu-sub').length, 0, `${url}: no dropdown`);
    for (const nav of ['nav.site-nav', 'details.menu .menu-panel']) {
      assert.equal($(`header ${nav} .btn-solid`).length, 1, `${url} ${nav}: one call to action`);
      // To the page for partners (client review, 27 October 2026; plan 2026-11-05 Task 6), a plain link.
      assert.equal($(`header ${nav} .btn-solid`).attr('href'), '/partner-with-us/', url);
      assert.equal($(`header ${nav} .btn-solid`).attr('data-enquire'), undefined, url);
      assert.equal($(`header ${nav} .btn-solid`).text().trim(), 'Partner with us', url);
    }
    const current = $('header nav.site-nav a.nav-link[aria-current=page]').map((i, a) => $(a).attr('href')).get();
    assert.deepEqual(current, NAV.filter(([, href]) => url.startsWith(href)).map(([, href]) => href), url);
    assert.equal($('header .btn-solid').length, 2, `${url}: no call to action in the header beyond the two navs' one`);
    // At most two asks in the page; the film's "Play the film" (Technology's opening since 12 December
    // 2026, offered only to a reader who asked for less motion) starts the film and asks for nothing.
    assert.ok($('main .btn-solid:not([data-film-play])').length <= 2, url);

    // The footer was made compact on 25 October 2026: the city with its icon; the full addresses live on Contact.
    assert.match($('footer').text(), /Hyderabad, Telangana/, url);
    assert.equal($('footer .foot-social a').length, 3, url);
    assert.match($('footer').text(), /We don't offer testing to individuals/, url);

    assert.equal($('html').attr('lang'), 'en-IN', url);
    assert.equal($('link[rel=canonical]').attr('href'), `https://lighteninglives.in${url}`, url);
    assert.equal($('meta[property="og:url"]').attr('content'), `https://lighteninglives.in${url}`, url);
    assert.ok($('meta[name=description]').attr('content')?.length > 50, url);
    assert.equal($('meta[name=viewport]').attr('content'), 'width=device-width, initial-scale=1', url);
    assert.equal($('meta[name=theme-color]').attr('content'), '#F0F9FF', url);
    assert.equal($('link[rel=icon][href="/favicon.svg"]').length + $('link[rel=icon][sizes="32x32"]').length, 2, url);
    assert.equal($('link[rel="apple-touch-icon"]').length, 1, url);
    assert.equal($('link[rel=manifest]').attr('href'), '/site.webmanifest', url);
  }
  assert.ok(existsSync('dist/favicon.ico') && existsSync('dist/favicon.svg') && existsSync('dist/site.webmanifest'));
});

test('the notice for individuals appears where the content file says', () => {
  // These pages arrive in Phase 4; each is checked once it exists.
  for (const url of ['/solutions/', '/partner-with-us/', '/contact/'].filter(exists))
    assert.match(load(url)('.notice').text(), /don't test individuals/, url);
  // The home page no longer carries it (nine sections, 25 October 2026); the footer says it on every page.
  assert.equal(load('/')('main .notice').length, 0);
  assert.match(load('/')('footer').text(), /We don't offer testing to individuals/);
});

test('the footer links Partner With Us; no page links the old ways to partner on /partners/', () => {
  for (const url of pages()) {
    const $ = load(url);
    assert.equal($('footer a[href="/partner-with-us/"]').length, 1, url);
    assert.equal($('a[href^="/partners/#"]').length, 0, url);
  }
});
