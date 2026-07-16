import { getAdminOrderList } from "@/lib/orders/admin";
import { apiSuccess } from "@/lib/api/response";
import { requireAdminSession } from "@/lib/auth/authorization";

export async function GET() {
  const authorization = await requireAdminSession();

  if (!authorization.authorized) {
    return authorization.response;
  }

  const orders = await getAdminOrderList();
  return apiSuccess(orders);
}
