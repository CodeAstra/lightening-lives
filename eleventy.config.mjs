import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { icon, brand } from './src/lib/icons.mjs';
import { upcoming } from './src/lib/announcements.mjs';
import { keepLastWords, titleCasePage } from './src/lib/title-case-page.mjs';
import { photoGroups } from './src/lib/photo-groups.mjs';
import { yearInIndia } from './src/lib/year.mjs';
// Eleventy builds the pages from src/site into dist/. Everything in src/assets (the logo, pictures,
// type, and the stylesheet and scripts that scripts/build.mjs compiles) is copied to dist/assets.

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ 'src/assets': 'assets' });
  // The stylesheet and scripts are rebuilt into src/assets while `npm run dev` runs; watch them, so the
  // copy in dist/ (which the dev server serves) follows without a restart.
  eleventyConfig.addWatchTarget('src/assets/css/');
  eleventyConfig.addWatchTarget('src/assets/js/');
  // The browser looks for these at the site's root.
  eleventyConfig.addPassthroughCopy({
    'src/site/favicon.svg': 'favicon.svg',
    'src/site/favicon.ico': 'favicon.ico',
    'src/site/site.webmanifest': 'site.webmanifest',
  });

  // Every page uses the one layout unless it names another.
  eleventyConfig.addGlobalData('layout', 'layout.njk');
  eleventyConfig.addGlobalData('buildYear', () => yearInIndia()); // the footer's copyright year (src/lib/year.mjs)

  // A page marked draft: true is written but not published: it is left out of the build.
  eleventyConfig.addPreprocessor('drafts', '*', (data) => {
    if (data.draft) return false;
  });

  // picture.njk names a photograph npm run images has not written: stop the build rather than
  // publish an empty srcset.
  eleventyConfig.addShortcode('icon', icon); // {% icon "name" %} or {% icon "name", "Label" %}: a Lucide icon, inline (src/lib/icons.mjs)
  eleventyConfig.addShortcode('brand', brand); // {% brand "linkedin" %}: a social mark
  // The hero's announcements still to come or running (src/lib/announcements.mjs); the dev server
  // previews the latest when none is.
  // The stylesheet and the script keep their names, and GitHub Pages lets a browser keep a file for ten minutes, so each is asked for
  // by what is in them: a page from after a deploy is never set with a stylesheet from before it (tests/cache.test.mjs).
  let version;
  eleventyConfig.on('eleventy.before', () => { version = undefined; });
  eleventyConfig.addFilter('versioned', (url) => {
    if (!version) {
      const hash = createHash('sha256');
      for (const dir of ['css', 'js']) for (const name of readdirSync(new URL(`./src/assets/${dir}/`, import.meta.url)).sort()) hash.update(name).update(readFileSync(new URL(`./src/assets/${dir}/${name}`, import.meta.url)));
      version = hash.digest('hex').slice(0, 10);
    }
    return `${url}?v=${version}`;
  });
  eleventyConfig.addFilter('upcoming', (items) => upcoming(items, Date.now(), process.env.ELEVENTY_RUN_MODE === 'serve'));
  // Where an old address's forwarding page is written: /partnerships/ → partnerships/index.html, and an
  // old .php address as a folder of its name (content 3.3), which GitHub Pages serves at /x.php/.
  eleventyConfig.addFilter('forwardPath', (from) => `${from.replace(/^\//, '').replace(/\/?$/, '/')}index.html`);
  // A news article's date as it reads: 14 October 2026.
  eleventyConfig.addFilter('newsDate', (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }));
  eleventyConfig.addFilter('where', (list, key, value) => (list ?? []).filter((item) => item[key] === value)); // the items whose key has the value (Our work's sites by state)
  eleventyConfig.addFilter('photoGroups', photoGroups); // Our work's photographs in threes, each whole (src/lib/photo-groups.mjs)
  eleventyConfig.addFilter('unknownImage', (name) => {
    throw new Error(`picture(): no image "${name}" in src/site/_data/images.json (run npm run images)`);
  });

  // The footer credits what its page shows: a photograph whose file the page's body names, and the
  // map's outline where the page draws the map. The company's own pictures (box-, person-) are not
  // stand-ins: they are never credited, so a page that shows only those has no credits and no
  // "representative" line.
  const own = (row) => /^(box|person|work)-/.test(row.basename);
  eleventyConfig.addFilter('creditsFor', (rows, html = '') =>
    rows.filter((row) => !own(row) && (row.basename === 'map-india' ? /\sdata-map[\s>]/.test(html) : html.includes(`/assets/img/${row.basename}-`))));

  // Every credit but the company's own pictures: the Terms page's list.
  eleventyConfig.addFilter('photographsAndMap', (rows) => rows.filter((row) => !own(row)));
  // The rows that are representative photographs (the map's outline is data, not a photograph).
  eleventyConfig.addFilter('photographs', (rows) => rows.filter((row) => row.basename !== 'map-india' && !own(row)));

  // Preview cards (src/site/_social/card.njk): one per page but the home page, named by the page's
  // whole path: /solutions/sickle-cell-anaemia/ → solutions-sickle-cell-anaemia.
  eleventyConfig.addFilter('socialSlug', (url) => url.replace(/^\/|\/$/g, '').replace(/\//g, '-'));
  eleventyConfig.addCollection('cardable', (api) =>
    api.getAll().filter((item) => item.url && item.url !== '/' && item.url.endsWith('/') && !item.data.eleventyExcludeFromCollections));

  // R1: a paragraph over 60 words is split into two at the sentence boundary that leaves the halves
  // most even, its words unchanged (a bio in team.json, About and Team). A full stop after a title
  // or an initial ("Dr.", "J.C.") does not end a sentence.
  const wordCount = (s) => s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  eleventyConfig.addFilter('paragraphs', (paras = []) => paras.flatMap((p) => {
    if (wordCount(p) <= 60) return [p];
    let best = null;
    for (const m of p.matchAll(/[.?!]\s+(?=[A-Z])/g)) {
      const before = p.slice(0, m.index + 1);
      if (/(?:\b(?:Dr|Mr|Mrs|Ms|Prof|St|No)|\b[A-Z](?:\.[A-Z])*)\.$/.test(before)) continue;
      const worst = Math.max(wordCount(before), wordCount(p.slice(m.index + m[0].length)));
      if (!best || worst < best.worst) best = { worst, at: m.index + 1, next: m.index + m[0].length };
    }
    return best ? [p.slice(0, best.at), p.slice(best.next)] : [p];
  }));

  // The bracket rule (Global Constraints): a "[TBC: …]", "[PLACEHOLDER: …]" or "[CONFIRM: …]" note never renders.
  // unbracket strips it from a string and keeps the sentence before it; bracketless does that to
  // each entry of a list (to the entry's own key, when the entries are objects: a row's "body", a
  // chip's "text") and leaves out an entry that was only a bracket.
  const BRACKET = /\s*\[(?:TBC|PLACEHOLDER|CONFIRM)\b[^\]]*\]/g;
  const unbracket = (s) => (typeof s === 'string' ? s.replace(BRACKET, '').trim() : s);
  eleventyConfig.addFilter('unbracket', unbracket);
  eleventyConfig.addFilter('bracketless', (list, key) => (list || [])
    .map((entry) => (key ? { ...entry, [key]: unbracket(entry[key]) } : unbracket(entry)))
    .filter((entry) => (key ? entry[key] : entry)));

  // A button that opens the enquiry form (src/site/_data/enquire.json; main.js, initEnquire): its
  // attributes, from what it knows, { who, condition, topic }. Without script it is a link to Contact
  // carrying the same; with it, the form opens in a dialog where the reader is, filled in. A key that
  // enquire.json does not know stops the build, naming it.
  const ENQUIRE = JSON.parse(readFileSync(new URL('./src/site/_data/enquire.json', import.meta.url), 'utf8'));
  eleventyConfig.addFilter('enquire', (opts = {}) => {
    const query = [];
    const data = [];
    for (const [key, list, param] of [['who', 'who', 'enquiry'], ['condition', 'conditions', 'condition'], ['topic', 'topics', 'topic']]) {
      const value = opts[key];
      if (!value) continue;
      if (!ENQUIRE[list][value]) throw new Error(`enquire: no ${key} "${value}" in src/site/_data/enquire.json`);
      query.push(`${param}=${encodeURIComponent(value)}`);
      data.push(`data-${key === 'who' ? 'enquire' : key}="${value}"`);
    }
    if (!opts.who) data.unshift('data-enquire=""');
    return `href="/contact/${query.length ? `?${query.join('&amp;')}` : ''}" ${data.join(' ')}`;
  });

  // A test page's required front matter (condition, test, who, closing): a page missing one stops
  // the build, naming the page and the key, instead of printing an empty heading or list.
  // A kit of kits.json by its id ("kit-sca" | kit(kits)): Solutions' sheets and the condition pages. An unknown id stops the build.
  eleventyConfig.addFilter('kit', (id, kits) => {
    const found = kits.families.flatMap((f) => f.kits).find((k) => k.id === id);
    if (!found) throw new Error(`kits.json has no kit "${id}"`);
    return found;
  });
  eleventyConfig.addFilter('required', (value, key, inputPath) => {
    if (value === undefined || value === null || value === '' || (typeof value === 'object' && !Object.keys(value).length)) {
      throw new Error(`${inputPath}: front matter "${key}" is required by test-page.njk`);
    }
    return value;
  });

  // The site's public pages, in address order: what the sitemap and llms.txt list and breadcrumbs
  // name. Drafts are never built; the 404 page (/404.html) and the preview cards are not pages of
  // their own address.
  eleventyConfig.addCollection('publicPages', (api) =>
    api.getAll().filter((item) => item.url && item.url.endsWith('/') && !item.url.startsWith('/_social/')).sort((a, b) => a.url.localeCompare(b.url)));
  // An inner page's BreadcrumbList items: Home, then each step of its own path that is a page with a
  // name (content 3.1, its front matter name). tests/seo.test.mjs pins every public page's name.
  eleventyConfig.addFilter('breadcrumbs', (items, url, domain) => {
    const crumbs = [{ url: '/', name: 'Home' }];
    let path = '/';
    for (const step of url.split('/').filter(Boolean)) {
      path += `${step}/`;
      const name = items.find((item) => item.url === path)?.data.name;
      if (name) crumbs.push({ url: path, name });
    }
    return crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: domain + c.url }));
  });
  // A sitemap's lastmod: the day, as YYYY-MM-DD.
  eleventyConfig.addFilter('isoDay', (date) => new Date(date).toISOString().slice(0, 10));

  // Analytics (decision D5): site.json's analytics is null, or { provider, token }. A provider is used
  // only once its token is set; it must count visits without cookies, since the site has no consent
  // banner. Cloudflare Web Analytics is the one provider so far; another name stops the build.
  const ANALYTICS = {
    cloudflare: { name: 'Cloudflare Web Analytics', src: 'https://static.cloudflareinsights.com/beacon.min.js', attrs: (token) => ({ 'data-cf-beacon': JSON.stringify({ token }) }) },
  };
  eleventyConfig.addFilter('analytics', (config) => {
    if (!config || !config.token) return null;
    const provider = ANALYTICS[config.provider];
    if (!provider) throw new Error(`site.json analytics: no provider "${config.provider}" (known: ${Object.keys(ANALYTICS).join(', ')})`);
    return { name: provider.name, src: provider.src, attrs: provider.attrs(config.token) };
  });

  // Every title on every page in title case (src/lib/title-case-page.mjs).
  eleventyConfig.addTransform('titles', (content, outputPath) => (String(outputPath).endsWith('.html') ? keepLastWords(titleCasePage(content)) : content));

  eleventyConfig.setServerOptions({ port: 8080 });

  return {
    dir: { input: 'src/site', output: 'dist', includes: '_includes', data: '_data' },
    htmlTemplateEngine: 'njk',
    markdownTemplateEngine: 'njk',
  };
}
