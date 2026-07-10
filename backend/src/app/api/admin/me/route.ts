import { apiSuccess } from "@/lib/api/response";
import { requireAdminSession } from "@/lib/auth/authorization";
import { toAdminSessionDto } from "@/lib/auth/dto";

export async function GET() {
  const authorization = await requireAdminSession();

  if (!authorization.authorized) {
    return authorization.response;
  }

  return apiSuccess(toAdminSessionDto(authorization.session.user));
}
