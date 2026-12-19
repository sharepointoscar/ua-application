# Features — Unofficial Alpine Internship Application (`ua-application`)

Authoritative capability inventory for `sharepointoscar/ua-application`. Every tracked GitHub issue maps to a capability defined here.

## F1 · Interactive Unofficial Alpine Internship Application (`#1`)

- **Official Alpine Meadows Brand Identity**: Authentic Alpine Meadows olive-pine palette (`#566C12` sampled directly from the official Alpine Meadows logo, deep pine `#465A0E` / `#2C3A07`, snowfield white `#F6F8F1`, and Sierra sun gold `#F2C94C`) anchored by the official Alpine Meadows logo (`assets/images/alpine-meadows-logo.png`) and circular AM emblem (`assets/images/alpine-meadows-mark.png`). Zero Palisades Tahoe branding anywhere in copy, marks, or tokens.
- **Single-Source Application Data (`data/application-data.js`)**: All applicant metadata, 5-section answers, GPS telemetry, photo gallery entries, off-piste video reel clips, intro video link, and Mark Fisher's target email live in one editable JS config file with clearly flagged placeholders where Bear will drop final details.
- **Complete 5-Section Interactive Application**:
  1. **About You**: Applicant dossier (name, handles, contact details, background/college/major, portrait) with inline quick-edit mode so Bear can update placeholder values right in the browser or in `data/application-data.js`.
  2. **Your Ski Life**: Years skiing, typical terrain/lifts at Alpine Meadows, visit frequency, personal ski manifesto, and interactive **Fastest Laps** GPS telemetry proof (`64.7 mph`, `2:01` Summit-to-Base, `28.8 s` quarter mile).
  3. **Your Creative Side**: Interactive interest checklist matching Mark's exact 7 checkboxes (including customizable `Other` field) that live-updates the compiled submission summary, paired with Bear's creative portfolio & ski photography lightbox.
  4. **Show Us What You've Got!**: Dedicated **Off-Piste Skiing Video Reel** (Mark's requirement — supporting local MP4/WebM edits in `assets/videos/` and external links) plus the **1–3 Minute Intro Video** player/link validator (YouTube, Vimeo, Google Drive, or local MP4 with live URL validation and clear inline error state).
  5. **The Final Question**: Why Unofficial Alpine should pick Bear as an intern — editorial pitch highlighting mountain loyalty, storytelling, humor, and reliability.
- **Zero-Backend Submission & Export (GitHub Pages Native)**:
  - **Email Mark Fisher (`mailto:`)**: Compiles all 5 sections, checked creative areas, off-piste reel links, and intro video URL into a cleanly formatted email body.
  - **Copy Formatted Application**: Copies the complete plain-text application to clipboard with instant visual confirmation.
  - **Export / Print PDF**: Clean print stylesheet that strips interactive chrome and formats the full application for PDF archiving.
- **Headed Playwright E2E Verification (`tests/feature-1-ua-application.spec.ts`)**: Automated browser verification covering brand integrity, all 5 interactive sections, photo lightbox, off-piste video switching, intro video URL validation (positive + negative), and zero-backend submission/copy flows.
