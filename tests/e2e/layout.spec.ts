import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

/**
 * The page stands on two lines: labels on one, everything they label on the
 * other, from the header to the footer. Before that the header, the first
 * screen, the rows, the contact section and the footer each had columns of
 * their own, and the page had eight left edges where it now has two.
 */
async function edges(page: Page) {
  return page.evaluate(() => {
    // Where the words start, and not the boxes around them: a line of facts
    // stands in a box 4px wider than itself.
    const left = (el: Element | null | undefined) => {
      if (!el) return null;
      const text = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, (node) =>
        node.textContent?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
      );
      const first = text.nextNode();
      if (!first) return Math.round(el.getBoundingClientRect().left);
      const range = document.createRange();
      range.selectNodeContents(first);
      return Math.round(range.getClientRects()[0]?.left ?? el.getBoundingClientRect().left);
    };
    const drawn = (el: Element) => el.getClientRects().length > 0;
    const pairs = [...document.querySelectorAll("main *, footer *")].filter(
      (el) =>
        getComputedStyle(el).display === "grid" &&
        el.classList.contains("md:grid-cols-lines") &&
        drawn(el)
    );
    return {
      wordmark: left(document.querySelector("header a")),
      nav: left(document.querySelector("header nav a")),
      headline: left(document.querySelector("h1")),
      headings: [...document.querySelectorAll("main h2")].map(left),
      labels: pairs
        .map((el) => el.children[0])
        .filter((el) => el.textContent?.trim())
        .map(left),
      contents: pairs.map((el) => Math.round(el.children[1].getBoundingClientRect().left)),
    };
  });
}

test.describe("the two lines", () => {
  for (const path of ["/", "/ja"]) {
    test(`carry everything from the header to the footer at ${path}`, async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.goto(path);
      // A row open as well: a panel's labels and paragraphs stand on them too.
      await page.locator("#button-work-webauthn").click();
      await expect(page.locator("#panel-work-webauthn img").first()).toBeVisible();

      for (const width of [1280, 1000]) {
        await page.setViewportSize({ width, height: 900 });
        const found = await edges(page);
        const near = (value: number | null, line: number | null) =>
          value !== null && line !== null && Math.abs(value - line) <= 1;

        expect(found.contents.length, "rows on the page").toBeGreaterThan(25);
        expect(near(found.nav, found.headline), `links on the content line at ${width}`).toBe(true);
        const line = found.contents[0];
        expect(near(found.headline, line)).toBe(true);
        expect(found.contents.filter((x) => !near(x, line))).toEqual([]);
        expect(
          [...found.labels, ...found.headings].filter((x) => !near(x, found.wordmark))
        ).toEqual([]);
      }
    });
  }

  test("fold into one below 768px", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const { wordmark, headline, contents } = await edges(page);
    expect(headline).toBe(wordmark);
    expect(contents.filter((x) => x !== wordmark)).toEqual([]);
  });

  test("keep every label on one line, in either language", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });

    for (const path of ["/", "/ja"]) {
      await page.goto(path);
      const wrapped = await page.evaluate(() =>
        [...document.querySelectorAll("main *, footer *")]
          .filter((el) => el.classList.contains("md:grid-cols-lines") && el.id !== "intro")
          .map((el) => el.children[0].firstElementChild)
          .filter((el): el is HTMLElement => el instanceof HTMLElement && el.offsetHeight > 30)
          .map((el) => el.textContent)
      );
      expect(wrapped, path).toEqual([]);
    }
  });
});

test.describe("the header", () => {
  test("sets every word of itself on one line from the width it first appears", async ({
    page,
  }) => {
    // At 768px the name used to break in two, and 日本語 inside its own pill.
    await page.goto("/");

    for (const width of [768, 820, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      const tall = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>("header a")]
          .filter((el) => el.getClientRects().length > 0)
          .filter((el) => {
            const range = document.createRange();
            range.selectNodeContents(el);
            return new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size > 1;
          })
          .map((el) => el.textContent)
      );
      expect(tall, `at ${width}px`).toEqual([]);
    }
  });
});

