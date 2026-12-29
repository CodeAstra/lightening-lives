// Helpers for tests that read the built site in dist/.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { load as cheerio } from 'cheerio';

// The stylesheet as it is written: src/css/site.css only names its parts (src/css/parts/), so a rule about
// the CSS reads them all, in the order they are imported.
export const styles = () => {
  const site = readFileSync('src/css/site.css', 'utf8');
  const parts = [...site.matchAll(/@import "\.\/(parts\/[\w-]+\.css)"/g)].map((m) => readFileSync(`src/css/${m[1]}`, 'utf8'));
  return [site, ...parts].join('\n');
};

// '/technology/' is served by dist/technology/index.html; '/404.html' by dist/404.html.
export const file = (url) => (url.endsWith('.html') ? `dist${url}` : `dist${url}index.html`);

// The built page at a URL such as '/', '/technology/' or '/404.html', as a cheerio $.
export const load = (url) => cheerio(readFileSync(file(url), 'utf8'));

// Whether a page has been built yet (later phases add most of them).
export const exists = (url) => existsSync(file(url));

// The old addresses' forwarding pages (content 3.3; src/site/_data/forwards.json): not pages of the
// site, so pages() leaves them out, as it does the preview cards.
export const FORWARD_FILES = new Set(JSON.parse(readFileSync('src/site/_data/forwards.json', 'utf8'))
  .map((f) => `${f.from.replace(/^\//, '').replace(/\/?$/, '/')}index.html`));

// Every built page's URL. 404.html is not an index.html, so it is left out unless asked for. The
// preview cards under /_social/ and the forwarding pages are not pages of the site, so they are never read.
export function pages({ include404 = false } = {}) {
  const urls = readdirSync('dist', { recursive: true })
    .filter((f) => f === 'index.html' || f.endsWith('/index.html'))
    .filter((f) => !f.startsWith('_social/') && !FORWARD_FILES.has(f))
    .map((f) => `/${f.slice(0, -'index.html'.length)}`)
    .sort();
  if (include404 && existsSync('dist/404.html')) urls.push('/404.html');
  return urls;
}

// Town names the company's pages keep out of their words (R2: places are named by state).
export const TOWNS = ['Udaipur', 'Bhopal', 'Jamshedpur', 'Bilaspur', 'Nandurbar', 'Nagpur', 'Dhule', 'Chandrapur', 'Mumbai', 'Valsad', 'Kothagudem', 'Hyderabad', 'Mysore', 'Gudalur'];
