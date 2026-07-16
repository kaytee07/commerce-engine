import { expect, test } from "@playwright/test";

test("owner sees real analytics on the dashboard", async ({ page }) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login/);

  await page.getByLabel("Work email").fill("admin@example.com");
  await page.getByLabel("Password", { exact: true }).fill("ChangeMe123!");
  await page.getByRole("button", { name: "Continue to admin" }).click();

  await expect(page).toHaveURL(/\/admin$/);
  await expect(
    page.getByRole("heading", { name: "Store overview" }),
  ).toBeVisible();

  await expect(page.getByText("Revenue (all time)")).toBeVisible();
  await expect(page.getByText("Orders (all time)")).toBeVisible();
  await expect(page.getByText("Average order value")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Order funnel" }),
  ).toBeVisible();
  await expect(page.getByText("Paid").first()).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Top products" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Daily sales (last 30 days)" }),
  ).toBeVisible();

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(
    page.getByRole("navigation", { name: "Mobile admin navigation" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Store overview" }),
  ).toBeVisible();
});
