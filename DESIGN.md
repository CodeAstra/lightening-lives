---
version: alpha
name: Lightening Lives
description: The design of the Lightening Lives website, chosen for production on 23 October 2026 (Design 11, Lumen) and refined on 25 October 2026. DNA-blue ink on ice white, Archivo for every voice, flat paper with hairline edges, named proof set in DNA blue, life green for what is pointed out, and one opening film in which a small drop of blood becomes a map of India.
colors:
  # Each name is the CSS custom property of the same name in the production stylesheet src/css/site.css (--canopy, --mist, ...); designs/src/css/lumen.css keeps the comparison page's copy.
  primary: "#0C4A6E" # canopy, under the role name that design tools look for
  canopy: "#0C4A6E"
  leaf: "#0369A1"
  moss: "#475569"
  mist: "#F0F9FF"
  paper: "#FFFFFF"
  sprout: "#E0F2FE"
  stone: "#F7F7F4" # the ground under the opening, since 25 October 2026
  meadow: "#BAE6FD"
  sun: "#6EE7B7" # life green: what is being pointed out; the token keeps the name it had when it was amber
  drop: "#A61B18"
  blood: "#6A2A20"
  line: "#0C4A6E2E" # canopy at 18%
typography:
  # Sizes are the largest each level reaches. Most are fluid: the Typography section gives the full range.
  display:
    fontFamily: Archivo
    fontSize: 4.1rem
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: -0.03em
  h2:
    fontFamily: Archivo
    fontSize: 2.4rem
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -0.03em
  h3:
    fontFamily: Archivo
    fontSize: 1.35rem
    fontWeight: 700
    lineHeight: 1.22
    letterSpacing: -0.015em
  row-title:
    fontFamily: Archivo
    fontSize: 1.125rem
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.015em
  vision-line:
    fontFamily: Archivo
    fontSize: 2.35rem
    fontWeight: 700
    lineHeight: 1.16
    letterSpacing: -0.03em
  action:
    fontFamily: Archivo
    fontSize: 1.6rem
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.03em
  word:
    fontFamily: Archivo
    fontSize: 7.25rem
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: -0.03em
  lead:
    fontFamily: Archivo
    fontSize: 1.3125rem
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: Archivo
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Archivo
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Archivo
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.55
  fine:
    fontFamily: Archivo
    fontSize: 0.9375rem
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: Archivo
    fontSize: 0.75rem
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0.07em
  button:
    fontFamily: Archivo
    fontSize: 1rem
    fontWeight: 600
    lineHeight: 1.2
  tag:
    fontFamily: Archivo
    fontSize: 0.8125rem
    fontWeight: 600
    letterSpacing: 0.01em
rounded:
  xs: 0.3rem # the map key's swatches
  sm: 0.5rem # every corner: buttons, tags, nav links, panels, pictures
  full: 999px # circles only: the film's button
spacing:
  frame: 82rem # the centred column's greatest width
  gutter: 4.5rem # side padding: clamp(1.25rem, 5vw, 4.5rem)
  section: 4.25rem # a section's top and bottom padding: clamp(2.75rem, 4.8vw, 4.25rem)
  header: 4.75rem # the sticky header's height
  xs: 0.5rem
  sm: 0.75rem
  base: 1rem
  md: 1.5rem
  lg: 3rem
  xl: 4rem
components:
  page:
    # the opening (the hero, and each page's opening)
    backgroundColor: "{colors.mist}"
    textColor: "{colors.primary}"
    typography: "{typography.body}"
  page-ground:
    # the page under the opening, between the paper bands (25 October 2026)
    backgroundColor: "{colors.stone}"
    textColor: "{colors.primary}"
    typography: "{typography.body}"
  secondary-text:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.moss}"
  label:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.leaf}"
    typography: "{typography.label}"
  button-solid:
    backgroundColor: "{colors.leaf}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 3rem
    padding: 1.3rem
  button-solid-hover:
    backgroundColor: "{colors.canopy}"
    textColor: "{colors.paper}"
  button-line:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.canopy}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 3rem
    padding: 1.3rem
  button-line-hover:
    backgroundColor: "{colors.sprout}"
    textColor: "{colors.canopy}"
  nav-link:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.canopy}"
    rounded: "{rounded.sm}"
    height: 2.75rem
    padding: 0.9rem
  nav-link-hover:
    backgroundColor: "{colors.sprout}"
    textColor: "{colors.canopy}"
  highlight: # a name that is proof is set in DNA blue, with no bar and no box; see Shapes
    backgroundColor: "{colors.mist}"
    textColor: "{colors.leaf}"
  tag:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.canopy}"
    typography: "{typography.tag}"
    rounded: "{rounded.sm}"
    height: 1.75rem
    padding: 0.6rem
  tag-proof:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.canopy}"
  segmented-control:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.canopy}"
    rounded: "{rounded.sm}"
    padding: 0.25rem
  segmented-control-selected:
    backgroundColor: "{colors.leaf}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    height: 2.5rem
  kind-card: # the four kinds of test, as rows under a 2px canopy rule
    backgroundColor: "{colors.mist}"
    textColor: "{colors.canopy}"
    padding: 1rem
  notice:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.canopy}"
    rounded: "{rounded.sm}"
    padding: 1.4rem
  vision-band:
    backgroundColor: "{colors.sprout}"
    textColor: "{colors.canopy}"
    typography: "{typography.vision-line}"
  partner-row:
    # who we work with: since 25 October 2026 (evening) a row of cells whose logos change in place; along the home opening's foot on mist until 12 December 2026, since then a paper band of its own under the opening, headed "We work with"
    backgroundColor: "{colors.paper}"
    textColor: "{colors.canopy}"
  announcement:
    # the event above the hero's heading, as a ticket: a life-green stub with the date, a perforation, the event on paper (25 October 2026, evening)
    backgroundColor: "{colors.paper}"
    textColor: "{colors.canopy}"
    rounded: "{rounded.sm}"
  place-chip:
    # since 25 October 2026 the emblem's disc; the state's name beside it has no box
    backgroundColor: "{colors.paper}"
    textColor: "{colors.canopy}"
    rounded: "{rounded.full}"
  map-state:
    backgroundColor: "{colors.meadow}"
    textColor: "{colors.canopy}"
  map-state-marked:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.canopy}"
  map-key-swatch:
    backgroundColor: "{colors.meadow}"
    rounded: "{rounded.xs}"
    size: 1.1rem
  rule:
    backgroundColor: "{colors.line}"
    height: 1px
  sample-drop:
    backgroundColor: "{colors.drop}"
  sample-spot:
    backgroundColor: "{colors.blood}"
---

# Lightening Lives: design

This file describes the design of the production site. It began as Design 11, "Lumen" (`designs/lumen.html`, chosen on 23 October 2026: DNA blue on ice white, a name that is proof set in DNA blue, the drop at its smallest, life green `#6EE7B7` for what is pointed out), and was **refined on 25 October 2026** after the user's review of the built site ("it has too much space"; the glass and the rounded type felt dated and not professional enough). The refinement kept Lumen's colours, film, page order and components, and changed what they are made of and how much room they take:

