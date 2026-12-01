import { config as loadEnv } from "dotenv";
import { expect, test, type Page } from "@playwright/test";
import { Client } from "pg";

loadEnv({ path: ".env.local" });
loadEnv();

const OTP_CODE = process.env.DEV_OTP_CODE ?? "000000";

async function deleteSupportTicket(contactEmail: string) {
  const connectionString = process.env.DATABASE_URL ?? process.env.DIRECT_URL;
  if (!connectionString) return;

  const client = new Client({ connectionString });
  await client.connect();
  try {
    await client.query('DELETE FROM "SupportTicket" WHERE "contactEmail" = $1', [contactEmail]);
  } finally {
    await client.end();
  }
}

async function deleteStaffAccount(email: string) {
  const connectionString = process.env.DATABASE_URL ?? process.env.DIRECT_URL;
  if (!connectionString) return;

  const client = new Client({ connectionString });
  await client.connect();
  try {
    await client.query('DELETE FROM "AdminUser" WHERE "email" = $1', [email]);
    await client.query('DELETE FROM "Customer" WHERE "email" = $1', [email]);
  } finally {
    await client.end();
  }
}

async function signInWithCode(page: Page, identifier: string) {
  await page.goto("/login");
  await page.getByLabel("Phone or email").fill(identifier);
  await requestCode(page);
  await page.getByLabel("One-time code").fill(OTP_CODE);
  await page.getByRole("button", { name: "Verify and sign in" }).click();
}

async function requestCode(page: Page) {
  const codeInput = page.getByLabel("One-time code");
  const cooldown = page.getByText(/Wait \d+ seconds before requesting another code/);
  const failure = page.getByText("We couldn't send a code. Please try again.");

  for (let attempt = 1; attempt <= 2; attempt++) {
    await page.getByRole("button", { name: "Send code" }).click();
    await expect(codeInput.or(cooldown).or(failure)).toBeVisible({ timeout: 30_000 });

    if (await codeInput.isVisible()) return;

    if (await cooldown.isVisible()) {
      const text = (await cooldown.textContent()) ?? "";
      const seconds = Number(text.match(/Wait (\d+)/)?.[1] ?? 30);
      await page.waitForTimeout((seconds + 1) * 1000);
      continue;
    }

    // Transient local DB/cold-start failure: retry once before failing.
    if (attempt === 2) break;
    await page.waitForTimeout(2_000);
  }

  await expect(codeInput).toBeVisible();
}

async function signInAsAdmin(page: Page) {
  const adminEmail = process.env.ADMIN_EMAIL;
  test.skip(!adminEmail, "ADMIN_EMAIL is not configured");

  await signInWithCode(page, adminEmail ?? "");
  await expect(page).toHaveURL(/\/admin/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
}

test.describe("auth journeys (dev server, dev OTP)", () => {
  test("register with a one-time code and land on the profile prompt", async ({ page }) => {
    const email = `e2e+${Date.now()}@onusri.test`;

    await page.goto("/register");
    await page.getByLabel("Phone or email").fill(email);
    await requestCode(page);

    await page.getByLabel("One-time code").fill(OTP_CODE);
    await page.getByRole("button", { name: "Verify & continue" }).click();

    await expect(page).toHaveURL(/\/account(\/profile)?/);
  });

  test("admin handles support tickets and staff accounts", async ({ page }) => {
    test.skip(!process.env.ADMIN_EMAIL, "ADMIN_EMAIL is not configured");

    const stamp = Date.now();
    const contactEmail = `e2e+support-${stamp}@onusri.test`;
    const subject = `E2E support ${stamp}`;
    const staffEmail = `e2e+staff-${stamp}@onusri.test`;

    try {
      await page.goto("/support");
      await page.getByLabel("Full name").fill("E2E Guest");
      await page.locator("#contactEmail").fill(contactEmail);
      await page.getByLabel("Subject").fill(subject);
      await page.getByLabel("What happened?").fill("E2E smoke ticket. Please ignore.");
      await page.getByRole("button", { name: "Send request" }).click();
      await expect(page).toHaveURL(/\/support\/t\//);
      await expect(page.getByRole("heading", { level: 1 })).toContainText(subject);

      await signInAsAdmin(page);

      await page.goto(`/admin/support?search=${encodeURIComponent(subject)}`);
      await page.getByRole("link", { name: subject }).click();
      await expect(page.getByRole("heading", { level: 1 })).toContainText(subject);

      await page.getByLabel("Message").fill("Internal smoke note.");
      await page.getByLabel("Internal note").check();
      await page.getByRole("button", { name: "Add internal note" }).click();
      await expect(page.getByText("Internal note added.")).toBeVisible();
      await expect(page.getByText("Internal smoke note.")).toBeVisible();

      await page.getByLabel("Status").selectOption("OPEN");
      await page.getByRole("button", { name: "Save changes" }).click();
      await expect(page.getByText("Ticket updated.")).toBeVisible();
      await expect(page.getByText(/Status changed from New to Open/)).toBeVisible();

      await page.goto("/admin/staff");
      await page.getByLabel("Email").fill(staffEmail);
      await page.getByLabel("Name").fill("E2E Staff");
      await page.getByRole("button", { name: "Add staff" }).click();
      await expect(
        page.getByText(`${staffEmail} can now sign in with a one-time code.`),
      ).toBeVisible();

      const staffRow = page.getByRole("row").filter({ hasText: staffEmail });
      await expect(staffRow).toBeVisible();
      await expect(staffRow.getByText("Active", { exact: true })).toBeVisible();

      page.once("dialog", (dialog) => dialog.accept());
      await staffRow.getByRole("button", { name: "Deactivate" }).click();
      await expect(staffRow.getByText("Inactive", { exact: true })).toBeVisible();
      await expect(staffRow.getByText("Staff account updated.")).toBeVisible();

      await page.getByRole("button", { name: "Sign out" }).click();
      await expect(page).toHaveURL(/\/$/);
      await signInWithCode(page, staffEmail);
      await expect(page).toHaveURL(/\/account/);

      await page.goto("/admin/support");
      await expect(page).toHaveURL(/\/account/);
    } finally {
      await deleteSupportTicket(contactEmail);
      await deleteStaffAccount(staffEmail);
    }
  });
});
