import { test, expect } from "@playwright/test";

/**
 * Contact Form E2E tests.
 * Verifies client-side validation, API submission, and success/error states.
 */

test.describe("Contact Form", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/contact");
  });

  test("contact page renders the form with all required fields", async ({ page }) => {
    await expect(page.getByRole("form", { name: "Contact form" })).toBeVisible();
    await expect(page.getByLabel("Name")).toBeVisible();
    await expect(page.getByLabel("Email")).toBeVisible();
    await expect(page.getByLabel("Subject")).toBeVisible();
    await expect(page.getByLabel("Message")).toBeVisible();
    await expect(page.getByRole("button", { name: /send message/i })).toBeVisible();
  });

  test("shows validation errors when submitted empty", async ({ page }) => {
    await page.getByRole("button", { name: /send message/i }).click();
    await expect(page.getByRole("alert").first()).toBeVisible({ timeout: 3_000 });
  });

  test("shows email validation error for invalid email", async ({ page }) => {
    await page.getByLabel("Name").fill("Test User");
    await page.getByLabel("Email").fill("not-an-email");
    await page.getByLabel("Subject").fill("Test Subject");
    await page.getByLabel("Message").fill("This is a test message for validation.");
    await page.getByRole("button", { name: /send message/i }).click();
    const emailError = page.getByText(/valid email/i);
    await expect(emailError).toBeVisible({ timeout: 3_000 });
  });

  test("submits successfully with valid data", async ({ page }) => {
    await page.route("/api/contact", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ success: true, message: "Your message has been received." }),
      });
    });

    await page.getByLabel("Name").fill("Jane Developer");
    await page.getByLabel("Email").fill("jane@example.com");
    await page.getByLabel("Subject").fill("Project Enquiry");
    await page.getByLabel("Message").fill("Hi! I'd love to discuss a potential collaboration.");
    await page.getByRole("button", { name: /send message/i }).click();

    await expect(page.getByRole("status")).toBeVisible({ timeout: 5_000 });
    await expect(page.getByText(/received/i)).toBeVisible();
  });

  test("displays error state on API failure", async ({ page }) => {
    await page.route("/api/contact", async (route) => {
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ success: false, error: "Internal server error" }),
      });
    });

    await page.getByLabel("Name").fill("Jane Developer");
    await page.getByLabel("Email").fill("jane@example.com");
    await page.getByLabel("Subject").fill("Project Enquiry");
    await page.getByLabel("Message").fill("Hi! I'd love to discuss a potential collaboration.");
    await page.getByRole("button", { name: /send message/i }).click();

    await expect(page.getByRole("alert")).toBeVisible({ timeout: 5_000 });
  });

  test("form fields are accessible via keyboard Tab navigation", async ({ page }) => {
    const nameInput = page.getByLabel("Name");
    await nameInput.focus();
    await page.keyboard.press("Tab");
    await expect(page.getByLabel("Email")).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.getByLabel("Subject")).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.getByLabel("Message")).toBeFocused();
  });
});