test.describe("a row's last line", () => {
  test("does not move when the row is opened", async ({ page }) => {
    for (const path of ["/", "/ja"]) {
      await page.goto(path);
      const toggle = page.locator("#button-work-authenticator");
      const link = page.locator("#row-work-authenticator a").first();
      const at = async () => ({
        toggle: (await toggle.boundingBox())!.width,
        link: (await link.boundingBox())!.x,
      });

      const before = await at();
      await toggle.click();
      await expect(toggle).toHaveAttribute("aria-expanded", "true");
      expect(await at(), path).toEqual(before);
    }
  });
});

test.describe("under a finger", () => {
  test("no control's target reaches into another's", async ({ page }) => {
    // Every small control is stretched to 44px for a finger. Where the links
    // of a row wrap, the second line has to stand clear of the first, or a
    // press just under "Show details" opens the repository instead.
    for (const path of ["/", "/ja", "/resume"]) {
      await page.goto(path);
      const coarse = await page.evaluate(() => matchMedia("(pointer: coarse)").matches);
      test.skip(!coarse, "a mouse gets the size that is drawn");

      const clashes = await page.evaluate(() => {
        const controls = [...document.querySelectorAll<HTMLElement>(".hit-y")]
          .filter((el) => el.getClientRects().length > 0 && !el.closest("[data-open=false]"))
          .map((el) => {
            const box = el.getBoundingClientRect();
            const grown = parseFloat(getComputedStyle(el, "::after").height) || box.height;
            const middle = box.top + box.height / 2;
            const reach = Math.max(grown, box.height) / 2;
            return { name: el.textContent?.trim(), box, top: middle - reach, end: middle + reach };
          });
        return controls.flatMap((a, i) =>
          controls
            .slice(i + 1)
            .filter((b) => a.box.left < b.box.right - 1 && b.box.left < a.box.right - 1)
            .filter((b) => a.top < b.end - 1 && b.top < a.end - 1)
            .map((b) => `${a.name} / ${b.name}`)
        );
      });
      expect(clashes, path).toEqual([]);
    }
  });
});

test.describe("the resume", () => {
  test("shares its edges with the header, at every width with two columns", async ({ page }) => {
    await page.goto("/resume");

    for (const width of [768, 1024, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      const box = await page.evaluate(() => {
        const rect = (selector: string) =>
          document.querySelector(selector)!.getBoundingClientRect();
        const contact = rect("main > header > :nth-child(2)");
        return {
          header: [rect("header").left, rect("header").right].map(Math.round),
          main: [rect("main").left, rect("main").right].map(Math.round),
          // Beside the name, not under it, and against the right-hand edge.
          contact: Math.round(contact.right),
          beside: contact.top < rect("main h1").bottom,
        };
      });

      expect(box.main, `at ${width}px`).toEqual(box.header);
      expect(box.contact, `at ${width}px`).toBe(box.header[1]);
      expect(box.beside, `at ${width}px`).toBe(true);
    }
  });

  test("gives every address in the masthead 24px to press", async ({ page }) => {
    // Three lines of links one on top of the other, in caption type: at the
    // type's own 19.5px each was under the least a target may be (WCAG 2.5.8).
    await page.goto("/resume");
    const links = page.locator("main > header").getByRole("link");
    await expect(links).toHaveCount(6);

    for (const link of await links.all()) {
      const { height } = (await link.boundingBox())!;
      expect(height, (await link.textContent()) ?? "").toBeGreaterThanOrEqual(24);
    }
  });

  test("prints as a document, with no button and no trace of the sidebar", async ({ page }) => {
    // A sheet of Letter is 816px, which is past the width that gives the
    // skills their indent and their rule on a screen.
    await page.setViewportSize({ width: 816, height: 1056 });
    await page.goto("/resume");
    await page.emulateMedia({ media: "print" });

    await expect(page.getByRole("link", { name: "Download PDF" })).toBeHidden();
    const aside = await page.locator("main aside").evaluate((el) => {
      const style = getComputedStyle(el);
      return { indent: style.paddingLeft, rule: style.borderLeftWidth };
    });
    expect(aside).toEqual({ indent: "0px", rule: "0px" });
  });
});
