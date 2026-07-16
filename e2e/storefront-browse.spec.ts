import { expect, test } from "@playwright/test";
import type { APIRequestContext } from "@playwright/test";

const BACKEND_URL = "http://localhost:3001";

// The storefront's `/api/catalog/categories` and featured-products reads use
// `next: { revalidate: 60 }` (see TASK-012). Playwright's webServer readiness
// probe hits `/` before this file's fixtures exist, priming a stale cache
// entry. That entry stays fresh for up to 60s, then the next request serves
// stale-while-revalidate once more before the background refetch lands. Only
// assertions against `/` and `/categories` (the primed reads) need to poll;
// `/categories/[slug]` and `/products/[slug]` fetch fixture-specific slugs
// that were never primed and resolve fresh on the first request.
const CACHE_POLL_TIMEOUT_MS = 90_000;

async function loginAsAdmin(request: APIRequestContext) {
  const response = await request.post(`${BACKEND_URL}/api/auth/login`, {
    data: { email: "admin@example.com", password: "ChangeMe123!" },
  });
  expect(response.ok()).toBeTruthy();
}

test.describe("storefront catalog browsing", () => {
  const suffix = Date.now();
  const categoryName = `E2E Storefront Category ${suffix}`;
  let categorySlug: string;
  let categoryId: string;
  const productName = `E2E Storefront Product ${suffix}`;
  let productSlug: string;
  let productId: string;

  test.beforeAll(async ({ playwright }) => {
    const request = await playwright.request.newContext();
    await loginAsAdmin(request);

    const categoryResponse = await request.post(
      `${BACKEND_URL}/api/admin/categories`,
      {
        data: {
          name: categoryName,
          description: "Temporary category for storefront browsing E2E.",
        },
      },
    );
    expect(categoryResponse.ok()).toBeTruthy();
    const categoryBody = await categoryResponse.json();
    categorySlug = categoryBody.data.slug;
    categoryId = categoryBody.data.id;

    const productResponse = await request.post(
      `${BACKEND_URL}/api/admin/products`,
      {
        data: {
          name: productName,
          sku: `E2ESTORE${suffix}`,
          priceAmount: 1234,
          shortDescription: "A short teaser for the storefront card.",
          description: "The full storefront product description.",
          status: "ACTIVE",
          categoryId,
        },
      },
    );
    expect(productResponse.ok()).toBeTruthy();
    const productBody = await productResponse.json();
    productSlug = productBody.data.slug;
    productId = productBody.data.id;

    await request.dispose();
  });

  test.afterAll(async ({ playwright }) => {
    const request = await playwright.request.newContext();
    await loginAsAdmin(request);
    if (productId) {
      await request.delete(`${BACKEND_URL}/api/admin/products/${productId}`);
    }
    if (categoryId) {
      await request.delete(
        `${BACKEND_URL}/api/admin/categories/${categoryId}`,
      );
    }
    await request.dispose();
  });

  test("home page eventually reflects new categories and featured products", async ({
    page,
  }) => {
    test.setTimeout(CACHE_POLL_TIMEOUT_MS + 30_000);

    await expect(async () => {
      await page.goto("/");
      await expect(
        page
          .locator(".storefront-category-grid")
          .getByRole("link", { name: categoryName }),
      ).toBeVisible();
      await expect(
        page.getByRole("heading", { name: productName }),
      ).toBeVisible();
    }).toPass({ timeout: CACHE_POLL_TIMEOUT_MS });
  });

  test("visitor browses category listing to category to product detail", async ({
    page,
  }) => {
    await page.goto("/categories");
    await expect(
      page.getByRole("heading", { name: "Categories", level: 1 }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: categoryName })).toBeVisible();

    await page.goto(`/categories/${categorySlug}`);
    await expect(
      page.getByRole("heading", { name: categoryName, level: 1 }),
    ).toBeVisible();
    await page.getByRole("heading", { name: productName }).click();

    await expect(page).toHaveURL(`/products/${productSlug}`);
    await expect(
      page.getByRole("heading", { name: productName, level: 1 }),
    ).toBeVisible();
    await expect(page.getByText("GH₵12.34")).toBeVisible();
    await expect(
      page.getByText("The full storefront product description."),
    ).toBeVisible();
  });

  test("unknown product slug renders a 404", async ({ page }) => {
    const response = await page.goto("/products/does-not-exist-e2e");
    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { name: "Page not found" }),
    ).toBeVisible();
  });

  test("storefront is usable on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/categories/${categorySlug}`);
    await expect(page.getByRole("link", { name: "Ledger" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Categories" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: categoryName, level: 1 }),
    ).toBeVisible();
  });
});
