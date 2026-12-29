import { Page, Locator } from "@playwright/test";

export class DatePickerPage {
  private $s01Card: Locator;
  private $s01DatePicker: Locator;
  private $s01Result: Locator;
  private $s02Card: Locator;
  private $s02Result: Locator;

  constructor(page: Page) {
    // S01
    this.$s01Card = page.locator(".bg-card", {
      hasText: "Scenario 1: Basic Date Input",
    });
    this.$s01DatePicker = this.$s01Card.locator(
      '[data-testid="dp-basic-input"]',
    );
    this.$s01Result = this.$s01Card.locator('[id^="result"]');

    // S02
    this.$s02Card = page.locator(".bg-card", {
      hasText: "Scenario 2: Calendar Open & Select",
    });
    this.$s02Result = this.$s02Card.locator('[id^="result"]');
  }

  // Getters
  get s01Result() {
    return this.$s01Result;
  }

  get s02Result() {
    return this.$s02Result;
  }

  // Actions

  async fillS01DatePicker(date: string) {
    await this.$s01DatePicker.fill(date);
  }

  async selectDateS02DatePicker(date: string) {
    await this.$s02Card.getByRole("button", { name: "Pick a date" }).click();
    const calendarWidget = this.$s02Card.getByRole("dialog");
    const prevButton = calendarWidget.getByRole("button", {
      name: "Previous month",
    });
    const nextButton = calendarWidget.getByRole("button", {
      name: "Next month",
    });
    const monthYear = calendarWidget.locator(
      '[data-testid="dp-calendar-month-heading"]',
    );

    const requestedDate = new Date(date);
    const requestedMonthYear = `${requestedDate.toLocaleDateString("default", { month: "long" })} ${requestedDate.toLocaleDateString("default", { year: "numeric" })}`;

    while ((await monthYear.innerText()) !== requestedMonthYear) {
      await nextButton.click();
    }

    await calendarWidget.locator(`[data-date="${date}"]`).click();
  }
}
