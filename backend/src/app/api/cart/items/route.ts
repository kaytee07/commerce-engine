import { AnalyticsEventType } from "@/generated/prisma/enums";
import { recordEvent } from "@/lib/analytics/events";
import {
  addCartItem,
  addCartItemSchema,
  InvalidProductError,
} from "@/lib/cart/cart";
import { createCartTokenHash, getCartTokenHash } from "@/lib/cart/token";
import { apiError, apiSuccess } from "@/lib/api/response";
import { parseJsonBody } from "@/lib/api/validation";

export async function POST(request: Request) {
  const parsed = await parseJsonBody(request, addCartItemSchema);
  if (!parsed.ok) {
    return parsed.response;
  }

  try {
    const tokenHash =
      (await getCartTokenHash()) ?? (await createCartTokenHash());
    const cart = await addCartItem(tokenHash, parsed.data);
    recordEvent(AnalyticsEventType.ADDED_TO_CART, parsed.data.productId);
    return apiSuccess(cart, { status: 201 });
  } catch (error) {
    if (error instanceof InvalidProductError) {
      return apiError("VALIDATION_ERROR", error.message, {
        status: 400,
        details: { productId: [error.message] },
      });
    }
    throw error;
  }
}
