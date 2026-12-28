// Draws the home opening's red blood cells (scripts/cells/scene.js) to src/assets/cells/: each cell in
// focus, and the near and far ones already out of focus, so the page blurs nothing itself.
//   node scripts/cell-stills.mjs     (needs agent-browser)
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'src/assets/cells');
const tmp = mkdtempSync(path.join(tmpdir(), 'll-cells-'));
const session = 'll-cells';
const browser = (args, input) => execFileSync('agent-browser', ['--session', session, ...args], { input, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });

// name, what it is, how it is turned, its width in the page's largest use, and its blur at that width.
const CELLS = [
  { name: 'sickle', kind: 'sickle', tilt: [-0.35, 0.5, 0.5], widths: [900, 480] },
  { name: 'round-a', kind: 'round', tilt: [-0.75, 0.42, 0], seed: 1, widths: [900, 480] },
  { name: 'round-b', kind: 'round', tilt: [0.62, -0.7, 0], seed: 4, widths: [560, 320] },
  { name: 'round-c', kind: 'round', tilt: [-1.22, 0.25, 0.3], seed: 7, widths: [560, 320] },
  { name: 'round-d', kind: 'round', tilt: [0.25, 0.35, 0], seed: 2, widths: [560, 320] },
  { name: 'far-a', kind: 'round', tilt: [-0.5, -0.6, 0], seed: 5, widths: [240], blur: 7 },
  { name: 'far-b', kind: 'round', tilt: [1.1, 0.4, 0], seed: 3, widths: [240], blur: 7 },
  { name: 'near-a', kind: 'round', tilt: [-0.9, -0.35, 0.2], seed: 6, widths: [640], blur: 22 },
];

const { outputFiles } = await esbuild.build({ entryPoints: [path.join(root, 'scripts/cells/scene.js')], bundle: true, minify: true, format: 'iife', write: false });
writeFileSync(path.join(tmp, 'index.html'), `<!doctype html><meta charset="utf-8"><title>cells</title><script>${outputFiles[0].text.replaceAll('</script', '<\\/script')}</script>`);
mkdirSync(out, { recursive: true });
try {
  browser(['open', `file://${path.join(tmp, 'index.html')}`]);
  for (const cell of CELLS) {
    const { name, widths, blur = 0, ...draw } = cell;
    const url = JSON.parse(browser(['eval', '--stdin'], `window.drawCell(${JSON.stringify(draw)})`).trim());
    const png = Buffer.from(url.split(',')[1], 'base64');
    const cut = await sharp(png).trim({ threshold: 1 }).toBuffer();
    for (const width of widths) {
      let image = sharp(await sharp(cut).resize({ width }).toBuffer());
      if (blur) {
        const pad = blur * 3;
        image = sharp(await image.extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer()).blur(blur);
      }
      const info = await image.webp({ quality: 86, alphaQuality: 92 }).toFile(path.join(out, `${name}-${width}.webp`));
      console.log(`  ${name}-${width}.webp  ${info.width} by ${info.height}, ${Math.round(info.size / 1024)} KB`);
    }
  }
} finally {
  try { browser(['close']); } catch { /* already closed */ }
  rmSync(tmp, { recursive: true, force: true });
}
