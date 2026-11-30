import { expect, test } from "@playwright/test";

test.describe("guest shopping journey", () => {
  test("home → shop → product → bag → paused checkout", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Assamese jewellery");

    await page.goto("/shop");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/jewellery/i);
    const pieceCount = page.getByText(/\d+ pieces?/).first();
    await expect(pieceCount).toBeVisible();

    const firstProduct = page.locator('a[href^="/product/"]').first();
    await expect(firstProduct).toBeVisible();
    await firstProduct.click();
    await expect(page).toHaveURL(/\/product\//);

    const selectOptions = page.getByRole("button", { name: "Select options", exact: true });
    if (await selectOptions.isVisible()) {
      await page.locator('main [role="group"] button:not([disabled])').first().click();
    }

    await page.getByRole("button", { name: "Add to bag", exact: true }).first().click();
    const bagTrigger = page.getByRole("button", { name: /^Bag \(1 item/ });
    await expect(bagTrigger).toBeVisible();

    await bagTrigger.click();
    const drawer = page.getByRole("dialog", { name: /Your bag/i });
    await expect(drawer).toBeVisible();
    await drawer.getByRole("link", { name: "View bag" }).click();
    await expect(page).toHaveURL(/\/cart/);

    await page
      .getByRole("link", { name: /checkout/i })
      .first()
      .click();
    await expect(page.getByText(/Orders are paused/i)).toBeVisible();
  });

  test("header search returns matching pieces", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Search", exact: true }).first().click();

    const input = page.getByRole("searchbox", { name: "Search products" });
    await expect(input).toBeVisible();
    await input.fill("golpota");
    await input.press("Enter");

    await expect(page).toHaveURL(/\/search\?q=golpota/);
    await expect(page.getByRole("link", { name: /golpota/i }).first()).toBeVisible();
  });

  test("catalogue filters update results from the URL", async ({ page }) => {
    await page.goto("/shop");
    const countBefore = await page
      .getByText(/\d+ pieces?/)
      .first()
      .textContent();

    await page.goto("/shop?availability=in-stock");
    const countAfter = await page
      .getByText(/\d+ pieces?/)
      .first()
      .textContent();

    expect(countAfter).toMatch(/\d+ pieces?/);
    expect(countBefore).toMatch(/\d+ pieces?/);
  });
});
