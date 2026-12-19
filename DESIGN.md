# Design System — Unofficial Alpine Internship Application (`ua-application`)

## Visual World
**Authentic Alpine Meadows Olive-Pine Mountain Editorial** — built directly around Bear's supplied official **Alpine Meadows** logo (`#566C12` organic brushstroke AM circle + "Alpine Meadows™" wordmark), paired with deep Sierra pine, snowfield white, and warm alpine sun gold. Strictly zero Palisades Tahoe branding.

## Brand Assets (`assets/images/`)
- `assets/images/alpine-meadows-logo.png` — Official full Alpine Meadows logo (288×288) framed in a crisp snow-white medallion in the hero crest.
- `assets/images/alpine-meadows-mark.png` — Circular brushstroke **AM** emblem (140×140) used in the sticky header badge, favicon, Section 5 ethos callout, and footer.

## Color Tokens (`css/styles.css`)

| Role | Token | Hex | Usage |
|---|---|---|---|
| Official Logo Green | `--alpine-olive` | `#566c12` | Exact Alpine Meadows brand olive-pine green |
| Primary Pine Field | `--alpine-cobalt` | `#465a0e` | Hero band, primary controls, section rules, active clip tab |
| Deep Pine Header | `--alpine-cobalt-deep` | `#2c3a07` | Sticky header, video meta bar, hover states |
| Dark Forest Ink | `--alpine-navy` | `#192306` | Primary headings, body text, telemetry showcase, footer |
| Secondary Pine Ink | `--ink-secondary` | `#3e4e20` | Supporting copy, metadata captions |
| Alpine Sage Light | `--alpine-ice` | `#e3ecd0` | Secondary copy on dark pine surfaces (≥10:1 contrast) |
| Snowfield Ground | `--snow-ground` | `#f6f8f1` | Alternating editorial section ground |
| Powder White | `--powder-white` | `#ffffff` | Primary surface cards, ledger rows, inputs, logo medallions |
| Pitch Pine Band | `--evergreen` | `#384a0b` | Section 5 pitch band, checked creative states, attached video status |
| Deep Timberline | `--evergreen-deep` | `#263306` | Edit toolbar, ethos callout |
| Alpine Sun Gold | `--sun-gold` | `#f2c94c` | Primary CTA buttons (with `--alpine-navy` ink), lift-pass labels, rings |
| Signal Rust | `--signal-rust` | `#c64720` | Standby video badge, inline validation alerts |

## Typography (Self-Hosted in `assets/fonts/`)
- **Display (`--font-display`)**: `Barlow Condensed` (400, 700) — trail-sign & ski-poster headlines (`clamp(2.15rem, 4vw, 3.1rem)` sections, `clamp(3rem, 6vw, 4.75rem)` hero).
- **Body (`--font-body`)**: `Work Sans` (variable 100–900) — 16px base, 1.6 line-height, 62–72ch editorial measure.
- **Telemetry / Data (`--font-mono`)**: `JetBrains Mono` (variable 100–800) with `tabular-nums` — reserved strictly for GPS speeds, elevation, durations, and compiled plain-text email preview.
