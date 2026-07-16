import { handleHubtelCallback } from "@/lib/orders/order";
import { apiSuccess } from "@/lib/api/response";

export async function POST(request: Request) {
  let payload: { ClientReference?: string; Status?: string } = {};

  try {
    payload = await request.json();
  } catch {
    // Hubtel's callback body is not under our control; an unparsable
    // body is simply ignored rather than treated as a client error.
  }

  await handleHubtelCallback(payload);
  return apiSuccess({ received: true });
}
