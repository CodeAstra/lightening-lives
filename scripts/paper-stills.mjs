// Draws the site's paper (DESIGN.md, "Paper") into src/assets/paper:
//   node scripts/paper-stills.mjs            the grain, the torn edge, and each cut piece finished (fold.js draws them)
//   node scripts/paper-stills.mjs slides     only the objects of the home page's slides, at rest (hero-objects.js draws them)
//   node scripts/paper-stills.mjs drawings   only Solutions' drawings, for the tests that have no box yet (scripts/paper/drawings.mjs)
//   node scripts/paper-stills.mjs kits       only Solutions' boxes standing together, and the small copies of their print (src/js/site/boxes.js)
//   node scripts/paper-stills.mjs conditions  only the openings in the round: cells-thal, cells-sickle, nerve-muscle, partners, reach (src/js/site/conditions.js)
//   node scripts/paper-stills.mjs sheets     the home page's opening sheet too, wide, tall and for a phone; about four
//                                            minutes on a laptop's graphics chip (scripts/paper/sheet.html, a path tracer)
// Needs agent-browser: npm i -g agent-browser && agent-browser install
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
import sharp from 'sharp';
import { edge, grain } from './paper/textures.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'src/assets/paper');
const tmp = mkdtempSync(path.join(tmpdir(), 'll-paper-'));
const browser = (args, input) => execFileSync('agent-browser', ['--session', process.env.PAPER_SESSION ?? 'll-paper-stills', ...args], { input, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const run = (js) => JSON.parse(browser(['eval', '--stdin'], js).trim());
const png = (url) => Buffer.from(url.split(',')[1], 'base64');
const told = (name, info) => console.log(`  ${name}  ${info.width} by ${info.height}, ${Math.round(info.size / 1024)} KB`);

// The opening's sheet: its size, what part of the drawing it shows, where it is torn, and the round cells pressed into it
// (x, y, radius, and a number that makes each uneven in its own way).
const SHEET = { spp: 170, tile: 300, relief: 0.045, sunR: 0.15, tilt: 0.14, grain: 1, elev: 33, az: -136, colA: '#FBD0AE', colB: '#FDF1E4', colS: '#3C78BE', base: 0.4, shape: [0.72, 0.72, 0.06, 0.2], arc: [-60, -60, 1, 0], arc2: [1.08, 0.56, 1.15, 1.05] };
const SHEETS = {
  'home-wide': { w: 3240, h: 1543, view: [18.9, 9], edge: 8.42, cells: [[11.7, 1.6, 1.25, 0.4], [17.75, 1.5, 1.55, 2], [12, 6.45, 1.35, 3.1], [17.9, 6.3, 1.2, 1.2], [7.6, 7.9, 1.1, 4], [1.6, 6.9, 1.3, 5]] },
  'home-tab': { w: 1720, h: 2150, view: [9.6, 12], edge: 11.42, cells: [[1.9, 2.3, 1.35, 0.4], [8.3, 2, 1.35, 2], [1.5, 6.3, 1.1, 3.1], [8.4, 6.6, 1.2, 1.2]] },
  'home-phone': { w: 1170, h: 2412, view: [6.5, 13.4], edge: 12.72, cells: [[0.95, 2.2, 1.15, 0.4], [5.75, 1.75, 1.05, 2], [0.6, 4.7, 0.85, 3.1], [6.15, 4.75, 0.95, 1.2]] },
};

mkdirSync(out, { recursive: true });
try {
  // Solutions' drawings: drawing-<name>, three wide by two high as a box's picture is.
  if (process.argv[2] === undefined || process.argv[2] === 'drawings') {
    const { outputFiles: [bundle] } = await esbuild.build({ stdin: { contents: "import { draw, NAMES } from './scripts/paper/drawings.mjs'; window.NAMES = NAMES; window.drawing = draw;", resolveDir: root }, bundle: true, format: 'iife', write: false });
    writeFileSync(path.join(tmp, 'drawings.html'), `<!doctype html><meta charset="utf-8"><title>drawings</title><script>${bundle.text.replaceAll('</script', '<\\/script')}</script>`);
    browser(['open', `file://${path.join(tmp, 'drawings.html')}`]);
    for (const name of JSON.parse(run('JSON.stringify(window.NAMES)'))) {
      const drawn = await sharp(await sharp(png(run(`window.drawing(${JSON.stringify(name)}, 2400)`))).trim({ threshold: 4 }).toBuffer()).resize(2352, 1568, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).extend({ top: 16, bottom: 16, left: 24, right: 24, background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer(); // as large as its place allows
      for (const width of [1200, 640]) told(`drawing-${name}-${width}.webp`, await sharp(drawn).resize(width).webp({ quality: 84, alphaQuality: 88, effort: 6 }).toFile(path.join(out, `drawing-${name}-${width}.webp`)));
    }
  }
  // Solutions' opening: the boxes together, cut-kits, and each printed face it shows, at the size it is shown.
  if (process.argv[2] === undefined || process.argv[2] === 'kits') {
    const { outputFiles: [bundle] } = await esbuild.build({ stdin: { contents: "import { boxes, FAMILY } from './src/js/site/boxes.js'; window.FAMILY = FAMILY; window.kits = async (faces, size) => { const c = document.createElement('canvas'); const p = boxes(c, { preserveDrawingBuffer: true, failIfMajorPerformanceCaveat: false, from: (kit, side) => faces[kit + '-' + side] }); await p.ready; p.size(size); p.draw(Infinity); return c.toDataURL('image/png'); };", resolveDir: root }, bundle: true, format: 'iife', write: false });
    writeFileSync(path.join(tmp, 'kits.html'), `<!doctype html><meta charset="utf-8"><title>kits</title><script>${bundle.text.replaceAll('</script', '<\\/script')}</script>`);
    browser(['open', `file://${path.join(tmp, 'kits.html')}`]);
    mkdirSync(path.join(out, 'kits'), { recursive: true }); const faces = {};
    for (const { kit, faces: sides } of JSON.parse(run('JSON.stringify(window.FAMILY)'))) for (const side of sides) {
      const print = sharp(path.join(root, 'src/assets/kits', kit, `${side}.webp`)); faces[`${kit}-${side}`] = `data:image/png;base64,${(await print.clone().png().toBuffer()).toString('base64')}`;
      told(`kits/${kit}-${side}.webp`, await print.resize({ width: side === 'right' ? 420 : 720, withoutEnlargement: true }).webp({ quality: 80, effort: 6 }).toFile(path.join(out, 'kits', `${kit}-${side}.webp`)));
    }
    const drawn = png(run(`window.kits(${JSON.stringify(faces)}, 2400)`));
    for (const width of [1200, 640]) told(`cut-kits-${width}.webp`, await sharp(drawn).resize(width).webp({ quality: 84, alphaQuality: 88, effort: 6 }).toFile(path.join(out, `cut-kits-${width}.webp`)));
  }
  // A condition's opening: cut-<name>, drawn at twice the largest size and made smaller, so an edge is smooth at every width.
  if (process.argv[2] === undefined || process.argv[2] === 'conditions') {
    const { outputFiles: [bundle] } = await esbuild.build({ stdin: { contents: "import { scene, NAMES } from './src/js/site/conditions.js'; window.NAMES = NAMES; window.condition = (name, size) => { const c = document.createElement('canvas'); const p = scene(c, name, { preserveDrawingBuffer: true, failIfMajorPerformanceCaveat: false }); p.size(size); p.draw(Infinity); const url = c.toDataURL('image/png'); p.dispose(); return url; };", resolveDir: root }, bundle: true, format: 'iife', write: false });
    writeFileSync(path.join(tmp, 'conditions.html'), `<!doctype html><meta charset="utf-8"><title>conditions</title><script>${bundle.text.replaceAll('</script', '<\\/script')}</script>`);
    browser(['open', `file://${path.join(tmp, 'conditions.html')}`]);
    for (const name of JSON.parse(run('JSON.stringify(window.NAMES)'))) {
      const drawn = png(run(`window.condition(${JSON.stringify(name)}, 3600)`));
      for (const width of [1800, 1200, 640]) told(`cut-${name}-${width}.webp`, await sharp(drawn).resize(width).webp({ quality: 86, alphaQuality: 90, effort: 6 }).toFile(path.join(out, `cut-${name}-${width}.webp`)));
    }
  }
  if (!['drawings', 'kits', 'conditions'].includes(process.argv[2])) {
  // The home page's slides: slide-<object>, and the opening's wide and tall.
  const objects = await esbuild.build({ stdin: { contents: `import { stage, OBJECTS, SHEETS } from './src/js/site/hero-objects.js'; const s = stage({ failIfMajorPerformanceCaveat: false }); window.OBJECTS = OBJECTS; window.object = (name, size, tall) => { const c = document.createElement('canvas'); c.width = c.height = size; s.draw(name, c, Infinity, 0, 0, SHEETS[name], tall); return c.toDataURL('image/png'); };`, resolveDir: root }, bundle: true, format: 'iife', write: false });
  writeFileSync(path.join(tmp, 'objects.html'), `<!doctype html><meta charset="utf-8"><title>objects</title><script>${objects.outputFiles[0].text.replaceAll('</script', '<\\/script')}</script>`);
  browser(['open', `file://${path.join(tmp, 'objects.html')}`]);
  for (const name of JSON.parse(run('JSON.stringify(window.OBJECTS)'))) for (const tall of name === 'opening' ? [false, true] : [false]) {
    const drawn = png(run(`window.object(${JSON.stringify(name)}, 2000, ${tall})`)); const as = name === 'opening' ? `opening-${tall ? 'tall' : 'wide'}` : name;
    for (const width of name === 'opening' ? [1600, 800] : [1200, 640]) told(`slide-${as}-${width}.webp`, await sharp(drawn).resize(width).webp({ quality: 84, alphaQuality: 88, effort: 6 }).toFile(path.join(out, `slide-${as}-${width}.webp`)));
  }
  if (process.argv[2] !== 'slides') {
  await grain(out); await edge(out);
  const { outputFiles } = await esbuild.build({ stdin: { contents: `import { paper, KINDS } from './src/js/site/fold.js'; window.KINDS = KINDS; window.cut = (kind, size) => { const c = document.createElement('canvas'); const p = paper(c, kind, { preserveDrawingBuffer: true, failIfMajorPerformanceCaveat: false }); p.size(size); p.draw(1); return c.toDataURL('image/png'); };`, resolveDir: root }, bundle: true, format: 'iife', write: false });
  writeFileSync(path.join(tmp, 'cut.html'), `<!doctype html><meta charset="utf-8"><title>cut</title><script>${outputFiles[0].text.replaceAll('</script', '<\\/script')}</script>`);
  browser(['open', `file://${path.join(tmp, 'cut.html')}`]);
  for (const kind of JSON.parse(run('JSON.stringify(window.KINDS)'))) {
    const drawn = png(run(`window.cut(${JSON.stringify(kind)}, 2400)`));
    for (const width of [1200, 640]) told(`cut-${kind}-${width}.webp`, await sharp(drawn).resize(width).webp({ quality: 84, alphaQuality: 88, effort: 6 }).toFile(path.join(out, `cut-${kind}-${width}.webp`)));
  }
  }
  if (process.argv[2] === 'sheets') {
    browser(['open', `file://${path.join(root, 'scripts/paper/sheet.html')}`]);
    for (const [name, own] of Object.entries(SHEETS)) {
      const began = run(`go(${JSON.stringify({ ...SHEET, ...own })})`);
      if (/^ERR/.test(began)) throw new Error(began);
      while (!run('state.done')) browser(['wait', '1000']);
      told(`${name}.webp`, await sharp(png(run("cv.toDataURL('image/png')"))).webp({ quality: 80, effort: 6 }).toFile(path.join(out, `${name}.webp`)));
    }
  }
  }
} finally {
  try { browser(['close']); } catch { /* already closed */ }
  rmSync(tmp, { recursive: true, force: true });
}
