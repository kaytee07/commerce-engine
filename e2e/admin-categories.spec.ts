import { expect, test } from "@playwright/test";

test("owner manages the category lifecycle on desktop and mobile", async ({
  page,
}) => {
  const categoryName = `E2E Category ${Date.now()}`;
  const updatedName = `${categoryName} Updated`;

  await page.goto("/admin/categories");
  await expect(page).toHaveURL(/\/admin\/login/);

  await page.getByLabel("Work email").fill("admin@example.com");
  await page.getByLabel("Password", { exact: true }).fill("ChangeMe123!");
  await page.getByRole("button", { name: "Continue to admin" }).click();

  await expect(page).toHaveURL(/\/admin\/categories$/);
  await expect(
    page.getByRole("heading", { name: "Categories", level: 1 }),
  ).toBeVisible();

  await page.getByRole("button", { name: "New category" }).click();
  await expect(
    page.getByRole("heading", { name: "Create category" }),
  ).toBeVisible();
  await page.getByLabel("Category name").fill(categoryName);
  await page
    .getByLabel("Description")
    .fill("Created through the real admin browser flow.");
  await page.getByLabel("Display order").fill("7");
  await page.getByRole("button", { name: "Create category" }).click();

  const row = page.locator(".admin-category-row").filter({
    hasText: categoryName,
  });
  await expect(row).toBeVisible();
  await expect(page.getByText(`${categoryName} was created.`)).toBeVisible();

  await row.getByRole("button", { name: "Edit" }).click();
  await page.getByLabel("Category name").fill(updatedName);
  await page.locator(".admin-category-switch").click();
  await expect(page.getByLabel("Active")).not.toBeChecked();
  await page.getByRole("button", { name: "Save changes" }).click();

  const updatedRow = page.locator(".admin-category-row").filter({
    hasText: updatedName,
  });
  await expect(updatedRow).toContainText("Inactive");
  await expect(page.getByText(`${updatedName} was updated.`)).toBeVisible();

  await updatedRow.getByRole("button", { name: "Edit" }).click();
  await page.getByRole("button", { name: "Delete", exact: true }).click();
  await page.getByRole("button", { name: "Confirm" }).click();

  await expect(page.getByText(`${updatedName} was deleted.`)).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Build your catalog structure." }),
  ).toBeVisible();

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(
    page.getByRole("navigation", { name: "Mobile admin navigation" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Categories", exact: true }),
  ).toBeVisible();
});
