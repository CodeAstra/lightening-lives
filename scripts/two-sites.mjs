// Puts two versions of the site at one address, for the client to compare (29 December 2026, the user):
//   /           the version on the branch MAIN, exactly as it was built there (that branch's docs/)
//   /nextgen/   this branch's version (dist/)
// They are versions of one source, so they are not merged: a merge would leave one of them. To bring in a newer MAIN, deploy it on its
// own branch first (npm run deploy there, commit), then run npm run deploy here. PLACE is the one name to change for another address.
// npm run deploy uses this; tests/two-sites.test.mjs holds it to it.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

export const MAIN = 'chores/website-hero';
export const PLACE = '/nextgen/';
const DOMAIN = 'https://lighteninglives.in'; // site.json's: the pages' own full addresses (canonical, share cards)

const files = (dir, ending) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => e.isFile() && e.name.endsWith(ending)).map((e) => path.join(e.parentPath, e.name));
const change = (file, how) => { const was = readFileSync(file, 'utf8'); const is = how(was); if (is !== was) writeFileSync(file, is); };

// The commit MAIN stands at, here or on GitHub; null where this copy of the repository has neither.
export function commitOf(root, branch = MAIN) {
  for (const name of [branch, `origin/${branch}`]) {
    try { return execFileSync('git', ['rev-parse', '--verify', '--quiet', `${name}^{commit}`], { cwd: root, encoding: 'utf8' }).trim(); } catch { /* not here */ }
  }
  return null;
}

