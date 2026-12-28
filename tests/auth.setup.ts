import { test as setup, expect } from "@playwright/test";
import path from "path";

const authFile = path.join(__dirname, "../playwright/.auth/user.json");

setup("authenticate", async ({ page }) => {
  page.goto("https://conduit.bondaracademy.com/");
  await page.locator(".navbar").getByText("Sign in").click();
  await page.getByPlaceholder("Email").fill(process.env.EMAIL!);
  await page.getByPlaceholder("Password").fill(process.env.PASSWORD!);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.locator(".navbar").getByText("New Article")).toBeVisible();
  await page.context().storageState({ path: authFile });
});
