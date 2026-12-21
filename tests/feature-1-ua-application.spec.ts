const { test, expect } = require("@playwright/test");

test.describe("Feature #1 — Unofficial Alpine Vintage Mountain Application Site", () => {
  test("renders Alpine Meadows identity, Ski Bear moniker, all 5 sections, zero forms/speed bragging, and zero console errors", async ({ page }) => {
    const consoleErrors = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => consoleErrors.push(err.message));

    await page.goto("/");

    // Hero vintage plaque frame, vertical WELCOME rail, Where Traditions Begin motto, official AM logo, and Ski Bear moniker
    await expect(page.locator(".plaque-wood-frame")).toBeVisible();
    await expect(page.locator(".welcome-rail")).toBeVisible();
    await expect(page.locator("#heroMotto")).toContainText("Where Traditions Begin");
    await expect(page.locator('.plaque-lockup img[src="assets/images/alpine-meadows-mark.png"]')).toBeVisible();
    await expect(page.locator("h1")).toContainText("Ski Bear");

    // Application IS the site: zero email/submit buttons or form inputs
    await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
    await expect(page.locator('button[type="submit"], input, textarea')).toHaveCount(0);

    // Zero speed highlighting and zero Palisades Tahoe mentions anywhere on the page
    const bodyText = await page.locator("body").innerText();
    expect(bodyText).not.toMatch(/64\.7\s*mph/i);
    expect(bodyText).not.toMatch(/fastest\s*laps/i);
    expect(bodyText).not.toMatch(/top\s*speed/i);
    expect(bodyText).not.toMatch(/palisades\s*tahoe/i);

    // All 5 Mark Fisher application sections present
    await expect(page.locator("#about-you h2")).toContainText("About You");
    await expect(page.locator("#ski-life h2")).toContainText("Your Ski Life");
    await expect(page.locator("#creative-side h2")).toContainText("Your Creative Side");
    await expect(page.locator("#show-us h2")).toContainText("Show Us What You’ve Got!");
    await expect(page.locator("#final-question h2")).toContainText("The Final Question");

    // Verify all visible shipping images load cleanly with non-zero naturalWidth
    const images = page.locator("main img:visible, header img:visible");
    const count = await images.count();
    expect(count).toBeGreaterThanOrEqual(7);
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

  test("interactive vintage Alpine Meadows trail map updates zone notes across Ward Peak, Scott Peak, Sherwood, and Base Lodge", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("#mapZoneLabel")).toContainText("Ward Peak");

    await page.locator('.map-pin[data-zone-id="scott-peak"]').click();
    await expect(page.locator('.map-pin[data-zone-id="scott-peak"]')).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#mapZoneLabel")).toContainText("Scott Peak");
    await expect(page.locator("#mapZoneLift")).toContainText("Scott Chair");
    await expect(page.locator("#mapZoneNote")).toContainText("Old-school Alpine soul");

    await page.locator('.map-pin[data-zone-id="sherwood"]').click();
    await expect(page.locator("#mapZoneLabel")).toContainText("Sherwood");

    await page.locator('.map-pin[data-zone-id="base-lodge"]').click();
    await expect(page.locator("#mapZoneLabel")).toContainText("Alpine Base Lodge");
  });

  test("on-mountain stills photo lightbox opens cleanly and closes on Escape", async ({ page }) => {
    await page.goto("/");

    const lightbox = page.locator("#photoLightbox");
    await expect(lightbox).toBeHidden();

    await page.locator('[data-photo-id="chute"]').click();
    await expect(lightbox).toBeVisible();
    await expect(page.locator("#lightboxImg")).toHaveAttribute("src", /skiing-chute\.jpg$/);
    await expect(page.locator("#lightboxTitle")).toContainText("Steep Chutes");

    await page.keyboard.press("Escape");
    await expect(lightbox).toBeHidden();
  });

  test("Section 4 embedded off-piste reel switches clips cleanly and displays 1–3 minute intro video slot", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("#offPisteStage")).toContainText("Steep Chutes & Alpine Terrain");

    const clip2 = page.locator('[data-clip-id="offpiste-2"]');
    await clip2.click();
    await expect(clip2).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#offPisteStage")).toContainText("Storm Cycle & Trees");

    const clip3 = page.locator('[data-clip-id="offpiste-3"]');
    await clip3.click();
    await expect(page.locator("#offPisteStage")).toContainText("Spring Corn & Ridgeline Traverse");

    await expect(page.locator("#introVideoStage")).toContainText("1–3 Minute Intro Video");
  });

  test("Section 5 highlights the A·M·O family cryptogram (Adriana, Marisa, Oscar)", async ({ page }) => {
    await page.goto("/");

    const amoCard = page.locator(".amo-card");
    await expect(amoCard).toContainText("Cryptogram");
    await expect(amoCard).toContainText("A");
    await expect(amoCard).toContainText("Adriana");
    await expect(amoCard).toContainText("Marisa");
    await expect(amoCard).toContainText("Oscar");
    await expect(page.locator("#amoCipherNote")).toContainText("Decoded from the logo geometry");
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
    await page.locator('#mobileNavDrawer a[href="#show-us"]').click();
    await expect(page.locator("#mobileNavDrawer")).toBeHidden();
  });
});
