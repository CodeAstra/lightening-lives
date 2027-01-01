// Every page carries the shared shell: skip link, header, footer, head tags and icons.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { exists, load, pages, styles } from './helpers.mjs';
import { laterYear, yearInIndia } from '../src/lib/year.mjs';

const NAV = [
  ['Technology', '/technology/'],
  ['Solutions', '/solutions/'],
  ['Our Work', '/our-work/'],
  ['Partners', '/partners/'],
  ['About Us', '/about/'],
];

// The papers as tokens.css has them.
const PAPER = Object.fromEntries([...styles().matchAll(/\[data-paper="?(\w+)"?\][^{]*\{[^}]*--ground: (#[0-9A-F]{6})/g)].map((m) => [m[1], m[2]]));

test('every page has the shell', () => {
  assert.ok(Object.keys(PAPER).length >= 7, JSON.stringify(PAPER));
  const urls = pages();
  assert.ok(urls.length > 0, 'pages were built');
  for (const url of urls) {
    const $ = load(url);
    assert.equal($('h1').length, 1, url);
    assert.ok($('body').children().first().is('a.skip[href="#main"]'), `${url}: the skip link comes first`);
    assert.equal($('main#main').length, 1, url);

    // The header has two navs: the links on wide screens and, in the Menu panel, Home and the same links, every
    // one a plain link (Solutions too, since 25 October 2026), each nav with one solid button.
    for (const nav of ['nav.site-nav', 'details.menu .menu-panel']) {
      const links = $(`header ${nav} a:not(.btn)`);
      assert.deepEqual(links.map((i, a) => [[$(a).text().trim(), $(a).attr('href')]]).get(), nav.startsWith('nav') ? NAV : [['Home', '/'], ...NAV], `${url} ${nav}`);
    }
    assert.equal($('header details.nav-drop, header .menu-sub').length, 0, `${url}: no dropdown`);
    for (const nav of ['nav.site-nav', 'details.menu .menu-panel']) {
      assert.equal($(`header ${nav} .btn-solid`).length, 1, `${url} ${nav}: one call to action`);
      // To the page for partners (client review, 27 October 2026; plan 2026-11-05 Task 6), a plain link.
      assert.equal($(`header ${nav} .btn-solid`).attr('href'), '/partner-with-us/', url);
      assert.equal($(`header ${nav} .btn-solid`).attr('data-enquire'), undefined, url);
      assert.equal($(`header ${nav} .btn-solid`).text().trim(), 'Partner with Us', url);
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
    assert.equal($('meta[name=viewport]').attr('content'), 'width=device-width, initial-scale=1, viewport-fit=cover', url);
    // The browser's bar takes the paper of the page's own opening, so the sheet runs to the top of the screen.
    assert.equal($('meta[name=theme-color]').attr('content'), PAPER[$('main [data-paper]').first().attr('data-paper')], url);
    assert.equal($('link[rel=icon][href="/favicon.svg"]').length + $('link[rel=icon][sizes="32x32"]').length, 2, url);
    assert.equal($('link[rel="apple-touch-icon"]').length, 1, url);
    assert.equal($('link[rel=manifest]').attr('href'), '/site.webmanifest', url);
  }
  assert.ok(existsSync('dist/favicon.ico') && existsSync('dist/favicon.svg') && existsSync('dist/site.webmanifest'));
});

test('the notice for individuals: on Contact, and in every footer; nowhere else (28 December 2026)', () => {
  for (const url of pages()) {
    assert.equal(load(url)('main .notice').length, url === '/contact/' ? 1 : 0, url);
    assert.match(load(url)('footer').text(), /We don't offer testing to individuals/, url);
  }
  assert.match(load('/contact/')('.notice').text(), /don't test individuals/);
  assert.match(load('/solutions/')('#faq').text(), /Do you test individuals\?/);
});

test('Partner with us is the header\'s button, once, and not in the footer too; no page links the old ways to partner on /partners/', () => {
  for (const url of pages()) {
    const $ = load(url);
    assert.equal($('footer a[href="/partner-with-us/"]').length, 0, url); assert.ok($('header a[href="/partner-with-us/"]').length >= 1, url);
    assert.equal($('a[href^="/partners/#"]').length, 0, url);
  }
});

// The user, 29 December 2026: "can you better the footer". It filled four fifths of a laptop's screen, the name on a row of its own and a
// hole beside the sentence. The name, one line and the social marks are now one block, and the links begin level with it.
test('the footer is one block beside three short lists, and nothing in it is said twice', () => {
  for (const url of pages({ include404: true })) {
    const $ = load(url); const links = (name) => $(`footer nav[aria-label="${name}"] a`).map((i, a) => $(a).text().trim()).get();
    assert.deepEqual($('.foot-top').children().map((i, el) => el.attribs.class).get(), ['foot-brand', 'foot-group', 'foot-group', 'foot-group foot-contact'], url);
    assert.deepEqual($('.foot-brand').children().map((i, el) => el.attribs.class).get(), ['brand foot-name', 'foot-about', 'foot-social'], url);
    assert.deepEqual(links('Company'), ['Home', 'Technology', 'Our Work', 'Partners', 'About Us'], url);
    assert.equal(links('Solutions').length, 5, 'the two lists end level');
    const all = $('footer a:not(.brand)').map((i, a) => a.attribs.href).get(); assert.equal(new Set(all).size, all.length, url);
  }
});

// 1 January 2027 (the user: "fetch it from js"): the footer still said 2026. The build prints its own year, which is what a reader without
// script sees; the script moves it on when the year turns, so it is right between deploys.
test('the copyright year is the build\'s, and the script moves it on with the year in India, never back', () => {
  for (const url of pages({ include404: true })) {
    const $ = load(url); const year = $('.foot-fine [data-year]');
    assert.equal(year.length, 1, url);
    assert.ok(Number(year.text()) >= 2027 && Number(year.text()) <= yearInIndia(), `${url}: ${year.text()}`);
    assert.match($('.foot-fine').text(), /^© 20\d\d Lightening Lives LLP\. /, url);
  }
  assert.equal(yearInIndia(Date.parse('2027-12-31T18:29:59Z')), 2027); // a second before midnight in India
  assert.equal(yearInIndia(Date.parse('2027-12-31T18:30:00Z')), 2028);
  assert.equal(laterYear('2027', Date.parse('2028-03-01T00:00:00Z')), 2028);
  assert.equal(laterYear('2027', Date.parse('2019-03-01T00:00:00Z')), 2027, 'a reader\'s clock that is wrong does not turn it back');
});

// 1 January 2027 (the user): who made the website, in every footer's small print.
// "One Warm Word", the user's choice of four: only "love" is in the sheet's ember.
test('the footer says who made the website, once; only the name is a link, and it opens in a new tab', () => {
  for (const url of pages({ include404: true })) {
    const $ = load(url); const credit = $('.foot-bar .foot-credit');
    assert.equal(credit.length, 1, url);
    assert.equal(credit.text().replace(/\s+/g, ' ').trim(), 'Made with love by CodeAstra (opens in a new tab)', url);
    assert.equal($('a[href*="codeastra.com"]').length, 1, url);
    const a = credit.find('a'); assert.deepEqual([a.attr('href'), a.attr('target'), a.attr('rel')], ['https://codeastra.com/', '_blank', 'noopener'], url);
    assert.equal(a.find('.sr-only').text().trim(), '(opens in a new tab)', url); a.find('.sr-only').remove(); assert.equal(a.text().trim(), 'CodeAstra', url);
    assert.equal(credit.find('.foot-love').length, 1, url); assert.equal(credit.find('.foot-love').text(), 'love', url);
    assert.equal(credit.closest('[data-paper]').attr('data-paper'), 'sky', `${url}: ember is what sky points out with`);
  }
});

// 29 December 2026 (the user): Home in the phone's menu and in the footer; on a wide window the emblem and name lead there.
test('Home is first in the menu panel and in the footer, and not in the bar', () => {
  for (const url of pages({ include404: true })) {
    const $ = load(url);
    const first = $('details.menu .menu-list li').first().find('a');
    assert.deepEqual([first.text().trim(), first.attr('href')], ['Home', '/'], url);
    assert.equal(first.attr('aria-current'), url === '/' ? 'page' : undefined, url);
    const foot = $('footer nav[aria-label="Company"] li').first().find('a');
    assert.deepEqual([foot.text().trim(), foot.attr('href')], ['Home', '/'], url);
    assert.equal($('nav.site-nav a[href="/"]').length, 0, url);
  }
});
