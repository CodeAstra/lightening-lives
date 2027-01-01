---
name: Lightening Lives
description: "Pressed Paper: sheets of soft, warm pastel paper lit by one low sun, each torn along its foot over the next, with one solid, matte thing standing over each opening, for a company that reads inherited conditions from a dried blood spot."
colors:
  white: "#FFFDFA"
  white-soft: "#576178"
  white-accent: "#CF6A2B"
  white-quiet: "#FDF1E4"
  cream: "#FDF1E4"
  cream-soft: "#596074"
  cream-accent: "#C7642A"
  cream-quiet: "#FFFAF3"
  butter: "#FFEBC0"
  butter-soft: "#5B5863"
  butter-accent: "#B56A12"
  butter-quiet: "#FFF7E2"
  apricot: "#FBD0AE"
  apricot-soft: "#54505F"
  apricot-accent: "#B0571F"
  apricot-quiet: "#FDE3CF"
  sky: "#E2EAF8"
  sky-soft: "#4F5D78"
  sky-accent: "#4F7FBF"
  sky-quiet: "#F1F5FC"
  teal: "#BFE0DB"
  teal-soft: "#33605F"
  teal-accent: "#2F7F7B"
  teal-quiet: "#E0F1EE"
  mint: "#E5F4F1"
  mint-soft: "#41696A"
  mint-accent: "#3C8A85"
  mint-quiet: "#FFFFFF"
  slate: "#2E3950"
  leaf: "#1B4247"
  blue: "#2F66A9"
  blue-deep: "#24568F"
  cut-blue: "#3C78BE"
  ember: "#AE490E"
  fern: "#256A6C"
  fern-deep: "#1B595B"
  chosen: "#FFDDB8"
typography:
  hero:
    fontFamily: "Anek Latin, Noto Sans, system-ui, sans-serif"
    fontWeight: 700
    letterSpacing: "-0.035em"
  giant:
    fontFamily: "Anek Latin, Noto Sans, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 1.4rem + 2.4vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  h2:
    fontFamily: "Anek Latin, Noto Sans, system-ui, sans-serif"
    fontSize: "clamp(1.8rem, 1.35rem + 1.45vw, 3.2rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  h3:
    fontFamily: "Anek Latin, Noto Sans, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.15rem + 0.4vw, 1.6rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  h4:
    fontFamily: "Anek Latin, Noto Sans, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Anek Latin, Noto Sans, system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 1.02rem + 0.3vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: "Anek Latin, Noto Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Anek Latin, Noto Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
rounded:
  none: "0"
  sheet: "0.2rem"
  pill: "2rem"
  round: "50%"
spacing:
  pad: "clamp(1.25rem, 4.2vw, 6rem)"
  gap: "clamp(1rem, 1.8vw, 2rem)"
  band: "clamp(3.25rem, 2.25rem + 3.2vw, 6rem)"
components:
  button-solid:
    backgroundColor: "{colors.blue}"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.5rem"
    height: "2.9rem"
  button-solid-hover:
    backgroundColor: "{colors.blue-deep}"
    textColor: "#FFFFFF"
  button-solid-on-teal:
    backgroundColor: "{colors.fern}"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
  button-line:
    textColor: "{colors.slate}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.5rem"
    height: "2.9rem"
  segment-chosen:
    backgroundColor: "{colors.chosen}"
    textColor: "{colors.slate}"
    rounded: "{rounded.pill}"
  closing-band:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.slate}"
    typography: "{typography.giant}"
  footer:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.sky-soft}"
---

# Design System: Lightening Lives

Recorded on 29 December 2026 from the finished source and build. The client asked for "pastel and pleasant" colours near those of mylabglobal.com, an opening as uncluttered as that site's, smaller type, a REASSURED that stands still, and then for a theme other than the dots of the day before: "the feel of the page should be pleasant and warm". The answer is **Pressed Paper**, which they approved from a test page. Where this file and the source differ, the source is right and this file needs correcting. Earlier designs are in git history only.

## Overview

**Creative North Star: "Pressed Paper"**

Every test this company makes begins with a piece of paper: blood dried on a card. So the site is made of paper. Each page is a stack of soft, warm sheets lit by one low sun from the upper left. Each sheet is torn along its foot and lies over the next, and drops a soft shadow on it. What is quiet is pressed or scored into the sheet. What matters is cut from it.

On a main page one thing names the page's subject and is the strongest colour in its opening. It is shown solid and matte, in the page's own light, over its own soft shadow: the home page's slides, Solutions' boxes, on each condition's page the condition itself, on Partner with us those who work with us, on Contact the ways to reach us (see The conditions).

It is warm, calm and tactile. It is not a craft-shop collage: no tape, pins, curled corners, handwriting or tilted cards. Nor is it a medical-blue site, a card grid or a page of glass panels.

**Key Characteristics:**

- Seven named papers, all pastel. Apricot, cream and butter lead, sky is a rest between them, and teal and mint belong to the muscle disorders.
- One light, from the upper left. Every shadow on the site falls down and to the right.
- One piece on a main page, and no other ornament.
- One typeface, Anek Latin, 700 against 300 inside a single title.
- Rows are scored lines; places are pressed circles; sheets end in a torn edge.
- Labels sit under their headings.
- One piece floats in each main page's opening; on a condition's page its cells, or its nerve, drift a little. The home page's opening is seven slides, each with a solid 3D object. Nothing else moves by itself.

## Colors

Colours are papers, set by the attribute `data-paper` on a band, a panel or the header. The attribute sets the whole group of properties below (`src/css/parts/tokens.css`), so a component never asks which sheet it is on.

| Property | Use |
| --- | --- |
| `--ground` | the sheet |
| `--ink`, `--soft` | text, and quieter text |
| `--hair` | an outline: a chip, a tag, a field |
| `--groove`, `--lip` | a line or a circle pressed into the sheet: its shaded side and its lit edge |
| `--accent` | small marks: a list's dash, the plus that opens an answer, the line under the current page's name |
| `--point` | what is pointed out, as text, an icon or a line |
| `--mark`, `--mark-ink` | what is pointed out, as a filled shape, and text on it |
| `--act`, `--act-ink`, `--act-on` | the solid button, text on it, and the button under the pointer |
| `--quiet` | a tint for a pressed or chosen thing |
| `--focus` | the focus ring |

Made from these for every sheet: `--score` and `--score-down` (a scored line across and down), `--pressed` (a circle pressed in). `--lift` and `--lift-more` are the shadows of a thing lying on the page and of a thing held above it.

### The papers

- **Apricot** (`#FBD0AE`): the home, sickle cell, Solutions, Partners and Contact openings, approvals, the laboratory on a blood test's page, "how it starts".
- **Cream** (`#FDF1E4`): the pale companion for the blood family; the maps, the film, the founders.
- **Butter** (`#FFEBC0`): REASSURED, the menu, the head of the enquiry form, Partner with us and every closing band.
- **Sky** (`#E2EAF8`): every footer, the gel, and Solutions' kits under development. A rest from the warm sheets, never the opening.
- **Teal** (`#BFE0DB`) and **Mint** (`#E5F4F1`): the muscle family, and only that.
- **White** (`#FFFDFA`): warm white. It rests the eye between colours and carries photographs, tables and long text.

### The inks

- **Slate** (`#2E3950`): text on every sheet but teal and mint, which take a dark teal (`#1B4247`).
- **Blue** (`#2F66A9`): the solid button, the REASSURED letters, and what is pointed out on warm sheets. On teal and mint it is fern (`#256A6C`). The cut pieces are one blue lighter (`#3C78BE`), because the light and their own shade darken them.
- **Ember** (`#AE490E`): what is pointed out on sky.
- **Chosen** (`#FFDDB8`): a chosen thing, as a filled shape with slate on it.

