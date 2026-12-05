---
name: Northern Oasis Camping
description: Quiet forest campsites 7 miles from Marquette
colors:
  campfire-rust: "#be3400"
  rust-deep: "#9c2b00"
  night-navy: "#020d22"
  dusk-peach: "#eabaac"
  peach-glow: "#f2c6b8"
  forest-teal: "#015045"
  birch-paper: "#fdf8f3"
  trail-sand: "#f3ece2"
  topo-tan: "#efe6d6"
  note-paper: "#fffdf8"
  card-white: "#ffffff"
  charcoal-ink: "#2a2a2a"
  stone-gray: "#4a4a4a"
  ember-orange: "#e8862a"
  star-gold: "#e8a13a"
typography:
  display:
    fontFamily: "League Spartan, Cabin, sans-serif"
    fontSize: "clamp(2.2rem, 6vw, 4rem)"
    fontWeight: 700
    lineHeight: 1.2
  headline:
    fontFamily: "League Spartan, Cabin, sans-serif"
    fontSize: "2.2rem"
    fontWeight: 700
    lineHeight: 1.2
  title:
    fontFamily: "League Spartan, Cabin, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Cabin, Nunito, Open Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  body-lead:
    fontFamily: "Cabin, Nunito, Open Sans, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Cabin, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 700
    letterSpacing: "0.14em"
  script:
    fontFamily: "Caveat, cursive"
    fontSize: "2rem"
    fontWeight: 600
    lineHeight: 1
rounded:
  note: "6px"
  sm: "8px"
  field: "12px"
  tile: "14px"
  card: "16px"
  sheet: "18px"
  pill: "999px"
spacing:
  gutter: "2rem"
  section: "4rem"
  section-feature: "5.5rem"
  container: "1200px"
  container-narrow: "760px"
components:
  button-primary:
    backgroundColor: "{colors.campfire-rust}"
    textColor: "{colors.birch-paper}"
    rounded: "{rounded.pill}"
    padding: "0.75rem 1.5rem"
  button-primary-hover:
    backgroundColor: "transparent"
    textColor: "{colors.campfire-rust}"
  button-ghost-on-photo:
    backgroundColor: "transparent"
    textColor: "{colors.birch-paper}"
    rounded: "{rounded.pill}"
    padding: "0.75rem 1.5rem"
  button-ghost-on-photo-hover:
    backgroundColor: "{colors.birch-paper}"
    textColor: "{colors.night-navy}"
  input-field:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.night-navy}"
    rounded: "{rounded.field}"
    height: "52px"
    padding: "0 0.8rem"
  card-raised:
    backgroundColor: "{colors.card-white}"
    rounded: "{rounded.sheet}"
    padding: "2rem 2.25rem"
  card-summary-dark:
    backgroundColor: "{colors.night-navy}"
    textColor: "{colors.birch-paper}"
    rounded: "{rounded.card}"
  taped-note:
    backgroundColor: "{colors.note-paper}"
    textColor: "{colors.night-navy}"
    rounded: "{rounded.note}"
    padding: "1.6rem 1.75rem 1.1rem"
  chip-rental:
    textColor: "{colors.forest-teal}"
    rounded: "{rounded.pill}"
    padding: "0.1rem 0.45rem"
  nav-bar:
    backgroundColor: "{colors.night-navy}"
    textColor: "{colors.birch-paper}"
    height: "84px"
---

# Design System: Northern Oasis Camping

## Overview

**Creative North Star: "The Firelight Field Journal"**

The site reads like a camper's journal kept by the fire at dusk: a night-navy sky and dark maple woods, a rust ember for anything you can act on, warm birch-paper pages, and the small handmade marks of real hosts. Those marks are a handwritten Caveat signature, taped notes tilted a degree or two, dashed ledger lines, a topographic-map texture and a postcard stamp. Real photographs of the land do the persuading. The interface frames them and stays out of the way.

Density is relaxed and generous on the marketing pages: one idea per section, alternating paper, sand and full-bleed photo bands darkened with navy or forest-green overlays. The booking flow and the host dashboard switch to a tidier, card-based rhythm on the same palette, so a guest never feels they left the camp's world to pay.

**Key Characteristics:**
- Night-navy and campfire rust on warm off-white paper; peach is the glow on dark grounds.
- League Spartan headlines, Cabin body, Caveat only for human, handwritten touches.
- Full-bleed real photos with dark overlays and frosted-glass cards laid over them.
- Pill buttons, softly rounded cards, circular icon badges.
- Field-journal details: dashed rules, taped and tilted notes, topo lines, a stamp.

## Colors

A dusk palette: deep navy night, a single campfire-rust accent, peach firelight on dark, and warm paper neutrals, with forest teal as a quiet supporting green.

