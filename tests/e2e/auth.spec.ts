import { config as loadEnv } from "dotenv";
import { expect, test } from "@playwright/test";

loadEnv({ path: ".env.local" });
loadEnv();

const OTP_CODE = process.env.DEV_OTP_CODE ?? "000000";

test.describe("auth journeys (dev server, dev OTP)", () => {
  test("register with a one-time code and land on the profile prompt", async ({ page }) => {
    const email = `e2e+${Date.now()}@onusri.test`;

    await page.goto("/register");
    await page.getByLabel("Phone or email").fill(email);
    await page.getByRole("button", { name: "Send code" }).click();

    await page.getByLabel("One-time code").fill(OTP_CODE);
    await page.getByRole("button", { name: "Verify & continue" }).click();

    await expect(page).toHaveURL(/\/account(\/profile)?/);
  });

  test("admin signs in with a one-time code and reaches the dashboard", async ({ page }) => {
    const adminEmail = process.env.ADMIN_EMAIL;
    test.skip(!adminEmail, "ADMIN_EMAIL is not configured");

    await page.goto("/login");
    await page.getByLabel("Phone or email").fill(adminEmail ?? "");
    await page.getByRole("button", { name: "Send code" }).click();

    await page.getByLabel("One-time code").fill(OTP_CODE);
    await page.getByRole("button", { name: "Verify and sign in" }).click();

    await expect(page).toHaveURL(/\/admin/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});
