import { Page } from "@playwright/test";

export class Navigation {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async toShadowDomPage() {
    await this.page.goto("/practice");
    await this.page.getByText("Shadow DOM").click();
  }

  async toDatePickerPage() {
    await this.page.goto("https://qaplayground.com/practice/date-picker");
  }
}
