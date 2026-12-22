import { test, expect } from "@playwright/test";

test.describe("How to Handle iFrames in Selenium and Playwright", async () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/practice");
    await page.getByText("iFrames").click();
  });

  test("Scenario 3: Multiple iFrames — Locate by Attribute (Medium)", async ({
    page,
  }) => {
    const card = page.locator(".bg-card", {
      hasText: "Scenario 3: Multiple iFrames — Locate by Attribute (Medium)",
    });
    const result = card.locator('span[id^="result"]');
    const iframe1 = card.frameLocator('[data-testid="iframe-frame-1"]');
    const iframe2 = card.frameLocator('[name="frame-two"]');
    const iframe3 = card.frameLocator('[title="Frame Three"]');
    await iframe1.getByRole("button").click();
    await iframe2.getByRole("button").click();
    await iframe3.getByRole("button").click();
    await expect(result).toHaveText(
      "Frame One: button clicked ✓ | Frame Two: activated ✓ | Frame Three: confirmed ✓",
    );
  });

  test("Scenario 4: Nested iFrames — 2 Levels Deep (Medium)", async ({
    page,
  }) => {
    const card = page.locator(".bg-card", {
      hasText: "Scenario 4: Nested iFrames — 2 Levels Deep (Medium",
    });
    const result = card.locator('span[id^="result"]');
    const outerFrame = card.frameLocator('[data-testid="iframe-outer"]');
    const innerFrame = outerFrame.frameLocator('[title="Inner Frame"]');
    await innerFrame.getByRole("textbox").fill("123");
    await innerFrame.getByRole("button").click();
    await expect(result).toHaveText('Inner frame: unlocked with "123"');
  });
});
