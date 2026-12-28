// Captures each kit's 3D box at rest (src/js/kits/viewer.js) as the box picture the kit cards show: src/images-src/box-render-<kit>.png; and the same box cut to
// its own edges and shadow for the opening's lineup: src/images-src/box-lineup-<kit>.png.
//   npm run build && node scripts/serve.mjs 8090 & npm run kit-stills     (needs agent-browser)
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = process.argv[2] || 'http://localhost:8090/';
const session = 'll-kit-stills';
const browser = (...args) => execFileSync('agent-browser', ['--session', session, ...args], { encoding: 'utf8' });
// agent-browser prints the result as JSON; a string result that is itself JSON is read once more.
const run = (js) => {
  const out = JSON.parse(execFileSync('agent-browser', ['--session', session, 'eval', '--stdin'], { input: js, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).trim());
  if (typeof out !== 'string') return out;
  try { return JSON.parse(out); } catch { return out; }
};

// Solutions shows pictures, not the 3D stages (client review, 5 November 2026), so the stages are put on
// the page here, from kits.json, and the viewer's own bundle draws them. A second argument names the
// kits to take (hbe,hbd,dmd); without it, all of them.
const all = JSON.parse(readFileSync(path.join(root, 'src/site/_data/kits.json'), 'utf8')).families.flatMap((f) => f.kits.map((k) => k.model));
const only = process.argv[3]?.split(',');
const models = all.filter((m) => !only || only.includes(m.kit));

browser('set', 'viewport', '1440', '900');
browser('open', `${site}solutions/?kit-stills=${Date.now()}`);
run(`(() => {
  const main = document.querySelector('main');
  main.replaceChildren(...${JSON.stringify(models)}.map((m) => { const s = document.createElement('div'); s.dataset.kit3d = JSON.stringify(m); s.style.cssText = 'width:600px;height:480px'; return s; }));
  const viewer = document.createElement('script'); viewer.type = 'module'; viewer.src = '/assets/js/site-kits.js'; document.body.append(viewer);
  return 1;
})()`);
browser('wait', '1500');
// Bring every stage into view so each draws, then wait for all of them.
run(`(async () => { for (const s of document.querySelectorAll('[data-kit3d]')) { s.scrollIntoView({ block: 'center' }); await new Promise((r) => setTimeout(r, 600)); } return 1; })().then(String)`);
for (let i = 0; i < 40; i += 1) {
  if (Number(run(`Object.keys(window.llKits || {}).length`)) === models.length) break;
  browser('wait', '300');
}
const kits = run(`Object.keys(window.llKits || {})`);
if (!models.length || kits.length !== models.length) {
  console.error(`kit-stills: drew ${kits.length} of ${models.length} kits. Nothing was written.`);
  browser('close');
  process.exit(1);
}
for (const kit of kits) {
  const url = run(`window.llKits[${JSON.stringify(kit)}](960, 768)`);
  const file = path.join(root, `src/images-src/box-render-${kit}.png`);
  const png = Buffer.from(url.split(',')[1], 'base64');
  writeFileSync(file, png);
  console.log(`  ${path.relative(root, file)}`);
  const lineup = path.join(root, `src/images-src/box-lineup-${kit}.png`);
  await sharp(await sharp(png).trim({ threshold: 1 }).toBuffer()).extend({ top: 6, bottom: 6, left: 6, right: 6, background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(lineup);
  console.log(`  ${path.relative(root, lineup)}`);
}
browser('close');
