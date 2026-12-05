import { expect, test } from "./fixtures";

/** The site's only interaction: rows that open in place. */
test.describe("disclosure rows", () => {
  test("opens and closes a project row", async ({ page }) => {
    await page.goto("/");

    const button = page.locator("#button-work-webauthn");
    const panel = page.locator("#panel-work-webauthn");

    await expect(button).toHaveAttribute("aria-expanded", "false");
    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(panel.getByText("Stack", { exact: true })).toBeVisible();

    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "false");
  });

  test("gives a finger more to press on the toggle than it draws", async ({ page }) => {
    await page.goto("/");
    const button = page.locator("#button-work-webauthn");
    // In one step, not a glide: the box below is read straight away.
    await button.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));

    const coarse = await page.evaluate(() => matchMedia("(pointer: coarse)").matches);
    const target = await button.evaluate((el) => {
      const after = getComputedStyle(el, "::after");
      return { content: after.content, height: after.height };
    });
    const drawn = (await button.boundingBox())!;

    // The toggle is drawn 32px tall either way; only what answers a press changes.
    expect(Math.round(drawn.height)).toBe(32);
    if (!coarse) {
      expect(target.content).toBe("none");
      return;
    }
    expect(target.height).toBe("44px");

    // A press that lands just under the drawn toggle, inside the stretched target.
    await page.touchscreen.tap(drawn.x + drawn.width / 2, drawn.y + drawn.height + 4);
    await expect(button).toHaveAttribute("aria-expanded", "true");
  });

  test("keeps only one project open at a time", async ({ page }) => {
    await page.goto("/");

    await page.locator("#button-work-webauthn").click();
    await expect(page.locator("#button-work-webauthn")).toHaveAttribute("aria-expanded", "true");

    await page.locator("#button-work-authenticator").click();
    await expect(page.locator("#button-work-authenticator")).toHaveAttribute(
      "aria-expanded",
      "true"
    );
    await expect(page.locator("#button-work-webauthn")).toHaveAttribute("aria-expanded", "false");
  });

  test("keeps closed panels out of the tab order", async ({ page }) => {
    await page.goto("/");

    const related = page.locator("#panel-exp-feitian button").first();
    await expect(related).toBeHidden();

    await page.locator("#button-exp-feitian").click();
    await expect(related).toBeVisible();
  });

  test("opens a related project from an experience and brings it into view", async ({ page }) => {
    await page.goto("/");

    await page.locator("#button-exp-feitian").click();
    const related = page.locator("#panel-exp-feitian button");

    // The authenticator first, then the developer platform, then the demo.
    await expect(related).toHaveText([
      "FIDO2 Software Authenticator",
      "WebAuthn Developer Platform",
      "Authentication Demo Platform",
    ]);

    await related.first().click();

    await expect(page.locator("#button-work-authenticator")).toHaveAttribute(
      "aria-expanded",
      "true"
    );
    await expect(page.locator("#row-work-authenticator")).toBeInViewport();
  });

  test("lands on a related project when another project above it is open", async ({ page }) => {
    await page.goto("/");

    // The tallest panel on the page, and above the row about to be asked for:
    // as it folds shut it carries every row below it up the page.
    await page.locator("#button-work-mnt-platform").click();
    await expect(page.locator("#panel-work-mnt-platform")).toHaveAttribute("data-open", "true");
    // Fully open before anything else moves, so what closes is the whole panel.
    await page.waitForFunction(() => {
      const panel = document.getElementById("panel-work-mnt-platform")!;
      return panel.getAnimations().length === 0 && panel.getBoundingClientRect().height > 400;
    });

    await page.locator("#button-exp-feitian").click();
    const related = page.locator("#panel-exp-feitian button", {
      hasText: "WebAuthn Developer Platform",
    });
    await expect(related).toBeVisible();

    // Put the button near the top of the screen, so the open project below it
    // is partly in view. That is the case that went wrong: a panel closing
    // below the fold is wound straight to its end, but the part of one still
    // on screen closes in its own time, after the scroll had been aimed.
    await related.evaluate((button) => {
      const root = document.documentElement;
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, button.getBoundingClientRect().top + window.scrollY - 40);
      root.style.scrollBehavior = "";
    });
    await expect(page.locator("#panel-work-mnt-platform")).toBeInViewport();

    await related.click();
    await expect(page.locator("#button-work-webauthn")).toHaveAttribute("aria-expanded", "true");

    // Wait for the panel above to finish closing and the page to stop moving,
    // so this reads where the reader was left rather than a frame on the way.
    await page.waitForFunction(() => {
      const w = window as unknown as { y?: number; still?: number };
      const closed =
        document.getElementById("panel-work-mnt-platform")!.getBoundingClientRect().height === 0;
      const y = Math.round(window.scrollY);
      w.still = closed && y === w.y ? (w.still ?? 0) + 1 : 0;
      w.y = y;
      return (w.still ?? 0) > 5;
    });

    // Where it was aimed, not merely somewhere on screen: 24px of air above
    // the row. Aimed at where the row *was*, the page stopped over a hundred
    // pixels past it and the title was above the top of the screen.
    const top = await page
      .locator("#row-work-webauthn")
      .evaluate((row) => row.getBoundingClientRect().top);
    expect(top).toBeGreaterThan(16);
    expect(top).toBeLessThan(32);
    await expect(page.locator("#title-work-webauthn")).toBeInViewport();

    // The button that was pressed is a screen away by now; focus goes with the reader.
    await expect(page.locator("#button-work-webauthn")).toBeFocused();

    // Anchoring is only held off while the panel closes, and is given back.
    await expect
      .poll(() => page.evaluate(() => document.documentElement.style.overflowAnchor), {
        timeout: 5000,
      })
      .toBe("");
  });

  test("still answers a mouse over its toggle", async ({ page }) => {
    // Hover is only for a pointer that can hover, so a tap does not leave it
    // behind. This is the other half: with a mouse it still has to be there.
    const hovers = await page.evaluate(
      () => matchMedia("(hover: hover) and (pointer: fine)").matches
    );
    test.skip(!hovers, "no hover hardware in this project");

    await page.goto("/");
    const toggle = page.locator("#button-work-travel");
    await toggle.scrollIntoViewIfNeeded();
    const colour = () => toggle.evaluate((el) => getComputedStyle(el).color);

    const resting = await colour();
    await toggle.hover();
    await expect.poll(colour).not.toBe(resting);
  });

  test("opens a short row and a tall row at the same speed", async ({ page }) => {
    await page.goto("/");

    /**
     * Opens a row, pauses its transition, and seeks it to fixed times: how far
     * it has come 30 and 60ms in, and how far it has left 100 and 200ms before
     * it stops. Seeking rather than sampling frames, so a slow machine cannot
     * make two rows look different.
     */
    const motion = (id: string) =>
      page.evaluate(async (id) => {
        const panel = document.getElementById("panel-" + id)!;
        const content = panel.firstElementChild!.firstElementChild!;
        document.getElementById("button-" + id)!.click();

        let rows: Animation | undefined;
        for (let i = 0; i < 100 && !rows; i++) {
          await new Promise((r) => setTimeout(r, 10));
          rows = panel
            .getAnimations()
            .find((a) => (a as CSSTransition).transitionProperty === "grid-template-rows");
        }
        rows!.pause();
        const end = Number(rows!.effect!.getComputedTiming().endTime);
        const height = content.scrollHeight;
        const at = (t: number) => {
          rows!.currentTime = t;
          return panel.getBoundingClientRect().height;
        };
        const result = {
          after30: at(30),
          after60: at(60),
          left200: height - at(end - 200),
          left100: height - at(end - 100),
        };
        rows!.finish();
        return result;
      }, id);

    // Wait for both rows to have measured themselves.
    await expect(page.locator("#panel-exp-feitian")).toHaveAttribute("style", /--panel-ease/);
    await expect(page.locator("#panel-work-mnt-platform")).toHaveAttribute("style", /--panel-ease/);

    const short = await motion("exp-feitian");
    const tall = await motion("work-mnt-platform");

    // The tall panel is about twice the height of the short one. When its
    // duration was simply in proportion, it trailed by over 20px after 60ms.
    for (const key of ["after30", "after60", "left200", "left100"] as const) {
      expect(Math.abs(short[key] - tall[key]), key).toBeLessThan(2);
    }
  });

  test("closes a tall row with no wait while its edge is below the fold", async ({ page }) => {
    await page.goto("/");
    const panel = page.locator("#panel-work-mnt-platform");
    await expect(panel).toHaveAttribute("style", /--panel-ease/);

    await page.locator("#button-work-mnt-platform").click();
    await expect
      .poll(() =>
        panel.evaluate(
          (el) => el.getBoundingClientRect().height - el.firstElementChild!.scrollHeight
        )
      )
      .toBeGreaterThan(-1);

    // Its row near the top of the screen, so the panel runs far past the fold.
    const edge = await page.evaluate(async () => {
      const row = document.getElementById("row-work-mnt-platform")!;
      const panel = document.getElementById("panel-work-mnt-platform")!;
      window.scrollTo({
        top: window.scrollY + row.getBoundingClientRect().top - 100,
        behavior: "instant",
      });
      await new Promise((r) => setTimeout(r, 200));
      const fold = document.documentElement.clientHeight;
      const before = panel.getBoundingClientRect().bottom - fold;

      document.getElementById("button-work-mnt-platform")!.click();
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      return { before, after: panel.getBoundingClientRect().bottom - fold };
    });

    // It started well below the fold, and two frames in it is already on screen
    // rather than still travelling where nobody can see it.
    expect(edge.before).toBeGreaterThan(200);
    expect(edge.after).toBeLessThanOrEqual(1);
  });

  test("keeps the clicked row in place when the open row above it closes", async ({ page }) => {
    await page.goto("/");
    const above = page.locator("#panel-work-mnt-platform");
    await expect(above).toHaveAttribute("style", /--panel-ease/);

    await page.locator("#button-work-mnt-platform").click();
    await expect
      .poll(() =>
        above.evaluate(
          (el) => el.getBoundingClientRect().height - el.firstElementChild!.scrollHeight
        )
      )
      .toBeGreaterThan(-1);

    const drift = await page.evaluate(async () => {
      const row = document.getElementById("row-work-authenticator")!;
      window.scrollTo({
        top: window.scrollY + row.getBoundingClientRect().top - 300,
        behavior: "instant",
      });
      await new Promise((r) => setTimeout(r, 200));
      const start = row.getBoundingClientRect().top;

      document.getElementById("button-work-authenticator")!.click();
      let worst = 0;
      const t0 = performance.now();
      await new Promise<void>((done) => {
        const frame = () => {
          worst = Math.max(worst, Math.abs(row.getBoundingClientRect().top - start));
          if (performance.now() - t0 < 1000) requestAnimationFrame(frame);
          else done();
        };
        requestAnimationFrame(frame);
      });
      return worst;
    });

    // Without the hold, the panel above collapsing carried it 900px off the top.
    expect(drift).toBeLessThanOrEqual(3);
    await expect(page.locator("#button-work-authenticator")).toHaveAttribute(
      "aria-expanded",
      "true"
    );
  });

  test("keeps the clicked row in place when the panel closing above it is off screen", async ({
    page,
  }) => {
    await page.goto("/");
    const above = page.locator("#panel-work-mnt-platform");
    await expect(above).toHaveAttribute("style", /--panel-ease/);

    await page.locator("#button-work-mnt-platform").click();
    await expect
      .poll(() =>
        above.evaluate(
          (el) => el.getBoundingClientRect().height - el.firstElementChild!.scrollHeight
        )
      )
      .toBeGreaterThan(-1);

    const result = await page.evaluate(async () => {
      const frame = () => new Promise((r) => requestAnimationFrame(r));
      const panel = document.getElementById("panel-work-mnt-platform")!;
      // The row after next: the next one starts just under the panel, off screen too.
      const row = document.getElementById("row-work-webauthn")!;
      // The closing panel's bottom edge 150px above the top of the screen. Here
      // the browser's own anchoring would give back the same height the hold does.
      window.scrollTo({
        top: window.scrollY + panel.getBoundingClientRect().bottom + 150,
        behavior: "instant",
      });
      // At rest before the click: two frames without movement.
      for (let still = 0, y = -1; still < 2; y = window.scrollY) {
        await frame();
        still = window.scrollY === y ? still + 1 : 0;
      }
      const anchor = [document.documentElement, document.body].map((el) => el.style.overflowAnchor);
      const start = row.getBoundingClientRect().top;

      document.getElementById("button-work-webauthn")!.click();
      let worst = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 1000) {
        await frame();
        worst = Math.max(worst, Math.abs(row.getBoundingClientRect().top - start));
      }
      return { start, worst, anchor, closed: panel.getBoundingClientRect().height === 0 };
    });

    // On screen when clicked, and still where it was on every frame until the panel had closed.
    expect(result.start).toBeGreaterThan(0);
    expect(result.closed).toBe(true);
    expect(result.worst).toBeLessThanOrEqual(3);
    await expect(page.locator("#button-work-webauthn")).toHaveAttribute("aria-expanded", "true");

    // Anchoring is given back on both elements once the hold ends.
    await expect
      .poll(
        () =>
          page.evaluate(() =>
            [document.documentElement, document.body].map((el) => el.style.overflowAnchor)
          ),
        { timeout: 5000 }
      )
      .toEqual(result.anchor);
  });

  test("is operable from the keyboard", async ({ page }) => {
    await page.goto("/");

    const button = page.locator("#button-exp-mnt");
    await button.focus();
    await page.keyboard.press("Enter");

    await expect(button).toHaveAttribute("aria-expanded", "true");
  });
});
