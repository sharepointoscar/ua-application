const { test, expect } = require("@playwright/test");

test.describe("Feature #1 — Unofficial Alpine Interactive Internship Application", () => {
  test("renders classic Alpine Meadows identity, all 5 sections, loaded photos, and zero console errors", async ({ page }) => {
    const consoleErrors = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => consoleErrors.push(err.message));

    await page.goto("/");

    // Hero & official Alpine Meadows logo identity
    await expect(page.locator("h1")).toContainText("UNOFFICIAL ALPINE");
    await expect(page.locator("h1")).toContainText("Ski Blog Internship Application");
    await expect(page.locator(".crest-mountain")).toContainText("ALPINE MEADOWS");
    await expect(page.locator('img[src="assets/images/alpine-meadows-logo.png"]')).toBeVisible();
    await expect(page.locator('header img[src="assets/images/alpine-meadows-mark.png"]')).toBeVisible();

    // All 5 numbered application sections present
    await expect(page.locator("#about-you h2")).toHaveText("1. About You");
    await expect(page.locator("#ski-life h2")).toHaveText("2. Your Ski Life");
    await expect(page.locator("#creative-side h2")).toHaveText("3. Your Creative Side");
    await expect(page.locator("#show-us h2")).toHaveText("4. Show Us What You’ve Got!");
    await expect(page.locator("#final-question h2")).toHaveText("5. The Final Question");

    // Verify all visible ski images loaded with non-zero naturalWidth
    const images = page.locator("main img");
    const count = await images.count();
    expect(count).toBeGreaterThanOrEqual(6);
    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(async () => img.evaluate((el) => el.complete && el.naturalWidth > 0))
        .toBeTruthy();
    }

    // No horizontal overflow at desktop viewport
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });

  test("photo lightbox opens for Fastest Laps telemetry poster and closes on Escape", async ({ page }) => {
    await page.goto("/");

    const lightbox = page.locator("#photoLightbox");
    await expect(lightbox).toBeHidden();

    await page.locator("#inspectTelemetryBtn").click();
    await expect(lightbox).toBeVisible();
    await expect(page.locator("#lightboxImage")).toHaveAttribute("src", /fastest-laps\.jpg$/);
    await expect(page.locator("#lightboxCaption")).toContainText("Fastest Laps");

    await page.keyboard.press("Escape");
    await expect(lightbox).toBeHidden();
  });

  test("Section 3 creative checkboxes and Other input sync live to compiled email preview", async ({ page }) => {
    await page.goto("/");

    const preview = page.locator("#compiledEmailPreview");
    await expect(preview).toContainText("[x] Photography");

    // Uncheck Photography
    const photoBox = page.locator('input[data-interest-id="photography"]');
    await photoBox.uncheck();
    await expect(preview).toContainText("[ ] Photography");

    // Edit Other detail
    const otherInput = page.locator("#otherInterestInput");
    await otherInput.fill("Morning Alpine Bowl snow-stake telemetry");
    await expect(preview).toContainText("Other: Morning Alpine Bowl snow-stake telemetry");
  });

  test("Section 4 off-piste reel clip switching and intro video URL validation (negative + positive)", async ({ page }) => {
    await page.goto("/");

    // Switch to Clip 2 in Off-Piste Reel
    const clip2Tab = page.locator('[data-clip-index="1"]');
    await clip2Tab.click();
    await expect(clip2Tab).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#offPisteStage")).toContainText("Storm Cycle & Trees");

    // Negative test: invalid off-piste clip URL
    await page.locator("#activeClipUrlInput").fill("not-a-valid-video");
    await page.locator("#applyClipUrlBtn").click();
    await expect(page.locator("#clipUrlError")).toBeVisible();

    // Positive test: attach local MP4 path to Clip 2
    await page.locator("#activeClipUrlInput").fill("assets/videos/offpiste-storm.mp4");
    await page.locator("#applyClipUrlBtn").click();
    await expect(page.locator("#clipUrlError")).toBeHidden();
    await expect(page.locator("#offPisteStage video source")).toHaveAttribute(
      "src",
      "assets/videos/offpiste-storm.mp4"
    );
    await expect(page.locator("#compiledEmailPreview")).toContainText("assets/videos/offpiste-storm.mp4");

    // Negative test: javascript: injection rejected on Intro Video Link
    const introInput = page.locator("#introVideoUrlInput");
    await introInput.fill("javascript:alert(1)");
    await page.locator('#introVideoForm button[type="submit"]').click();
    await expect(page.locator("#introVideoError")).toBeVisible();
    await expect(page.locator("#introVideoError")).toContainText("Unsupported URL scheme");

    // Positive test: valid YouTube URL updates preview iframe & compiled email
    await introInput.fill("https://youtu.be/dQw4w9WgXcQ");
    await page.locator('#introVideoForm button[type="submit"]').click();
    await expect(page.locator("#introVideoError")).toBeHidden();
    await expect(page.locator("#introVideoSuccess")).toBeVisible();
    await expect(page.locator("#introVideoPreview iframe")).toHaveAttribute(
      "src",
      /youtube-nocookie\.com\/embed\/dQw4w9WgXcQ/
    );
    await expect(page.locator("#compiledEmailPreview")).toContainText(
      "INTRO VIDEO LINK (1-3 min): https://youtu.be/dQw4w9WgXcQ"
    );
  });

  test("Edit Answers mode updates pending fields, persists across reload, and compiles mailto link", async ({ page }) => {
    await page.goto("/");

    // Toggle edit mode and fill pending details
    await page.locator("#toggleEditModeBtn").click();
    await expect(page.locator("#editToolbar")).toBeVisible();

    await page.locator('[data-bind="aboutYou.email"]').fill("oscar@example.com");
    await page.locator('[data-bind="skiLife.yearsSkiing"]').fill("22 seasons");
    await page.locator("#doneEditBtn").click();

    await expect(page.locator("#about-you")).toContainText("oscar@example.com");
    await expect(page.locator("#ski-life")).toContainText("22 seasons");

    // Save recipient email & verify mailto href + negative email check
    await page.locator("#recipientEmailInput").fill("invalid-email");
    await page.locator("#saveRecipientBtn").click();
    await expect(page.locator("#recipientEmailError")).toBeVisible();

    await page.locator("#recipientEmailInput").fill("mark@unofficialalpine.com");
    await page.locator("#saveRecipientBtn").click();
    await expect(page.locator("#recipientEmailError")).toBeHidden();

    const mailtoHref = await page.locator("#mailtoSubmitBtn").getAttribute("href");
    expect(mailtoHref).toContain("mailto:mark%40unofficialalpine.com?subject=");
    expect(mailtoHref).toContain("oscar%40example.com");
    expect(mailtoHref).toContain("22%20seasons");

    // Reload and verify localStorage persistence
    await page.reload();
    await expect(page.locator("#about-you")).toContainText("oscar@example.com");
    await expect(page.locator("#ski-life")).toContainText("22 seasons");
  });

  test("Section 5 A·M·O logo spotlight highlights Adriana, Marisa, and Oscar interactively and appears in compiled email", async ({ page }) => {
    await page.goto("/");

    const stage = page.locator(".amo-emblem-stage");
    await expect(stage).toHaveAttribute("data-active-initial", "all");

    await page.locator('[data-amo-initial="a"]').click();
    await expect(stage).toHaveAttribute("data-active-initial", "a");
    await expect(page.locator("#amoCaption")).toContainText("Adriana");

    await page.locator('[data-amo-initial="m"]').click();
    await expect(stage).toHaveAttribute("data-active-initial", "m");
    await expect(page.locator("#amoCaption")).toContainText("Marisa");

    await page.locator('[data-amo-initial="o"]').click();
    await expect(stage).toHaveAttribute("data-active-initial", "o");
    await expect(page.locator("#amoCaption")).toContainText("Oscar");

    await expect(page.locator("#compiledEmailPreview")).toContainText("Adriana");
    await expect(page.locator("#compiledEmailPreview")).toContainText("Marisa");
  });

  test("responsive mobile layout (390px) has no horizontal overflow and working mobile nav", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflow).toBe(false);

    const mobileBtn = page.locator("#mobileMenuBtn");
    await expect(mobileBtn).toBeVisible();
    await mobileBtn.click();
    await expect(page.locator("#mobileNav")).toBeVisible();
    await page.locator('#mobileNav a[href="#show-us"]').click();
    await expect(page.locator("#mobileNav")).toBeHidden();
  });
});
