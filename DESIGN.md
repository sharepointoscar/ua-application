---
name: Unofficial Alpine — Ski Bear Internship Application
description: Vintage Alpine Meadows editorial site modeled on Moment Skis hanging-badge architecture and classic Sierra ski-poster warmth.
colors:
  alpine-olive: "#566c12"
  alpine-olive-dark: "#41530c"
  timberline-pine: "#1c2612"
  timberline-deep: "#131a0c"
  notch-slate: "#273428"
  ski-jacket-rust: "#c94a22"
  ski-jacket-rust-hover: "#ad3c18"
  section-index-rust: "#a43513"
  tahoe-sky: "#1a659e"
  nav-snow-gray: "#eceee8"
  snow-paper: "#f8f8f3"
  warm-parchment: "#f1eee4"
  powder-white: "#ffffff"
  cinema-slate: "#18211b"
  cinema-surface: "#222e26"
  ink-primary: "#1a2214"
  ink-secondary: "#435036"
  ink-on-dark: "#f4f6ef"
  ink-on-dark-muted: "#d2dcc6"
  rule-light: "#d7dccd"
typography:
  display:
    fontFamily: "Barlow Condensed, Helvetica Neue, Arial, sans-serif"
    fontSize: "4.8rem"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "0.025em"
  headline:
    fontFamily: "Barlow Condensed, Helvetica Neue, Arial, sans-serif"
    fontSize: "3.1rem"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "0.025em"
  title:
    fontFamily: "Barlow Condensed, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0.03em"
  body:
    fontFamily: "Work Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  sm: "3px"
  md: "6px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.ski-jacket-rust}"
    textColor: "{colors.powder-white}"
    typography: "{typography.title}"
    rounded: "{rounded.sm}"
    padding: "13px 28px"
  button-primary-hover:
    backgroundColor: "{colors.ski-jacket-rust-hover}"
  hanging-badge:
    backgroundColor: "{colors.alpine-olive}"
    textColor: "{colors.powder-white}"
    rounded: "{rounded.sm}"
    padding: "14px 12px 15px"
    width: "146px"
  editorial-card:
    backgroundColor: "{colors.powder-white}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "23px 24px"
---

# Design System: Unofficial Alpine — Ski Bear Internship Application

## Overview

**Creative North Star: "The Vintage Sierra Field Dispatch"**

