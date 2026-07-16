import { expect, test } from "@playwright/test";
import type { APIRequestContext } from "@playwright/test";

const BACKEND_URL = "http://localhost:3001";

async function loginAsAdmin(request: APIRequestContext) {
  const response = await request.post(`${BACKEND_URL}/api/auth/login`, {
    data: { email: "admin@example.com", password: "ChangeMe123!" },
  });
  expect(response.ok()).toBeTruthy();
}

test.describe("storefront checkout", () => {
  const suffix = Date.now();
  const productName = `E2E Checkout Product ${suffix}`;
  let productSlug: string;
  let productId: string;

  test.beforeAll(async ({ playwright }) => {
    const request = await playwright.request.newContext();
    await loginAsAdmin(request);

    const productResponse = await request.post(
      `${BACKEND_URL}/api/admin/products`,
      {
        data: {
          name: productName,
          sku: `E2ECHECKOUT${suffix}`,
          priceAmount: 3000,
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
      { data: { quantity: 5 } },
    );

    await request.dispose();
  });

  test.afterAll(async ({ playwright }) => {
    const request = await playwright.request.newContext();
    await loginAsAdmin(request);
    if (productId) {
      await request.delete(`${BACKEND_URL}/api/admin/products/${productId}`);
    }
    await request.dispose();
  });

  async function addToCartAndGoToCheckout(page: import("@playwright/test").Page) {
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

    await page.goto("/checkout");
    await expect(
      page.getByRole("heading", { name: "Contact and shipping details" }),
    ).toBeVisible();

    await page.getByLabel("Email").fill(`buyer-${Date.now()}@example.com`);
    await page.getByLabel("Full name").fill("Ama Mensah");
    await page.getByLabel("Address", { exact: true }).fill("12 High St");
    await page.getByLabel("City").fill("Accra");
  }

  test("guest completes a successful mock payment and sees order confirmation", async ({
    page,
  }) => {
    await addToCartAndGoToCheckout(page);

    await page.getByRole("button", { name: "Continue to payment" }).click();
    await expect(page).toHaveURL(/\/checkout\/mock\//);
    await expect(
      page.getByRole("heading", { name: /^Pay GH₵30\.00$/ }),
    ).toBeVisible();

    await page.getByRole("button", { name: "Pay now" }).click();
    await expect(page).toHaveURL(/\/checkout\/confirmation\//);
    await expect(
      page.getByRole("heading", { name: "Order confirmed" }),
    ).toBeVisible();
    await expect(page.getByText(productName)).toBeVisible();
  });

  test("guest cancels a mock payment and sees a cancelled state", async ({
    page,
  }) => {
    await addToCartAndGoToCheckout(page);

    await page.getByRole("button", { name: "Continue to payment" }).click();
    await expect(page).toHaveURL(/\/checkout\/mock\//);

    await page.getByRole("button", { name: "Cancel" }).click();
    await expect(page).toHaveURL(/\/checkout\/confirmation\/.*cancelled=1/);
    await expect(
      page.getByRole("heading", { name: "Payment cancelled" }),
    ).toBeVisible();
  });

  test("checkout is rejected for an empty cart", async ({ page }) => {
    await page.goto("/checkout");
    await expect(
      page.getByRole("heading", { name: "Your cart is empty" }),
    ).toBeVisible();
  });

  test("checkout form and payment are usable on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await addToCartAndGoToCheckout(page);

    await expect(
      page.getByRole("button", { name: "Continue to payment" }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Continue to payment" }).click();
    await expect(page).toHaveURL(/\/checkout\/mock\//);
    await expect(page.getByRole("button", { name: "Pay now" })).toBeVisible();

    await page.getByRole("button", { name: "Pay now" }).click();
    await expect(page).toHaveURL(/\/checkout\/confirmation\//);
    await expect(
      page.getByRole("heading", { name: "Order confirmed" }),
    ).toBeVisible();
  });
});
