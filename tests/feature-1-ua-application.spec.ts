const { test, expect } = require("@playwright/test");

test.describe("Feature #1 — Unofficial Alpine Vintage Mountain Application Site", () => {
  test("renders full-bleed hero, exact title, first-person sections, Weasel Warrior moniker, @DevOpsOscar only, zero forms/trail-map/github, and zero console errors", async ({ page }) => {
    const consoleErrors = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => consoleErrors.push(err.message));

    await page.goto("/");

    // Full-bleed edge-to-edge hero (no wood frame, no WELCOME rail)
    const heroBox = await page.locator(".hero-stage").boundingBox();
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    expect(heroBox.x).toBe(0);
    expect(Math.round(heroBox.width)).toBe(clientWidth);
    await expect(page.locator(".plaque-wood-frame, .welcome-rail")).toHaveCount(0);

    // Exact hero heading, motto, official Alpine Meadows logo, and UnPossible hero-only credit hotspot
    await expect(page.locator("#heroMotto")).toContainText("Where Traditions Begin");
    await expect(page.locator('.hero-lockup img[src="assets/images/alpine-meadows-mark.png"]')).toBeVisible();
    await expect(page.locator("h1")).toContainText("Oscar Medina (“Ski Bear”)");
    await expect(page.locator("h1")).toContainText("Unofficial Alpine Internship Application");

    const creditToggle = page.locator("#heroCreditToggle");
    await expect(creditToggle).toBeVisible();
    await creditToggle.click();
    await expect(page.locator("#heroCreditCard")).toBeVisible();
    await expect(page.locator("#heroCreditCard")).toContainText("Modified photo from Unpossible");
    await page.keyboard.press("Escape");
    await expect(page.locator("#ski-life")).not.toContainText("UnPossible");

    // Zero trail map or standalone Section 04 video section
    await expect(page.locator("#alpine-map, .alpine-map-feature, .map-inset-card, #show-us")).toHaveCount(0);

    // Zero email/submit buttons or form inputs
    await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
    await expect(page.locator('button[type="submit"], input, textarea')).toHaveCount(0);

    // Monikers & handles: Ski Bear + Weasel Warrior, @DevOpsOscar only (zero github / sharepointoscar / speed / Palisades / removed intro text)
    const bodyText = await page.locator("body").innerText();
    expect(bodyText).toContain("Weasel Warrior");
    expect(bodyText).toContain("@DevOpsOscar");
    expect(bodyText).toContain("Alpine Rangers");
    expect(bodyText).toContain("since 2012, so about 14 years?");
    expect(bodyText).not.toMatch(/corporate rebrands arrived/i);
    expect(bodyText).not.toMatch(/Love skiing\? Have something to say about it\?/i);
    expect(bodyText).not.toMatch(/sharepointoscar/i);
    expect(bodyText).not.toMatch(/github/i);
    expect(bodyText).not.toMatch(/64\.7\s*mph/i);
    expect(bodyText).not.toMatch(/fastest\s*laps/i);
    expect(bodyText).not.toMatch(/palisades\s*tahoe/i);
    await expect(page.locator('a[href*="github"], a[href*="sharepointoscar"]')).toHaveCount(0);

    // First-person section headings (01–04)
    await expect(page.locator("#about-me h2")).toContainText("About Me");
    await expect(page.locator("#ski-life h2")).toContainText("My Ski Life");
    await expect(page.locator("#creative-side h2")).toContainText("My Creative Side");
    await expect(page.locator("#final-question h2")).toContainText("04");
    await expect(page.locator("#final-question h2")).toContainText("Why Me?");

    // Section 03 My Creative Side: focused 4 areas, photo/video focus, no "4 Published Books" card
    await expect(page.locator("#interestsList .interest-item")).toHaveCount(4);
    await expect(page.locator("#creativeHighlights .highlight-item")).toHaveCount(2);
    await expect(page.locator("#creative-side")).not.toContainText("4 Published Books");
    await expect(page.locator("#creative-side")).toContainText("The Academy of Art University in San Francisco");

    // Verify all visible images load cleanly with non-zero naturalWidth
    const images = page.locator("main img:visible, header img:visible");
    const count = await images.count();
    expect(count).toBeGreaterThanOrEqual(6);
    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(async () => img.evaluate((el) => el.complete && el.naturalWidth > 0))
        .toBeTruthy();
    }

    // No horizontal overflow on desktop
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

  test("on-mountain stills photo lightbox opens cleanly and closes on Escape", async ({ page }) => {
    await page.goto("/");

    const lightbox = page.locator("#photoLightbox");
    await expect(lightbox).toBeHidden();

    await page.locator('[data-photo-id="lodge-walk"]').click();
    await expect(lightbox).toBeVisible();
    await expect(page.locator("#lightboxImg")).toHaveAttribute("src", /alpine-lodge-morning\.jpg$/);
    await expect(page.locator("#lightboxTitle")).toContainText("Hand in Hand Into Alpine Lodge");

    await page.keyboard.press("Escape");
    await expect(lightbox).toBeHidden();
  });

  test("Hero Watch Off-Piste Reel button opens popup video player modal and closes cleanly on Escape", async ({ page }) => {
    await page.goto("/");

    const reelModal = page.locator("#reelModal");
    await expect(reelModal).toBeHidden();

    await page.locator("#heroPrimaryCta").click();
    await expect(reelModal).toBeVisible();
    await expect(page.locator("#reelModalTitle")).toContainText("Off-Piste Skiing Reel — Alpine Meadows");
    const video = page.locator("#reelModalStage video");
    await expect(video).toBeVisible();
    await expect(page.locator("#reelModalStage video source")).toHaveAttribute(
      "src",
      "assets/videos/offpiste-reel.mp4"
    );
    await expect
      .poll(async () => video.evaluate((el) => el.readyState))
      .toBeGreaterThanOrEqual(1);

    await page.keyboard.press("Escape");
    await expect(reelModal).toBeHidden();
  });

  test("Section 1 About Me highlights the A·M·O family cryptogram (Adriana, Marisa, Oscar)", async ({ page }) => {
    await page.goto("/");

    const amoCard = page.locator("#about-me .amo-card");
    await expect(amoCard).toBeVisible();
    await expect(amoCard).toContainText("Cryptogram");
    await expect(amoCard).toContainText("Adriana");
    await expect(amoCard).toContainText("Marisa");
    await expect(amoCard).toContainText("Oscar");
    await expect(amoCard).toContainText("I love");
    await expect(page.locator("#amoCipherNote")).toContainText("AMO means “I love.”");
    await expect(page.locator("#final-question .amo-card")).toHaveCount(0);
  });

  test("responsive mobile layout (390px) has zero horizontal overflow and working mobile drawer", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflow).toBe(false);

    const toggle = page.locator("#mobileNavToggle");
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(page.locator("#mobileNavDrawer")).toBeVisible();
    await page.locator('#mobileNavDrawer a[href="#final-question"]').click();
    await expect(page.locator("#mobileNavDrawer")).toBeHidden();
  });
});
