import { getOrderDtoById, OrderNotFoundError } from "@/lib/orders/order";
import { apiError, apiSuccess } from "@/lib/api/response";

type OrderRouteContext = {
  params: Promise<{ orderId: string }>;
};

export async function GET(_request: Request, { params }: OrderRouteContext) {
  const { orderId } = await params;

  try {
    const order = await getOrderDtoById(orderId);
    return apiSuccess(order);
  } catch (error) {
    if (error instanceof OrderNotFoundError) {
      return apiError("NOT_FOUND", "Order not found.", { status: 404 });
    }
    throw error;
  }
}
