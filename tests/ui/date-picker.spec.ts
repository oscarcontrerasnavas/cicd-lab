import { test, expect } from "../../src/fixtures/test-fixture";

test.describe("How to Handle Date Pickers in Selenium and Playwright", () => {
  test.beforeEach(async ({ pm }) => {
    await pm.navigate().toDatePickerPage();
  });

  test("Scenario 1: Basic Date Input", { tag: "@smoke" }, async ({ pm }) => {
    const expected = "1992-09-12";
    await pm.datePicker.fillS01DatePicker("1992-09-12"); // In Playwright it does not matter the format (?)
    await expect(pm.datePicker.s01Result).toHaveText(expected);
  });

  test("Scenario 2: Calendar Open & Select", async ({ pm }) => {
    const expected = "2027-09-12";
    await pm.datePicker.selectDateS02DatePicker(expected);
    await expect(pm.datePicker.s02Result).toHaveText(`Selected: ${expected}`);
  });
});