### Primary
- **Campfire Rust** (`campfire-rust`): the only action color. Primary buttons, "Book your stay", links on light grounds, prices, step numbers, error borders and the focus ring on form fields. On textured or tinted grounds where it falls under 4.5:1, use **Deep Rust** (`rust-deep`).

### Secondary
- **Night Navy** (`night-navy`): the structural dark. Header, footer, dark sections, the booking summary card, the host dashboard top bar, and headings and strong text on light grounds. It also tints photo overlays and shadows (as `rgba(2, 13, 34, …)`).
- **Dusk Peach** (`dusk-peach`) and **Peach Glow** (`peach-glow`): text and accents on navy or over photos. Headings on dark sections, eyebrows on dark, nav hover underlines, and the taped-note tape. Peach Glow is the hover text for buttons on navy (rust on navy is only 3.4:1).

### Tertiary
- **Forest Teal** (`forest-teal`): the woods. Used for full-width banner grounds (Info page, Contact), success icons, and the "Rental" chip at a 10% tint. Never used for buttons.

### Neutral
- **Birch Paper** (`birch-paper`): the page background and the light text on dark.
- **Trail Sand** (`trail-sand`): alternate light section band.
- **Topo Tan** (`topo-tan`): the gallery ground, under the topographic line texture.
- **Note Paper** (`note-paper`): taped notes.
- **Card White** (`card-white`): raised cards and form fields.
- **Charcoal Ink** (`charcoal-ink`): body text on light. **Stone Gray** (`stone-gray`): secondary detail text.
- **Ember Orange** (`ember-orange`): the global keyboard focus outline. **Star Gold** (`star-gold`): rating stars only.

### Named Rules
**The One Ember Rule.** Campfire Rust marks what a camper can do (book, send, follow a link). Don't spend it on decoration, headings or large fills beyond buttons and small stamps.

**The Glow-on-Dark Rule.** On navy, teal or a darkened photo, text is Birch Paper or peach, never rust. Rust on dark is reserved for solid filled buttons.

## Typography

**Display Font:** League Spartan (with Cabin, sans-serif)
**Body Font:** Cabin (with Nunito, Open Sans, sans-serif)
**Script Font:** Caveat, for handwritten accents

**Character:** League Spartan's sturdy geometric caps feel like a painted trail sign; Cabin is friendly and plain for reading; Caveat is the hosts' own hand.

### Hierarchy
- **Display** (700, clamp(2.2rem, 6vw, 4rem), 1.2): the hero headline only, over a photo, with a soft text shadow.
- **Headline** (700, 2.2rem, 1.2): section titles ("Where you'll camp", "What campers say").
- **Title** (700, 1.35rem, 1.3): sub-section and card titles; amenity names drop to 1.05rem in the same face.
- **Body** (400, 1rem, 1.6): running text. Leads are 1.15rem and hold to about 560 px wide over photos.
- **Label** (700, 0.8rem, 0.14em tracking, uppercase): eyebrows above section titles, in rust on light and peach on dark. Form labels use a smaller version.
- **Script** (Caveat 600, about 2rem, line-height 1): signatures, the "Before you book" note title, booking step numbers, "Open all year" on the collage.

### Named Rules
**The Hand-Signed Rule.** Caveat appears only where a person would actually write by hand: a signature, a note, a number on a card. Never for body copy, buttons or navigation.

**The At-Sign Swap.** Cabin's "@" is replaced by the device sans (the `At Sign` face) so email addresses read cleanly. Keep it first in every body font stack.

## Layout

A centred container of 1200 px with 2rem side padding (narrowing to `clamp(1rem, 4vw, 2rem)` in the header), and a 760 px narrow container for reading pages. Sections stack as full-width bands with 4rem vertical padding, alternating Birch Paper, Trail Sand, Night Navy and full-bleed photos; feature bands (Contact, Info banner) run deeper, around 5.5rem.

The hero is a full-bleed photo at 88vh with left-aligned copy. Content grids are simple two-column splits (text beside a photo collage, amenities beside a "Plan ahead" card) that collapse to one column on phones. The booking page puts the form and a sticky 340 px summary side by side, with a white sheet pulled up 6.5rem over the photo banner.

Breakpoints are 900 px (nav becomes a full-screen drop-down menu, header shrinks from 84 to 68 px, grids stack), 640 px and 520 px. Anchored sections leave a 90 px scroll margin for the sticky header.

## Elevation & Depth

Depth comes from a soft navy-tinted ambient shadow, photo overlays, and frosted glass. Shadows are large and diffuse, never hard: they make cards and notes feel like paper resting above the page. On photos, cards are glass (a translucent paper fill, a hairline light border, 8 px backdrop blur) rather than solid.

