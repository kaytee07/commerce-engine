import type {
  ApiResponse,
  CheckoutInput,
  CheckoutResult,
  Order,
} from "@/lib/checkout/contracts";

async function handleResponse<T>(response: Response): Promise<T> {
  const result = (await response.json()) as ApiResponse<T>;

  if (!result.success) {
    throw new Error(result.error.message);
  }

  return result.data;
}

export async function submitCheckout(
  input: CheckoutInput,
): Promise<CheckoutResult> {
  const response = await fetch("/api/checkout", {
    method: "POST",
    credentials: "same-origin",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(input),
  });
  return handleResponse<CheckoutResult>(response);
}

export async function getOrder(orderId: string): Promise<Order> {
  const response = await fetch(`/api/checkout/orders/${orderId}`, {
    credentials: "same-origin",
  });
  return handleResponse<Order>(response);
}

export async function lookupOrder(
  orderId: string,
  email: string,
): Promise<Order> {
  const response = await fetch("/api/checkout/orders/lookup", {
    method: "POST",
    credentials: "same-origin",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ orderId, email }),
  });
  return handleResponse<Order>(response);
}

export async function cancelOrder(orderId: string): Promise<void> {
  await fetch(`/api/checkout/orders/${orderId}/cancel`, {
    method: "POST",
    credentials: "same-origin",
  });
}

export async function completeMockPayment(orderId: string): Promise<void> {
  await fetch(`/api/checkout/mock/${orderId}/complete`, {
    method: "POST",
    credentials: "same-origin",
  });
}
