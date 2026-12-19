# Unofficial Alpine — Interactive Ski Blog Internship Application

Interactive GitHub Pages application site for the **Unofficial Alpine** Ski Blog Internship, built in the classic **Alpine Meadows** brand identity (Alpine blue, forest evergreen, snow white, and Sierra sun gold — zero Palisades Tahoe branding).

## Quick Start (Local Preview)

```bash
python3 -m http.server 8080
# Open http://localhost:8080
```

## Updating Application Content & Media

All personal answers, telemetry, photos, off-piste video reels, intro video link, and email target live in one file:

- `data/application-data.js`
- `assets/images/` — ski photos & telemetry poster
- `assets/videos/` — drop local MP4/WebM off-piste ski edits here (or use YouTube/Vimeo/Drive URLs in `data/application-data.js`)

## End-to-End Tests

```bash
npm install
mkdir -p logs
npx playwright test --headed 2>&1 | tee logs/live.log
```
