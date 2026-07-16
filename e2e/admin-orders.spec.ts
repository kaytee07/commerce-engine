import { expect, test } from "@playwright/test";
import type { APIRequestContext } from "@playwright/test";

const BACKEND_URL = "http://localhost:3001";

async function loginAsAdmin(request: APIRequestContext) {
  const response = await request.post(`${BACKEND_URL}/api/auth/login`, {
    data: { email: "admin@example.com", password: "ChangeMe123!" },
  });
  expect(response.ok()).toBeTruthy();
}

test.describe("admin order management", () => {
  const suffix = Date.now();
  const productName = `E2E Order Product ${suffix}`;
  const customerEmail = `e2e-order-${suffix}@example.com`;
  let productId: string;
  let paidOrderId: string;

  test.beforeAll(async ({ playwright }) => {
    const request = await playwright.request.newContext();
    await loginAsAdmin(request);

    const productResponse = await request.post(
      `${BACKEND_URL}/api/admin/products`,
      {
        data: {
          name: productName,
          sku: `E2EORDER${suffix}`,
          priceAmount: 4000,
          status: "ACTIVE",
        },
      },
    );
    expect(productResponse.ok()).toBeTruthy();
    const productBody = await productResponse.json();
    productId = productBody.data.id;
    await request.patch(
      `${BACKEND_URL}/api/admin/products/${productId}/inventory`,
      { data: { quantity: 10 } },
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
          shippingName: "E2E Buyer",
          shippingLine1: "1 Test Ave",
          shippingCity: "Accra",
        },
      },
    );
    expect(checkoutResponse.ok()).toBeTruthy();
    const checkoutBody = await checkoutResponse.json();
    paidOrderId = checkoutBody.data.orderId;
    await cartContext.post(
      `${BACKEND_URL}/api/checkout/mock/${paidOrderId}/complete`,
    );
    await cartContext.dispose();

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

  test("owner views and fulfills a paid order", async ({ page }) => {
    await page.goto("/admin/orders");
    await expect(page).toHaveURL(/\/admin\/login/);

    await page.getByLabel("Work email").fill("admin@example.com");
    await page.getByLabel("Password", { exact: true }).fill("ChangeMe123!");
    await page.getByRole("button", { name: "Continue to admin" }).click();

    await expect(page).toHaveURL(/\/admin\/orders$/);
    await expect(
      page.getByRole("heading", { name: "Orders", level: 1 }),
    ).toBeVisible();

    const row = page.locator(".admin-order-row").filter({
      hasText: customerEmail,
    });
    await expect(row).toBeVisible();
    await expect(row).toContainText("Unfulfilled");

    await row.click();
    await expect(page.getByRole("heading", { name: paidOrderId })).toBeVisible();
    await expect(page.getByText(productName)).toBeVisible();

    await page.getByRole("button", { name: "Mark fulfilled" }).click();
    await expect(
      page.getByRole("button", { name: "Mark unfulfilled" }),
    ).toBeVisible();

    await page.getByRole("button", { name: "Close" }).click();
    await expect(row).toContainText("Fulfilled");

    await row.click();
    await page.getByRole("button", { name: "Mark unfulfilled" }).click();
    await expect(
      page.getByRole("button", { name: "Mark fulfilled" }),
    ).toBeVisible();

    await page.getByRole("button", { name: "Close" }).click();
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(
      page.getByRole("navigation", { name: "Mobile admin navigation" }),
    ).toBeVisible();
    await expect(row).toBeVisible();
  });
});
