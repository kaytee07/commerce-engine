import { AnalyticsEventType } from "@/generated/prisma/enums";
import { recordEvent } from "@/lib/analytics/events";
import {
  checkoutSchema,
  createOrderFromCart,
  EmptyCartError,
  UnavailableProductError,
} from "@/lib/orders/order";
import { getCartTokenHash } from "@/lib/cart/token";
import { apiError, apiSuccess } from "@/lib/api/response";
import { parseJsonBody } from "@/lib/api/validation";

export async function POST(request: Request) {
  const parsed = await parseJsonBody(request, checkoutSchema);
  if (!parsed.ok) {
    return parsed.response;
  }

  const tokenHash = await getCartTokenHash();

  try {
    const result = await createOrderFromCart(tokenHash, parsed.data);
    recordEvent(AnalyticsEventType.CHECKOUT_STARTED, result.orderId);
    return apiSuccess(result, { status: 201 });
  } catch (error) {
    if (error instanceof EmptyCartError) {
      return apiError("VALIDATION_ERROR", error.message, { status: 400 });
    }
    if (error instanceof UnavailableProductError) {
      return apiError("VALIDATION_ERROR", error.message, {
        status: 400,
        details: { cart: [error.message] },
      });
    }
    throw error;
  }
}
