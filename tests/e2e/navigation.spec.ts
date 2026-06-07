import { test, expect } from "@playwright/test";

/**
 * Navigation E2E tests.
 * Verifies that each page loads correctly and the header nav functions.
 */

const PAGES = [
  { name: "Home", path: "/", headingPattern: /crafting/i },
  { name: "Experience", path: "/experience", headingPattern: /experience/i },
  { name: "Skills", path: "/skills", headingPattern: /skills/i },
  { name: "Projects", path: "/projects", headingPattern: /projects/i },
  { name: "Contact", path: "/contact", headingPattern: /connect/i },
] as const;

test.describe("Page Navigation", () => {
  test("homepage loads with hero heading", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Senior Frontend Engineer/i);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  for (const { name, path, headingPattern } of PAGES) {
    test(`${name} page loads and has main heading`, async ({ page }) => {
      await page.goto(path);
      const heading = page.getByRole("heading", { level: 2 }).filter({ hasText: headingPattern });
      await expect(heading.first()).toBeVisible({ timeout: 8_000 });
    });
  }

  test("desktop header contains all navigation links", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main navigation" });
    await expect(nav).toBeVisible();

    for (const { name } of PAGES) {
      await expect(nav.getByRole("link", { name })).toBeVisible();
    }
  });

  test("clicking Experience nav link navigates to /experience", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "Experience" })
      .click();
    await expect(page).toHaveURL("/experience");
  });

  test("clicking Skills nav link navigates to /skills", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "Skills" })
      .click();
    await expect(page).toHaveURL("/skills");
  });

  test("clicking Projects nav link navigates to /projects", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "Projects" })
      .click();
    await expect(page).toHaveURL("/projects");
  });

  test("site footer renders with GitHub and LinkedIn links", async ({ page }) => {
    await page.goto("/");
    const footer = page.getByRole("contentinfo");
    await expect(footer).toBeVisible();
    await expect(footer.getByRole("link", { name: /github/i })).toBeVisible();
    await expect(footer.getByRole("link", { name: /linkedin/i })).toBeVisible();
  });
});
