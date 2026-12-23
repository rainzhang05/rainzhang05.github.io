import { expect, test } from "./fixtures";

/**
 * Arriving from the resume page. Its header and footer link at sections of the
 * home page, and each of those has an arrival of its own — the first screen's
 * cascade belongs to the first screen.
 */
/** The section, and the footer link that goes to it — "work" reads "Projects". */
const sections = [
  { id: "experience", link: /^Experience$/ },
  { id: "work", link: /^Projects$/ },
  { id: "background", link: /^Background$/ },
  { id: "contact", link: /^Contact$/ },
] as const;

/**
 * The section's opacity the moment it enters the document, then once a frame
 * from just before the click.
 */
async function arrivalOf(page: import("@playwright/test").Page, id: string, linkName: RegExp) {
  await page.goto("/resume");
  await page.evaluate((sel) => {
    const w = window as unknown as { __o: number[]; __in: number };
    w.__o = [];
    // A slow runner can draw its first frame after the arrival is half over,
    // so also read the section as it is inserted: after React's commit and its
    // layout effects, before any frame.
    const mo = new MutationObserver(() => {
      const el = document.querySelector(sel);
      if (!el) return;
      mo.disconnect();
      w.__in = +getComputedStyle(el).opacity;
    });
    mo.observe(document, { childList: true, subtree: true });
    const tick = () => {
      const el = document.querySelector(sel);
      if (el) w.__o.push(+getComputedStyle(el).opacity);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, "#" + id);

  await page.locator("footer").getByRole("link", { name: linkName }).first().click();
  await expect(page.locator("html")).toHaveAttribute("data-entrance", id);
  await expect(page.locator("#" + id)).toHaveCSS("opacity", "1");
  await page.waitForFunction(() => {
    const samples = (window as unknown as { __o: number[] }).__o;
    return samples[samples.length - 1] === 1;
  });

  return page.evaluate(() => {
    const w = window as unknown as { __o: number[]; __in: number };
    return { inserted: w.__in, frames: w.__o };
  });
}

test.describe("arriving at a section", () => {
  for (const { id, link } of sections) {
    test(`animates ${id} in, and never dims it on the way`, async ({ page }) => {
      const { inserted, frames } = await arrivalOf(page, id, link);
      const samples = [inserted, ...frames];

      await expect(page.locator("html")).toHaveAttribute("data-entrance", id);
      await expect(page.locator("#" + id)).toBeFocused();

      // It moved: a section that simply appeared would be 1 from the first frame.
      expect(Math.min(...samples), `${id} never animated in`).toBeLessThan(0.5);
      expect(samples[samples.length - 1]).toBe(1);

      const drops = samples.filter((v, i) => i > 0 && v < samples[i - 1] - 0.001);
      expect(drops, `${id} dimmed after it had begun arriving`).toEqual([]);
      // Nor would it jump from nothing to whole: however late the first frame
      // comes, an arrival is still part-way through when it is drawn.
      expect(
        frames.some((v) => v > 0 && v < 1),
        `${id} appeared without arriving`
      ).toBe(true);
    });
  }

  test("leaves focus alone on Back and Forward", async ({ page }) => {
    // After a language switch, because that remounts the layout: a listener
    // added on mount would then run after the router's own, too late in
    // Chromium. Below 768px the switch is in the menu sheet, so go wide.
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/resume");
    await page.getByRole("radio", { name: "日本語" }).first().click();
    await page.waitForURL((url) => url.pathname === "/ja/resume");
    await page.locator('footer a[href="/ja#work"]').click();
    await expect(page.locator("#work")).toBeFocused();

    await page.goBack();
    await expect(page.locator("#work")).toHaveCount(0);
    await page.goForward();
    await expect(page.locator("#work")).toBeVisible();

    expect(await page.evaluate(() => document.activeElement?.tagName)).toBe("BODY");
  });

  test("starts on the first beat, not the last", async ({ page }) => {
    // #experience carries the last beat of the first screen's cascade. Playing
    // that on arrival left it invisible for five steps, which read as a stall.
    const { frames } = await arrivalOf(page, "experience", /^Experience$/);
    const firstVisible = frames.findIndex((v) => v > 0.02);

    expect(firstVisible).toBeGreaterThanOrEqual(0);
    // Five beats is 300ms, 18 frames at 60Hz. One beat is nearer four.
    expect(firstVisible).toBeLessThan(15);
  });

  test("leaves the first screen alone when a section is what arrived", async ({ page }) => {
    await page.goto("/resume");
    await page
      .locator("footer")
      .getByRole("link", { name: /^Contact$/ })
      .first()
      .click();
    await page.waitForTimeout(200);

    const heading = await page
      .locator("#intro h1")
      .evaluate((el) => getComputedStyle(el).animationName);
    expect(heading).toBe("none");
  });

  test("gives the resume page its own entrance back afterwards", async ({ page }) => {
    // data-entrance lives on <html>, which both pages share: a stale "work"
    // would silence the resume page's masthead.
    // Below 768px the header links move into the menu sheet; this test is
    // about the attribute, not the header, so drive the wide one.
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/#work");
    await expect(page.locator("html")).toHaveAttribute("data-entrance", "work");

    await page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: "Resume" })
      .click();
    await page.waitForURL((url) => url.pathname === "/resume");

    await expect(page.locator("html")).toHaveAttribute("data-entrance", "intro");
    const masthead = await page
      .locator("main header")
      .evaluate((el) => getComputedStyle(el).animationName);
    expect(masthead).not.toBe("none");
  });
});
