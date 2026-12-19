# Design System — Unofficial Alpine Internship Application (`ua-application`)

## Visual World
**Classic 1970s Alpine Meadows Trail-Map & Lift-Pass Editorial** — inspired by Alpine Meadows' iconic 1970s geometric mountain mark, sunlit Sierra bluebird skies, evergreen timberlines, and vintage gold lift badges. Strictly zero Palisades Tahoe branding.

## Color Tokens (`css/styles.css`)

| Role | Token | Hex | Usage |
|---|---|---|---|
| Primary Field | `--alpine-cobalt` | `#144b82` | Hero band, primary controls, section rules, active clip tab |
| Deep Cobalt | `--alpine-cobalt-deep` | `#0c3158` | Sticky header, video meta bar, hover states |
| Deep Navy Ink | `--alpine-navy` | `#0a2038` | Primary headings, body text, telemetry showcase, footer |
| Secondary Ink | `--ink-secondary` | `#2e4863` | Supporting copy, metadata captions |
| Alpine Ice | `--alpine-ice` | `#d6e7f8` | Secondary copy on cobalt/navy surfaces (≥7:1 contrast) |
| Snowfield Ground | `--snow-ground` | `#f5f8fc` | Alternating editorial section ground |
| Powder White | `--powder-white` | `#ffffff` | Primary surface cards, ledger rows, inputs |
| Sierra Evergreen | `--evergreen` | `#1d5b3a` | Section 5 pitch band, checked creative states, attached video status |
| Deep Evergreen | `--evergreen-deep` | `#134129` | Edit toolbar, ethos callout |
| Alpine Sun Gold | `--sun-gold` | `#f2be35` | Primary CTA buttons (with `--alpine-navy` ink), lift-pass labels, crests |
| Signal Rust | `--signal-rust` | `#c64720` | Standby video badge, inline validation alerts |

## Typography (Self-Hosted in `assets/fonts/`)
- **Display (`--font-display`)**: `Barlow Condensed` (400, 700) — trail-sign & ski-poster headlines (`clamp(2.15rem, 4vw, 3.1rem)` sections, `clamp(3rem, 6vw, 4.75rem)` hero).
- **Body (`--font-body`)**: `Work Sans` (variable 100–900) — 16px base, 1.6 line-height, 62–72ch editorial measure.
- **Telemetry / Data (`--font-mono`)**: `JetBrains Mono` (variable 100–800) with `tabular-nums` — reserved strictly for GPS speeds, elevation, durations, and compiled plain-text email preview.

## Component Grammar
- **Custom Geometric Alpine Meadows SVG Mark**: Crisp geometric A/M mountain peaks with Sierra sun disc in `#0D355E`, `#FFFFFF`, `#144B82`, `#1D5B3A`, and `#E5A617`.
- **Ruled Ledgers**: Two-column hairline-ruled `dl` ledgers (`field-ledger`, `qa-ledger`) instead of generic icon cards.
- **Telemetry Band**: High-contrast `#0a2038` showcase pairing tabular-nums GPS cells with Bear's click-to-zoom `fastest-laps.jpg` poster.
- **Off-Piste Video Reel & Intro Validator**: 16:9 stage supporting local MP4/WebM files (`assets/videos/` or local browser file preview), YouTube, Vimeo, and Google Drive links with strict URL scheme validation.
- **Print / PDF Stylesheet**: Dedicated `@media print` layout stripping interactive navigation, edit toolbars, and form chrome for clean PDF archiving.