- **Archivo** for every voice, chosen over Instrument Sans and the previous Quicksand and Nunito (the user: "Let us go with Archivo"). Headings are set wide (`font-stretch: 112%`), text at normal width.
- **Less space:** sections about half the padding they had (68 px at a laptop's width, was 128), a smaller type scale, heading and lead aligned at the top, landscape pictures.
- **Flat material:** no frosted glass, no blur, no soft shadows. Paper on ice white with hairline edges, and one corner radius, 0.5rem, in place of pills. Lumen's pools of light were taken out too, and came back on 25 October 2026 (see "Surfaces, 25 October 2026").
- **A sticky header** that takes a solid ground once the page moves under it, and marks the page it is on.

The rules live in `src/css/site.css` (the tokens at the top; the "Refinement, 25 October 2026" block at the end). `designs/` keeps the comparison pages as they were and is not the reference any more. Where the site and this file differ, this file is the reference.

## Overview

Lightening Lives is a healthcare technology company in Hyderabad that develops molecular diagnostics for inherited blood and muscle conditions. Its tests work from a dried blood spot on a card, and it builds them into solutions for hospitals, laboratories and public health programmes. The people reading the site are clinicians, laboratory heads, district health officers, programme officers, NGOs and CSR funders. It is not for individuals looking for a test, and it says so.

The site should feel light, clear and sure of itself: a healthcare technology company with evidence behind it, not a charity. The line the user chose for it is **"Lab-grade trust, human warmth"**: serious science from an established company that invents things, with warmth because the work is about families. The client's visual wish is lightness: the page is ice white, with white bands, blue ink and one green for what is pointed out.

The whole design rests on one picture: a drop of blood falls onto a card, the card joins a batch, and the batch becomes a map of India made of cards. That is the opening film, and it is the only showpiece on the site. It opened the home page until 12 December 2026 and opens Technology since; the home page opens on the client's own photographs (see "The home opening in photographs; the film on Technology" at the end). Everything after it is a quiet, exact page: white and ice-white bands, blue ink, a precise grotesque, hairline rules and flat paper. Innovate's gel has one authored moment of its own: its bands run once and the page reads it, lane by lane (see "Enhancements, 25 October 2026 (evening)"); it was drawn in 3D for a day and went back to flat on 26 October 2026.

Five things were chosen by the client and stay as they are unless the client asks:

- **Type:** Archivo for everything, headings at width 112%. Chosen on 25 October 2026 (it replaced Quicksand and Nunito, chosen on 23 October).
- **Colour:** DNA-blue ink on ice white, with life green (`#6EE7B7`, the Lumen theme's own highlight; chosen on 24 October 2026 over the sun amber that had stood in for it since 13 October) for what is being pointed out on the map, in REASSURED and in the proof tags. A name that is proof is set in DNA blue, not marked in colour (23 October 2026; a bar, a box and a stroke were all tried first).
- **The film:** it plays by itself, in one continuous take of about six and a half seconds. It does not follow the scroll.
- **The drop:** small. Its radius is 0.027 of the card's length, the toolbar's "Smaller still" (23 October 2026, after "smaller" on 13 October).
- **The layout:** Design 10's order of sections and components, tightened on 25 October 2026 (see Layout).

## Colors

One family of blues does nearly all the work. Life green and red each have a single job.

| Token | Value | Role |
| --- | --- | --- |
| `canopy` | `#0C4A6E` | The ink: all text, borders of controls, the hover state of the solid button. `primary` is the same colour. |
| `leaf` | `#0369A1` | DNA blue: labels, link underlines, the solid button, the chosen map layer, and a name that is proof inside a heading. |
| `moss` | `#475569` | Secondary text: lead paragraphs, descriptions, notes. |
| `mist` | `#F0F9FF` | Ice white: the page, and the haze the film's cards fade into. Also the browser's `theme-color`. |
| `paper` | `#FFFFFF` | The second surface: alternate sections, the footer, the card stock in the film. |
| `sprout` | `#E0F2FE` | Hover fills, and the one tinted band behind the vision statement. |
| `meadow` | `#BAE6FD` | The map: a state that is not marked, and the field of cards seen from far away. |
| `sun` | `#6EE7B7` | Life green: what is being pointed out. See below. The token keeps the name it had when it was amber: it is `--sun` in the stylesheet and the film. |
| `drop` | `#A61B18` | The blood while it is a falling drop. |
| `blood` | `#6A2A20` | The blood once it has dried into the paper. |
| `line` | `canopy` at 18% | Hairlines between rows. |

**Life green means "this is being pointed out".** It is the Lumen theme's own highlight, the mint the first round of designs called life green, chosen on 24 October 2026 after sun amber had stood in for it since 13 October; it is the one colour on the page that is neither blue nor white. It fills the proof tag ("Approved by ICMR"), the states and places the map marks, and the REASSURED letter and criterion the reader is on; it rings keyboard focus and selected text; and, at a fifth of its strength, it is the green light behind every fourth band. It is never a section background, never a button colour and never text.

**A name that is proof is DNA blue.** Inside a heading, "ICMR", "CSIR-CCMB" and the like are set in `leaf` with no bar, box or fill (`.hl`). The blue says "you can check this" the way it says "this is a link" elsewhere. Chosen on 23 October 2026 in place of the bar of highlight colour under the name; the toolbar's **Mark** choice still offers the bar, Design 10's box and the stroke for comparison.

**Red is the sample and nothing else.** `drop` and `blood` appear only in the film and in the stills taken from it. Nothing in the interface is red.

**Blue and green are mixed through paper.** A map state, a card in the film and a swatch in the key are first lightened towards `paper` and then moved to `sun`: half-way is a pale mint (`#B6F3DB`), so a partly marked state reads as a lighter green and not as a third blue-green competing with `meadow`. The map, the film and the key share this rule (`markedColour` in `designs/src/js/lumen/main.js`, `PALE` in the film). It was written when the highlight was amber, which mixed straight into blue went through khaki, and it holds as it is.

### Contrast

Measured against WCAG 2 (4.5:1 is the minimum for text of this size).

| Text | on `mist` | on `paper` | on `sprout` | on `meadow` | on `sun` |
| --- | --- | --- | --- | --- | --- |
| `canopy` | 8.87 | 9.46 | 8.24 | 7.13 | 6.21 |
| `moss` | 7.11 | 7.58 | 6.60 | 5.71 | 4.97 |
| `leaf` | 5.57 | 5.93 | 5.17 | 4.47 (too low) | 3.89 (too low) |

`paper` text is 9.46 on `canopy` and 5.93 on `leaf` (the solid button). There are no tinted or blurred surfaces to measure beyond the colours in the table. A proof name in `leaf` sits in a heading on `mist` or `paper`, at heading size, so it clears the minimum with room.

So: `leaf` is for labels, links and proof names on `mist`, `paper` and `sprout`, never on `meadow` or `sun`. `sun` is 1.4:1 on `mist` and can never carry meaning as text or as a thin line by itself: it is always a fill with `canopy` text on it, or a dot with a `canopy` border.

### Colours in the film

The film is drawn in WebGL but takes its colours from the same custom properties: `--mist` for its background and fog, `--paper` for the card stock, `--canopy` for the card's print, `--meadow` and `--sun` for the map (lightened first, then moved to green, as above), `--drop` and `--blood` for the sample. Its lighting is set so that a matte surface facing up shows exactly its own colour, which is why the cards match the page. Change a token and the film follows; do not hard-code a colour in the scene.

## Typography

One face, **Archivo**, self-hosted as one variable file with a weight and a width axis (`@fontsource-variable/archivo`, the "standard" files: latin, and latin-ext fetched only for a character outside latin), offered across weights 400 to 800. The display voice (every heading, the REASSURED letters, the vision, the contact rows, the name beside the emblem, a marked state's name) is Archivo **700 at width 112%** with -0.03em tracking. Text is Archivo 400 at width 100%; buttons, tags and nav links 600; the label voice 700 at 0.07em, uppercase. The weights in use are 400, 600, 700 and 800; do not add others.

| Level | Weight and width | Size | Line height | Tracking | Used for |
| --- | --- | --- | --- | --- | --- |
| `display` | 700, 112% | home `clamp(2.4rem, 4.3vw, 4.1rem)`; inner pages `clamp(2.2rem, 3.8vw, 3.5rem)`; under 30rem wide `clamp(1.95rem, 9.4vw, 2.6rem)` | 1.02 | -0.03em | The page's one `h1` |
| `h2` | 700, 112% | `clamp(1.7rem, 2.6vw, 2.4rem)` | 1.08 | -0.03em | Section headings |
| `h3` | 700, 112% | `clamp(1.15rem, 1.4vw, 1.35rem)` | 1.22 | -0.015em | Headings inside a section |
| `row-title` | 700, 112% | 1.125rem | 1.25 | -0.015em | Titles in dense lists ("Why", REASSURED criteria, people) |
| `vision-line` | 700, 112% | `clamp(1.5rem, 2.6vw, 2.35rem)` | 1.16 | -0.03em | The vision statement |
| `word` | 700, 112% | `clamp(2.4rem, 8.4vw, 7.25rem)` | 0.95 | -0.03em | The nine letters of REASSURED |
| `brand` | 700, 112% | 1.25rem | 1 | -0.03em | The name beside the emblem in the header |
| `lead` | 400 | `clamp(1.125rem, 1.4vw, 1.3125rem)` | 1.45 | | The paragraph beside a section heading, in `moss`, at most 38rem |
| `body` | 400 | 1rem | 1.6 | | Running text, in `canopy` |
| `body-sm` | 400 | 1rem | 1.5 | | Descriptions under a `row-title`, the map's sentence |
| `small` | 400 | 1rem | 1.55 | | Notes, footnotes, the footer's small print |
| `fine` | 400 | 0.875rem to 0.9375rem | 1.4 | | The map's key, hint, sources and credits |
| `label` | 700 | 0.75rem | 1.3 | 0.07em, uppercase | Labels and data, in `leaf` |
| `button` | 600 | 1rem | 1.2 | | Buttons and nav links; text links are `body` at 600 |
| `tag` | 600 | 0.8125rem | | 0.01em | Tags, and the chips on the film and the map |

- Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`. Titles are in title case, set by the build (`src/lib/title-case.mjs`); nothing is uppercase.
- **Ink and grey.** Substance (row descriptions, bios, the facts, the steps) is `canopy`. `moss` is kept for leads, captions and small print, so the lead and the text below it differ in size and colour.
- Emphasis inside a paragraph is weight 600 in `canopy`, not italics.
- **The whole page scales on large monitors**: `html { font-size: clamp(100%, 0.5vw + 0.55rem, 150%) }` keeps 16px up to a 1440px window and grows with the window. Sizes are in `rem`: do not add `px` sizes (a test counts them).
- The type is tokens: `--ff-display`, `--ff-body` and `--ff-mono` (all Archivo; the film reads `--ff-mono` for the codes on its cards), `--display-stretch` 112%, `--display-weight` 700, `--display-tracking` -0.03em, `--label-weight` 700, `--label-tracking` 0.07em. Everything set in the display face takes all three display tokens, so the page has one display voice.
- The latin file is preloaded on every page, so the text is set once in its own type.

## Layout

**One centred column.** `.wrap` is 82rem at its widest (`--frame`) with side padding of `clamp(1.25rem, 5vw, 4.5rem)` (`--pad`). `--gutter` is the distance from the window's edge to the column's content; the header and the film (Technology's opening since 12 December 2026), which span the window, use it to line up with the column.

**Sections** have `clamp(2.75rem, 4.8vw, 4.25rem)` of padding above and below (`--section-y`: 68 px at 1440 px, was 128), and alternate between the ground and `paper` so that each reads as its own sheet; since 25 October 2026 the ground under the opening is `stone`, and each `paper` band is lit by one soft pool (see "Surfaces, 25 October 2026"). The order on the home page, as built (brought up to date 28 December 2026, when it went from nine sections to six; the thirteen sections of October, from "How it works" to "Contact", were cut to nine by the marketing review of 25 October 2026, and the film left for Technology on 12 December 2026):

| Order | Section | Surface |
| --- | --- | --- |
| 1 | The opening (`#top`): the heading, a sentence to a line, the buttons and the credentials, over a scene of red cells with the sickled one found by a ring; the six reasons along the foot | `mist` with pools of `meadow`, the six on `paper` |
| 2 | Recent events (`#events`): the three photographs, each whole | `stone` |
| 3 | REASSURED (`#reassured`) | `paper` |
| 4 | One platform (`#tests`): the tests | `stone` |
| 5 | The map (`#map`): where the need is, and where we work | `paper` |
| 6 | Partner with us (`#contact`): three ways to partner | `sprout` |
| 7 | Footer | `paper`, under a 2px `canopy` rule |

**A section's opening** is a twelve-column row on wide screens: the `h2` takes seven columns and a `lead` paragraph takes five, **aligned at the top** (`lg:items-start`; the lead drops 0.4em to meet the heading's cap height), with a 1.5rem gap. On small screens they stack. The section's content starts `clamp(1.75rem, 2.8vw, 2.5rem)` below (`--head-gap`).

**Splits** inside sections are 5/7 or 7/5 of twelve columns, with a 3rem gap growing to 4rem.

**Spacing** steps: 0.5rem, 0.75rem, 1rem, 1.5rem, 3rem, 4rem. Rows in lists have 0.95rem to 1.4rem of padding above and below.

**Breakpoints** are in `rem` and are chosen per component, where its content needs them, not from a global set. The ones that matter:

- 64rem: the header's links replace the "Menu" button.
- 64rem to 78rem: the name stays beside the emblem but "Every Life Matters" is dropped from the header, and the links tighten, so that everything fits on one line.
- 56.25rem wide and a window at least 21:20: the film fills the whole opening with the text over its left side. Narrower or taller than that, the film has a frame of its own under the heading. (Technology's opening since 12 December 2026.)
- 40rem, in a window wider than it is tall: the home opening's words stand over the scene's left side; in an upright window the scene stands under the buttons (28 December 2026).
- 40rem, 56rem, 60rem, 72rem and 75rem: lists go from one column to two, three or four.

**Touch.** Every control is at least 2.75rem (44px) tall. Buttons are 3rem.

**Other pages.** The film belonged to the landing page until 12 December 2026; since then it opens Technology, and the home page opened on photographs until 28 December 2026, when it took its scene of cells (see "The home opening as a scene of cells" at the end). The inner pages (`content/website-content.md`, Parts 3 to 5) are built from the same header, column, type scale and footer, on `mist` with the same bands, without the film (but Technology, since 12 December 2026): each opens with a label on a row of its own, then the `h1` and a lead in the seven-and-five split, with proof tags under the lead where the page has them. The comparison table, the numbered steps, the rows, the two families, the row of boxes, the questions, the pairs of sections, the accounts from the field, four up, the collaborators, the people (portrait entries) and the facts table are described under Components ("Inner pages"). The sites table and the entries on Our work are described there too; the components still to be agreed and added here are the boxes' 3D view and the enquiry form. On an inner page the bands alternate back from the closing band, which is always `paper`: the opening has 2.5rem under it and the first section 2.5rem above it, whichever surface it is on.

## Elevation & Depth

The page is flat. Two surfaces and hairlines do all the work:

- **The page.** The opening on `mist`, then `stone` with `paper` bands, each `paper` band lit by one soft pool of DNA blue from the left (life green from the right on every fourth). Nothing is blurred or glowing.
- **What stands on it** (outline buttons, the film's button, the map's segmented control, the notice, the menu panel, the chips over the film and the map) is `paper`, edged with a 1px `line` or a 2px `canopy` border. Pictures are edged with a 1px `line` drawn inside them. There is no shadow, except a faint one under the open mobile menu, so that it reads as lying over the page.
- **Rules.** A 1px `line` hairline separates rows. A 2px `canopy` rule opens a list or table (the first test, the evidence row, each audience, each kind of test, the first contact action) and tops the footer. Controls have a 2px `canopy` border.

The film is the only place with real depth: the shadow under the card's open cover, and cards fading into `mist` with distance.

**Focus** is a 3px `canopy` outline, offset 3px, with a 3px `sun` ring inside it, so it shows on every surface.

## Shapes

- **One corner, 0.5rem** (`rounded.sm`), for buttons, nav links, tags, the segmented control, the notice, the menu panel and every picture. Only the film's round button is a circle (`rounded.full`); the map key's swatches are 0.3rem (`rounded.xs`).
- **The dashed circle.** The card's collection circle is the design's one motif. It appears as a small dashed `leaf` ring between the five words under "Why". Use it sparingly, and only as a separator.
- **A name that is proof** is set in `leaf`, in the heading's own face, weight and size, with nothing drawn on or under it, and never broken across a line. The colour is the mark.
- **Icons** are drawn inline as SVG with a 2px to 2.2px stroke in `currentColor`: a right arrow on links and contact rows, and play on the film's button for a reader who asked for less motion. There is no icon set. The plus and minus on disclosures are drawn in CSS.
- **Pictures** are landscape: 4:3 for the steps and the blank card, 5:4 for the field photos; the people's portraits keep their own shape.

## Icons and highlighted headings

**Icons** (25 October 2026, the user: "icons should be used throughout the app to make it look professional"): Lucide line icons (`lucide-static`, ISC), inlined at build time by the shortcode `{% icon "name" %}` (`src/lib/icons.mjs`), all at a 1.75 stroke in `currentColor`, sized 1.25em by the text they sit in. Decorative by default (`aria-hidden`); `{% icon "name", "Label" %}` names one that carries meaning alone. An unknown name stops the build. An **icon tile** (`.icon-tile`) is a 2.75rem `sprout` square with 0.5rem corners and the icon in `leaf`; where it marks the pointed-out or the care side (REASSURED's chosen letter, the testing model's care steps) it fills `sun` with the icon in `canopy`. Social marks (`{% brand "linkedin" %}`, YouTube and X from `simple-icons`, LinkedIn's glyph written in the file) are filled and sit in 2.75rem round buttons in the footer. No emoji or Unicode glyphs stand in for icons.

**Highlighted headings** (the fi.co pattern the user liked): a heading's key phrase is set in `leaf` (`.h-mark`), the rest in `canopy`: "One test to screen. **The same test to confirm.**" On the home page the company's three words lead three headings this way ("**Innovate.** Patient, carrier or unaffected, read in one run."), instead of eyebrow labels over them. Life green is never the highlighted text: it fails contrast as type.

## Components

### The home page (25 October 2026)

Eight sections since the opening's third pass (see "The opening, third pass"; nine from the marketing review until then), nine since 12 December 2026: the opening, in the client's photographs since that day (the film, with the partners along its foot, until then; see "The home opening in photographs; the film on Technology" at the end); **We work with**, the partners' row in a `paper` band of its own (the grouped wall of logos, `.logo-band`, waits in the stylesheet for the Partners page: a `paper` band, each logo in a ruled cell under its group, seven columns from 64rem spanning 3, 2 and 2); **Innovate**, the gel (five lanes in HTML and CSS: marker, unaffected, carrier, patient, control; the carrier lane ringed in `sun`; each band travels down from its well once as the section comes into view, GSAP, `BOUND.gel`) beside four icon-led points (`.ticks`); **Diagnose**, the poster's comparison (`.compare-table.compare-compact`: on a phone each row is a card with the three answers side by side under short labels); **REASSURED** (`src/site/_data/reassuredCopy.json`, the poster's words, an icon tile per criterion); **Transform lives**, the testing model as six steps under "Testing" and "Care" rules (`.model`); **One platform**, two families as link lists with their product codes, "In development" and the dashed "Your condition next" tile; **the map**, with "Our latest work" beneath it as three compact cards (`.work-card`: picture, a small pale-green kind tag, title); and **three doors** to partner on a `sprout` band, signed by the founder with a small round portrait and the email and phone.

### Footer (25 October 2026)

One compact band under a 2px `canopy` rule: the brand lockup (emblem and name, as the header), the company line in `moss` and three round social buttons; three short link groups (Solutions, Company, Contact with icons); then one hairline and a single line of small print (copyright, trade mark, the notice for individuals) with the credits disclosure, Privacy and Terms. Links are 0.9375rem, 2.25rem tall. The two addresses are on Contact only.

### Header

Sticky, 4.75rem tall (`--header-h`), and laid over the top of the opening by a negative margin of its own height: over the film on Technology (whose opening it has been since 12 December 2026; it opened the home page until then), over the `mist` of the home page's opening. Transparent at the top of the page; once the page moves under it, it takes a `mist` ground and a hairline under it (`.is-stuck`, set by a few lines of script in `layout.njk`). Anchors stop below it (`scroll-padding-top`). Left: the emblem (3.25rem, 3.75rem from 75rem wide) with "Lightening Lives" beside it in the display voice at 1.25rem and "Every Life Matters" under it as a label. Right: five nav links, the current page's underlined 2px in `leaf` (`aria-current`), and a solid "Partner with us" button in `leaf`. Below 64rem the links become a "Menu" button that opens a full-width `paper` panel under the header; it is a `<details>` element, so it works without script. From 64rem to 78rem the tagline is dropped so the name stays; under 22rem the emblem stands alone.

### Buttons and links

- **Solid button:** `leaf` fill, `paper` text; `canopy` on hover. For the main action ("Partner with us").
- **Line button:** `paper` with a 2px `canopy` border; `sprout` on hover. For the second action beside it.
- **Nav link:** 2.75rem tall, 0.5rem corners, no border; `sprout` on hover; the current page underlined in `leaf`.
- **Text link** (`.link`): weight 600, underlined 2px in `leaf` with a 5px offset; on hover the underline thickens to 3px and its arrow moves 4px right.
- Colour changes take 0.16s.

### Label, proof name, tags

- **Label:** the small uppercase voice, Archivo 700 at 0.07em, in `leaf`. Names a thing ("One card", "Haemoglobinopathy", "Sources"); never a sentence.
- **Proof name** (`.hl`): a name inside a heading set in `leaf`, with no bar, box or fill (see Shapes). Only for proof a reader can check: "ICMR", "India and Japan", "CSIR-CCMB", "15 sites".
- **Tag:** 1.75rem tall, 0.5rem corners, a 1.5px border, Archivo 600. **Proof tag:** the same, filled `sun`, for "Approved by ICMR" and "Patented in India and Japan". Under an opening the proof is a row of **credentials** instead (since 25 October 2026, evening; see Enhancements). In Our work's sites table a screened site is a small filled circle, not an empty tag.

### Steps (How it works)

Three items: a 4:3 still from the film with a hairline edge, a label, an `h3` and a paragraph. One column on phones, picture beside text from 40rem, three columns from 60rem. The three `h3` lines were the film's three captions, word for word, until the captions went on 25 October 2026.

### Lists and rows

- **Why:** five large words separated by dashed circles, then eight `row-title` and description pairs in a grid of one, two or four columns with hairlines above each.
- **Kinds of test:** four rows, each under a 2px `canopy` rule, in one, two or four columns: the grammar of "Why", not boxes.
- **Tests developed so far:** a table-like list. Each row has the condition's name and a label on the left, and a description, tags and a link on the right. The last row is always the open place: "The condition you need next", with a link to contact.
- **Evidence:** four columns under a 2px rule, divided by hairlines, each heading carrying one proof name in `leaf`.
- **Audiences:** three columns, each under its own 2px rule.
- **Disclosure:** a `<details>` whose summary is a `leaf` line of text with a plus that becomes a minus.
- **Notice:** a `paper` box with a 1px border and a label, at most 48rem wide, its text in `moss`: the one message to individuals.

### The map

A map of India the reader can question. It is drawn in SVG, not WebGL, from the data in `designs/src/js/drop/`.

- **Segmented control:** three choices (Sickle cell, Thalassaemia, Our work) in a `paper` control with a 2px border and 0.5rem corners; the chosen one is `leaf` with `paper` text.
- **States** are filled `meadow`, lightened towards `paper` and then moved to `sun` by how strongly the chosen layer marks them: a fully marked state goes 90% of the way, which is `sun` itself; the others stop at a pale mint. The key's swatches are painted by the same rule, so they match the map in any colour the toolbar tries. Borders are 1px `canopy` at 40%. A grid of fine `paper` lines lies over the country, so it reads as the film's field of cards.
- **Names:** fully marked states are named in 0.8125rem Archivo 700 with a `paper` glow. Under 430px across the names are moved apart; under 235px only a picked state is named.
- **Picking a state** (pointing, tapping, or the arrow keys) lightens it halfway to `paper`, outlines it at 2.5px and replaces the sentence beside the map with what the map knows about that state under every layer. Escape, a second tap on the state, or a tap off the country lets go. The panel's space is reserved so the page does not jump.
- **Our work** marks the nine states and Delhi where the company has worked, as the other two layers mark theirs, with no pins for towns (R2; `LAYERS.work.places` is 0). A picked state (pointing, tapping or focusing it) carries its chip under its name on the map, what was screened there in the shortest form (content 6.2: "Maharashtra · SCA, sickle-beta thal., beta thal. · population and newborn"), and the panel beside the map gives 6.2's line for the state. Which town saw which screening is Our work's sites table.
- **Changing the layer** spreads the new colours outward from the middle of what it marks.
- A key, a line of sources and a full text summary for screen readers always accompany it. Without script the map is a still image.
- **One partial** on the home page and Our work: `mapSection({ layer, h2, body })` in `src/site/_includes/map.njk`, imported with context. `layer` is the choice it opens on (the home page's is Sickle cell; Our work opens on Our work); the checked choice, the sentence, the key (from `map-layers.js` through `work.keys`) and the still all follow it, so the page says the same thing before the script runs, after it, and without it. `body` is a paragraph under the heading (`.map-body`, `moss`, at most 34rem), set above the choices on a phone too. A test's page (sickle cell, "Where it has been used") also passes `id` (the band's anchor, `where-used`; `map` unless named), `surface` (`""` sets the band on `mist` where the page's alternation of bands needs it; `paper` unless named) and `link` (`{ text, href }`, a text link under the body, kept with it on a phone: `.map-link`). The band's overflow is clipped by its class, `.map-band`, whatever its id.

### REASSURED

The word set as nine buttons across the column at up to 9rem, above nine criteria in one, two or three columns. Pointing at or focusing a letter fills it `sun`, and its criterion's title fills the same way (a rounded box, 0.2em of padding, cloned across a wrapped line), so the pair light up as one; and the reverse. This is the one place a name is filled, because here the mark is the reader's own pointing, not proof.

### Programmes, vision, contact, footer

- **Field photos:** three in a row, 5:4, with a hairline edge, each with a label naming the state (R2). Under 24rem two go side by side and the third runs the width under them, so the labels never meet. The home page's Programmes section and Programmes' "Where we have worked" show the same three until Our work has entries of its own.
- **Vision:** a `sprout` band, with a label and one statement in `vision-line`. On About it carries the mission above the vision, each a label (an `h2` in the label voice) and its statement in `vision-line`, 3rem to 4rem apart.
- **Contact actions:** four full-width rows in `action` type with an arrow at the right; on hover the row fills `sprout` and its text moves in 0.75rem. Each opens an email until a form service is chosen. One source for every page that offers them (home, Partnerships' closing band, Contact): `src/site/_data/actions.json` (label, subject, and the line Contact sets under each), rendered by `actionList()` in `src/site/_includes/actions.njk`. On Contact, `actionList(classes, { lines: true })` sets each action's line under its label (see Inner pages, "Contact").
- **Footer:** see "Footer (25 October 2026)" above; this line described the earlier footer: the full logo at 7rem, a short description and the campaign line as a label; contact links; two addresses; then, under a hairline, the disclaimer, a credits disclosure, the copyright line and the policy links.

### Inner pages

Added with the Technology page (Phase 4, Task 4.1) and shared with the pages after it.

- **Rows** (`.rows`): a title and a sentence or two about it, one under another, as the tests are listed: a 2px `canopy` rule opens the list, hairlines divide it, and a hairline closes it. Titles are `row-title`, words in `moss`. From 56rem the title takes five columns of twelve and the words seven, on one baseline. Used wherever the content file says *rows* ("What a laboratory needs", "In development", a test's "The test").
- **Numbered steps** (`.steps-numbered`): an ordered list in which each step has a picture, its number, an `h3` and its words. The number is the list's own counter, in Archivo 700 at up to 2.5rem in `leaf`, hung to the left of the heading with the words under the heading; it is hidden from screen readers, which hear the list's numbering. The list carries `role="list"`, because Safari and VoiceOver drop the role of a list drawn without markers (an inline html-validate allowance names the two rules it trips). Pictures are 4:3 with radius 0.5rem and a hairline edge: the film's stills, or representative photographs through `picture()`, never captioned as the company's work. Where representative photographs stand for the company's own work, a quiet line under the steps says so (`.steps-note`, Archivo 400 at 1rem in `moss`, at most 44rem; Technology's method). One column on a phone, two from 40rem, three from 64rem. Used for a real sequence only (the method, the testing model, how a collaboration starts).
- **Numbered steps in words alone** (`.steps-numbered.steps-text`, Programmes' testing model; four up, `.four-up`, on Partnerships and Develop a test): the same list where no step has a fitting picture of its own (a report, a treatment or a follow-up would show a patient, or put a named centre forward as the company's work). Each step stands under its own 2px `canopy` rule, as the audiences do, with its number hung beside its words, and the step's name is run in at the start of its sentence (`.run-in`, Archivo 700 in `canopy`, with the content file's full stop), so the six read as the poster's six. At most 26rem of words a step.
- **A pair of sections** (`.pair`, Programmes): two short sections that belong together, side by side in one band, each with its own `h2` and anchor, under its own 2px `canopy` rule, its words in `moss` at most 34rem; one column on a phone and a tablet, two from 56rem. For "Before the test" beside "After the result", and training beside help with setting up, where a band each would be a heading and a sentence in a sheet of empty space. Column bodies keep the 35-word limit.
- **Accounts from the field** (`.accounts`, Programmes): the rows, larger: a 2px `canopy` rule opens the list and hairlines divide it; each account's title is an `h3` in five columns of twelve from 56rem, and its two paragraphs (split at a sentence, R1) take seven, in `moss`, at most 40rem. No photographs and no names: the accounts identify no family.
- **Four up** (`.four-up`, Partnerships): the audiences' columns (`.audiences.four-up`) and the numbered steps (`.steps-numbered.four-up`) where there are four of them: one column on a phone, two by two from 40rem, four in a row from 75rem, so that four never breaks into three and one.
- **Collaborators** (`.collaborators`, Partnerships): the organisations the company works with, typeset, never as logos (no partner logo without written permission; Part 8 item 25), from `src/site/_data/collaborators.json` in the content file's order. A register: one 2px `canopy` rule over the list, each name in Archivo 700 at 1.1875rem in `canopy` over a `line` hairline, balanced when it wraps, flowing down one column on a phone, two from 40rem and three from 64rem (CSS columns, so the names read down in order and no column is left with one). Under it, "Approved by ICMR" is a single row (`.rows` with one `div`), its `ICMR` a proof name.
- **Closing band with the contact actions** (Partnerships): `closing.actions: true` in a page's front matter sets the four contact actions in the two buttons' place, under the band's words in the same five columns; the heading then stands level with the words' first line rather than their last.
- **Comparison table** (`.compare-table`): a real `<table>` named by its section's heading (`aria-labelledby`), with `scope` on every header and its source as the `<caption>`, under it in 1rem `moss`. On a wide screen: column names in Archivo 700, a 2px `canopy` rule under them, hairlines between the rows, row names in Archivo 700, answers in `moss`. The company's own column is the one thing pointed out: a band of `sun` lightened through `paper` (22%), rounded 0.5rem at its ends, its answers in `canopy` at 700. Below 48rem each row becomes a `paper` card: its name as the title, then each answer under its column's name in the label voice (the cell's `data-label`, drawn by CSS, no script), the company's answer last on its pale green band; from 26rem the column's name stands beside its answer. The cards are not drawn as a table, so the table's semantics go with it; the head row is removed (`display: none`) rather than left to be heard as a stray run of column names, since each answer names its column itself.
- **Two families** (`.families`, Solutions): two columns from 56rem, each under its own 2px `canopy` rule as the audiences are, with the family's anchor as its id (`#haemoglobinopathies`, `#musculopathies`). In each: the `h3`, what the family is and what a test does for it as two paragraphs in `moss`, a "Tests" label over the tests by name (`.family-tests`, Archivo 700 at 1.125rem in `canopy`, each kept whole), and the family's pages as text links whose arrow stays with the last word when a name wraps.
- **Tests developed so far** is one partial (`src/site/_includes/test-rows.njk`) on the home page and Solutions; a page sets the rows' heading level (`h4` under the home page's `h3`, `h3` under Solutions' `h2`).
- **Row of boxes** (`.boxes`, Solutions; the test pages' "In the box" later): the company's own photographs of its boxes, as stills until the 3D view (Phase 7): LitLife™-SiBThal217, LitLife™-BThal, LitLife™-AlphaThal and LitLife™-SMA. The LitLife™-SCA box joins the row, first, when the company gives written permission for the CSIR-CCMB logo its pictures carry and confirms their printed claims (content 7.1); until then no picture of it is in the sources or published. Each is a 4:3 picture, radius 0.5rem, with a hairline edge, with the box's name under it in Archivo 700; two to a row on a phone, three from 40rem, all in one row from 64rem (five places now, six with the SCA box). The row ends with the open place (`.boxes .open`): a plain, unprinted carton drawn in CSS (no image) in 2px dashed `leaf` on a `mist` tile of the same size, its three faces sized in the tile's container units so the drawing keeps its shape, labelled "The condition you need next" and linking to Develop a test; pointing or focusing turns the tile `sprout`. The dash is the card's dashed circle carried into a box: the place still waiting for its test.
- **Questions** (`.faq`, Solutions and Partnerships): one partial, `faq(items)` in `src/site/_includes/faq.njk`, over `{ q, a }`. A list of closed `<details>` under a 2px `canopy` rule, divided by hairlines; each question in Archivo 700 at 1.25rem in `canopy` (`leaf` on hover and focus), with the disclosure's `leaf` plus before it that becomes a minus, and its answer in `moss` hung under the question's first word, at most 40rem. The same words are written as a `FAQPage` in structured data.
- **People** (`.people`, `.person`, About and Team; `person()` in `src/site/_includes/person.njk`, from `src/site/_data/team.json`): a register of entries under one 2px `canopy` rule, each entry over a `line` hairline, its `id` the person's slug. An entry is the name as an `h3` (Archivo 700 at 1.3rem in `canopy`, as a row's title), any credentials after it (Archivo 600 at 1rem in `moss`, kept on one line), the role under it as a label, and the bio in `moss`, at most 36rem a line (a paragraph over 60 words split at a sentence, R1). A portrait, where the entry has one (`.has-photo`), is the company's own, 370 px wide, so it is small: 6.5rem on a phone, 8rem from 30rem, 10rem from 64rem (never drawn much wider than its pixels: 160 px on a laptop, 320 at 2x), 370:431, radius 0.5rem, with a hairline edge; it stands at the entry's left with the name and role beside its foot, like a caption, and the bio runs the entry's full width under both, so the words are never squeezed beside the picture. Its `alt` is the person's name. The team's six are one column on a phone, two from 48rem and three from 100rem; the founders' names on Team are two from 40rem, with a link to About. Where an entry has no bio (the patron, the advisers, `.people-figures`) the name and role sit under the portrait. The patron and the advisory board share one band (`.people-groups`): stacked on a phone and a tablet, side by side from 64rem, the advisers taking twice the patron's room so the three portraits stand in one row at one size. Portraits are the one exception to "no identifiable people" (see Imagery).
- **Founders** (`.founders`, About `#founders`): the founders' one joint portrait (670 px wide, so at most 20rem; 670:860, radius 0.5rem, a hairline edge, `alt` naming both) beside their two entries without pictures, from 56rem in five columns of twelve and seven, on the page's own five-and-seven line.
- **Facts** (`.facts`, About's "The company in brief"): a real `<table>` named by its section's heading, a row name (`th scope="row"`, Archivo 700 at 1.15rem in `canopy`) and its answer (`moss`, at most 40rem), drawn as the rows are: a 2px `canopy` rule opens it, hairlines divide it, a hairline closes it. From 40rem the name takes five columns of twelve; on a phone each name stands over its answer. The company's addresses come from `site.json`, as the footer's do.
- **Evidence** is one partial, `evidence(links)` in `src/site/_includes/proof.njk`, on the home page and About, where two text links follow the four items ("Meet the team", "Who we work with").
- **Contact** (Contact, content 5.15). *The actions with their lines* (`.actions.actions-lined`): the contact actions as above, each row now the label in `action` type over its line (`.action-line`, Archivo 400 at 1rem in `moss`, at most 34rem), the whole row one link, the arrow level with the label; rows at least 5rem tall. They take seven columns of twelve under a heading in the label voice ("Where to begin"), and carry `data-contact`, by which `src/js/site/contact.js` adds the condition a test's page sends (`?condition=`) to each email's body; without script each is still an email with its subject. *Write or call* (`.reach`): in four columns at the right under its own label-voice heading, the email and the phone as text links at 1.125rem, drawn as the actions' list is drawn (a 2px `canopy` rule, hairlines), "(call or WhatsApp)" in `moss` after the number; under the actions on a phone and a tablet. *Where we are* (`.addresses`): on a `paper` band, the `h2` in five columns and the two offices in seven, each under its own 2px `canopy` rule: the office's name as an `h3`, the address (`<address>`, `moss`, at most 26rem), and an "Open in maps" text link to Google Maps' search for the address (same tab, `rel="noopener"`, the office named to screen readers). Side by side from 40rem, sharing their rows (a subgrid) so the two links stand level. The page has no closing band (it would ask the reader to contact the company, on the contact page); the notice closes it in its own band. The form waits for Phase 7.
- **Sites table** (`.sites`, Our work `#sites`): the field record, content 6.1's fifteen sites grouped by state in 6.2's order (R2), from `src/site/_data/sites.json` and `work.states`. 6.2's line for each state stays on the map, not here: six states share one line, which the table would repeat (R1), and the marks already say what was screened. From 64rem a real `<table>` named by its section's heading, drawn as the facts are: the three conditions in Archivo 700 at 1.125rem over their columns (`scope="colgroup"`, each over a hairline that spans its pair), population and newborn under them in the label voice, a 2px `canopy` rule under the head. The head is sticky: the site's header scrolls away, so it holds at the top of the window while the states pass under it, on solid `mist`, and stops where the table ends. The table's borders are separate and its rules are drawn by the cells, because a collapsed border would show through the head. Each state is a `<tbody>` opened by a `th scope="rowgroup"` with the state's name in Archivo 700 at 1.3rem in `canopy`, then its towns as rows (`th scope="row"`, Archivo 700 in `canopy`), with a hairline over each state. A screening done is the proof tag, drawn as a small filled lozenge (2.25rem by 1.125rem, `sun` with its 1.5px `canopy` border) centred in its column; its text, the column's name ("Sickle cell anaemia, population"), is visually hidden there so assistive technology hears what it marks. A screening not done is an empty cell, as the poster leaves it; no numbers of people. Under 64rem (the five columns would be too narrow for their names) the same markup is a list, by CSS alone: the head row removed (`display: none`; the list has lost the table's semantics, and each mark names its column itself), each state an entry under its own rule (2px `canopy` for the first, hairlines after), its name, then each town with the screenings done there as proof tags that now show their names, wrapping; empty cells are not drawn. Under it, the acknowledgement in `moss` at 1rem.
- **Entry list** (`.entries`, Our work "Recent work"): the company's work in pictures, newest first, when the photographs arrive (Phase 7): each entry one to four photographs, a label for its kind, the state as its title (R2), the month and year and 30 to 50 words. Until then it holds the five kinds of entry (In the field · In the laboratory · Training · With our partners · At a conference) in the label voice under a 2px `canopy` rule, run on with a `moss` middot before each (clipped where a kind begins a line, and given empty alternative text, `content: "·" / ""`, so it is not read aloud), closed by a hairline, with the section's one line ("Photographs from our work are on their way.") as its lead. No placeholder pictures.
- **A test's page** (`src/site/_includes/test-page.njk`, Phase 5): one layout for the sickle cell, thalassaemia, SMA, DMD and LGMD pages, which select it with `layout: test-page.njk` and differ only in front matter (the schema is in the file's header). The opening, then "The condition(s)" (`#the-condition`), "Why…" (`#why`), "The test(s)" (`#the-test`), "Where it has been used" (`#where-used`, optional), "In the box" (`#in-the-box`, optional), "Who it is for" beside "Also in this family" as a pair (`#who-and-family`), and the closing band with the notice. Its bands alternate back from the closing band's paper whichever optional sections a page has. Brackets never render: the layout strips a `[TBC: …]` after a sentence and leaves out a chip, row, list item or source that is only a bracket (the `unbracket` and `bracketless` filters); a test whose rows are all brackets keeps its heading over the single line "Details on request.". The closing band's solid button is the email asking for the test (`solid: { text, condition }`, the condition named in its body as `contact.js` names it), its line button "Partner with us". It is built only from the parts above, and adds:
  - **Line under the lead** (`.lead-line`): a page's short motto between the lead and the tags (SMA's "Early detection. Timely care. Better outcomes."), in the lead's size in Archivo 700 in `canopy`, so it reads as a motto, not a second lead.
  - **Words beside a heading** (`.beside`, with About's `.story`): the `h2` in five columns of twelve and the paragraphs in seven, as About's "How the company began"; a source under them as the footnote (`.source`, 1rem `moss`). A picture (`.aside-picture`, 4:3, radius 0.5rem, a hairline edge; SMA's newborn) or a box stands under the heading on a wide screen, where the words span both rows so the picture keeps close to its heading, and after the words on a phone.
  - **Lines** (`.lines`): a short list read down, one entry to a line between `line` hairlines, closed by one, in ink at most 40rem: who a test is for, what is in its box.
  - **In the box** (`.kit`): the box's words, then its list, or one list for each part the box comes in under its name in the label voice (SMA's sample collection kit and reagent kit), side by side from 40rem; the box's still beside them under the heading (`.boxes.boxes-aside`, two to a row at most). The SCA box is withheld (Phase 4 note).
  - **A test page's row of boxes** (`.boxes.boxes-few`, Thalassaemia's three under its tests): the row of boxes at the size Solutions shows them, a fifth of the column each from 64rem, never stretched across the row; no open place.
  - **Also in this family**: the family's pages as Solutions' family links (the arrow kept with the last word), a note under a link where the page has one, then "Develop a test with us" (content 3.3). A test whose page is a draft is linked at `/solutions/develop-a-test/#musculopathies` by its name.
- **REASSURED** is one partial (`src/site/_includes/reassured.njk`) on the home page and Technology. A page may give it a `paper` surface where its order of bands needs one, and a sentence under the source (`.reassured-after`, `moss`, 44rem at most).
- **A policy** (`.policy`, Privacy and Terms; `policy(parts, updated)` in `src/site/_includes/policy.njk`): the page read part by part, drawn as the rows are: a 2px `canopy` rule opens it, hairlines divide the parts, a hairline closes it. Each part is a section named by its heading (Archivo 700 at 1.3rem in `canopy`), the heading in five columns of twelve from 56rem and the words in seven, at most 40rem, in ink (here the words are the page, not a note on it). A list's terms are run in (`.run-in`). A link inside a sentence stays in its line; the email and phone under Terms' Contact are ordinary text links. A "Last updated" line in `moss` opens the policy once a date is supplied. No closing band and no notice.
- **Not found** (`.not-found`, `/404.html`): the heading alone in the opening, then the sentence in `moss` and the six pages as the contact actions' rows (`.actions`), at most 44rem. For an old `.php` address of the current site, the one line `src/js/site/not-found.js` adds above the rows ("You may be looking for: …", `.not-found-hint`) is the thing pointed out: `canopy` on `sun` lightened through `paper` (22%), radius 0.5rem. Every link and asset on the page is root-relative, since Pages serves it at any address.

## Opening film

The signature. About six and a half seconds, shot as one take, in three parts that match the three steps under "How it works". It opened the home page until 12 December 2026; since then it opens Technology (`/technology/`), unchanged (see the entry of that date at the end).

| Seconds | What happens | Caption |
| --- | --- | --- |
| 0 to 0.48 | The card's cover swings back (106 degrees). The camera is low beside the card and already moving. | "A single drop of blood, dried on a card." |
| 0.24 to 1.04 | A drop of blood swells where it hangs and draws out into the shape of a drop. | |
| 1.04 to 1.6 | It lets go and falls into the collection circle (0.56 s). This is the nearest the camera comes. | |
| 1.6 to 2.56 | The paper draws it in and the spot soaks outward, as the camera climbs over it. | |
| 2.6 | | "From card to result without a DNA extraction step." |
| 2.72 to 3.52 | The cover folds shut. The card is one of a batch. | |
| 4.16 | The camera passes over the batch, still climbing. | |
| 5.0 | | "Built for screening at the scale of a nation." |
| 5.2 to 6.0 | The cards have become a map of India, seen from straight above, north up. The places the company works light up in life green. | |
| 5.92 to 6.4 | The emblem pins every state we work in, each named where its name fits. The camera comes to rest, for the first time. | |
| 6.56 | The film is over and rests on the map; its pins are buttons. There is no replay. | |

The film has had no captions since 25 October 2026.

**Rules the client set. Do not undo them without being asked.**

- It plays by itself and keeps its own time, like a video. Scrolling does not drive it, and scrolling it off screen does not pause it. Only the reader's pause button or a hidden tab holds it.
- It is one continuous take. The camera is moving in the first frame and rests only on the map. No holds between the parts, no cuts.
- One drop falls, from above, slowly enough to be seen as a drop. It is small: its radius is **0.027 of the card's length**, about a sixth of the collection circle's radius of 0.155. The client asked for it smaller on 13 October 2026 (0.05 became 0.036) and chose the toolbar's "Smaller still" (0.75 of that, 0.027) on 23 October. Do not enlarge it without being asked. In the code the designed radius is `DROP.radius` in `designs/src/js/lumen/scene.js`, and `--film-drop` on the page is a multiple of it; the chosen size is either `DROP.radius: 0.027` with no multiple, or 0.036 with `--film-drop: 0.75`, which is how the toolbar shows it now.
- The map is flat and upright: straight above, north up, not tilted.
- No progress bar, no chapter markers, no caption line and no control (25 October 2026): the film's seconds run 1.4 times the reader's (`SPEED` in `scene.js`), so the 6.56 s above take 4.69 s, under the five seconds after which moving content needs a way to pause it (WCAG 2.2.2). The times in this table are the film's own.
- Its pace is settled: 6.56 seconds. Do not slow it down.

**How it sits on the page.**

- *Wide windows* (Technology's opening since 12 December 2026, as it was the home page's): the film fills the whole opening, at least 36rem and otherwise the height of the window. The heading, lead, two buttons and a note stand over its left side in a column of `min(38rem, 44vw)`. A veil of `mist` behind the text fades out where the column ends, so the text is readable whatever the film shows. The film's subject is centred 74% of the way across the page's column, fitted to the foot of the opening; on the home page until 12 December 2026 it was fitted above the partners' band along the foot, and Technology has no band there.
- *Small screens:* heading first, then the film in a frame the full width of the screen and `min(100vw, 58svh)` tall, its top and bottom edges fading into `mist`; then the lead, the buttons, the note and the partners.
- The heading, lead, buttons and note rise in on load, one after another (see Motion).
- *On Technology* (since 12 December 2026): the page's kicker stands over the heading where the announcement stood, the page's credentials are the note, and there is no partners' band along the foot; the map key and the pins' card link to the home page's map (`/#map`).

**When the film cannot or should not play.**

- *Reduced motion requested:* a still of the drop above the card, with a solid "Play the film" button on it. The film starts only when asked.
- *No WebGL 2, or the film has not started within 7 seconds:* the still alone. Nothing is lost: the three steps under "How it works" say the same thing.
- The film's code carries three.js (about 700 KB before compression) and is fetched only when the film will play.
- On a slow machine it lowers its resolution before anything else, and still keeps to real time.

**The card** is the company's own, drawn in code: a matchbook card with a cover flap carrying the full logo, one dashed collection circle on filter paper, and a pocket with a barcode and a code (`SCM / 100001`; the codes are illustrative, set in the label voice, Archivo). Do not swap in a generic card or a photograph.

All the timing is in two tables at the top of `designs/src/js/lumen/scene.js`: `TAKE` (where the camera is at each second) and `TIMING` (everything else). The README explains how to change them and how to capture new stills. The film's code is Design 10's (`designs/src/js/reel/scene.js`) with three differences: it reads `--ff-mono` first for the codes on the cards, it lightens a card before warming it, and its warning text names this design.

## Motion

The film is the opening's orchestrated moment and the gel's run is Innovate's. Everything else either answers the reader, briefly, or shows once, the first time it comes into view, what its section says happening (25 October 2026, evening, after a motion study of every page; the user: "animations ... that enhance user experience without being distracting. use gsap.js").

**One vocabulary.** An answer takes 0.2s, an arrival 0.5s, a process (a rule drawing, a column filling, the map spreading, the gel running) about a second. `power2.out` for what answers or arrives, `power1.inOut` for what travels along a path. Siblings 0.09s apart. Arrivals move 10px, along the line they are read in. No bounce, no elastic, no back.

| What | Motion |
| --- | --- |
| Hero text on load | Rises 14px and fades in over 0.8s, `cubic-bezier(0.2, 0.7, 0.2, 1)`, 90ms apart: the announcement (or Technology's kicker), the heading, the lead, the buttons, the credentials; on home the heading rises line by line instead |
| An inner page's opening | The same rise, from the first paint (CSS, so nothing flashes before the script): heading, lead, line, proof, buttons |
| Hover and selection colour | 0.14s to 0.16s, `ease` (the stylesheet's transitions) |
| A press (buttons, nav links, tags, contact rows) | Scales to 0.985 on the way down and back on release, 0.18s, `power2.out` |
| Every "go" arrow (text links, cards, rows, the ticket) | Moves 0.25rem towards where it goes, 0.2s, on pointing or keyboard focus; an arrow that leaves the site (`arrow-up-right`) moves up and out; the contact row slides in 0.75rem |
| A section's first block, the first time it comes into view | Rises 10px and fades in over 0.5s, once; never one that is already on screen when the page opens |
| A disclosure | Its height eases open (0.24s) and closed (0.2s), so the rows below glide; its contents fade in |
| The home opening's cells (28 December 2026) | Drift in and settle over 2.6s, 0.07s apart; the ring is drawn round the sickled cell in 1.1s, from 1.3s; its label shows. Once. Then they lean up to about 1% of the window with the mouse and part as the page scrolls (`cells.js`), and rest. Still under reduced motion |
| The partners' row (along the opening's foot until 12 December 2026, a band of its own under it since) | Every 4.2s the six cells change their logos, cell after cell (0.09s apart), as gsap.com's row does: each rolls its logo up and out as the next rolls up into its place, both by the cell's height on one curve (0.75s, `power3.inOut`), so the two never meet; the next logos are decoded first; all thirteen are seen in turn. Holds while pointed at or focused, stops and starts on a tap, Enter or Space, waits off screen and in a hidden tab |
| Innovate's gel, once | Every band travels down from its well at once (1.4s, `power3.out`), as DNA moves through a gel; then the three read-outs light in turn (0.85s each: the lane framed in life green, its name filled, the others dimmed), then none. Pointing at or choosing a read-out stops it. No replay |
| The comparison (home, Technology), once | The LitLife™ column's ground fills down the table, cell after cell (about 1s; on a phone each card fills from the left); the words never move |
| REASSURED, once | The nine letters light in turn with their criteria (0.18s apart), then none; stops the moment the reader points or focuses |
| Transform lives (home, Partners), once | The Testing rule draws left to right as steps one to four arrive along it; then the Care rule and steps five and six, whose tiles turn green as care takes over (about 1.3s) |
| The map, once | The chosen layer spreads out from where it marks most, then the names arrive, and the emblems last, nearest Telangana first |
| Develop a test (Solutions), once | The line draws down from node to node, each step arriving as it is reached |
| Steps in sequence (Technology's method, how a partnership starts) | Arrive in their order; a step's rule draws as it comes |
| Our work's photographs, once | Each develops: uncovered from its foot upwards (0.9s, `power3.inOut`) as it settles from 1.08 to its size (1.3s), its words following, 0.09s apart; those on screen as the page opens develop after its heading rises, the rest as they come into view. Marked before the first paint (`html.mosaic-pending`), so none is seen and then hidden; the stylesheet uncovers them after 2.5s if the script never runs |
| Our work's state record | The new record replaces the last with a 0.22s rise |
| A jump within the page | Smooth scrolling, then the card asked for is ringed in life green, which fades over 1.2s |
| Map layer change | 0.5s per state, spreading outward |

What moves outside the film is `src/js/site/motion.js` (GSAP; `BOUND` lists every selector it answers) and, for what belongs to their own parts, `main.js` (REASSURED's reading, the map's first view, the gel's reading after its run). Every tween starts from where the thing is on screen, so it can be taken up again at any instant, and the keyboard's focus gets what the pointer gets. A drawing is driven by a custom property whose default is the finished drawing (`--draw`, `--fill`, `--line`), so a reader without script sees it drawn. Colour stays in the stylesheet. Nothing is scrubbed with the scroll, nothing is pinned, there is no parallax, and the only things that repeat are the partners' logos and, since 12 December 2026, the home opening's photographs (`src/js/site/slides.js`). With reduced motion requested none of it is bound: the stylesheet's finished states, the gel drawn at rest, the map coloured at once, the film waiting for its button.

**Not animated, on purpose:** the film's pins and card; headings (no letter or word splitting); numbers (no counting up: proof is still and readable); photographs (no zoom); grids of cards (team, facts, approvals, patents); the closing bands, the notice and the footer; the header.

## Imagery

- **The card is drawn, not photographed.** The stills (`designs/assets/img/lumen-*.webp`) are rendered from the same model as the film, in this design's own colours. They were captured with Roboto Mono on the cards and the larger drop; capture them again once the chosen type and drop are the page's defaults (the README says how). The map's two stills come from the drawn map, and show the key's colours.
- **The preview card** for links shared on social networks and in chat (`designs/assets/img/lumen-social.png`, 1200 by 630) is the opening at the film's end, captured from the page. It is named in the page's `og:image`, which must be an absolute address on the site's domain. Capture it again with the chosen type. On the site it is `src/assets/img/social.png`, the home page's card. Since 12 December 2026 it is a kept file, the map still as it was last captured, and `npm run stills` no longer takes it: the home page opens on photographs now, and a card with the Prime Minister on it would travel further than the page and without its label (the agent's call).
- **Every other page's preview card** (added in Phase 3) is made of this file's materials and nothing new: the flat `mist` page under a 0.5rem `leaf` rule along its top, the emblem at 6rem with "Lightening Lives" in Archivo 700 beside it, the page's label in the label voice, its title (`og_title`, or the `h1`) in Archivo 700 at 4rem in `canopy`, at most three lines, and "lighteninglives.in" in the label voice in `leaf` at the foot. Built at `/_social/<slug>/` (`src/site/_social/card.njk`, never indexed) and photographed by `npm run social` into `src/assets/img/social/<slug>.png`.
- **Field photos** are of the places the company has worked. Nobody in a photo may be identifiable (superseded for the company's own photographs on 12 December 2026: members of the public may be shown, never named; see the entry of that date at the end). The current three are representative images from Wikimedia Commons and need the client's own before launch; their credits are in the footer and in `src/assets/img/CREDITS.md`. They are labelled as places, never captioned as the company's work.
- **Portraits** of the company's own people (About and Team) are the one exception to "nobody identifiable": they are the company's own photographs of its founders, staff, patron and advisers, shown with their consent pending Part 8 item 22, each named in its `alt` and beside it. They are small (370 by 431; the founders' 670 by 860) and are drawn no larger than their pixels allow (see People); the content file asks for the originals.
- **Representative photographs** on the inner pages (places, laboratory equipment, the material of the method, care settings) are stand-ins until the company's own arrive (decision D4): captioned by place or subject, never as the company's work or as a patient. Their originals are in `src/images-src/`; `npm run images` writes each at 640, 1280 and, when wide enough, 1920 px, and the `picture()` include (`src/site/_includes/picture.njk`) offers every width. The footer's "Photo and map credits" lists only what its page shows, from the table in `src/assets/img/CREDITS.md`, with one line saying the photographs are representative.
- **Photographs of the work** (the six steps of the method, the boxes, the field) belong on the inner pages, as the content file says, and are to be the company's own. Until the poster's originals arrive (content 7.1), the method's steps 3 to 6 are representative stand-ins, labelled where they are seen by a line under the steps (content 5.2); steps 1 and 2 are the film's stills.
- **The company's own pictures** (sources named `box-…`, `person-…` or `work-…`: the boxes, from the conference poster and the SMA box's artwork, the portraits, and the company's own photographs; the SCA box is withheld, see Components) are small and are not stand-ins. `npm run images` never enlarges them (the home opening's three, `work-hero-*`, are enlarged before it, at most twice, by `npm run enhance`, since 12 December 2026): each is written at the widths of 640, 1280 and 1920 it is wide enough for and, below 1280, at its own width as the widest, so a source under 640 px is written once at its own width; every file is named by its true width, and `picture()` gives the narrowest's true width and height. They have no row in `CREDITS.md`, are not listed under "Photo and map credits", and a page whose only photographs are the company's own has no "representative" line.
- **No stock illustrations, no icon sets, no decorative shapes.** If a section seems to need a picture, it gets a still of the card or none.
- **Partner names are typeset.** No ICMR, CSIR-CCMB or other partner logos without written permission.

### The logo

The logo is the client's existing identity and is never redrawn, recoloured or restyled. Files and rules are in `designs/assets/logo/README.md`.

- Header: the emblem alone, with the name and tagline set beside it in the page's type.
- Footer: the full logo, once, at 11rem. Its lettering cannot be read below about 160px wide.
- Browser tab and home screen: `designs/assets/logo/icons/`.
- The logo's own colours (its yellows, `#69A129` green, the brown and maroon lettering) belong to the logo. None of them is used in the interface: the highlight, `sun`, is the Lumen theme's own life green, not the logo's leaf green, and the amber that was taken from the logo's sun between 13 and 24 October 2026 is gone.

## Voice and content

Clear, evidence-led and warm. Short sentences, plain verbs, Indian English (anaemia, thalassaemia, haemophilia, programme, organisation). The site's copy, page by page, is `content/website-content.md`; its Part 2 is the strategy and its Part 8 the list of facts still to confirm.

- **Say what the company is:** an innovation-driven healthcare technology company that develops molecular diagnostics for inherited blood and muscle conditions. Not a charity, an NGO, a laboratory or a seller of kits.
- **Proof stands beside the claim:** approved by ICMR, patented in India and Japan, built with CSIR-CCMB know-how, used at fifteen sites.
- **Any inherited condition.** The company develops a test for whatever condition a programme needs. The tests so far are two families, haemoglobinopathies and musculopathies, and any list of them ends with an open place for the next. Do not name a client or a request as an example.
- **Institutions only.** Say so near every way of making contact, and tell individuals where to go instead.
- **The sample is "a spot of blood on a card"**, or a "dried blood spot": the company's choice for the site's content on 12 October 2026. The approved page's heading and first caption still say "a single drop of blood", and so does the company's vision statement, which keeps its own words; the content file asks the company to confirm the change (Part 8, item 1). The larger claims built on it stay out: "limitless", "any genetic test is possible", "revolutionising", "endless possibilities".
- **Collection is "minimally invasive"**. "Painless" appears only in REASSURED's poster line, which the user allowed on 25 October 2026.
- **No prices, procurement figures or clinical performance figures.**
- **Headings** are in title case (the user, 28 December 2026). Section headings have no full stop; the hero's heading and the film's three lines do, because they are read as statements. **Buttons** start with a verb and say what happens: "Partner with us", "See our solutions", "Request tests".
- **The map** says "reported in", never "highest in", and always carries its sources.

## Accessibility

- Text meets 4.5:1 everywhere (see Contrast), including the "Our vision" label (`leaf` on `sprout`, 5.17) and a proof name in `leaf` on `mist` (5.57).
- A skip link is the first thing in the page. Every section is labelled by its heading. The page has one `h1`.
- Focus is always visible, and nothing is reachable only by pointer: the map answers to the arrow keys and Escape, and the REASSURED letters are buttons.
- The film itself is hidden from screen readers; its pins are a real list under a heading only they hear ("Where we work: 10 states"), each a button named by its state that opens the card (`aria-expanded`, `aria-controls`; the card is `aria-live`). The partners' row is a focusable group named by its heading, "We work with" (hidden until 12 December 2026, visible over its own band since); Enter or Space stops and starts it. The home opening's photographs are a group named "Recent events" with the role description "carousel" ("Recent recognition" until the final review of 12 December 2026, which read it as nearer an endorsement of the Prime Minister's visit), each slide a group "1 of 3"; the track the keyboard can scroll is a group named "Photographs"; their controls are real buttons with names, Home and End go to the first and last photograph, and a change the reader asked for is said in a polite live region (12 December 2026).
- The map has a full text summary for screen readers, and its changing sentence is a polite live region.
- Menus and disclosures are `<details>` elements and work without script. Without script the film and the map are still images; the home opening's scene drifts in and stays still.
- `prefers-reduced-motion` is respected throughout (see Motion).
- A proof name is told apart by colour alone, as a link is; it sits inside a heading that makes sense without it, and the proof tag beside it says the same thing in words.

## Do's and Don'ts

- Do keep Archivo (headings at width 112%), and `canopy` ink on `mist`. They are the client's choice.
- Do let the film be the one showpiece; the gel's run is Innovate's one moment. Everything else moves once, to show what its section says, or in answer to the reader.
- Do set a name that is proof in `leaf`, with nothing drawn on or under it.
- Do use `sun` only to point something out: the fill of a proof tag, the fill under what the reader is pointing at in REASSURED, the map's marks, a dot with a `canopy` border, the focus ring. Lighten before you move a blue thing to green.
- Do keep red for the blood sample.
- Do keep the page flat: `mist` and `paper` bands, hairlines and 2px rules. The film's fades are the only gradients.
- Do keep one corner (0.5rem) and one edge (a 1px `line`) for everything that stands on the page.
- Do separate things with surface, rules and outlines, as Design 10 does; the material changes nothing about where things stand.
- Do size everything in `rem`, and read colours from the custom properties, in the film as well.
- Do give every list of the tests an open place for the next.
- Do keep a still image behind anything that needs WebGL or script.
- Don't make the film follow the scroll, add stops or a progress bar to it, slow it down, or enlarge the drop.
- Don't tilt the map or show more than one drop.
- Don't put a bar, a box or a fill on a proof name; the coloured mark was turned down.
- Don't bring back glass, blur, soft shadows, pills or decorative illustration; the pools of light are back only on `paper` bands, one to a band. Don't loosen the spacing back towards the 128 px sections the user called too much space.
- Don't use `leaf` for text on `meadow` or `sun`, or `sun` for text anywhere.
- Don't mix `sun` straight into a blue: go through `paper`.
- Don't restyle the logo. Its colours stay in the logo; none of them is used in the interface.
- Don't use partner logos without permission, or photos with identifiable people (the company's own portraits of its people on About and Team are the exception; since 12 December 2026 so are the company's own photographs of its events and work, in which members of the public may be shown but are never named).
- Don't add a cookie or consent banner. Say what analytics the site uses in the privacy policy.
- Don't add scroll-scrubbed animation, pinned sections, parallax or a loop: nothing on the site repeats, and the home opening's cells, which lean with the mouse and part with the scroll, are the one exception to parallax (28 December 2026). Don't animate what is already on screen when the page opens, split headings into letters, or count numbers up.

## Where things live

| What | File |
| --- | --- |
| The page | `designs/lumen.html` |
| Tokens (`:root`) and every component's styles | `src/css/site.css` (Tailwind CSS v4; tokens are exposed as utilities such as `bg-paper`, `text-moss`, `border-line`). The tokens are at the top; the refinement of 25 October 2026 is one block at its end. `designs/src/css/lumen.css` keeps the comparison page as it was |
| Menu, REASSURED, the map, loading the film | `designs/src/js/lumen/main.js` |
| The film: `TAKE`, `TIMING`, `DROP`, the card | `designs/src/js/lumen/scene.js` |
| The map's facts and wording | `designs/src/js/drop/map-layers.js` (Designs 01 and 07 keep a copy in `designs/src/js/sample-card/india-data.js`) |
| Stills and the preview card | `designs/assets/img/lumen-*.webp`, `designs/assets/img/lumen-social.png`; on the site `src/assets/img/site-*.webp`, `social.png` and `social/*.png` |
| Photographs and their credits | `src/images-src/` (originals), `src/assets/img/CREDITS.md`, `scripts/images.mjs`; the masters of the client's own photographs, `scripts/enhance.mjs` (`npm run enhance`; the client's folder, `Images for Website/`, stays out of the repo) |
| The home opening's scene of cells and the photographs under it (28 December 2026) | `src/site/index.njk` (`.scope`, `.events`), `src/js/site/cells.js`, the block "The home opening" in `src/css/site.css`; the cells are drawn by `node scripts/cell-stills.mjs` from `scripts/cells/scene.js` into `src/assets/cells/` |
| Logo | `designs/assets/logo/` |
| The site's copy, strategy and open facts | `content/website-content.md` |
| Steps for going live | `designs/README.md` |

Compiled files in `designs/assets/css` and `designs/assets/js` are committed; run `npm run build` in `designs/` after changing anything in `designs/src/`.

**The opening, third pass (25 October 2026).** (The home page's opening until 12 December 2026, when the film moved to Technology and the home page took the client's photographs; see the entry of that date at the end.) The user: "the hero section needs a redo… support any announcements… may not need the replay button… auto sliding partners like fi.co… the title should be something like 'Genetic testing that reaches every community'", then "after the video is finished, can we make the map interactive". From the top:

- **Announcement** (optional): one line above the heading, a `paper` chip with a hairline edge and 0.5rem corners: a life-green tag ("Event"), the event in 700 and its dates in `moss`, and its link in `leaf` with an arrow. From `src/site/_data/announcements.json` (text, when, link, start, end, days in India); `src/lib/announcements.mjs` keeps the items not yet ended and the page checks the dates again (`main.js`, `initNews`), so an event never shows after its last day; with none running there is no chip and nothing in its place. The dev server previews the latest item when none is running; a build for the site never does, and the stills are captured from a build.
- **Heading:** "Genetic testing that **reaches every community.**", the second half in `leaf`. The category opens the lead instead of standing over the heading as a label: "Genetic and molecular diagnostics from a dried blood spot: one test to screen and confirm, patient, carrier or unaffected, built to the REASSURED standard."
- **The film** plays once, in under five seconds, with no caption and no button, and rests on the map with every state we work in pinned with the emblem (see Pins). The text comes before the film in the page, so the keyboard reaches the buttons first.
- **The pins answer once the film has placed them** (`scene.js` lifts `inert`): each is a button with a tap area of at least 2.75rem (the button itself, the emblem drawn inside it at the pin's size), and pointing at it, focusing it or tapping it opens one `paper` card beside it (to the east, away from the text, unless it would leave the film; docked along the map's foot on a phone): the state in the display voice, the Our work layer's line for it, and "See on the map", which scrolls to the map section and opens it on Our work with the state picked (`ll:map-show`). A tap goes to the nearest pin; the arrow keys step between pins; Escape or a tap elsewhere closes it. The film's own map is never recoloured.
- **Partners along the foot** (superseded on 12 December 2026: the row is a band of its own under the home opening, with a visible heading, "We work with"; second pass, the same day; the user: "drop 'we work with', make the logos a bit bigger and don't lose their original shapes… stop scrolling when I hover… remove the pause button… use the full width"): all thirteen logos in their own colours, the full width of the window, with no visible label (its heading is for screen readers), no button and no link. Each logo is sized by its own proportions to one visual weight (`--ratio`, its width over its height: 3.25rem × √(1.6 / ratio) tall, from 1.875rem to 4rem, and never wider than 10.5rem; smaller on a phone), so a long wordmark sits low, an emblem stands taller and none is squeezed. One slow seamless loop (80 s a turn; two copies of the row, the second hidden from assistive technology). It stops while pointed at, the logo under the pointer staying bright and the rest dimming to 45%; while it holds the focus (the row is focusable); and on a tap or a click, which starts it again (`main.js`, `initMarquee`), so touch and keyboard can still hold it still without a button. Each moving row has the `mist` ground of its own, so the logos' white grounds multiply away. On a wide screen the foot is a `mist` band over the film's bottom edge, under a hairline, and the film fits its subject above it; on smaller screens it follows the note, bleeding to both edges. For a reader who asks for less motion it is a still row that scrolls by hand.

**Inner pages, 25 October 2026 (the reviewer's ten-page site map, content 3.1; plan `docs/superpowers/plans/2026-10-25-ten-page-site-map.md`).** Built in the home page's direction:

- **The opening** (`opening.njk`): on `mist`, no label line over the heading (the label stays in the front matter for the breadcrumbs); the `h1` may set its key phrase in `leaf` (`.h-mark`); the lead in the seven-and-five split; under it the page's proof with icons (`proof`, the home opening's `.hero-proof` row), its tags (test pages) and up to two buttons (`openingActions`). A band that carries the opening on (Partners' doors) is `.on-mist`.
- **The close** of every inner page is on `sprout`, like the home page's, with no pool of light; its heading may be two-tone. At most two solid buttons on a page: a section's own action is a line button, the close keeps the solid one.
- **The header:** Technology · Solutions · Partners · Our work · About · [Partner with us → `/partners/`], every item a plain link (the user, 25 October 2026: Solutions is one catalogue page whose jump links lead to each kit; a dropdown would repeat it). The phone menu lists the same five.
- **Old addresses** forward (content 3.3): one list, `src/site/_data/forwards.json`, makes a forwarding page for each (`forward.njk`: a refresh, a script that keeps the `#` part, canonical to the new page, `noindex`, a link; an old `.php` address as a folder of its name) and the 404 page's line for an old `.php` address.
- **Shared parts:** the three doors (`doors.njk`, from `doors.json`) and the testing model (`model.njk`) are includes, used by the home page and Partners.
- **Partners** (`/partners/`): the opening; the three doors on `mist`, each an anchor on the page, and a line for anything else; For hospitals and laboratories (`#laboratories`: five icon-led points beside a card of what the laboratory needs, then three short steps, `.flow`); For public health programmes (`#programmes`: three problems answered, `.answers`, the testing model, the states, its action); For CSR and NGOs (`#funders`: three points beside the questions funders ask); We work with (`#partners`: every group on its own row, its name beside its logos, each logo a `paper` tile sized by its own shape); How a partnership starts (`.start-steps`: four steps with icons under a `canopy` rule); the close.

**Solutions and the test pages, 25 October 2026 (step 2 of the ten-page plan).**

- **Solutions** (`/solutions/`), since 25 October 2026 a kit catalogue (the user chose a grid grouped by family over a shelf with spotlights and a one-kit viewer): the opening ("Kits we have developed. **Solutions for a wide range of diagnostic needs.**"); since 25 October 2026 the heading across the whole column (`openingWide`), the lead and proof in a row beneath, then the kits themselves standing together as the page's navigation (`.kit-lineup`: the five box renders, cut to their edges by `npm run kit-stills`, at one height on the same white-to-stone sweep as their cards, grouped under a thin `leaf` rule per family, each with its short name and condition and linking to its card; one sideways-scrolling row below 64rem), and under them what every kit shares and the links to Develop a test and Under development; Blood disorders and Muscle disorders, each kit a card (`.kit-card`, from `src/site/_data/kits.json`): the box in real 3D on a photographer's sweep (white light falling to a warm `stone` floor, so the print's cream and red read true; no blue behind the boxes, 25 October 2026; a warm contact shadow) (`src/js/kits/viewer.js`, three.js, its own bundle `site-kits.js` on Solutions only; one small WebGL view per card, drawn only while on screen and moving): a rounded box of the kit's own proportions, matte print under soft light and a soft contact shadow, resting turned to show front, top and side; a mouse over the card leans it towards the pointer, dragging or the arrow keys turn it freely (Home or Escape sets it back), and it eases back to rest when let go; nothing turns by itself, and for reduced motion nothing eases. The stage sits outside the card's link, so a drag never follows it. Before the 3D draws, and without WebGL, the stage shows a still rendered from the same model (`npm run kit-stills` → `src/images-src/box-render-<kit>.png`), which also makes the jump thumbnails and the test pages' kit pictures. The artwork is in `src/assets/kits/<kit>/`: SCA and SMA from their flat print panels (one 1.71:1 artboard; their square sides take the landscape panel on a soft extension of its own ground); SiBThal217 unwarped from its photograph, its printing reset in Open Sans as SiBThal217 (the user, 25 October 2026); BThal and AlphaThal built on that same box with their own names, wording and lens cells (target cells; large red cells), from their photographs, the condition in `leaf`, the code in the display voice, its key features with check icons, "Read more" to its place on a test page; DMD and LGMD as dashed cards that ask us (`#dmd`, `#lgmd`); HbD and HbE as an "also available" line; Develop a test with us (`#develop`, the page's main ask, since 25 October 2026 one panel: the case on the left, with when it makes sense as three icon lines and the solid "Propose a condition", and the way a new test is made on the right as one vertical path of five ringed icon nodes joined by a `leaf` line, the last filled); Under development (each family as the outline of the kit it will be, a dashed box drawn on the same stone floor as the kits, with its icon on a paper disc, its pale green tag and its words); Beyond the kits (four cards into the Partners page: what still holds of the old Services page; prenatal, biobank, NCD kits and individual testing left out); the questions; the close. The box photographs: SCA and SMA from `content/Design revision request.pdf` (the SCA box cleared by the user), the others the earlier stills.
- **A test's page** (`test-page.njk`), the reviewer's seven parts: the opening (two-tone heading, the lead, three proofs with icons); About the condition, a closed disclosure on the opening's `mist`; What it detects (`#detects`: icon-led cards beside a `sprout` card of who it is for, then the conditions it also reads, each with its anchor, under a `canopy` rule); Why a DNA test here (`#why-dna`: where today's testing stops, numbered, a picture beside where there is one); In the laboratory, with the kit (`#laboratory`: a ruled spec list with icons, the kit's contents in a closed disclosure, the box stills beside); Evidence, and where it is used (`#evidence`: approvals, patents and the science as cards, the states in a line with a map pin); Questions beside the rest of the family and Develop a test (`#questions`); the close. The bands after the opening alternate `paper` and `stone`, paper first. A row, a question or a line that is only a `[CONFIRM]`, `[TBC]` or `[PLACEHOLDER]` is left out, so a page shows only what is confirmed. One map on the site, the home page's: a test page names its states in words.

**Technology and About, 25 October 2026 (steps 3 and 4 of the ten-page plan).**

- **Technology** (`/technology/`), the reviewer's seven parts: the opening ("Molecular diagnosis, **without the molecular laboratory's burden.**", three proofs, a line button to the documents); the method (`#method`: the poster's six pictures, the company's own, cut from Poster v9 as `work-method-1` to `-6`; five in a row with their printed step numbers, and the sixth, the gel read-out, large on a `stone` panel with the controls in a closed disclosure); compared (`#compared`, the poster's table, ten rows with sensitivity and specificity); what your laboratory needs (`#laboratory`, eight terms in a ruled grid, each with its icon tile; what only the dossier answers says "In the technical dossier" and links to it); approved, patented, published (`#approvals`, four proofs under a `leaf` top rule with a pale green mark); documents (`#documents`, three on request beside the ask); the close asking for the dossier by email. Cut: where today's testing stops, REASSURED (home only) and the card.
- **About** (`/about/`), people first since 25 October 2026 (the user: people felt secondary, too much text, the "Read bio" link poor): the opening ("The scientists and the team **behind the tests.**"); the founders in a spotlight on a `paper` panel (the joint portrait large, Dr. Chandak's name in the display voice, his credentials and four records as `stone` tiles with icons, one line, and two buttons: "His story" and the co-founder); the team (`#team`) in its groups (Science and laboratory, Finance and operations; Patron and advisers), each group's name beside its three cards on a wide screen, each card a 5:6 portrait with the name and role on a dark gradient over its foot and a round plus that turns to life green on hover; at a glance, lower and compact. A bio is never on the page: a card with one opens a side panel that slides in from the right over a dimmed page (a native `popover` with `role="dialog"`: no script, Escape or a click outside closes it; the photo, name, role and bio; a round close button). A person without an approved bio has a card that does not open.

**Our work and Contact, 25 October 2026 (step 5 of the ten-page plan).**

- **Our work** (`/our-work/`), updated the same day at the user's request: the opening ("In the field, in the lab, **in print.**", three proofs); recent work in photographs (`#recent`, `src/site/_data/gallery.json`; since 26 October 2026 a mosaic, all six at once, in place of the slideshow: see "Our work's photographs, as a mosaic" at the end; representative Unsplash photographs until the company's own, credited in the footer; since 26 October 2026 no line under them says so, at the user's request); field programmes (`#field`: an interactive map drawn at build time from the map's own outlines, the worked states in life green with the emblem pin, a chip per state with its number of sites and a panel per state (name, sites, each condition with Population and Newborn tags, a note where there is more to say, and a link to an account from that state); pointing, tapping or the chips choose; without script every panel shows; then "From the field", three accounts that open in place); patents; In the news (`#news`, from `src/site/_data/news.json`, outlet, headline, date and a link out, newest first; left out while there are no articles); conferences and media (the poster and the YouTube channel).
- **Contact** (`/contact/`): the opening ("Talk to us. **Tell us who you are and what you need.**"); the enquiry form in the page, on one `paper` sheet (see "The enquiry form, one click away" at the end), filled in from the address a button sent the reader here with (`?enquiry=`, `?condition=`, `?topic=`); then reach us directly (email, call, WhatsApp) and the two addresses; the notice for individuals. Without script the sheet links to the form and gives the email.

**Sweep, 25 October 2026.** The gel (home, Innovate) is a lit agarose slab: one `canopy` slab, the bands in `sun` with a soft glow where the poster has them (Marker, Patient, Unaffected, Carrier, an empty no-DNA Control; the marker's ladder fainter, two heavy reference bands), the lane names above; its caption says only what the poster shows. REASSURED's criteria are each led by their letter, large in the display voice; the pointed-at letter turns `canopy` with a `sun` offset shadow and its icon tile fills `sun`; lighting one never changes a row's size; the source line is gone. The home map's state details are a card beside the state itself (`.map-tip`: the layer, the state, the current layer's line, the other layers under it; to the state's right, else left, above or below; docked under the map on a small map or without hover); the text column keeps the country's sentence and key, and the picked state's own label steps aside. Headings are balanced and paragraphs avoid a lone last word sitewide; the home comparison on a phone sets each answer beside its column's name.

**Sweep, second pass (25 October 2026).** Solutions' closing row (in development, and "Your condition next") spans both family columns. The home's patents card shows a seal with IN, JP and a globe in place of a photograph. The Contact notice for individuals runs the full width of its band. The 404's six ways out sit in two columns from 48rem. The first gallery slides load eagerly. Credits are no longer in the footer (the user: "We can remove Photo and map credits"): every photograph and the map by others is credited in a "Photo and map credits" section at the end of the Terms page (`.credit-list`, through the `photographsAndMap` filter), because the CC BY and CC BY-SA licences require attribution; the company's own pictures are not listed.

**Not found, as a test result (25 October 2026).** The user: "funny or funky". The 404 opens on its own (`ownOpening: true` skips the shared opening): "We ran the test. No page detected." beside a gel in the home's Innovate material, three lanes (Marker, Expected with its band labelled 404, Your address with only a dashed outline where the band should be), stamped NOT DETECTED in `drop` red on white, tilted. The bands run down from the wells once on arrival (CSS only, so nothing flashes before script); the visitor's address is printed as the sample; "Run it again" restarts the same animations and the line under the gel changes, ending on "the links are a better bet". Reduced motion: the gel is still. The six ways on sit two across under the sentence; the old-address hint still goes above them.

**The logo row, sized for legibility (26 October 2026).** The user: some logos were "not properly visible". The files carry no margin; the square and tall emblems (CCMB, Saksham, Blood Warriors, Manasthya, IAM:D) were simply held to 4rem, which set their names in about five pixels. The row now gives each logo an equal area up to 5.5rem tall (`min(clamp(1.75rem, 4.25rem × √(1.6 ÷ ratio), 5.5rem), 12rem ÷ ratio)`; on a phone `min(clamp(1.5rem, 3.1rem × √(1.6 ÷ ratio), 4rem), 9rem ÷ ratio)`), and holds the long wordmarks by width, so the row stays even. No logo is redrawn, recoloured or cropped.

**Surfaces, 25 October 2026.** The user: "the blue background everywhere is not looking good… keep the blue theme, I am just saying it is overused", and "I do not want to make changes to primary and secondary colours". No colour token changed. Blue stays the theme in the ink, the buttons, the icons, the map and two places only as a ground: the opening (`mist`, as it always was, which the film fades into; each inner page's opening too) and the close (`sprout`, the three doors). Under the opening the page's ground is `stone` (`#F7F7F4`, a neutral just warm of grey), and the `paper` bands between are lit by Lumen's soft pools of light (the user pointed to them on "We work with institutions" in `designs/lumen.html`). The sticky header is `paper` once the page moves under it. Placeholders, the work cards and the logo cells' hover take `stone`.

**Pins: the emblem marks the states we work in (25 October 2026).** After the poster's map, but by state, never by town (R2). On the map (`main.js`, `initMap`) each state with a site carries the emblem on a small `paper` disc at a point inside it, on every layer, with its name under it; the map's key adds "Where we have worked" with the emblem. On a map under 430px wide the emblem alone marks the state, and a pick brings its name. In the film (`scene.js`, `arrangePlaces`; `FILM_PLACES` in `map-layers.js`) all ten (nine states and Delhi) are pinned the same way as the camera comes to rest, names only, no notes: the pins are sized from the nearest two so no pins meet (12px to the stylesheet's size; at 12px, two that would still meet, Delhi inside Haryana on a small window, are eased apart by the few pixels needed, `pins.js`), and each name takes the first side of its pin, under, right, left or above, where it meets no pin, no name, the page's text or the film's edge, or is left off while its pin stays. Below 40rem the film shows the pins without names. The logo is never restyled: the disc is around it, not on it.

**The comparison page is history.** `designs/lumen.html` and `designs/src/` keep Design 11 as it was compared in October 2026 (Exo and Roboto Mono by default, the toolbar's variations, glass and pools). They are not updated with the refinement and are not the reference; build from `src/` and this file.

**Retaken after the refinement** (25 October 2026): the film's stills and the home page's card (`npm run stills`) and every page's preview card (`npm run social`). Retake both whenever the type or the card changes.

**Enhancements, 25 October 2026 (evening).** The user: "the app is in good shape but could benefit from some modern enhancements", with a free hand ("just avoid AI slop"; the design system may change, but not the primary blue or the secondary green). One block at the end of `src/css/site.css` ("Enhancements, 25 October 2026 (evening)").

- **Credentials** (`credentials.njk`, the home opening and every inner opening): the proof as one quiet row under the buttons, set apart by its marks, not by boxes, so it never reads as more buttons (a finish review, the same evening): ICMR's approval a 1.6rem seal filled life green with its check in `canopy` (the one green fill on the opening besides the ticket's stub); the patents the two countries' codes, IN and JP, as small `sprout` tiles with `canopy` letters; the sites a pin (never a big number: that is the hero-metric template); any other proof its own icon in `leaf`. Hairlines stand between them on a line; one that starts a new line where the row wraps has none (`main.js`, `initCredentials`). The three that can be checked link to where they are shown (Technology's approvals and patents, Our work's sites), underlined on hover.
- **The announcement as a ticket:** a life-green stub with the month (label voice) over the days (display voice, 800), a dashed perforation between two notches cut by a mask, then the event on `paper`: its tag ("Event ·") in `leaf`, 700, the event in 700, its link in `leaf` with an arrow. Flat, as the page is: only a hairline edge, drawn on the item around it so the mask does not cut it, which turns `leaf` on hover; focus rings it as everything else is. The stub is hidden from screen readers, which hear the full date. Where `when` is not "days month", the stub carries a calendar icon.
- **The partners along the foot** (after gsap.com's "Brands using GSAP"; since 12 December 2026 in a `paper` band of their own under the home opening, headed "We work with", the cells and their change unchanged): six cells in the page's column, 6rem tall, hairlines between them (four from 40rem, three on a phone), each logo sized by its own proportions at the sizes the user asked for on 26 October 2026 (up to 5.25rem for a square emblem, a long wordmark held by width); every few seconds the cells change their logos in place (see Motion). Every name is in a list a screen reader hears, with a line saying that the logos change and that Enter stops them, and a polite line that says "Stopped" or "Changing again"; the cells are hidden from it. Still no visible label, no button and no link (the user's call earlier the same day; the visible heading came with the band of its own on 12 December 2026).
- **The gel, flat again** (26 October 2026; the user: the 3D gel "does not serve the purpose", and "remove Run again"). The poster's read-out in HTML and CSS on its `canopy` slab, as the Sweep of 25 October describes it, read more clearly: the three samples' names are the brightest, the marker's and the control's set quieter (ice blue, 600) as the references they are, and the empty control lane says "No DNA" down its middle. Under it, the key, named by where the bands stand on the gel as drawn, under the top band every sample shows (the caption says so): Patient "Bottom band", Unaffected "Middle band", Carrier "Middle and bottom", each with a small drawn lane. Pointing at, focusing or choosing a key lights its lane: a 2px life-green frame round the lane, its name filled life green, the other lanes at 30%; choosing keeps it lit. The key reflows by the figure's own width (a container query): three across, or one to a line at 16px. No 3D, no WebGL, no replay; the 3D gel's code (`src/js/gel/`, the `site-gel` bundle) is gone.
- **REASSURED's lit letter**, beside its criterion, now sits on a `sun` ground with 0.5rem corners, as the word's own letters do; the hard offset shadow it had is gone (it read as misregistered print once the read-through lit every letter in turn).
- **The kits in 3D, made legible** (26 October 2026; the user: the text on the boxes "is not properly visible ... make it more clear and clean"). The print artwork was sharp; the view lost it. The box rests nearly face-on (turned 0.42 rad, looked down on at 0.26 rad) so its front, which carries the kit's name, is large; the camera is fitted to the stage from the box's corners so the box, turned anywhere the pointer turns it, fills 95% of the stage's width; the light is set so the front shows the print at its own white (1.0 of the artwork, the top a little brighter, the shaded side 0.8; it was 0.75, a grey); and each view is drawn at 1.5 times the screen's pixels (at least twice, at most three times) with the screen's sharpest texture filtering. The stills shown before the 3D draws, and the opening's lineup, were captured again from the same view (`npm run kit-stills`, then `npm run images`).
- **Our work's photographs, as a mosaic** (26 October 2026; the user: the slideshow's progress bars, pause and arrows "seems old and not modern", and "we would be adding a lot of images"). Nothing moves by itself, so there is nothing to pause or step through. The photographs are laid out in sets of six, in the data's order (the order read and seen): from 64rem, on twelve columns, the set's feature over eight columns and two rows, its photograph wide and its words under it (kind and title on the left, the words and link on the right); two photographs stacked beside it; and a row of three under them, a story either side of a photograph that fills the row, the two stories' photographs one height so their words line up. Every other set is mirrored (the feature on the right); a last set short of six is one even row (one wide, halves, thirds). From 40rem, two across: each feature the full width, then pairs, the set's middle photograph wide. On a phone, one column. Words sit under their photograph, never over it: a story's kind, title, words and link, or a photograph's one-line caption with its icon; each photograph is edged by a hairline drawn inside and sized to its own slot (`sizes` per slot). The first twelve show; the rest come a set at a time with a line button, "Show more photographs" with how many are left (the focus moves to the first new photograph; without script all show). Each photograph is a link that opens it large in the **viewer** (PhotoSwipe 5, MIT, fetched on this page only and its core only when a photograph is opened): it grows out of its tile on a deep DNA-blue ground (`#061f31`), the controls thin and ice white (close, "3 of 18", chevrons at the sides where there is a pointer; swipe, drag and the arrow keys everywhere), its words under it (the kind in life green, the title, the line); Escape puts it back and returns the focus to its tile. Pointing at a tile shows a small "open larger" mark in its corner; the photograph itself does not change. The photographs develop once (see Motion). To add photographs, see the note at the top of `src/site/_data/gallery.json`.
- **The enquiry form, one click away** (26 October 2026; the user: "too many steps when someone wants to partner with us"; the form is the company's own Fillout form, `src/site/_data/enquire.json`). Every "Partner with us" and "talk to us" button (the header's, the opening's, each inner page's closing band, Partners' three sections and "talk to us", a test page's "Ask about …", Solutions' "Propose a condition", "Talk to us" on DMD and LGMD and "Tell us", Technology's dossier) opens the form in a dialog where the reader is, instead of the walk through Partners to Contact. The form opens filled in with what the button knew: who the reader is (Partners' sections), the condition (a test's page, DMD, LGMD) or the topic (the dossier, a new test, early access), and the page it came from, each sent as a URL parameter (`enquiry`, `condition`, `topic`, `source`) whose label in `enquire.json` matches the form's option letter for letter. The dialog is the site's own: a `paper` sheet up to 44rem wide and nearly the window's height, over a shade of `#061f31` at 55%; its heading is the button's own words ("Plan a programme"), the reply line under it in `moss`, a close button beside; the form grows to its own height and the sheet scrolls; on a phone, the whole screen. Escape, the close button or a click on the shade closes it, and the focus goes back to the button. Fillout's script is fetched only when the form is first opened (warmed when a button is pointed at or focused), so no page carries another host's script before the reader asks; the privacy policy names Fillout. If Fillout cannot be reached within 12 seconds, the dialog says so and gives the form's own address and the email. Without script every button is a link to Contact carrying the same (`/contact/?enquiry=programme`), and an unknown audience, condition or topic stops the build (the `enquire` filter). The old Contact form (its mailto and Web3Forms paths, `contact.js`) is gone.


**Client review, November 2026** (the two-person review of 27 October 2026; plan `docs/superpowers/plans/2026-11-05-client-review.md`). One block per page at the end of `src/css/site.css`; no colour or type token changed.

- **Kickers, openings only.** Each inner page's opening carries one small capitals label over its h1 (`.page-kicker`, the label voice), the user's ruling U2. Section headings stay two-tone sentences with no label above them. About's opening is stacked (`openingStacked`): the h1 at full width, the lead and its line under it.
- **"Partner with us" in the header and the home hero** is a plain link to `/partner-with-us/` (both used to open the form); that page's own buttons, and the inner pages' closing bands, open the form, filled in.
- **The production audit (5 November 2026).** On a phone held upright, reading text is 16px: the two small reading steps are tokens (`--fs-read` 15px, `--fs-note` 14px) that a phone raises to 1rem, and the footer's links and fine print, and the home contact's links, are 44px tall. The label voice (tags, chips, step numbers, the gel's lane names, the footer's column heads) keeps its sizes until the user decides. The design is light only (`color-scheme: only light`, so a phone's automatic dark mode leaves it alone). Printed, or saved as a PDF, a page keeps every word: what the scroll reveals have not yet shown prints, Partner With Us prints all three tabs, and the slabs keep their ground. The boxes beside a test page's text ("who it is for") and Partner With Us's "what a lab needs" are labelled groups, not landmarks. The film's map, the same day: each pin's button is its 44px tap area, pins at the smallest size are eased apart rather than meet, the map's key is 16px on a phone, and the section map's Madhya Pradesh emblem sits further west so its name clears Chhattisgarh's.
- **Home.** (The film's opening, Technology's since 12 December 2026.) The hero sits on a composition-wide frame (`--hero-frame`); the map stays left in its room when height-limited, the veil draws back after the film (`--veil-reach`, `--veil-top`, registered with 0px initial values), and a map key under the pins (`.hero-key`) says "15 sites · 9 states and Delhi". The film's timing is unchanged (the user's ruling U1).
- **Solutions: datasheet cards.** Each kit is one card with everything in sight, no disclosure: the box picture, the condition in Title Case, the kit's name (β and α in the name, the Latin spelling in ids, titles and alt texts), ICMR's seal where it applies (SCA only), every point with a check, and a ruled foot with "Read more" and "Request product sheet". Two to a row, the box beside the words from 72rem.
- **Our work.** The four pillars as one panel in ruled columns, rows aligned by subgrid, who each serves or where it runs at its foot. Odisha on the field map is a field account, marked apart (hatched, a dashed ring pin with a book, a dashed chip and panel edge, a key under the map) and kept out of the totals. Each account shows "What it led to" in a tinted block, nothing to open. Patents sit under the poster in "Conferences, publications and media".
- **Partner With Us** (`/partner-with-us/`, new): the three doors, then one tab per reader (laboratories and hospitals, public health programmes, CSR and NGOs). The tab bar is three segments (`.tab`, `stone`, the chosen one `canopy` with a `sun` icon), held under the header from 64rem while its panel is read, stacked on a phone; `src/js/site/tabs.js` follows the WAI-ARIA tabs pattern and keeps the address. Without script the three panels simply follow each other. An old `/partners/#…` address is handed on to the matching tab.
- **Partners** (`/partners/`): the partner network as a register, a tile per organisation, the logo sized by its own shape over its printed name, the same tile size in all three groups.
- **About.** "THE FOUNDERS" is the client's capitals set as a section title: the display face at its normal width, 700, 0.16em tracking, with a hairline running out to the measure (the wide cut at 800 read as a shout). The founders follow one another in one panel with a hairline between them: portrait (stand-in crops, never shown larger than their files), name with the degrees beside it, role, line, story button (both the same line button), and the founder's record as a ruled list beside him from 64rem. Bios show an inset portrait (12rem), not a full-width picture. The leadership, patron and advisers are row cards (portrait beside the words; a person without a photograph shows quiet initials in `moss`). The team cards are light: the portrait on a `mist`-to-`sprout` ground, the name on a white panel, no shade over the photograph; one row with as many columns as people, so it always closes, square portraits at the founders' height; on a phone a list of slim rows. No Mr., Mrs. or Ms. anywhere (Dr. and Prof. stay).

**The home opening in photographs; the film on Technology (12 December 2026).** The client sent their own photographs and asked that the home page open on the recognition the company has had, in those photographs, in place of the film; the film is still wanted, because it explains the method, so it opens Technology instead (spec `docs/superpowers/specs/2026-12-12-client-photos-hero-design.md`, with its amendment of the same day, which binds; plan `docs/superpowers/plans/2026-12-12-client-photos-hero.md`). One block per part at the end of `src/css/site.css`; no colour, type or corner token changed.

- **The home opening** (`section.record#top`, `index.njk`) is no longer a full-window stage with a picture behind the words: on `mist`, two columns from 64rem, the words on the left (up to 40rem) and the photographs on the right, as tall as their content. Narrower, one column, with the photographs straight under the heading, where the film stood (final review, 12 December 2026: under the words they began below a phone's first screen), then the lead, the buttons and the credentials; the page keeps the text first for the keyboard and the stylesheet sets the order. On a tablet held upright the frame stands in the middle of the column, as the film's did. A phone on its side has the two columns from 48rem (about 400 and 380 px), both starting under the header. The rise still reads from the top down: the heading, then the photographs and the lead together. The words (the user: "free to rewrite hero title, remove description etc; think like a marketing expert in India and take a call"; the agent's call): the announcement when one is running; the heading kept, "Precision genetic diagnostics, **built in India for the world.**"; a new lead, "One test screens and confirms sickle cell and other inherited conditions from a dried blood spot. No DNA extraction, no cold chain."; "Partner with us" and "How the test works"; and three credentials, "ICMR approved", "Patents granted in India and Japan" and "15 sites across 9 states and Delhi", the last counted from the map's own data (`work.reach`) and linked to the map further down the page (`#map`).
- **The photographs as slides** (the user, mid-build: "Change in approach. Can we use a slide in the hero; for the images"; it replaced a first plan of one large photograph with the two others laid over its corner as prints). One 16:9 frame with the site's 0.5rem corner, never wider than 36rem: the Startup Conclave picture's people are a few hundred pixels in the original, and at the 44rem the spec allowed it read soft beside the other two. Three slides, in this order: ESTIC 2026 (the broadcast frame of the Prime Minister at the company's stand, which leads, the user's choice), the Startup Conclave, the Asian Thalassaemia Conclave. Each is a figure, its label under the frame; the label changes with the photograph. The first loads at once with high priority, the other two lazily.
- **The label**, in the manner of the dried blood spot card's own: a short life-green bar (not a tick, which would read as "approved"), then the date in ink, the event and place in ink, and who in `moss`, each on a line of its own, in the note size. A record of an event, not an endorsement: it says when, what and where, and nothing about the product's merit. The words (the user's, 12 December 2026, where they are not the agent's proposal): "27 Oct 2026 · ESTIC 2026, New Delhi · Prime Minister Narendra Modi with Dr. Chandak"; "Apr 2025 · Startup Conclave, Hyderabad", a placeholder the user will change; "Jan 2026 · At the Asian Thalassaemia Conclave, Hyderabad" (no "memento"). The photographs' `alt` describes each in full; the label is visible text, not alt.
- **How the slides move** (`src/js/site/slides.js`, no library). The frame is a horizontal scroll-snap track: without script a row the reader scrolls or swipes by hand. With script the controls show under the frame, on the ground and never on a photograph: previous, a dot for each photograph (the current one filled DNA blue), next, and the pause at the right, each 44px. It moves on by itself every 6 seconds; it holds while pointed at, while the keyboard is in it, while it is off screen and while the tab is hidden; it stops once the reader uses a control or moves the track; the pause stops it for good, until play. It never moves by itself for a reader who asked for reduced motion, and then a change is a cut, not a glide. To a screen reader it is a group named "Recent events" (final review, 12 December 2026; it was "Recent recognition") with the role description "carousel", each slide a group "1 of 3"; a change the reader asked for is said ("2 of 3: …"), one that happened by itself is not. The track is a row of groups, not a list, and is itself a group named "Photographs", the tab stop the keyboard scrolls it from; there the arrow keys scroll it as the browser does, and Home and End go to the first and the last photograph. The controls' row is kept, unseen, from the first paint wherever script runs (`html.slides-js`, set in the head by `layout.njk` for a page with `slides: true`), so the page does not move when they go live; without script there is no row.
- **The opening fills the first screen; the slides' controls are three markers** (the user's review of the built page, 12 December 2026: "The hero section is fully not utilized. I can see half partners"; "can we remove play button etc."). This replaces what the two entries above say about size and controls. From 64rem (and on a phone on its side from 48rem) `.record` is as tall as the window (`min(100svh, 75vw)`; in a window under 36rem tall it is as tall as its content), so the band of logos starts under the first screen. The frame takes all the room the words leave, its right edge one page pad past the column's on a wide window, and is never wider than the window's height allows (`(100svh - 15rem) * 16 / 9`). The 36rem cap is gone (46rem in one column): the Startup Conclave and Asian Thalassaemia Conclave pictures are shown larger than their pixels on a 2x screen and read soft; the user chose size. The previous, next and pause buttons are gone. What is left is a marker for each photograph (an 8px dot in a 24 by 28px button) on the label's first line at the frame's right edge, out of the flow. It still moves on every 6 seconds, holds under the pointer or the keyboard, and stops for good when a marker is pressed or the track is moved: that is the only way to stop it, which is weaker than a pause button for WCAG 2.2.2 and was the user's choice. A credential that starts a wrapped line (`.cred.is-line-start`) now keeps its width and moves back to the row's edge, so marking it cannot change the wrap. The same day the user asked for the heading on two lines, "Precision genetic diagnostics," and "built in India for the world.", using the full width: from 64rem it runs across both columns (`.record-head`, up to 4rem), with the lead, buttons and proof in a column of 26rem at most under it and the frame beside them; on a phone each half wraps to two lines.
- **The opening, refined** (21 December 2026; the user: "The current one looks good. See if you can improve it further", on "all screens including very large screens like TV", and "improve the image quality"). Two of the site's pools of light lie behind it (blue behind the photograph, life green low on the left). Beside the words the label is one line (date, event, who). The marker of the photograph on show is a short bar, the others dots. The words run the photograph's height: lead and buttons from its top edge, the proof on its bottom edge (the user, the same day: on larger screens "it looks odd" with the words afloat beside a tall photograph). The frame leaves room for the announcement when one shows, so the label stays on the first screen. From 64rem the opening's column (and the header's, on this page) grows with the window's height, to 92% of the window or 128rem at most, so the photograph fills a desktop, a 4K television and an ultrawide; from 2560 px the heading grows to 6rem. The three photographs are written at WebP quality 90, not 80 (`scripts/images.mjs`); nothing else about them changed, and nothing is generated: they stay soft where they are shown larger than the originals' pixels, which only better originals can cure. From 1600 px wide (the user, the same day: a 32 inch screen "does not look that good") the words take two fifths of the width, the lead, buttons and proof grow with the window, and they stand together, centred against the photograph. Later the same day (the user: "enhance the image so it looks good in larger screens", and installed Upscayl for it): the ESTIC and Asian Thalassaemia Conclave masters are the originals' crops enlarged 4x on this machine with Upscayl's high-fidelity model, every face put back from the plain enlargement so no face is the model's (`scripts/enhance.mjs`, "Kept masters"); ESTIC's master is 3200 px wide and is also written at 2560 px for large screens. The Startup Conclave picture is unchanged: its faces are too small, and the model drew them wrongly.
- **We work with**: the partners' row leaves the opening and becomes the first band under it (`#partners`), on `paper` between hairlines, under a visible heading, "We work with", in place of the one only screen readers heard. The same logos, cells and change (`motion.js`, `cycleLogos`).
- **The film on Technology** (`section.hero.hero-tech`, `technology.njk`): the home page's film markup and layout, with the page's own words: its kicker where the announcement stood, its heading, its lead, its four credentials and its two buttons. The film plays as it did, its timing unchanged (U1), and comes to rest on the map with every state we work in pinned; the pins' card ("See on the map") and the map key ("15 sites · 9 states and Delhi") link to the home page's map, since Technology has none: the card's link carries the state chosen (`/?state=MH#map`, final review of 12 December 2026), and the home map opens on Our work with that state picked, as the card's link did on the home page; the key's is `/#map`. No announcement and no partners' row; the page keeps its closing band ("Book a lab demo").
- **The layout's flags** each mean one thing: `film: true` loads the film's script in the head and nothing else; `ownOpening: true` leaves out the standard opening for a page that writes its own (the home page, Technology, the 404); `closing: false` leaves out the closing band (the home page, which closes on its three doors).
- **Enhanced masters** (`scripts/enhance.mjs`, `npm run enhance`): from the client's originals, read and never written, in `Images for Website/`, which stays out of the repo (`.gitignore`); the masters go to `src/images-src` as `work-…` and are published by `npm run images` like any other. Each is a crop, a Lanczos resize, levels where a picture is plainly dull, and for the home opening's three a light unsharp mask. Nothing is drawn, filled in or generated; no face is restored or retouched. The home opening's three are all 16:9 and enlarged at most twice their crop (ESTIC 2400 wide, 1.9 times; the Startup Conclave 1152, twice; the Asian Thalassaemia Conclave 1184, twice: since the final review of 12 December 2026 it is cut to the waist, above the backdrop's address lines, which named a town and a locality); the Startup Conclave crop keeps the Prime Minister's portrait on the stage screen out. Our work's are never enlarged, sharpened or denoised.
- **Our work's mosaic** (`gallery.json`; the user, 12 December 2026: the pictures there now stay first, and only the client's relevant pictures are added, not all): the six stand-ins first, with their stories, then one set of six of the client's own, five from ESTIC 2026 and the GANSID 2026 stand, each captioned with the event or the kind of work, the place and the year (a row of three under a feature shares one height only while each caption is one line: from 64rem a row's captions fit one line at 1024px, so "Visitors, ESTIC 2026" leaves its place to its neighbours, and the GANSID stand's reads "GANSID Congress 2026, Hyderabad"). Each tile asks for its drawn width (`sizes`) as the stylesheet sets the column, the page's growing root written out, so a wide screen fetches the wider file. Members of the public may be shown (the user); no one is named. Twelve tiles, so all show and there is no "Show more photographs" button for now. The crops take off neighbouring exhibitors' signs where a crop can, and every master was read at full size for name badges and place names.
- **Stills and the card.** `npm run stills` and `npm run sweep` take the film from `/technology/`. The home page's preview card is the kept map still (see Imagery); Technology keeps its own card.
- **Known faults** (not the design): in a window under 40rem a mouse can make the pins' card flicker (an older fault in `main.js`, `initPins`). Fixed in the final review of 12 December 2026: on Technology from 1440px the map key sat over the map's southern tip; `scene.js` now sets it under the map's southern edge across its own width, as well as under the pins, and `npm run sweep` checks that no pixel of the map is drawn under it. Two older faults met on the way from Technology's card to the home map, fixed the same day: on a phone a picked state's card, docked under the map inside its figure, pulled the map's names and emblems south with it (their layer is now the drawing's height, `main.js`); and an address with a fragment (`/#map`, `/#contact`) now and then opened the home page at its top, when ScrollTrigger measured the page before the browser's jump (`motion.js` lands there once the page has loaded). In Our work's row of three the middle photograph is no taller than those either side (`.slot-5`, at least `clamp(14rem, 19vw, 19rem)`, as theirs), so a row of one-line captions is even from 64rem.
- **Open with the client:** the Startup Conclave label's final words; whether and how the CII Platinum Award 2026 (best innovation in diagnostics and healthcare) is shown (no photograph of it was supplied, and the site does not claim it); sharper sources for the ESTIC pictures and the Startup Conclave picture; and more field and laboratory photographs for the mosaic.

**The home opening with every photograph whole, and a shorter home page (28 December 2026).** The user's list, and of mylabglobal.com: "I really like the hero section… can we get inspired from it". A first version cropped the photograph to the window and stood the words on a corner of it; the user: "awful. The photos are not visible fully". This replaces what the entries above say about the opening's layout, its lead, its markers and the partners' row. The stylesheet's block is "The home opening in photographs" in `src/css/site.css`.

- **The rule:** a photograph in the opening is always whole, 16:9 as its master is cut. It is never cropped to a space, and nothing lies on it: no words, no label, no corner.
- **From Mylab:** a large picture that runs to the window's edge, a line in parts that shows which picture is on, a heading that rises line by line. In our own ice white, flat.
- **The layout** (from 64rem, and from 40rem on its side): the heading across the column (an announcement, when one is running, is a two-line ticket at its right end; none since 28 December 2026); under it the six reasons and the buttons beside the photograph, which is up to 62% of the window and runs to its right edge, less where the window is too short; the credentials on paper along the foot. The six start level with the photograph's top and the buttons end level with its foot. Its label is one line under it, with the markers at the header's right end. Together they fill the first screen, `min(100svh, 75vw)`. On an ultrawide (22:10, from 100rem) the six stand in two columns and the photograph ends with the column. On a phone or an upright tablet: heading, photograph, label, buttons, the six, credentials.
- **The heading** in title case, each sentence on one line at every width (the user, 28 December 2026): "Precision genetic diagnostics." / "**Built in India for the world.**" Its size (`--h1`) follows the window, so on a phone it is what the column's width holds: 22 px at 390. No lead under it (the user).
- **The six reasons** (`.spots`; the user's selling points): low cost per test, same-day results, easy to scale and adapt, simple blood collection, no DNA extraction, no big infrastructure. Each has one line of at most nine words, and its mark is a dashed collection circle of the dried blood spot card, filled life green. No figure is claimed for the cost or the time until the company supplies one.
- **Motion:** the heading's lines rise (0.9s, 0.12s apart), then the six circles fill in the order read. Once, and not at all with reduced motion.
- **The photographs:** the Asian Thalassaemia Conclave picture was re-cut wider (832x468 of the original, enlarged twice, plainly, by `npm run enhance`; the enlarging model drew folds that are not in the original). The Startup Conclave picture is 1152 px wide: a sharper original is wanted for large screens.
- **Moved off the home page:** the partners' logos to the foot of Partners' opening (`.logos-band`, the same cells and change); the gel (`#read-out`) and the comparison (`#compared`) to Sickle cell anaemia, through two optional parts of `test-page.njk` (`readout`, `compare`), since both are about that one condition. "Innovate." and "Diagnose." no longer lead those headings.
- **No data sources in the text** (the user): the table's "Data: …" line on Technology, the map's "Sources" and Our work's source line are gone. The map keeps "Indicative only: frequencies differ more between communities than between states."
- **Our latest work** shows a sample being taken, the company's stand at ESTIC 2026 and a gel in the laboratory, in place of a landscape, the poster and a drawn seal.

### The home opening as a scene of cells (28 December 2026)

The user: "For homepage, can we show something like https://mylabglobal.com/ hero section. You are free to use, animate or modify". This replaces "The home opening with every photograph whole" above for the opening's layout and motion; the rule on photographs, the heading and the six reasons stand.

- **From Mylab, as ideas only:** a scene of cells with depth behind very few words, and one thing to look at. No artwork, words or code of theirs is used.
- **The idea:** among round red cells, one is sickled, and a fine ring with four marks finds it: precision, shown. Its label says "One changed letter of DNA does this" and goes to Sickle cell anaemia. It never says the test looks at cells: the test reads DNA.
- **The cells** are drawn in 3D from the measured shape of a red cell (`scripts/cells/scene.js`), saved as pictures with clear grounds. Three are blurred, for depth. Every cell stands clear of the words at every size; positions are in `index.njk` (`cells`), one set for wide windows and one (`px`, `py`, `ps`) for upright ones.
- **The layout:** the words at the left, the ring's cell at the right. On a phone: heading, buttons, scene, credentials. The first screen is the opening and the six reasons, or the opening alone where the window is short; never half of the next section.
- **Motion, about three seconds, once:** the heading's lines rise, the cells drift in and settle, the ring is drawn, the label shows, the six circles fill. After that the cells answer the mouse and the scroll (`cells.js`), near ones more than far ones, and come to rest. With reduced motion the scene is still.
- **The photographs** left the opening for a band of their own straight after it (`.events`, "On the national stage. Recent events."): the Prime Minister's visit largest, the other two beside it, each whole and 16:9 with its dated label under it. The slider and its script are gone.

### Each thing said once (28 December 2026)

The user approved an outline of repeated content and asked for its removals. Each message now has one home; other pages link to it. Before adding a line, look here first.

| Message | Its page |
| --- | --- |
| Patents | The home opening's strip; Technology `#patents` |
| No cold chain, room temperature | Technology `#laboratory`; Sickle cell's comparison; the programmes tab on Partner with us, as one of its three bottlenecks |
| Method and laboratory equipment | Technology; a test's page links to `#laboratory` |
| The six steps (`.model`) | Partner with us, programmes tab |
| The three partner cards (`.doors`) | Home |
| The notice for individuals (`.notice`) | Contact; the footer says it on every page, and Solutions answers it as a question |
| The states, by name | Our work; the home map |
| Training, counselling, nutrition, laboratory set-up, proposals | Partner with us ("Beyond the kits" left Solutions) |
| Technical dossier | Technology `#documents`; each kit's product sheet on Solutions |

- About keeps the nutrition part of its mission and three facts: legal name, year, headquarters.
- Partner with us has no closing band: its last section holds the first step and "Looking for something else?".
- A test page shows no evidence band until it has evidence; a question that stands alone is open, under "A question we are asked."
- REASSURED keeps the client's wording, "Designed for individual testing and for large-scale public health programmes" included: it is the definition.

### The client's second list (28 December 2026)

Replaces what the entries above say where they differ. The stylesheet's block is "The client's list of 28 December 2026" in `src/css/site.css`.

- **Titles in title case:** the main words of every heading, label, menu item, button, card name and table label are capitalised, small words are not ("The Founders", "Built in India for the World."). The source keeps plain words; `src/lib/title-case-page.mjs` lists what counts as a title and sets the letters at build. Nothing is set in full capitals (`text-transform`). `--label-tracking` is 0.01em. Names and the tagline keep their capitals.
- **Flags** (`flags.njk`): India's and Japan's, drawn as SVG (Windows shows the emoji as letters), each in a hairline so Japan's white stands on white. They lead every "Patents granted in India and Japan" line, in place of IN and JP. Hidden from screen readers; the words name the countries.
- **Partners** is one wall of logos (`.logo-wall`) on `paper`: five across from 40rem, two on a phone, each sized by its own shape to one visual weight, never larger than its file. Nothing moves; the cycling row (`.logos-band`, `cycleLogos`) is gone.
- **Our work** opens on its photographs (`.work-open`): the heading close above the mosaic, captions only. The three accounts are titles that open (`.field-more`).
- **About** has no opening: it starts with the founders, its `h1` for screen readers only. Six people in the team's row.
- **Pages without an opening** (`ownOpening`) clear the header with `padding-top: calc(var(--header-h) + …)`.
- **Solutions:** eight boxes in the line-up (six and two). HbE, HbD and DMD carry box art drawn in the family's style until the print files arrive; no approval mark is drawn on them. One ask alone runs as a row across the grid.
- **What is true of the sickle cell test alone** (the read-out, the comparison, 100%, CSIR-CCMB know-how) is on its page and not on Technology.
