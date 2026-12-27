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
    const loveMostParagraphs = Array.isArray(s.loveMost) ? s.loveMost : [s.loveMost];
    $("loveMostAnswer").innerHTML = loveMostParagraphs
      .map((p) => `<p class="callout-answer">${escapeHtml(p)}</p>`)
      .join("");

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
              <img src="${escapeHtml(photo.image)}" alt="${escapeHtml(photo.alt)}"${photo.objectPosition ? ` style="object-position: ${escapeHtml(photo.objectPosition)}"` : ""} loading="lazy">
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
      const typeAttr = /\.mp4(\?.*)?$/i.test(parsed.src)
        ? ' type="video/mp4"'
        : /\.webm(\?.*)?$/i.test(parsed.src)
          ? ' type="video/webm"'
          : "";
      container.innerHTML = `
        <div class="video-embed-wrap video-embed-wrap--native">
          <video controls autoplay muted playsinline preload="metadata" poster="${escapeHtml(opts.posterImage)}">
            <source src="${escapeHtml(parsed.src)}"${typeAttr}>
          </video>
        </div>
        <div class="video-meta-bar">
          <span id="reelModalTitle">${escapeHtml(opts.title)}</span>
          <span>${escapeHtml(opts.metaRight)}</span>
        </div>
      `;
      const videoEl = container.querySelector("video");
      if (videoEl) {
        const playPromise = videoEl.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
      }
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
          <span id="reelModalTitle">${escapeHtml(opts.title)}</span>
          <span>${escapeHtml(opts.metaRight)}</span>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="video-poster-frame">
        <img src="${escapeHtml(opts.posterImage)}" alt="${escapeHtml(opts.title)}" loading="lazy">
        <div class="video-placeholder-play" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="7,4 20,12 7,20"/>
          </svg>
        </div>
        <div class="video-poster-overlay">
          <span class="video-status-pill">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
              <polygon points="2,1 9,5 2,9"/>
            </svg>
            ${escapeHtml(opts.statusLabel)}
          </span>
          <h4 class="video-poster-title" id="reelModalTitle">${escapeHtml(opts.title)}</h4>
          <p class="video-poster-desc">${escapeHtml(opts.description)}</p>
        </div>
      </div>
      <div class="video-meta-bar">
        <span>${escapeHtml(opts.metaLeft)}</span>
        <span>${escapeHtml(opts.metaRight)}</span>
      </div>
    `;
  }

  function initReelModal() {
    const trigger = $("heroPrimaryCta");
    const modal = $("reelModal");
    const stage = $("reelModalStage");
    const closeBtn = $("reelModalClose");
    const reel = DATA.hero && DATA.hero.reelVideo;
    if (!trigger || !modal || !stage || !closeBtn || !reel) return;

    function openReelModal() {
      renderVideoStage(stage, {
        title: reel.title,
        description: reel.description,
        posterImage: reel.posterImage,
        videoUrl: reel.videoUrl,
        statusLabel: reel.videoUrl ? "Now Playing" : reel.statusLabel,
        metaLeft: reel.metaLeft,
        metaRight: reel.metaRight
      });
      modal.hidden = false;
      closeBtn.focus();
    }

    function closeReelModal() {
      const activeVideo = stage.querySelector("video");
      if (activeVideo) {
        activeVideo.pause();
        activeVideo.removeAttribute("src");
        activeVideo.load();
      }
      modal.hidden = true;
      stage.innerHTML = "";
      trigger.focus();
    }

    trigger.addEventListener("click", openReelModal);
    closeBtn.addEventListener("click", closeReelModal);
    modal.addEventListener("click", (event) => {
      if (event.target.hasAttribute("data-close-reel")) closeReelModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) closeReelModal();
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
  renderFinalSection();
  initHeroCredit();
  initReelModal();
  initLightbox();
  initNavigation();
})();
