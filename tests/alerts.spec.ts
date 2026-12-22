import { test, expect } from "@playwright/test";

test.describe("JS Alerts", async () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
  });

  test("Click for JS Alert", async ({ page }) => {
    page.on("dialog", async (dialog) => await dialog.dismiss());
    await page.getByText("Click for JS Alert").click();
    const message = await page.locator("#result");
    await expect(message).toHaveText("You successfully clicked an alert");
  });

  test("Click for JS Confirm", async ({ page }) => {
    page.on("dialog", async (dialog) => await dialog.accept());
    await page.getByText("Click for JS Confirm").click();
    const message = await page.locator("#result");
    await expect(message).toHaveText("You clicked: Ok");
  });

  test("Click for JS Prompt", async ({ page }) => {
    const alertText = "A classic";
    page.on("dialog", async (dialog) => await dialog.accept(alertText));
    await page.getByText("Click for JS Prompt").click();
    const message = page.locator("#result");
    await expect(message).toHaveText(`You entered: ${alertText}`);
  });
});

test.describe("Alerts & Dialogs Automation Practice", async () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/practice");
    await page.getByText("Alerts & Dialogs").click();
  });

  test("Close Info Alert Dialog", async ({ page }) => {
    const card = page
      .locator(".bg-card")
      .filter({ hasText: "Close Info Alert Dialog" });
    await card.getByRole("button", { name: "Open Info Dialog" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toContainText("Session Notice");
    await expect(dialog).toContainText(
      "Your session will expire in 30 minutes. Please save your work before the session ends.",
    );
    await dialog.getByRole("button", { name: "Got it" }).click();
    await expect(dialog).not.toBeVisible();
    const result = card.locator('span[id^="result"]');
    await expect(result).toHaveText("Info dialog dismissed");
  });

  test("Escape Key to Dismiss", async ({ page }) => {
    const card = page
      .locator(".bg-card")
      .filter({ hasText: "Escape Key to Dismiss" });
    const result = card.locator('span[id^="result"]');
    await card.getByRole("button", { name: "Open Keyboard Dialog" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toContainText("Press Escape to Close");
    await expect(dialog).toContainText(
      "his dialog has no close button. Use the Escape key on your keyboard to dismiss it.",
    );
    await dialog.press("Escape");
    await expect(dialog).not.toBeVisible();
    await expect(result).toHaveText("Dialog closed via Escape key");
  });
});
