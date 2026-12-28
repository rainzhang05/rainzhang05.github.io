import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

/**
 * The projects: a picture each, two to a line from 768px, and details that
 * open under the pair.
 */
const WIDE = { width: 1280, height: 860 };

/** Every panel has measured itself, and the section has finished arriving. */
async function open(page: Page, path = "/") {
  await page.goto(path);
  await expect(page.locator("#panel-work-travel")).toHaveAttribute("style", /--panel-ease/);
  await page.waitForFunction(() =>
    document
      .getElementById("work")!
      .getAnimations()
      .every((a) => a.playState === "finished")
  );
}

/** Nothing on the page is moving: not a panel, and not the page under it. */
const atRest = (page: Page) =>
  page.waitForFunction(() => {
    const w = window as unknown as { __y?: number; __still?: number };
    const moving = [...document.querySelectorAll(".work-panel")].some((panel) =>
      panel.getAnimations().some((a) => a.playState === "running")
    );
    const y = Math.round(window.scrollY);
    w.__still = !moving && y === w.__y ? (w.__still ?? 0) + 1 : 0;
    w.__y = y;
    return w.__still > 5;
  });

test.describe("a pair of projects", () => {
  test("sets every line of one card level with the other's", async ({ page }) => {
    await open(page);

    for (const path of ["/", "/ja"]) {
      await page.goto(path);
      for (const width of [768, 834, 1280]) {
        await page.setViewportSize({ width, height: 900 });
        const uneven = await page.evaluate(() => {
          const tops = (card: Element) =>
            [".work-tile", "h3", ".tabular", "p", ":scope > div:nth-last-child(2)", "button"].map(
              (part) => Math.round(card.querySelector(part)!.getBoundingClientRect().top)
            );
          const cards = [...document.querySelectorAll("#work article")];
          const pairs = cards
            .filter((_, i) => i % 2 === 0)
            .map((card, i) => [card, cards[i * 2 + 1]]);
          return pairs.filter(([a, b]) => String(tops(a)) !== String(tops(b))).map(([a]) => a.id);
        });
        // A longer title, a longer summary or a second line of links on one
        // side moves what is under it on both.
        expect(uneven, `${path} at ${width}px`).toEqual([]);
      }
    }
  });

  test("swaps its details where they stand", async ({ page }) => {
    await page.setViewportSize(WIDE);
    await open(page);
    await page.locator("#button-work-mnt-platform").click();
    await atRest(page);

    const swap = await page.evaluate(async () => {
      const [from, to] = ["mnt-platform", "webauthn"].map(
        (id) => document.getElementById("panel-work-" + id)!
      );
      const below = document.getElementById("row-work-authenticator")!;
      const y = (el: Element) => el.getBoundingClientRect().top + window.scrollY;
      const start = { panel: y(from), below: y(below) };
      const seen: number[] = [];
      const places: number[] = [];

      document.getElementById("button-work-webauthn")!.click();
      const t0 = performance.now();
      while (performance.now() - t0 < 1200) {
        await new Promise((r) => requestAnimationFrame(r));
        seen.push(y(below));
        places.push(y(to));
      }
      return {
        start,
        end: seen[seen.length - 1],
        highest: Math.min(...seen),
        lowest: Math.max(...seen),
        strayed: Math.max(...places.map((p) => Math.abs(p - start.panel))),
        shut: from.getBoundingClientRect().height,
      };
    });

    // The new words stand where the old ones did, from the first frame.
    expect(swap.strayed).toBeLessThanOrEqual(1);
    expect(swap.shut).toBe(0);
    // And what is below goes straight from its old place to its new one. Each
    // opening from nothing, it rose 300px to meet the pair and was pushed back.
    expect(swap.highest).toBeGreaterThanOrEqual(Math.min(swap.start.below, swap.end) - 2);
    expect(swap.lowest).toBeLessThanOrEqual(Math.max(swap.start.below, swap.end) + 2);
  });

  test("shows both its details, one under the other, where no script runs", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: WIDE });
    const page = await context.newPage();
    await page.goto("/");

    const boxes = await page.locator(".work-panel").evaluateAll((panels) =>
      panels.map((el) => {
        const { top, bottom, height } = el.getBoundingClientRect();
        return { top, bottom, height };
      })
    );
    for (const [i, box] of boxes.entries()) {
      expect(box.height, `panel ${i}`).toBeGreaterThan(200);
      // Within a pixel: Firefox reports edges that touch as a hair apart.
      if (i > 0) expect(box.top, `panel ${i}`).toBeGreaterThanOrEqual(boxes[i - 1].bottom - 1);
    }
    await context.close();
  });
});

