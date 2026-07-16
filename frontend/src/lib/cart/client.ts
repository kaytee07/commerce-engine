import type { ApiResponse, Cart } from "@/lib/cart/contracts";

export const CART_UPDATED_EVENT = "cart:updated";

export function dispatchCartUpdated(cart: Cart) {
  window.dispatchEvent(
    new CustomEvent<Cart>(CART_UPDATED_EVENT, { detail: cart }),
  );
}

async function handleCartResponse(response: Response): Promise<Cart> {
  const result = (await response.json()) as ApiResponse<Cart>;

  if (!result.success) {
    throw new Error(result.error.message);
  }

  return result.data;
}

export async function fetchCart(): Promise<Cart> {
  const response = await fetch("/api/cart", { credentials: "same-origin" });
  return handleCartResponse(response);
}

export async function addToCart(
  productId: string,
  quantity = 1,
): Promise<Cart> {
  const response = await fetch("/api/cart/items", {
    method: "POST",
    credentials: "same-origin",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ productId, quantity }),
  });
  return handleCartResponse(response);
}

export async function updateCartItemQuantity(
  itemId: string,
  quantity: number,
): Promise<Cart> {
  const response = await fetch(`/api/cart/items/${itemId}`, {
    method: "PATCH",
    credentials: "same-origin",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ quantity }),
  });
  return handleCartResponse(response);
}

export async function removeCartItem(itemId: string): Promise<Cart> {
  const response = await fetch(`/api/cart/items/${itemId}`, {
    method: "DELETE",
    credentials: "same-origin",
  });
  return handleCartResponse(response);
}
