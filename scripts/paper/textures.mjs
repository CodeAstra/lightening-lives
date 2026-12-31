// The paper itself (DESIGN.md, "Paper"): its grain, one see-through tile laid over any colour, and its torn edge, one strip as
// a shape (the sheet above) and one as light (the torn fibre, and the shadow that sheet drops on the next). Both strips
// repeat along the page and are drawn from the same line, so they always meet.
import sharp from 'sharp';
import path from 'node:path';

const random = (seed) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
// Value noise that repeats every nx by ny cells.
function noise(seed, nx, ny) {
  const r = random(seed); const t = Array.from({ length: nx * ny }, r); const s = (v) => v * v * (3 - 2 * v);
  return (u, v) => { const x = u * nx; const y = v * ny; const i = Math.floor(x); const j = Math.floor(y); const a = s(x - i); const b = s(y - j); const at = (p, q) => t[(((q % ny) + ny) % ny) * nx + (((p % nx) + nx) % nx)];
    return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b - 0.5; };
}

export async function grain(out) {
  const N = 512; const layers = [[noise(3, 7, 7), 0.6], [noise(5, 53, 53), 0.4], [noise(7, 131, 131), 0.75], [noise(11, 256, 256), 0.85]];
  const height = (x, y) => layers.reduce((sum, [n, k]) => sum + n(x / N, y / N) * k, 0);
  const px = Buffer.alloc(N * N);
  // Lit from the upper left, as everything on the page is.
  for (let y = 0; y < N; y += 1) for (let x = 0; x < N; x += 1) { const slope = height(x + 1.6, y + 1.6) - height(x - 1.6, y - 1.6); px[y * N + x] = Math.max(0, Math.min(255, Math.round(127.5 + slope * 5.4 + height(x, y) * 1.4))); }
  // Laid on as light and shade: a grey above the middle is white, that much of it, and one below is black. It is what "hard
  // light" made of the grey tile, to the pixel, but it asks no browser to blend: one that did not showed the grey itself.
  const soft = await sharp(px, { raw: { width: N, height: N, channels: 1 } }).toColourspace('b-w').webp({ quality: 72, effort: 6 }).toBuffer();
  const { data, info } = await sharp(soft).raw().toBuffer({ resolveWithObject: true });
  const tile = Buffer.alloc(N * N * 4);
  for (let i = 0; i < N * N; i += 1) { const v = 2 * data[i * info.channels] - 255; tile.fill(v > 0 ? 255 : 0, i * 4, i * 4 + 3); tile[i * 4 + 3] = Math.abs(v); }
  await sharp(tile, { raw: { width: N, height: N, channels: 4 } }).webp({ lossless: true, effort: 6 }).toFile(path.join(out, 'grain.webp'));
}

export async function edge(out) {
  const W = 2400; const H = 64; // twice its size on the page: 75rem by 2rem
  const big = noise(21, 7, 1); const mid = noise(23, 31, 1); const small = noise(29, 140, 1); const hair = noise(31, 700, 1); const fibre = noise(37, 300, 8); const reach = noise(41, 17, 1);
  const line = (x) => 17 + big(x / W, 0) * 9 + mid(x / W, 0) * 5 + small(x / W, 0) * 3.4 + hair(x / W, 0) * 1.9;
  const shape = Buffer.alloc(W * H * 4); const light = Buffer.alloc(W * H * 4);
  for (let x = 0; x < W; x += 1) {
    const at = line(x); const fallen = line(((x - 5) + W) % W) + 3; const wide = 7 + reach(x / W, 0) * 7;
    for (let y = 0; y < H; y += 1) {
      const i = (y * W + x) * 4; const d = y + 0.5 - at; const inside = Math.max(0, Math.min(1, 0.5 - d));
      shape[i + 3] = Math.round(255 * inside);
      const torn = Math.max(0, Math.min(1, (d + wide * (1 + fibre(x / W, y / H) * 0.9)) / 2.4)) * inside; // the pale core of the sheet, showing where it tore
      const f = Math.max(0, y + 0.5 - fallen); const shade = (1 - inside) * (0.22 * Math.exp(-f / 3) + 0.25 * Math.exp(-f / 14)) * Math.max(0, 1 - y / H) ** 0.7;
      const a = torn * 0.8 + shade; if (a <= 0) continue;
      const mix = torn * 0.8 / a; const c = [255, 250, 243].map((v, k) => v * mix + [112, 58, 24][k] * (1 - mix));
      light[i] = c[0]; light[i + 1] = c[1]; light[i + 2] = c[2]; light[i + 3] = Math.round(255 * Math.min(1, a));
    }
  }
  await sharp(shape, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 60, alphaQuality: 80, effort: 6 }).toFile(path.join(out, 'edge-shape.webp'));
  await sharp(light, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 70, alphaQuality: 80, effort: 6 }).toFile(path.join(out, 'edge-light.webp'));
}
