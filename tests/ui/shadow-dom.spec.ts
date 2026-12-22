import { test, expect } from "../../src/fixtures/test-fixture";

test.describe("How to Automate Shadow DOM in Selenium and Playwright", async () => {
  test.beforeEach(async ({ pm }) => {
    await pm.navigate().toShadowDomPage();
  });

  test("Scenario 1: Basic Shadow Host — Open Mode (Beginner)", async ({
    pm,
  }) => {
    await pm.shadowDom.clickS01Button();
    await expect(pm.shadowDom.s01Result).toHaveText(
      "Shadow button clicked 1 time(s) ✓",
    );
  });
});
