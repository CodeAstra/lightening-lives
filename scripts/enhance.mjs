// Enhanced masters of the client's own photographs (npm run enhance), whose results are committed
// with the site's sources in src/images-src as work-*, then published by npm run images like any other.
// The client's originals ("Images for Website/", kept out of the repo) are read, never written.
//
// Each job is one picture: crop, Lanczos upscale (never past 2x the crop), gentle denoise, levels,
// light unsharp mask. Nothing is drawn, filled in or generated, and nothing leaves this machine: a face
// in a master is the face in the original, only larger. The settings are judged by eye against the
// original at the same crop; where halos or waxy skin show, sharpen or denoise comes down.
//
//   from     the original, in "Images for Website/"
//   to       the master's basename, in src/images-src (written as .jpg)
//   crop     the rectangle of the original kept, in its pixels
//   width    the master's width (its height follows the crop's ratio)
//   denoise  a 3x3 median after the upscale, for the noisiest sources
//   sharpen  the unsharp mask's sigma, or false for none
//   levels   optional: the percentiles stretched to black and white (sharp takes whole numbers);
//            { lower: 1, upper: 99 } unless a picture's darkest 1% is detail that would be lost;
//            false leaves the tones as they are
//
// Only the home hero's three (work-hero-*) are enlarged. Every other master (Our work's mosaic) is
// its crop at its own size or smaller: width no more than the crop's, 2400 at most on its long side.
//
// A file is written only when its bytes change, so running it twice changes nothing.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ORIGINALS = path.join(root, 'Images for Website');

export const JOBS = [
  // The Prime Minister at the stand, ESTIC 2026: a phone screenshot of a broadcast, 1600x720. The
  // picture sits in columns 160 to 1439 between black bars; its outermost columns (160, 1439) are
  // blended into the bars, so the crop starts 8 px in on each side and keeps 16:9 (1264x711, whose
  // 2400 wide master is 1.9x). The recording dot (x 1549 to 1557) is in the right bar, outside.
  {
    from: 'ESTIC 2026/WhatsApp Image 2026-10-27 at 17.54.20 (1).jpeg',
    to: 'work-hero-estic',
    crop: { left: 168, top: 4, width: 1264, height: 711 },
    width: 2400,
    denoise: false,
    sharpen: 0.8,
  },
  // The award at the Startup Conclave, Hyderabad (16:9 since the slides of 12 December 2026, re-cut
  // from the original): the five people at the award, the flowers at their feet. The Prime Minister's
  // portrait on the stage screen ends at x 540, so the crop starts after it (548); the right edge (1124)
  // stops short of the side banner's portrait (x 1160 on). The minister's portrait on the screen stands
  // behind the fifth person, whom no 16:9 crop of the five can leave out, so it is in frame behind him.
  // 576x324, its master 2x. Its darkest 1% is the dark suit on the left, whose folds a raised black
  // point would lose: only the white point moves.
  {
    from: 'WhatsApp Image 2025-12-08 at 10.58.28 AM.jpeg',
    to: 'work-hero-startup',
    crop: { left: 548, top: 452, width: 576, height: 324 },
    width: 1152,
    denoise: false,
    sharpen: 0.8,
    levels: { lower: 0, upper: 99 },
  },
  // The award at the Asian Thalassaemia Conclave 2026 (16:9 since 12 December 2026, re-cut from the
  // original): the three people and the trophy, from just above the tallest head (the man's, y 162) to
  // the waist, the group about centred (people at x 393 to 882). Tighter since the final review of the
  // same day: the backdrop's address lines (a town's name and a locality's, from y 480) are below the
  // crop's foot (473), so no place but the event's own name shows; a 16:9 crop down to the knees could
  // not leave them out. 592x333, its master 2x.
  {
    from: 'WhatsApp Image 2026-01-19 at 9.57.08 AM.jpeg',
    to: 'work-hero-atc',
    crop: { left: 340, top: 140, width: 592, height: 333 },
    width: 1184,
    denoise: false,
    sharpen: 0.8,
  },

  // Our work's mosaic (12 December 2026): the client's other photographs, chosen few and good: one set
  // of six, five from ESTIC 2026 and the GANSID stand. None is enlarged, denoised or sharpened; levels
  // only where a picture is plainly dull (lifted blacks or a dim room), judged against the original.
  // Each crop takes off what may not be published: a neighbouring exhibitor's sign. Every master was
  // read at full size for name badges and place names: none is legible.
  //
  // ESTIC 2026, New Delhi (27 and 28 October 2026). The Prime Minister at the stand, the close still
  // sent apart from the broadcast: 1008x1061, cut to 3:2 from just above the heads to the hands on
  // the table, which leaves out a neighbouring stand's sign at the top left.
  {
    from: 'ESTIC 2026/GRC and PM Modi.jpg',
    to: 'work-estic-1',
    crop: { left: 0, top: 190, width: 1008, height: 672 },
    width: 1008,
    denoise: false,
    sharpen: false,
    levels: false,
  },
  // The stand and four of the team in front of it. The right edge (904) stops before the next stand's
  // pillar and sign (x 905 on), taking a little of one sleeve; the ceiling above is cut. The
  // original's blacks are lifted (its darkest 1% at 44 of 255), so levels.
  {
    from: 'ESTIC 2026/WhatsApp Image 2026-10-27 at 11.32.20 (1).jpeg',
    to: 'work-estic-2',
    crop: { left: 0, top: 130, width: 904, height: 830 },
    width: 904,
    denoise: false,
    sharpen: false,
    levels: { lower: 1, upper: 99 },
  },
  // Two visitors shown the tests at the table: whole, as shot.
  {
    from: 'ESTIC 2026/WhatsApp Image 2026-10-28 at 10.34.24 AM.jpeg',
    to: 'work-estic-3',
    crop: { left: 0, top: 0, width: 1280, height: 960 },
    width: 1280,
    denoise: false,
    sharpen: false,
    levels: false,
  },
  // Visitors at the table, the tests explained. The right edge (1470) leaves out the next stand's
  // screen and pillar, taking the ends of one person's hair.
  {
    from: 'ESTIC 2026/WhatsApp Image 2026-10-28 at 2.51.50 PM.jpeg',
    to: 'work-estic-4',
    crop: { left: 0, top: 0, width: 1470, height: 899 },
    width: 1470,
    denoise: false,
    sharpen: false,
    levels: false,
  },
  // The team at the stand. The left edge (200) leaves out a neighbouring pavilion's sign ("Ministry of
  // Earth Sciences") and the passers-by under it; the right (1268) the next stand's pillar words, taking
  // the edge of two sleeves; the ceiling lights are cut. A dim picture (its brightest 1% at 207 of
  // 255), so levels.
  {
    from: 'ESTIC 2026/WhatsApp Image 2026-10-28 at 10.39.59 AM.jpeg',
    to: 'work-estic-6',
    crop: { left: 200, top: 150, width: 1068, height: 1050 },
    width: 1068,
    denoise: false,
    sharpen: false,
    levels: { lower: 1, upper: 99 },
  },
  // GANSID Congress 2026, Hyderabad (23 to 25 October 2026: the hall's banner and the lanyards, in the
  // client's other frames of this stand). The team at stand S10, under its sign: whole, as shot.
  {
    from: 'GANSID 2026/IMG-20261023-WA0010.jpg',
    to: 'work-gansid-1',
    crop: { left: 0, top: 0, width: 1599, height: 1128 },
    width: 1599,
    denoise: false,
    sharpen: false,
    levels: false,
  },
];

