import { Locator, Page } from "@playwright/test";

export class MultiSelectPage {
  readonly page: Page;
  private readonly card: Locator;

  constructor(page: Page) {
    this.page = page;
    this.card = page.locator(".bg-card");
  }

  async removeTag(tag: string) {
    await this.card.getByText(tag).getByRole("button").click();
  }
}