// A page moved from the root to a place under it: every address that starts at the root, in whatever holds it, and the page's own full
// addresses. It is kept out of search: the version at the root is the one to be found.
export function rebase(html, place = PLACE, domain = DOMAIN) {
  const start = /^\/(?!\/)/; const moved = (url) => url.replace(start, place);
  const page = html
    .replace(/(\s)([\w-]+)="([^"]*)"/g, (all, space, name, value) => {
      if (/srcset$/.test(name)) return `${space}${name}="${value.split(/(,\s+)/).map(moved).join('')}"`;
      return /^(href|src|action|poster|data-[\w-]+)$/.test(name) ? `${space}${name}="${moved(value)}"` : all;
    })
    .replace(/(content="\d+;\s*url=)\/(?!\/)/g, (all, before) => before + place)
    .replace(/(url\(["']?)\/(?!\/)/g, (all, before) => before + place)
    .replace(/<script>[\s\S]*?<\/script>/g, (script) => script.replace(/(["'])\/(?=[a-z])/g, (all, quote) => quote + place))
    .replaceAll(`${domain}/`, domain + place);
  return /<meta name="robots"/.test(page) ? page : page.replace('</title>', () => '</title>\n<meta name="robots" content="noindex">');
}

// A version from before the stylesheet and scripts were asked for by what is in them (?v=, eleventy.config.mjs; tests/cache.test.mjs) is
// given the same: without it a phone sets a page from after a deploy with a stylesheet from before it.
export function keepFresh(dir) {
  const pages = files(dir, '.html'); if (pages.some((f) => /site\.css\?v=/.test(readFileSync(f, 'utf8')))) return;
  const hash = createHash('sha256'); const parts = ['css', 'js'].map((kind) => path.join(dir, 'assets', kind));
  for (const part of parts) for (const name of readdirSync(part).sort()) hash.update(name).update(readFileSync(path.join(part, name)));
  const v = `?v=${hash.digest('hex').slice(0, 10)}`;
  for (const page of pages) change(page, (html) => html.replace(/("\/assets\/(?:css\/site\.css|js\/site[\w-]*\.js))"/g, (all, url) => `${url}${v}"`));
  for (const script of files(parts[1], '.js')) change(script, (code) => code.replace(/(["'`])(site-[\w-]+\.js)\1/g, (all, quote, name) => quote + name + v + quote));
}

// What is wrong with the two together: an address with no file, and a link from one version into the other.
export function faults(dir, place = PLACE, domain = DOMAIN) {
  const found = []; const isFile = (f) => existsSync(f) && statSync(f).isFile();
  const check = (raw, from) => {
    const url = raw.trim().replaceAll('&amp;', '&'); const own = url.startsWith(`${domain}/`) ? url.slice(domain.length) : url; if (!/^\/(?!\/)/.test(own)) return;
    const { pathname } = new URL(own, domain); const inside = path.relative(dir, from).startsWith(place.slice(1));
    if (inside !== pathname.startsWith(place)) found.push(`${path.relative(dir, from)}: "${raw}" leads into the other version`);
    else { const file = path.join(dir, decodeURIComponent(pathname)); if (!isFile(pathname.endsWith('/') ? path.join(file, 'index.html') : file)) found.push(`${path.relative(dir, from)}: "${raw}" has no file`); }
  };
  for (const page of files(dir, '.html')) {
    for (const [, name, value] of readFileSync(page, 'utf8').matchAll(/\s([\w-]+)="([^"]*)"/g)) {
      if (/srcset$/.test(name)) value.split(/,\s+/).forEach((one) => check(one.trim().split(/\s+/)[0], page));
      else if (/^(href|src|action|poster|data-[\w-]+)$/.test(name) || (name === 'content' && value.startsWith(`${domain}/`))) check(value, page);
    }
  }
  for (const sheet of files(dir, '.css')) for (const [, url] of readFileSync(sheet, 'utf8').matchAll(/url\(["']?([^)"']+)/g)) if (!/^(data:|#|https?:)/.test(url)) check(new URL(url, `${domain}/${path.relative(dir, sheet)}`).pathname, sheet);
  return found;
}

// GitHub Pages reads these at the root only; the share cards' pages are only photographed; and the old site's .php addresses lead to
// the version at the root.
const ROOT_ONLY = new Set(['CNAME', '.nojekyll', 'robots.txt', 'sitemap.xml', 'llms.txt', '404.html', '_social']);

export function combine({ root, from = 'dist', out, host }) {
  const commit = commitOf(root); if (!commit) throw new Error(`The branch ${MAIN} is not in this copy of the repository: git fetch origin ${MAIN}`);
  const next = path.resolve(root, from); if (!existsSync(path.join(next, 'index.html'))) throw new Error(`${from}/index.html is missing: the build did not finish.`);
  const tmp = mkdtempSync(path.join(tmpdir(), 'll-main-'));
  try {
    execFileSync('git', ['archive', '--format=tar', '-o', path.join(tmp, 'main.tar'), commit, 'docs'], { cwd: root }); execFileSync('tar', ['-xf', path.join(tmp, 'main.tar'), '-C', tmp]);
    if (!existsSync(path.join(tmp, 'docs/index.html'))) throw new Error(`${MAIN} has no built site in docs/.`);
    if (existsSync(path.join(tmp, 'docs', PLACE))) throw new Error(`${MAIN} has a page at ${PLACE} of its own.`);
    rmSync(out, { recursive: true, force: true }); mkdirSync(path.dirname(out), { recursive: true });
    try { renameSync(path.join(tmp, 'docs'), out); } catch { cpSync(path.join(tmp, 'docs'), out, { recursive: true }); }
  } finally { rmSync(tmp, { recursive: true, force: true }); }
  keepFresh(out);
  const under = path.join(out, PLACE); mkdirSync(under);
  for (const name of readdirSync(next)) if (!ROOT_ONLY.has(name) && !name.endsWith('.php')) cpSync(path.join(next, name), path.join(under, name), { recursive: true });
  for (const page of files(under, '.html')) change(page, (html) => rebase(html));
  change(path.join(under, 'site.webmanifest'), (json) => json.replace(/"\/(?!\/)/g, () => `"${PLACE}`));
  writeFileSync(path.join(out, 'CNAME'), `${host}\n`); writeFileSync(path.join(out, '.nojekyll'), '');
  const wrong = faults(out); if (wrong.length) throw new Error(`The two versions do not stand together:\n  ${wrong.slice(0, 20).join('\n  ')}${wrong.length > 20 ? `\n  and ${wrong.length - 20} more` : ''}`);
  return { commit, out };
}
