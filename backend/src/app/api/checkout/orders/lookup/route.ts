import {
  lookupOrder,
  OrderNotFoundError,
  orderLookupSchema,
} from "@/lib/orders/order";
import { apiError, apiSuccess } from "@/lib/api/response";
import { parseJsonBody } from "@/lib/api/validation";

export async function POST(request: Request) {
  const parsed = await parseJsonBody(request, orderLookupSchema);
  if (!parsed.ok) {
    return parsed.response;
  }

  try {
    const order = await lookupOrder(parsed.data.orderId, parsed.data.email);
    return apiSuccess(order);
  } catch (error) {
    if (error instanceof OrderNotFoundError) {
      return apiError(
        "NOT_FOUND",
        "No order was found matching that order id and email.",
        { status: 404 },
      );
    }
    throw error;
  }
}
