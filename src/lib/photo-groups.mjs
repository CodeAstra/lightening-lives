// Our work's photographs, whole (28 December 2026: nothing cropped, nothing laid over them), an album to an event (29
// December). An album opens with a large one and two stacked beside it ("lead"), and the rest follow in rows of two to
// four ("row"); every other album has its large one on the other side ("mirror"). An album of four is a row, or two rows
// of two where they are wide pictures and a row would be low. Every width comes from the photographs' own proportions, so
// the pictures in a group end level and none is cut:
//   a row    each is as wide as its proportion of the row's, so all have one height;
//   a lead   the side column is as wide as makes its two pictures, with a caption between, as tall as the large one
//            (--r is the large one's width over its height, --k the two others' heights over their width; the
//            stylesheet adds the caption, pages.css, .mosaic-set).
// On a phone or a tablet they stand in pairs, level in the same way (--a, a photograph's own proportion).
const four = (n) => Number(n.toFixed(4));
const GAP = 18; const CAPTION = 66; // px at a laptop's width: --gap, and --between with a caption in it (pages.css)
const LOW = 5.6; // four photographs whose proportions come to more than this are too low in one row

// How many photographs each group of an album takes, and whether it opens with a lead.
export function split(ratios) {
  const n = ratios.length; const wide = ratios.reduce((sum, r) => sum + r, 0) > LOW;
  if (n < 3) return n ? [[n, false]] : [];
  if (n === 4) return wide ? [[2, false], [2, false]] : [[4, false]];
  const rest = n - 3; const rows = Math.ceil(rest / 4); const each = Math.floor(rest / rows); const over = rest % rows;
  return [[3, true], ...Array.from({ length: rest ? rows : 0 }, (_, i) => [each + (i < over ? 1 : 0), false])];
}

export function photoGroups(slides, images, mirror = false) {
  const ratio = (slide) => images[slide.image].widths[0] / images[slide.image].height;
  let i = 0;
  return split(slides.map(ratio)).map(([count, lead]) => {
    const own = slides.slice(i, i + count); const start = i; i += count;
    const r = own.map(ratio);
    const k = lead ? 1 / r[1] + 1 / r[2] : 0;
    const side = lead ? 1 / (r[0] * k + 1) : 0;
    const total = r.reduce((sum, n) => sum + n, 0);
    const taken = lead ? GAP + CAPTION * r[0] : GAP * (own.length - 1); // of the column, by gaps and by the caption's height
    const full = (j) => own.length === 1 || (own.length === 3 && j === 0); // on a small window: the first of three has a line to itself
    return {
      kind: lead ? 'lead' : 'row',
      mirror: lead && mirror,
      count,
      style: lead ? `--r: ${four(r[0])}; --k: ${four(k)}` : `--cols: ${r.map((n) => `minmax(0, ${four(n)}fr)`).join(' ')}`,
      tiles: own.map((slide, j) => ({
        slide, index: start + j, full: full(j), ratio: four(r[j]),
        sizes: sizes(lead ? (j ? side : 1 - side) : r[j] / total, lead && !j ? taken * side - GAP : -taken * (lead ? side : r[j] / total), full(j) ? [92, 92] : own.length === 2 ? [48, 92] : [52, 52]),
      })),
    };
  });
}

// What a photograph asks for: its share of the column on a wide window (the column as tokens.css has --frame, its rems
// written out, since sizes reads a rem as 16 px while the page's root grows with the window), more or less the px that
// gaps and captions give or take; on a tablet and on a phone, its share of the window.
export function sizes(share, px, [tablet, phone]) {
  const by = `${px < 0 ? '-' : '+'} ${Math.abs(Math.round(px))}px`;
  return `(min-width: 62rem) calc(min(${(share * 92).toFixed(1)}vw, max(${(share * 46).toFixed(1)}vw + ${Math.round(share * 810)}px, ${(share * 70).toFixed(1)}vw), ${Math.round(share * 3072)}px) ${by}), (min-width: 40rem) ${tablet}vw, ${phone}vw`;
}