test.describe("a project's picture", () => {
  for (const [name, viewport] of [
    ["a laptop", { width: 1440, height: 790 }],
    ["a phone", { width: 390, height: 664 }],
  ] as const) {
    test(`opens the project and brings its details into view on ${name}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await open(page);
      const id = "work-authenticator";
      // The picture in full view, at the foot of the screen, which leaves the
      // toggle and everything it opens below the fold.
      const before = await page.evaluate((id) => {
        const tile = document.querySelector(`#row-${id} .work-tile`)!;
        const { bottom } = tile.getBoundingClientRect();
        window.scrollBy({
          top: bottom - document.documentElement.clientHeight + 8,
          behavior: "instant",
        });
        const { top } = document.getElementById("panel-" + id)!.getBoundingClientRect();
        return top - document.documentElement.clientHeight;
      }, id);
      expect(before, "the details would open out of sight").toBeGreaterThan(0);

      await page.locator(`#row-${id} .work-tile`).click();
      await expect(page.locator(`#button-${id}`)).toHaveAttribute("aria-expanded", "true");
      await atRest(page);

      const after = await page.evaluate((id) => {
        const top = (el: string) => document.getElementById(el)!.getBoundingClientRect().top;
        return {
          details: top("panel-" + id) / document.documentElement.clientHeight,
          title: top("title-" + id),
        };
      }, id);
      // They start half-way down the screen, under the project's own name.
      expect(after.details).toBeGreaterThan(0.45);
      expect(after.details).toBeLessThan(0.55);
      expect(after.title).toBeGreaterThan(20);

      // Pressed again it closes, and the page stays where it is.
      const y = await page.evaluate(() => window.scrollY);
      await page.locator(`#title-${id}`).evaluate((title, id) => {
        title.closest("article")!.querySelector<HTMLElement>(".work-tile")!.click();
        return id;
      }, id);
      await expect(page.locator(`#button-${id}`)).toHaveAttribute("aria-expanded", "false");
      await atRest(page);
      expect(await page.evaluate(() => window.scrollY)).toBe(y);
    });
  }

  test("does the same while a project above it is closing", async ({ page }) => {
    await page.setViewportSize(WIDE);
    await open(page);
    await page.locator("#button-work-mnt-platform").click();
    await atRest(page);

    await page.evaluate(() => {
      const tile = document.querySelector("#row-work-site .work-tile")!;
      const { bottom } = tile.getBoundingClientRect();
      window.scrollBy({
        top: bottom - document.documentElement.clientHeight + 8,
        behavior: "instant",
      });
    });
    await page.locator("#row-work-site .work-tile").click();
    await expect(page.locator("#button-work-site")).toHaveAttribute("aria-expanded", "true");
    await atRest(page);

    // Two reasons to scroll, one balance: 700px given back for the panel that
    // closed, less the distance the picture asked for.
    const details = await page.evaluate(
      () =>
        document.getElementById("panel-work-site")!.getBoundingClientRect().top /
        document.documentElement.clientHeight
    );
    expect(details).toBeGreaterThan(0.45);
    expect(details).toBeLessThan(0.55);
  });

  test("goes where the last picture asked when a second is pressed on the way", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 790 });
    await open(page);

    const details = await page.evaluate(async () => {
      const tile = (id: string) => document.querySelector<HTMLElement>(`#row-${id} .work-tile`)!;
      const { bottom } = tile("work-authenticator").getBoundingClientRect();
      window.scrollBy({
        top: bottom - document.documentElement.clientHeight + 8,
        behavior: "instant",
      });
      tile("work-authenticator").click();
      // Part of the way there: it takes about 600ms.
      await new Promise((r) => setTimeout(r, 150));
      tile("work-demo").click();
      return new Promise<number>((done) =>
        setTimeout(
          () =>
            done(
              document.getElementById("panel-work-demo")!.getBoundingClientRect().top /
                document.documentElement.clientHeight
            ),
          1500
        )
      );
    });

    // The first glide stops when the second starts, or the two add up and the
    // details end well above the middle of the screen.
    expect(details).toBeGreaterThan(0.45);
    expect(details).toBeLessThan(0.55);
  });

  test("moves nothing when the details are already in view", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 1400 });
    await open(page);

    const y = await page.evaluate(() => {
      const row = document.getElementById("row-work-authenticator")!;
      window.scrollBy({ top: row.getBoundingClientRect().top, behavior: "instant" });
      return window.scrollY;
    });
    await page.locator("#row-work-authenticator .work-tile").click();
    await atRest(page);
    expect(await page.evaluate(() => window.scrollY)).toBe(y);
  });

  test("answers a mouse, and its toggle answers with it", async ({ page }) => {
    const hovers = await page.evaluate(
      () => matchMedia("(hover: hover) and (pointer: fine)").matches
    );
    test.skip(!hovers, "no hover hardware in this project");

    await open(page);
    const toggle = page.locator("#button-work-webauthn");
    const colour = () => toggle.evaluate((el) => getComputedStyle(el).color);
    const resting = await colour();

    await page.locator("#row-work-webauthn .work-tile").hover();
    await expect.poll(colour).not.toBe(resting);
  });

  test("is a sheet turned in an open corner, with nothing drawn round it", async ({ page }) => {
    await open(page);

    for (const width of [1280, 820, 390]) {
      await page.setViewportSize({ width, height: 860 });
      const sheets = await page.locator(".work-tile").evaluateAll((tiles) =>
        tiles.map((tile) => {
          const column = tile.getBoundingClientRect();
          const el = tile.querySelector(".work-sheet")!;
          const sheet = el.getBoundingClientRect();
          const lines = [getComputedStyle(tile), getComputedStyle(el)];
          return {
            across: (sheet.left - column.left) / column.width,
            down: sheet.top - column.top,
            past: sheet.right - column.right,
            foot: column.bottom - sheet.bottom,
            turned: lines[1].transform.startsWith("matrix3d"),
            ground: lines[0].backgroundColor,
            border: lines.map((style) => parseFloat(style.borderTopWidth)),
            outline: lines[1].outlineColor,
          };
        })
      );

      expect(sheets).toHaveLength(6);
      for (const sheet of sheets) {
        const at = `at ${width}px`;
        expect(sheet.turned, at).toBe(true);
        // Enough of a corner to read as meant, and an end where the column ends.
        expect(sheet.across, at).toBeGreaterThan(0.09);
        expect(sheet.down, at).toBeGreaterThan(14);
        expect(Math.abs(sheet.past), at).toBeLessThan(4);
        expect(sheet.foot, at).toBeGreaterThan(8);
        // No box and no colour: the page shows through the corner.
        expect(sheet.ground).toBe("rgba(0, 0, 0, 0)");
        expect(sheet.border).toEqual([0, 0]);
        expect(sheet.outline).toBe("rgba(0, 0, 0, 0)");
      }
    }
  });

  test("opens from the sheet and not from the empty corner beside it", async ({ page }) => {
    await open(page);
    const toggle = page.locator("#button-work-demo");
    const tile = page.locator("#row-work-demo .work-tile");
    await tile.scrollIntoViewIfNeeded();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");

    const box = (await tile.boundingBox())!;
    await page.mouse.click(box.x + 6, box.y + 6);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
  });

  test("turns toward a pointer, unless less motion is asked for", async ({ page }) => {
    const hovers = await page.evaluate(
      () => matchMedia("(hover: hover) and (pointer: fine)").matches
    );
    test.skip(!hovers, "no hover hardware in this project");

    const sheet = page.locator("#row-work-webauthn .work-sheet");
    const pose = () => sheet.evaluate((el) => getComputedStyle(el).transform);
    for (const reducedMotion of ["no-preference", "reduce"] as const) {
      await page.emulateMedia({ reducedMotion });
      await open(page);
      const resting = await pose();
      await sheet.hover();
      if (reducedMotion === "reduce") {
        await page.waitForTimeout(400);
        expect(await pose()).toBe(resting);
      } else {
        await expect.poll(pose).not.toBe(resting);
      }
      await page.mouse.move(0, 0);
    }
  });

  test("has an edge for whoever asks for more contrast", async ({ page }) => {
    await page.emulateMedia({ contrast: "more" });
    await open(page);

    const edges = await page
      .locator(".work-sheet")
      .evaluateAll((sheets) => sheets.map((el) => getComputedStyle(el).outlineColor));
    expect(edges).toHaveLength(6);
    for (const edge of edges) expect(edge).not.toBe("rgba(0, 0, 0, 0)");
  });

  test("is drawn with strokes that survive a forced palette", async ({ page, browserName }) => {
    test.skip(browserName === "webkit", "WebKit has no forced colours to emulate");
    await page.emulateMedia({ forcedColors: "active" });
    await open(page);

    const strokes = await page
      .locator("#row-work-authenticator .work-tile ol [aria-hidden]")
      .evaluateAll((marks) =>
        marks.map((el) => {
          const style = getComputedStyle(el);
          return { width: parseFloat(style.borderLeftWidth), colour: style.borderLeftColor };
        })
      );
    // Three rings and the two lines between them, every one of them a border.
    expect(strokes).toHaveLength(5);
    const ground = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    for (const stroke of strokes) {
      expect(stroke.width).toBeGreaterThan(0);
      expect(stroke.colour).not.toBe(ground);
    }
  });
});

