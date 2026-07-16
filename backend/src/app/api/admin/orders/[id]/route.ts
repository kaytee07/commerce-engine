import {
  getAdminOrderDetail,
  OrderNotFoundError,
  OrderNotPaidError,
  updateFulfillmentSchema,
  updateOrderFulfillment,
} from "@/lib/orders/admin";
import { apiError, apiSuccess } from "@/lib/api/response";
import { parseJsonBody } from "@/lib/api/validation";
import { requireAdminSession } from "@/lib/auth/authorization";

type OrderRouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  _request: Request,
  { params }: OrderRouteContext,
) {
  const authorization = await requireAdminSession();
  if (!authorization.authorized) {
    return authorization.response;
  }

  const { id } = await params;

  try {
    const order = await getAdminOrderDetail(id);
    return apiSuccess(order);
  } catch (error) {
    if (error instanceof OrderNotFoundError) {
      return apiError("NOT_FOUND", "Order not found.", { status: 404 });
    }
    throw error;
  }
}

export async function PATCH(request: Request, { params }: OrderRouteContext) {
  const authorization = await requireAdminSession();
  if (!authorization.authorized) {
    return authorization.response;
  }

  const { id } = await params;

  const parsed = await parseJsonBody(request, updateFulfillmentSchema);
  if (!parsed.ok) {
    return parsed.response;
  }

  try {
    const order = await updateOrderFulfillment(
      id,
      parsed.data.fulfillmentStatus,
    );
    return apiSuccess(order, { message: "Order updated." });
  } catch (error) {
    if (error instanceof OrderNotFoundError) {
      return apiError("NOT_FOUND", "Order not found.", { status: 404 });
    }
    if (error instanceof OrderNotPaidError) {
      return apiError("CONFLICT", error.message, { status: 409 });
    }
    throw error;
  }
}
