import { expect, test } from "@playwright/test";

test("owner manages the product lifecycle on desktop and mobile", async ({
  page,
}) => {
  const productName = `E2E Product ${Date.now()}`;
  const updatedName = `${productName} Updated`;
  const sku = `E2E-${Date.now()}`;

  await page.goto("/admin/products");
  await expect(page).toHaveURL(/\/admin\/login/);

  await page.getByLabel("Work email").fill("admin@example.com");
  await page.getByLabel("Password", { exact: true }).fill("ChangeMe123!");
  await page.getByRole("button", { name: "Continue to admin" }).click();

  await expect(page).toHaveURL(/\/admin\/products$/);
  await expect(
    page.getByRole("heading", { name: "Products", level: 1 }),
  ).toBeVisible();

  await page.getByRole("button", { name: "New product" }).click();
  await expect(
    page.getByRole("heading", { name: "Create product" }),
  ).toBeVisible();
  await page.getByLabel("Product name").fill(productName);
  await page.getByLabel("SKU").fill(sku);
  await page.getByLabel("Price", { exact: true }).fill("19.99");
  await page.getByRole("button", { name: "Create product" }).click();

  const row = page.locator(".admin-product-row").filter({
    hasText: productName,
  });
  await expect(row).toBeVisible();
  await expect(page.getByText(`${productName} was created.`)).toBeVisible();
  await expect(row).toContainText("Draft");
  await expect(row).toContainText("19.99");

  await row.getByRole("button", { name: "Edit" }).click();
  await page.getByLabel("Product name").fill(updatedName);
  await page.getByLabel("Status").selectOption("ACTIVE");
  await page.getByLabel("Stock quantity", { exact: true }).fill("25");
  await page.getByLabel("Low stock threshold").fill("3");
  await page.locator(".admin-category-switch").click();
  await expect(page.getByLabel("Track inventory")).not.toBeChecked();
  await page.getByRole("button", { name: "Save changes" }).click();

  const updatedRow = page.locator(".admin-product-row").filter({
    hasText: updatedName,
  });
  await expect(updatedRow).toContainText("Active");
  await expect(updatedRow).toContainText("25");
  await expect(page.getByText(`${updatedName} was updated.`)).toBeVisible();

  await updatedRow.getByRole("button", { name: "Edit" }).click();
  await expect(page.getByLabel("Stock quantity", { exact: true })).toHaveValue(
    "25",
  );
  await expect(page.getByLabel("Low stock threshold")).toHaveValue("3");
  await expect(page.getByLabel("Track inventory")).not.toBeChecked();
  await page.getByRole("button", { name: "Cancel" }).click();

  await updatedRow.getByRole("button", { name: "Edit" }).click();
  await page.getByRole("button", { name: "Delete", exact: true }).click();
  await page.getByRole("button", { name: "Confirm" }).click();

  await expect(page.getByText(`${updatedName} was deleted.`)).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Add your first product." }),
  ).toBeVisible();

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(
    page.getByRole("navigation", { name: "Mobile admin navigation" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Products", exact: true }),
  ).toBeVisible();
});
