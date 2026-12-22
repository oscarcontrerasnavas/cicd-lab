import { test, expect } from "@playwright/test";

test.describe("Modify API Response", () => {
  test.beforeEach(async ({ page }) => {
    const route = await page.route("*/**/tags", async (route) => {
      const response = await route.fetch();
      const responseJSON = await response.json();
      await responseJSON.tags.unshift("Inserted");
      await route.fulfill({
        json: responseJSON,
      });
    });

    await page.goto("https://conduit.bondaracademy.com/");
  });

  test("taged inserted correctly", async ({ page }) => {
    await expect(page.locator(".sidebar .tag-pill").first()).toHaveText(
      "Inserted",
    );
  });
});