// One master, as bytes.
export async function enhance(job) {
  if (job.width > job.crop.width * 2) throw new Error(`${job.to}: ${job.width} px is more than twice its crop`);
  if (!job.to.startsWith('work-hero-') && job.width > job.crop.width) throw new Error(`${job.to}: only the hero's pictures are enlarged`);
  const height = Math.round((job.crop.height * job.width) / job.crop.width);
  if (!job.to.startsWith('work-hero-') && Math.max(job.width, height) > 2400) throw new Error(`${job.to}: more than 2400 px on its long side`);
  let picture = sharp(path.join(ORIGINALS, job.from))
    .rotate() // a phone's original may be stored on its side, with an EXIF orientation
    .extract(job.crop);
  if (job.width !== job.crop.width) picture = picture.resize({ width: job.width, kernel: 'lanczos3' });
  picture = picture.median(job.denoise ? 3 : 1);
  if (job.levels !== false) picture = picture.normalise(job.levels ?? { lower: 1, upper: 99 });
  if (job.sharpen) picture = picture.sharpen({ sigma: job.sharpen });
  return picture.jpeg({ quality: 92, mozjpeg: true }).toBuffer();
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  let written = 0;
  for (const job of JOBS) {
    const file = path.join(root, 'src/images-src', `${job.to}.jpg`);
    const bytes = await enhance(job);
    if (existsSync(file) && readFileSync(file).equals(bytes)) continue;
    writeFileSync(file, bytes);
    written++;
    console.log(`  Wrote src/images-src/${job.to}.jpg`);
  }
  console.log(written ? `  ${written} file(s) written.` : '  Nothing changed.');
}
