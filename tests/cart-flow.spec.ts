import { test, expect } from "@playwright/test";

test("user can add a menu item to cart and see it on /cart", async ({
  page,
}) => {
  await page.goto("/id/menu");

  await page
    .getByRole("link", { name: /detail|lihat/i })
    .first()
    .click();
  await expect(page).toHaveURL(/\/id\/menu\/.+/);

  await page.getByRole("button", { name: /keranjang|cart/i }).click();

  await page.goto("/id/cart");
  await expect(
    page.getByRole("link", { name: /whatsapp|pesan|checkout/i }),
  ).toBeVisible();
});