### Shadow Vocabulary
- **Sheet lift** (`box-shadow: 0 18px 40px rgba(2, 13, 34, 0.16)`): raised white sheets like the booking form card; 0.25 on the darker variants.
- **Glass on photo** (`box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35)`): review and contact glass cards over darkened photos.
- **Tile** (`box-shadow: 0 10px 26px rgba(2, 13, 34, 0.09)`): small white step cards.
- **Paper note** (`box-shadow: 0 16px 30px rgba(2, 13, 34, 0.14)`): taped notes and collage photos.
- **Ember lift** (`box-shadow: 0 10px 25px rgba(190, 52, 0, 0.3)`): a primary button on hover, as it rises 3 px.

### Named Rules
**The Navy Shadow Rule.** Shadows on light grounds are tinted with Night Navy, never pure black. Pure black shadows belong only to glass over photos.

## Shapes

Soft, friendly and slightly handmade. Actions are full pills (999 px). Cards round at 16 px, the booking sheet at 18 px, small tiles at 14 px, fields at 12 px. Icons sit in 44 px circles with a 1.5 px navy outline. Notes and collage photos break the grid on purpose: near-square 6 px corners, tilted between -6° and 4°, with a translucent peach strip of "tape". Dashed hairlines (1 to 1.5 px, navy at 12 to 18%) separate ledger rows, groups and totals instead of solid rules.

## Components

### Buttons
Warm, confident pills that lift when touched.
- **Shape:** full pill (999 px), 2 px border matching the fill, minimum width 140 px.
- **Primary:** Campfire Rust fill, Birch Paper text, 600 weight at 0.9rem, padding 0.75rem 1.5rem.
- **Hover / Focus:** inverts to an outline (transparent fill, rust border; peach text when on navy), rises 3 px with the ember lift shadow, 0.3 s ease. Keyboard focus shows the 3 px Ember Orange outline at 3 px offset.
- **Ghost on photo:** transparent with a Birch Paper border and text; on hover it fills with Birch Paper and the text turns Night Navy.

### Chips
- **Rental tag:** tiny uppercase pill (0.68rem, 700, 0.06em tracking), Forest Teal text on a 10% teal tint.

### Cards / Containers
- **Raised sheet:** Card White, 18 px corners, 2rem 2.25rem padding, sheet-lift shadow. Used for the booking form.
- **Dark summary:** Night Navy, 16 px corners, Birch Paper text, peach headings; totals separated by a dashed peach rule.
- **Glass card:** Birch Paper at 11% over a darkened photo, 1 px Birch Paper border at 24%, 8 px backdrop blur, 16 px corners. Used for reviews and the contact postcard.
- **Choice tile:** pale paper fill, thin warm border, 12 px corners, a checkbox or stepper on the left and a rust price on the right.

### Inputs / Fields
- **Style:** Card White, 1.5 px navy border at 18%, 12 px corners, 52 px tall, 600 weight Night Navy text. Labels are small uppercase.
- **Hover / Focus:** border turns Campfire Rust; focus adds a 3 px rust halo at 15%.
- **Error:** rust border, a faint peach fill and a 0.85rem rust message below.
- **Steppers:** round minus and plus buttons in a pale rust tint either side of the number.

### Navigation
- **Style:** sticky Night Navy bar, 84 px tall (68 px under 900 px), logo left. Links are Cabin 600 at 0.95rem in Birch Paper.
- **States:** hover turns the text peach and grows a 2 px peach underline from the left; the current page keeps the underline. "Book your stay" is the primary pill at the end.
- **Mobile:** a hamburger opens a full-height navy panel with centred League Spartan links at 1.3rem, divided by faint hairlines.

### Taped Note (signature)
A Note Paper card with 6 px corners, tilted -1.2°, a paper-note shadow and a 92 × 26 px peach tape strip across the top, tilted 2°. Its title is in Caveat, in rust; its rows are a dashed-rule ledger of label and value. Used for "Before you book".

### Trail of Stops (signature)
"Things to do nearby" is a dashed trail line running from "Camp" through circular rust-outlined icon stops, each labelled with its distance, nearest first. The 404 page reuses the dashed trail idea for its links.

## Do's and Don'ts

### Do:
- **Do** let real photos of the land carry each major band, darkened with navy or forest-green overlays so text holds 4.5:1.
- **Do** keep one rust action per view where possible, and make it a pill.
- **Do** use peach and Birch Paper for text on dark grounds, and Deep Rust for links on textured or tinted grounds.
- **Do** use dashed hairlines, taped notes and Caveat sparingly, as the hosts' handmade marks.
- **Do** keep the 3 px Ember Orange focus outline and the skip link on every page.
- **Do** wrap hero and decorative motion in `prefers-reduced-motion` so it switches off.

### Don't:
- **Don't** use stock photography or illustrations in place of the camp's own photos.
- **Don't** put rust text on navy, teal or dark photos; it fails contrast.
- **Don't** use pure black shadows on light grounds, or hard, short drop shadows anywhere.
- **Don't** set body copy, buttons or nav in Caveat.
- **Don't** introduce new accent hues; teal stays a ground and a tint, never a button.
