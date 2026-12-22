import { test, expect, Locator } from "@playwright/test";

test.describe("Infinite Scroll Automation Practice", async () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/practice");
    await page.getByText("Infinite Scroll").click();
  });

  test("Manual Load More", async ({ page }) => {
    test.setTimeout(30_000);
    const card = page.locator(".bg-card", { hasText: "Manual Load More" });
    const result = card.locator('[id^="result"]');
    const scrollable = card.getByTestId("scroll-container-challenge");
    await scrollable.scrollIntoViewIfNeeded();

    // Playwright will repeatedly execute the function after it passes or timeout is reached
    await expect(async () => {
      await scrollable.locator("> div").last().scrollIntoViewIfNeeded();
      await scrollable.evaluate((itself: HTMLElement) => {
        itself.scrollTop = itself.scrollHeight;
      });
      await expect(
        scrollable.getByRole("button", { name: "Load More" }),
      ).toBeVisible();
      await scrollable.locator("> div").last().scrollIntoViewIfNeeded();
    }).toPass({ timeout: 30_000 });

    // Continue
    await scrollable.getByRole("button", { name: "Load More" }).click();

    // Playwright will repeatedly execute the function after it passes or timeout is reached
    await expect(async () => {
      await scrollable.locator("> div").last().scrollIntoViewIfNeeded();
      await scrollable.evaluate((itself: HTMLElement) => {
        itself.scrollTop = itself.scrollHeight;
      });
      await expect(
        scrollable.getByRole("button", { name: "Confirm" }),
      ).toBeVisible();
      await scrollable.locator("> div").last().scrollIntoViewIfNeeded();
    }).toPass({ timeout: 30_000 });

    // Continue
    await scrollable.getByRole("button", { name: "Confirm" }).click();
    await expect(result).toHaveText("Found Secret Item");
  });
});
