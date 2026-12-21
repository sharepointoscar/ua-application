(function () {
  "use strict";

  const DATA = window.UA_APPLICATION_DATA;
  if (!DATA) return;

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function parseVideoEmbed(rawUrl) {
    const url = (rawUrl || "").trim();
    if (!url) return null;

    if (/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(url) || url.startsWith("assets/")) {
      return { type: "video", src: url };
    }

    const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{6,})/);
    if (ytMatch) {
      return { type: "iframe", src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0` };
    }

    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch) {
      return { type: "iframe", src: `https://player.vimeo.com/video/${vimeoMatch[1]}` };
    }

    const driveMatch = url.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/);
    if (driveMatch) {
      return { type: "iframe", src: `https://drive.google.com/file/d/${driveMatch[1]}/preview` };
    }

    return null;
  }

  function renderHeroAndIntro() {
    if ($("heroMotto")) $("heroMotto").textContent = DATA.hero.motto;
    if ($("heroLocation")) $("heroLocation").textContent = DATA.hero.locationLine;
    $("hero-title").innerHTML = `${escapeHtml(DATA.hero.titlePrimary)} <span class="hero-title-break">${escapeHtml(DATA.hero.titleSecondary)}</span>`;
    $("heroPrimaryCta").textContent = DATA.hero.ctaLabel;
    $("heroPrimaryCta").setAttribute("href", DATA.hero.ctaHref);
    $("heroBackdropImg").src = DATA.hero.backdropImage;
    $("heroBackdropImg").alt = DATA.hero.backdropAlt;

    if (DATA.hero.photoCredit) {
      if ($("heroCreditKicker")) $("heroCreditKicker").textContent = DATA.hero.photoCredit.kicker;
      if ($("heroCreditName")) $("heroCreditName").textContent = DATA.hero.photoCredit.credit;
      if ($("heroCreditNote")) $("heroCreditNote").textContent = DATA.hero.photoCredit.note;
    }
  }

  function renderAboutSection() {
    const a = DATA.aboutMe;
    $("aboutSubtitle").textContent = a.sectionSubtitle;
    $("aboutPortrait").src = a.portrait;
    $("aboutPortrait").alt = a.portraitAlt;
    $("aboutHandles").textContent = a.handles;
    $("aboutBioLead").textContent = a.bioLead;
    $("aboutNameField").textContent = `${a.name} — ${a.monikers}`;
    $("aboutHandlesField").textContent = a.handles;
    $("aboutHomeBase").textContent = a.homeBase;
    $("aboutSchool").textContent = a.schoolCollege;
    $("aboutBackground").textContent = a.background;

    $("aboutLinks").innerHTML = a.links
      .map(
        (link) => `
          <a class="editorial-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
            <span>${escapeHtml(link.label)}</span>
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M4 10L10 4M10 4H5.5M10 4V8.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"/>
            </svg>
          </a>
        `
      )
      .join("");

    if (a.logoStory) {
      $("amoCardTitle").textContent = a.logoStory.title;
      $("amoSummary").textContent = a.logoStory.summary;
      $("amoInitialsList").innerHTML = a.logoStory.initials
        .map(
          (item) => `
            <li class="amo-initial-item">
              <span class="amo-letter">${escapeHtml(item.letter)}</span>
              <span class="amo-name">${escapeHtml(item.name)}</span>
              <span class="amo-role">${escapeHtml(item.clue)}</span>
            </li>
          `
        )
        .join("");
      if ($("amoCipherNote")) {
        $("amoCipherNote").textContent = a.logoStory.cipherNote;
      }
    }
  }

  function renderSkiLifeSection() {
    const s = DATA.skiLife;
    $("skiLifeSubtitle").textContent = s.sectionSubtitle;

    $("skiLifeQaGrid").innerHTML = s.questions
      .map(
        (item) => `
          <article class="qa-entry">
            <h3 class="qa-question">${escapeHtml(item.prompt)}</h3>
            <p class="qa-answer">${escapeHtml(item.answer)}</p>
          </article>
        `
      )
      .join("");

    $("loveMostPrompt").textContent = s.loveMostPrompt;
    $("loveMostAnswer").textContent = s.loveMost;

    // On-Mountain Stills Gallery
    $("skiGalleryGrid").innerHTML = s.gallery
      .map(
        (photo) => `
          <figure class="photo-card">
            <button
              type="button"
              class="photo-trigger"
              data-photo-id="${escapeHtml(photo.id)}"
              aria-label="Inspect full-size photo: ${escapeHtml(photo.title)}"
            >
              <img src="${escapeHtml(photo.image)}" alt="${escapeHtml(photo.alt)}" loading="lazy">
            </button>
            <figcaption class="photo-card-body">
              <h4 class="photo-card-title">${escapeHtml(photo.title)}</h4>
              <span class="photo-location">${escapeHtml(photo.location)}</span>
              <p class="photo-card-caption">${escapeHtml(photo.caption)}</p>
            </figcaption>
          </figure>
        `
      )
      .join("");
  }

  function renderCreativeSection() {
    const c = DATA.creativeSide;
    $("creativeSubtitle").textContent = c.sectionSubtitle;
    $("interestsHeading").textContent = c.interestsHeading;
    $("experienceHeading").textContent = c.experienceHeading;
    $("experienceAnswer").textContent = c.experience;

    $("interestsList").innerHTML = c.interests
      .map(
        (item) => `
          <li class="interest-item">
            <span class="interest-check" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 6.3L4.7 9L10 3" stroke="currentColor" stroke-width="2" stroke-linecap="square"/>
              </svg>
            </span>
            <span>${escapeHtml(item.label)}</span>
          </li>
        `
      )
      .join("");

    $("creativeHighlights").innerHTML = c.highlights
      .map(
        (item) => `
          <article class="highlight-item">
            <h4 class="highlight-metric">${escapeHtml(item.metric)}</h4>
            <p class="highlight-detail">${escapeHtml(item.detail)}</p>
          </article>
        `
      )
      .join("");
  }

  function renderVideoStage(container, opts) {
    const parsed = parseVideoEmbed(opts.videoUrl);
    if (parsed && parsed.type === "video") {
      container.innerHTML = `
        <div class="video-embed-wrap">
          <video controls playsinline preload="metadata" poster="${escapeHtml(opts.posterImage)}">
            <source src="${escapeHtml(parsed.src)}">
          </video>
        </div>
        <div class="video-meta-bar">
          <span>${escapeHtml(opts.metaLeft)}</span>
          <span>${escapeHtml(opts.metaRight)}</span>
        </div>
      `;
      return;
    }

    if (parsed && parsed.type === "iframe") {
      container.innerHTML = `
        <div class="video-embed-wrap">
          <iframe
            src="${escapeHtml(parsed.src)}"
            title="${escapeHtml(opts.title)}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
        <div class="video-meta-bar">
          <span>${escapeHtml(opts.metaLeft)}</span>
          <span>${escapeHtml(opts.metaRight)}</span>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="video-poster-frame">
        <img src="${escapeHtml(opts.posterImage)}" alt="${escapeHtml(opts.title)}" loading="lazy">
        <div class="video-poster-overlay">
          <span class="video-status-pill">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
              <polygon points="2,1 9,5 2,9"/>
            </svg>
            ${escapeHtml(opts.statusLabel)}
          </span>
          <h4 class="video-poster-title">${escapeHtml(opts.title)}</h4>
          <p class="video-poster-desc">${escapeHtml(opts.description)}</p>
        </div>
      </div>
      <div class="video-meta-bar">
        <span>${escapeHtml(opts.metaLeft)}</span>
        <span>${escapeHtml(opts.metaRight)}</span>
      </div>
    `;
  }

  function renderShowUsSection() {
    const v = DATA.showUs;
    $("showUsSubtitle").textContent = v.sectionSubtitle;
    $("showUsRequirementNote").textContent = v.requirementNote;

    const clipListEl = $("offPisteClipList");
    const stageEl = $("offPisteStage");
    let activeClipId = v.offPisteClips[0].id;

    function selectClip(clipId) {
      const clip = v.offPisteClips.find((c) => c.id === clipId) || v.offPisteClips[0];
      activeClipId = clip.id;

      clipListEl.querySelectorAll(".clip-btn").forEach((btn) => {
        btn.setAttribute("aria-selected", btn.dataset.clipId === activeClipId ? "true" : "false");
      });

      renderVideoStage(stageEl, {
        title: clip.title,
        description: clip.description,
        posterImage: clip.posterImage,
        videoUrl: clip.videoUrl,
        statusLabel: clip.videoUrl ? "Ready to Play" : "Embedded Reel Slot · Ready for Clip",
        metaLeft: clip.terrain,
        metaRight: `Duration ${clip.duration}`
      });
    }

    clipListEl.innerHTML = v.offPisteClips
      .map(
        (clip, idx) => `
          <button
            type="button"
            class="clip-btn"
            role="tab"
            data-clip-id="${escapeHtml(clip.id)}"
            aria-selected="${idx === 0 ? "true" : "false"}"
          >
            <span class="clip-btn-head">
              <span class="clip-btn-title">${escapeHtml(clip.title)}</span>
              <span class="clip-btn-duration">${escapeHtml(clip.duration)}</span>
            </span>
            <span class="clip-btn-terrain">${escapeHtml(clip.terrain)}</span>
          </button>
        `
      )
      .join("");

    clipListEl.addEventListener("click", (event) => {
      const btn = event.target.closest(".clip-btn");
      if (btn) selectClip(btn.dataset.clipId);
    });

    selectClip(activeClipId);

    // 1-3 Minute Intro Video
    const intro = v.introVideo;
    $("introVideoTitle").textContent = intro.title;
    $("introVideoPrompt").textContent = intro.prompt;
    $("introVideoStatus").textContent = intro.videoUrl
      ? "My embedded intro video is loaded directly inside this page."
      : intro.standbyNote;

    renderVideoStage($("introVideoStage"), {
      title: intro.title,
      description: intro.prompt,
      posterImage: intro.posterImage,
      videoUrl: intro.videoUrl,
      statusLabel: intro.videoUrl ? "Ready to Play" : "1–3 Min Intro Slot",
      metaLeft: "My Unofficial Alpine Intro",
      metaRight: "1:00 – 3:00"
    });
  }

  function renderFinalSection() {
    const f = DATA.finalQuestion;
    $("finalQuestionPrompt").textContent = f.question;
    $("finalPitchBody").innerHTML = f.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
  }

  function initHeroCredit() {
    const hotspot = $("heroPhotoHotspot");
    const toggle = $("heroCreditToggle");
    if (!hotspot || !toggle) return;

    function setOpen(open) {
      hotspot.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    }

    toggle.addEventListener("click", (event) => {
      event.stopPropagation();
      setOpen(!hotspot.classList.contains("is-open"));
    });

    document.addEventListener("click", (event) => {
      if (!hotspot.contains(event.target)) setOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setOpen(false);
    });
  }

  function initLightbox() {
    const modal = $("photoLightbox");
    const img = $("lightboxImg");
    const title = $("lightboxTitle");
    const caption = $("lightboxCaption");
    const closeBtn = $("lightboxClose");
    let lastTrigger = null;

    function openLightbox(photoId, triggerEl) {
      const photo = DATA.skiLife.gallery.find((p) => p.id === photoId);
      if (!photo) return;
      lastTrigger = triggerEl;
      img.src = photo.image;
      img.alt = photo.alt;
      title.textContent = photo.title;
      caption.textContent = `${photo.location} — ${photo.caption}`;
      modal.hidden = false;
      closeBtn.focus();
    }

    function closeLightbox() {
      modal.hidden = true;
      if (lastTrigger) lastTrigger.focus();
    }

    $("skiGalleryGrid").addEventListener("click", (event) => {
      const trigger = event.target.closest(".photo-trigger");
      if (trigger) openLightbox(trigger.dataset.photoId, trigger);
    });

    closeBtn.addEventListener("click", closeLightbox);
    modal.addEventListener("click", (event) => {
      if (event.target.hasAttribute("data-close-lightbox")) closeLightbox();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) closeLightbox();
    });
  }

  function initNavigation() {
    const toggle = $("mobileNavToggle");
    const drawer = $("mobileNavDrawer");

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      drawer.hidden = expanded;
    });

    drawer.addEventListener("click", (event) => {
      if (event.target.matches(".mobile-nav-link")) {
        toggle.setAttribute("aria-expanded", "false");
        drawer.hidden = true;
      }
    });

    const navLinks = Array.from(document.querySelectorAll(".main-nav .nav-link"));
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.setAttribute("aria-current", link.getAttribute("href") === id ? "true" : "false");
            });
          });
        },
        { rootMargin: "-28% 0px -58% 0px" }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  renderHeroAndIntro();
  renderAboutSection();
  renderSkiLifeSection();
  renderCreativeSection();
  renderShowUsSection();
  renderFinalSection();
  initHeroCredit();
  initLightbox();
  initNavigation();
})();
