// Our work's photographs, whole (28 December 2026: nothing cropped, nothing laid over them). They are set in
// threes: a large one with two stacked beside it ("lead"), then three in a row ("row"), and round again with the
// large one on the other side ("mirror"). Every width comes from the photographs' own proportions, so the pictures
// in a group end level and none is cut:
//   a row    each is as wide as its proportion of the row's, so all three have one height;
//   a lead   the side column is as wide as makes its two pictures, with a caption between, as tall as the large one
//            (--r is the large one's width over its height, --k the two others' heights over their width; the
//            stylesheet adds the caption, pages.css, .mosaic-set).
// Short of three at the end, what there is makes a row.
const four = (n) => Number(n.toFixed(4));
const GAP = 18; const CAPTION = 66; // px at a laptop's width: --gap, and --between with a caption in it (pages.css)

export function photoGroups(slides, images) {
  const ratio = (slide) => images[slide.image].widths[0] / images[slide.image].height;
  const groups = [];
  for (let i = 0; i < slides.length; i += 3) {
    const own = slides.slice(i, i + 3);
    const r = own.map(ratio);
    const lead = groups.length % 2 === 0 && own.length === 3;
    const k = lead ? 1 / r[1] + 1 / r[2] : 0;
    const side = lead ? 1 / (r[0] * k + 1) : 0;
    const total = r.reduce((sum, n) => sum + n, 0);
    const taken = lead ? GAP + CAPTION * r[0] : GAP * (own.length - 1); // of the column, by gaps and by the caption's height
    groups.push({
      kind: lead ? 'lead' : 'row',
      mirror: lead && groups.length % 4 === 2,
      single: own.length === 1,
      style: lead ? `--r: ${four(r[0])}; --k: ${four(k)}` : `--cols: ${r.map((n) => `minmax(0, ${four(n)}fr)`).join(' ')}`,
      tiles: own.map((slide, j) => ({ slide, index: i + j, sizes: sizes(lead ? (j ? side : 1 - side) : r[j] / total, lead && !j ? taken * side - GAP : -taken * (lead ? side : r[j] / total), j === 0) })),
    });
  }
  return groups;
}

// What a photograph asks for: its share of the column on a wide window (the column as tokens.css has --frame, its rems
// written out, since sizes reads a rem as 16 px while the page's root grows with the window), more or less the px that
// gaps and captions give or take;
// on a tablet the first of three the whole width and the others half; on a phone the whole width.
export function sizes(share, px, first) {
  const by = `${px < 0 ? '-' : '+'} ${Math.abs(Math.round(px))}px`;
  return `(min-width: 62rem) calc(min(${(share * 92).toFixed(1)}vw, max(${(share * 46).toFixed(1)}vw + ${Math.round(share * 810)}px, ${(share * 70).toFixed(1)}vw), ${Math.round(share * 3072)}px) ${by}), (min-width: 40rem) ${first ? 92 : 46}vw, 92vw`;
}
