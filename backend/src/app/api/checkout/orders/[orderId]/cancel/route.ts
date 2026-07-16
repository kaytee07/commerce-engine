import { cancelOrder } from "@/lib/orders/order";
import { apiSuccess } from "@/lib/api/response";

type CancelRouteContext = {
  params: Promise<{ orderId: string }>;
};

export async function POST(
  _request: Request,
  { params }: CancelRouteContext,
) {
  const { orderId } = await params;
  await cancelOrder(orderId);
  return apiSuccess({ cancelled: true });
}
