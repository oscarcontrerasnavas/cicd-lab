import { test, expect } from "@playwright/test";

const API_URL = process.env.API_URL;
const testTitle = `Test ${Math.floor(Math.random() * 900 + 100)}`;
const articleSlug = "";

test.describe("Send API requests", () => {
  test.beforeEach(async ({ page, request }) => {
    // POST to login
    const loginResponse = await request.post(`${API_URL}/users/login`, {
      data: {
        user: {
          email: process.env.EMAIL,
          password: process.env.PASSWORD,
        },
      },
    });
    expect(loginResponse.status()).toEqual(200);
    const loginResponseJSON = await loginResponse.json();
    const token = `Token ${loginResponseJSON.user.token}`;
    process.env.TOKEN = token;

    // POST to /articles
    const articleResponse = await request.post(`${API_URL}/articles`, {
      headers: {
        Authorization: process.env.TOKEN!,
      },

      data: {
        article: {
          title: testTitle,
          description: "test",
          body: "test",
          tagList: ["test"],
        },
      },
    });
    expect(articleResponse.status()).toEqual(201);
    const articleResponseJson = await articleResponse.json();
    const articleSlug = articleResponseJson.article.slug;
    process.env.SLUG = articleSlug;
    page.goto("https://conduit.bondaracademy.com/");
  });

  test("test article is visible from ui", async ({ page }) => {
    // // Login
    // await page.locator(".navbar").getByText("Sign in").click();
    // await page.getByPlaceholder("Email").fill(process.env.EMAIL!);
    // await page.getByPlaceholder("Password").fill(process.env.PASSWORD!);
    // await page.getByRole("button", { name: "Sign in" }).click();

    // Verify article's title
    const articles = page.locator(".article-preview");
    await expect(
      articles.filter({ hasText: testTitle }).getByRole("heading"),
    ).toHaveText(testTitle);
  });

  test.afterEach(async ({ request }) => {
    const articleResponse = await request.delete(
      `${API_URL}/articles/${process.env.SLUG!}`,
      {
        headers: {
          Authorization: process.env.TOKEN!,
        },
      },
    );
    expect(articleResponse.status()).toEqual(204);
  });
});
