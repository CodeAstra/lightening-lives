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
// Only the home hero's (work-hero-*) and the masters marked `kept` are enlarged. Every other master (Our work's mosaic) is
// its crop at its own size or smaller: width no more than the crop's, 2400 at most on its long side.
//
// A file is written only when its bytes change, so running it twice changes nothing.
//
// Kept masters (21 December 2026; the user: "enhance the image so it looks good in larger screens").
// One of the hero's three (ESTIC, 3200x1800) is no longer written here: a job marked `kept` is skipped,
// and its master in src/images-src is the one made by hand that day (the Asian Thalassaemia Conclave's
// was another until 28 December 2026, when it was re-cut and came back to this script). How: the job's crop of the original, untouched, was enlarged 4x on this machine with
// Upscayl's high-fidelity model (nothing was uploaded); every face was then put back from the plain
// Lanczos enlargement of the same crop through a feathered oval (the model redraws faces, and the
// client's rule is that no face changes), so only clothes, lettering and background are the model's;
// then the same levels as before and the master's width. The Startup Conclave picture stays this
// script's: its faces are about 30 px in the original and the model made cartoons of the picture.
// To go back, take `kept` off a job and run the script.
//
// Four of the mosaic's are kept too, since 29 December 2026 (the user: "I have upscaled phots ... can you use them"): work-camp-1,
// work-sma-1, work-sma-2 and work-atc-1, 2400 px wide, from the user's own 4x Upscayl enlargements of the originals. As before,
// every face, and small print the model had garbled, was put back from the plain enlargement of the original; and in
// work-sma-2 the handwriting on the forms and in the notebook was softened, for at this size a name could be read. The user's
// enlargements of the Startup Conclave, the thalassaemia conclave's award and TWAS were not used: the model had redrawn the
// small faces in the first and the last, and drawn a grid over the screen in the other. To go back for these four, set
// `width` to the crop's as well.
//
// Nine more of the mosaic's since later the same day (the user: "Once done you can use it"), from the user's 4x Upscayl
// enlargements of the originals: work-estic-1, -2, -3, -4, -6, -7 and work-gansid-1, -2, -4, 1920 to 2400 px wide, about
// twice their crops or less; every crop is as it was, and the levels where a job has them. How: the enlargement, cropped and
// reduced, its tones brought back to the original's; then the plain Lanczos enlargement of the original, lightly sharpened, put
// back through soft-edged shapes over every face with its ears, front, profile or passer-by, the badges, the lanyards' and the
// boxes' small print, the posters and screens, and wherever the enlargement, reduced to the original's size again, no longer
// matched it (print the model had made up). So the faces are the original's, the Prime Minister's in work-estic-1 included, and
// the model's part is the clothes, hair, hall and large lettering. Softened, for at 1920 px they came near to being
// read: the printed cards of the badges in work-estic-3, -4 and -6 and work-gansid-1, the institute's name on a visitor's
// lanyard in work-estic-3 and -4, and the small print on a scarf in work-gansid-4. Not done: work-gansid-3, where a
// delegate's name can be read when it is larger. To go back for these nine, take `kept` off and set `width` to the
// crop's.
//
// Nine of the portraits (person-*, not made by this script) were done the same way that day, at about twice their size: the whole
// face, ears and neck are the original's, only hair, clothes and edges the model's. person-gv-krishnaveni and
// person-kalyanaraman-kumaran stay as they were: with the face put back, nothing was clearly better.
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
    kept: true, // see "Kept masters" below: not written by this script since 21 December 2026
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
  // The award at the Asian Thalassaemia Conclave 2026, re-cut wider on 28 December 2026, so the
  // three people stand clear of its edges. The foot (473) still stops above the backdrop's address lines (a town's
  // name and a locality's, from y 480), so no place but the event's own name shows. 832x468, its master
  // 2x, plainly enlarged: the enlarging model of 21 December drew folds and lines on the clothes and the
  // hands that are not in the original. The picture is bright already, so its tones are left as they are.
  {
    from: 'WhatsApp Image 2026-01-19 at 9.57.08 AM.jpeg',
    to: 'work-hero-atc',
    crop: { left: 228, top: 5, width: 832, height: 468 },
    width: 1664,
    denoise: false,
    sharpen: 0.8,
    levels: false,
  },

  // Two more of the client's, in Recent events on the home page and near the head of Our work since 29 December 2026, both kept
  // masters made as "Kept masters" says, from the user's own 4x enlargements. The CII Platinum Award at the Global Genomics
  // Summit 2026, New Delhi: 16:9, less the ceiling lights and a strip of the floor. The faces, the certificate, the award and
  // the screen's small print are the original's.
  {
    from: 'WhatsApp Image 2026-12-28 at 7.57.08 PM.jpeg',
    to: 'work-hero-summit',
    kept: true,
    crop: { left: 0, top: 62, width: 1600, height: 900 },
    width: 2400,
    denoise: false,
    sharpen: false,
    levels: false,
  },
  // The team at the fourth Run for SMA, 2026: 16:9, less the empty head of the backdrop and a strip of the carpet.
  {
    from: 'WhatsApp Image 2026-12-28 at 7.56.36 PM.jpeg',
    to: 'work-hero-run',
    kept: true,
    crop: { left: 0, top: 228, width: 1280, height: 720 },
    width: 2400,
    denoise: false,
    sharpen: false,
    levels: false,
  },

  // Our work's mosaic (12 December 2026): the client's other photographs, chosen few and good: one set
  // of six, five from ESTIC 2026 and the GANSID stand. None is enlarged, denoised or sharpened by this script; levels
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
    kept: true, // see "Kept masters"
    crop: { left: 0, top: 190, width: 1008, height: 672 },
    width: 2016,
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
    kept: true, // see "Kept masters"
    crop: { left: 0, top: 130, width: 904, height: 830 },
    width: 1920,
    denoise: false,
    sharpen: false,
    levels: { lower: 1, upper: 99 },
  },
  // Two visitors shown the tests at the table: whole, as shot.
  {
    from: 'ESTIC 2026/WhatsApp Image 2026-10-28 at 10.34.24 AM.jpeg',
    to: 'work-estic-3',
    kept: true, // see "Kept masters"
    crop: { left: 0, top: 0, width: 1280, height: 960 },
    width: 2400,
    denoise: false,
    sharpen: false,
    levels: false,
  },
  // Visitors at the table, the tests explained. The right edge (1470) leaves out the next stand's
  // screen and pillar, taking the ends of one person's hair.
  {
    from: 'ESTIC 2026/WhatsApp Image 2026-10-28 at 2.51.50 PM.jpeg',
    to: 'work-estic-4',
    kept: true, // see "Kept masters"
    crop: { left: 0, top: 0, width: 1470, height: 899 },
    width: 2400,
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
    kept: true, // see "Kept masters"
    crop: { left: 200, top: 150, width: 1068, height: 1050 },
    width: 2136,
    denoise: false,
    sharpen: false,
    levels: { lower: 1, upper: 99 },
  },
  // GANSID Congress 2026, Hyderabad (23 to 25 October 2026: the hall's banner and the lanyards, in the
  // client's other frames of this stand). The team at stand S10, under its sign: whole, as shot.
  {
    from: 'GANSID 2026/IMG-20261023-WA0010.jpg',
    to: 'work-gansid-1',
    kept: true, // see "Kept masters"
    crop: { left: 0, top: 0, width: 1599, height: 1128 },
    width: 2400,
    denoise: false,
    sharpen: false,
    levels: false,
  },
  // Our work, more of the company's own (28 December 2026; the user: the page "should highlight the images
  // and visuals related to our work"). Cropped, never enlarged. Left out on purpose: the pictures in
  // which patients or children can be recognised, and those with a town's name on a sign.
  // World Sickle Cell Day camp, Telangana, 19 June 2026: whole, as shot.
  {
    from: 'IMG-20260922-WA0032.jpg',
    to: 'work-camp-1',
    kept: true, // see "Kept masters"
    crop: { left: 0, top: 0, width: 1599, height: 899 },
    width: 2400,
    denoise: false,
    sharpen: false,
    levels: false,
  },
  // An SMA awareness session, July 2026: the group with the SMA sheets, less the ceiling and the table's foot.
  {
    from: 'IMG-20260724-WA0003.jpg',
    to: 'work-sma-1',
    kept: true, // see "Kept masters"
    crop: { left: 0, top: 230, width: 1600, height: 900 },
    width: 2400,
    denoise: false,
    sharpen: false,
    levels: false,
  },
  // The same day, dried blood spot cards at the table: the foot, with the snacks, is cut.
  {
    from: 'IMG-20260724-WA0029.jpg',
    to: 'work-sma-2',
    kept: true, // see "Kept masters"
    crop: { left: 0, top: 0, width: 1600, height: 900 },
    width: 2400,
    denoise: false,
    sharpen: false,
    levels: false,
  },
  // The tests explained to a group at ESTIC 2026.
  {
    from: 'ESTIC 2026/WhatsApp Image 2026-10-28 at 2.46.47 PM.jpeg',
    to: 'work-estic-7',
    kept: true, // see "Kept masters"
    crop: { left: 0, top: 110, width: 1600, height: 1067 },
    width: 2400,
    denoise: false,
    sharpen: false,
    levels: false,
  },
  // The boxes, the punch and the collection set on the table at GANSID; the right side, with a visiting card, is cut.
  {
    from: 'GANSID 2026/IMG-20261023-WA0001.jpg',
    to: 'work-gansid-2',
    kept: true, // see "Kept masters"
    crop: { left: 0, top: 100, width: 900, height: 700 },
    width: 1920,
    denoise: false,
    sharpen: false,
    levels: false,
  },
  // Delegates at the stand, GANSID; the left, with a neighbouring exhibitor's sign, is cut. Smaller than the original, so no name badge can be read.
  {
    from: 'GANSID 2026/IMG-20261025-WA0053.jpg',
    to: 'work-gansid-3',
    crop: { left: 1005, top: 208, width: 3120, height: 2340 },
    width: 1600,
    denoise: false,
    sharpen: false,
    levels: false,
  },
  // The poster explained at GANSID; the bare wall above is cut.
  {
    from: 'GANSID 2026/IMG-20261025-WA0079.jpg',
    to: 'work-gansid-4',
    kept: true, // see "Kept masters"
    crop: { left: 0, top: 430, width: 960, height: 850 },
    width: 1920,
    denoise: false,
    sharpen: false,
    levels: false,
  },
  // The founder speaking at the Asian Thalassaemia Conclave, January 2026: whole, as shot.
  {
    from: 'WhatsApp Image 2026-01-19 at 9.57.07 AM.jpeg',
    to: 'work-atc-1',
    kept: true, // see "Kept masters"
    crop: { left: 0, top: 0, width: 1280, height: 853 },
    width: 2400,
    denoise: false,
    sharpen: false,
    levels: false,
  },
  // The TWAS General Conference, Brazil, 2025; the phone's own mark at the foot is cut.
  {
    from: 'WhatsApp Image 2025-12-08 at 10.58.16 AM (2).jpeg',
    to: 'work-twas-1',
    crop: { left: 140, top: 190, width: 1000, height: 640 },
    width: 1000,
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
    if (job.kept) continue; // a master made by hand, see "Kept masters"
    const file = path.join(root, 'src/images-src', `${job.to}.jpg`);
    const bytes = await enhance(job);
    if (existsSync(file) && readFileSync(file).equals(bytes)) continue;
    writeFileSync(file, bytes);
    written++;
    console.log(`  Wrote src/images-src/${job.to}.jpg`);
  }
  console.log(written ? `  ${written} file(s) written.` : '  Nothing changed.');
}
