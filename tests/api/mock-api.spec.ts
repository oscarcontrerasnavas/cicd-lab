import { test, expect } from "@playwright/test";
import tags from "../../src/data/mock/tags.json";
import articles from "../../src/data/mock/articles.json";

test.describe("Mock API", () => {
  test.beforeEach(async ({ page }) => {
    await page.route("*/**/tags", async (response) => {
      await response.fulfill({
        json: tags,
      });
    });

    await page.route("*/**/articles*", async (route) => {
      await route.fulfill({
        json: articles,
      });
    });

    await page.goto("https://conduit.bondaracademy.com/");
  });

  test("tags should have been mocked", async ({ page }) => {
    const sidebarTags = page.locator(".sidebar .tag-pill");
    await expect(sidebarTags).toContainText(tags.tags);
  });

  test("articles should have been mocked", async ({ page }) => {
    const article = page.locator(".article-preview").first();
    await expect(article.getByRole("heading")).toHaveText("Mocked Title");
  });
});
