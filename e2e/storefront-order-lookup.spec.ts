import { expect, test } from "@playwright/test";
import type { APIRequestContext } from "@playwright/test";

const BACKEND_URL = "http://localhost:3001";

async function loginAsAdmin(request: APIRequestContext) {
  const response = await request.post(`${BACKEND_URL}/api/auth/login`, {
    data: { email: "admin@example.com", password: "ChangeMe123!" },
  });
  expect(response.ok()).toBeTruthy();
}

test.describe("storefront order lookup", () => {
  const suffix = Date.now();
  const productName = `E2E Lookup Product ${suffix}`;
  const customerEmail = `e2e-lookup-${suffix}@example.com`;
  let productId: string;
  let orderId: string;

  test.beforeAll(async ({ playwright }) => {
    const adminRequest = await playwright.request.newContext();
    await loginAsAdmin(adminRequest);

    const productResponse = await adminRequest.post(
      `${BACKEND_URL}/api/admin/products`,
      {
        data: {
          name: productName,
          sku: `E2ELOOKUP${suffix}`,
          priceAmount: 2500,
          status: "ACTIVE",
        },
      },
    );
    expect(productResponse.ok()).toBeTruthy();
    const productBody = await productResponse.json();
    productId = productBody.data.id;
    await adminRequest.patch(
      `${BACKEND_URL}/api/admin/products/${productId}/inventory`,
      { data: { quantity: 5 } },
    );

    const cartContext = await playwright.request.newContext();
    await cartContext.post(`${BACKEND_URL}/api/cart/items`, {
      data: { productId, quantity: 1 },
    });
    const checkoutResponse = await cartContext.post(
      `${BACKEND_URL}/api/checkout`,
      {
        data: {
          customerEmail,
          shippingName: "Lookup Buyer",
          shippingLine1: "1 Lookup Rd",
          shippingCity: "Accra",
        },
      },
    );
    expect(checkoutResponse.ok()).toBeTruthy();
    const checkoutBody = await checkoutResponse.json();
    orderId = checkoutBody.data.orderId;
    await cartContext.post(
      `${BACKEND_URL}/api/checkout/mock/${orderId}/complete`,
    );
    await cartContext.dispose();
    await adminRequest.dispose();
  });

  test.afterAll(async ({ playwright }) => {
    const request = await playwright.request.newContext();
    await loginAsAdmin(request);
    if (productId) {
      await request.delete(`${BACKEND_URL}/api/admin/products/${productId}`);
    }
    await request.dispose();
  });

  test("guest finds their order with the correct id and email", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Find an order" }).click();
    await expect(page).toHaveURL("/orders/lookup");

    await page.getByLabel("Order id").fill(orderId);
    await page.getByLabel("Email").fill(customerEmail);
    await page.getByRole("button", { name: "Find order" }).click();

    await expect(page.getByText("Paid")).toBeVisible();
    await expect(page.getByText(productName)).toBeVisible();
  });

  test("wrong email is rejected", async ({ page }) => {
    await page.goto("/orders/lookup");
    await page.getByLabel("Order id").fill(orderId);
    await page.getByLabel("Email").fill("wrong@example.com");
    await page.getByRole("button", { name: "Find order" }).click();

    await expect(
      page.getByText("No order was found matching that order id and email."),
    ).toBeVisible();
  });

  test("nonexistent order id is rejected identically", async ({ page }) => {
    await page.goto("/orders/lookup");
    await page.getByLabel("Order id").fill("does-not-exist");
    await page.getByLabel("Email").fill(customerEmail);
    await page.getByRole("button", { name: "Find order" }).click();

    await expect(
      page.getByText("No order was found matching that order id and email."),
    ).toBeVisible();
  });

  test("lookup is usable on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/orders/lookup");

    await expect(
      page.getByRole("heading", { name: "Find your order" }),
    ).toBeVisible();
    await page.getByLabel("Order id").fill(orderId);
    await page.getByLabel("Email").fill(customerEmail);
    await page.getByRole("button", { name: "Find order" }).click();

    await expect(page.getByText("Paid")).toBeVisible();
    await expect(page.getByText(productName)).toBeVisible();
  });
});
