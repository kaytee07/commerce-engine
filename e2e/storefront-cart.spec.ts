import { expect, test } from "@playwright/test";
import type { APIRequestContext } from "@playwright/test";

const BACKEND_URL = "http://localhost:3001";

async function loginAsAdmin(request: APIRequestContext) {
  const response = await request.post(`${BACKEND_URL}/api/auth/login`, {
    data: { email: "admin@example.com", password: "ChangeMe123!" },
  });
  expect(response.ok()).toBeTruthy();
}

test.describe("storefront cart", () => {
  const suffix = Date.now();
  const productName = `E2E Cart Product ${suffix}`;
  let productSlug: string;
  let productId: string;

  const outOfStockName = `E2E Out Of Stock Product ${suffix}`;
  let outOfStockSlug: string;
  let outOfStockId: string;

  test.beforeAll(async ({ playwright }) => {
    const request = await playwright.request.newContext();
    await loginAsAdmin(request);

    const productResponse = await request.post(
      `${BACKEND_URL}/api/admin/products`,
      {
        data: {
          name: productName,
          sku: `E2ECART${suffix}`,
          priceAmount: 2000,
          status: "ACTIVE",
        },
      },
    );
    expect(productResponse.ok()).toBeTruthy();
    const productBody = await productResponse.json();
    productSlug = productBody.data.slug;
    productId = productBody.data.id;

    await request.patch(
      `${BACKEND_URL}/api/admin/products/${productId}/inventory`,
      { data: { quantity: 10 } },
    );

    const oosResponse = await request.post(
      `${BACKEND_URL}/api/admin/products`,
      {
        data: {
          name: outOfStockName,
          sku: `E2ECARTOOS${suffix}`,
          priceAmount: 1500,
          status: "ACTIVE",
        },
      },
    );
    expect(oosResponse.ok()).toBeTruthy();
    const oosBody = await oosResponse.json();
    outOfStockSlug = oosBody.data.slug;
    outOfStockId = oosBody.data.id;

    await request.dispose();
  });

  test.afterAll(async ({ playwright }) => {
    const request = await playwright.request.newContext();
    await loginAsAdmin(request);
    if (productId) {
      await request.delete(`${BACKEND_URL}/api/admin/products/${productId}`);
    }
    if (outOfStockId) {
      await request.delete(
        `${BACKEND_URL}/api/admin/products/${outOfStockId}`,
      );
    }
    await request.dispose();
  });

  test("visitor adds to cart, views cart, updates quantity, removes item", async ({
    page,
  }) => {
    await expect(async () => {
      await page.goto(`/products/${productSlug}`);
      await expect(
        page.getByRole("button", { name: "Add to cart" }),
      ).toBeVisible();
    }).toPass({ timeout: 90_000 });

    await page.getByRole("button", { name: "Add to cart" }).click();
    await expect(
      page.getByRole("button", { name: "Added to cart" }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Cart (1)" })).toBeVisible();

    await page.goto("/cart");
    await expect(page.getByRole("heading", { name: "Cart" })).toBeVisible();
    const row = page.locator(".storefront-cart-item").filter({
      hasText: productName,
    });
    await expect(row).toBeVisible();
    await expect(row.getByText("GH₵20.00 each")).toBeVisible();

    await row.locator("input[type=number]").fill("3");
    await row.locator("input[type=number]").blur();
    await expect(row.locator(".storefront-cart-item-subtotal")).toHaveText(
      "GH₵60.00",
    );
    await expect(page.getByRole("link", { name: "Cart (3)" })).toBeVisible();

    await row.getByRole("button", { name: "Remove" }).click();
    await expect(
      page.getByRole("heading", { name: "Your cart is empty" }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Cart" })).toBeVisible();
  });

  test("cart is usable on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });

    await expect(async () => {
      await page.goto(`/products/${productSlug}`);
      await expect(
        page.getByRole("button", { name: "Add to cart" }),
      ).toBeVisible();
    }).toPass({ timeout: 90_000 });

    await page.getByRole("button", { name: "Add to cart" }).click();
    await expect(
      page.getByRole("button", { name: "Added to cart" }),
    ).toBeVisible();

    await page.goto("/cart");
    await expect(page.getByRole("heading", { name: "Cart" })).toBeVisible();
    const row = page.locator(".storefront-cart-item").filter({
      hasText: productName,
    });
    await expect(row).toBeVisible();
    await expect(row.getByRole("button", { name: "Remove" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Checkout" })).toBeVisible();

    await row.getByRole("button", { name: "Remove" }).click();
    await expect(
      page.getByRole("heading", { name: "Your cart is empty" }),
    ).toBeVisible();
  });

  test("out-of-stock product shows a disabled control", async ({ page }) => {
    await expect(async () => {
      await page.goto(`/products/${outOfStockSlug}`);
      await expect(
        page.getByRole("button", { name: "Out of stock" }),
      ).toBeVisible();
    }).toPass({ timeout: 90_000 });
    await expect(
      page.getByRole("button", { name: "Out of stock" }),
    ).toBeDisabled();
  });
});
