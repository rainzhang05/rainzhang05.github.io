import { expect, test } from "./fixtures";

test.describe("share card and icons", () => {
  test("points at an og image that actually resolves", async ({ page, request }) => {
    await page.goto("/");

    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      "https://rainzhang.me/og.png"
    );
    await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute(
      "content",
      "1200"
    );
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      "content",
      "summary_large_image"
    );

    // The tag carries the deployed URL; check the file this build serves.
    const served = await request.get("/og.png");
    expect(served.status()).toBe(200);
    expect(served.headers()["content-type"]).toContain("image/png");
  });

  test("declares both themes and a home-screen icon", async ({ page, request }) => {
    await page.goto("/");

    const light = page.locator('meta[name="theme-color"][media="(prefers-color-scheme: light)"]');
    const dark = page.locator('meta[name="theme-color"][media="(prefers-color-scheme: dark)"]');
    await expect(light).toHaveAttribute("content", "#f7f5ef");
    await expect(dark).toHaveAttribute("content", "#1b1a17");
    await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute(
      "content",
      "light dark"
    );

    const href = await page.locator('link[rel="apple-touch-icon"]').getAttribute("href");
    expect(href).toBeTruthy();
    expect((await request.get(href as string)).status()).toBe(200);
  });

  test("describes the person in structured data", async ({ page }) => {
    await page.goto("/");

    const raw = await page.locator('script[type="application/ld+json"]').textContent();
    const data = JSON.parse(raw as string);

    expect(data["@type"]).toBe("Person");
    expect(data.name).toBe("Rain Zhang");
    expect(data.sameAs).toContain("https://github.com/rainzhang05");
  });
});

test.describe("crawling", () => {
  test("serves a robots.txt that points at the sitemap", async ({ request }) => {
    const response = await request.get("/robots.txt");
    expect(response.status()).toBe(200);

    const body = await response.text();
    expect(body).toContain("User-Agent: *");
    expect(body).toContain("Sitemap: https://rainzhang.me/sitemap.xml");
  });

  test("lists both languages in the sitemap", async ({ request }) => {
    const response = await request.get("/sitemap.xml");
    expect(response.status()).toBe(200);

    const body = await response.text();
    expect(body).toContain("<loc>https://rainzhang.me</loc>");
    expect(body).toContain("<loc>https://rainzhang.me/ja</loc>");
    expect(body).toContain('hreflang="ja"');
    expect(body).toContain('hreflang="x-default" href="https://rainzhang.me"');
    expect(body).toContain('hreflang="x-default" href="https://rainzhang.me/resume"');
    expect(body).not.toContain("rainzhang.me/en");
  });
});

test.describe("404", () => {
  test("answers an unknown path with the site's own page", async ({ page }) => {
    const response = await page.goto("/no-such-page");

    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "This page does not exist." })).toBeVisible();
    await expect(page.getByRole("link", { name: /Back to Rain Zhang/ })).toBeVisible();

    // A 404 must not leave the dev server unable to render the locale layouts.
    expect((await page.goto("/"))?.status()).toBe(200);
    expect((await page.goto("/ja"))?.status()).toBe(200);
  });

  test("has a title and a theme colour of its own", async ({ page }) => {
    await page.goto("/no-such-page");

    // No locale layout wraps this page, so nothing else would supply either:
    // the tab read as the raw address.
    await expect(page).toHaveTitle("Page not found — Rain Zhang");
    await expect(page.locator('meta[name="theme-color"]')).toHaveCount(2);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });

  for (const path of ["/no/such/page", "/index"]) {
    test(`answers ${path} the same way`, async ({ page }) => {
      const response = await page.goto(path);

      expect(response?.status()).toBe(404);
      await expect(page.getByRole("heading", { name: "This page does not exist." })).toBeVisible();
    });
  }

  test("looks like the rest of the site", async ({ page }) => {
    await page.goto("/no-such-page");

    // This global page supplies its own html/body, stylesheet and typeface.
    const styles = await page.evaluate(() => {
      const heading = document.querySelector("h1") as HTMLElement;
      return {
        font: getComputedStyle(heading).fontFamily,
        background: getComputedStyle(document.body).backgroundColor,
      };
    });

    expect(styles.font).toContain("albert");
    expect(styles.background).toBe("rgb(247, 245, 239)");
  });
});

test.describe("typeface", () => {
  test("draws a latin-ext character in Albert Sans rather than the fallback", async ({ page }) => {
    await page.goto("/");

    // The file is fetched only when a character asks for it, and for years none
    // could: it sat behind a fallback face that has every Latin glyph.
    await page.evaluate(() => {
      const probe = document.createElement("span");
      probe.textContent = "Łódź";
      document.body.append(probe);
    });

    await expect
      .poll(() =>
        page.evaluate(
          () => [...document.fonts].find((face) => /albertExt/.test(face.family))?.status
        )
      )
      .toBe("loaded");
  });
});

test.describe("Japanese typeface", () => {
  test("names the pinned Hiragino family ahead of the system's own", async ({ page }) => {
    await page.goto("/ja");

    const family = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
    expect(family).toContain("Hiragino Sans Pinned");
    expect(family.indexOf("Hiragino Sans Pinned")).toBeLessThan(family.indexOf("system-ui"));
    expect(family.indexOf("Hiragino Sans Pinned")).toBeGreaterThan(family.indexOf("albert"));
  });

  test("draws medium with a face of its own on a Mac", async ({ page }) => {
    // Hiragino Sans is an Apple system font: on any other machine none of the
    // three faces can load, the family does not exist, and the reader's own
    // Japanese face is used instead — which is what CI's Linux runners see.
    test.skip(process.platform !== "darwin", "Hiragino Sans ships with macOS only");
    await page.goto("/ja");
    await expect(page.locator("h1")).toBeVisible();

    const pinned = () =>
      page.evaluate(() =>
        [...document.fonts]
          .filter((face) => face.family.includes("Hiragino Sans Pinned"))
          .map((face) => `${face.weight}:${face.status}`)
      );

    // Regular for the prose, medium for the titles and labels: both in use on
    // this page, so both have to have been found on the machine.
    await expect.poll(pinned).toEqual(expect.arrayContaining(["400:loaded", "500:loaded"]));
  });
});

test.describe("skip link", () => {
  test("is the first thing in the tab order", async ({ page }) => {
    await page.goto("/");

    // Tab order for elements without a positive tabindex follows the DOM, and
    // WebKit only tabs to links when full keyboard access is switched on — so
    // assert the position rather than pressing Tab.
    const first = await page.evaluate(() => {
      const focusable = document.querySelectorAll<HTMLElement>(
        'a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
      );
      return focusable[0]?.getAttribute("href");
    });

    expect(first).toBe("#main");
  });

  test("stays out of the way until it is focused, then moves focus into main", async ({ page }) => {
    await page.goto("/");

    // sr-only clips the link to a 1px box rather than hiding it, so assert the
    // size the way the honeypot test does — toBeHidden() would not catch it.
    const skip = page.getByRole("link", { name: "Skip to content" });
    const clipped = await skip.boundingBox();
    expect(clipped?.height).toBeLessThan(4);

    await skip.focus();
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();

    const revealed = await skip.boundingBox();
    expect(revealed?.height).toBeGreaterThan(20);

    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
  });
});

test.describe("security headers", () => {
  test("sends a policy with every document response", async ({ page }) => {
    const response = await page.goto("/");
    const headers = response?.headers() ?? {};

    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(headers["content-security-policy"]).toContain("https://formspree.io");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["permissions-policy"]).toContain("geolocation=()");
  });
});
