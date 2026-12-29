// Prints CUT for src/js/site/step-objects.js: where scripts/paper-stills.mjs cuts each step's finished picture, so that the live
// picture on Technology looks at the same part of the table (steps.js). Run it after a step's finished picture has changed, with
// npm run paper -- drawings.   node scripts/paper/step-views.mjs      (needs agent-browser, as paper-stills.mjs does)
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tmp = mkdtempSync(path.join(tmpdir(), 'll-step-views-'));
const browser = (args, input) => execFileSync('agent-browser', ['--session', process.env.LL_SESSION || 'll-step-views', ...args], { input, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
try {
  const { outputFiles: [bundle] } = await esbuild.build({ stdin: { contents: "import { draw } from './scripts/paper/drawings.mjs'; import { STEPS } from './src/js/site/step-objects.js'; window.STEPS = STEPS; window.drawing = draw;", resolveDir: root }, bundle: true, format: 'iife', write: false });
  writeFileSync(path.join(tmp, 'views.html'), '<!doctype html><meta charset="utf-8"><title>views</title><script>' + bundle.text.replaceAll('</script', '<\\/script') + '</script>');
  browser(['open', 'file://' + path.join(tmp, 'views.html')]); const cut = [];
  for (const name of JSON.parse(JSON.parse(browser(['eval', '--stdin'], 'JSON.stringify(window.STEPS)').trim()))) {
    const url = JSON.parse(browser(['eval', '--stdin'], 'window.drawing(' + JSON.stringify(name) + ', 2400)').trim());
    const { info } = await sharp(Buffer.from(url.split(',')[1], 'base64')).trim({ threshold: 4 }).toBuffer({ resolveWithObject: true }); // as paper-stills.mjs cuts it
    cut.push(name + ': [' + [-info.trimOffsetLeft, -info.trimOffsetTop, info.width, info.height].join(', ') + ']');
  }
  console.log('export const CUT = { ' + cut.join(', ') + ' };');
} finally {
  try { browser(['close']); } catch { /* already closed */ }
  rmSync(tmp, { recursive: true, force: true });
}
