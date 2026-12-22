import { test, expect } from "@playwright/test";
import { PageManager } from "../../src/PageManager";

test.beforeEach(async ({ page }) => {
  await page.goto("/practice");
  await page.getByText("Multi Select").click();
});

test.describe("Multi-Select", async () => {
  test("Scenario 1: Select a Single Option (Native)", async ({ page }) => {
    const card = page.locator(".bg-card", {
      hasText: "Scenario 1: Select a Single Option (Native)",
    });
    const result = card.locator('span[id^="result"]');
    const select = card.getByRole("listbox");
    const option = "Selenium";
    await select.selectOption({ label: option });
    const selected = await select.evaluate((element: HTMLSelectElement) => {
      return [...element.selectedOptions].map((option) => option.value);
    });
    // console.log(selected);
    expect(selected).toEqual([option.toLowerCase()]);
    await expect(result).toHaveText(`${option} selected`);
  });

  test("Scenario 2: Select Multiple Options (Native)", async ({ page }) => {
    const card = page.locator(".bg-card", {
      hasText: "Scenario 2: Select Multiple Options (Native)",
    });
    const result = card.locator('span[id^="result"]');
    const select = card.getByRole("listbox");
    const option1 = "Playwright";
    const option2 = "Selenium";
    await select.selectOption([{ label: option1 }, { label: option2 }]);
    const selected = await select.evaluate((element: HTMLSelectElement) => {
      return [...element.selectedOptions].map((option) => option.value);
    });
    // console.log(selected);
    expect(selected).toEqual([option1.toLowerCase(), option2.toLowerCase()]);
    await expect(result).toHaveText(`${option1}, ${option2} selected`);
  });

  test("Scenario 3: Deselect a Specific Option", async ({ page }) => {
    const card = page.locator(".bg-card", {
      hasText: "Scenario 3: Deselect a Specific Option",
    });
    const result = card.locator('span[id^="result"]');
    const select = card.getByRole("listbox");
    const option1 = "Playwright";
    await card
      .getByRole("button")
      .filter({ hasText: "Pre-select All" })
      .click();
    const to_deselect = await select.evaluate(
      (element: HTMLSelectElement, target: string) =>
        [...element.selectedOptions]
          .map((option) => option.value)
          .filter((value) => value !== target),
      option1.toLocaleLowerCase(),
    );
    // console.log(to_deselect);
    await select.selectOption([option1.toLowerCase()]);
    const selected = await select.evaluate((element: HTMLSelectElement) => {
      return [...element.selectedOptions].map((option) => option.value);
    });
    expect(selected).toEqual([option1.toLowerCase()]);
    await expect(result).toHaveText(`Remaining selected: ${option1}`);
  });

  test("Scenario 6: Remove a Tag/Pill (Hard)", async ({ page }) => {
    const pm = new PageManager(page);
    const card = page.locator(".bg-card", {
      hasText: "Scenario 6: Remove a Tag/Pill (Hard)",
    });
    const result = card.locator('span[id^="result"]');
    const select = card.getByRole("listbox");
    const option = "Python";
    await pm.multiselect.removeTag(option);
    const selected = await card
      .locator('[data-testid="ms-tag"]')
      .allInnerTexts();
    // console.log(selected);
    expect(selected).toEqual(["JavaScript\n×", "TypeScript\n×", "Java\n×"]);
    await expect(result).toHaveText(`"${option}" tag removed — 3 remaining`);
  });
});
