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

<!-- impeccable:design-map -->
Name: Unofficial Alpine — Ski Bear Internship Application
Colors: primary: alpine-olive #566c12; secondary: ski-jacket-rust #c94a22; tertiary: tahoe-sky #1a659e; neutral: snow-paper #f8f8f3; neutral: timberline-pine #1c2612
Fonts: Barlow Condensed (display, headline, title); Work Sans (body); JetBrains Mono (label)
Spacing: xs 6px, sm 8px, md 16px, lg 24px, xl 48px
Radius: sm 3px, md 6px, pill 999px
North Star: "The Vintage Sierra Field Dispatch"
Rules:
- The Real Mountain Palette Rule. Saturated color enters through Bear's real Alpine Meadows photography, the hand-painted trail map, the hanging AM olive flag, and burnt-rust actions — never through wall-to-wall tinted form banners or corporate gradients.
- The Zero-Eyebrow Rule. Headings carry their own weight without micro-tracked eyebrow labels stacked above them.
Elevation:
- Hanging Badge: 0 12px 26px rgba(14, 24, 10, 0.32)
- Framed Mat Card: 0 10px 28px rgba(24, 34, 16, 0.08)
- Interactive Map Pin: 0 4px 14px rgba(18, 28, 14, 0.36)
Don't:
- Don't include any Palisades Tahoe branding, colors, or copy anywhere on the site.
- Don't add email buttons, submit forms, edit-mode toolbars, or job-portal input chrome — the website itself is the application.
- Don't highlight skiing speed stats or racing telemetry (Mark Fisher does not care for speed).
- Don't stack uppercase eyebrow kickers above section or card headings, or let text drop below `12px` (`0.75rem`).
Do:
- Do use only real Alpine Meadows geography, lifts, and the official `#566c12` circular brushstroke AM emblem.
- Do refer to Oscar Medina as "Ski Bear" and keep the A · M · O family initials story brief, warm, and unbroken on one line.
- Do keep all shipping fonts self-hosted in `assets/fonts/` and all shipping rasters tagged with provenance.
Map: assets/images/alpine-meadows-trail-map.jpg
Map: assets/videos/
Map: assets/fonts/
Full: .impeccable/design-full.md (read a section when you need its detail)