This design system fuses classic independent Tahoe ski-brand web craft (anchored by Moment Skis' hanging top-left flag badge, pale snow-gray navigation bar, centered dark notch tab, full-bleed Kodachrome mountain hero, and edge-to-edge 5-tile visual proof strip) with mid-century hand-painted Alpine Meadows poster artistry. Every surface celebrates real Alpine Meadows terrain, photography, and storytelling without corporate resort polish, job-portal form chrome, or speed-bragging telemetry.

The website itself is the living application. Daylight reading spreads alternate cleanly between snow-paper and warm parchment grounds, giving full-bleed mountain photography and the interactive hand-painted Alpine Meadows trail map room to breathe, before shifting into a dark cinema slate for embedded off-piste skiing video reels and closing in deep timberline pine.

**Key Characteristics:**
- Hanging official Alpine Meadows olive-pine (`#566c12`) circular **AM** flag badge overlapping the hero edge.
- Real Alpine Meadows geography only (Ward Peak 8,637 FT, Scott Peak 8,289 FT, Summit Six, Alpine Bowl, Roundhouse, Scott Chair, Lakeview, Sherwood Bowl, Base Lodge 6,835 FT).
- Zero Palisades Tahoe branding, zero email/submit buttons, zero speed bragging.
- Self-hosted condensed poster display type paired with humanist editorial prose and crisp tabular monospace elevation markers.

## Colors

A committed mountain daylight palette anchored by the official Alpine Meadows olive-pine emblem, accented sparingly by burnt ski-jacket rust and grounded by crisp snow-paper and timberline pine.

### Primary
- **Alpine Meadows Olive** (`#566c12`): Official brand green sampled directly from the circular brushstroke AM emblem. Owns the hanging top-left flag badge, section rule underlines, active video clip tabs, checkmarks, and proof-strip heritage tile.
- **Alpine Olive Dark** (`#41530c`): Hover state for the hanging flag badge and high-contrast olive link ink on light paper grounds.

### Secondary
- **Ski-Jacket Rust** (`#c94a22`): Pulled from Ski Bear's real chute jacket and red skis. Reserved strictly for the primary hero CTA (`Watch Off-Piste Reel`), active interactive trail-map pins, and the off-piste requirement badge.
- **Section Index Rust** (`#a43513`): Deepened rust ink used for section indices (`01`–`05`) on snow-paper and warm-parchment grounds to guarantee WCAG AA contrast above 5.4:1.
- **Tahoe Cerulean Sky** (`#1a659e`): Backing ground for the Kodachrome hero and vintage hand-painted Alpine Meadows trail map.

### Neutral
- **Nav Snow Gray** (`#eceee8`): Top sticky navigation bar ground.
- **Snow Paper** (`#f8f8f3`): Primary daylight reading ground (Sections 01 and 03).
- **Warm Parchment** (`#f1eee4`): Alternating editorial ground for Section 02 (Your Ski Life & Interactive Alpine Map).
- **Powder White** (`#ffffff`): Clean editorial containers, portrait mat frame, and proof-strip gutter.
- **Cinema Slate** (`#18211b`) & **Cinema Surface** (`#222e26`): Section 04 embedded video screening bay.
- **Timberline Pine** (`#1c2612`) & **Timberline Deep** (`#131a0c`): Section 05 finale band, map note readout bar, A·M·O detail panel, and colophon footer.
- **Primary Ink** (`#1a2214`) & **Secondary Ink** (`#435036`): High-contrast dark pine text on light spreads; **Light Ink** (`#f4f6ef`) & **Muted Sage** (`#d2dcc6`) on dark bands.

### Named Rules
**The Real Mountain Palette Rule.** Saturated color enters through Bear's real Alpine Meadows photography, the hand-painted trail map, the hanging AM olive flag, and burnt-rust actions — never through wall-to-wall tinted form banners or corporate gradients.

## Typography

**Display Font:** `Barlow Condensed` (self-hosted WOFF2, weights 400 and 700)
**Body Font:** `Work Sans` (self-hosted variable WOFF2, weights 100–900)
**Label/Mono Font:** `JetBrains Mono` (self-hosted variable WOFF2, weights 100–800)

**Character:** Classic condensed mountain-poster authority paired with warm, fast-scanning editorial prose and strict tabular monospace reserved solely for elevations, section numbers, and media durations.

### Hierarchy
- **Display** (700, `clamp(2.85rem, 6.1vw, 4.8rem)`, line-height 0.98): Hero title (`Oscar Medina (“Ski Bear”)`) in uppercase condensed lettering.
- **Headline** (700, `clamp(2.15rem, 3.9vw, 3.1rem)`, line-height 1.02): Numbered section headers (`01 About You` through `05 The Final Question`).
- **Title** (700, `1.32rem–1.75rem`, line-height 1.15): Map title, video reel headers, photo captions, and A·M·O card title.
- **Body** (400–600, `1rem–1.12rem`, line-height 1.65, 64–74ch measure): All editorial answers and mountain notes.
- **Label** (700, `0.75rem–0.82rem`, uppercase tracked): Navigation links, elevation datums, and video metadata (strictly >= 12px functional floor).

### Named Rules
**The Zero-Eyebrow Rule.** Headings carry their own weight without micro-tracked eyebrow labels stacked above them. Location tags and metadata sit cleanly beneath titles.

## Layout

- **Sticky Header & Hanging Badge:** 62px pale snow-gray bar (`1320px` max width) anchored on the left by the `146px` overlapping olive-pine AM flag badge and flanked below by the centered dark notch tab (`★ Unofficial Alpine Internship ★`).
- **Full-Bleed Hero & 5-Tile Proof Strip:** Edge-to-edge widescreen hero (`min-height: clamp(500px, 68vh, 640px)`) locked directly into a 5-column edge-to-edge photographic/editorial tile strip (`8px` white gutters).
- **Editorial Reading Sections:** `1160px` centered container with generous vertical rhythm (`clamp(3.6rem, 6.5vw, 5.4rem)`).
- **Responsive Breakpoints:** Tablet stack at `1080px` (3-column proof strip, single-column grids); mobile layout at `780px` (compact `108px` hanging badge, right-aligned notch tab with zero badge collision, mobile section drawer, numbered `1`–`5` circular map pins paired with a tappable 5-button zone legend, and stacked unclipped 16:9 video posters).

## Elevation & Depth

Surfaces remain flat and editorial by default, relying on paper-to-parchment tonal shifts and crisp `1px` rules (`#d7dccd`). Soft directional shadows appear only on physical overlapping layers: the hanging AM flag badge, framed photo mats, interactive map pins, and the full-size photo lightbox.

### Shadow Vocabulary
- **Hanging Badge** (`box-shadow: 0 12px 26px rgba(14, 24, 10, 0.32)`): Lifts the official AM olive flag naturally above the hero photograph.
- **Framed Mat Card** (`box-shadow: 0 10px 28px rgba(24, 34, 16, 0.08)`): Subtle ambient lift on portrait, interests ledger, and map container.
- **Interactive Map Pin** (`box-shadow: 0 4px 14px rgba(18, 28, 14, 0.36)`): Keeps lift/peak markers crisp against bright snow artwork.

## Shapes

Crisp vintage print geometry throughout: `3px` subtle corners (`--radius-sm`) on buttons, cards, and badges; `6px` (`--radius-md`) on major media containers; true circles (`50%`) on the official AM emblem and numbered mobile map pins; pill capsules (`999px`) on desktop map pin tags. No thick one-sided accent stripes on rounded cards.

## Components

### Hanging Alpine Meadows Flag Badge
Signature Moment Skis–inspired olive-pine vertical flag (`#566c12`) descending cleanly past the top nav bar onto the hero edge, carrying the official circular AM emblem in a white ring, `ALPINE MEADOWS`, and `EST. 1961`.

### Buttons
- **Primary Rust CTA (`Watch Off-Piste Reel`):** `#c94a22` fill, `#ffffff` condensed uppercase label, `3px` radius, `13px 28px` padding, shifting to `#ad3c18` and `-2px` lift on hover.
- **Editorial Outlined Links:** `#ffffff` fill, `1px solid #566c12` border, `#41530c` label flipping to solid `#566c12` with white ink on hover.

### Interactive Alpine Meadows Trail Map
16:9 hand-painted Alpine Meadows artwork (`assets/images/alpine-meadows-trail-map.jpg`) with five coordinate-positioned zone buttons (`Ward Peak`, `Alpine Bowl & Roundhouse`, `Scott Peak`, `Sherwood & Lakeview`, `Alpine Base Lodge`) updating a timberline-pine field readout panel directly beneath the map. Below `780px`, pins collapse cleanly to numbered circles (`1`–`5`) synchronized with a wrapping zone button bar.

### Embedded Video Screening Bay
Dark cinema-slate container hosting a 3-clip off-piste skiing reel switcher and a dedicated 1–3 minute intro video player, supporting native HTML5 `<video>` files in `assets/videos/` as well as YouTube, Vimeo, and Google Drive embeds.

### Navigation
Sticky pale snow-gray bar with diamond-separated uppercase chapter links (`01 About` through `05 Why Ski Bear`), active olive highlight tracked via `IntersectionObserver`, and a dark timberline slide-down drawer below `780px`.

## Do's and Don'ts

### Do:
- **Do** use only real Alpine Meadows geography, lifts, and the official `#566c12` circular brushstroke AM emblem.
- **Do** refer to Oscar Medina as **"Ski Bear"** and keep the **A · M · O** family initials story brief, warm, and unbroken on one line.
- **Do** keep all shipping fonts self-hosted in `assets/fonts/` and all shipping rasters tagged with provenance.

### Don't:
- **Don't** include any Palisades Tahoe branding, colors, or copy anywhere on the site.
- **Don't** add email buttons, submit forms, edit-mode toolbars, or job-portal input chrome — the website itself is the application.
- **Don't** highlight skiing speed stats or racing telemetry (Mark Fisher does not care for speed).
- **Don't** stack uppercase eyebrow kickers above section or card headings, or let text drop below `12px` (`0.75rem`).
