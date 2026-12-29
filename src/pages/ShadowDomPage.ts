import { Page, Locator } from "@playwright/test";

export class ShadowDomPage {
  private readonly page: Page;
  private $s01Card: Locator;
  private $s01Result: Locator;

  constructor(page: Page) {
    this.page = page;
    this.$s01Card = this.page.locator(".bg-card", {
      hasText: "Scenario 1: Basic Shadow Host — Open Mode (Beginner)",
    });
    this.$s01Result = this.$s01Card.locator("span[id^=result]");
  }

  get s01Result() {
    return this.$s01Result;
  }

  async clickS01Button() {
    await this.$s01Card
      .getByRole("button", { name: "Click inside Shadow" })
      .click();
  }
}
