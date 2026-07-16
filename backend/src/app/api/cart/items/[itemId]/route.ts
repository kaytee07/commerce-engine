import {
  CartItemNotFoundError,
  removeCartItem,
  updateCartItemQuantity,
  updateCartItemSchema,
} from "@/lib/cart/cart";
import { getCartTokenHash } from "@/lib/cart/token";
import { apiError, apiSuccess } from "@/lib/api/response";
import { parseJsonBody } from "@/lib/api/validation";

type CartItemRouteContext = {
  params: Promise<{ itemId: string }>;
};

export async function PATCH(
  request: Request,
  { params }: CartItemRouteContext,
) {
  const { itemId } = await params;

  const parsed = await parseJsonBody(request, updateCartItemSchema);
  if (!parsed.ok) {
    return parsed.response;
  }

  const tokenHash = await getCartTokenHash();
  if (!tokenHash) {
    return apiError("NOT_FOUND", "Cart item not found.", { status: 404 });
  }

  try {
    const cart = await updateCartItemQuantity(
      tokenHash,
      itemId,
      parsed.data.quantity,
    );
    return apiSuccess(cart);
  } catch (error) {
    if (error instanceof CartItemNotFoundError) {
      return apiError("NOT_FOUND", "Cart item not found.", { status: 404 });
    }
    throw error;
  }
}

export async function DELETE(
  _request: Request,
  { params }: CartItemRouteContext,
) {
  const { itemId } = await params;

  const tokenHash = await getCartTokenHash();
  if (!tokenHash) {
    return apiError("NOT_FOUND", "Cart item not found.", { status: 404 });
  }

  try {
    const cart = await removeCartItem(tokenHash, itemId);
    return apiSuccess(cart);
  } catch (error) {
    if (error instanceof CartItemNotFoundError) {
      return apiError("NOT_FOUND", "Cart item not found.", { status: 404 });
    }
    throw error;
  }
}
