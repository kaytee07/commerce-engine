import { completeMockPayment } from "@/lib/orders/order";
import { apiError, apiSuccess } from "@/lib/api/response";
import { isMockPaymentsActive } from "@/lib/payments/factory";

type MockCompleteRouteContext = {
  params: Promise<{ orderId: string }>;
};

export async function POST(
  _request: Request,
  { params }: MockCompleteRouteContext,
) {
  if (!isMockPaymentsActive()) {
    return apiError("NOT_FOUND", "Not found.", { status: 404 });
  }

  const { orderId } = await params;
  await completeMockPayment(orderId);
  return apiSuccess({ completed: true });
}
