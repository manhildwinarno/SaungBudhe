import { test, expect } from "@playwright/test";

test("homepage loads and navigates to menu page", async ({ page }) => {
  await page.goto("/id");
  await expect(page).toHaveTitle(/Saung|Gachoor/i);

  await page.getByRole("link", { name: /menu/i }).first().click();
  await expect(page).toHaveURL(/\/id\/menu/);
});
