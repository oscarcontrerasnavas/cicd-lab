import { test, expect } from "@playwright/test";

test.describe(async () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/practice");
    await page.getByText("Drag & Drop").click();
  });

  test("Scenario 1: Drag Item to Drop Zone (Beginner)", async ({ page }) => {
    const card = page.locator(".bg-card", {
      hasText: "Scenario 1: Drag Item to Drop Zone (Beginner)",
    });
    const result = card.locator("span[id^=result]");
    const item = card.getByRole("img");
    const dropArea = card.getByText("Drop here");
    await item.dragTo(dropArea);
    await expect(result).toHaveText("Item dropped into zone ✓");
  });

  test("Scenario 3: Reorder a Sortable List (Medium)", async ({ page }) => {
    const card = page.locator(".bg-card", {
      hasText: "Scenario 3: Reorder a Sortable List (Medium)",
    });
    const result = card.locator("span[id^=result]");
    const playwright = card.getByRole("listitem", { name: "Playwright" });
    const puppeteer = card.getByRole("listitem", { name: "Puppeteer" });
    const items = card.getByRole("listitem");
    await items.first().waitFor();
    const list = await card.getByRole("listitem").allInnerTexts();
    // console.log(list);
    const originalOrder = [
      "⠿\nPlaywright",
      "⠿\nCypress",
      "⠿\nSelenium",
      "⠿\nWebdriverIO",
      "⠿\nPuppeteer",
    ];
    expect(list).toEqual(originalOrder);
    await expect(result).toHaveText("List not reordered");
    playwright.dragTo(puppeteer);
    await expect(result).toHaveText(
      "Order: Cypress, Selenium, WebdriverIO, Puppeteer, Playwright",
    );
  });
});
