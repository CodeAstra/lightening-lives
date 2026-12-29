// The pages' source keeps its words as they are written; eleventy.config.mjs runs titleCasePage over
// each built page, so every title follows one rule (title-case.mjs), a new one included.
import { load } from 'cheerio/slim';
import { titleCase } from './title-case.mjs';

// What counts as a title: headings, the menu and footer, buttons, tabs, and the names on cards, rows
// and tables. Paragraphs, captions, text links and questions stay as sentences.
const TITLES = [
  'title', 'h1', 'h2', 'h3', 'h4', '.label', '.kicker', '.notice-h', '.nav-link', '.foot-h', '.foot-link', '.btn', '.tab', 'summary', 'th', 'dt',
  '.cred-text', '.kit-proof', '.kit-act', '.kit-more', '.door-go', '.link:not(p .link, dd .link)', '.lineup-more a', '.tcard-role', '.bio-role', '.founder-role', '.spots strong', '.model-phase', '.family-sub', 'a:has(> .family-code) > span', '.work-kind', '.work-title', '.door-who',
  '.kit-condition', '.kit-ask .kit-name', '.lineup-condition', '.lineup-family-h', '.next-tag', '.fm-condition', '.field-story-tags span',
  '.field-led-h', '.develop-when-h', 'li > span > b', 'li > div > b',
].join(', ');

// The page's HTML with its titles in title case: only those letters change, in place.
export function titleCasePage(html) {
  const $ = load(html, { xml: { xmlMode: false, decodeEntities: false, withStartIndices: true, withEndIndices: true } });
  const edits = new Map();
  $(TITLES).each((_, el) => {
    if ($(el).text().trim().endsWith('?') && el.name === 'summary') return;
    const nodes = [];
    const walk = (node) => {
      if (node.type === 'text') nodes.push(node);
      else if (!['svg', 'script', 'style'].includes(node.name)) (node.children ?? []).forEach(walk);
    };
    walk(el);
    const cased = titleCase(nodes.map((n) => n.data).join('\n')).split('');
    let at = 0;
    for (const n of nodes) {
      const next = cased.slice(at, at + n.data.length).join('');
      if (next !== n.data) edits.set(n.startIndex, [n.data, next]);
      at += n.data.length + 1;
    }
  });
  let out = html;
  for (const [start, [from, to]] of edits) {
    if (html.slice(start, start + from.length) !== from) throw new Error(`title case: "${from.trim()}" is not where the parser found it`);
    out = out.slice(0, start) + to + out.slice(start + to.length);
  }
  return out.replace(/(<meta property="og:title" content=")([^"]*)/, (_, tag, title) => tag + titleCase(title));
}
