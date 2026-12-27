---
name: Unofficial Alpine — Vintage Alpine Meadows Lodge Plaque
description: Vintage Alpine Meadows wood-plaque editorial site built directly from Bear's "WELCOME · Where Traditions Begin" Alpine Meadows plaque with real Ski Bear alpenglow photography.
colors:
  lodge-spruce: "#273b30"
  lodge-spruce-deep: "#1b2a22"
  lodge-spruce-darkest: "#131e18"
  lodge-wood-frame: "#3f2f22"
  lodge-parchment: "#f3e8d2"
  lodge-parchment-warm: "#eadbc0"
  lodge-paper-card: "#faf3e4"
  lodge-gold: "#e7c482"
  lodge-gold-bright: "#f4dfae"
  lodge-rust: "#b5492b"
  lodge-rust-hover: "#96381e"
  lodge-index-rust: "#93361b"
  lodge-cinema: "#19241e"
  lodge-cinema-surface: "#23332a"
  ink-primary: "#24201e"
  ink-secondary: "#4a4035"
  ink-on-dark: "#f4ebd8"
  ink-on-dark-muted: "#d8ccb3"
  rule-parchment: "#c9b899"
typography:
  lodge-motto:
    fontFamily: "Uncial Antiqua, Georgia, serif"
    fontSize: "2.65rem"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "0.02em"
  welcome-rail:
    fontFamily: "Cinzel Decorative, Georgia, serif"
    fontSize: "2.95rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0em"
  display:
    fontFamily: "Barlow Condensed, Helvetica Neue, Arial, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.02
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
    letterSpacing: "0.06em"
rounded:
  sm: "3px"
  md: "5px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.lodge-rust}"
    textColor: "#ffffff"
    typography: "{typography.display}"
    rounded: "{rounded.sm}"
    padding: "13px 25px"
  welcome-rail:
    backgroundColor: "{colors.lodge-spruce}"
    textColor: "{colors.lodge-gold}"
    typography: "{typography.welcome-rail}"
    width: "92px"
  editorial-card:
    backgroundColor: "{colors.lodge-paper-card}"
    textColor: "{colors.ink-primary}"
    padding: "23px 24px"
---

# Design System: Unofficial Alpine — Vintage Alpine Meadows Lodge Plaque

<!-- impeccable:design-map -->
Name: Unofficial Alpine — Vintage Alpine Meadows Lodge Plaque
Colors: primary: lodge-spruce #273b30; secondary: lodge-rust #b5492b; accent: lodge-gold #e7c482; neutral: lodge-parchment #f3e8d2; neutral: ink-primary #24201e
Fonts: Uncial Antiqua (lodge-motto); Cinzel Decorative (welcome-rail); Barlow Condensed (display); Work Sans (body); JetBrains Mono (label)
Spacing: xs 6px, sm 8px, md 16px, lg 24px, xl 48px
Radius: sm 3px, md 5px, pill 999px
North Star: "The Vintage Alpine Meadows Lodge Plaque"
Rules:
- The Plaque Material Rule. Every color, border, and type voice is sampled directly from Bear's vintage "WELCOME · Where Traditions Begin" Alpine Meadows wood plaque: deep spruce (#273b30), aged parchment (#f3e8d2), warm gold (#e7c482), timber charcoal (#24201e), and rust (#b5492b).
- The Real Ski Bear & Real Mountain Rule. The hero features the actual Ski Bear in his white KASK helmet with the green Alpine Meadows AM logo, rust jacket, plum-panel pants, red skis, and neon-orange poles over real Alpine Meadows geography only.
Don't:
- Don't include any Palisades Tahoe branding, colors, or copy anywhere on the site.
- Don't add email buttons, submit forms, edit-mode toolbars, or speed-bragging stats.
- Don't add daughter/wife labels to the A · M · O cryptogram or attribute Mark's job-post quote to Ski Bear.
Do:
- Do frame the hero inside the weathered timber wood plaque with the vertical deep-spruce WELCOME rail and "Where Traditions Begin" Uncial sky motto.
- Do self-host all fonts in `assets/fonts/` and tag every shipping raster with provenance.
Map: assets/images/alpine-hero-plate.jpg
Map: assets/images/alpine-meadows-trail-map.jpg
Map: assets/fonts/
Full: .impeccable/design-full.md (read a section when you need its detail)