test.describe("on paper", () => {
  test("each project is whole, with its details straight after it", async ({ page }) => {
    // Letter at 14mm margins, and the width at which a screen shows two to a line.
    for (const width of [710, 816]) {
      await page.setViewportSize({ width, height: 1056 });
      await page.goto("/");
      await page.emulateMedia({ media: "print" });

      const projects = await page.locator("#work li.work-item").evaluateAll((items) =>
        items.map((item) => {
          const card = item.querySelector("article")!;
          const box = (el: Element) => el.getBoundingClientRect();
          return {
            whole: getComputedStyle(card).breakInside,
            card: box(card).bottom,
            details: box(item.querySelector(".work-panel")!).top,
            end: box(item).bottom,
            start: box(item).top,
            beside:
              box(card.querySelector("h3")!).left >= box(card.querySelector(".work-tile")!).right,
            sheet: getComputedStyle(card.querySelector(".work-sheet")!).transform,
          };
        })
      );
      expect(projects).toHaveLength(6);
      for (const [i, project] of projects.entries()) {
        expect(project.whole).toBe("avoid");
        expect(project.beside, "the picture beside the words").toBe(true);
        expect(project.sheet, "paper is flat").toBe("none");
        expect(project.details).toBeGreaterThanOrEqual(project.card - 1);
        if (i > 0) expect(project.start).toBeGreaterThanOrEqual(projects[i - 1].end - 1);
      }

      // Nothing to navigate, switch or fill in.
      await expect(page.getByRole("navigation", { name: "Primary" })).toBeHidden();
      await expect(page.locator("form")).toBeHidden();
      await page.emulateMedia({ media: null });
    }
  });
});
