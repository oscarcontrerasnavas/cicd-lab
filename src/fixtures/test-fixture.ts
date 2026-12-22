import { test as base } from "@playwright/test";
import { PageManager } from "../PageManager";

type CustomFixture = {
  pm: PageManager;
};

export const test = base.extend<CustomFixture>({
  pm: async ({ page }, use) => {
    await use(new PageManager(page));
  },
});

export { expect } from "@playwright/test";
