import { getAnalyticsOverview } from "@/lib/analytics/analytics";
import { apiSuccess } from "@/lib/api/response";
import { requireAdminSession } from "@/lib/auth/authorization";

export async function GET() {
  const authorization = await requireAdminSession();

  if (!authorization.authorized) {
    return authorization.response;
  }

  const overview = await getAnalyticsOverview();
  return apiSuccess(overview);
}