What lies over the page and belongs to no band (the menu, a dialog, the map's card, the photograph viewer) uses the same colours by name from `:root`: `--slate`, `--blue`, `--butter`, `--butter-pale`, `--peach`, `--peach-mid`, `--peach-deep`. Behind a dialog the page fades into cream, never a dark veil.

### The papers in full

| | white | cream | butter | apricot | sky | teal | mint |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ground | #FFFDFA | #FDF1E4 | #FFEBC0 | #FBD0AE | #E2EAF8 | #BFE0DB | #E5F4F1 |
| ink | #2E3950 | #2E3950 | #2E3950 | #2E3950 | #2E3950 | #1B4247 | #1B4247 |
| soft | #576178 | #596074 | #5B5863 | #54505F | #4F5D78 | #33605F | #41696A |
| hair | rgb(46 57 80 / 0.18) | rgb(46 57 80 / 0.2) | rgb(46 57 80 / 0.24) | rgb(46 57 80 / 0.24) | rgb(46 57 80 / 0.22) | rgb(27 66 71 / 0.24) | rgb(27 66 71 / 0.2) |
| groove | rgb(150 108 78 / 0.36) | rgb(176 122 82 / 0.42) | rgb(150 105 60 / 0.4) | rgb(152 84 42 / 0.42) | rgb(78 104 154 / 0.36) | rgb(34 96 94 / 0.38) | rgb(48 112 108 / 0.34) |
| lip | #FFFFFF | #FFFFFF | #FFF9EA | #FFEBDA | #FFFFFF | #E6F6F3 | #FFFFFF |
| accent | #CF6A2B | #C7642A | #B56A12 | #B0571F | #4F7FBF | #2F7F7B | #3C8A85 |
| point | #2A5F9E | #2A5F9E | #265A97 | #24568F | #AE490E | #1B595B | #1F5F61 |
| mark | #FFDDB8 | #FFD9AE | #2F66A9 | #FFF1DC | #FFD9AE | #FFEFD6 | #FFDDB8 |
| mark-ink | #2E3950 | #2E3950 | #FFFFFF | #2E3950 | #2E3950 | #2E3950 | #2E3950 |
| act | #2F66A9 | #2F66A9 | #2F66A9 | #2F66A9 | #2F66A9 | #256A6C | #256A6C |
| act-ink | #FFFFFF | #FFFFFF | #FFFFFF | #FFFFFF | #FFFFFF | #FFFFFF | #FFFFFF |
| act-on | #24568F | #24568F | #24568F | #24568F | #24568F | #1B595B | #1B595B |
| quiet | #FDF1E4 | #FFFAF3 | #FFF7E2 | #FDE3CF | #F1F5FC | #E0F1EE | #FFFFFF |
| focus | #2A5F9E | #2A5F9E | #265A97 | #24568F | #24568F | #1B595B | #1F5F61 |

### Contrast

Measured from the values above, on the plain sheet; the grain moves a sheet's lightness by about one part in a hundred. `tests/contrast.test.mjs` holds text pairs to 4.5:1, marks, focus rings and buttons against the sheet to 3:1, and every sheet to being a pastel.

| | white | cream | butter | apricot | sky | teal | mint |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ink on ground | 11.38 | 10.39 | 9.85 | 8.11 | 9.55 | 7.77 | 9.67 |
| soft on ground | 6.11 | 5.64 | 5.92 | 5.48 | 5.48 | 5.00 | 5.37 |
| point on ground | 6.41 | 5.85 | 5.98 | 5.26 | 4.62 | 5.67 | 6.47 |
| ink on quiet | 10.39 | 11.13 | 10.82 | 9.39 | 10.57 | 9.38 | 10.96 |
| act-ink on act | 5.84 | 5.84 | 5.84 | 5.84 | 5.84 | 6.26 | 6.26 |
| mark-ink on mark | 8.96 | 8.69 | 5.84 | 10.38 | 8.69 | 10.22 | 8.96 |
| accent on ground | 3.60 | 3.57 | 3.55 | 3.48 | 3.39 | 3.35 | 3.59 |
| act on ground | 5.75 | 5.25 | 4.98 | 4.10 | 4.83 | 4.44 | 5.52 |
| focus on ground | 6.41 | 5.85 | 5.98 | 5.26 | 6.19 | 5.67 | 6.47 |

What follows from the table:

- `--accent` is never text. Blue or orange text at reading size goes no paler than `--point`.
- `--mark` is never text, an icon or a thin line, except on butter, where it is blue. It is a filled shape with `--mark-ink` on it.
- Never lower the opacity of ink to make it quieter; use `--soft`.

### Order of sheets

| Page | Sheets, top to bottom |
| --- | --- |
| Home | the seven slides, cream (credentials), white (events), sky (platform, both families on one white sheet), butter (REASSURED), cream (map and latest work), butter (doors, on a white sheet) |
| Technology | cream (film), sky (method), cream (laboratory), apricot (approvals), white (documents), butter |
| Solutions | apricot (opening), cream (blood kits), mint (muscle kits), sky (in development), apricot (develop a test), cream (questions), butter |
| Sickle cell | apricot, cream (kits), sky (gel), white, cream (compared), apricot (laboratory), white, cream, butter |
| Thalassaemia | cream, apricot (kits), cream, apricot (laboratory), white, cream, butter |
| Spinal muscular atrophy | teal, mint (kit), white, teal (laboratory), mint, butter |
| Our work | white (photographs), cream (field map), sky (accounts), butter |
| Partners | apricot, white (logos), butter |
| Partner with us | butter (opening and tab bar), white (panels), apricot (how it starts) |
| Contact | apricot, white (form) beside cream (direct), cream (notice) |
| About | cream (founders), white (team), cream (advisers), apricot (mission), white (facts), butter |
| Privacy, Terms | white throughout, with the photograph credits on cream |
| 404 | cream |

Every page ends in the sky footer.

### Named Rules

**The Pastel Rule.** No band, panel, menu, dialog or viewer has a dark or a saturated ground. A deep colour is a line, a button, a letter, text or the one cut piece, never a field.

**The Warm Lead Rule.** Warm sheets lead. Sky never opens a page and never lies beside itself; blue belongs to the cut piece and the button, which is why they are seen first.

**The One Colour Rule.** A sheet has one colour: no gradient and no tint of another. Change colour by starting a new sheet. The only texture is the grain, which is the same on all of them.

**The Follow the Sheet Rule.** Components take their colours from the sheet's properties. A new component must look right on all seven without a rule naming any of them. New code uses the properties, not hex values.

**The Family Rule.** Apricot and cream are the blood family; teal and mint are the muscle family. Teal and mint mean nothing else.

**The One Mark Rule.** `--point` and `--mark` point at one thing in a view: the chosen layer, the lane being read, the letter being looked at.

The film reads its own names for its colours from `:root`: `--mist` (cream), `--paper` (white), `--meadow` (`#F0D5BB`, the field of cards from far off), `--canopy` (slate), `--sun` (`#E58A4E`, the cards that are pointed out, the same as the maps' strongest state), `--drop` (`#BE4334`), `--blood` (`#8F3A2E`, the dried spot). Keep the names; `scene.js` looks them up.

## Typography

**Every voice:** Anek Latin (Ek Type, Open Font Licence), falling back to Noto Sans, system-ui, sans-serif.

One self-hosted variable family, 100 to 800, in two subsets (latin and latin-ext), declared in `src/css/fonts.css`. `scripts/build.mjs` copies the files from `@fontsource-variable/anek-latin` into `src/assets/fonts`. The latin file is preloaded. The width axis is left at 100%, except in the REASSURED letters, which are set at 125%. `font-synthesis: none`, so no false bold or italic.

**Character:** Anek was drawn by an Indian foundry as one family across Indian scripts. Heavy, it carries a title without being large; light, it stays readable beside itself.

### Hierarchy

| Role | Class | Size | Weight, leading, tracking |
| --- | --- | --- | --- |
| Home promise | `.hero-h` | beside the cell `min(55% of the column / 12.15, 9% of the height, 4.75rem)`; under it `min(column / 12.3, 4rem)`; phone `clamp(1.9rem, 9.2vw, 3.4rem)` | 700, then a 300 line |
| Page title | `.giant`, `.open-h` | `clamp(2.2rem, 1.4rem + 2.4vw, 4.5rem)`, 18ch beside a figure, 24ch without | 700, 1, -0.03em |
| Closing | `.closing-h` | `clamp(2rem, 1.4rem + 1.9vw, 3.75rem)`, 20ch at most | as the page title |
| Section | `.h2` | `clamp(1.8rem, 1.35rem + 1.45vw, 3.2rem)` | 700, 1.05, -0.025em |
| Item | `.h3` | `clamp(1.25rem, 1.15rem + 0.4vw, 1.6rem)` | 700, 1.15, -0.015em |
| Small item | `.h4` | 1.15rem | 700, 1.2, -0.01em |
| Lead | `.lead` | `clamp(1.1rem, 1.02rem + 0.3vw, 1.3rem)`, 38ch at most | 400, 1.4 |
| Body | `body` | 1.0625rem | 400, 1.55 |
| Label | `.small` and others | 1rem | 600, or 400 in `--soft` |

At 1440px that is 57px for a page title, 43px for a section, 24px for an item, 21px for a lead and 17px for text.

The weights in use are 300, 400, 600, 700 and 800; 800 is only for the REASSURED letters. Headings balance their lines, and paragraphs use `text-wrap: pretty`. Reading text is never under 16px. A few map names, pins and gel notes are 0.95rem.

### Named Rules

**The Quiet Scale Rule.** A section title is two and a half times the size of the text under it, and a page title no more than three and a half. Weight and colour make a title, not size (the client, 29 December 2026: "don't you think the fonts etc are too big"). Text a reader reads through is `--fs-body`; do not add sizes between it and the lead.

**The Two Weights Rule.** A section or page title is one sentence in two weights: the part that matters at 700 and the rest at 300, by `<span class="h-mark">`. The heavy part comes first. Same size, same colour. A short title ("Our Latest Work") stays at 700. Where the heavy part ends a sentence or a clause, the light part has a line of its own, on every page (`.h-own`, added at build): a sentence to a line. Where it runs on ("At a Glance", "Questions We Are Asked"), it stays in the line. A title or paragraph never ends on one short word by itself: the build joins its last two words (`keepLastWords` in `src/lib/title-case-page.mjs`), since Safari balances lines only since iOS 17.5.

**The Label Under Rule.** A label, category, kit code or scientific name goes under its heading, never over it: "Blood Disorders", then "Haemoglobinopathies". There are no eyebrows. The page opening's `.kicker` follows the `h1` in the markup and on the screen, in spite of its name.

**The Built Capitals Rule.** The source keeps plain words. `src/lib/title-case-page.mjs` lists the selectors that count as titles, and `src/lib/title-case.mjs` capitalises their main words at build. Small words (a, an, and, as, at, but, by, for, from, in, into, nor, of, on, or, per, than, the, to, via, with) stay small. Paragraphs, captions, links inside text and questions stay sentences. Never use `text-transform`. A new kind of title is added to that list.

## Layout

The root size grows with the window: `clamp(100%, 0.5vw + 0.55rem, 150%)`. That is 16px up to 1440px and 24px from about 3040px, so a television gets larger type rather than a thin strip. Sizes are in rem for this reason.

| Token | Value | Use |
| --- | --- | --- |
| `--pad` | `clamp(1.25rem, 4.2vw, 6rem)` | the least side margin |
| `--frame` | `clamp(80rem, 68vw, 118rem)` | the widest content |
| `--edge` | `max(pad, (100vw - frame) / 2)` | where content starts, for things that bleed |
| `--band` | `clamp(3.25rem, 2.25rem + 3.2vw, 6rem)` | space above and below a band's content |
| `--gap` | `clamp(1rem, 1.8vw, 2rem)` | between columns |
| `--head-h` | 4.75rem; 4.5rem below 62rem | the header |

`.wrap` centres content at the frame. Bands always fill the window. A band's head (`.head-split`) uses twelve columns from 62rem: title in the first seven, lead in the last five, their first lines level. Columns are deliberately uneven where items differ in weight (the work cards, set so that both photographs are one height), and equal only for true equals such as the team.

### Breakpoints

| Width | What changes |
| --- | --- |
| 23rem and below | tighter header |
| 40rem | paired columns begin |
| 48rem | tables and tabs take their wide form |
| 62rem | the main change: header links replace the Menu button, twelve columns, steps run sideways |
| 72rem | the team in its widest grid |

Two further cases: a phone held sideways (40rem to 61.99rem wide, 32rem high or less), and the film's wide form (56.25rem wide or more and at least 21:20).

### Every screen

The site is built for a 320px phone up to a 5120px ultrawide and a television. `npm run build`, then `npm run sweep`, checks Technology; `npm run sweep -- / /solutions/` checks the pages named. `--sizes`, `--out`, `--jobs` and `--reduced-motion` narrow or change the run.

- **Phones:** 320x568, 360x640, 375x667, 390x844, 430x932; sideways 667x375, 844x390, 932x430.
- **Tablets:** 768x1024, 820x1180, 1024x1366, 1024x768, 1180x820.
- **Laptops and desktops:** 1280x720, 1366x768, 1440x900, 1536x864, 1920x1080, 2560x1440.
- **Television:** 960x540, 1280x720, 1920x1080, 3840x2160.
- **Ultrawide:** 2560x1080, 3440x1440, 5120x1440.

It looks for sideways scroll, text overlapping by more than 2px, the film nearer than 3rem to the words, a first screen without its heading and action, content narrower than half the window (40% beyond 3840px), phone controls under 44px, text under 16px at 390px, and the map key covered.

What every device is owed (31 December 2026, the user: "It is not mobile ready as i see a odd gray color etc in mobile"; `tests/devices.test.mjs`):

- **No grey, ever.** Two things made it, and neither can come back: a grain that had to be blended (Paper, below), and a shadow under a 3D object on a phone whose graphics cannot draw one, which came out as a grey square. `shade.js` asks before anything is drawn and looks at the first drawing; if either says no, the finished picture stays.
- **The phone's own bar, and what shows when a page is pulled past its end,** take the colour of the sheet that is there (`round()` in `layout.njk`).
- **A notch:** sheets run under it and words stay clear of it (`--pad`, and the foot of the menu and the footer).
- **Touch:** what answers a pointer is inside `@media (hover: hover)`, so nothing stays lit after a tap. The tap itself shows in pale blue.
- **The opening of the home page is one window high,** on an ultrawide screen too. The objects are measured by the height there, and stand nearer the words.
- **The enquiry form** is in the page's own type, so it grows with it; its fields are never under 16px, or an iPhone would zoom in on them.
- **Older iPhones (iOS 16.4 and later).** A new feature needs an answer there: a biography's popover has one in `stories.js`.

## Elevation & Depth

Depth is real here, small, and always lit from the upper left. There are four heights and nothing between them.

| Height | What | How |
| --- | --- | --- |
| **Pressed in** | the places of icons and step numbers | `--pressed`: shade on the upper left, light on the lower right, `--quiet` inside |
| **On the sheet** | text, scored lines | `--score`: a two-tone line, 0.125rem, shade over light |
| **Lying on it** | photographs, panels, the solid button, a chosen chip, a marked state on a map | `--lift`: a tight contact shadow and a soft one, down and to the right |
| **Held above it** | the menu, dialogs, the maps' cards, and the cut piece with its own drawn shadow | `--lift-more` |

Shadows are warm brown (`rgb(120 62 24)`), never grey or black. Nothing glows, nothing blurs what is behind it, and a shadow never falls up or to the left. Under the pointer a solid button rises 0.12rem; nothing else changes height.

## Shapes

- **Sheets** run edge to edge. Their sides are the window's; their foot is torn.
- **Cut things** (photographs, panels, the dialog, the map's card) are square, or have a 0.2rem corner.
- **Pill (2rem):** buttons, map layers, state chips, tags.
- **Circle:** close and open controls, social links, pressed places, pins.

### Paper

| Form | How | Means |
| --- | --- | --- |
| **Grain** | `src/assets/paper/grain.webp`, one tile of faint light and shade on nothing, laid over any sheet's colour (`base.css`) | this is a sheet |
| **Torn edge** | `.sheet` on the lower band. The sheet above ends in its own colour, cut to `edge-shape.webp`; the lower one carries `edge-light.webp`, the torn fibre and the shadow. Both are drawn from one line and start at the same point (`--along`), which changes down the page so no two tears look alike | a new sheet begins |
| **Scored line** | `--score`, `--score-down` | a row's edge; from one numeral to the next, "then" |
| **Pressed place** | `.door-mark`, `.crit-icon` | here is one of a set |
| **Drawing** | `drawing-*.webp`, in `.kit-shot`, `.method-steps` and `.family-shot` | a test that has no box yet (a muscle, a drop of blood with DNA, a capsule with DNA), a step of the method, or a family of tests (round cells and a sickled one, a muscle) |
| **Dash** | `.points`, `.kit-points`, `.develop-when` | a list item |
| **Plus** | two bars; open, it loses its upright | this opens (`.faq`, `.opens`, a team card) |
| **Opening piece** | `.cut` with `data-scene` or `data-boxes`, see Motion | the page's subject |

`npm run paper` draws the grain, the edges and the cut pieces' finished pictures; `npm run paper -- drawings` draws only the drawings that stand on white sheets (three on Solutions, one of them also on Home, five on Technology, and the blood cells on Home), and `npm run paper -- kits` only its boxes; `npm run paper -- sheets` also draws the home page's opening sheet, with the round cells pressed into it (`scripts/paper`, a small path tracer; about four minutes).

A grained thing needs a `background-color` of its own, since the grain is see-through. Never draw a texture that has to be blended to look right: until 31 December 2026 the grain was a grey tile under `background-blend-mode`, and a phone that did not blend it showed every sheet grey (`tests/css.test.mjs`).

**The One Cut Rule.** A page has at most one piece in its opening, in the round (on Solutions, the boxes; on a condition's page, its cells or its nerve; on Partner with us and Contact, a few small things that belong together), and it names the page's subject. Never use one as decoration, never put words over it, and never recolour it.

**The Honest Number Rule.** Numerals joined by a scored line mean a sequence. Use them only where the order is real: the method, developing a test, each partner's steps, the testing model. Plain small numerals (`.gap-n` on a test page) only count.

**Icons.** Lucide line icons at 1.75 stroke, inlined by `{% icon "name" %}` (`src/lib/icons.mjs`), for controls and contact details; company marks come from Simple Icons by `{% brand "name" %}`. Text links end in one 18 by 12 arrow (`links.njk`). No icon fonts, no emoji, no characters used as pictures.

## Components

Templates are in `src/site` and `src/site/_includes`; styles in `src/css/parts` (`shell.css`, `home.css`, `blocks.css`, `film.css`, `pages.css`).

### Buttons and links

- **Solid** (`.btn.btn-solid`) for the page's one action, **line** (`.btn.btn-line`) for the second. Pill, at least 2.9rem high, 600 weight. The solid one lies on the page and casts a shadow.
- **Hover and focus:** the solid button deepens and, under a pointer, rises a little; the line button fills with ink. **Pressed:** scale 0.985.
- **Focus:** a 0.2rem ring in `--focus`, offset 0.22rem, on everything.
- **Text link** (`.link`): 600, a thin underline that darkens on hover, with the arrow when it leads to a page. On touch screens a link standing alone is padded to a finger's height.
- Any button that asks for contact opens the enquiry form where the reader is, by the `enquire` filter, carrying what it knows (who, condition, topic). Without script it goes to `/contact/`.

### Header and menu

`.site-header` (`header.njk`) is sticky and takes the paper of the band passing beneath it (script in `layout.njk`); once the page has moved 8px it is a sheet of its own, with grain and a shadow (`.is-stuck`). Emblem, name and tagline on the left, five links and one solid button on the right. Home is first in the Menu panel and in the footer's Company list, not in the bar, where the emblem leads there. The current page's name is underlined in `--accent`. Below 62rem the links go into `.menu`, a `<details>` whose butter sheet slides down over the window.

### Openings and closings

- **Opening** (`.open`, `opening.njk`): title, label, lead, tags, actions, credentials, in that order, with the page's cut piece beside them, or above them on a phone. Front matter sets `paper` and `cut`.
- **A condition's opening** (`.open:has(+ .test-about)`, `pages.css`): the words and the picture stand about one middle line, and the opening is only as tall as its words, so the next sheet shows on a laptop (the user, 29 December 2026: "the hero section has a lot of empty space"; the words had been set at the foot of a full-height opening). The picture is `--cut` wide, `min(38vw, 36rem, 64svh)`, and adds no height of its own: what is drawn fills the middle of its square, and the rest is room for shadows, which reaches past the words' row above and below. "About the Condition" follows the words a line under them. Below 62rem the picture is small (`min(60vw, 17rem)`; 20rem on a tablet) and stands over the title, so the title and the first words are seen at once.
- **Closing** (`.closing`, `closing.njk`): a butter sheet with a giant title, a lead, one solid and one line button. The default words are in `site.json`; a page's `closing` front matter replaces them.
- **Credentials** (`.creds`, `credentials.njk`): ICMR approval, patents with the two flags (`flags.njk`), and sites. They are statements and never links. The site count comes from `src/site/_data/work.js`, never typed.
- **Notice** (`.notice`, `notice.njk`): the message to individuals, on Contact.
- **Footer** (`.site-footer`, `footer.njk`): the one sky sheet on most pages. The emblem and name, one line on the company (`footer.about` in `site.json`) and the social marks are one block; beside it, beginning level with it, three short lists (Solutions and Company, five links each, and Contact); then the small print, its copyright year moved on by script when the year turns (`src/lib/year.mjs`), with Privacy and Terms and, last, who made the website: "Made with love by CodeAstra" (`footer.credit`, 1 January 2027, the user), in the small print's own size and colour but for one warm word: "love" is in the sheet's ember, semi-bold and pressed into the paper (`.foot-love`; the user's choice of four ideas). Only the name is a link; it opens in a new tab, and its line turns ember when it is pointed at. No logo and no heart, and nothing moves. About half a laptop's screen tall (29 December 2026, the user: "can you better the footer"; until then the name had a row of its own and it filled four fifths). Partner with us is the header's button and Team is part of About, so neither is repeated here.

### Home

- **Opening** (`.hero-home`, `index.njk`): seven slides, then the credentials; see The slides, below. `.news` shows a running event from `src/site/_data/announcements.json` between its dates, in Indian time, over the first slide's title; the list is empty now.
- **Credentials** (`.proof-band`): a strip of the cream sheet, torn along its head (`.proof-edge`), lying over the slides' foot by `--lap`, so on a wide window it closes the first screen.
- **Events** (`.events`): three photographs, 16:9 and whole, one large and two stacked, with date and event under each (`.record-label`).
- **REASSURED** (`reassured.njk`, words in `src/site/_data/reassuredCopy.json`): title and lead, the word in nine even columns as buttons (`.word`), and under it the nine criteria (`.criteria`), three by three, then two by two and one by one as the window narrows. Each has its letter in blue, its icon in a pressed circle and a scored line above. Pointing at a letter or a criterion, or focusing a letter, fills the pair with `--mark`; a press brings the criterion into view if it is not. Nothing in it moves by itself or with the scroll, at the client's request.
- **Platform** (`.platform`), before REASSURED, so that what is tested for comes first: one white sheet on sky, as Solutions' kits stand on theirs. The blood disorders have two columns of three and the muscle disorders one, so every row is level; each family (`.family`) is led by its drawing and lists its conditions with their codes. Along the foot, under a scored line, what is in development and the open place, "Your condition next." On a tablet the two families stand side by side; on a phone one is under the other.
- **Latest work** (`.work-card`): a photograph, whole, then its title and its category. Only the company's own photographs, never one by others over its own work. The words are plain; "All our work" beside the title is the one link.
- **Doors** (`.door`, `doors.njk`, `src/site/_data/doors.json`): three kinds of partner on one white sheet, a scored line between them, each with its icon in a pressed circle, leading to its tab on Partner with us. The founder signs below (`.signed`), beside the solid button that opens the enquiry form, the email and the phone. The band is butter, as a closing is.
- **Titles below the opening** give the light half a line of its own, as a closing does, so that neither half is cut in the middle.

### The slides

The client asked for them on 29 December 2026: "i want slide which says 'Low Cost per Test' etc with some 3d elements or images like mylabglobal". `hero.js` changes them, `home.css` places them, `hero-objects.js` draws the objects with three.js.

| Slide | Object | Photograph | Paper |
| --- | --- | --- | --- |
| Precision genetic diagnostics. | A helix of DNA with one letter red, and the sickled cell that letter makes, in the same red, among round red cells in a softer one: "One changed letter of DNA does this" | - | apricot, with cells pressed into it |
| Low cost per test. | Rupee coins; the large one turns over | - | sky |
| Same-day results. | A clock whose hands run through a working day | `lab-gel`: a gel being read | butter |
| Easy to scale and adapt. | A tile with a dried spot, and other tiles joining it | - | apricot |
| Simple blood collection. | A sample card whose four places are filled, a drop at a time | `method-fingerprick`: a finger prick | sky |
| No DNA extraction. | A disc from a dried spot falling into a PCR tube | `lab-tubes`: PCR tubes in a blue rack | apricot |
| No big infrastructure. | A PCR machine; its lid closes and its curves rise | `lab-strip`: a strip of PCR tubes being filled | butter |

- **A slide is a sheet of paper.** The next one slides in over the last, torn edge first (`.slide-edge`). No two neighbours share a paper; the order is in `reasons` in `index.njk`, and `SHEETS` in `hero-objects.js` must match it, for a shadow is the colour of its sheet.
- **Photographs** are used where there is a scene to show ("It is not a necessity to have 3d objects in all the seven slides... introduce image where it makes sense", the client, 29 December 2026). The sheet is torn open over the photograph (`.slide-photo`, `.tear`) on its head, its foot and the side towards the words, and it runs off the page on the other; on a tall window it crosses the page above the words. As the slide arrives the last strip of paper is ripped away (`.slide-flap`), and the object stands in front, across the torn edge (`.is-front`). Hands or instruments, never a face; nothing is written on it. Its colours belong with the papers: blues, whites, amber (a glossy red PCR machine was dropped on 29 December 2026, for it "does not sync with the website theme"). These are stock photographs, credited on Terms: the company's own should replace them. To change one, put it in `src/images-src`, add its row to `CREDITS.md`, run `npm run images`, and change `photo`, `at` (which part is kept) and `alt` in `reasons` in `index.njk`.
- **Words:** the reason's name at 700 and its line at 300, as the first slide's title, arriving a word at a time (`.hero-word`), and one line button to the page that shows it. The solid button is on the first slide only.
- **The rail** (`.rail`) along the foot names every slide, and a line fills while a slide stays. Below 62rem only the lines are seen.
- **The helix** is built as DNA is: right-handed, ten and a half pairs to a turn, a turn about 1.7 times as long as it is wide, a wide groove and a narrow one, flat bases that always pair with the same partner (A orange with T red, G teal with C butter). A piece this short is stiff, so it is straight and turns as one body. The changed letter faces the reader while the slide is read. The client asked for this scene back on 29 December 2026, after a globe with India raised on it; a helix wound round that globe "does not look natural".
- **They change by themselves** every 4.5 seconds (6.5 was "too long", the client), and stop for good once the reader chooses one: the rail, an arrow key on it, or a swipe. They wait while a link or the rail is pointed at or focused, and out of sight.
- **There is no pause button in any opening**, at the client's request of the same day. Do not add one.
- **Objects** are solid and matte, in the site's blue, the papers and one red, lit from the upper left, each over its own soft shadow. They keep clear of the menu, the words and the rail, and a shadow never meets the edge of its canvas: where it is longer, the canvas is faded out (`mask` in `home.css`).
- **Without the script, or with reduced motion or data saving,** each slide has a finished picture (`slide-<object>-1200.webp`, made by `node scripts/paper-stills.mjs slides`; run it after changing an object). Without any script the slides are a row to scroll sideways.

### The map

`.map-band` (`map.njk`, `initMap` in `src/js/site/main.js`, data in `src/js/map/map-layers.js`), on the home page. India cut from paper on cream: the country lies on the page, and each state a layer marks is coloured and raised a little over its own shadow. One SVG draws it and takes the pointer and the keyboard. Three layers (`.seg`): Sickle cell, Thalassaemia, Our work. Four levels, from white to orange (`--map-0` to `--map-3` in `tokens.css`): nothing marked, found, marked, marked most; a picked state is outlined in slate. The emblem pins every state we have worked in, on all layers. A state picked shows `.map-tip` beside it, or under the map when the figure is under 448px or there is no hover. `/?state=MH#map` opens with a state picked. A key and a "read as indicative" note stand beside it, always. Below 62rem the map comes straight after its layers, so what a layer changes is seen as it is chosen, and its sentence, key and notes follow.

### Kits and test pages

- **Kit sheet** (`.kitset`, `kit-set.njk`, data in `src/site/_data/kits.json`): up to three kits side by side on one white sheet laid on the band's own paper, a line scored down between them, boxes, names and links level. A sheet to each condition that has a page, with its name and one button (`groups` in `kits.json`). Two kits stand with their boxes beside their words; on a phone every kit does. Each kit is shown once on a page: until 29 December 2026 Solutions had them twice, in a line-up and as cards, and a condition's page named them up to three times.
- **A kit** (`.kit-card`): box, name, condition, the ICMR seal if it has earned it, its points under scored lines, and a request for its product sheet. LGMD, and the two kits under development, have a drawing of what they are about where a box will stand: solid, matte, in the slides' own materials and light (`scripts/paper/drawings.mjs`, `npm run paper -- drawings`). Never an empty circle: the user found it odd (29 December 2026). The boxes are pictures; the 3D viewer (`src/js/kits/viewer.js`) is used only by `npm run kit-stills` to make them. HbE, HbD and DMD boxes are drawn in the family's style until the print files arrive, and carry no approval mark.
- **Develop a test:** `.develop-path`, five joined steps.
- **Test page** (`test-page.njk`): its opening (see A condition's opening, and The conditions), condition (the one thing behind a click), what the test detects on kit sheets (one kit alone stands large beside its facts, `.kit-main`), who it is for (`.who`), why and comparison, the laboratory with what is in the kit on a white sheet beside it (`.kit-contents`), evidence, questions. Its deep paper is teal for the muscle family and apricot for the blood family; its pale paper is mint or cream. The kit sheets are white, so the band under them never is.
- **Comparison** (`.compare-table`): our column in apricot. On a phone each row stacks and names its columns, and ours runs from one side of the sheet to the other.
- **Gel** (`.gel`, `gel.njk`): a pale print lying on the sheet, with apricot bands (`--slab` and its companions in `tokens.css`), as a gel is printed in a paper; a key of Patient, Unaffected and Carrier turns the matching lane blue.
- **Specification** (`.spec`): facts as term and value under scored lines.

### Technology

Every group of facts lies on one white sheet, as the kits do on Solutions, or directly on the band between scored lines (29 December 2026; the user: "similarly can you see if you can improve our-work and technology page as well").

- **The method** (`.method-steps`): five drawings in a row, their numbers joined by a scored line; on a small window the drawing beside the name and the sentence under both. The drawings are in the slides' own materials (`spot`, `punch`, `mix`, `amplify`, `separate`, made in `src/js/site/step-objects.js` and drawn by `scripts/paper/drawings.mjs`; `npm run paper -- drawings`). They took the place of the poster's five panels, which were cartoon, cut-out and photograph by turns. Their card, tube and PCR machine repeat the home page's; a change to those in `hero-objects.js` has to be made there too. **Each does its one action, once** (the owner, 29 December 2026: "Play once, step by step"): the drop lands and fills the third place, the disc falls into the tube, the pipette's drop falls and the level rises, the lid closes and the run draws itself, the bands travel through the gel; the line to the next number fills in `--act` as each ends, and then everything is still. `src/js/site/steps.js` draws the same objects live on a canvas laid exactly over each picture (`CUT` in `step-objects.js` is where `paper-stills.mjs` cuts each one; `node scripts/paper/step-views.mjs` prints it again after a picture changes). The words never wait for it. The pictures stay, untouched, with reduced motion or data saving, without WebGL, if the script is slow or fails, if the drawing is lost, and if the row has already been seen when the script is ready: a picture is never swapped under a reader's eyes. No pause button, no replay (under five seconds; the user). `tests/steps.test.mjs` holds it to this.
- **What a laboratory needs** (`.lab-needs`): eight cells, four across. A small question, its answer large enough to be read in passing, then the rest of it.
- **Approvals** (`.approvals`): ICMR approval first and large, with a filled seal; the other three beside it.
- **The dossier** (`.doc-list`): three sheets laid one over another, one button for all three. "On request" is said once, in the title.

### Partner with us

`.tabbar` and `.tab-panel` (`src/js/site/tabs.js`): three audiences, one shown at a time, with the address fragment opening the right one. The bar belongs to the opening's butter sheet, and the chosen tab to the white one under it. On a phone the three are pills, as the map's layers are, and the white sheet starts under a tear. Without script they are three plain sections. Inside: `.gains`, `.flow`, `.answers` and `.model`, the six-step testing model whose last phase, care, is a deeper apricot. `.start-steps` closes the page.

### Enquiry form

`enquire.njk`, `src/js/site/enquire.js`, `src/site/_data/enquire.json`. Our own form since 1 January 2027 (Fillout's until then), in our dialog (`.enquire`) and in the page on Contact (`.enquire-inline`). Four fields, the user's ("Let us keep the form small"): Name, Email, Contact Number, and Organisation / Hospital / Clinic / Lab's Name, which may be left blank and says so. Email and number stand side by side from 40rem. A field is pressed into the sheet, with an outline of at least 3:1; its label is always in view, and nothing is written inside it.

Web3Forms (`action`, `accessKey`) emails each enquiry to the inbox the key belongs to; the key is public by design. Nothing is fetched from it before the form is sent. The email also says which button was pressed, the condition, what was asked about and the page, and its subject names who is asking and about what.

A fault is said beside its field, in `--drop` with an icon, when the form is sent, and goes as soon as it is put right; the first one takes the focus. While it is sent the button reads "Sending…" and a second press does nothing. If it cannot be sent, what was typed stays, and the email address and phone are given. Sent, the form gives way to a short thank-you. Escape, the close button and the backdrop close the dialog, and focus returns to the button that opened it. Without script every button leads to Contact, where the form posts by itself.

On Contact from 62rem the form and the other ways to reach us stand side by side, their titles level, and the two addresses side by side where there is room, so that a short form leaves no large empty place beside them.

### Our work

- **Photographs** (`.albums`, `our-work.njk`): in albums, one to an event; see Imagery.
- **Viewer** (`.pswp-ll`): PhotoSwipe on cream, the caption below the photograph, controls in slate and blue.
- **Field map** (`.fieldmap`, `src/site/_data/fieldmap.js`, sites in `sites.json`): fifteen sites in nine states and Delhi, cut from paper like the home page's map. States with field work are raised and pinned with the emblem; Odisha, where there is an account and no site, is paler with an open ring and is not counted. It opens on the state with the most sites (`start`), so that the panel, on a white sheet beside the map, has something to say. Chips and arrow keys change the panel. Without script every panel is shown.
- **Accounts** (`.field-stories`, texts in `fieldStories.json`): three side by side on one white sheet on sky. How each begins is there to read; the rest, and what it led to, open in place. A state's link on the map opens its account.
- **News** (`.news-list`) stays out of the page until it has articles.

### Partners, About, small pages

- **Logo wall** (`.logo-wall`): the title alone on a strip of apricot, and under its torn edge one white sheet scored into a place for each logo, the scores running to the sheet's own edges. The logos are printed on it (multiplied, so a file's white ground gives way to the paper), each sized by its proportions to one visual weight and never larger than its file. The rows follow the order of `partners.json`, science, foundations, then patient groups: five, four and four on a wide window; three, two, four and four on a tablet; one and then pairs on a phone. The logos are what the reader lands on (29 December 2026, the user: "as soon as you land in partners page, you see a lot of space and not logos"): the rows go by the window's height as well as its width, so on a computer or a tablet all thirteen are on the first screen, and nothing stands beside the title. A logo added or removed changes the rows in `pages.css`. No cut piece: the page is its logos. The partners have given permission.
- **Founders** (`.founder` in `.founders`): a pair with one structure. From 62rem the portraits stand at the two ends, equal in size, with names, sentences and buttons level (subgrid), and his honours (`.founder-record`) in the column between, close to him; below that each is a row, portrait beside words, his honours under him. His portrait is drawn 1.3 times larger in its frame so that the two faces match. A story button opens the panel described next. His record is two groups (`.founder-record`): the posts he has held, under scored lines (`.founder-posts`), and his fellowships on a white sheet laid on the cream one (`.founder-honours`). Each stands beside its institution's logo (`src/assets/logo/institutions`), never recoloured; the four academies' round seals (`.founder-academies`) stand in a row over their names, or a line each where the sheet is narrow. TWAS is shown by its own mark, without UNESCO's emblem. In a story panel the portrait stands beside the name (`.bio-head`), and a story of several paragraphs opens on a larger first one.
- **Team** (`.tcard` in `.tgrid`): the portrait with nothing on it, and beside it the name, the role in bold and one sentence under one scored line; three to a row, two on a tablet, one on a phone. The name is the button that opens the biography in `.bio-panel`, a native popover from the right, at most 40rem wide, and it covers the card. No logos and no second fact: the client asked for "a clean design" (29 December 2026).
- **Patron and advisers** (`.guides`): the patron on a white sheet laid on the cream one (`.patron`), as the founder's fellowships are, his record in rows; the advisers beside him, as the team's cards are.
- **Mission** (`.mission`) and **facts** (`.facts-grid`).
- **Policies** (`.policy-part`, `policy.njk`), with photograph credits on Terms (`.credit-list`).
- **404** (`404.njk`, `not-found.js`): a gel whose expected band is missing, with "Run it again".
- **Questions** (`.faq`, `faq.njk`): `<details>` rows with the plus, and the matching structured data.

## Motion

What stands in a page's opening drifts a little, at the client's request of 29 December 2026 ("add some 3d animations to it to make it more lively"), and the home page's slides change and their objects move. Everything else answers the reader. Nothing else loops. The curve for most of it is `--ease`, `cubic-bezier(0.16, 1, 0.3, 1)`.

| What | When | How long | With reduced motion |
| --- | --- | --- | --- |
| Solutions' boxes are set down one after another, then the card | once, when first seen, on a wide window | about 1.9s | the finished picture |
| They turn about 3 degrees each way, and lean with the mouse | after that, while in view | a period of 17s | none |
| A condition's cells, its nerve and muscle, the partners' things and Contact's drift: a few hundredths of their size, and a few degrees | from the finished picture, while in view, on a wide window | slow, periods of 13 to 30s | the finished picture |
| A home slide slides in over the last | every 4.5s until the reader chooses one, or when chosen | 0.85s | changes at once, only when chosen |
| A strip of paper is ripped off a slide's photograph, which draws back a little | its slide is shown | 0.9s; 5s | already open |
| A slide's title comes a word at a time | its slide is shown | 0.65s a word, 0.045s apart | in place |
| A slide's object arrives, then floats and does its one thing | its slide is shown | about 1.1s, and its story within 4.5s | the finished picture |
| Technology's five steps each do their one action, and the line to the next number fills | once: a third of the row in view on a wide window, one after another; each as it comes into view on a narrow one | about 1s each, 4.5s in all | the finished pictures and the scored line |
| It tilts a few degrees with the mouse | mouse only | follows it | none |
| `.rise`: an opening's words | page opens | 0.7s, 0.08s apart | in place |
| One page gives way to the next | following a link, where the browser can | 0.28s | plain change |
| A solid button rises; a line button, chip or door fills | hover, focus | 0.25 to 0.35s | at once |
| The menu's sheet slides down | opened | 0.4s | at once |
| A line is drawn under a header link | hover, current page | 0.35s | at once |
| Disclosures, biography, enquiry dialog | opened | 0.4 to 0.45s | at once |
| Photographs grow by 2 to 4% | hover | short | at once |
| REASSURED letter and criterion are filled | hover, focus | 0.15s | the same |
| Map states colour and rise, then names and pins | layer chosen | 0.45s a state, spreading from the middle of what is marked | at once |
| Gel bands run, then the key lights each lane | once, 70% in view | 1.5s, then 0.85s a lane | finished gel |
| Film | Technology opens | 4.69s | waits for "Play the film" |
| 404 gel and stamp | page opens, or "Run it again" | 1.1s, stamp at 1.35s | finished |
| Ring round a section an address jumped to | on landing | fades over 1.2s | not shown |

**The Still Scroll Rule.** Nothing is scrubbed or revealed by scrolling, nothing is pinned, and no script follows the scroll. A version of REASSURED whose letters fell to their lines was dropped on 29 December 2026 as "too dizzy and moving"; do not bring it back.

**The Still Page Rule.** Every page is complete before anything moves. Content is never hidden waiting for script.

### What stands in an opening

The site chooses it in a page's front matter (`cut`). Until 29 December 2026 each was one shape cut from blue paper; the user found them blurred, and they said little. `src/js/site/fold.js` still draws those shapes for the share cards named below; no page fetches it.

| Page | `cut` | Sheet |
| --- | --- | --- |
| Solutions | `kits`: the eight boxes, see below | apricot |
| Sickle cell, Thalassaemia, Spinal muscular atrophy | `cells-sickle`, `cells-thal`, `nerve-muscle`: see The conditions | apricot, cream, teal |
| Partner with us | `partners`: in the round, not cut (see The conditions) | butter |
| Contact | `reach`: see The conditions | apricot |

The other pages have none; Home has The slides. Share cards use the finished pictures, and pages without a piece borrow the nearest: `cut-sickle` for Our work, `cut-cell` for About, `cut-card` for Technology, and `partners` for Partners.

**It may never cost a reader the page.** The finished picture (`cut-<kind>-1200.webp`) is always in the markup. A few lines before first paint (`layout.njk`) decide whether it may move: WebGL 2, no reduced motion, no data saving. The picture comes back if the script has not arrived in four seconds, if the browser would draw in software, if the first frames are slow, or if the drawing is lost. Its room is kept, so nothing shifts. It draws only while it is on screen, and it gives way to the picture if it is too much for a device. It is left out of print. `tests/fold.test.mjs` and `tests/conditions.test.mjs` hold it to this.

A new piece is one entry in `conditions.js`, and then `npm run paper -- conditions`; it must name the page's subject.

### The conditions

Each condition's page opens on what the condition is, seen at a glance (29 December 2026, the user: "the 3d image seems to be blurred"). Until then each had one piece cut from blue paper: a ring, a crescent, a nerve. They were soft because they were one smooth shape drawn on a coarse grid of 72 cells, under a paper grain, over a shadow gathered at a third of the size and smoothed; their finished pictures were 1200px wide and were shown enlarged on a double-density screen; a shadow ran to the square's edge and was cut there; and a blue ring said little about thalassaemia, being close to the empty circle the user had found odd.

| Page | `cut` | What is shown |
| --- | --- | --- |
| Thalassaemia | `cells-thal` | Red cells as the condition makes them: three full and red, four small and pale, one of those with a target's raised middle |
| Sickle cell | `cells-sickle` | Round red cells in the softer red, and two that have sickled, in the stronger one. No helix: that is the home page's first slide |
| Spinal muscular atrophy | `nerve-muscle` | A motor nerve cell in teal, its long fibre in lengths of pale sheath, its ends lying on three fibres of muscle, which are the one warm colour |
| Partner with us | `partners` | A sample card with its four dried spots, and with it the three who work with us, as the tabs under it name them: a rack of tubes for a laboratory, a health centre for a programme, a heart for CSR and NGOs (29 December 2026, the user: "fix partner with us page too"; until then three petals of blue paper). The centre's cross is blue: a red one on white is the Red Cross's own |
| Contact | `reach` | The ways to reach us, as the page gives them: a letter in its open blue envelope, a phone with a conversation on it, and the pin that marks an address (29 December 2026, the user: "do the contact page too") |

The five openings share one layout, `.open.has-scene`: the words and the picture about one middle line, no taller than the words, so what comes next (the tests, the partners' tabs, the enquiry form) is on the first screen.

`src/js/site/conditions.js` draws them with three.js in the slides' own materials and light (`kit()` of `hero-objects.js`, the same sun, the same soft shadow in the sheet's own shade: teal's is `#2E5F5B`). Solid, matte, natural shapes; no gloss, no people, no needles. A cell takes no shadow from another cell, which read as a fault.

- **Sharp at every width.** The finished pictures (`cut-<name>-640`, `-1200`, `-1800.webp`; `npm run paper -- conditions`) are drawn at 3600px and made smaller. The largest the picture is ever shown is 36rem, 864px, so 1800px serves a double-density screen there. `sizes` is written in vw and px, because rem in that attribute is 16px whatever the root's size. The largest file is held to about 200 KB (`tests/conditions.test.mjs`).
- **Live from the picture.** On a wide window where pieces may move (`.folds`), `main.js` fetches `site-conditions.js`, which draws at the screen's own pixel ratio, two at most. The picture stays in sight until the first drawing, which is that same picture, lies over it: nothing is hidden first and nothing jumps. Then each thing drifts a little, slowly, and leans a little to the mouse. A phone or tablet keeps the picture, and so does a reader who has asked for less motion or to save data. It gives way to the picture if drawing is slow or lost. No pause button.
- **No shadow is cut.** Nothing is drawn within about 8% of the square's right and lower edges (the test looks along all four), and the opening keeps room under the picture, so the next sheet does not lie over a shadow.
- To change one, edit its list or its builder in `conditions.js`, then run `npm run paper -- conditions` and `npm run build && npm run social` (the share cards use these pictures). Teal and mint stay with the muscle disorders.

### The boxes together

Solutions opens on its eight LitLife™ boxes with a dried blood spot card in front of them (29 December 2026, the user: "rebuild the 3d in hero or come up with a better 3d image idea"), in place of the blue card, which did not say "kits". `src/js/site/boxes.js` draws them with three.js from their own print (`src/assets/kits`), and nothing is added to it: matte, at the print's own colours, the sun at the upper left, soft shadows in the apricot's shade. The other two ideas, a rack of eight tubes and a strand of DNA rising from the card, were not used.

It keeps the cut piece's promises: the finished picture (`cut-kits-1200.webp`) is in the markup and comes back whenever the drawing cannot run. A phone or tablet always has the picture, since the print is too small to read there and weighs ten times as much. There is no pause button (the user). When a box or a kit changes, change `BOX` and `FAMILY` in `boxes.js`, then `npm run paper -- kits`; `tests/boxes.test.mjs` holds it to `kits.json`.

### Opening film

Technology opens with a film drawn in three.js (`src/js/site/scene.js`, styles in `film.css`, markup in `technology.njk`): a card opens, a drop falls and soaks in, the card shuts, and the camera draws back until the cards are a map of India with the states we work in marked and pinned.

- One take, 6.56 seconds of film played at 1.4 times, so 4.69 seconds. It plays once: no scrubbing, captions, progress bar or replay. The timings are `TAKE` and `TIMING`.
- **The drop is 0.027 of the card's length.** The client asked for it small; do not enlarge it.
- The map stands upright. Codes printed on cards (`SCM / 100001`) are illustrative.
- At the end the pins, nine states and Delhi, become buttons. Each opens a card linking to that state on the home map. Pins shrink so that none touch; a name with no clear place is left off.
- On a wide window the film fills the band behind the words, and a veil of `--mist` keeps the words clear. The film stays at least 3rem from the text.
- If it cannot run, or has not started within 7 seconds, `src/assets/img/site-drop.webp` stands in.
- It takes its colours and typeface from the page's CSS.

## Imagery

### Photographs

- **Whole, with nothing over them.** An event photograph is shown at its own proportions: no crop, tint, gradient, text or badge on top. Its caption goes below.
- **No member of the public is named.** Public figures and our own people may be.
- **Places are given by state, never by town,** for field work, in captions, alt text and the map. A public event names its city, and Hyderabad is the company's address.
- Never let a picture of someone else's work read as ours. Our work shows only our own: its six stand-ins left on 29 December 2026, when two photographs of the laboratory came in (`work-lab-1`, `work-lab-2`). Their files (`gallery-*`) are kept, and credited on Terms, but no page shows them.
- Faces are never redrawn or generated.

**How they are set** (`src/lib/photo-groups.mjs`): in albums, one to an event, whose title says where it was so that the captions need not. An album of three or of five and more opens with a large photograph and two stacked beside it, on the right in one album and on the left in the next; the others stand in rows of two to four. Widths come from the photographs' own proportions, so a row ends level and nothing is cut. All are shown, with no button for more. In the viewer the album's title stands under the caption.

**To add a photograph to Our work:**

1. Put the original, 2400px on the long side at most, in `src/images-src`. Name it `work-<name>` if it is ours. Photographs by others are not shown here.
2. Run `npm run images`. It writes WebP at 640, 1280 and 1920 wide, never enlarging one of ours, and holds each to its size budget.
3. Add `{ "image", "alt", "caption" }` to its album's `slides` in `src/site/_data/gallery.json`, where it should appear, or add an album: `{ "id", "title", "mark", "slides" }`. Keep captions to about 30 characters and follow the rulings above.

The home page's event photographs (`work-hero-*`) also have a 2560 width; those masters come from `npm run enhance`, which enlarges by no more than two and invents nothing.

### Stills and share cards

- `npm run stills`, with the dev server running, takes the film's stand-ins and map pictures (`site-blank`, `site-drop`, `site-sample`, `site-batch`, `site-map`, `site-map-sickle`, `site-map-thal`, `site-map-work`) and the home share card, `src/assets/img/social.png`. Run it after changing the film, the colours it uses or the map.
- `npm run build && npm run social` takes every other page's card from `src/site/_social/card.njk` to `src/assets/img/social/`, 1200 by 630, on the page's own paper with its cut piece. Titles run to five lines at most.

## The logo

The logo is the client's existing identity and is never redrawn, recoloured or restyled. The masters and their rules are in `designs/assets/logo/README.md`.

- The site uses the emblem alone (`src/assets/logo/lightening-lives-emblem.svg`), with name and tagline set beside it in Anek Latin, small in the header and a little larger in the footer. Below about 160px wide the full logo's lettering cannot be read.
- Browser and home screen icons are in `src/assets/logo/icons`. The full logo is kept unpublished in `src/brand`.
- The logo's yellows, green, brown and maroon belong to it. Butter and teal are papers, not samples of the logo.
- As a map pin the emblem is used whole and means one thing: we have worked here.

## Voice and content

Clear, evidence-led and warm. Short sentences, plain verbs, Indian English (anaemia, haemoglobin, programme). The page copy is planned in `content/website-content.md`; its notes on colour and motion describe earlier designs, and this file replaces them.

- **What the company is:** an innovation-driven healthcare technology company that develops molecular diagnostics for inherited blood and muscle conditions. Not a charity, an NGO, a diagnostic laboratory or a seller of kits.
- **Proof stands beside the claim:** approved by ICMR, patented in India and Japan, CSIR-CCMB know-how, fifteen sites.
- **What is true of the sickle cell test alone** (ICMR approval in search titles, the read-out, the comparison, CSIR-CCMB know-how) stays on its page and does not spread to the platform.
- **Any inherited condition.** A test is developed for whatever a programme needs. Lists of conditions end with an open place for the next. Do not name a client or a request as an example.
- **Institutions only.** Say so near ways of making contact, and tell individuals where to go. Search titles and descriptions do not mention individuals.
- **The sample** is "a spot of blood on a card" or a "dried blood spot", not "a single drop". Collection is "minimally invasive"; "painless" appears only in REASSURED's own line.
- **Left out:** prices, procurement figures, new performance figures, "limitless", "revolutionary", "any genetic test is possible". REASSURED's 100% lines are the client's wording and stay with their source.
- **The map** says "reported in" and never "highest in", and is marked as indicative.
- **Buttons** start with a verb or name where they lead: "Partner with Us", "How the Test Works".
- **Section titles** have a full stop only when read as statements.
- **Unconfirmed facts** are written in the source as `[CONFIRM]`, `[TBC]` or `[PLACEHOLDER]`. The build leaves them out; nothing in square brackets reaches a page.
- **No cookie banner.** Analytics are disclosed in the privacy policy.

### Each thing said once

Each message has one home and other pages link to it. Look here before adding a line.

| Message | Its page |
| --- | --- |
| Patents | The home opening's credentials; Technology `#patents` |
| No cold chain, room temperature | Technology `#laboratory`; Sickle cell's comparison; the programmes tab on Partner with us |
| Method and laboratory equipment | Technology; a test's page links to `#laboratory` |
| The six steps of the testing model (`.model`) | Partner with us, programmes tab |
| The three kinds of partner (`.doors`) | Home |
| The notice for individuals (`.notice`) | Contact; the footer says it on every page, and Solutions answers it as a question |
| The states, by name | Our work; the home map |
| Training, counselling, nutrition, laboratory set-up, proposals | Partner with us |
| Technical dossier | Technology `#documents`; each kit's product sheet is on Solutions |

- About keeps the nutrition part of the mission and three facts: legal name, year, headquarters.
- Partner with us has no closing band; its last section holds the first step and "Looking for something else?".
- A test page shows no evidence band until it has evidence. A question that stands alone is open, under "A question we are asked".
- REASSURED keeps the client's wording, "Designed for individual testing and for large-scale public health programmes" included: it is the definition.

### The client's second list

Decisions of 28 December 2026 that still hold:

- Titles have their main words capitalised, and nothing is in full capitals. Names and the tagline keep their own.
- India's and Japan's flags, drawn as SVG, lead every "Patents granted in India and Japan" line. They are hidden from screen readers because the words name the countries.
- Partners is one still wall of logos.
- Our work opens on its photographs, with captions only.
- About starts with the founders; its `h1` is for screen readers only.
- Solutions shows eight kits. No approval mark is drawn on a box that has not earned one.

## Accessibility

The standard is WCAG 2.2 AA.

- Text meets 4.5:1 on every paper (see Contrast). Phone controls are at least 44px.
- A skip link comes first. Each page has one `h1`, and every section is labelled by its heading.
- Focus is always visible, and nothing needs a pointer: the map takes arrow keys and Escape, the REASSURED letters are buttons, tabs and state chips move by arrow keys.
- Cut pieces on inner pages, icons, edges and lines are hidden from screen readers; the home page's cell is described. The words beside them carry the meaning, and joined steps are ordered lists.
- The film is hidden from screen readers. Its pins are a real list of buttons, each named by its state with `aria-expanded` and `aria-controls`, and the card they open is announced.
- The map has a text summary, and its changing sentence is a polite live region.
- Colour is never the only sign. A chosen layer is raised as well as filled, the current page is underlined, a picked state is outlined, and a gel lane is named.
- Menus and questions are `<details>`, the form a `<dialog>`, biographies popovers. Pages read in full without script: tabs become sections, all photographs show, the film and map are pictures.
- `prefers-reduced-motion` is respected throughout (see Motion).

## Do's and Don'ts

### Do:

- **Do** name a band's paper with `data-paper` and let everything on it follow.
- **Do** set titles in 700 and 300, and put labels under them.
- **Do** begin a new sheet with `.sheet`, and mark rows with `--score`.
- **Do** join numerals with a line when, and only when, the order is real.
- **Do** light everything from the upper left, and make every new cut piece name its page's subject.
- **Do** show event photographs whole, with captions below.
- **Do** check a change with `npm run sweep`, from 320px to 5120px, and with reduced motion.
- **Do** put new words in `src/site/_data` or front matter, in plain sentence case.

### Don't:

- **Don't** put a label, number or eyebrow over a heading.
- **Don't** use dots as ornament, scatter paper scraps, or put words over a cut piece.
- **Don't** give a band, panel or overlay a dark or saturated ground, and don't use `--mark` for text or thin marks.
- **Don't** use teal or mint for anything outside the muscle family.
- **Don't** add gradients, glass, grey shadows, a second light, or large rounded corners on sheets, panels and photographs.
- **Don't** add a second typeface, or use 800 outside the REASSURED letters.
- **Don't** tie anything to the scroll, start a loop, or add a second thing that moves by itself.
- **Don't** lay text, tint or badges over a photograph, or name a town where we worked.
- **Don't** redraw, recolour or restyle the logo.
- **Don't** enlarge the film's drop.

## Where things live

| What | Where |
| --- | --- |
| Papers, type scale, measures | `src/css/parts/tokens.css` |
| Page, grain, torn edges, titles, buttons, links | `src/css/parts/base.css` |
| Header, menu, openings, closing, footer, enquiry | `src/css/parts/shell.css` |
| Home; shared blocks, map and gel; film; inner pages | `home.css`, `blocks.css`, `film.css`, `pages.css` in `src/css/parts` |
| Pages and shared templates | `src/site`, `src/site/_includes` |
| Words and data | `src/site/_data`, and each page's front matter |
| Cut pieces, Solutions' boxes, the conditions, film, movement, page behaviour | `fold.js`, `boxes.js`, `conditions.js`, `scene.js`, `motion.js`, `main.js` in `src/js/site` |
| Map data and geometry | `src/js/map` |
| Icons, photo groups, title case | `src/lib` |
| Picture originals and published pictures | `src/images-src`, `src/assets/img` |
| Build, paper, stills, share cards, sweep | `scripts` |
| Tests | `tests` |
| Brand facts and audiences | `PRODUCT.md` |
