/**
 * Unofficial Alpine — Interactive Internship Application Controller
 * Zero-backend static interactive experience for GitHub Pages.
 */
(function () {
  "use strict";

  const STORAGE_KEY = "ua_application_state_v1";
  const BASE_DATA = window.UA_APPLICATION_DATA;

  if (!BASE_DATA) {
    console.error("UA_APPLICATION_DATA failed to load.");
    return;
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    const fallback = deepClone(BASE_DATA);
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return fallback;
      const parsed = JSON.parse(saved);
      return mergeState(fallback, parsed);
    } catch {
      return fallback;
    }
  }

  function mergeState(base, saved) {
    const merged = deepClone(base);
    if (saved.meta && typeof saved.meta.recipientEmail === "string") {
      merged.meta.recipientEmail = saved.meta.recipientEmail;
    }
    if (saved.aboutYou) {
      ["name", "email", "phone", "schoolCollege", "yearMajor"].forEach((k) => {
        if (typeof saved.aboutYou[k] === "string") merged.aboutYou[k] = saved.aboutYou[k];
      });
    }
    if (saved.skiLife) {
      ["yearsSkiing", "typicalSkiLocation", "alpineFrequency", "loveMost"].forEach((k) => {
        if (typeof saved.skiLife[k] === "string") merged.skiLife[k] = saved.skiLife[k];
      });
    }
    if (saved.creativeSide) {
      if (Array.isArray(saved.creativeSide.interests)) {
        merged.creativeSide.interests = merged.creativeSide.interests.map((item) => {
          const match = saved.creativeSide.interests.find((s) => s.id === item.id);
          if (!match) return item;
          return {
            ...item,
            checked: Boolean(match.checked),
            otherValue: typeof match.otherValue === "string" ? match.otherValue : item.otherValue
          };
        });
      }
      if (typeof saved.creativeSide.experience === "string") {
        merged.creativeSide.experience = saved.creativeSide.experience;
      }
    }
    if (saved.showUs) {
      if (Array.isArray(saved.showUs.offPisteClips)) {
        merged.showUs.offPisteClips = merged.showUs.offPisteClips.map((clip) => {
          const match = saved.showUs.offPisteClips.find((c) => c.id === clip.id);
          if (!match) return clip;
          return {
            ...clip,
            videoUrl: typeof match.videoUrl === "string" ? match.videoUrl : clip.videoUrl
          };
        });
      }
      if (saved.showUs.introVideo && typeof saved.showUs.introVideo.videoUrl === "string") {
        merged.showUs.introVideo.videoUrl = saved.showUs.introVideo.videoUrl;
      }
    }
    if (saved.finalQuestion && Array.isArray(saved.finalQuestion.paragraphs)) {
      merged.finalQuestion.paragraphs = saved.finalQuestion.paragraphs;
    }
    return merged;
  }

  let state = loadState();
  let editMode = false;
  let activeClipIndex = 0;
  let activeAmoInitial = "all";
  // Ephemeral blob URLs for local Mac file previews (not persisted to localStorage)
  const localBlobPreviews = {};

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / privacy mode restrictions
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /**
   * Validate a video URL or local repo video path.
   * Accepts https://, http://, or relative assets/videos/*.mp4|webm|mov|m4v paths.
   */
  function validateVideoLink(raw) {
    const trimmed = String(raw || "").trim();
    if (!trimmed) {
      return { valid: true, normalized: "", kind: "empty" };
    }
    if (/^(javascript|data|vbscript):/i.test(trimmed)) {
      return {
        valid: false,
        error: "Unsupported URL scheme. Paste an https:// link (YouTube, Vimeo, Google Drive) or a local assets/videos/*.mp4 path."
      };
    }
    if (/^(assets\/videos\/|\.?\/?assets\/videos\/)[\w./-]+\.(mp4|webm|mov|m4v)$/i.test(trimmed)) {
      return { valid: true, normalized: trimmed, kind: "local" };
    }
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
        return {
          valid: false,
          error: "Video link must start with https:// (YouTube, Vimeo, Google Drive) or be a local assets/videos/*.mp4 path."
        };
      }
      if (!parsed.hostname || !parsed.hostname.includes(".")) {
        return {
          valid: false,
          error: "Enter a complete video URL (for example, https://youtu.be/your-video-id or https://vimeo.com/123456789)."
        };
      }
      return { valid: true, normalized: parsed.href, kind: detectVideoKind(parsed.href) };
    } catch {
      return {
        valid: false,
        error: "That does not look like a valid video link. Paste a full https:// URL (YouTube, Vimeo, Google Drive) or assets/videos/clip.mp4."
      };
    }
  }

  function detectVideoKind(url) {
    if (/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(url)) return "direct";
    if (getYouTubeId(url)) return "youtube";
    if (getVimeoId(url)) return "vimeo";
    if (/drive\.google\.com/i.test(url)) return "gdrive";
    return "external";
  }

  function getYouTubeId(url) {
    try {
      const u = new URL(url);
      if (u.hostname.includes("youtu.be")) {
        return u.pathname.replace(/^\//, "").split("/")[0] || null;
      }
      if (u.hostname.includes("youtube.com")) {
        if (u.searchParams.get("v")) return u.searchParams.get("v");
        const parts = u.pathname.split("/").filter(Boolean);
        if (parts[0] === "shorts" || parts[0] === "embed") return parts[1] || null;
      }
    } catch {
      return null;
    }
    return null;
  }

  function getVimeoId(url) {
    try {
      const u = new URL(url);
      if (u.hostname.includes("vimeo.com")) {
        const match = u.pathname.match(/\/(\d+)/);
        return match ? match[1] : null;
      }
    } catch {
      return null;
    }
    return null;
  }

  function getPendingItems() {
    const pending = [];
    if (!state.aboutYou.email.trim()) pending.push({ label: "Email", target: "#about-you", field: "aboutYou.email" });
    if (!state.aboutYou.phone.trim()) pending.push({ label: "Phone", target: "#about-you", field: "aboutYou.phone" });
    if (!state.skiLife.yearsSkiing.trim()) pending.push({ label: "Years skiing", target: "#ski-life", field: "skiLife.yearsSkiing" });
    if (!state.skiLife.alpineFrequency.trim()) pending.push({ label: "Alpine Meadows days/season", target: "#ski-life", field: "skiLife.alpineFrequency" });
    const hasAnyOffPiste = state.showUs.offPisteClips.some((c) => c.videoUrl.trim() || localBlobPreviews[c.id]);
    if (!hasAnyOffPiste) pending.push({ label: "Off-piste video edit", target: "#show-us", field: "clip" });
    if (!state.showUs.introVideo.videoUrl.trim()) pending.push({ label: "1–3 min intro video link", target: "#introVideoPanel", field: "intro" });
    return pending;
  }

  function renderReadiness() {
    const el = document.getElementById("readinessStrip");
    const pending = getPendingItems();
    if (pending.length === 0) {
      el.innerHTML =
        '<strong>All 5 sections complete.</strong> Ready to email Mark Fisher or publish to GitHub Pages.';
      return;
    }
    const names = pending.map((p) => p.label).join(" · ");
    el.innerHTML = `
      <span><strong>${pending.length} placeholder${pending.length === 1 ? "" : "s"} left before sending:</strong> ${escapeHtml(names)}</span>
      <button type="button" class="readiness-action" id="jumpFillBtn">Fill in browser now</button>
    `;
    const jumpBtn = document.getElementById("jumpFillBtn");
    if (jumpBtn) {
      jumpBtn.addEventListener("click", () => {
        setEditMode(true);
        const firstTarget = document.querySelector(pending[0].target);
        if (firstTarget) firstTarget.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  function renderHero() {
    document.getElementById("heroLead").textContent = state.intro.lead;
    document.getElementById("heroBody").textContent = state.intro.body;
    renderReadiness();
  }

  function renderAboutYou() {
    const ledger = document.getElementById("aboutYouLedger");
    const fields = [
      { key: "name", label: "Name", placeholder: "Your full name", full: false },
      { key: "email", label: "Email", placeholder: "you@domain.com", full: false },
      { key: "phone", label: "Phone", placeholder: "(530) 555-0199", full: false },
      { key: "schoolCollege", label: "School / College", placeholder: "College or background", full: false },
      { key: "yearMajor", label: "Year / Major", placeholder: "Alumnus / Major", full: true }
    ];

    document.getElementById("portraitName").textContent = state.aboutYou.name;
    document.getElementById("portraitHandles").textContent = state.aboutYou.handles;

    ledger.innerHTML = fields
      .map((f) => {
        const val = (state.aboutYou[f.key] || "").trim();
        let bodyHtml = "";
        if (editMode) {
          bodyHtml = `<input type="text" class="text-input" data-bind="aboutYou.${f.key}" value="${escapeHtml(val)}" placeholder="${escapeHtml(f.placeholder)}" aria-label="${escapeHtml(f.label)}" />`;
        } else if (val) {
          bodyHtml = escapeHtml(val);
        } else {
          bodyHtml = `
            <span class="pending-pill">
              <span>Pending in data/application-data.js</span>
              <button type="button" class="pending-fill-btn" data-quick-edit="aboutYou.${f.key}">Fill now</button>
            </span>
          `;
        }
        return `
          <div class="ledger-row${f.full ? " ledger-full" : ""}">
            <dt>${escapeHtml(f.label)}</dt>
            <dd>${bodyHtml}</dd>
          </div>
        `;
      })
      .join("");
  }

  function renderSkiLife() {
    const ledger = document.getElementById("skiLifeLedger");
    const questions = [
      {
        key: "yearsSkiing",
        prompt: "How long have you been skiing?",
        placeholder: "e.g., 20+ seasons chasing Sierra snow",
        wide: false,
        multiline: false
      },
      {
        key: "alpineFrequency",
        prompt: "How often do you ski at Alpine Meadows / Palisades Tahoe?",
        placeholder: "e.g., 35–45 days a season, strictly Alpine Meadows side",
        wide: false,
        multiline: false
      },
      {
        key: "typicalSkiLocation",
        prompt: "Where do you typically ski?",
        placeholder: "Alpine Meadows lifts and zones",
        wide: true,
        multiline: false
      },
      {
        key: "loveMost",
        prompt: "What do you love most about skiing?",
        placeholder: "Your ski manifesto",
        wide: true,
        multiline: true
      }
    ];

    ledger.innerHTML = questions
      .map((q) => {
        const val = (state.skiLife[q.key] || "").trim();
        let contentHtml = "";
        if (editMode) {
          contentHtml = q.multiline
            ? `<textarea class="text-area" data-bind="skiLife.${q.key}" placeholder="${escapeHtml(q.placeholder)}" aria-label="${escapeHtml(q.prompt)}">${escapeHtml(val)}</textarea>`
            : `<input type="text" class="text-input" data-bind="skiLife.${q.key}" value="${escapeHtml(val)}" placeholder="${escapeHtml(q.placeholder)}" aria-label="${escapeHtml(q.prompt)}" />`;
        } else if (val) {
          contentHtml = escapeHtml(val);
        } else {
          contentHtml = `
            <span class="pending-pill">
              <span>Pending in data/application-data.js</span>
              <button type="button" class="pending-fill-btn" data-quick-edit="skiLife.${q.key}">Fill now</button>
            </span>
          `;
        }
        return `
          <div class="qa-item${q.wide ? " qa-wide" : ""}">
            <dt>${escapeHtml(q.prompt)}</dt>
            <dd>${contentHtml}</dd>
          </div>
        `;
      })
      .join("");

    // Telemetry poster & stats
    const tel = state.skiLife.telemetry;
    document.getElementById("telemetryHeading").textContent = tel.headline;
    document.getElementById("telemetrySummary").textContent = tel.summary;
    document.getElementById("telemetryNote").textContent = tel.note;
    document.getElementById("telemetryStats").innerHTML = tel.stats
      .map(
        (s) => `
          <div class="t-cell">
            <span class="t-value">${escapeHtml(s.value)}</span>
            <span class="t-label">${escapeHtml(s.label)}</span>
          </div>
        `
      )
      .join("");

    const posterTrigger = document.getElementById("telemetryPosterTrigger");
    posterTrigger.setAttribute("data-lightbox", tel.posterImage);
    posterTrigger.setAttribute("data-caption", `${tel.headline} — ${tel.note}`);
    const inspectBtn = document.getElementById("inspectTelemetryBtn");
    inspectBtn.setAttribute("data-lightbox", tel.posterImage);
    inspectBtn.setAttribute("data-caption", `${tel.headline} — ${tel.note}`);

    // Ski gallery
    const galleryEl = document.getElementById("skiGallery");
    galleryEl.innerHTML = state.skiLife.gallery
      .map(
        (item) => `
          <figure class="gallery-figure">
            <button type="button" class="photo-trigger" data-lightbox="${escapeHtml(item.image)}" data-caption="${escapeHtml(item.title)} — ${escapeHtml(item.caption)}">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt)}" loading="lazy" />
            </button>
            <figcaption class="gallery-caption">
              <span class="gallery-location">${escapeHtml(item.location)}</span>
              <strong class="gallery-title">${escapeHtml(item.title)}</strong>
              <p class="gallery-text">${escapeHtml(item.caption)}</p>
            </figcaption>
          </figure>
        `
      )
      .join("");
  }

  function renderCreativeSide() {
    const listEl = document.getElementById("interestChecklist");
    const otherInput = document.getElementById("otherInterestInput");
    const statusEl = document.getElementById("checklistStatus");

    listEl.innerHTML = state.creativeSide.interests
      .map((item) => {
        const checkedAttr = item.checked ? "checked" : "";
        const checkedCls = item.checked ? " is-checked" : "";
        return `
          <label class="check-option${checkedCls}">
            <input type="checkbox" data-interest-id="${escapeHtml(item.id)}" ${checkedAttr} />
            <span>${escapeHtml(item.label)}</span>
          </label>
        `;
      })
      .join("");

    const otherItem = state.creativeSide.interests.find((i) => i.isOther);
    otherInput.value = otherItem ? otherItem.otherValue || "" : "";

    const checkedCount = state.creativeSide.interests.filter((i) => i.checked).length;
    statusEl.textContent = `${checkedCount} of ${state.creativeSide.interests.length} creative areas selected — synced live to your email submission.`;

    const expEl = document.getElementById("creativeExperienceBlock");
    if (editMode) {
      expEl.innerHTML = `<textarea class="text-area" data-bind="creativeSide.experience" aria-label="Creative experience">${escapeHtml(state.creativeSide.experience)}</textarea>`;
    } else {
      expEl.innerHTML = `<p>${escapeHtml(state.creativeSide.experience)}</p>`;
    }

    document.getElementById("creativeHighlights").innerHTML = state.creativeSide.highlights
      .map(
        (h) => `
          <li>
            <span class="proof-metric">${escapeHtml(h.metric)}</span>
            <span class="proof-detail">${escapeHtml(h.detail)}</span>
          </li>
        `
      )
      .join("");
  }

  function buildVideoPlayerMarkup(url, poster, title, description, isBlob) {
    const cleanUrl = String(url || "").trim();
    if (isBlob || /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(cleanUrl)) {
      return `
        <div class="video-viewport">
          <video controls playsinline preload="metadata" poster="${escapeHtml(poster)}">
            <source src="${escapeHtml(cleanUrl)}" />
            Your browser does not support embedded HTML5 video.
          </video>
        </div>
      `;
    }

    const ytId = getYouTubeId(cleanUrl);
    if (ytId) {
      return `
        <div class="video-viewport">
          <iframe
            src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(ytId)}"
            title="${escapeHtml(title)}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
      `;
    }

    const vimeoId = getVimeoId(cleanUrl);
    if (vimeoId) {
      return `
        <div class="video-viewport">
          <iframe
            src="https://player.vimeo.com/video/${encodeURIComponent(vimeoId)}"
            title="${escapeHtml(title)}"
            allow="autoplay; fullscreen; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
      `;
    }

    if (cleanUrl) {
      return `
        <div class="external-link-card">
          <span class="standby-badge is-ready">VIDEO LINK ATTACHED</span>
          <h4>${escapeHtml(title)}</h4>
          <p>${escapeHtml(cleanUrl)}</p>
          <div>
            <a class="btn btn-gold btn-sm" href="${escapeHtml(cleanUrl)}" target="_blank" rel="noopener noreferrer">Open Video in New Tab</a>
          </div>
        </div>
      `;
    }

    return `
      <div class="video-viewport">
        <div class="video-standby">
          <img src="${escapeHtml(poster)}" alt="${escapeHtml(title)} preview frame" />
          <div class="video-standby-overlay">
            <span class="standby-badge">SLOT READY FOR OFF-PISTE EDIT</span>
            <h4 class="standby-title">${escapeHtml(title)}</h4>
            <p class="standby-desc">${escapeHtml(description)}</p>
          </div>
        </div>
      </div>
    `;
  }

  function renderOffPisteReel() {
    document.getElementById("offPisteNote").textContent = state.showUs.requirementNote;

    const clips = state.showUs.offPisteClips;
    const activeClip = clips[activeClipIndex] || clips[0];
    const blobUrl = localBlobPreviews[activeClip.id];
    const effectiveUrl = blobUrl || activeClip.videoUrl;

    // Render clip selector tabs
    const listEl = document.getElementById("offPisteClipList");
    listEl.innerHTML = clips
      .map((clip, idx) => {
        const hasVideo = Boolean(localBlobPreviews[clip.id] || clip.videoUrl.trim());
        const statusLabel = localBlobPreviews[clip.id]
          ? "LOCAL PREVIEW"
          : clip.videoUrl.trim()
            ? "ATTACHED"
            : "AWAITING EDIT";
        return `
          <button
            type="button"
            class="clip-tab"
            role="tab"
            aria-selected="${idx === activeClipIndex ? "true" : "false"}"
            data-clip-index="${idx}"
          >
            <div class="clip-tab-top">
              <span class="clip-tab-title">${escapeHtml(clip.title)}</span>
              <span class="clip-tab-status${hasVideo ? " has-video" : ""}">${statusLabel}</span>
            </div>
            <div class="clip-tab-meta">${escapeHtml(clip.terrain)} · ${escapeHtml(clip.duration)}</div>
          </button>
        `;
      })
      .join("");

    // Render stage
    const stageEl = document.getElementById("offPisteStage");
    const playerHtml = buildVideoPlayerMarkup(
      effectiveUrl,
      activeClip.posterImage,
      activeClip.title,
      activeClip.description,
      Boolean(blobUrl)
    );
    const sourceText = blobUrl
      ? "Playing local Mac file preview"
      : activeClip.videoUrl.trim()
        ? `<a class="stage-source-link" href="${escapeHtml(activeClip.videoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(activeClip.videoUrl)}</a>`
        : "Drop MP4 into assets/videos/ or attach URL on the right";

    stageEl.innerHTML = `
      ${playerHtml}
      <div class="stage-meta-bar">
        <span class="stage-terrain">${escapeHtml(activeClip.terrain)}</span>
        <span>${sourceText}</span>
      </div>
    `;

    // Sync clip input
    const clipUrlInput = document.getElementById("activeClipUrlInput");
    clipUrlInput.value = activeClip.videoUrl || "";
  }

  function renderIntroVideo() {
    document.getElementById("introVideoPrompt").textContent = state.showUs.introVideo.prompt;
    document.getElementById("introVideoHelper").textContent = state.showUs.introVideo.helper;

    const input = document.getElementById("introVideoUrlInput");
    if (document.activeElement !== input) {
      input.value = state.showUs.introVideo.videoUrl || "";
    }

    const previewEl = document.getElementById("introVideoPreview");
    const url = (state.showUs.introVideo.videoUrl || "").trim();
    if (url) {
      previewEl.innerHTML = buildVideoPlayerMarkup(
        url,
        "assets/images/oscar-portrait.jpg",
        "1–3 Minute Intro Video — Oscar Medina (Bear)",
        "Intro video for Mark Fisher and Unofficial Alpine.",
        false
      );
    } else {
      previewEl.innerHTML = `
        <div class="video-viewport">
          <div class="video-standby">
            <img src="assets/images/skiing-steeze.jpg" alt="Intro video placeholder preview frame" />
            <div class="video-standby-overlay">
              <span class="standby-badge">INTRO VIDEO SLOT (1–3 MIN)</span>
              <h4 class="standby-title">Paste YouTube, Vimeo, Drive, or MP4 Link</h4>
              <p class="standby-desc">Once added, your video previews right here and automatically populates the VIDEO LINK line in the email to Mark.</p>
            </div>
          </div>
        </div>
      `;
    }
  }

  function renderAmoSpotlight() {
    const story = state.finalQuestion.logoStory;
    if (!story) return;

    document.getElementById("amoSpotlightHeading").textContent = story.title;
    document.getElementById("amoIntro").textContent = story.intro;

    const stage = document.querySelector(".amo-emblem-stage");
    if (stage) stage.setAttribute("data-active-initial", activeAmoInitial);

    const buttonsEl = document.getElementById("amoButtons");
    buttonsEl.innerHTML = story.initials
      .map((item) => {
        const pressed = activeAmoInitial === item.id;
        return `
          <button type="button" class="amo-btn" data-amo-initial="${escapeHtml(item.id)}" aria-pressed="${pressed ? "true" : "false"}">
            <span class="amo-letter-badge">${escapeHtml(item.letter)}</span>
            <span>${escapeHtml(item.name)} <small>(${escapeHtml(item.role)})</small></span>
          </button>
        `;
      })
      .join("");

    const captionEl = document.getElementById("amoCaption");
    const match = story.initials.find((i) => i.id === activeAmoInitial);
    captionEl.textContent = match
      ? match.note
      : "Select A, M, or O to highlight Adriana (daughter), Marisa (wife), and Oscar inside the Alpine Meadows emblem.";
  }

  function renderFinalQuestion() {
    document.getElementById("finalQuestionPrompt").textContent = state.finalQuestion.question;
    document.getElementById("finalClosingNote").textContent = state.finalQuestion.closingNote;

    const bodyEl = document.getElementById("finalPitchBody");
    if (editMode) {
      bodyEl.innerHTML = `<textarea class="text-area" style="min-height: 220px;" data-bind="finalQuestion.joined" aria-label="Why Unofficial Alpine should pick you">${escapeHtml(state.finalQuestion.paragraphs.join("\n\n"))}</textarea>`;
    } else {
      bodyEl.innerHTML = state.finalQuestion.paragraphs
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");
    }

    renderAmoSpotlight();
  }

  function compilePlainTextApplication() {
    const valOrPending = (v, fallback) => ((v || "").trim() ? v.trim() : `[${fallback}]`);
    const checkedLines = state.creativeSide.interests.map((item) => {
      const box = item.checked ? "[x]" : "[ ]";
      if (item.isOther) {
        return `${box} Other: ${item.otherValue || ""}`;
      }
      return `${box} ${item.label}`;
    });

    const offPisteLines = state.showUs.offPisteClips.map((c, idx) => {
      const link = c.videoUrl.trim() || "[Pending off-piste edit]";
      return `  ${idx + 1}. ${c.title} (${c.terrain}): ${link}`;
    });

    const liveUrl = window.location.protocol.startsWith("http")
      ? window.location.href.split("#")[0]
      : "https://sharepointoscar.github.io/ua-application/";

    return [
      "UNOFFICIAL ALPINE — SKI BLOG INTERNSHIP APPLICATION",
      `Interactive Web Dossier: ${liveUrl}`,
      "============================================================",
      "",
      "1. ABOUT YOU",
      `Name: ${valOrPending(state.aboutYou.name, "Add Name")}`,
      `Email: ${valOrPending(state.aboutYou.email, "Add Email")}`,
      `Phone: ${valOrPending(state.aboutYou.phone, "Add Phone")}`,
      `School / College: ${valOrPending(state.aboutYou.schoolCollege, "Add School / College")}`,
      `Year / Major: ${valOrPending(state.aboutYou.yearMajor, "Add Year / Major")}`,
      `Ski & Background Link: ${state.aboutYou.aboutMeUrl}`,
      "",
      "2. YOUR SKI LIFE",
      `How long have you been skiing? ${valOrPending(state.skiLife.yearsSkiing, "Add Years Skiing")}`,
      `Where do you typically ski? ${state.skiLife.typicalSkiLocation}`,
      `How often do you ski at Alpine Meadows / Palisades Tahoe? ${valOrPending(state.skiLife.alpineFrequency, "Add Days/Season")}`,
      "",
      "What do you love most about skiing?",
      state.skiLife.loveMost,
      "",
      "Alpine Meadows GPS Telemetry Highlights:",
      ...state.skiLife.telemetry.stats.map((s) => `  - ${s.value} (${s.label})`),
      "",
      "3. YOUR CREATIVE SIDE",
      "Areas of interest:",
      ...checkedLines,
      "",
      "Have you written, photographed, filmed, or created content before?",
      state.creativeSide.experience,
      "",
      "4. SHOW US WHAT YOU'VE GOT!",
      `INTRO VIDEO LINK (1-3 min): ${valOrPending(state.showUs.introVideo.videoUrl, "Add Video Link")}`,
      "",
      "Off-Piste Skiing Video Reel (Mark's requirement):",
      ...offPisteLines,
      "",
      "5. THE FINAL QUESTION",
      state.finalQuestion.question,
      "",
      ...state.finalQuestion.paragraphs,
      "",
      "------------------------------------------------------------",
      "Unofficial Alpine — The Unofficial Voice of Alpine Meadows",
      state.meta.blogUrl
    ].join("\n");
  }

  function renderSubmitSection() {
    const compiled = compilePlainTextApplication();
    document.getElementById("compiledEmailPreview").textContent = compiled;

    const recipientInput = document.getElementById("recipientEmailInput");
    if (document.activeElement !== recipientInput) {
      recipientInput.value = state.meta.recipientEmail || "";
    }

    const to = encodeURIComponent((state.meta.recipientEmail || "").trim());
    const subject = encodeURIComponent(state.meta.emailSubject);
    // Keep mailto body under common client URL limits (~1800 chars encoded safety) while preserving full info
    const maxBodyChars = 1750;
    const mailBody =
      compiled.length > maxBodyChars
        ? `${compiled.slice(0, maxBodyChars)}\n\n[Full formatted text continues — use "Copy Formatted Application" on the page if your email client trims long messages.]`
        : compiled;
    const href = `mailto:${to}?subject=${subject}&body=${encodeURIComponent(mailBody)}`;
    document.getElementById("mailtoSubmitBtn").setAttribute("href", href);
  }

  function renderAll() {
    renderHero();
    renderAboutYou();
    renderSkiLife();
    renderCreativeSide();
    renderOffPisteReel();
    renderIntroVideo();
    renderFinalQuestion();
    renderSubmitSection();
  }

  function setEditMode(enabled, focusField) {
    editMode = enabled;
    const toggleBtn = document.getElementById("toggleEditModeBtn");
    const toolbar = document.getElementById("editToolbar");
    toggleBtn.setAttribute("aria-pressed", String(editMode));
    toggleBtn.querySelector("span").textContent = editMode ? "Editing Active" : "Edit Answers";
    toolbar.hidden = !editMode;
    renderAll();

    if (editMode && focusField) {
      const targetInput = document.querySelector(`[data-bind="${focusField}"]`);
      if (targetInput) {
        targetInput.focus();
        targetInput.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }

  // Lightbox Controller
  let lastFocusedBeforeLightbox = null;
  function openLightbox(src, caption) {
    const lightbox = document.getElementById("photoLightbox");
    const img = document.getElementById("lightboxImage");
    const cap = document.getElementById("lightboxCaption");
    lastFocusedBeforeLightbox = document.activeElement;
    img.src = src;
    img.alt = caption || "Alpine Meadows ski photograph";
    cap.textContent = caption || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lightboxCloseBtn").focus();
  }

  function closeLightbox() {
    const lightbox = document.getElementById("photoLightbox");
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === "function") {
      lastFocusedBeforeLightbox.focus();
    }
  }

  function showSubmitFeedback(msg) {
    const el = document.getElementById("submitFeedback");
    el.textContent = msg;
    el.hidden = false;
  }

  async function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  }

  function bindEvents() {
    // Mobile menu
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mobileNav = document.getElementById("mobileNav");
    mobileBtn.addEventListener("click", () => {
      const expanded = mobileBtn.getAttribute("aria-expanded") === "true";
      mobileBtn.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });
    mobileNav.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        mobileNav.hidden = true;
        mobileBtn.setAttribute("aria-expanded", "false");
      }
    });

    // Edit Mode toggles
    document.getElementById("toggleEditModeBtn").addEventListener("click", () => {
      setEditMode(!editMode);
    });
    document.getElementById("doneEditBtn").addEventListener("click", () => {
      setEditMode(false);
    });
    document.getElementById("resetEditsBtn").addEventListener("click", () => {
      window.localStorage.removeItem(STORAGE_KEY);
      state = deepClone(BASE_DATA);
      renderAll();
      showSubmitFeedback("Reset all answers to data/application-data.js defaults.");
    });
    document.getElementById("copyConfigBtn").addEventListener("click", async () => {
      const jsText = `window.UA_APPLICATION_DATA = ${JSON.stringify(state, null, 2)};\n`;
      try {
        await copyText(jsText);
        showSubmitFeedback("Copied updated window.UA_APPLICATION_DATA to clipboard — paste into data/application-data.js.");
      } catch {
        showSubmitFeedback("Clipboard blocked by browser — copy directly from data/application-data.js.");
      }
    });

    // Global delegated clicks (lightbox, quick-edit buttons, clip tabs)
    document.addEventListener("click", (e) => {
      const lightboxBtn = e.target.closest("[data-lightbox]");
      if (lightboxBtn) {
        openLightbox(
          lightboxBtn.getAttribute("data-lightbox"),
          lightboxBtn.getAttribute("data-caption")
        );
        return;
      }

      if (e.target.closest("[data-close-lightbox]") || e.target.closest("#lightboxCloseBtn")) {
        closeLightbox();
        return;
      }

      const quickEdit = e.target.closest("[data-quick-edit]");
      if (quickEdit) {
        setEditMode(true, quickEdit.getAttribute("data-quick-edit"));
        return;
      }

      const clipTab = e.target.closest("[data-clip-index]");
      if (clipTab) {
        activeClipIndex = Number(clipTab.getAttribute("data-clip-index")) || 0;
        document.getElementById("clipUrlError").hidden = true;
        renderOffPisteReel();
        return;
      }

      const amoBtn = e.target.closest("[data-amo-initial]");
      if (amoBtn) {
        const clicked = amoBtn.getAttribute("data-amo-initial");
        activeAmoInitial = activeAmoInitial === clicked ? "all" : clicked;
        renderAmoSpotlight();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });

    // Live inline editing bindings
    document.addEventListener("input", (e) => {
      const bindPath = e.target.getAttribute("data-bind");
      if (!bindPath) return;
      const val = e.target.value;
      if (bindPath === "finalQuestion.joined") {
        state.finalQuestion.paragraphs = val
          .split(/\n{2,}/)
          .map((p) => p.trim())
          .filter(Boolean);
      } else {
        const [section, field] = bindPath.split(".");
        if (state[section] && Object.prototype.hasOwnProperty.call(state[section], field)) {
          state[section][field] = val;
        }
      }
      saveState();
      renderReadiness();
      renderSubmitSection();
    });

    // Section 3 checkboxes + Other text input
    document.getElementById("interestChecklist").addEventListener("change", (e) => {
      const id = e.target.getAttribute("data-interest-id");
      if (!id) return;
      const item = state.creativeSide.interests.find((i) => i.id === id);
      if (item) {
        item.checked = e.target.checked;
        saveState();
        renderCreativeSide();
        renderSubmitSection();
      }
    });

    document.getElementById("otherInterestInput").addEventListener("input", (e) => {
      const otherItem = state.creativeSide.interests.find((i) => i.isOther);
      if (otherItem) {
        otherItem.otherValue = e.target.value;
        if (e.target.value.trim() && !otherItem.checked) {
          otherItem.checked = true;
          renderCreativeSide();
        }
        saveState();
        renderSubmitSection();
      }
    });

    // Section 4A: Off-piste clip URL attach + local Mac video file preview
    document.getElementById("applyClipUrlBtn").addEventListener("click", () => {
      const input = document.getElementById("activeClipUrlInput");
      const errEl = document.getElementById("clipUrlError");
      const result = validateVideoLink(input.value);
      if (!result.valid) {
        errEl.textContent = result.error;
        errEl.hidden = false;
        input.focus();
        return;
      }
      errEl.hidden = true;
      const clip = state.showUs.offPisteClips[activeClipIndex];
      delete localBlobPreviews[clip.id];
      clip.videoUrl = result.normalized;
      saveState();
      renderOffPisteReel();
      renderReadiness();
      renderSubmitSection();
    });

    document.getElementById("localVideoFileInput").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const clip = state.showUs.offPisteClips[activeClipIndex];
      if (localBlobPreviews[clip.id]) {
        URL.revokeObjectURL(localBlobPreviews[clip.id]);
      }
      localBlobPreviews[clip.id] = URL.createObjectURL(file);
      document.getElementById("clipUrlError").hidden = true;
      renderOffPisteReel();
      renderReadiness();
    });

    // Section 4B: 1–3 minute Intro Video URL validation & update
    document.getElementById("introVideoForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("introVideoUrlInput");
      const errEl = document.getElementById("introVideoError");
      const okEl = document.getElementById("introVideoSuccess");
      const result = validateVideoLink(input.value);

      if (!result.valid) {
        okEl.hidden = true;
        errEl.textContent = result.error;
        errEl.hidden = false;
        input.focus();
        return;
      }

      errEl.hidden = true;
      state.showUs.introVideo.videoUrl = result.normalized;
      saveState();
      renderIntroVideo();
      renderReadiness();
      renderSubmitSection();

      okEl.textContent = result.normalized
        ? "Intro video link saved and added to your email dispatch."
        : "Intro video link cleared.";
      okEl.hidden = false;
    });

    // Submit section: Recipient email, Copy, Print, Toggle preview
    document.getElementById("saveRecipientBtn").addEventListener("click", () => {
      const input = document.getElementById("recipientEmailInput");
      const errEl = document.getElementById("recipientEmailError");
      const val = input.value.trim();
      if (val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        errEl.textContent = "Enter a valid email address (for example, mark@unofficialalpine.com) or leave blank.";
        errEl.hidden = false;
        input.focus();
        return;
      }
      errEl.hidden = true;
      state.meta.recipientEmail = val;
      saveState();
      renderSubmitSection();
      showSubmitFeedback(
        val
          ? `Saved recipient email (${val}) for your mailto: dispatch.`
          : "Cleared recipient email — mailto: will open with the subject and body pre-filled."
      );
    });

    document.getElementById("copyApplicationBtn").addEventListener("click", async () => {
      const text = compilePlainTextApplication();
      try {
        await copyText(text);
        showSubmitFeedback("Formatted 5-section application copied to your clipboard.");
      } catch {
        showSubmitFeedback("Browser blocked automatic clipboard access — select and copy from the Compiled Plain-Text box.");
      }
    });

    document.getElementById("printPdfBtn").addEventListener("click", () => {
      window.print();
    });

    document.getElementById("togglePreviewBtn").addEventListener("click", (e) => {
      const pre = document.getElementById("compiledEmailPreview");
      const isHidden = pre.hidden;
      pre.hidden = !isHidden;
      e.target.setAttribute("aria-expanded", String(isHidden));
      e.target.textContent = isHidden ? "Hide Preview" : "Show Preview";
    });
  }

  renderAll();
  bindEvents();
})();
