// The pages' source keeps its words as they are written; eleventy.config.mjs runs titleCasePage over
// each built page, so every title follows one rule (title-case.mjs), a new one included.
import { load } from 'cheerio/slim';
import { titleCase } from './title-case.mjs';

// What counts as a title: headings, the menu and footer, buttons, tabs, and the names on cards, rows
// and tables. Paragraphs, captions, text links and questions stay as sentences.
const TITLES = [
  'title', 'h1', 'h2', 'h3', 'h4', '.label', '.kicker', '.notice-h', '.nav-link', '.foot-h', '.foot-link', '.btn', '.tab', 'summary', 'th', 'dt',
  '.cred-text', '.kit-proof', '.kit-act', '.kit-more', '.door-go', '.link:not(p .link, dd .link)', '.tcard-role', '.bio-role', '.founder-role', '.rail-name', '.model-phase', '.family-sub', 'a:has(> .family-code) > span', '.work-kind', '.work-title', '.door-who',
  '.kit-condition', '.kit-ask .kit-name', '.fm-condition', '.field-story-tags span',
  '.field-led-h', '.develop-when-h', '.lost .action', 'li > span > b', 'li > div > b',
].join(', ');

// A title or a paragraph never ends on one short word by itself: the space before its last word does not break. Browsers that balance
// their lines do this already, but Safari does so only since iOS 17.5 for titles and iOS 26 for text (31 December 2026).
const LAST = /(\S)[ \n]+(\S+\s*)$/;
const HARD = String.fromCharCode(160); // a space that does not break
export function keepLastWords(html) {
  const $ = load(html, { xml: { xmlMode: false, decodeEntities: false, withStartIndices: true, withEndIndices: true } });
  const edits = new Map();
  const keep = (node, most) => { // two long words may part, or a narrow column would have to cut them
    if (node?.type !== 'text') return;
    const words = node.data.trim().split(/\s+/);
    if (words.length < 4 || words.slice(-2).join(' ').replace(/&\w+;/g, '-').length > most) return;
    edits.set(node.startIndex, [node.data, node.data.replace(LAST, (_, a, b) => a + HARD + b)]);
  };
  $('main :is(h1, h2, h3), main .h-line, main .h-mark, main p, main li, main dd, main figcaption, main .cred-text').each((_, el) => {
    const most = ['p', 'li', 'dd', 'figcaption'].includes(el.name) ? 14 : 18;
    const nodes = el.children.filter((n) => n.type !== 'comment' && !(n.type === 'text' && !n.data.trim()));
    keep(nodes.at(-1), most); // what it ends on, if that is its own words and not a link or a mark
    const next = nodes.findIndex((n) => n.attribs?.class?.split(' ').includes('h-mark')); if (next > 0) keep(nodes[next - 1], most); // and its first weight, which has lines of its own
  });
  // A title's second weight has a line of its own where the first ends a sentence or a clause: a sentence to a line on every page (the
  // user, 28 December 2026). Where the first weight runs on into it ("At a Glance"), or is several short sentences, it stays in the line.
  $('main h2 > .h-mark').each((_, el) => {
    const first = el.prev?.type === 'text' ? el.prev.data.trim() : '';
    if (/^[^.]+[.,]$/.test(first) && !$(el.parent).is('.album-h')) edits.set(el.startIndex, ['<span class="h-mark">', '<span class="h-mark h-own">']);
  });
  return inPlace(html, edits);
}

// The page with some of its text changed, each change named by where it starts.
function inPlace(html, edits) {
  let out = ''; let at = 0;
  for (const [start, [from, to]] of [...edits].sort((a, b) => a[0] - b[0])) {
    if (html.slice(start, start + from.length) !== from) throw new Error(`titles: "${from.trim()}" is not where the parser found it`);
    out += html.slice(at, start) + to; at = start + from.length;
  }
  return out + html.slice(at);
}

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
  return inPlace(html, edits).replace(/(<meta property="og:title" content=")([^"]*)/, (_, tag, title) => tag + titleCase(title));
}
