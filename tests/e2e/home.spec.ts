import { expect, test } from "./fixtures";

test.describe("home", () => {
  test("renders the page with one h1 and every section", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toContainText("Hello, I’m Rain Zhang");

    for (const id of ["experience", "work", "background", "contact"]) {
      await expect(page.locator(`section#${id}`)).toBeVisible();
    }
  });

  test("is English at the canonical root", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("html")).toHaveAttribute("data-locale", "en");
  });

  test("redirects /en to the canonical root", async ({ page }) => {
    await page.goto("/en");

    expect(new URL(page.url()).pathname).toBe("/");
  });

  test("shows content without waiting on JavaScript", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/");

    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("section#experience")).toBeVisible();
    await context.close();
  });

  test("opens every row and drops the dead controls when scripts are off", async ({ browser }) => {
    // Nothing can open a row without a script, and what a panel holds is the
    // detail the page is for — so it is all open, as on paper, and a control
    // only a script could answer is not drawn.
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/");

    await expect(page.locator("#panel-exp-mnt")).toBeVisible();
    await expect(page.locator("#panel-work-webauthn")).toBeVisible();
    // The screenshot is the panel's first image; the rest are technology marks.
    await expect(page.locator("#panel-work-webauthn img").first()).toBeVisible();

    await expect(page.locator("#button-exp-mnt")).toBeHidden();
    await expect(page.getByRole("radiogroup", { name: "Theme" })).toBeHidden();
    await expect(page.getByRole("button", { name: "Copy email" })).toBeHidden();
    await expect(page.getByRole("button", { name: "Menu", exact: true })).toBeHidden();
    await expect(page.getByText("Related work")).toHaveCount(2);
    await expect(page.getByText("Related work").first()).toBeHidden();

    // What needs no script stays: the form posts natively.
    await expect(page.getByRole("button", { name: "Send message" })).toBeVisible();
    await context.close();
  });

  test("logs no console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));

    await page.goto("/");
    await page.waitForLoadState("networkidle");

    expect(errors).toEqual([]);
  });

  test("titles and describes itself for search engines", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/Rain Zhang/);
    const description = page.locator('meta[name="description"]');
    await expect(description).toHaveAttribute("content", /.+/);
  });
});
